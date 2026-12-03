# 09 · Kiểm thử Hợp đồng (Contract Testing), Tự động hoá API & Gỡ rối Hệ thống Cũ

> **Nguồn chuẩn:** Pact Contract Testing, Schemathesis, Spectral, Dredd, Postman & Newman, Springdoc OpenAPI, Martin Fowler (*Strangler Fig*).

---

## 1. Tháp Kiểm thử API & Hợp đồng Chuẩn `[BD-QA-01 | Chuẩn]`

Một hệ thống đa ứng dụng (VD: LMS + Quản lý + Web + Mobile) không thể chỉ dựa vào E2E test toàn hệ thống (chậm, hay vỡ vặt, khó dựng đủ môi trường). Thay bằng 4 tầng kiểm thử nhẹ, chạy nhanh trong CI:

| Tầng | Công cụ chính thống | Phát hiện lỗi gì? | Tốc độ & Phạm vi |
|---|---|---|---|
| **1. Static Contract Linting** | **Spectral** (`templates/spectral-ruleset.yaml`) + `oasdiff` | Đặt tên sai chuẩn, thiếu RFC 9457 error, thiếu security/limit, **breaking change giữa nhánh PR và `main`** | < 2 giây, chặn ngay PR |
| **2. Consumer-Driven Contract Testing** | **Pact** (`docs.pact.io`) | Đảm bảo **Provider** (VD: Quản lý phát event/API) không làm gãy **Consumer** (VD: LMS, Web, Mobile) — kiểm cả HTTP lẫn **Message/Async Event Pact**! | Vài giây, độc lập từng repo |
| **3. Schema Fuzz / Property-Based Testing** | **Schemathesis** (`github.com/schemathesis/schemathesis`) | Tự động sinh hàng trăm ca biên từ OpenAPI (kiểu sai, biên số, chuỗi lạ, chuỗi stateful POST→GET→DELETE) để tìm **500 Internal Server Error**, vi phạm schema response, rò rỉ validation | 10–60 giây trên staging/CI container |
| **4. Spec Conformance & Scenario Smoke** | **Dredd** · **Postman / Newman** · **Stoplight Prism** | Xác minh backend thật khớp tài liệu OpenAPI + chạy kịch bản nghiệp vụ đa bước (đăng nhập → tạo → đọc → kiểm BOLA → kiểm Wipe-Test) | 15–90 giây (scoped theo module vừa sửa) |

---

## 2. Quy trình Pact Contract Testing cho Hệ Đa App (VD: Quản lý ↔ LMS)

1. **Consumer (LMS) viết Pact Test:** Định nghĩa kỳ vọng tối thiểu của LMS đối với sự kiện `mgmt.enrollment.activated.v1` (hoặc API `GET /api/v1/courses/{code}/summary`). Chạy test tạo ra file **Pact Contract** và đẩy lên **Pact Broker**.
2. **Provider (Quản lý) xác minh Pact trong CI:** Mỗi khi Quản lý sửa code/event/API, CI tải các Pact Contract từ Broker về và chạy Provider Verification đối chiếu với code thật của Quản lý.
3. **Cổng phát hành `can-i-deploy`:** Nếu Quản lý đổi tên trường `student_snapshot.full_name` thành `name` mà LMS còn dùng → **Pact Broker chặn deploy Quản lý ngay lập tức**, ngăn vỡ tích hợp trên production mà không cần dựng nguyên cụm môi trường E2E!

---

## 3. Tự động hoá Đồng bộ Tài liệu & Chống Lệch Spec (Spec Drift)

- **Chế độ API-First (Khuyến nghị cho Public & Cross-App API):** File `openapi.yaml` / `asyncapi.yaml` là nguồn gốc; chạy **Prism proxy** hoặc **Schemathesis / Dredd** trong CI để chứng minh code triển khai khớp 100% spec.
- **Chế độ Code-First có kiểm soát (Springdoc OpenAPI / FastAPI / NestJS Swagger / Laravel Scramble):**
  - Bắt buộc có job CI xuất `openapi.generated.yaml`, chạy **Spectral** lint nó, và chạy `oasdiff breaking` so với bản trên nhánh chính. Nếu phát hiện breaking change không có major version mới → fail CI!
- **Tài liệu Database sống:** Chạy **SchemaSpy** hoặc kiểm tra DBML/Prisma diff trong CI để phát hiện bảng thiếu PK, cột FK thiếu index, hoặc bảng lạc loài.

---

## 4. Cẩm nang Bảo trì & Tiến hoá: Gỡ rối Shared Database → Tách Độc lập Không Downtime `[BD-OPS-01 | Sàn]`

