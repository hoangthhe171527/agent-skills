# 07 · Bảo mật API, Xác thực & Uỷ quyền (OWASP Top 10 · OAuth 2.0 RFC 9700 · OIDC · JWT)

> **Nguồn chuẩn:** OWASP API Security Top 10 (2023), OWASP REST Security Cheat Sheet, OAuth 2.0 & Security BCP (RFC 9700), OpenID Connect Core 1.0, JWT (RFC 7519).

---

## 1. Checklist Bắt buộc theo OWASP API Security Top 10 (2023)

Mọi lỗ hổng từ **API1, API2, API3, API5** trên endpoint production đều được chấm **Mức 4 (CHẶN)** nếu cho phép đánh cắp/sửa dữ liệu người dùng hoặc tenant khác.

| Mã OWASP | Tên lỗ hổng | Biểu hiện lỗi phổ biến | Biện pháp bắt buộc (`[BD-SEC-01..10]`) |
|---|---|---|---|
| **API1:2023** | **BOLA** (Broken Object Level Authorization — IDOR) | User A đổi `id` trong `GET /enrollments/{id}` xem được bài học/hoá đơn của User B hoặc Tenant B | **Mọi truy vấn theo ID đều phải kèm điều kiện sở hữu & tenant** (`WHERE id = $1 AND tenant_id = $2 AND owner_id = $3` hoặc policy check qua service/RLS). Không bao giờ tin `tenant_id` / `user_id` gửi từ body/header client — luôn lấy từ token đã xác thực! |
| **API2:2023** | **Broken Authentication** | Không rate-limit đăng nhập/OTP, mật khẩu hash yếu (MD5/SHA256), JWT không kiểm chữ ký/`exp`, token không thu hồi khi đổi mật khẩu | Dùng **Argon2id** (hoặc bcrypt cost ≥ 12); rate-limit + lockout/backoff cho login/OTP; tuân thủ OAuth 2.0 RFC 9700 & JWT §2 bên dưới |
| **API3:2023** | **BOPLA** (Broken Object Property Level Auth — Mass Assignment + Excessive Data Exposure) | Gắn thẳng `req.body` vào ORM/Mongoose `.update()` khiến user tự truyền `"role": "admin"` hoặc `"price": 0`; hoặc trả nguyên entity DB lộ `passwordHash`, `internalNotes` | **Tách biệt hoàn toàn Request DTO (chỉ whitelist field được ghi) và Response DTO (chỉ whitelist field được đọc)**. Cấm trả thẳng ORM/Mongoose model ra API |
| **API4:2023** | **Unrestricted Resource Consumption** | Không có trần `limit` phân trang (`?limit=999999`), không giới hạn kích thước JSON/upload, không rate-limit, query regex gây ReDoS | Ép trần `limit <= 100`, giới hạn body size (VD: 1MB JSON), rate-limit theo IP + User + Tenant ở API Gateway và endpoint nhạy cảm, đặt query timeout |
| **API5:2023** | **BFLA** (Broken Function Level Authorization) | Kiểm quyền ở nút UI nhưng quên middleware/guard trên endpoint admin (`DELETE /admin/...`, `POST /courses/{id}:publish`) | **Deny-by-default**: mọi route trừ public whitelist đều qua auth + permission guard rõ ràng (`permission: "course.publish"`), không dựa vào việc ẩn URL |
| **API6:2023** | **Unrestricted Access to Sensitive Business Flows** | Bot spam tạo tài khoản, cào khoá học, lạm dụng mã giảm giá, thi hộ tự động | Áp dụng business-level throttling, idempotency, ràng buộc duy nhất ở DB (VD: 1 coupon/user), phát hiện bất thường |
| **API7:2023** | **SSRF** (Server-Side Request Forgery) | Endpoint nhận URL từ người dùng (import ảnh đại diện, webhook, preview link) cho phép gọi `http://169.254.169.254` hoặc IP mạng nội bộ | Validate scheme (`https` only), resolve DNS trước khi gọi và **chặn toàn bộ dải IP private/loopback/link-local**, dùng egress proxy allowlist |
| **API8:2023** | **Security Misconfiguration** | CORS `Access-Control-Allow-Origin: *` đi kèm `Credentials: true`, bật debug/Swagger công khai trên prod, thiếu header bảo mật, lộ stack trace | CORS allowlist chính xác theo origin; tắt debug/stack trace; set `X-Content-Type-Options: nosniff`, `Strict-Transport-Security`, `Cache-Control: no-store` cho dữ liệu nhạy cảm; ép TLS 1.2+ |
| **API9:2023** | **Improper Inventory Management** | Endpoint cũ `/api/v0/legacy`, staging API dùng chung DB production, API nội bộ không có trong OpenAPI | Mọi endpoint tồn tại phải đăng ký trong OpenAPI registry; tách hoàn toàn môi trường dev/staging/prod; thu hồi bản cũ theo chính sách `Sunset` |
| **API10:2023** | **Unsafe Consumption of APIs** | Tin tuyệt đối dữ liệu từ API bên thứ 3 hoặc app khác mà không validate/timeout/size-limit → gây crash hoặc injection | Luôn validate payload từ đối tác qua schema DTO + đặt timeout ngắn + circuit breaker + ACL |

