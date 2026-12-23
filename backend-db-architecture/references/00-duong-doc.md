# 00 · Đường đọc theo việc

Đọc bằng một lệnh, không mở từng chương: `node scripts/doc-muc.mjs <đường> --db=03 --du-an=lms`. Script in đúng các mục ở bảng dưới, chia phần ≤ 28 KB; cuối mỗi phần có sẵn lệnh cho phần sau.

- `--db`: `03` = PostgreSQL, `04` = MongoDB, `03,04` = cả hai. `--du-an`: `lms` · `erp` · `ecommerce` · `saas`.
- Thiếu một mục lẻ (chương khác nhắc "`08` §3"): `node scripts/doc-muc.mjs --them="08:3;07:1"`. Xem tiêu đề mục của một chương: `--muc-luc=08`.
- Không chạy được `node`: mở đúng file + mục trong bảng (`grep -n "^## "` rồi đọc theo khoảng dòng).
- Mỗi đường cộng `SKILL.md` ≤ 40 KB. Việc thuộc hai đường: chạy đường chính, rồi `--them` mục còn thiếu của đường kia.
- Mục ghi theo đầu tiêu đề (`3` = "## 3. …"); `*` = cả file; `3?` = có thì in.

## `audit` · Đánh giá, chấm điểm repo đang chạy

| File | Mục |
|---|---|
| `10-quy-trinh-va-cong-kiem.md` | Chế độ 1 |
| `11-cham-diem.md` | 1 · 2 · 3 |
| `01-ddd-tach-mien-va-data-sovereignty.md` | 6 |
| `<db>` | 4 · 5 |
| `07-bao-mat-api-va-auth.md` | 1 |
| `templates/audit-report.md` | * |

Hệ thống ≥ 2 app hoặc ≥ 30 bảng: thêm `--them=11:4` (3 lăng kính độc lập).

## `endpoint` · Thêm, sửa endpoint REST, định dạng lỗi, phân trang

| File | Mục |
|---|---|
| `10-quy-trinh-va-cong-kiem.md` | Bước 0 |
| `05-api-restful-va-contract.md` | 1 · 2 · 3 · 4 |
| `06-http-va-xu-ly-loi.md` | 2 · 3 |
| `07-bao-mat-api-va-auth.md` | 1 |

## `schema` · Thiết kế, sửa bảng / collection, index

| File | Mục |
|---|---|
| `02-chon-db-va-thiet-ke-tong-quat.md` | 2 · 3 |
| `<db>` | 2 · 3 · 4 · 5 |

## `migration` · Đổi schema, backfill không downtime

| File | Mục |
|---|---|
| `10-quy-trinh-va-cong-kiem.md` | Chế độ 3 |
| `03-postgresql.md` | 6 |
| `04-mongodb.md` | 5 |
| `09-kiem-thu-contract-va-van-hanh.md` | 4 |

## `tach-mien` · Tách module, tách database dùng chung, Wipe-Test

| File | Mục |
|---|---|
| `10-quy-trinh-va-cong-kiem.md` | Chế độ 3 |
| `01-ddd-tach-mien-va-data-sovereignty.md` | 1 · 2 · 3 · 4 · 6 |
| `08-tich-hop-phan-tan-va-scale.md` | 2 · 3 |
| `09-kiem-thu-contract-va-van-hanh.md` | 4 |
| `du-an/<du-an>` | 1 |

## `su-kien` · Event, queue, outbox, webhook, saga, gọi service ngoài

| File | Mục |
|---|---|
| `01-ddd-tach-mien-va-data-sovereignty.md` | 4 |
| `08-tich-hop-phan-tan-va-scale.md` | 2 · 3 · 4 · 5 |
| `07-bao-mat-api-va-auth.md` | 1 · 3 |
| `du-an/saas-multi-tenant.md` | 3 |

## `auth` · Đăng nhập, token, OAuth / JWT, phân quyền, tenant

| File | Mục |
|---|---|
| `07-bao-mat-api-va-auth.md` | * |
| `06-http-va-xu-ly-loi.md` | 3 · 4 |
| `du-an/saas-multi-tenant.md` | 1 · 2 |

## `moi` · Dự án, app, service mới

| File | Mục |
|---|---|
| `10-quy-trinh-va-cong-kiem.md` | Chế độ 2 |
| `01-ddd-tach-mien-va-data-sovereignty.md` | 2 · 3 |
| `02-chon-db-va-thiet-ke-tong-quat.md` | 1 |
| `du-an/<du-an>` | 1 · 2 · 3? |
| `templates/domain-blueprint.md` | * |

Chốt bản vẽ xong mới chạy tiếp `schema` và `endpoint`.

## `scale` · Nghẽn query, tải cao, cache, replica, CQRS

| File | Mục |
|---|---|
| `10-quy-trinh-va-cong-kiem.md` | Chế độ 4 |
| `08-tich-hop-phan-tan-va-scale.md` | 1 · 6 · 7 |
| `<db>` | 4 · 5 |
| `06-http-va-xu-ly-loi.md` | 4 |

## `kiem-thu` · Contract test, fuzz, health probe, log và trace

| File | Mục |
|---|---|
| `09-kiem-thu-contract-va-van-hanh.md` | 1 · 2 · 3 · 5 |
| `08-tich-hop-phan-tan-va-scale.md` | 4 |

## Chỉ mở khi cần tra

`00-nguon-chuan.md` (link chuẩn gốc, mã luật) · `templates/adr-template.md` · `templates/spectral-ruleset.yaml` (lint OpenAPI) · `05-api-restful-va-contract.md` mục 5, 6 (JSON:API, công cụ) · `01-ddd-tach-mien-va-data-sovereignty.md` mục 5 (tầng persistence).
