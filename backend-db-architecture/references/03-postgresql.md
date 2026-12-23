# 03 · Chuẩn Thiết kế, Tối ưu & Vận hành PostgreSQL

> **Nguồn chuẩn:** PostgreSQL Official Docs (*DDL*, *Constraints*, *Indexes*), `db-schema-design-guidelines`, `alextanhongpin/database-design`, Prisma / DBML / SchemaSpy.

---

## 1. Kiến trúc Schema & Cô lập Quyền (Multi-App / Multi-Tenant)

- **[BD-PG-01 | Sàn]: Cô lập theo Database / Schema + Role riêng:**
  - Mỗi Bounded Context / App dùng **Database riêng** (hoặc ít nhất Schema riêng trong Modular Monolith) với **DB Role riêng** bị thu hồi quyền `PUBLIC`:
    ```sql
    -- Tạo DB & Role cô lập cho App LMS (không có quyền đụng mgmt_db)
    CREATE ROLE lms_app LOGIN PASSWORD '...' NOSUPERUSER NOCREATEDB NOCREATEROLE;
    CREATE DATABASE lms_db OWNER lms_migrator;
    REVOKE ALL ON DATABASE lms_db FROM PUBLIC;
    -- Trên lms_db: lms_app chỉ được DML (SELECT/INSERT/UPDATE/DELETE), không được DDL (DROP/ALTER)
    GRANT USAGE ON SCHEMA lms TO lms_app;
    GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA lms TO lms_app;
    ```
  - Tách 2 role: **`<app>_migrator`** (chạy migration trong CI/CD) và **`<app>_app`** (chạy runtime chỉ có quyền DML). Chống tuyệt đối việc SQL injection hoặc lỗi app chạy `DROP TABLE` / `TRUNCATE`.
- **[BD-PG-02 | Chuẩn]: Multi-tenant bằng Row-Level Security (RLS):**
  - Với SaaS Pool-model dùng chung bảng cho nhiều tenant, bắt buộc có `tenant_id NOT NULL` ở mọi bảng nghiệp vụ, đặt `tenant_id` ở đầu composite index, và bật **PostgreSQL RLS** kết hợp `SET LOCAL app.current_tenant_id = '...'` trong mỗi transaction để tầng DB tự chặn rò rỉ dữ liệu xuyên tenant (phòng thủ chiều sâu bên cạnh tầng app).

---

## 2. Kiểu dữ liệu chuẩn PostgreSQL `[BD-PG-03 | Sàn]`

| Nhu cầu | Kiểu CHUẨN | Kiểu CẤM / TRÁNH | Lý do |
|---|---|---|---|
| Khoá chính phân tán | `UUID` (sinh **UUIDv7** ở app hoặc PG 18 `uuidv7()`) | `VARCHAR(36)` | `UUID` tốn 16 byte cố định vs 37 byte text, so sánh & index nhanh hơn nhiều |
| Khoá chính tự tăng nội bộ | `BIGINT GENERATED ALWAYS AS IDENTITY` | `SERIAL` / `INT` | `INT` tràn ở 2,1 tỷ; `IDENTITY` chuẩn SQL, an toàn hơn `SERIAL` |
| Chuỗi ký tự | `TEXT` + `CHECK (char_length(col) <= N)` | `CHAR(n)`, `VARCHAR(255)` tràn lan | Trong Postgres `TEXT` và `VARCHAR(n)` cùng hiệu năng; `CHECK` thay đổi được không rewrite bảng |
| Tiền tệ / Số chính xác | `NUMERIC(19, 4)` hoặc `BIGINT` (minor units) | `FLOAT`, `REAL`, `DOUBLE PRECISION`, `MONEY` | `FLOAT` sai số nhị phân; `MONEY` lệ thuộc locale hệ thống |
| Thời gian | `TIMESTAMPTZ` (luôn lưu UTC) | `TIMESTAMP` (without tz) | Tránh lệch giờ khi server đổi timezone / đa vùng |
| Dữ liệu bán cấu trúc | `JSONB` | `JSON` | `JSONB` lưu dạng nhị phân, hỗ trợ index GIN và toán tử `@>` |
| Trạng thái | `TEXT` + `CHECK (status IN (...))` hoặc bảng tra cứu | `CREATE TYPE ... AS ENUM` cho danh sách hay đổi | PG ENUM khó xoá/sửa giá trị trong migration production |

---

## 3. Ràng buộc Toàn vẹn ở Tầng DB (DDL Constraints) `[BD-PG-04 | Sàn]`

Đẩy toàn bộ bất biến dữ liệu xuống PostgreSQL thay vì chỉ kiểm tra ở Controller/Service:
1. **`NOT NULL` mặc định:** Mọi cột đều `NOT NULL` trừ khi thực sự có ngữ nghĩa "chưa tồn tại/tuỳ chọn".
2. **`CHECK` Constraint cho miền giá trị & quy tắc nghiệp vụ:**
   ```sql
   ALTER TABLE invoices
     ADD CONSTRAINT chk_invoices_amount_non_negative CHECK (total_minor >= 0),
     ADD CONSTRAINT chk_invoices_period CHECK (due_at >= issued_at),
     ADD CONSTRAINT chk_invoices_status CHECK (status IN ('DRAFT','ISSUED','PAID','VOID'));
   ```