---

## 2. Chuẩn OAuth 2.0 (RFC 9700 BCP), OIDC Core & JWT (RFC 7519) `[BD-SEC-11 | Sàn]`

### 2.1 OAuth 2.0 Security Best Current Practice (RFC 9700)
1. **Dùng Authorization Code Flow + PKCE (`S256`)** cho mọi client công khai (SPA, Mobile) và khuyến nghị cả cho confidential client.
2. **TUYỆT ĐỐI CẤM:**
   - **Implicit Grant** (`response_type=token`) — lộ access token qua URL fragment/history.
   - **Resource Owner Password Credentials (ROPC)** cho ứng dụng bên thứ ba — phá vỡ MFA/SSO và làm lộ mật khẩu.
3. **Exact Redirect URI Matching:** Khớp chính xác chuỗi `redirect_uri`, cấm wildcard (`*.example.com`).
4. **Access Token & Refresh Token:**
   - Access token sống ngắn (**5–15 phút**).
   - Refresh token dùng **Rotation + Reuse Detection** (nếu refresh token cũ bị dùng lại → thu hồi toàn bộ chuỗi phiên vì đã bị lộ!).
   - Trên Web SPA: ưu tiên mô hình **BFF (Backend-for-Frontend)** giữ token trong `HttpOnly; Secure; SameSite=Lax` cookie, tránh lưu token dài hạn trong `localStorage` dễ bị XSS đánh cắp.

### 2.2 JWT Hardening (RFC 7519) & Tách biệt Xác thực cho Hệ Đa App
- **Ký số bất đối xứng (`RS256` hoặc `EdDSA` / `ES256`) cho hệ đa app (VD: Identity → LMS & Quản lý):**
  - Identity Service giữ **Private Key** để phát JWT; App LMS và App Quản lý chỉ lấy **Public Key (JWKS `/.well-known/jwks.json`)** và cache cục bộ.
  - **Lợi ích sống còn cho Wipe-Test:** Khi App Quản lý chết hoặc bị xoá DB, App LMS vẫn xác thực JWT hoàn toàn tự lập bằng JWKS cache cục bộ mà không gọi sang Quản lý!
- **Kiểm chứng JWT bắt buộc ở mọi dịch vụ tiêu thụ:**
  1. **Khoá cứng danh sách thuật toán cho phép (`algorithms: ['RS256']` hoặc `['EdDSA']`)** — chống tấn công `alg: none` và tấn công đánh tráo `RS256 → HS256`.
  2. Bắt buộc kiểm tra đầy đủ các claim: `iss` (issuer), `aud` (audience — **token phát cho App Quản lý không được chấp nhận bừa bãi ở endpoint quản trị hệ thống khác nếu không có đúng `aud`/`scope`**), `exp`, `nbf`, `sub`.
  3. **Cấm nhét bí mật hoặc PII nhạy cảm** (mật khẩu, CCCD, thẻ tín dụng) vào JWT payload (vì JWT chỉ base64-encoded, ai cũng đọc được).
  4. **Không phình claim quyền:** Nếu hệ thống có hàng trăm permission, giữ `roles`/`scopes` gọn hoặc dùng token + cache quyền cục bộ trong từng app (đồng bộ qua event) thay vì nhét 10KB JSON vào header `Authorization`.

---

## 3. Bảo mật Giao tiếp Nội bộ & Dữ liệu (OWASP REST Cheat Sheet) `[BD-SEC-12 | Chuẩn]`

- **Service-to-Service Auth:** Dùng **mTLS** hoặc **OAuth 2.0 Client Credentials** (token ngắn hạn theo `scope` dịch vụ) — cấm dùng một static API key vĩnh viễn dùng chung cho tất cả service.
- **Chống Injection tuyệt đối:**
  - PostgreSQL: 100% **Parameterized Queries / Prepared Statements**; nếu phải sort/filter động theo tên cột → map qua `allowlist` tĩnh trong code.
  - MongoDB: ép kiểu nguyên thủy (`String(input)`), validate bằng DTO schema, cấm `$where` / server-side JS.
- **Kiểm tra `Content-Type` chặt chẽ:** Từ chối request ghi không đúng `Content-Type: application/json` (hoặc `application/merge-patch+json`) bằng `415 Unsupported Media Type` để chặn một lớp tấn công CSRF.
- **Quản lý Bí mật (Secrets):** Cấm hardcode DB password, JWT secret, API key trong code/Git; dùng Secret Manager (Vault / AWS Secrets Manager / GCP Secret Manager / K8s Sealed Secrets) có lịch xoay vòng (rotation).
- **Phân quyền DB theo Ứng dụng:** Mỗi app 1 DB user riêng, không dùng tài khoản superuser (`postgres` / `root`) cho ứng dụng chạy runtime.
