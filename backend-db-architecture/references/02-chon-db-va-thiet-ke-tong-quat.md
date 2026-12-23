# 02 · Chọn Database, Quy trình Thiết kế Dữ liệu & Chuẩn chung (PostgreSQL · MongoDB · Polyglot)

> **Nguồn chuẩn:** `awesome-database-design`, `db-schema-design-guidelines`, `database-design-guide`, `awesome-database-modelling-design`, `alextanhongpin/database-design`, Microsoft *Data Considerations*, DBML (`dbdiagram.io`), Prisma, DrawSQL, DBeaver, SchemaSpy.

---

## 1. Ma trận Chọn Cơ sở dữ liệu (PostgreSQL vs MongoDB vs Polyglot)

Không chọn DB theo thói quen hay xu hướng — chọn theo **đặc tính tải, bất biến dữ liệu (invariants) và mẫu truy cập (access patterns)**.

| Tiêu chí đánh giá | **PostgreSQL** (Relational + JSONB) | **MongoDB** (Document Store) | Ghi chú quyết định |
|---|---|---|---|
| **Toàn vẹn quan hệ & giao dịch ACID nhiều bảng** | **Xuất sắc** (FK nội miền, `CHECK`, `EXCLUDE`, Serializable/Repeatable Read) | Hỗ trợ multi-doc ACID nhưng **tốn hiệu năng**; thiết kế tốt phải đạt **Single-Document Atomicity** | Tài chính, sổ cái, tồn kho, đặt chỗ, ERP → **PostgreSQL** |
| **Truy vấn ad-hoc, báo cáo, `JOIN`, `GROUP BY`, Window Functions** | **Xuất sắc** (Query planner trưởng thành, CTE, Materialized View) | Aggregation Pipeline mạnh nhưng phức tạp & chậm nếu phải `$lookup` nhiều tầng | Báo cáo quản trị, đối soát, BI nội bộ → **PostgreSQL** |
| **Cấu trúc tài liệu phân cấp sâu / đa hình / thay đổi nhanh** | Làm được bằng `JSONB` + GIN nhưng sửa sâu trong JSONB cồng kềnh | **Xuất sắc** (Bài học LMS đa dạng block, ngân hàng câu hỏi, catalog đa thuộc tính, hồ sơ cấu hình) | Nội dung linh hoạt, CMS, bài học, quiz, catalog → **MongoDB** (hoặc Postgres `JSONB` nếu hệ thống nhỏ muốn 1 engine) |
| **Ghi tốc độ cao / chuỗi sự kiện / nhật ký truy cập** | Tốt với Partitioning + BRIN (hoặc TimescaleDB) | **Xuất sắc** với **Bucket Pattern** + Time Series Collection + TTL Index | Tracking học tập, telemetry, audit log lượng lớn → **MongoDB** hoặc **PostgreSQL Partitioned** |
| **Scale ngang (Sharding tự nhiên)** | Scale dọc rất khoẻ trước; sharding cần Citus/cấu trúc app | **Tích hợp sẵn Sharding** theo Shard Key | Chỉ shard khi thực sự vượt khả năng 1 node mạnh + Read Replicas |
| **Độ trưởng thành quản trị & bảo vệ schema** | Bắt buộc schema chặt ngay tại DB | Cần chủ động bật **`$jsonSchema` validation** + `schema_version` để tránh "schema-less thành chaos" | Với MongoDB, **cấm để collection lõi không có validator** |

### Nguyên tắc Polyglot Persistence (Đa DB theo Bounded Context)
- **Được phép và khuyến nghị** khi hai Bounded Context có bản chất dữ liệu khác hẳn nhau (ví dụ: **App Quản lý / Học phí / Kế toán** dùng **PostgreSQL**; **App LMS / Nội dung bài học / Bài làm / Telemetry** dùng **MongoDB**).
- **KHÔNG bắt buộc phải dùng 2 engine khác nhau để tách dữ liệu:** Nếu đội chỉ mạnh 1 engine (chỉ PostgreSQL hoặc chỉ MongoDB), hoàn toàn có thể dùng **thuần PostgreSQL với 2 DB độc lập** (`mgmt_db` và `lms_db`) hoặc **thuần MongoDB với 2 DB độc lập** (`mgmt_db` và `lms_db`). **Tách quyền sở hữu dữ liệu (S1) quan trọng hơn việc dùng nhiều công nghệ DB.**

---

## 2. Quy trình Thiết kế Dữ liệu Chuẩn 4 Bước (Cho cả Greenfield & Redesign)

