---
name: backend-db-architecture
description: >-
  Chuẩn kiến trúc Backend, API và Database dùng chung cho MỌI dự án (PostgreSQL, MongoDB, Polyglot; Monolith module hoá đến Microservices) — dựa trên DDD/Bounded Context, Data Sovereignty (Database-per-Service), Zalando RESTful Guidelines, Google AIP, Microsoft REST Guidelines, OpenAPI 3.1, RFC 9110/9457, OWASP API Security Top 10, OAuth 2.0 RFC 9700, CQRS, Saga, Transactional Outbox, AsyncAPI, Pact và Schemathesis. Dùng khi đánh giá / chấm điểm / rà soát kiến trúc backend & database dự án đang chạy, thiết kế mới từ đầu (greenfield), tách dữ liệu dùng chung để đảm bảo tách biệt blast-radius (ví dụ: xoá sạch dữ liệu app Quản lý thì app LMS vẫn sống và chạy bình thường), thiết kế schema PostgreSQL hoặc MongoDB, chuẩn hoá REST/Event API, bảo trì / migrate zero-downtime, hoặc lập kế hoạch scale hệ thống. Triggers: 'đánh giá kiến trúc backend', 'rà soát database', 'thiết kế database', 'chuẩn hoá API', 'tách database', 'database per service', 'bounded context', 'kiến trúc MongoDB', 'kiến trúc PostgreSQL', 'thiết kế hệ thống LMS', 'audit backend', 'scale backend', 'migration zero-downtime', 'outbox', 'saga', 'contract testing', 'RFC 9457', 'OWASP API'.
---

# Chuẩn Kiến Trúc Backend, API & Database (`backend-db-architecture`)

Phiên bản 1.0.0 — xem [CHANGELOG.md](./CHANGELOG.md). Danh mục toàn bộ tài liệu gốc chính thống: [00-nguon-chuan.md](./references/00-nguon-chuan.md).

## Phạm vi & ba tầng

Áp dụng cho mọi hệ thống backend & cơ sở dữ liệu (PostgreSQL, MongoDB, hoặc Polyglot; từ Modular Monolith đến Microservices). Không phụ thuộc framework (Node/NestJS, Laravel/PHP, Spring Boot, Go, Python/FastAPI, .NET đều dùng chung chuẩn này). Giao diện Web dùng `uiux-web`, Mobile dùng `uiux-app-mobile` / `flutter-architecture`.

- **Tầng 1 — Lõi kiến trúc & hợp đồng (`references/01…09`)**: chuẩn chung về tách miền (DDD / Data Sovereignty), thiết kế dữ liệu, chuyên sâu PostgreSQL, chuyên sâu MongoDB, chuẩn REST API & OpenAPI, chuẩn HTTP & lỗi (RFC 9110 / 9457), bảo mật API (OWASP / OAuth 2.0 / OIDC / JWT), tích hợp phân tán & scale (Gateway, ACL, CQRS, Outbox, Saga, AsyncAPI), kiểm thử hợp đồng & vận hành (Pact, Schemathesis, Spectral, Expand-Contract).
- **Tầng 2 — Khuôn dự án theo ngành (`references/du-an/`)**: bản vẽ kiến trúc & dữ liệu mẫu cho từng loại hệ thống:
  - `lms-va-quan-ly.md`: Hệ thống học tập đa ứng dụng (LMS + Quản lý / SIS / CRM / Tài chính — chuẩn mẫu **Kiểm thử Xoá Sạch**).
  - `erp-crm-tai-chinh.md`: ERP, CRM, Kho, Sổ cái kế toán / Tài chính.
  - `ecommerce-marketplace.md`: Thương mại điện tử, Sàn, Đặt hàng & Tồn kho.
  - `saas-multi-tenant.md`: SaaS B2B đa khách hàng (Multi-tenant) & nền tảng sự kiện.
- **Tầng 3 — Quy trình, chấm điểm & công cụ máy (`references/10…11`, `scripts/`, `templates/`)**: quy trình 4 chế độ, bộ tiêu chí 12 trục, cổng giao `CHẶN / SỬA / ĐẠT` + điểm `Q (0–100)`, script quét ngữ cảnh & tính điểm tự động, mẫu ADR / Audit Report / Blueprint / Spectral Ruleset.

**Thứ tự ưu tiên khi xung đột:** An toàn dữ liệu & Bảo mật (OWASP / Data Sovereignty) **>** Toàn vẹn nghiệp vụ ngành **>** Chuẩn lõi API/DB **>** Tối ưu hiệu năng cục bộ.

