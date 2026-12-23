---
name: backend-db-architecture
description: >-
  Use when designing, building, changing, auditing or scaling ANY backend, API or database: REST or event endpoint, PostgreSQL / MongoDB schema, index, query, migration, auth, token, OAuth, JWT, tenant, webhook, queue, outbox, saga, module boundary, shared database, health probe, contract test; any stack (Laravel, NestJS, Spring, Go, FastAPI, .NET), monolith or microservices. Dùng khi đánh giá / chấm điểm / rà soát kiến trúc backend và database, thiết kế mới, tách dữ liệu để xoá sạch app này mà app kia vẫn chạy, chuẩn hoá API và lỗi HTTP, migrate không downtime, scale. Triggers: 'audit backend', 'rà soát database', 'thiết kế database', 'thiết kế hệ thống', 'chuẩn hoá API', 'thêm endpoint', 'tách database', 'bounded context', 'N+1', 'migration', 'backfill', 'outbox', 'idempotency', 'phân quyền', 'RFC 9457', 'OWASP API', 'scale backend'. NOT for giao diện (uiux-web, uiux-app-mobile).
---

# Chuẩn Kiến Trúc Backend, API & Database (`backend-db-architecture`)

Phiên bản 1.2.0 — xem [CHANGELOG.md](./CHANGELOG.md). Dùng cho mọi stack, PostgreSQL / MongoDB / Polyglot, từ Modular Monolith đến Microservices. Giao diện: `uiux-web`, `uiux-app-mobile`; kiến trúc app Flutter: `flutter-architecture`.

## Bắt đầu

1. **Chọn chế độ** ở bảng "Bốn chế độ".
2. **Quét repo có sẵn:** `node scripts/detect-backend-context.mjs <repo>`; sửa / thêm code thì thêm `--changed=origin/<nhánh chính>` để chỉ xét file vừa sửa. Đọc `status` trước: `INCOMPLETE` là chưa soi hết; `CLEAN` chỉ là không khớp mẫu đã biết; `confirmed: false` là ứng viên, phải mở code xác nhận.
3. **Đọc chuẩn bằng một lệnh**, không mở từng chương: `node scripts/doc-muc.mjs <đường> --db=03|04 --du-an=<loại>`. Cuối mỗi phần có sẵn lệnh cho phần sau: đọc hết các phần.

| Đường | Việc |
|---|---|
| `audit` | Đánh giá, chấm điểm repo đang chạy |
| `endpoint` | Thêm / sửa endpoint, định dạng lỗi, phân trang |
| `schema` | Bảng, collection, index |
| `migration` | Đổi schema, backfill không downtime |
| `tach-mien` | Tách module, tách DB dùng chung, Wipe-Test |
| `su-kien` | Event, queue, outbox, webhook, saga, gọi service ngoài |
| `auth` | Đăng nhập, token, OAuth / JWT, phân quyền, tenant |
| `moi` | Dự án, app, service mới |
| `scale` | Nghẽn query, tải cao, cache, replica, CQRS |
| `kiem-thu` | Contract test, fuzz, health probe, log / trace |

`--db`: `03` PostgreSQL, `04` MongoDB. `--du-an`: `lms`, `erp`, `ecommerce`, `saas`. Mục lẻ: `--them="08:3;07:1"`. `scripts/` tính từ thư mục skill này: đứng ở repo khác thì gọi bằng đường dẫn đầy đủ. Không có `node` trên PATH thì gọi `"C:\Program Files\nodejs\node.exe"`; không chạy được thì mở theo bảng ở [00-duong-doc.md](./references/00-duong-doc.md). Sửa nhỏ nội miền (1 endpoint CRUD, 1 cột) vẫn kiểm đủ S1–S8 trên phần vừa sửa.

## Bốn chế độ

