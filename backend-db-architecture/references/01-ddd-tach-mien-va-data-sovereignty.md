# 01 · DDD, Tách Miền (Bounded Context) & Chủ quyền Dữ liệu (Data Sovereignty)

> **Nguồn chuẩn:** Martin Fowler (*Bounded Context*), DDD Crew (*Bounded Context Canvas*, *Context Mapping*), SAP Curated DDD, Microsoft Learn (*Data Sovereignty per Microservice*, *Data Considerations*, *Infrastructure Persistence Layer*), `microservices.io` (*Database per Service*, *Shared Database*).

---

## 1. Nguyên lý gốc: Luật Sàn S1 — Chủ quyền Dữ liệu & Kiểm thử Xoá Sạch (Wipe-Test)

Trong hệ thống có nhiều ứng dụng hoặc nhiều miền nghiệp vụ độc lập (ví dụ: **App Quản lý / SIS / ERP** và **App LMS Học tập**; hoặc **App Bán hàng** và **App Kho / Kế toán**):

> **Quy tắc bất biến [BD-DOM-01 | Sàn]:** Mỗi ứng dụng / Bounded Context là **chủ sở hữu duy nhất** đối với dữ liệu của nó. Không có bất kỳ ứng dụng nào được phép truy cập thẳng vào bảng/collection của ứng dụng khác.

### Kiểm thử Xoá Sạch (The Wipe-Test) — Thước đo sự thật của kiến trúc
Để biết một hệ thống có thực sự tách biệt hay chỉ "tách bề mặt trên UI/code nhưng dính chặt ở tầng DB", áp dụng câu hỏi kiểm định:

> **"Nếu ngay lúc này ta XOÁ SẠCH toàn bộ database của App A (ví dụ App Quản lý) hoặc tắt hoàn toàn máy chủ App A, thì App B (ví dụ App LMS) có tiếp tục chạy bình thường 100% các tác vụ lõi hay không?"**

| Tiêu chí vượt qua Wipe-Test | Khi ĐẠT (Chuẩn) | Khi TRƯỢT (Chết chùm — Mức 4 / CHẶN) |
|---|---|---|
| **Xác thực & Phiên người dùng** | App LMS tự xác thực JWT bằng JWKS cache cục bộ (hoặc Identity Service tách biệt khỏi App Quản lý). Người dùng đã có phiên vẫn học và nộp bài bình thường. | LMS mỗi request gọi `SELECT * FROM admin.users` hoặc gọi đồng bộ sang API Quản lý để kiểm tra user → Quản lý chết/xoá là LMS trả `500`/`401` toàn bộ. |
| **Đọc dữ liệu hiển thị (Tên học viên, Lớp, Khoá học)** | LMS đọc từ **Local Read-Model / Snapshot** (`lms_learners`, `lms_enrollments`, `lms_courses`) nằm trong DB riêng của LMS. | LMS `JOIN` sang `admin.students` hoặc gọi synchronous `GET /admin/students/{id}` trong luồng mở bài học. |
| **Ghi dữ liệu nghiệp vụ của LMS** | Học viên làm bài, nộp quiz, lưu tiến độ chỉ ghi vào DB LMS; chỉ tham chiếu `external_student_id` dạng opaque string/UUID, **không có FK** trỏ sang DB Quản lý. | `INSERT INTO lms.submissions` dính `FOREIGN KEY (student_id) REFERENCES admin.students(id)` → xoá `admin.students` gây `ON DELETE CASCADE` mất hết bài làm hoặc lỗi constraint không nộp bài được. |
| **Phản ứng khi App Quản lý xoá bản ghi** | Nếu Quản lý phát sự kiện `StudentDeleted` / `EnrollmentRevoked`, lớp **ACL** của LMS chỉ cập nhật trạng thái nội bộ (`sync_status = 'ORPHANED'` / `access_state = 'ARCHIVED'`) — **tuyệt đối không xoá lịch sử học tập/điểm số** trừ khi có lệnh pháp lý tường minh (GDPR erasure workflow riêng). | Xoá bản ghi Quản lý kéo bay luôn lịch sử điểm/chứng chỉ của LMS. |