**Bậc bằng chứng:**
- **A (Chuẩn mở / RFC / Spec):** RFC 9110, RFC 9457, RFC 9700, RFC 7519, OpenAPI 3.1, AsyncAPI, OIDC Core, PostgreSQL / MongoDB Official Docs.
- **B (Chuẩn công nghiệp được kiểm chứng diện rộng):** OWASP API Top 10, Zalando RESTful Guidelines, Google AIP, Microsoft REST & Azure Architecture Guides, Martin Fowler / Chris Richardson (`microservices.io`).
- **C (Thực hành kỹ thuật chuyên ngành & công cụ chuẩn):** DDD Crew, Pact, Schemathesis, Spectral, Prisma / DBML / SchemaSpy.

**Mức luật:**
- **Sàn (Floor):** Không được miễn. Vi phạm bất kỳ luật Sàn nào → **không đạt cổng** (`CHẶN` hoặc `SỬA`), bắt buộc khắc phục trước khi lên production.
- **Chuẩn (Standard):** Áp dụng mặc định; chỉ được miễn khi ghi rõ **ADR** (`templates/adr-template.md`) nêu lý do, rủi ro và phương án bù.
- **Hoàn thiện (Polish):** Khuyến nghị tăng khả năng mở rộng và bảo trì lâu dài; không chặn phát hành.

---

## Bốn chế độ làm việc (chi tiết: [10-quy-trinh-va-cong-kiem.md](./references/10-quy-trinh-va-cong-kiem.md))

Chọn đúng chế độ ngay từ bước 0:

| Chế độ | Khi nào dùng | Đầu ra bắt buộc |
|---|---|---|
| **1. Đánh giá (Audit)** | Rà soát dự án đang chạy, tìm lỗ hổng kiến trúc / DB / API, lập danh sách cần chỉnh để chuẩn chỉ | Chạy `detect-backend-context.mjs` → Chấm 12 tiêu chí → Chạy `score-audit.mjs` → Báo cáo theo `templates/audit-report.md` (Cổng + Q + Kiểm thử Xoá Sạch + Lộ trình sửa theo Đợt 1/2/3) |
| **2. Tạo mới (Greenfield)** | Khởi tạo dự án mới, thêm app/service mới (ví dụ thêm LMS bên cạnh Quản lý), thiết kế schema/API mới | Bản thiết kế theo `templates/domain-blueprint.md` + ADR chọn DB (`PostgreSQL` / `MongoDB` / `Polyglot`) + OpenAPI/AsyncAPI spec + DBML/Schema → **Chờ duyệt rồi mới sinh code** |
| **3. Bảo trì & Tiến hoá (Maintain)** | Tách database dùng chung, đổi schema không downtime, nâng phiên bản API, dọn nợ kiến trúc | Chiến lược **Expand-Contract** (DB) + **Strangler Fig / ACL** (tách app) + **Contract Tests (Pact)** → Triển khai từng bước an toàn có rollback |
| **4. Scale & Phân tán (Scale)** | Chịu tải cao, nghẽn query, chuyển từ Monolith sang đa service, đồng bộ đa app | Profiling thật (`EXPLAIN ANALYZE` / `executionStats`) → Index/Partition/Replica → CQRS / Outbox / Saga / Cache / Rate Limit → Kiểm tải & xác minh độ trễ |

**Quy tắc cổng bắt buộc:**
1. Luôn chạy `node scripts/detect-backend-context.mjs <repo> --pretty` (nếu `node` không có trên PATH thì gọi `"C:\Program Files\nodejs\node.exe"`) trước khi kết luận về repo có sẵn.
2. Không sửa schema production hoặc phá vỡ hợp đồng API đang chạy khi chưa có **phương án tương thích ngược (Expand-Contract)** và được người dùng xác nhận bản thiết kế / ADR.
3. Khi đánh giá kiến trúc hệ thống lớn, dùng cơ chế **3 lăng kính độc lập** (`11-cham-diem.md` §4): (1) Dữ liệu & Tách miền, (2) API Contract & Bảo mật, (3) Phân tán, Hiệu năng & Vận hành.

---

## Luật Sàn (Hard Floor Rules — Bất khả xâm phạm)