3. **`UNIQUE` & Partial Unique Index cho Soft Delete / Active Record:**
   ```sql
   -- Cho phép tạo lại ghi danh sau khi ghi danh cũ đã kết thúc/huỷ, nhưng cấm trùng ACTIVE
   CREATE UNIQUE INDEX uq_lms_enrollments_active
     ON lms_enrollments (tenant_id, external_student_id, course_id)
     WHERE status = 'ACTIVE' AND deleted_at IS NULL;
   ```
4. **`FOREIGN KEY` chỉ trong CÙNG Bounded Context:**
   - Bắt buộc khai báo rõ `ON DELETE RESTRICT` (mặc định an toàn — cấm xoá cha khi còn con) hoặc `ON DELETE CASCADE` (chỉ dùng cho thực thể con phụ thuộc hoàn toàn vòng đời như `quiz_attempt_answers` thuộc `quiz_attempts`).
   - **BẮT BUỘC tạo Index cho cột Foreign Key** (PostgreSQL **KHÔNG tự tạo index trên cột FK**! Thiếu index trên FK gây sequential scan và table lock khi `DELETE`/`UPDATE` bảng cha).
   - **CẤM tạo FK xuyên Bounded Context / xuyên App** (thay bằng opaque `external_*_id` + local snapshot).
5. **`EXCLUDE USING gist` cho chống trùng khoảng thời gian / đặt phòng / lịch học:**
   ```sql
   -- Chống xếp 2 lớp trùng phòng cùng khung giờ trực tiếp ở tầng DB
   CREATE EXTENSION IF NOT EXISTS btree_gist;
   ALTER TABLE room_bookings
     ADD CONSTRAINT excl_room_bookings_no_overlap
     EXCLUDE USING gist (room_id WITH =, during WITH &&)
     WHERE (status <> 'CANCELLED');
   ```

---

## 4. Chiến lược Index PostgreSQL `[BD-PG-05 | Chuẩn]`

### 4.1 Chọn đúng loại Index
| Loại Index | Dùng khi nào | Ví dụ thực tế |
|---|---|---|
| **B-Tree** *(Mặc định)* | `=`, `<`, `<=`, `>`, `>=`, `BETWEEN`, `ORDER BY`, `LIKE 'abc%'` | Lookup theo `tenant_id, status, created_at DESC` |
| **Composite B-Tree** | Truy vấn lọc nhiều cột — **luôn đặt cột `=` trước, cột `ORDER BY`/range sau** (giống nguyên tắc selectivity & leftmost prefix) | `(tenant_id, learner_id, completed_at DESC)` |
| **Partial Index (`WHERE ...`)** | Chỉ thường xuyên truy vấn một tập con nhỏ (VD: hàng chưa xử lý trong Outbox, đơn chưa thanh toán) | `ON outbox_events (created_at) WHERE published_at IS NULL` (index cực nhỏ, siêu nhanh!) |
| **Covering Index (`INCLUDE (...)`)** | Muốn **Index-Only Scan** không cần chạm heap table | `CREATE INDEX idx_enr_learner ON lms_enrollments (learner_id, status) INCLUDE (course_id, progress_pct)` |
| **GIN** | `JSONB` (`jsonb_path_ops` cho toán tử `@>`), mảng (`TEXT[]`), Full-Text Search (`tsvector`) | Tìm câu hỏi theo thẻ `tags @> ARRAY['toan-12']` |
| **GiST** | Khoảng thời gian (`tstzrange`), địa lý (PostGIS), `EXCLUDE` constraint | Lịch học không chồng lấn |
| **BRIN** | Bảng cực lớn (hàng chục/trăm triệu dòng) chỉ append theo thời gian (audit log, telemetry) | `USING brin (created_at)` — nhỏ hơn B-Tree hàng trăm lần |

### 4.2 Chống lạm dụng Index & Kiểm chứng bằng `EXPLAIN`
- Mỗi index làm chậm `INSERT/UPDATE/DELETE` và vô hiệu hoá **HOT Update** nếu index đánh vào cột thay đổi liên tục. Không tạo index dư thừa trùng tiền tố (có `(a, b)` thì không cần thêm `(a)`).
- Mọi truy vấn lõi trên bảng > 10.000 dòng phải kiểm bằng:
  ```sql
  EXPLAIN (ANALYZE, BUFFERS) SELECT ...;
  ```
  Cảnh báo đỏ: `Seq Scan` trên bảng lớn, `Rows Removed by Filter` cao, `Sort Method: external merge Disk`, `Buffers: shared read` quá lớn so với `shared hit`, hoặc N+1 query lặp hàng trăm lần.

