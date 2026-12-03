# 05 · Chuẩn Thiết kế RESTful API & Hợp đồng (Zalando · Google AIP · Microsoft · OpenAPI)

> **Nguồn chuẩn:** Zalando RESTful API Guidelines, Google AIP (`google.aip.dev`), Microsoft REST & Azure API Guidelines, OpenAPI 3.1 Specification, Stoplight Prism, Spectral, Swagger Editor/Codegen, JSON:API.

---

## 1. Nguyên tắc API-First & Thiết kế Hướng Tài nguyên (Resource-Oriented)

- **[BD-API-01 | Sàn]: API-First (OpenAPI 3.1 là Nguồn Sự thật):**
  - Mọi API công khai hoặc liên-app phải có file đặc tả **OpenAPI 3.1** (hoặc 3.0.3 nếu toolchain chưa hỗ trợ 3.1) lưu trong Git, được review bằng PR và lint tự động bằng **Spectral** trước khi viết controller.
  - Dùng **Stoplight Prism** để chạy mock server từ OpenAPI cho Frontend/Mobile/App đối tác phát triển song song ngay từ ngày đầu, không chờ backend code xong.
- **[BD-API-02 | Chuẩn]: Đặt tên Tài nguyên & Trường dữ liệu (Zalando + Google AIP):**
  - **URL Path:** Chữ thường, phân cách bằng dấu gạch ngang **`kebab-case`** (Zalando `#129`), dùng **danh từ số nhiều** cho collection (`/api/v1/course-enrollments`, `/api/v1/lesson-attempts/{attemptId}`). **Cấm động từ trong URL** (`/getCourses`, `/deleteStudent`).
  - **Hành động nghiệp vụ đặc thù (Custom Methods — Google AIP-136):** Khi hành động không khớp gọn với CRUD thuần (`GET/POST/PATCH/DELETE`), dùng hậu tố `:verb` (Google AIP) hoặc tiểu tài nguyên hành động rõ ràng:
    - `POST /api/v1/enrollments/{id}:suspend` hoặc `POST /api/v1/orders/{id}:cancel` (tự giải nghĩa, không nhét `action=cancel` vào PATCH mơ hồ).
  - **JSON Property Names:** Thống nhất một kiểu toàn tổ chức — ưu tiên **`snake_case`** (Zalando `#118`) **hoặc** **`camelCase`** (Microsoft/Google JSON mapping) — **tuyệt đối không trộn lẫn** trong cùng một sản phẩm.
  - **Định dạng dữ liệu chuẩn:**
    - Ngày giờ: **ISO 8601 / RFC 3339** có múi giờ UTC (`"2026-12-03T06:30:00Z"`).
    - Tiền tệ: đối tượng tường minh `{ "amount_minor": 1500000, "currency": "VND" }` hoặc chuỗi số thập phân `"1500000.00"` + `"currency": "VND"` — **cấm số float JSON**.
    - Boolean không bắt đầu bằng phủ định (`is_disabled` gây nhầm lẫn → dùng `is_active` hoặc `status`).
    - Cấm trả `null` vô nghĩa cho mảng rỗng (luôn trả `[]`).

---

## 2. Năm Phương thức Chuẩn & Ngữ nghĩa Chính xác (Google AIP-131..135 · Microsoft)

| Tác vụ | Method & Path | Quy tắc bắt buộc |
|---|---|---|
| **List** | `GET /v1/courses` | Có phân trang, lọc, sắp xếp; **bắt buộc có `limit` mặc định & trần tối đa** (VD: default 20, max 100 — OWASP API4). Không bao giờ trả mảng trần ở root (`[...]`) — luôn bọc object `{ "data": [...], "pagination": {...} }` để mở rộng không gãy (Zalando `#110`). |
| **Get** | `GET /v1/courses/{id}` | Trả đúng 1 resource + header `ETag`. |
| **Create** | `POST /v1/courses` | Trả `201 Created` + header `Location: /v1/courses/{newId}` + body resource vừa tạo. Với tạo giao dịch/đơn/ghi danh: **bắt buộc hỗ trợ `Idempotency-Key`** (hoặc `request_id` theo Google AIP-155). |
| **Update (Partial)** | `PATCH /v1/courses/{id}` | Dùng **JSON Merge Patch (RFC 7396)** (`application/merge-patch+json`) làm mặc định hoặc **Field Mask (`update_mask`)** theo Google AIP-134. Chỉ dùng `PUT` khi **thay thế toàn bộ** resource và idempotent hoàn toàn. |
| **Delete** | `DELETE /v1/courses/{id}` | Trả `204 No Content` (hoặc `200 OK` trả resource đã chuyển `deleted_at` nếu soft-delete theo AIP-135). Có thể hỗ trợ `:undelete` nếu là soft-delete. |

### Thao tác Chạy lâu (Long-Running Operations — Google AIP-151 · Microsoft Async)
- **[BD-API-03 | Chuẩn]:** Mọi tác vụ nặng > 2–5 giây (xuất báo cáo lớn, import 10.000 học viên, chuyển đổi video, đồng bộ hàng loạt) **KHÔNG giữ HTTP connection chờ đến timeout**:
  1. Trả ngay **`202 Accepted`** kèm header `Operation-Location: /api/v1/operations/{opId}` (hoặc body `{ "operation_id": "...", "status": "PENDING", "poll_url": "..." }`).
  2. Client poll `GET /api/v1/operations/{opId}` (có `Retry-After`) hoặc nhận webhook khi `status` chuyển `SUCCEEDED` / `FAILED`.

---