| Mã | Luật Sàn | Yêu cầu cụ thể | Nguồn |
|---|---|---|---|
| **S1** | **Chủ quyền dữ liệu & Kiểm thử Xoá Sạch (Wipe-Test)** | Mỗi ứng dụng / Bounded Context sở hữu bộ dữ liệu riêng (DB vật lý/logic riêng hoặc schema riêng kèm DB user/role cô lập). **Cấm** app A đọc/ghi trực tiếp bảng/collection của app B, **cấm** Foreign Key hoặc `JOIN` / `$lookup` xuyên ranh giới app. **Kiểm chứng bắt buộc:** nếu xoá sạch toàn bộ dữ liệu của app Quản lý, app LMS (và mọi app ngang hàng khác) vẫn đăng nhập/xác thực token hợp lệ, đọc/ghi luồng lõi bình thường, không chết 500, không mất dữ liệu học tập. | `01`, `du-an/lms-va-quan-ly` |
| **S2** | **Tích hợp qua Hợp đồng & ACL** | Mọi giao tiếp xuyên app/miền phải đi qua **API công khai có hợp đồng (OpenAPI)** hoặc **Domain Events (AsyncAPI)** thông qua **Anti-Corruption Layer (ACL)**. App tiêu thụ lưu **bản chiếu cục bộ (Local Read-Model / Snapshot / Extended Reference)** bằng ID mờ (`external_*_id`) để tự vận hành độc lập khi nguồn gốc tắt hoặc bị xoá. | `01`, `08` |
| **S3** | **Không mất/sai sự kiện khi ghi đa bước (Outbox & Idempotency)** | Cấm dual-write không bảo vệ (ghi DB rồi gọi `publish()` / HTTP ngoài transaction mà không có cơ chế phục hồi). Mọi sự kiện tích hợp quan trọng dùng **Transactional Outbox**; mọi consumer và API ghi nhạy cảm (thanh toán, ghi danh, tạo đơn, webhook) phải **Idempotent** (`Idempotency-Key` / `event_id` deduplication). | `08`, `05` |
| **S4** | **Toàn vẹn dữ liệu ở tầng DB** | Không chỉ validate ở code app. **PostgreSQL:** bắt buộc PK, `NOT NULL`, `UNIQUE`, `CHECK`, `FOREIGN KEY` nội miền; tiền dùng `NUMERIC(p,s)` hoặc minor units `BIGINT` (cấm `FLOAT`/`DOUBLE`); thời gian dùng `TIMESTAMPTZ` UTC. **MongoDB:** bắt buộc `$jsonSchema` validation cho collection lõi, cấm mảng tăng vô hạn (unbounded array, trần 16MB BSON), tiền dùng `Decimal128` hoặc integer minor units, có `schemaVersion`. | `02`, `03`, `04` |
| **S5** | **Hợp đồng API & Lỗi chuẩn RFC 9457** | API phát triển theo **API-First (OpenAPI 3.1)**, không phá vỡ tương thích ngược trên cùng major version. Mọi lỗi HTTP 4xx/5xx trả định dạng thống nhất **RFC 9457 Problem Details** (`application/problem+json`: `type`, `title`, `status`, `detail`, `instance`, `traceId`, `errors[]`) — cấm lộ stack trace, SQL/Mongo query, tên bảng nội bộ. Mọi endpoint danh sách phải có giới hạn phân trang (`limit` max). | `05`, `06` |
| **S6** | **An toàn truy cập & Xác thực (OWASP Top 10)** | Mọi endpoint truy cập tài nguyên theo ID phải kiểm quyền sở hữu & tenant (**chống BOLA/API1 & BFLA/API5**); chỉ cho phép trường cho phép ghi (**chống BOPLA/Mass Assignment API3**); bắt buộc rate-limit / pagination cap (**API4**); OAuth 2.0 theo **RFC 9700** (PKCE, cấm Implicit/ROPC); JWT theo **RFC 7519** (khóa cứng `alg`, kiểm `iss/aud/exp`, xác thực độc lập qua JWKS để không lệ thuộc DB của app Quản lý); cấm ghép chuỗi SQL/NoSQL injection. | `07` |
| **S7** | **Migration an toàn (Expand-Contract)** | Mọi thay đổi schema trên hệ thống đang chạy phải có file migration có kiểm soát phiên bản, không khoá bảng dài trên production (PostgreSQL: `CREATE INDEX CONCURRENTLY`, `lock_timeout`, `NOT VALID` constraint; MongoDB: dual-read/lazy backfill với `schemaVersion`). Cấm sửa trực tiếp cấu trúc bảng/collection phá vỡ code bản đang chạy trước khi deploy xong. | `03`, `04`, `09` |
| **S8** | **Chống sự thật giả về kiểm thử & vận hành** | Không gắn nhãn "đạt chuẩn" nếu chưa có hợp đồng kiểm được (Spectral / OpenAPI lint, Contract test hoặc integration test cho luồng lõi) và chưa chứng minh **Wipe-Test** bằng kiến trúc cụ thể (không đoán). Mọi phát hiện đánh giá phải trích dẫn chính xác `file:line` hoặc bảng/collection thật. | `09`, `11` |

