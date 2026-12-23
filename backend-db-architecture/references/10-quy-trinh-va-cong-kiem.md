# 10 · Quy trình 4 Chế độ & Các Cổng Kiểm soát (Workflow & Gates)

Tài liệu này quy định trình tự thực thi bắt buộc cho từng tình huống sử dụng skill `backend-db-architecture`. Không nhảy cóc bước, không kết luận kiến trúc bằng suy đoán khi chưa đọc hiện trạng thật.

---

## Bước 0 · Phân loại Chế độ & Phạm vi

Xác định rõ yêu cầu thuộc 1 trong 4 chế độ (hoặc chuỗi kết hợp: VD Audit → Maintain):
1. **Chế độ 1 — Đánh giá / Rà soát (Audit):** Dự án đã có code / DB / API, người dùng muốn biết sai ở đâu, điểm bao nhiêu, và **cần chỉnh gì để chuẩn chỉ**.
2. **Chế độ 2 — Tạo mới (Greenfield):** Khởi tạo dự án mới, thêm app/service độc lập mới (VD: tách thêm LMS bên cạnh Quản lý), thiết kế mới database/API.
3. **Chế độ 3 — Bảo trì & Tiến hoá (Maintain / Refactor):** Tách Shared DB sang Database-per-Service, đổi schema không downtime, nâng cấp phiên bản API, bổ sung Outbox/Contract Test.
4. **Chế độ 4 — Scale & Tối ưu (Scale):** Xử lý nghẽn tải, tối ưu query/index, bổ sung cache/replica/CQRS/sharding/rate-limit.

> **Ngoại lệ sửa nhỏ:** Nếu tác vụ chỉ là thêm 1 endpoint CRUD nội miền đơn giản hoặc 1 cột không phá vỡ cấu trúc, bỏ qua bước lập Blueprint dài nhưng **vẫn bắt buộc kiểm đủ Luật Sàn S1–S8** trên phần vừa sửa: chạy `detect-backend-context.mjs <repo> --changed=origin/<nhánh chính>`, xử lý cảnh báo ở file mình đụng tới. Cảnh báo có từ trước thì ghi lại, không bắt buộc sửa kèm.

---

## Chế độ 1 · Đánh giá & Chấm điểm Dự án Hiện có (Audit)

1. **Quét ngữ cảnh tự động (Bắt buộc):**
   Chạy script chỉ đọc trên thư mục gốc dự án (hoặc từng repo liên quan):
   ```powershell
   node "$HOME\.gemini\config\skills\backend-db-architecture\scripts\detect-backend-context.mjs" "<repo_path>" --pretty
   ```
   *(Nếu `node` không có trên PATH, dùng `"C:\Program Files\nodejs\node.exe"`.)*
   - `status: INCOMPLETE` (exit 2): đọc `coverage`, quét tiếp hoặc đọc tay phần thiếu. Không được kết luận sạch.
   - `confirmed: false`: mở từng `file:line`, bỏ báo nhầm rồi mới đưa vào phát hiện. Cần đủ vị trí của một mã: `--only=<MÃ> --max-samples=200`.
   - `status: CLEAN`: chỉ là không khớp mẫu đã biết. Script không thấy được BOLA, thiếu index, N+1, Wipe-Test: vẫn phải đọc code.
   - Repo có sẵn test kiến trúc (`tests/Architecture`, deptrac, file `*-baseline.json`) thì đọc baseline: đó là danh sách rò rỉ đã đếm sẵn, dùng làm bằng chứng cho A1.
2. **Đọc bằng chứng thực tế:**
   - Đọc cấu trúc thư mục, cấu hình kết nối DB (`.env.example`, `docker-compose*`, config DB), file schema/migration (`prisma/schema.prisma`, `migrations/*`, Mongoose models, SQL DDL), router/controller, middleware auth/error, và event/HTTP client gọi chéo app.
   - Tuyệt đối không phán đoán từ tên thư mục — mọi phát hiện phải dẫn được `file:line` hoặc bảng/collection thật.
