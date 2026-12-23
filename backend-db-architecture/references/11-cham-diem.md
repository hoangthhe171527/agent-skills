# 11 · Bộ Tiêu chí Chấm điểm Kiến trúc Backend & Database (12 Trục)

Tài liệu này định nghĩa chuẩn chấm điểm khách quan dùng trong Chế độ 1 (Audit) và bước nghiệm thu sau tái cấu trúc. Mọi phép tính điểm được tự động hoá bằng [score-audit.mjs](../scripts/score-audit.mjs).

> **Hai đầu ra tách bạch (không trộn lẫn):**
> 1. **Cổng giao (`CHẶN` / `SỬA` / `CHƯA ĐỦ` / `ĐẠT`):** Quyết định bởi lỗi mức 4, mức 3 và vi phạm Luật Sàn (`S1`–`S8`). Một lỗi Sàn duy nhất đủ để chặn đạt chuẩn dù điểm Q cao.
> 2. **Điểm chất lượng `Q (0–100)`:** Phản ánh độ trưởng thành tổng thể để so sánh trước/sau tái cấu trúc hoặc giữa các dự án. **Chuẩn lên production: Cổng `ĐẠT` và `Q ≥ 80`.**

---

## 1. Mười Hai Trục Tiêu chí (`A1`–`A12`)

Tổng trọng số tối đa = **15** (`A1`, `A2`, `A7` nhân hệ số **2** vì là 3 trụ cột sống còn: cô lập dữ liệu, toàn vẹn dữ liệu và bảo mật).

| Mã | Trục tiêu chí | Trọng số | Câu hỏi kiểm định cốt lõi | Luật Sàn gắn liền |
|---|---|---:|---|---|
| **A1** | **Chủ quyền Dữ liệu & Tách Miền (Wipe-Test)** | **2** | Mỗi app/miền có DB/schema & quyền DB riêng? Không có FK/JOIN/`$lookup`/shared-table xuyên app? Xoá sạch app Quản lý thì LMS có sống 100% không? | **S1, S2** |
| **A2** | **Thiết kế Schema & Toàn vẹn Dữ liệu (PG / Mongo)** | **2** | Khóa chính đúng chuẩn (UUIDv7/IDENTITY/ObjectId)? Tiền không dùng `FLOAT`? Thời gian UTC? PostgreSQL có `NOT NULL`/`CHECK`/`UNIQUE`/FK nội miền? MongoDB có `$jsonSchema`, chống unbounded array, chọn đúng Embed vs Reference? | **S4** |
| **A3** | **Chiến lược Index & Hiệu năng Truy vấn** | **1** | Có index trên mọi cột FK (PG)? Tuân thủ Composite prefix / ESR (Mongo)? Có Partial/Covering/TTL/Bucket khi cần? Không có N+1, `COLLSCAN`/`Seq Scan` bảng lớn? | — |
| **A4** | **Migration & Tiến hoá Schema An toàn** | **1** | Mọi thay đổi schema có migration version hoá? Tuân thủ Expand-Contract (`CONCURRENTLY`, `lock_timeout`, `NOT VALID`, hoặc `schema_version` Mongo)? Rollback được mà `down()` không xoá bảng? | **S7** |
| **A5** | **Hợp đồng REST API & Tương thích ngược** | **1** | Có OpenAPI 3.1 là nguồn sự thật? Đặt tên tài nguyên & JSON nhất quán (Zalando/AIP)? Có envelope, phân trang có trần `limit` (ưu tiên cursor), versioning & không breaking change? | **S2, S5** |
| **A6** | **Ngữ nghĩa HTTP & Xử lý Lỗi Chuẩn** | **1** | Dùng đúng HTTP method (Safe/Idempotent) & Status Code (không trả `200` cho lỗi)? Mọi lỗi theo **RFC 9457 `application/problem+json`** có `code` & `trace_id`, không lộ stack trace? | **S5** |
| **A7** | **Bảo mật API, Auth & Cô lập Quyền** | **2** | Chặn BOLA/IDOR & BFLA? Tách DTO chống BOPLA/Mass Assignment? Rate limit & body cap? OAuth2 RFC 9700 (PKCE, không Implicit/ROPC)? JWT RFC 7519 khoá cứng `alg` & xác thực độc lập JWKS? Chống SQL/NoSQL injection & SSRF? | **S6** |
| **A8** | **Tích hợp Xuyên miền, ACL & Event Contract** | **1** | Giao tiếp liên app qua OpenAPI/AsyncAPI + lớp **ACL**? App đích lưu bản chiếu cục bộ + có cơ chế Tombstone/chống lan truyền xoá nhầm? Không synchronous call vào app phụ thuộc trên critical path? | **S2** |
| **A9** | **Nhất quán Phân tán, Outbox, Idempotency & Saga** | **1** | Không dual-write trần — có **Transactional Outbox** + **Idempotent Inbox/Key** cho thanh toán/ghi danh/webhook? Xử lý event đến sai thứ tự & DLQ? Dùng Saga đúng chỗ thay vì 2PC? | **S3** |
| **A10** | **Gateway, Chịu lỗi & Khả năng Scale** | **1** | API Gateway gọn (không chứa business logic)? Có timeout/circuit breaker/backoff? Connection pooling chuẩn (PgBouncer/pool cap)? Chiến lược cache, read replica, partitioning/CQRS rõ ràng? | **S2** |
| **A11** | **Kiểm thử Hợp đồng & Tự động hoá Chất lượng** | **1** | Có Spectral lint OpenAPI? Có Contract Testing (**Pact**) giữa các app/client? Có fuzz/conformance test (Schemathesis/Dredd/Newman)? Có test tự động kiểm tra BOLA & Wipe-Test? | **S8** |
| **A12** | **Quan sát, Vận hành & Khôi phục** | **1** | Log JSON có `trace_id` & che PII? Tách `/health/live` vs `/health/ready` (Readiness không phụ thuộc app ngang hàng)? Có backup/PITR riêng từng DB và thử restore định kỳ? | **S8** |