---

## Quyết định nhanh: Chọn Database & Mô hình Tách Miền

| Tình huống | Lựa chọn chuẩn | Ghi chú |
|---|---|---|
| Dữ liệu giao dịch chặt, tài chính, tồn kho, quan hệ nhiều chiều, báo cáo tổng hợp phức tạp | **PostgreSQL** | ACID chuẩn, `CHECK`/`EXCLUDE` constraint, CTE, Window Functions, RLS đa tenant, `JSONB` cho metadata linh hoạt |
| Nội dung linh hoạt theo cây/tài liệu (bài học LMS, ngân hàng câu hỏi, catalog đa thuộc tính, event log, CMS, cấu hình động) | **MongoDB** | Aggregate 1-document atomic, Embedded vs Extended Reference, Bucket/Attribute/Subset patterns, dễ scale ngang |
| Hệ thống đa ứng dụng (VD: Quản lý/Tài chính + LMS/Nội dung) | **Polyglot** (Quản lý: PostgreSQL · LMS: MongoDB hoặc PostgreSQL riêng) — hoặc **thuần 1 engine nhưng 2 DB độc lập** | Quan trọng nhất là **tách quyền sở hữu dữ liệu (S1)**, không bắt buộc phải khác công nghệ DB mới tách được |
| Giai đoạn đầu (1 team nhỏ, < 5 dev) vẫn muốn chống chết chùm | **Modular Monolith + Database/Schema-per-Context** | Tách module + tách DB/schema + tách DB user ngay từ ngày 1, giao tiếp nội bộ qua Outbox/Event Bus trong process hoặc broker → sau này tách thành service riêng trong vài ngày mà không phải gỡ rối DB |
| Nhiều team độc lập, nhịp deploy và tải khác hẳn nhau | **Microservices + Database-per-Service** | API Gateway / BFF bên ngoài, ACL + Outbox + AsyncAPI + Pact bên trong |

---

## Đọc gì khi nào (Progressive Disclosure)

Chỉ đọc những tệp liên quan trực tiếp tới nhiệm vụ hiện tại để tiết kiệm ngữ cảnh:

| Nhiệm vụ | Tệp cần đọc theo thứ tự |
|---|---|
| **Đánh giá / Chấm điểm dự án đang có** | Chạy `scripts/detect-backend-context.mjs` → `10-quy-trinh-va-cong-kiem.md` → `11-cham-diem.md` → `01` + (`03` hoặc `04`) + `05` + `07` → Dùng `scripts/score-audit.mjs` & `templates/audit-report.md` |
| **Tách hệ thống dùng chung DB (VD: Quản lý & LMS)** | `01-ddd-tach-mien-va-data-sovereignty.md` → `du-an/lms-va-quan-ly.md` → `08-tich-hop-phan-tan-va-scale.md` → `09-kiem-thu-contract-va-van-hanh.md` (§5 Gỡ rối Shared DB) |
| **Thiết kế dự án mới (Greenfield)** | `10-quy-trinh-va-cong-kiem.md` → `01` → `02-chon-db-va-thiet-ke-tong-quat.md` → `du-an/<loại-dự-án>.md` → (`03-postgresql.md` và/hoặc `04-mongodb.md`) → `05` → `templates/domain-blueprint.md` |
| **Thiết kế / Tối ưu PostgreSQL** | `02-chon-db-va-thiet-ke-tong-quat.md` → `03-postgresql.md` |
| **Thiết kế / Tối ưu MongoDB** | `02-chon-db-va-thiet-ke-tong-quat.md` → `04-mongodb.md` |
| **Xây chuẩn REST API, OpenAPI, Lỗi HTTP** | `05-api-restful-va-contract.md` → `06-http-va-xu-ly-loi.md` → `templates/spectral-ruleset.yaml` |
| **Rà soát Bảo mật API, OAuth2, JWT** | `07-bao-mat-api-va-auth.md` |
| **Thiết kế CQRS, Outbox, Saga, Gateway, ACL, Scale** | `08-tich-hop-phan-tan-va-scale.md` |
| **Contract Testing (Pact), Fuzz (Schemathesis), Migration** | `09-kiem-thu-contract-va-van-hanh.md` |
| **Tra cứu nguồn chuẩn gốc & quy chiếu mã luật** | `00-nguon-chuan.md` |
