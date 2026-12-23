# 08 · Tích hợp Phân tán, Đồng bộ Đa App & Kiến trúc Scale

> **Nguồn chuẩn:** Microsoft Azure Architecture (*CQRS*, *API Gateway*, *Anti-Corruption Layer*), `microservices.io` (*Transactional Outbox*, *Saga*, *API Gateway*), AsyncAPI 3.0 Specification.

---

## 1. API Gateway & BFF (Backend-for-Frontend) `[BD-DIST-01 | Chuẩn]`

API Gateway là lớp biên điều phối lưu lượng từ Client (Web, Mobile, Partner) vào các ứng dụng backend (`LMS`, `Management`, `Identity`, ...):
- **Nên đặt ở Gateway (Cross-cutting Offloading):**
  - TLS termination, định tuyến theo path/host (`/api/lms/v1/*` → LMS, `/api/mgmt/v1/*` → Management), kiểm chữ ký JWT cơ bản, Rate Limiting, Request size limit, CORS, gắn `traceparent` / `X-Correlation-Id`, circuit breaking & timeout.
- **KHÔNG ĐƯỢC đặt ở Gateway (Anti-Pattern "Smart Gateway / God Gateway"):**
  - Nghiệp vụ lõi (tính tiền, chấm điểm, kiểm tra điều kiện tốt nghiệp), gọi chéo DB, hay ghép quá nhiều service làm Gateway trở thành điểm nghẽn / Monolith mới.
- **BFF (Backend-for-Frontend):** Khi Web Admin và Mobile App LMS có nhu cầu payload khác hẳn nhau, mỗi nhóm client có thể dùng 1 BFF nhẹ riêng (gọi qua API hợp đồng của các service, **không truy cập thẳng DB**).

---

## 2. Anti-Corruption Layer (ACL) — Lá chắn Bảo vệ Ranh giới Miền `[BD-DIST-02 | Sàn]`

Khi App B (VD: LMS) nhận dữ liệu từ App A (VD: Quản lý / ERP / Cổng thanh toán):
- **CẤM** import thẳng DTO/Schema của App A vào tầng Domain của App B.
- Đặt một **ACL Module** ở biên Infrastructure của App B làm 3 việc:
  1. **Validate & Sanitize:** Kiểm tra cấu trúc payload/event theo hợp đồng (AsyncAPI / OpenAPI).
  2. **Translate (Biên dịch mô hình):** Chuyển khái niệm của Quản lý (`ContractEnrollmentApproved { student_code, tuition_status, class_id }`) sang ngôn ngữ nội bộ của LMS (`GrantCourseAccess { externalStudentId, externalCourseRef, accessMode }`).
  3. **Protect (Bảo vệ sống còn):** Áp dụng chính sách không phá huỷ — nếu Quản lý gửi payload thiếu trường tuỳ chọn, chậm, chết, hoặc phát sự kiện xoá hàng loạt bất thường → ACL cách ly lỗi (đẩy vào **Dead-Letter Queue — DLQ** và bắn cảnh báo), **không làm sập luồng học tập của LMS**.

---

## 3. Transactional Outbox & Idempotent Inbox (Triệt tiêu Lỗi Dual-Write) `[BD-DIST-03 | Sàn]`

### Tại sao cấm Dual-Write?
```text
// ANTI-PATTERN CHÍ MẠNG (Mức 4 nếu gây sai lệch tiền/ghi danh):
1. db.save(enrollment)         // Thành công
2. broker.publish(event)       // Mạng rớt / Pod crash ngay dòng này!
→ Quản lý ghi nhận đã mở lớp, nhưng LMS mãi mãi không nhận được event!
```

### Giải pháp chuẩn: **Transactional Outbox (Phía Gửi) + Idempotent Inbox (Phía Nhận)**
1. **Phía Gửi (Producer — Quản lý):**
   - Trong **CÙNG 1 local DB transaction** (`BEGIN ... COMMIT` trên PostgreSQL, hoặc 1 multi-doc session transaction trên MongoDB Replica Set):
     - Ghi bảng/collection nghiệp vụ (`enrollments`).
     - Chèn 1 bản ghi vào `outbox_events` (`id`, `aggregate_type`, `aggregate_id`, `event_type`, `payload_json`, `trace_id`, `created_at`, `published_at NULL`).
   - Tiến trình **Outbox Relay** (Polling Publisher dùng `SELECT ... FOR UPDATE SKIP LOCKED` hoặc **Debezium CDC** đọc WAL/Change Stream) đọc bản ghi chưa gửi, đẩy lên Broker (Kafka / RabbitMQ / NATS / Redis Streams), rồi đánh dấu `published_at`.
   - Giao hàng đảm bảo **At-Least-Once** (có thể gửi lặp nếu relay crash ngay sau khi đẩy lên broker).
