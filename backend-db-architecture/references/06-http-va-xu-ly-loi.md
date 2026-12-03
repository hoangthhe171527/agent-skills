# 06 · Chuẩn HTTP Semantics (RFC 9110) & Xử lý Lỗi (RFC 9457 · Google API Errors)

> **Nguồn chuẩn:** HTTP Semantics (RFC 9110), HTTP Problem Details (RFC 9457), MDN HTTP Status Codes, Google API Errors (`cloud.google.com/apis/design/errors`), Zalando Problem JSON.

---

## 1. Ngữ nghĩa Phương thức HTTP (RFC 9110) `[BD-HTTP-01 | Sàn]`

| Method | Safe (Không đổi state)? | Idempotent (Gọi N lần = gọi 1 lần)? | Dùng sai thường gặp (CẤM) |
|---|---|---|---|
| `GET` | **Có** | **Có** | Dùng `GET /orders/123/cancel` hoặc `GET` làm thay đổi dữ liệu/ghi điểm |
| `HEAD` | **Có** | **Có** | Trả body (phải rỗng, chỉ header) |
| `PUT` | Không | **Có** | Dùng `PUT` để cập nhật 1 phần rồi âm thầm ghi đè `null` các trường khác |
| `DELETE` | Không | **Có** | Trả `500` khi xoá lần 2 (nên trả `204` hoặc `404` nhất quán) |
| `POST` | Không | Không *(trừ khi có `Idempotency-Key`)* | Dùng `POST /api` cho mọi truy vấn đọc (phá cache, phá log/metrics) |
| `PATCH` | Không | Không bắt buộc *(nhưng JSON Merge Patch thường idempotent)* | Không tách rõ "trường không gửi" vs "trường gửi `null` để xoá" |

---

## 2. Bảng Mã Trạng thái HTTP Chuẩn (MDN · RFC 9110) `[BD-HTTP-02 | Sàn]`

**CẤM anti-pattern trả `200 OK` cho mọi lỗi** (`{ "success": false, "code": 401 }` trên HTTP 200 làm hỏng toàn bộ API Gateway, monitoring, retry policy, cache và SDK!).

| Mã | Tên | Khi nào dùng CHÍNH XÁC |
|---|---|---|
| `200 OK` | Thành công đồng bộ | `GET`, `PATCH`, `PUT`, custom action trả dữ liệu |
| `201 Created` | Tạo mới thành công | `POST` tạo resource mới (kèm `Location` header) |
| `202 Accepted` | Đã tiếp nhận xử lý bất đồng bộ | Tác vụ chạy nền / LRO (kèm `Operation-Location`) |
| `204 No Content` | Thành công, không có body | `DELETE` hoặc thao tác không cần trả dữ liệu |
| `304 Not Modified` | Chưa thay đổi | Kết hợp `If-None-Match` (ETag) / `If-Modified-Since` |
| `400 Bad Request` | Request sai cú pháp / định dạng | JSON hỏng, sai kiểu dữ liệu cơ bản, query param không hợp lệ |
| `401 Unauthorized` | Chưa xác thực (Unauthenticated) | Thiếu token, token hết hạn, chữ ký JWT sai (kèm header `WWW-Authenticate`) |
| `403 Forbidden` | Đã xác thực nhưng không đủ quyền | Thiếu permission/role, hoặc truy cập tài nguyên không thuộc quyền sở hữu *(lưu ý bảo mật: với IDOR/BOLA có thể trả `404` để tránh lộ sự tồn tại tài nguyên)* |
| `404 Not Found` | Không tìm thấy tài nguyên | ID không tồn tại hoặc không thuộc tenant hiện tại |
| `405 Method Not Allowed` | Sai HTTP method | Gọi `DELETE` lên endpoint chỉ hỗ trợ `GET` (kèm `Allow` header) |
| `409 Conflict` | Xung đột trạng thái nghiệp vụ | Trùng email/mã khoá học, nộp bài khi phiên thi đã đóng, trùng `Idempotency-Key` khác payload |
| `412 Precondition Failed` | Lỗi điều kiện tương tranh | `If-Match` ETag không khớp phiên bản hiện tại ở DB |
| `413 Content Too Large` | Payload vượt trần | Upload file / JSON body lớn hơn giới hạn cấu hình |
| `415 Unsupported Media Type` | Sai `Content-Type` | Gửi `text/plain` tới endpoint yêu cầu `application/json` |
| `422 Unprocessable Content` | Đúng cú pháp JSON nhưng sai luật nghiệp vụ / validation | Ngày kết thúc < ngày bắt đầu, điểm > điểm tối đa, số lượng âm |
| `429 Too Many Requests` | Vượt giới hạn tần suất (Rate limit) | Kèm header `Retry-After` & `RateLimit-*` |
| `500 Internal Server Error` | Lỗi hệ thống không lường trước | Bug code, lỗi DB bất ngờ — **cấm lộ chi tiết kỹ thuật ra client** |
| `502 / 503 / 504` | Lỗi tầng hạ tầng / Quá tải / Timeout | Gateway không kết nối được upstream, bảo trì (`503` + `Retry-After`) |