3. **Thực hiện Kiểm thử Xoá Sạch (Wipe-Test Analysis):**
   - Lập bảng ma trận các app/module có trong hệ thống.
   - Lần lượt giả định: *"Xoá sạch DB hoặc tắt hẳn App X → truy dấu từng request lõi của App Y xem nó đụng vào bảng/collection/API nào của App X?"*
   - Bất kỳ đường phụ thuộc trực tiếp nào (shared table, FK chéo, sync auth call, sync read call trong critical path) → ghi nhận ngay là **vi phạm Luật Sàn S1 (Mức 4 — CHẶN)**.
   - Phụ thuộc chéo giữa hai **module trong cùng một app** (import Infrastructure, `$lookup` sang collection của module khác) là S1 **mức 3**; lên mức 4 khi xoá dữ liệu module kia làm chết luồng lõi.
4. **Đánh giá 12 tiêu chí (`11-cham-diem.md`)** (với hệ thống lớn ≥ 2 app hoặc ≥ 30 bảng/collection, chia 3 subagent độc lập theo 3 lăng kính).
5. **Tính điểm tất định bằng script:**
   - Ghi `findings.json` (mẫu ở `11-cham-diem.md` §3.3) và chạy `node scripts/score-audit.mjs findings.json --repo <repo> --markdown` để lấy **Cổng (`CHẶN` / `SỬA` / `CHƯA ĐỦ` / `ĐẠT`)** và **Điểm `Q (0–100)`**.
   - Trục không có lỗi vẫn phải ghi vào `checked` đã xem gì. Không đủ thời gian xem hết thì để trục đó trống: script trả `CHƯA ĐỦ` và báo cáo ghi rõ trục nào chưa kiểm.
   - Script trả exit 2 khi Cổng chưa `ĐẠT`: đó là kết quả chấm, không phải lệnh lỗi. Exit 1 mới là đầu vào sai.
6. **Xuất Báo cáo theo `templates/audit-report.md`:**
   - Tóm tắt Cổng + Q + Kết quả Wipe-Test.
   - Bảng phát hiện sắp xếp theo P0 → P3 kèm `file:line`, Mã chuẩn (`S1`, `BD-PG-04`, `OWASP API1`, `RFC 9457`...) và cách sửa cụ thể.
   - **Lộ trình chỉnh sửa theo 3 Đợt:**
     - *Đợt 1 (Gỡ CHẶN / P0):* Bảo mật BOLA/Injection, cô lập blast-radius, sửa mất dữ liệu/tiền.
     - *Đợt 2 (Gỡ SỬA / P1 & Luật Sàn):* Chuẩn hoá DB constraint/index, RFC 9457, OpenAPI, Outbox/Idempotency, tách DB.
     - *Đợt 3 (Chuẩn hoá & Scale / P2–P3):* Pact/Schemathesis CI, Cursor pagination, CQRS/Cache, Observability.

---

## Chế độ 2 · Tạo mới Dự án / Ứng dụng (Greenfield Design)

1. **Làm rõ Yêu cầu Cốt lõi (Tối đa 4–5 câu hỏi nếu thiếu thông tin):**
   - Hệ thống gồm những app/miền độc lập nào? App nào phải sống độc lập khi app khác chết/xoá?
   - Quy mô dự kiến 12–24 tháng tới (user, QPS đọc/ghi, dung lượng dữ liệu)?
   - Stack & DB ưa thích hay mở (PostgreSQL / MongoDB / Polyglot)? Có đa tenant không?
2. **Định ranh giới Miền (Bounded Context & Context Map):**
   - Áp dụng `01-ddd-tach-mien-va-data-sovereignty.md` + khuôn ngành tương ứng trong `du-an/`.
   - Chốt rõ sở hữu từng DB (`mgmt_db`, `lms_db`, `auth_db`...) và chiến lược Auth độc lập (JWKS).