2. **Phía Nhận (Consumer — LMS):**
   - Vì broker là *At-Least-Once*, consumer **BẮT BUỘC phải Idempotent**:
   - Trong **CÙNG 1 local DB transaction** của `lms_db`:
     - Thử chèn `event_id` vào bảng/collection `inbox_processed_events` (có `UNIQUE(event_id)`). Nếu đã tồn tại → bỏ qua an toàn (`ACK`)!
     - Áp dụng cập nhật lên Local Read-Model (`lms_enrollments` / `lms_learners`) kèm kiểm tra **`occurred_at` / `event_version`** để chống **Out-of-Order Events** (sự kiện cũ tới sau không ghi đè sự kiện mới hơn!).
   - Xử lý thất bại nhiều lần (poison message) → đẩy sang **Dead-Letter Queue (DLQ)** + cảnh báo vận hành để xử lý lại không tắc hàng đợi.
3. **Trên Laravel:**
   - `config/queue.php` đặt `'after_commit' => true`: job, listener chạy queue, mail, notification và broadcast chờ transaction commit; rollback thì bị bỏ.
   - Cờ đó **không** áp cho listener đồng bộ và lời gọi `Http::` nằm trong `DB::transaction()`. Đưa chúng ra ngoài, hoặc bọc `DB::afterCommit()`.
   - `after_commit` vẫn mất sự kiện nếu tiến trình chết ngay sau commit. Sự kiện không được phép mất thì ghi outbox trong cùng transaction.
   - `catch` rỗng trong listener / job làm queue tưởng đã xong nên không thử lại. Phải `report($e)` rồi `throw`, hoặc ghi rõ vì sao bỏ qua được đúng loại lỗi đó.

---

## 4. Hợp đồng Sự kiện với AsyncAPI `[BD-DIST-04 | Chuẩn]`

Mọi sự kiện xuyên app phải được mô tả bằng **AsyncAPI** (`docs/events/asyncapi.yaml`), bao gồm:
- **Tên sự kiện theo quá khứ rõ ràng + phiên bản:** `mgmt.enrollment.activated.v1`, `mgmt.student.profile_updated.v1`, `lms.course.completed.v1`.
- **Phong bì chuẩn (CloudEvents-compatible Envelope):**
  ```json
  {
    "event_id": "01J...",
    "event_type": "mgmt.enrollment.activated.v1",
    "schema_version": 1,
    "occurred_at": "2026-12-03T07:00:00Z",
    "producer": "mgmt-service",
    "tenant_id": "tnt_01J...",
    "trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",
    "aggregate_version": 3,
    "data": {
      "external_enrollment_id": "enr_01J...",
      "external_student_id": "stu_01J...",
      "student_snapshot": { "full_name": "Nguyễn Văn A", "email": "a@example.com" },
      "external_course_code": "CS101",
      "valid_until": "2027-06-01T00:00:00Z"
    }
  }
  ```
- **Tương thích ngược sự kiện:** Chỉ thêm trường tuỳ chọn trên cùng `v1`; đổi cấu trúc bắt buộc phải phát song song `v2` cho đến khi mọi consumer nâng cấp xong.

---

## 5. Saga Pattern (Giao dịch Phân tán Đa Service) `[BD-DIST-05 | Chuẩn]`

