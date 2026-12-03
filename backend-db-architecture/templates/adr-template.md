# ADR-`<NNN>`: `<Tiêu đề ngắn gọn dạng quyết định, VD: Tách cơ sở dữ liệu độc lập cho LMS và Quản lý>`

- **Trạng thái:** `Đề xuất` | `Đã duyệt` | `Thay thế bởi ADR-XXX`
- **Ngày:** `YYYY-MM-DD`
- **Người quyết định:** `<Tên / Vai trò>`
- **Liên quan:** `<Tên dịch vụ / Bounded Context / Task ID>`

---

## 1. Bối cảnh & Vấn đề (Context)
Mô tả rõ bài toán kỹ thuật, ràng buộc nghiệp vụ, yêu cầu tải/quy mô và rủi ro nếu không giải quyết.

## 2. Quyết định (Decision)
Nêu rõ giải pháp được chọn (Engine DB, ranh giới Bounded Context, cơ chế giao tiếp, quy chuẩn API/Event).

## 3. Đánh giá Chủ quyền Dữ liệu & Kiểm thử Xoá Sạch (Blast-Radius & Wipe-Test)
- **Dữ liệu sở hữu độc quyền:** `<DB nào / bảng & collection nào>`
- **Khi app liên quan bị tắt hoặc xoá sạch DB:** `<App này vẫn hoạt động thế nào? Cơ chế bảo vệ chống lan truyền xoá nhầm là gì?>`
- **Cơ chế Auth độc lập:** `<JWKS / Identity riêng>`

## 4. Phương án Thay thế & Đánh đổi (Alternatives & Trade-offs)

| Phương án | Ưu điểm | Nhược điểm / Rủi ro | Lý do chọn / loại |
|---|---|---|---|
| **Phương án A *(Chọn)*** | `<...>` | `<...>` | `<...>` |
| **Phương án B** | `<...>` | `<...>` | `<...>` |

## 5. Kế hoạch Triển khai & Rollback (Zero-Downtime)
- **Các bước Expand-Contract:** `<...>`
- **Tiêu chí xác minh:** `<Wipe-Test / Contract Test / EXPLAIN ANALYZE / Benchmark>`
- **Phương án quay lui (Rollback):** `<...>`