3. **Chọn Engine DB & Ghi ADR:**
   - Soạn ADR bằng `templates/adr-template.md` giải thích rõ vì sao chọn PostgreSQL / MongoDB / Polyglot cho từng miền và cách đạt Wipe-Test.
4. **Thiết kế Chi tiết Bản vẽ (`templates/domain-blueprint.md`):**
   - Mô hình dữ liệu cụ thể (PostgreSQL DDL/DBML hoặc MongoDB Collections + `$jsonSchema` + ESR Indexes).
   - Hợp đồng REST API (OpenAPI 3.1 skeleton + RFC 9457 error model) & Event Contract (AsyncAPI + Outbox).
   - Sơ đồ kiểm chứng Wipe-Test & Checklist bảo mật OWASP.
5. **CỔNG DUYỆT (Bắt buộc dừng hỏi trước khi sinh code diện rộng):**
   - Trình bày Bản vẽ + ADR cho người dùng chốt các quyết định nền tảng (engine DB, ranh giới tách app, quy ước JSON `snake_case`/`camelCase`, chiến lược auth).
   - Chỉ tạo migration / code / OpenAPI đầy đủ sau khi người dùng xác nhận.
6. **Nghiệm thu sau khi sinh code:**
   - Lint OpenAPI bằng `templates/spectral-ruleset.yaml` (nếu có Spectral), kiểm migration, chạy scoped tests đúng phạm vi module vừa tạo.

---

## Chế độ 3 · Bảo trì, Tách Database & Tiến hoá Không Downtime

1. **Đọc hiện trạng & Khóa phạm vi rủi ro:** Chạy `detect-backend-context.mjs` (sửa xong chạy lại với `--changed=origin/<nhánh chính>`), xác định mọi consumer đang gọi API hoặc đọc bảng cần sửa.
2. **Chọn Mẫu Tiến hoá An toàn:**
   - *Đổi schema bảng/collection:* **Expand-Contract** (`03` §6 cho PostgreSQL, `04` §5 cho MongoDB).
   - *Tách Shared DB sang tách biệt từng app:* **Lộ trình 6 bước Strangler Fig + Outbox + ACL** (`09` §4).
   - *Đổi API đang có client dùng:* Additive change hoặc version song song + header `Deprecation`/`Sunset` (`05` §4).
3. **Bảo vệ bằng Hợp đồng trước khi sửa:** Viết/chạy Contract Test (Pact) hoặc Integration Test cho các consumer hiện có trước khi chạm vào schema/endpoint.
4. **Triển khai từng đợt nhỏ có Rollback:** Không bao giờ gộp bước *Expand* và bước *Contract (DROP)* vào cùng 1 bản phát hành.
5. **Xác minh sau mỗi đợt:** Đối soát dữ liệu (0% lệch) → Cắt quyền DB cũ → Chạy Wipe-Test trên staging.

---

## Chế độ 4 · Scale & Tối ưu Hiệu năng

1. **Đo trước, tối ưu sau (Cấm đoán mù):** Thu thập truy vấn chậm nhất, `EXPLAIN (ANALYZE, BUFFERS)` (PostgreSQL) hoặc `explain("executionStats")` (MongoDB), chỉ số CPU/IOPS/Connection Pool/Memory, và p95/p99 latency.
2. **Thang tối ưu theo chi phí thấp → cao (`08` §7):**
   - Sửa N+1, thêm đúng index (Composite/Partial/Covering/ESR), cắt payload thừa, chỉnh Connection Pool (PgBouncer).
   - Chuyển tác vụ nặng sang bất đồng bộ (`202 Accepted` + Queue/Outbox).
   - Thêm Cache (Redis Cache-Aside + anti-stampede) & Read Replicas cho tải đọc.
   - Partitioning / Bucket Pattern / CQRS / Tách cụm DB riêng theo app / Sharding khi vượt trần 1 node.
3. **Kiểm chứng định lượng:** So sánh số đo p95 latency, `Buffers read` / `totalDocsExamined`, và tỷ lệ lỗi trước và sau thay đổi.
