# Gói thương hiệu — áp chuẩn cho một app

Chuẩn này có hai tầng. **Tầng chung** (khuôn màn, thành phần, số đo, nội dung, chuyển động, trạng thái, trợ năng, hiệu năng) giữ nguyên cho mọi app. **Gói thương hiệu** là phần mỗi app tự quyết, gói trong 9 quyết định dưới đây. Đổi gói không đổi bố cục.

## 9 quyết định của một gói

| # | Quyết định | Cách chọn | Kiểm |
|---|---|---|---|
| 1 | Màu nhấn `accent` | Lấy từ logo; nếu logo nhiều màu, chọn màu nhận diện mạnh nhất còn đọc được làm chữ. Tối: tách `accent` (chữ, sáng hơn 1–2 bậc) và `accent-fill` (nền nút, chữ trắng) — khuyên dùng | `on-accent` trên `accent-fill` ≥ 4.5:1 ở Sáng và Tối; `accent` trên `canvas` ≥ 4.5:1 |
| 2 | Nền và mực | Sáng: nền gần trắng có ánh màu nhấn rất nhẹ (vd #F5F7FA cho xanh), mực gần đen cùng ánh. Tối: **đen trung tính** (thang ở `token.md` § Tối), không ánh màu nhấn | `ink` / `canvas` ≥ 13:1; `muted` / `card` ≥ 4.5:1; Tối không nền / viền xanh xám |
| 3 | Phông | Một họ chữ có đủ dấu tiếng Việt và số tabular; không có → phông hệ thống | Thử "Ở Ữ Ỳ ộ ễ ẵ" ở 13px, line-height ≥ 1.4 |
| 4 | Độ bo | Chọn một trong ba tính cách: vuông (6/8/12/24), mềm (6/10/16/32 — mặc định), tròn (8/14/22/36) | Bốn bậc, không số thứ năm |
| 5 | Kính | Có / không cho thanh tab, thanh trên khi cuộn, thanh chọn nhiều; menu / popover / khay đáy: kính hoặc nền đặc + bóng (chọn đặc khi người dùng thấy "nặng kính"); không bao giờ cho nội dung. Kính phẳng: nền ≥ .86, viền mảnh, không vệt sáng | Ngân sách làm mờ (chương Hiệu năng); lớp phủ không nhoè |
| 6 | Bộ icon | Một bộ duy nhất, cùng nét (Lucide, SF Symbols, Material Symbols Rounded…); khớp web nếu có | Nét và góc bo icon khớp độ bo của gói |
| 7 | Tông phân loại | 4–8 tông (nền nhạt + chữ đậm) cho ứng dụng / danh mục, chỉ khi app có nhiều khu vực | Mỗi cặp ≥ 4.5:1; phân biệt được bằng độ sáng, không chỉ sắc |
| 8 | Giọng | Xưng hô, mức trang trọng, có dùng emoji không | Viết 5 câu mẫu: trống, lỗi, xác nhận xoá, nút chính, thông báo |
| 9 | Thanh đáy và hình nút | Viên thuốc nổi (app mới, nhiều hình) hoặc phẳng tràn ngang (dữ liệu dày, Android thuần); nút viên thuốc hoặc bo `radius-control` | Một kiểu cho cả app; đệm đáy danh sách khớp kiểu đã chọn |

**Không thuộc gói** (lõi, mọi app giống nhau): nghĩa của màu — đang chọn khác hành động, hành động = `accent`, chú ý = đỏ, phụ = xám, xanh lá chỉ công tắc + thành công + tăng / tiền vào; không bóng màu nhấn trên nút. Gói chỉ đổi **sắc**, không đổi **nghĩa**. Gói đổi được một bậc thang chữ thân dòng (15 → 16) và độ đậm tên màn (700 / 800).

**Lựa chọn "theo gói"** (lõi có mặc định, gói được đổi; ghi vào bảng gói):

| Lựa chọn | Mặc định lõi | Gói được chọn |
|---|---|---|
| Màu đang chọn | `ink` đặc | `accent` (mặc định iOS), miễn khác hành động bằng đặc / đậm |
| Huy hiệu điều hướng | Chấm `notify-dot` | Oval số (mặc định HIG) |
| Sáng / Tối | Theo hệ thống, không cài đặt riêng | Mặc định Sáng hoặc Tối khác hệ thống khi là quyết định thương hiệu, kèm cài đặt Sáng / Tối / Theo hệ thống (luôn còn "Theo hệ thống"; #22) |
| Thanh trên khi cuộn | iOS 26+: mép cuộn | Nền đặc / kính + kẻ |
| Tab chỉ icon | Có nhãn | Chỉ icon (chỉ trên viên thuốc nổi) |
| Màu nhãn giảm giá | — | Xanh "tiết kiệm" hoặc đỏ / cam "khẩn" (một trong hai) |
| Màu sao đánh giá | `ink` | Một màu đánh giá duy nhất, ≥ 3:1 |
| Lề ngang | 16 | 20 cho app đọc / thương mại hình |
| Cỡ `screen-title` | 28 | 28–34 (34 = iOS Large Title) |
| Tiêu đề lớn ở màn con | Không: màn con 17 giữa | Có: `screen-title` canh trái, thu về 17 khi cuộn |

Ngoài 9 quyết định + lựa chọn "theo gói", gói chỉ lệch lõi hay gói ngành qua **bảng quyết định đã duyệt** (dưới). Không gì được đổi luật trợ năng, luật store (thứ tự áp dụng: SKILL.md).

## Bảng quyết định đã duyệt (#33)

Quyết định chủ sản phẩm đã duyệt cho một màn hay một tính năng. Đứng trên gói ngành và lõi, dưới WCAG + luật store. Ghi trong `goi/<tên>/GOI.md`, mỗi quyết định một dòng:

| Quyết định | Phạm vi (màn / tính năng) | Ngày | Ai duyệt | Lệch luật nào |
|---|---|---|---|---|
| *(mẫu)* Bỏ ghi chú nội bộ trong hội thoại | Hộp thư · màn chat | `<YYYY-MM-DD>` | `<tên>` | `nganh/xa-hoi-chat.md` nhánh C (Ghi chú) |

Hợp lệ khi:
- Đủ 5 cột. Thiếu ngày hoặc người duyệt → không phải quyết định đã duyệt; áp thứ tự thường.
- Có nguồn: artifact đã duyệt, PR đã merge, hoặc lời người dùng trong hội thoại — ghi link / số PR cạnh ngày.
- Phạm vi hẹp nhất: màn / tính năng đã nêu, không lan sang màn khác.
- Được: bố cục màn đặc thù, bỏ / thêm tính năng, lựa chọn ngoài 9 quyết định.
- Không được: đảo WCAG, luật store; sửa thẻ lõi cho mọi app (đề xuất qua `CHANGELOG.md` của lõi).

Khi rà / chấm: lệch có trong bảng → không tính lỗi, ghi "theo quyết định duyệt <ngày>".

## Quy trình lập gói (≈ 1 giờ)

1. Chưa có logo → chạy cổng Logo của `uiux-web` (đề xuất hướng logo, chờ duyệt) trước. Có logo → lấy logo và màn web/app hiện có; trích màu, đo tương phản.
   - Bắt đầu nhanh: giữ giá trị gói tham chiếu, thay 4 token `accent`, `on-accent`, `accent-tint`, `accent-ink` theo màu logo (cả 3 giao diện) + `accent-fill` Tối, dùng thang Tối trung tính (`token.md` § Tối), chạy `scripts/do-tuong-phan.py`.
2. Điền 9 quyết định; sinh token `accent`, `on-accent`, `accent-tint`, `accent-ink` cho Sáng, Tối **và Tương phản cao** (màu nhấn tối thêm 1–2 bậc, chữ ≥ 7:1, `field-edge` và `sep` đen). Chạy script đo tương phản mọi cặp chữ/nền.
3. Dựng một trang so sánh 3 màn mẫu (Danh sách, Chi tiết, Sheet) với gói mới — nếu ba màn này ổn, cả app ổn.
4. Duyệt với chủ sản phẩm; ghi gói vào token của hệ thiết kế và `goi/<tên>/GOI.md`.

## Gói mẫu

Viomni: `goi/viomni/GOI.md` (9 quyết định, lựa chọn theo gói, bảng quyết định đã duyệt, chỗ code đang lệch lõi); ánh xạ widget `goi/viomni/references/thanh-phan.md`; token trong code `goi/viomni/references/he-thong.md`.

Gói mới: thư mục `goi/<tên>/` cùng khuôn với `goi/viomni/` — `GOI.md` (9 quyết định, lựa chọn theo gói, bảng quyết định đã duyệt) + `references/` (`he-thong.md`, `thanh-phan.md`) + tuỳ chọn `kit/`, `scripts/`.