| Chế độ | Đầu ra bắt buộc |
|---|---|
| **1. Đánh giá** repo đang chạy | Quét → chấm 12 trục, trục nào cũng có bằng chứng → `node scripts/score-audit.mjs findings.json --repo <repo>` → báo cáo theo `templates/audit-report.md`: Cổng `CHẶN / SỬA / CHƯA ĐỦ / ĐẠT` + Q + Wipe-Test + lộ trình 3 đợt. Lên production: `ĐẠT` và Q ≥ 80 |
| **2. Tạo mới** dự án, service, schema lớn | `templates/domain-blueprint.md` + ADR chọn DB (`templates/adr-template.md`) + OpenAPI / AsyncAPI + schema → **Chờ duyệt rồi mới sinh code** |
| **3. Bảo trì, tiến hoá** | **Expand-Contract** (DB) + **Strangler Fig / ACL** (tách app) + contract test, từng bước có rollback |
| **4. Scale** | Đo thật trước (`EXPLAIN ANALYZE` / `executionStats`) → index / partition / replica → CQRS / cache / rate limit → kiểm tải |

**Cổng:** không sửa schema production, không phá hợp đồng API đang chạy khi chưa có phương án tương thích ngược được người dùng xác nhận. Hệ thống ≥ 2 app hoặc ≥ 30 bảng: chấm bằng **3 lăng kính** độc lập (`11-cham-diem.md` mục 4).

**Khi xung đột:** an toàn dữ liệu và bảo mật > toàn vẹn nghiệp vụ ngành > chuẩn lõi API / DB > tối ưu cục bộ. **Mức luật:** *Sàn* không được miễn; *Chuẩn* chỉ miễn khi có ADR ghi lý do và phương án bù; *Hoàn thiện* không chặn phát hành. Bằng chứng: RFC / spec / tài liệu gốc > OWASP, Zalando, Google AIP, Microsoft > thực hành cộng đồng (link: [00-nguon-chuan.md](./references/00-nguon-chuan.md)).

## Luật Sàn

Đây là bản gốc của S1–S8. `AGENTS.md` / `GEMINI.md` toàn cục chép lại các luật này: đổi ở đây thì đổi cả ở đó.