1. **Bước 1 — Phân tích Nghiệp vụ & Access Patterns (Trước khi vẽ bảng/collection):**
   - Liệt kê Top 10 luồng đọc và Top 10 luồng ghi, kèm ước lượng QPS, tỷ lệ Đọc/Ghi, kích thước bản ghi, yêu cầu độ trễ (p95), và chu kỳ lưu trữ (retention).
   - Xác định rõ **Bounded Context** nào sở hữu thực thể nào (không gộp thực thể từ 2 app).
2. **Bước 2 — Mô hình Khái niệm & Logic (Conceptual → Logical):**
   - Xác định Aggregate Root, Entity, Value Object, bất biến (invariants) và máy trạng thái (State Machine: trạng thái nào được chuyển sang trạng thái nào).
   - Với **PostgreSQL**: chuẩn hoá đến **3NF / BCNF** trước; chỉ phi chuẩn hoá (denormalize) có kiểm soát khi có bằng chứng hiệu năng (và ghi ADR).
   - Với **MongoDB**: vẽ sơ đồ quan hệ kèm lực lượng (`1:1`, `1:Few`, `1:Many`, `1:Squillions`), rồi quyết định **Embed vs Reference** theo workload (`04-mongodb.md`).
3. **Bước 3 — Mô hình Vật lý (Physical Design):**
   - Khai báo đầy đủ kiểu dữ liệu chuẩn, khóa chính/ngoại nội miền, ràng buộc (`CHECK`, `UNIQUE`, `$jsonSchema`), chiến lược Index theo truy vấn thật, phân vùng/TTL, chiến lược xóa mềm/lưu trữ.
   - Biểu diễn bằng **Schema-as-Code** kiểm soát trong Git: DBML (`dbdiagram.io`), Prisma schema, Migration SQL, hoặc JSON Schema files.
4. **Bước 4 — Thẩm định & Tài liệu hoá Tự động:**
   - Kiểm tra bằng **Wipe-Test** (`01`), kiểm query plan (`EXPLAIN ANALYZE` / `explain("executionStats")`), và sinh tài liệu ERD tự động trong CI (DBML / SchemaSpy / DrawSQL / DBeaver).

---

## 3. Bộ Chuẩn Chung Bất Biến (Áp dụng cho MỌI DB Engine)

### 3.1 Chiến lược Khoá chính (Primary Key) & ID Công khai `[BD-DATA-01 | Chuẩn]`
| Loại ID | Dùng ở đâu | Ưu / Nhược |
|---|---|---|
| **UUIDv7** *(Khuyến nghị hàng đầu cho hệ thống phân tán / đa app)* | PK bảng Postgres hoặc string ID/UUID trong MongoDB | Sắp xếp được theo thời gian (tốt cho B-Tree locality, không phân mảnh index như UUIDv4), an toàn không lộ số lượng bản ghi, sinh được ở tầng app, không trùng khi gộp dữ liệu |
| **ULID / Prefixed ID** (VD: `crs_01J...`, `enr_01J...`) | Public API ID | Dễ debug (nhìn tiền tố biết ngay loại tài nguyên), sắp xếp theo thời gian |
| **`BIGINT GENERATED ALWAYS AS IDENTITY`** | PK nội bộ PostgreSQL hiệu năng cao | Nhỏ gọn (8 byte), join nhanh; **nếu lộ ra public API cần cân nhắc chống enumeration (IDOR) hoặc kèm cột `public_id` (UUIDv7/ULID)** |
| **MongoDB `ObjectId`** | `_id` mặc định của MongoDB | 12 byte, tăng dần theo thời gian, tự sinh; lưu ý không tin timestamp của `ObjectId` làm business timestamp |
| **UUIDv4 làm Clustered/B-Tree PK bảng lớn** | **TRÁNH trên bảng > vài triệu dòng** | Gây random insert → page splits & phình B-Tree index trong PostgreSQL |

> **Cấm dùng Natural Key có thể thay đổi** (email, số điện thoại, CCCD, mã SKU có thể đổi) làm Primary Key. Dùng Surrogate Key bất biến + thêm `UNIQUE` constraint cho Natural Key.

### 3.2 Tiền tệ, Số lượng & Thời gian `[BD-DATA-02 | Sàn]`
- **Tiền tệ (Money):**
  - **TUYỆT ĐỐI CẤM** dùng `FLOAT` / `DOUBLE` / `REAL` (lỗi làm tròn nhị phân IEEE 754).
  - Dùng `NUMERIC(19, 4)` (PostgreSQL) / `Decimal128` (MongoDB) **hoặc** lưu đơn vị nhỏ nhất dạng số nguyên `BIGINT` (`amount_minor`, VD: VND lưu trực tiếp số nguyên đồng, USD lưu cents) **luôn đi kèm** cột `currency_code CHAR(3)` chuẩn ISO-4217 (`VND`, `USD`).