## 3. Phân trang, Lọc, Sắp xếp & Tương tranh (Pagination · Filtering · ETag)

### 3.1 Phân trang (Cursor-based vs Offset-based) `[BD-API-04 | Chuẩn]`
- **Ưu tiên Keyset / Cursor Pagination** (`?limit=20&cursor=eyJ...`) cho mọi danh sách lớn, thay đổi liên tục hoặc cần scale (LMS feed, nhật ký, đơn hàng, tin nhắn):
  - Độ phức tạp $O(1)$ theo index, không bị trùng/sót bản ghi khi có dòng mới chèn vào, không chết ở `OFFSET 500000`.
  - Cursor phải là chuỗi **opaque** (base64url của cặp `(sort_value, id)` đã ký hoặc kiểm định chặt).
- **Chỉ dùng Offset/Page (`?page=1&page_size=20`)** cho bảng quản trị nhỏ cần nhảy tới trang bất kỳ — và vẫn phải **giới hạn `page_size <= 100` và `offset <= 10000`** (vượt ngưỡng ép lọc hẹp lại).
- **Envelope thống nhất:**
  ```json
  {
    "data": [ ... ],
    "pagination": {
      "limit": 20,
      "next_cursor": "eyJ0cyI6IjIwMjYtMTItMDNUMDA6MDA6MDBaIiwiaWQiOiIwMUo..." ,
      "has_more": true
    }
  }
  ```

### 3.2 Lọc & Sắp xếp (Google AIP-160 / Zalando)
- Lọc tường minh theo trường cho phép (`allowlist` — chống lộ cột nội bộ & chống query không có index!):
  - `?status=ACTIVE&course_id=...&created_after=2026-01-01T00:00:00Z`
- Sắp xếp tường minh theo danh sách cột được đánh index:
  - `?sort=-created_at,id` (`-` là giảm dần) — từ chối bằng `400` nếu client gửi tên cột không nằm trong allowlist.

### 3.3 Khóa Lạc quan (Optimistic Concurrency — Microsoft / RFC 9110)
- Endpoint trả `ETag: "v12"` trên `GET`.
- Client gửi `If-Match: "v12"` trên `PATCH`/`PUT`/`DELETE` cho dữ liệu dễ xung đột (sửa giáo trình, duyệt đơn, cập nhật điểm).
- Nếu phiên bản đã đổi → Server trả **`412 Precondition Failed`** (không âm thầm ghi đè công sức của người khác!).

---

## 4. Phiên bản hoá & Nguyên tắc Không Phá vỡ (Versioning & Compatibility — Zalando `#106–114`)

- **[BD-API-05 | Sàn]: Tương thích ngược trên cùng Major Version:**
  - **Thay đổi AN TOÀN (không cần tăng major version):** Thêm endpoint mới, thêm field mới trong response (client phải bỏ qua field lạ — *Tolerant Reader*), thêm query param tuỳ chọn, nới lỏng validation.
  - **Thay đổi PHÁ VỠ (CẤM trên cùng v1 — phải tạo v2 hoặc đường chuyển tiếp):** Đổi tên/xoá field response, đổi kiểu dữ liệu field, thêm trường **bắt buộc** trong request cũ, đổi ngữ nghĩa mã lỗi hoặc trạng thái, thu hẹp enum.
- **Chiến lược Version:** Dùng tiền tố URL rõ ràng cho major version (`/api/v1/...`, `/api/v2/...`) hoặc `api-version=YYYY-MM-DD` (kiểu Microsoft Azure) — chọn 1 kiểu thống nhất toàn hệ thống.
- **Ngưng hỗ trợ văn minh (Deprecation — RFC 8594):** Gắn header `Deprecation: true` và `Sunset: <HTTP-date>` + `Link: <docs>; rel="sunset"` ít nhất 3–6 tháng trước khi tắt endpoint cũ.

---

## 5. Khi nào dùng JSON:API vs Plain REST JSON?

- **Mặc định dùng Plain REST JSON (theo Zalando / Google AIP)** cho 90% dự án LMS, ERP, E-commerce: payload gọn, dễ đọc, tương thích tốt nhất với OpenAPI 3.1, Swagger Codegen, Flutter/TypeScript SDK.
- **Chỉ cân nhắc JSON:API (`jsonapi.org`)** khi ứng dụng có nhiều quan hệ lồng nhau cần `include=...` (compound documents) và `fields[type]=...` (sparse fieldsets) mà không muốn triển khai GraphQL. **Không trộn** JSON:API và Plain JSON trong cùng 1 dịch vụ.

---

## 6. Bộ Công cụ Hợp đồng API Chuẩn

| Công cụ | Mục đích |
|---|---|
| **OpenAPI 3.1 + Swagger Editor** | Thiết kế và duyệt đặc tả REST API trực quan |
| **Spectral (`templates/spectral-ruleset.yaml`)** | Chặn PR ngay trong CI nếu vi phạm quy tắc đặt tên, thiếu mô tả lỗi RFC 9457, thiếu security scheme, thiếu giới hạn `maximum` trên `limit` |
| **Stoplight Prism** | Chạy Mock Server & Validation Proxy so khớp request/response thật với OpenAPI |
| **OpenAPI Generator / Swagger Codegen / orval / openapi-typescript** | Sinh type-safe client SDK cho Web/Mobile/Service đối tác (triệt tiêu lỗi gõ sai tên field) |
| **Springdoc / FastAPI / NestJS Swagger / Laravel Scramble** | Khi dùng Code-First trong dịch vụ nhỏ: luôn xuất file `openapi.yaml` vào Git và chạy diff kiểm soát breaking change (`oasdiff`) trong CI |