| Mã | Luật Sàn | Yêu cầu cụ thể | Nguồn |
|---|---|---|---|
| **S1** | **Tách biên & Chủ quyền dữ liệu (Wipe-Test)** | Mỗi app / Bounded Context sở hữu dữ liệu riêng (DB hoặc schema riêng, DB user riêng). **Cấm** import Model / Infrastructure của context khác, **cấm** FK, `JOIN`, `$lookup` xuyên biên: đi qua cổng `Application/Contracts`, API hoặc Event. Không tăng baseline rò rỉ kiến trúc của repo. **Wipe-Test:** xoá sạch dữ liệu app Quản lý thì app LMS (và mọi app ngang hàng) vẫn đăng nhập, đọc / ghi luồng lõi, không 500, không mất dữ liệu. | `01`, `du-an/lms-va-quan-ly` |
| **S2** | **Hợp đồng API / Event & ACL** | Thêm hoặc đổi contract thì cập nhật **OpenAPI 3.1** / **AsyncAPI 3.0** trong cùng thay đổi. App tiêu thụ đi qua **ACL**, giữ bản chiếu cục bộ bằng ID mờ (`external_*_id`). Gọi HTTP ra ngoài phải có timeout, chặn SSRF (kể cả trần byte khi đọc stream), circuit breaker, và truyền `X-Request-Id` / `traceparent`. | `01`, `05`, `08`, `09` |
| **S3** | **Nguyên tử, Outbox & Idempotency** | Cấm dual-write trần; cấm bắn event khi chưa ghi xong mọi bước. Dùng transaction hoặc hoàn tác bù + **Transactional Outbox**; queue đặt `after_commit => true`. **Cấm nuốt lỗi** trong listener / job. Mutation nhạy cảm (đơn hàng, thanh toán, kho, tài chính, ghi danh, webhook) có `Idempotency-Key`; consumer khử trùng theo `event_id`. | `08`, `05` |
| **S4** | **Toàn vẹn dữ liệu ở tầng DB** | **PostgreSQL:** PK, FK nội miền, `NOT NULL`, `CHECK`, `UNIQUE`, `NUMERIC` hoặc `BIGINT` minor units, `TIMESTAMPTZ`. **MongoDB:** `$jsonSchema` cho collection lõi, `schema_version`, tiền là integer minor units / `Decimal128` (cấm `float`), **cấm `$push` không có `$slice`** hoặc trần tương đương. Bảo vệ trường nhạy cảm bằng `$hidden` / `$fillable`. | `02`, `03`, `04` |
| **S5** | **HTTP & Lỗi chuẩn RFC 9457** | Lỗi 4xx / 5xx trả tập trung theo **RFC 9457**: `type`, `title`, `status`, `detail`, `instance`, `trace_id`. **Cấm** trả nguyên `$e->getMessage()` của lỗi chung, `String(error)`, stack trace, câu query. Mọi endpoint danh sách ép `per_page <= 100`. Không phá tương thích trên cùng major version. | `05`, `06` |
| **S6** | **Bảo mật API (OWASP Top 10)** | Luôn kiểm tenant + membership còn hiệu lực + ownership, kể cả khi request truyền ID phụ (BOLA, BFLA); chỉ nhận trường được phép ghi (BOPLA). Cấm leo thang scope khi cấp token uỷ quyền; refresh token xoay vòng nguyên tử, dùng lại thì thu hồi cả chuỗi. JWT khoá cứng `alg`, kiểm `iss` / `aud` / `exp`. Webhook, media, pairing có rate-limit + trần body (`413`); không lưu raw payload chưa xác thực; challenge trả `text/plain` + `nosniff`. Security headers, log che PII. Cấm ghép chuỗi SQL / NoSQL. | `07` |
| **S7** | **Migration an toàn (Expand-Contract)** | Mọi đổi schema là file migration có phiên bản. Backfill theo batch, không khoá bảng dài (PostgreSQL: `CONCURRENTLY`, `lock_timeout`, `NOT VALID`; MongoDB: đọc được cả hai `schema_version`). **Cấm `drop()` nguyên bảng / collection trong `down()`.** Không gộp Expand và Contract vào một bản phát hành. | `03`, `04`, `09` |
| **S8** | **Health probes & Nghiệm thu thật** | Tách `/health/live` và `/health/ready` (ready chỉ kiểm phụ thuộc lõi, không dính queue lag). Có test đúng phạm vi: bảo mật, biên module, contract, N+1. Phát hiện và trục "đạt" đều phải dẫn `file:line`, bảng thật hoặc kết quả lệnh. Script báo `INCOMPLETE` hoặc Cổng `CHƯA ĐỦ` thì không được nói "sạch" hay "đạt chuẩn". | `09`, `11` |

## Chọn database và cách tách

| Tình huống | Chọn |
|---|---|
| Giao dịch chặt, tài chính, tồn kho, nhiều quan hệ, báo cáo tổng hợp | **PostgreSQL** (metadata linh hoạt để `JSONB`) |
| Nội dung dạng cây / tài liệu: bài học, câu hỏi, catalog, event log, CMS | **MongoDB** |
| Nhiều app (vd Quản lý + LMS) | **Polyglot**, hoặc một engine với 2 DB độc lập. Cốt lõi là tách quyền sở hữu (S1), không phải khác công nghệ |
| Một team nhỏ, giai đoạn đầu | **Modular Monolith** + DB / schema + DB user riêng cho từng context ngay từ đầu, giao tiếp qua Outbox / Event Bus |
| Nhiều team, nhịp deploy và tải khác hẳn | **Microservices** + Database-per-Service, Gateway / BFF, ACL + Outbox + AsyncAPI + Pact |