---

## 2. Thang Mức độ Nghiêm trọng (0–4)

| Mức | Độ ưu tiên | Nghĩa | Ví dụ điển hình |
|---:|---|---|---|
| **4** | **P0 — Thảm hoạ** | Phá **Wipe-Test** (xoá app Quản lý làm chết LMS); lỗ hổng **BOLA/BFLA/Injection** cho phép đọc/sửa dữ liệu người/tenant khác; mất/sai tiền (`FLOAT`, không transaction, dual-write mất giao dịch); `ON DELETE CASCADE` xuyên miền xoá bay dữ liệu học tập; migration khoá chết production | Shared DB có FK giữa `mgmt.students` và `lms.submissions`; JWT không kiểm chữ ký / `alg: none`; `req.body` gán thẳng vào DB model cập nhật được `role` |
| **3** | **P1 — Lớn (Sàn)** | Vi phạm bất kỳ **Luật Sàn (`S1`–`S8`)** không ở mức thảm hoạ tức thì; thiếu ràng buộc toàn vẹn ở DB; không có giới hạn `limit` phân trang; lỗi trả HTTP `200` hoặc không chuẩn RFC 9457 / lộ stack trace; MongoDB có mảng tăng vô hạn hoặc không `$jsonSchema`; thiếu `Idempotency-Key` trên API tạo đơn/thanh toán; dùng chung DB user siêu quyền | Trả lỗi `{ ok: false, msg: err.stack }` với HTTP 200; thiếu `Idempotency-Key` ở `POST /payments`; MongoDB `$push` log vô hạn vào doc `course` |
| **2** | **P2 — Nhỏ** | Lệch chuẩn thiết kế gây khó bảo trì/scale trung hạn: thiếu index FK, N+1 ở màn ít tải, dùng offset pagination cho feed lớn, không có OpenAPI/AsyncAPI spec, không có Pact/Spectral trong CI, trộn `camelCase` và `snake_case`, thiếu `ETag` | Bảng `enrollments` thiếu index trên `course_id`; API dùng `/getStudentList` thay vì `GET /students` |
| **1** | **P3 — Hoàn thiện** | Điểm cải tiến giúp gọn/đẹp hơn: bổ sung Covering index, chuẩn hoá header `RateLimit-*`, sinh ERD SchemaSpy tự động | Thiếu header `Location` ở một endpoint `201` nội bộ |
| **0** | — | Không phải lỗi / Đạt chuẩn | — |

---

## 3. Công thức Tính Cổng & Điểm Chất lượng `Q`

Công thức này được hiện thực chính xác trong [score-audit.mjs](../scripts/score-audit.mjs):

### 3.1 Quy tắc Cổng giao
- **`CHẶN`**: Có $\ge 1$ phát hiện mức `4` (P0).
- **`SỬA`**: Không có mức `4`, nhưng có $\ge 1$ phát hiện mức `3` (P1) **hoặc** có vi phạm Luật Sàn. `rule` có mã `S1`–`S8` thì script tự tính là vi phạm Sàn, không cần ghi `floor: true`.
- **`CHƯA ĐỦ`**: Chưa thấy lỗi mức 3–4 nhưng còn trục chưa kiểm. Không được báo là đạt.
- **`ĐẠT`**: Cả 12 trục đã kiểm có bằng chứng (hoặc N/A có lý do), không có mức `4`, không có mức `3`, không có vi phạm Luật Sàn. **Chuẩn bàn giao khi `Cổng = ĐẠT` và `Q ≥ 80`.**