---

## 2. Bốn cấp độ cô lập dữ liệu (Chọn theo quy mô, nhưng luôn đảm bảo Wipe-Test)

| Cấp độ | Cơ chế kỹ thuật | Khi nào áp dụng | Đảm bảo Wipe-Test? |
|---|---|---|---|
| **Cấp 4 — DB Server / Cluster riêng** | Mỗi app 1 cluster PostgreSQL hoặc MongoDB Atlas riêng biệt, mạng riêng | Microservices quy mô lớn, khác yêu cầu tải/tuân thủ (PCI, Y tế, LMS đông học viên) | **Tuyệt đối** (cô lập cả lỗi phần cứng, IOPS, noisy neighbor) |
| **Cấp 3 — Logical Database riêng** (Khuyến nghị mặc định) | Cùng server/cluster lúc mới chạy, nhưng tạo 2 DB riêng (`mgmt_db`, `lms_db`) + **2 DB user/role riêng chỉ có quyền trên DB của mình** | Hệ thống đa app (LMS + Quản lý, ERP + Ecom) ở giai đoạn đầu → trung bình | **Đạt 100%** (PostgreSQL không cho FK xuyên DB; MongoDB tách hẳn DB + RBAC; drop `mgmt_db` không chạm tới `lms_db`) |
| **Cấp 2 — Schema riêng trong Modular Monolith** | Cùng 1 DB PostgreSQL nhưng tách schema (`mgmt.*`, `lms.*`), mỗi module kết nối bằng DB role riêng chỉ có `USAGE` trên schema của mình + CI test cấm FK/JOIN xuyên schema | Monolith nhỏ muốn chuẩn bị sẵn đường tách sau này | **Đạt mức logic** (nhưng cùng chịu rủi ro CPU/Disk/Backup của 1 DB; cần lên Cấp 3 ngay khi tách app riêng) |
| **Cấp 1 — Shared Tables / Shared Schema (ANTI-PATTERN)** | Hai app cùng đọc/ghi `users`, `courses`, `enrollments` trong 1 DB chung | **CẤM** cho hệ thống đa ứng dụng (trừ 1 CRUD app đơn nhất nhỏ) | **TRƯỢT — Mức 4 (CHẶN)** |

> **[BD-DOM-02 | Sàn]:** Cấp quyền DB theo nguyên tắc **Least Privilege**: credential kết nối của App LMS **tuyệt đối không có quyền `SELECT`/`INSERT`/`UPDATE`/`DELETE`** trên database/schema của App Quản lý và ngược lại. Cách kiểm chứng tốt nhất là sự cô lập được ép ở tầng **quyền database**, không chỉ hứa hẹn bằng lời trong code.

---

## 3. Phân ranh giới Miền bằng DDD (Bounded Context & Context Mapping)

### 3.1 Cách chia Bounded Context đúng (tránh chia theo bảng hay theo màn hình UI)
Sai lầm phổ biến: chia theo danh từ kỹ thuật ("User Service", "Table Service") khiến mọi luồng nghiệp vụ phải gọi chéo 5 service.
Cách chia đúng theo **DDD Crew / Bounded Context Canvas**:
1. **Nhóm theo Ngôn ngữ chung (Ubiquitous Language):** Cùng một đối tượng có nghĩa khác nhau ở các miền khác nhau:
   - Trong **Quản lý / Tuyển sinh (SIS/CRM):** `Học viên` gắn với phụ huynh, hợp đồng, học phí, công nợ, trạng thái đóng tiền.
   - Trong **LMS:** `Người học (Learner)` gắn với tiến độ học, bài nộp, điểm quiz, chứng chỉ, lịch sử xem video.
   - Trong **Identity / Auth:** `Tài khoản (Account)` gắn với email/SĐT, mật khẩu hash, MFA, khoá tài khoản, phiên đăng nhập.
   → Không ép 3 khái niệm này vào 1 bảng `users` khổng lồ có 90 cột!