Đây là bài toán bảo trì phổ biến nhất khi đánh giá một dự án cũ (VD: App Quản lý và App LMS đang dùng chung 1 database `app_db` có bảng `users`, `courses`, `enrollments`, `submissions` dính FK chéo nhau) và cần tách chuẩn chỉ để đạt **Wipe-Test** mà không sập sản phẩm đang chạy:

### Lộ trình 6 bước an toàn (Strangler Fig + Expand-Contract):

1. **Bước 1 — Vẽ Bản đồ Phụ thuộc Thật (Dependency Audit):**
   - Thống kê mọi bảng/collection, phân loại rõ chủ sở hữu: bảng nào thuộc **Identity**, bảng nào thuộc **Quản lý**, bảng nào thuộc **LMS**, bảng nào bị **cả hai app cùng đọc/ghi** (Shared Tables — tâm điểm rủi ro!).
   - Tìm mọi SQL `JOIN`, Foreign Key, Trigger, Stored Procedure, Mongoose `ref`/`populate`/`$lookup` đi xuyên biên giới app.
2. **Bước 2 — Cắt Giao tiếp Đồng bộ & Đưa vào Lớp ACL:**
   - Trong code App LMS, gom mọi truy vấn đang đọc bảng của Quản lý vào một interface nội bộ (`LearnerDirectoryPort`, `CourseCatalogPort`). Bước này chưa đổi DB nhưng cô lập sạch điểm chạm.
3. **Bước 3 — Tạo Bản chiếu Cục bộ (Local Read-Model) & Bật Outbox Đồng bộ (Expand):**
   - Tạo database riêng `lms_db` (và DB user riêng `lms_app`).
   - Dựng bảng/collection cục bộ trong `lms_db` (`lms_learners`, `lms_enrollments`, `lms_course_snapshots`) dùng `external_*_id` (không FK sang `mgmt_db`).
   - Thêm bảng `outbox_events` bên App Quản lý và bật Outbox Relay đồng bộ sự kiện thay đổi sang `lms_db` qua ACL + Inbox idempotent.
   - Chạy script **Backfill không phá huỷ** sao chép dữ liệu lịch sử hiện có vào `lms_db`.
4. **Bước 4 — Chạy Song song & Đối soát (Dual-Write / Shadow Read Verification):**
   - Di chuyển các bảng sở hữu riêng của LMS (`lessons`, `quiz_attempts`, `progress`) sang `lms_db` (bỏ FK trỏ sang bảng Quản lý, thay bằng `external_student_id`).
   - Chạy job đối soát so sánh kết quả đọc từ `lms_db` với DB cũ cho đến khi độ lệch = `0%`.
5. **Bước 5 — Cắt Kết nối & Khoá Quyền DB (Cutover & Lock Down):**
   - Chuyển 100% traffic của LMS sang `lms_db`.
   - **Thu hồi hoàn toàn quyền truy cập của user `lms_app` trên `mgmt_db`** (và của `mgmt_app` trên `lms_db`).
   - Tách xác thực JWT qua JWKS để LMS không cần truy vấn bảng người dùng của Quản lý.
6. **Bước 6 — Chạy Kiểm thử Xoá Sạch (Wipe-Test Verification) trên Staging:**
   - Dựng bản sao môi trường Staging → **DROP / TRUNCATE toàn bộ `mgmt_db` và tắt dịch vụ Quản lý** → Chạy bộ Newman/Playwright/integration test toàn bộ luồng học tập lõi trên LMS (đăng nhập bằng token hiện hành/Identity, xem khoá học, mở bài học, làm & nộp quiz, xem tiến độ).
   - **Chỉ đánh dấu hoàn tất khi 100% kịch bản LMS vượt qua Wipe-Test với 0 lỗi 500!**

---

## 5. Khả năng Quan sát & Vận hành Bền vững (Observability & Resilience)

- **Structured JSON Logging:** Mọi log đều có `timestamp`, `level`, `service`, `trace_id`, `tenant_id`, `actor_id` — **tự động che (redact)** mật khẩu, token, số thẻ, PII nhạy cảm.
- **Health Checks tách đôi:**
  - `GET /health/live` (Liveness): chỉ kiểm tiến trình sống (không gọi DB hay app khác — tránh restart dây chuyền).
  - `GET /health/ready` (Readiness): chỉ kiểm phụ thuộc **sống còn của riêng app đó** (DB riêng của mình, Redis của mình). **CẤM** để Readiness của LMS fail khi App Quản lý bị sập!
- **Timeout & Circuit Breaker:** Mọi HTTP/RPC call ra ngoài bắt buộc có connect timeout + read timeout ngắn (VD: 2–5s), giới hạn retry có exponential backoff + jitter (chỉ retry cho thao tác idempotent), và Circuit Breaker để cắt nhanh khi đối tác chậm.
