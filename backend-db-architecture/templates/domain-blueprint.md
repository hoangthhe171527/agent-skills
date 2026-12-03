# Bản vẽ Kiến trúc Backend & Database — `<Tên hệ thống / Ứng dụng>`

- **Phiên bản:** `v1.0` · **Ngày:** `YYYY-MM-DD`
- **Loại dự án:** `<LMS + Quản lý | ERP/CRM/Tài chính | E-commerce | Multi-Tenant SaaS | Khác>`
- **Mô hình triển khai:** `<Modular Monolith (DB-per-Context) | Microservices (DB-per-Service)>`

---

## 1. Bản đồ Miền & Chủ quyền Dữ liệu (Bounded Contexts & Context Map)

| Bounded Context / App | DB Engine & Tên DB | DB Role / User riêng | Dữ liệu sở hữu (Source of Truth) | Phụ thuộc lúc chạy (Runtime) |
|---|---|---|---|---|
| `<VD: auth>` | `PostgreSQL (auth_db)` | `auth_app` | Tài khoản, credential, MFA, JWKS | Không |
| `<VD: mgmt>` | `PostgreSQL (mgmt_db)` | `mgmt_app` | Học viên, hợp đồng, học phí, lớp | JWKS cache từ `auth` |
| `<VD: lms>` | `MongoDB (lms_db)` | `lms_app` | Nội dung, bài làm, tiến độ, snapshot ghi danh | JWKS cache từ `auth` (0 phụ thuộc `mgmt`) |

### Cam kết Kiểm thử Xoá Sạch (Wipe-Test Contract)
- Nếu xoá sạch `<mgmt_db>` và tắt `<mgmt-service>`, `<lms-service>` vẫn phục vụ bình thường các luồng: `<liệt kê luồng đọc/ghi>`.
- Cơ chế bảo vệ chống xoá nhầm hàng loạt trong ACL: `<ngưỡng circuit breaker + tombstone>`.

---

## 2. Thiết kế Dữ liệu Chi tiết (Chọn phần phù hợp Engine)

### 2.A Nếu dùng PostgreSQL
- **Quy ước ID / Tiền / Thời gian:** `<UUIDv7 / NUMERIC(19,4) hoặc BIGINT minor / TIMESTAMPTZ UTC>`
- **Multi-tenancy:** `<Pool + RLS | Bridge | Silo | Single-tenant>`
- **DDL / DBML cốt lõi:**
  ```sql
  -- Bảng lõi, ràng buộc CHECK / UNIQUE / Partial Index / FK nội miền (0 FK xuyên app!)
  -- Bảng outbox_events & inbox_events
  ```
- **Chiến lược Index & Migration:** `<Composite order, FK indexes, CONCURRENTLY, NOT VALID -> VALIDATE>`

### 2.B Nếu dùng MongoDB
- **Access Patterns chính (QPS & Độ trễ mục tiêu):** `<Top 5 đọc / Top 5 ghi>`
- **Chiến lược Embed vs Reference & Patterns áp dụng:** `<Extended Reference / Subset / Bucket / Attribute / Polymorphic / Schema Versioning>`
- **Collections, `$jsonSchema` Validators & ESR Indexes:**
  ```javascript
  // Ví dụ document shape, schemaVersion, validator & compound ESR index
  ```
- **Chính sách chống mảng vô hạn & Transaction:** `<Trần phần tử / Bucket / Single-Doc Atomicity vs Multi-Doc Outbox>`

---

## 3. Hợp đồng API (REST OpenAPI 3.1) & Sự kiện (AsyncAPI)

- **Quy ước REST:** Path `kebab-case` số nhiều, JSON `<snake_case | camelCase>`, phân trang `<Cursor / Offset + max limit 100>`, lỗi chuẩn **RFC 9457 `application/problem+json`**, `Idempotency-Key` cho endpoint ghi nhạy cảm, `ETag`/`If-Match` cho cập nhật tương tranh.
- **Danh sách Endpoint lõi:**

| Method & Path | Mô tả | Auth / Permission | Idempotent? |
|---|---|---|---|
| `GET /api/v1/...` | `<...>` | `<scope/perm>` | Có |
| `POST /api/v1/...` | `<...>` | `<scope/perm>` | Có (`Idempotency-Key`) |

- **Danh sách Domain Events (AsyncAPI + Transactional Outbox):**

| Event Type | Producer | Consumer (qua ACL) | Payload cốt lõi |
|---|---|---|---|
| `<domain.entity.action.v1>` | `<service>` | `<service>` | `<trường tối thiểu>` |

---

## 4. An toàn, Kiểm thử & Vận hành

- **Bảo mật OWASP Top 10:** BOLA (`tenant_id` + `owner_id` từ JWT), BOPLA (DTO whitelist), Rate Limit, OAuth 2.0 PKCE (RFC 9700), JWT `RS256/EdDSA` + JWKS, DB Least Privilege.
- **Kiểm thử tự động:** Spectral lint OpenAPI · Pact Contract Test (HTTP + Async Event) · Schemathesis fuzz · Scoped integration test + Staging Wipe-Test.
- **Health & Observability:** `/health/live` · `/health/ready` (không phụ thuộc app ngang hàng) · Structured JSON Log + W3C `traceparent` · Backup/PITR riêng từng DB.

---

## 5. Cần Người dùng Chốt Trước Khi Sinh Code (≤ 3 điểm)
1. `<...>`
2. `<...>`