- **Thời gian (Date & Time):**
  - Luôn lưu ở **UTC**: PostgreSQL dùng `TIMESTAMPTZ` (cấm `TIMESTAMP WITHOUT TIME ZONE` cho mốc sự kiện); MongoDB dùng BSON `Date` (UTC).
  - Nếu nghiệp vụ gắn với múi giờ địa phương (VD: "lớp học lúc 19:00 giờ Hà Nội" không đổi dù quy ước DST đổi), lưu thêm `timezone VARCHAR(64)` chuẩn IANA (`Asia/Ho_Chi_Minh`) bên cạnh lịch wall-clock.
- **Trạng thái (Status / State):**
  - Lưu chuỗi rõ nghĩa có ràng buộc (`CHECK` hoặc lookup table / `$jsonSchema enum`), VD: `'DRAFT'`, `'ACTIVE'`, `'COMPLETED'`, `'CANCELLED'` — **cấm dùng magic integer** (`status = 1, 2, 3`) không tự giải nghĩa.

### 3.3 Audit Columns, Soft Delete & Khóa Lạc quan `[BD-DATA-03 | Chuẩn]`
- Mọi thực thể nghiệp vụ lõi đều có: `created_at`, `updated_at`, và (khi cần truy vết thao tác) `created_by`, `updated_by` (lưu opaque actor ID, không FK chéo sang DB Auth/Admin).
- **Optimistic Concurrency Control:** Các thực thể dễ tranh chấp ghi đồng thời (đơn hàng, tồn kho, bài nộp, số dư, cấu hình) có cột `version INTEGER NOT NULL DEFAULT 1` (tăng mỗi lần update và kiểm tra `WHERE id = $1 AND version = $2` → xung đột trả `409 Conflict` / `412 Precondition Failed`).
- **Soft Delete có kỷ luật:**
  - Nếu dùng `deleted_at TIMESTAMPTZ NULL`, bắt buộc kết hợp **Partial Unique Index** (`WHERE deleted_at IS NULL` trên Postgres / `partialFilterExpression` trên Mongo) để người dùng có thể tạo lại mã/email đã xoá.
  - Không dùng Soft Delete cho dữ liệu bất biến cần sổ cái (giao dịch tiền, điểm thi đã chốt → dùng **bút toán đảo / phiên bản mới**, không xoá).

### 3.4 Quy ước Đặt tên Thống nhất `[BD-DATA-04 | Chuẩn]`
| Engine | Quy ước chuẩn | Ví dụ chuẩn |
|---|---|---|
| **PostgreSQL** | `snake_case` chữ thường toàn bộ; tên bảng **số nhiều** (`courses`, `lesson_progress`) hoặc đồng nhất 1 kiểu toàn DB; PK `id`; FK `<entity>_id`; boolean `is_*` / `has_*`; timestamp `*_at`; index `idx_<table>_<cols>`; unique `uq_<table>_<cols>`; check `chk_<table>_<rule>` | `lms_enrollments`, `external_student_id`, `completed_at`, `uq_enrollments_student_course_active` |
| **MongoDB** | Collection `snake_case` số nhiều (`course_snapshots`, `quiz_attempts`); trường document thống nhất `camelCase` **hoặc** `snake_case` toàn bộ DB (khớp với quy ước API/stack để tránh map rườm rà, không trộn hai kiểu trong 1 collection); có `schema_version` (viết `schemaVersion` nếu cả DB dùng camelCase) | `quiz_attempts`, `externalStudentId`, `schemaVersion: 1`, `createdAt` |

---

## 4. Bộ Công cụ Chuẩn hoá Mô hình & Tài liệu hoá Schema

| Công cụ | Mục đích sử dụng trong quy trình |
|---|---|
| **dbdiagram.io (DBML)** | Viết thiết kế schema bằng code (`docs/db/<context>.dbml`) review trực tiếp trong Pull Request trước khi tạo migration |
| **Prisma** | Quản lý schema-as-code, sinh migration có kiểm soát và client type-safe cho dự án TypeScript/Node (nhưng **vẫn phải rà soát SQL migration sinh ra** để thêm `CONCURRENTLY`, `CHECK`, Partial Index mà Prisma chưa hỗ trợ đủ) |
| **DrawSQL** | Chia sẻ sơ đồ quan hệ trực quan cho team product/backend trong giai đoạn thiết kế |
| **DBeaver** | Kiểm tra thực tế constraint, kích thước bảng/index, đọc `EXPLAIN (ANALYZE, BUFFERS)` trực quan |
| **SchemaSpy** | Chạy tự động trong CI trên staging/dev DB để xuất báo cáo ERD sống và phát hiện bảng mồ côi, thiếu index FK, chu trình quan hệ |