---

## 5. Partitioning, Connection Pooling & Bảo trì Vận hành `[BD-PG-06 | Chuẩn]`

- **Declarative Partitioning (`PARTITION BY RANGE (created_at)`):** Áp dụng cho bảng log, sự kiện, lịch sử bài làm, outbox lưu trữ khi dự kiến vượt **50–100 triệu dòng** hoặc dung lượng > 50–100 GB (giúp drop partition cũ trong tích tắc thay vì `DELETE` gây phình bloat/autovacuum).
- **Connection Pooling bắt buộc:** Production đặt **PgBouncer** (chế độ `transaction` pooling) hoặc pool có giới hạn cứng ở app; không để hàng trăm pod mở kết nối trực tiếp làm kiệt RAM PostgreSQL.
- **Autovacuum & Bloat:** Theo dõi `pg_stat_user_tables` (`n_dead_tup`) trên bảng cập nhật nhiều (như `outbox_events`, `lesson_progress`); tinh chỉnh `autovacuum_vacuum_scale_factor` riêng cho bảng nóng.

---

## 6. Migration Không Downtime (Expand-Contract Pattern) `[BD-PG-07 | Sàn]`

PostgreSQL sẽ xin khoá `ACCESS EXCLUSIVE` khi chạy một số lệnh `ALTER TABLE` — trên bảng có traffic, lệnh đó chặn **toàn bộ đọc/ghi** nếu chờ 1 query chậm phía trước (Lock Queue Explosion).

### Luật bắt buộc khi viết Migration PostgreSQL:
1. **Luôn đặt `lock_timeout` và `statement_timeout`** ở đầu migration (trừ migration tạo index, xem mục 2):
   ```sql
   SET lock_timeout = '3s';
   SET statement_timeout = '30s';
   ```
2. **Tạo / xoá Index luôn dùng `CONCURRENTLY`**, để riêng một migration, chạy ngoài transaction block:
   ```sql
   SET lock_timeout = '3s';
   SET statement_timeout = 0; -- dựng index bảng lớn có thể mất hàng giờ; để 30s là bị huỷ giữa chừng
   -- Lần chạy trước bị huỷ sẽ để lại index INVALID. Có dòng trả về thì DROP trước, rồi mới tạo lại:
   SELECT c.relname FROM pg_index i JOIN pg_class c ON c.oid = i.indexrelid
     WHERE c.relname = 'idx_submissions_learner' AND NOT i.indisvalid;
   -- DROP INDEX CONCURRENTLY idx_submissions_learner;
   CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_submissions_learner ON quiz_submissions (learner_id, submitted_at DESC);
   ```
   `IF NOT EXISTS` chỉ so tên: gặp index INVALID cùng tên nó bỏ qua và báo thành công, trong khi truy vấn không dùng được index đó mà mỗi lần ghi vẫn tốn công cập nhật. Chạy xong phải kiểm lại `indisvalid`.
3. **Thêm `CHECK` / `FOREIGN KEY` trên bảng đang chạy dùng 2 bước `NOT VALID` → `VALIDATE`:**
   ```sql
   ALTER TABLE invoices ADD CONSTRAINT chk_positive CHECK (amount_minor >= 0) NOT VALID; -- khoá cực nhanh
   ALTER TABLE invoices VALIDATE CONSTRAINT chk_positive; -- chỉ xin SHARE UPDATE EXCLUSIVE, không chặn đọc/ghi!
   ```
4. **Thêm cột `NOT NULL` trên bảng lớn (Expand → Backfill → Contract):**
   - *Đợt 1 (Expand):* Thêm cột `NULL` (hoặc có `DEFAULT` hằng số trên PG ≥ 11 là tức thời, không rewrite bảng). Deploy code bản mới ghi cả cột mới.
   - *Đợt 2 (Backfill):* Chạy batch update theo lô nhỏ (1.000–5.000 dòng/lần, có sleep ngắn để không nghẽn I/O).
   - *Đợt 3 (Contract):* Thêm `CHECK (col IS NOT NULL) NOT VALID` → `VALIDATE CONSTRAINT` → `ALTER TABLE ... ALTER COLUMN col SET NOT NULL` (trên PG ≥ 12, Postgres tận dụng constraint đã validate để đặt `NOT NULL` mà không scan toàn bảng!).
5. **Đổi tên hoặc xoá cột (KHÔNG làm trực tiếp trong 1 lần deploy):**
   - Thêm cột mới → Dual-write & backfill → Chuyển code đọc sang cột mới → Ngừng đọc/ghi cột cũ hoàn toàn (đợi hết các bản deploy cũ) → Mới `DROP COLUMN` ở đợt phát hành tiếp theo.
6. **`down()` không `DROP TABLE`:** chỉ gỡ index, constraint hoặc cột vừa thêm. Muốn bỏ bảng thật thì viết một migration mới, sau khi đã sao lưu và không còn code nào đọc.