2. **Nhóm theo Nhịp thay đổi & Vòng đời (Lifecycle / Cadence):** Dữ liệu đổi cùng nhau trong 1 giao dịch nghiệp vụ (Aggregate) thuộc cùng 1 Bounded Context.
3. **Nhóm theo Ranh giới Chịu lỗi (Fault Isolation):** Miền nào cần SLA cao / lưu lượng đột biến (học viên thi online đồng loạt trên LMS) phải tách khỏi miền vận hành nội bộ (nhân sự/kế toán nhập liệu trên Quản lý).

### 3.2 Bản đồ Quan hệ Miền (Context Map) — Chọn kiểu tích hợp đúng

| Mẫu Context Map | Khi dùng | Rủi ro nếu lạm dụng |
|---|---|---|
| **Published Language + Open Host Service (OHS)** | Miền nguồn (Upstream, VD: Quản lý / Catalog) công bố hợp đồng chuẩn (OpenAPI + AsyncAPI Domain Events) cho nhiều app khác tiêu thụ | Phải giữ tương thích ngược chặt (versioning) |
| **Anti-Corruption Layer (ACL)** *(Mặc định cho Downstream)* | App tiêu thụ (VD: LMS) đặt 1 lớp biên dịch giữa event/API của Quản lý và Domain Model nội bộ của LMS | Tốn thêm 1 lớp mapper, nhưng **bảo vệ LMS không bao giờ gãy** khi Quản lý đổi schema |
| **Customer-Supplier** | Hai đội thuộc cùng tổ chức đàm phán trực tiếp hợp đồng | Cần Contract Test (Pact) để không vỡ lịch release |
| **Shared Kernel** *(Hạn chế tối đa)* | Chỉ dùng cho thư viện thuần không trạng thái (VD: Money value object, Error RFC 9457 type) | **Không bao giờ** dùng Shared Kernel cho DB schema hoặc ORM Entity! |
| **Conformist** *(Tránh cho Core Domain)* | Chỉ chấp nhận khi tích hợp bên thứ 3 bất khả kháng (cổng thanh toán, SSO ngoài) | Bắt buộc vẫn bọc sau ACL ở tầng adapter |

---

## 4. Mô hình Giao tiếp & Đồng bộ Dữ liệu Xuyên App (Không phá Wipe-Test)

Làm sao LMS biết học viên vừa đóng tiền ở Quản lý để mở khoá học, **mà không dùng chung DB và không chết khi Quản lý bị xoá**?

### Nguyên tắc Vàng: **Event-Carried State Transfer (ECST) + Local Projection + ACL**
1. **Upstream ghi + Outbox nguyên tử:** Khi App Quản lý tạo/duyệt ghi danh, trong **cùng 1 DB transaction** của `mgmt_db`, nó lưu `enrollments` và chèn bản ghi vào `outbox_events` (`type: "enrollment.activated.v1"`, kèm payload tối thiểu mà LMS cần: `external_enrollment_id`, `external_student_id`, `student_display_name`, `external_course_code`, `valid_until`, `occurred_at`).
2. **Broker truyền sự kiện bất đồng bộ:** Outbox Relay (hoặc Debezium CDC) đẩy event lên Message Broker (RabbitMQ / Kafka / NATS / Redis Streams / Webhook có retry).
3. **Downstream (LMS) nhận qua ACL & Inbox Idempotent:**
   - LMS kiểm tra `processed_events(event_id)` để bỏ qua nếu trùng (idempotent).
   - Lớp **ACL** của LMS dịch payload sự kiện sang mô hình nội bộ `lms_learners` + `lms_enrollments` trong `lms_db` (có lưu `snapshot_synced_at`, `source_origin = 'mgmt'`, `external_student_id`).
