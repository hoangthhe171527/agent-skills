# Changelog — `backend-db-architecture`

## [1.2.0] — 2026-12-23

Giảm phần phải đọc cho mỗi việc. Không đổi luật S1–S8, script quét, cách chấm.

- **`scripts/doc-muc.mjs`** (mới): một lệnh in đúng các mục cần đọc, chia phần ≤ 28 KB (tính theo byte, vì công cụ Bash cắt theo byte). File này giống hệt bản ở `uiux-web`.
- **`references/00-duong-doc.md`** (mới): 10 đường theo việc, mỗi đường cộng `SKILL.md` ≤ 40 KB. Đường audit trước đây khoảng 79 KB.
- **`SKILL.md`** 14,8 → 9,7 KB: bỏ bảng "Đọc gì khi nào" (trong đó có một chỗ trỏ sai mục của chương 09) và phần mô tả tầng; `description` còn ≤ 1024 ký tự. `SKILL.md` nay là bản gốc của S1–S8; `CLAUDE.md` toàn cục chỉ còn tên luật và trỏ về đây.
- **`scripts/tests/duong-doc.test.mjs`** (mới): kiểm trần dung lượng và mục trỏ tới có thật.

## [1.1.0] — 2026-12-23

Lý do: bản 1.0.0 báo "sạch" sai. Trên repo thật, script quét chạm trần file trước khi tới `modules/` nên soi 0 file nghiệp vụ; script chấm cho đầu vào rỗng Cổng `ĐẠT`, Q 100.

### Script quét (`detect-backend-context.mjs`)
- Liệt kê file bằng git (đúng `.gitignore`), soi `modules/`, `app/`, `src/` trước, bỏ trần 450 file. Khối `coverage` báo tổng, số đã soi, theo khu vực và ngôn ngữ chưa có luật.
- `status`: `CLEAN` / `FINDINGS` / `INCOMPLETE` (exit 2). Soi thiếu không bao giờ ra `CLEAN`.
- Luật chuyển sang `scripts/lib/rules.mjs`, thêm bộ luật Laravel + MongoDB. Mỗi cảnh báo có trục, `file:line`, số chỗ, và `confirmed` (chắc chắn hay ứng viên).
- Bỏ qua chú thích và file test. Tín hiệu kèm `signalEvidence`. Workflow CI không còn bị nhận nhầm là OpenAPI. Không in giá trị trong `.env`.
- Cờ mới: `--changed=<ref>`, `--only=`, `--max-samples=`, `--max-code=`. Các khoá JSON cũ giữ nguyên.

### Script chấm (`score-audit.mjs`)
- Mỗi phát hiện phải có `evidence`; trục không lỗi phải khai `checked` kèm bằng chứng; `notApplicable` phải có lý do (dạng mảng cũ bị từ chối).
- Cổng mới `CHƯA ĐỦ` khi còn trục chưa kiểm. `rule` có mã S1–S8 thì tự tính là vi phạm Sàn.
- `--repo` đối chiếu `file:dòng` với repo thật. Exit 0 chỉ khi `ĐẠT`. Công thức Q giữ nguyên.

### Tài liệu
- S1–S8 trong `SKILL.md` trùng với luật toàn cục; S8 gộp health probes và nghiệm thu thật.
- Sửa: sort trong RAM của MongoDB có trần 100 MB (trước ghi 32 MB); regex không neo đầu là `/abc/`; `CREATE INDEX CONCURRENTLY` không đặt `statement_timeout` ngắn và phải kiểm index INVALID.
- Thêm: `down()` không xoá bảng, giới hạn của `after_commit` trên Laravel, mẫu `findings.json` (chương 11 §3.3).

### Bộ kiểm
- `node --test scripts/tests/scripts.test.mjs scripts/tests/docs.test.mjs`. Thêm hoặc sửa luật thì thêm ca phải bắt và ca không được bắt.

## [1.0.0] — 2026-12-03

Khởi tạo bộ skill chuẩn kiến trúc Backend, API và Database dùng chung cho mọi dự án (PostgreSQL, MongoDB, Polyglot).

### Bao gồm
- **Lõi tiêu chuẩn (`references/00`..`11`)**: tổng hợp có hệ thống toàn bộ các bộ tài liệu chính thống về Database Design, DDD/Bounded Context, Data Sovereignty, PostgreSQL, MongoDB, Zalando RESTful API Guidelines, Google AIP, Microsoft REST Guidelines, OpenAPI 3.1, RFC 9110, RFC 9457, OWASP API Security Top 10, OAuth 2.0 / RFC 9700 / OIDC / JWT, API Gateway, Anti-Corruption Layer, CQRS, Saga, Transactional Outbox, AsyncAPI, Pact, Schemathesis, Spectral.
- **Khuôn kiến trúc theo loại dự án (`references/du-an/`)**:
  - `lms-va-quan-ly.md` (chuẩn mẫu **Kiểm thử Xoá Sạch / Wipe-Test** giữa LMS và Quản lý — cả phương án PostgreSQL lẫn MongoDB).
  - `erp-crm-tai-chinh.md`
  - `ecommerce-marketplace.md`
  - `saas-multi-tenant.md`
- **Hệ thống chấm điểm khách quan (`11-cham-diem.md`)**: 12 trục tiêu chí (`A1`..`A12`), 2 đầu ra tách bạch **Cổng (`CHẶN` / `SỬA` / `ĐẠT`)** + **Điểm chất lượng `Q (0–100)`**, và giao thức rà soát 3 lăng kính độc lập.
- **Công cụ tự động (`scripts/`)**:
  - `detect-backend-context.mjs`: quét tự động stack, loại DB, mô hình đa app, công cụ hợp đồng và tín hiệu rủi ro kiến trúc (read-only, không phụ thuộc package ngoài).
  - `score-audit.mjs`: tính toán tất định Cổng giao & Điểm chất lượng `Q` từ tệp JSON phát hiện.
- **Biểu mẫu chuẩn (`templates/`)**: `audit-report.md`, `adr-template.md`, `domain-blueprint.md`, `spectral-ruleset.yaml`.