### 3.2 Quy tắc Tính Điểm `Q (0–100)`
1. Gán mỗi phát hiện về đúng **1 trục (`A1`–`A12`)**. Một nguyên nhân gốc lặp ở nhiều file (VD: toàn bộ controller không trả RFC 9457) tính là **1 phát hiện** với `scope: "systemic"` (hệ thống) thay vì nhân 50 lần.
2. Điểm từng trục $d_i \in [0, 4]$:
   - Trục nằm trong `checked` (đã xem, không có lỗi): $d_i = 4$. Trục chưa kiểm **không** được 4 điểm: nó bị loại khỏi $E$ và kéo Cổng về `CHƯA ĐỦ`.
   - Nếu có phát hiện:
     $$d_i = \max\!\Big(0,\; 4 - \text{maxSev}_i - 0.5 \times \max(0,\, \text{countSevGe2}_i - 1) - \text{systemicPenalty}_i\Big)$$
     trong đó $\text{systemicPenalty}_i = 0.5$ nếu phát hiện nặng nhất của trục có `scope: "systemic"` (ảnh hưởng diện rộng/toàn hệ thống), ngược lại `0`.
3. Điểm tổng hợp:
   $$Q = \text{round}\!\left(\max\!\left(0,\; 100 \times \frac{\sum_{i \in E} w_i d_i}{\sum_{i \in E} 4 w_i} - 2\sqrt{S}\right)\right)$$
   - $E$: tập các trục được đánh giá (trục `not_applicable` như `A9` trên 1 CRUD app đơn giản không tích hợp sẽ loại khỏi cả tử và mẫu, ghi rõ lý do và `Q 86 (11/12 tiêu chí)`).
   - $S$: số phát hiện có `severity === 4` hoặc `floor === true`.

**Dòng tóm tắt chuẩn:**
`Cổng CHẶN · Q 54 (12/12 tiêu chí) · 2×P0 · 4×P1 · 5×P2 · 2×P3 · vi phạm Sàn: 5`

### 3.3 Mẫu `findings.json`

Trục nào cũng phải có mặt: có lỗi thì ở `findings`, xem rồi không lỗi thì ở `checked`, không áp dụng thì ở `notApplicable`. Script từ chối chấm khi thiếu bằng chứng, và khi có `--repo` thì từ chối cả `file:dòng` không có thật.

```json
{
  "project": "Ví dụ",
  "findings": [
    { "id": "F-01", "axis": "A5", "severity": 3, "scope": "local", "rule": "S5 / OWASP API4",
      "title": "Danh sách tenant không chặn per_page", "evidence": "modules/Tenant/Http/TenantController.php:45" }
  ],
  "checked": {
    "A1": ["tests/Architecture/module-boundaries-baseline.json", "cmd: xoá mgmt_db ở staging, chạy test luồng học → 42 đạt, 0 lỗi 500"],
    "A2": ["database/migrations/2026_12_03_core_validators.php:18"],
    "A3": ["cmd: explain orders.list → IXSCAN, 20 docs / 20 kết quả"],
    "A4": ["database/migrations/2026_12_01_add_index.php:22"],
    "A6": ["app/Http/Middleware/ProblemDetails.php:20"],
    "A7": ["routes/api.php:31", "modules/Order/Policies/OrderPolicy.php:14"],
    "A8": ["docs/events/asyncapi.yaml:1"],
    "A10": ["app/Support/Http/CircuitBreaker.php:40"],
    "A11": ["cmd: spectral lint docs/openapi.yaml → 0 lỗi"],
    "A12": ["routes/api.php:9"]
  },
  "notApplicable": { "A9": "Một app CRUD nội bộ, không phát sự kiện, không gọi thanh toán" }
}
```

---

## 4. Giao thức Rà soát 3 Lăng kính Độc lập (Cho Hệ thống Trung bình / Lớn)

Để tránh thiên kiến xác nhận (confirmation bias) khi đánh giá dự án có ≥ 2 ứng dụng hoặc ≥ 20 endpoint / bảng, có thể chạy **3 subagent đọc-chỉ ngữ cảnh sạch** song song (mỗi subagent chỉ soi phần việc của mình), rồi hợp nhất loại trùng theo nguyên nhân gốc và chạy `score-audit.mjs`:

| Lượt | Lăng kính chuyên sâu | Trục phụ trách | Điểm soi đầu tiên |
|---|---|---|---|
| **Lượt 1** | **Kiến trúc sư Dữ liệu & Tách Miền** | `A1, A2, A3, A4` | Kết nối DB, quyền DB user, bảng/collection dùng chung, FK/`JOIN`/`$lookup` chéo app, kiểu tiền/ngày, constraints, `$jsonSchema`, index, migration & **Wipe-Test** |
| **Lượt 2** | **Kiến trúc sư API & Bảo mật** | `A5, A6, A7` | OpenAPI spec, đặt tên & phân trang, format lỗi RFC 9457, kiểm soát BOLA/BFLA/BOPLA, OAuth2/JWT verification (JWKS vs DB lookup), rate limit, injection, SSRF |
| **Lượt 3** | **Kiến trúc sư Phân tán & Vận hành** | `A8, A9, A10, A11, A12` | Dual-write vs Outbox, ACL, đồng bộ event & chống xoá nhầm, Idempotency, Saga/CQRS, Gateway/Timeout/Pool, Pact/Schemathesis/Spectral, Health/Logging/Backup |