4. **LMS vận hành hoàn toàn tự chủ trên `lms_db`:**
   - Học viên vào học → LMS chỉ đọc/ghi `lms_db`. **Zero runtime call sang App Quản lý!**
   - Quản lý bảo trì, sập server, hay bị **xoá sạch toàn bộ database** → LMS vẫn đọc `lms_db`, xác thực token qua JWKS cache, chấm bài, lưu tiến độ, cấp chứng chỉ **bình thường 100%**.
5. **Reconciliation (Đối soát định kỳ — Không phụ thuộc thời gian thực):**
   - Nếu sau này Quản lý dựng lại hoặc có sự kiện thất lạc trong lúc mạng đứt, chạy job đối soát nhẹ (Snapshot Sync / Resync API bất đồng bộ) theo hướng **additive / non-destructive** (không bao giờ tự động hard-delete lịch sử học tập đang có ở LMS).

### Quy tắc về Khôi phục & Xử lý Bản ghi Nguồn bị Xoá (Tombstone Semantics)
- **[BD-DOM-03 | Sàn]:** Không dùng `Hard Delete` cho thực thể tham chiếu xuyên miền (Học viên, Khoá học, Sản phẩm, Khách hàng). Dùng **Trạng thái vòng đời** (`ACTIVE` → `SUSPENDED` → `ARCHIVED` / `DELETED`) hoặc sự kiện `*.archived.v1`.
- **[BD-DOM-04 | Sàn]:** Khi App nguồn bị xoá/mất liên lạc, App đích KHÔNG được chạy logic tự huỷ dữ liệu cục bộ. Các sự kiện `delete` hàng loạt phải có **Circuit Breaker / Anomaly Guard** (ví dụ: consumer từ chối tự động thu hồi > X% bản ghi trong 5 phút nếu không có cờ xác nhận vận hành — chống thảm hoạ *accidental wipe propagation*).

---

## 5. Tách Lớp Bền vững (Persistence Layer Design — Microsoft DDD)

Theo hướng dẫn *Infrastructure Persistence Layer Design*:
- **Domain Model thuần khiết:** Thực thể nghiệp vụ (`Aggregate Root`, `Entity`, `Value Object`) không phụ thuộc ORM/ODM hoặc thư viện HTTP.
- **Một Repository cho mỗi Aggregate Root:** Không tạo Repository theo từng bảng con (child table). Ghi/sửa bản ghi con phải đi qua Aggregate Root để đảm bảo bất biến nghiệp vụ (invariants).
- **Tách Domain Entity khỏi Persistence Model (ORM/Document) và API DTO:**
  - Thay đổi cột DB hoặc cấu trúc document Mongo không làm thay đổi payload JSON trả ra API (chống breaking change & chống Mass Assignment OWASP API3).
- **1 Transaction = 1 Aggregate (ưu tiên):** Tránh khoá chéo nhiều Aggregate trong cùng 1 transaction; cập nhật sang Aggregate khác (hoặc Bounded Context khác) bằng Domain Event + Outbox.

---

## 6. Checklist Audit Nhanh cho Trục Tách Miền (`A1`, `A2`)

- [ ] Mỗi app/context có DB riêng (hoặc schema + DB user riêng có quyền cô lập)?
- [ ] Có bằng chứng 0 Foreign Key, 0 SQL `JOIN`, 0 Mongo `$lookup`, 0 direct DB query xuyên app?
- [ ] Đã kiểm chứng **Wipe-Test**: tắt hoặc xoá sạch DB của app phụ thuộc (VD: Quản lý), app chính (VD: LMS) vẫn xác thực token, đọc và ghi luồng lõi thành công?
- [ ] Có tách Identity/Auth (hoặc stateless JWKS + local learner profile) để không chết auth khi app Quản lý chết?
- [ ] Mọi đồng bộ xuyên app đi qua hợp đồng (OpenAPI / AsyncAPI) + ACL + Local Snapshot, không phụ thuộc synchronous RPC trong critical path?
- [ ] Có cơ chế chống lan truyền xoá nhầm (Tombstone / Archive / Bulk-delete circuit breaker)?