---

## 3. Chuẩn Cấu trúc Lỗi: RFC 9457 Problem Details + Google Error Model `[BD-HTTP-03 | Sàn]`

Mọi response lỗi 4xx và 5xx **BẮT BUỘC** trả `Content-Type: application/problem+json` theo **RFC 9457** (thay thế RFC 7807), kết hợp mã lỗi máy đọc được theo tinh thần **Google API Errors**:

```json
{
  "type": "https://api.example.com/problems/validation-failed",
  "title": "Dữ liệu đầu vào không hợp lệ",
  "status": 422,
  "detail": "Một hoặc nhiều trường không thoả điều kiện nghiệp vụ.",
  "instance": "/api/v1/enrollments",
  "code": "ENROLLMENT_VALIDATION_FAILED",
  "trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",
  "errors": [
    {
      "field": "valid_until",
      "reason": "MUST_BE_AFTER_START",
      "message": "Ngày hết hạn phải sau ngày bắt đầu."
    }
  ]
}
```

### Quy tắc bắt buộc cho Problem Details:
1. **`type`**: URI ổn định định danh loại lỗi (có thể là `about:blank` cho lỗi HTTP đơn giản, hoặc URI tài liệu nội bộ cho lỗi nghiệp vụ).
2. **`title`**: Tóm tắt ngắn, nhất quán theo `type` (không thay đổi ngẫu nhiên theo từng trường hợp).
3. **`status`**: Số nguyên khớp tuyệt đối với HTTP Status Code.
4. **`detail`**: Giải thích cụ thể, thân thiện và có hướng sửa cho người dùng/lập trình viên gọi API.
5. **`code`** *(extension — Google ErrorInfo style)*: Hằng số `UPPER_SNAKE_CASE` ổn định để Frontend/Mobile/Service nhánh xử lý mà **không bao giờ parse chuỗi `detail`**.
6. **`trace_id`** *(extension — W3C Trace Context / Zalando `X-Flow-ID`)*: Mã truy vết khớp 1:1 với log backend để tra cứu sự cố tức thì.
7. **`errors[]`** *(cho lỗi 400/422)*: Danh sách lỗi theo từng trường (`field`, `reason`, `message`) giúp UI gắn lỗi ngay cạnh ô nhập liệu.
8. **Chống lộ thông tin nội bộ (OWASP):** Với lỗi `500`, `detail` chỉ ghi thông điệp chung ("Hệ thống gặp sự cố tạm thời, vui lòng thử lại sau") + `trace_id`; **cấm tuyệt đối** trả stack trace, tên bảng SQL, câu truy vấn Mongo, hay biến môi trường trên staging/production.

---

## 4. Caching, Conditional Requests & Rate-Limit Headers `[BD-HTTP-04 | Chuẩn]`

- **Caching đúng ngữ nghĩa (RFC 9110 / 9111):**
  - Dữ liệu riêng tư / chứa PII / tài chính: `Cache-Control: no-store` (hoặc `private, max-age=0, must-revalidate`).
  - Dữ liệu công khai ít đổi (danh mục khoá học, cấu hình công khai): `Cache-Control: public, max-age=60, stale-while-revalidate=300` + `ETag`.
  - Hỗ trợ `If-None-Match` trả `304 Not Modified` cho endpoint nặng (nội dung giáo trình, sơ đồ bài học).
- **Truy vết & Tương quan (Observability Headers):**
  - Chuẩn hoá **W3C `traceparent`** (OpenTelemetry) và/hoặc **`X-Correlation-Id` / `X-Request-Id`** xuyên suốt Gateway → Service → Outbox Event → Consumer → Log.
- **Rate-Limit Headers (IETF Draft chuẩn hoá):**
  - Trả `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset` và khi vượt ngưỡng `429` bắt buộc kèm `Retry-After` (giây).
