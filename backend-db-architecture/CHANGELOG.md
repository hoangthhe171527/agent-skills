# Changelog — `backend-db-architecture`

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