Khi một nghiệp vụ phải cập nhật nhiều Bounded Context (VD: Đặt mua khoá học = Tạo đơn `Order` → Trừ tiền `Payment` → Ghi danh `LMS`):
- **CẤM dùng 2-Phase Commit (2PC / XA Distributed Transaction)** xuyên HTTP/microservices (khóa tài nguyên, dễ treo hệ thống, phá vỡ tính độc lập).
- Dùng **Saga** gồm chuỗi giao dịch cục bộ; nếu bước $k$ lỗi, chạy chuỗi **Compensating Transaction** (giao dịch bù trừ ngữ nghĩa, VD: `RefundPayment`, `CancelOrder`) cho bước $k-1 \dots 1$.
- **Chọn kiểu Saga:**
  - **Choreography (Sự kiện nối tiếp):** Phù hợp luồng đơn giản 2–3 bước (Quản lý phát `EnrollmentActivated` → LMS mở khoá học → Notification gửi email). Ít thành phần nhưng dễ rối thành "event spaghetti" nếu > 4 bước.
  - **Orchestration (Điều phối tập trung):** Phù hợp luồng phức tạp ≥ 4 bước có nhiều nhánh hoàn tác (Checkout + Tồn kho + Thanh toán + Xuất hoá đơn + Giao vận). 1 Saga Orchestrator giữ bảng trạng thái bền vững (`saga_instances`) và phát lệnh tuần tự; mọi bước bắt buộc idempotent.

---

## 6. CQRS (Command Query Responsibility Segregation) `[BD-DIST-06 | Chuẩn]`

Không áp dụng CQRS cho CRUD đơn giản! Chỉ áp dụng CQRS khi thấy rõ một trong các dấu hiệu:
1. Tỷ lệ Đọc/Ghi lệch cực mạnh (VD: LMS đọc nội dung bài học 99%, ghi nộp bài 1%; hoặc trang dashboard báo cáo tổng hợp xuyên nhiều miền).
2. Mô hình Ghi cần chuẩn hoá chặt (ACID/PostgreSQL) nhưng mô hình Đọc cần tìm kiếm toàn văn / lọc phức tạp / kết hợp dữ liệu nhiều app.
3. **Cách triển khai chuẩn:**
   - **Mức 1 (Cùng DB, tách đường code & View/Materialized View):** Tách Command Handlers (ghi vào bảng chuẩn hoá) và Query Handlers (đọc từ Projection table / Materialized View tối ưu).
   - **Mức 2 (Tách Read Store riêng):** Ghi vào PostgreSQL → Outbox/CDC → chiếu sang Read Model ở MongoDB / Elasticsearch / OpenSearch / Redis.
   - **Lưu ý UX:** Phải xử lý tính **nhất quán cuối cùng (Eventual Consistency)** — sau khi ghi, trả ngay kết quả từ Command hoặc cập nhật lạc quan (optimistic UI) thay vì bắt client đọc lại Read Model ngay mili-giây sau rồi tưởng bị mất dữ liệu.

---

## 7. Lộ trình Scale Hệ thống theo Ngưỡng Thật (Không Over-Engineer Sớm)

| Giai đoạn tải | Nút thắt thường gặp | Hành động chuẩn (theo đúng thứ tự chi phí thấp → cao) |
|---|---|---|
| **Mức 1: Chẩn đoán trước khi scale** | N+1 query, thiếu index, `SELECT *`, payload phình, pool kết nối sai | Đo thật (`EXPLAIN ANALYZE` / `executionStats` / APM trace), sửa query & index, bật PgBouncer / connection pool tuning — thường tăng tốc **10x–100x miễn phí** |
| **Mức 2: Nghẽn Đọc (Read-Heavy)** | DB primary CPU cao do toàn `SELECT` / dashboard | Bật **Cache có chiến lược** (Redis Cache-Aside với TTL + stampede protection + invalidation rõ ràng), thêm **Read Replicas** cho báo cáo/đọc không nhạy độ trễ, CDN cho tĩnh/media LMS |
| **Mức 3: Nghẽn Ghi & Đột biến (Write Spike)** | Thi online đồng loạt, Flash Sale, webhook đổ về | Tách **Queue / Worker bất đồng bộ** (Outbox + Kafka/RabbitMQ/BullMQ), **Backpressure & Rate Limiting**, **Bucket/Partitioning** cho bảng log/telemetry, tách DB theo Bounded Context để giảm tranh chấp IOPS |
| **Mức 4: Quy mô rất lớn** | Vượt khả năng 1 node Primary lớn nhất | **Horizontal Sharding** (MongoDB Sharded Cluster chọn Shard Key phân bố đều + tránh scatter-gather; PostgreSQL Citus hoặc sharding theo `tenant_id` ở tầng ứng dụng) |
