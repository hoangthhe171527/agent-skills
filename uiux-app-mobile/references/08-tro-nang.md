# Trợ năng

Trợ năng là chất lượng, không phải tính năng thêm: cùng những luật này làm app dễ dùng ngoài nắng, khi đeo găng, khi một tay bế con.

## Bắt buộc

| Mục | Ngưỡng | Kiểm |
|---|---|---|
| Tương phản chữ | ≥ 4.5:1 (chữ ≥ 24px hoặc đậm ≥ 19px: 3:1) ở **cả Sáng và Tối** | Đo mọi cặp chữ/nền trong token |
| Tương phản thành phần | Viền ô nhập, icon có nghĩa, vòng focus ≥ 3:1 | Đo trên mọi nền nó nằm |
| Dấu không chữ | Mọi dấu mang nghĩa mà không kèm chữ (chấm báo, chấm tồn lâu, sao, đoạn vòng / thanh tỉ lệ, `warning-mark`) ≥ 3:1 với nền kề, cả 3 giao diện (WCAG 1.4.11) | `scripts/do-tuong-phan.py` (nhóm dấu) |
| Vùng chạm | ≥ 44 × 44 (iOS) / 48 × 48 (Android); cách nhau ≥ 8. Nút chính, nút +, app di chuyển / đeo găng: ≥ 56, khe ≥ 12 | Bật hiển thị vùng chạm trong bản debug |
| Cỡ chữ hệ thống | Tới 1.3× không vỡ; tới **200% không mất nội dung, chức năng** (WCAG 1.4.4); cỡ trợ năng lớn nhất (iOS AX5 ≈ 3×) không mất chức năng | Golden / ảnh chụp ở 1.3×, 2× và AX lớn nhất |
| Không chỉ màu | Trạng thái có chữ / icon; biểu đồ có nhãn; liên kết có gạch chân hoặc vị trí rõ | Xem bản thang xám |
| Trình đọc màn hình | Icon đứng một mình có nhãn; dòng đọc theo thứ tự tên → giá trị → trạng thái; số đọc đủ | VoiceOver / TalkBack đi hết luồng chính |
| Thứ tự focus | Theo thứ tự đọc; sheet mở thì focus vào sheet, đóng thì về nút đã mở nó | Bàn phím ngoài / Switch Control |
| Giảm chuyển động | Chuyển động không gian về 0 | Bật cài đặt hệ điều hành |
| Hướng màn | Không khoá xoay trừ khi thiết yếu (quét séc, đàn); màn ngang không mất chức năng (WCAG 1.3.4) | Xoay máy ở luồng chính |

## Cỡ chữ trợ năng (Dynamic Type / font scale)

- Khai báo cỡ bằng kiểu chữ hệ thống phóng được (Dynamic Type, `sp`, `textScaler`); ánh xạ ở `token.md` § Chữ. Không khoá cỡ.
- Ở cỡ lớn: **xếp chồng** (chữ trên, giờ / số / icon dưới), giảm số cột lưới, icon có nghĩa phóng theo chữ, khối chính vẫn ở đầu màn. Số tiền xuống dòng, không co.
- Nội dung thân bắt buộc phóng; nhãn thanh tab / chrome không bắt buộc.
- Chữ thân Android ≥ 12sp; 11 chỉ cho nhãn.

## Luật WCAG 2.2 cho mobile (AA, kiểm được)

| Mục | Luật | Kiểm trên màn |
|---|---|---|
| 1.4.10 Reflow | 320 rộng chỉ cuộn một chiều (trừ bảng, bản đồ, biểu đồ) | Chụp 320 |
| 1.4.11 Tương phản phi chữ | Viền thành phần, icon có nghĩa, dấu không chữ ≥ 3:1 | Script |
| 2.4.11 Focus không bị che | Lớp nổi (thanh tab, khay, toast, Fab) không che trọn phần tử đang focus; đệm cuộn = cao lớp nổi | Tab bằng bàn phím ngoài tới dòng cuối |
| 2.5.1 Cử chỉ đường đi | Mọi vuốt / chụm / nhiều ngón có lối một chạm | Bảng dưới |
| 2.5.2 Huỷ khi nhấn | Kích khi nhấc tay; trượt ra ngoài rồi nhấc = huỷ | Nhấn giữ rồi kéo ra |
| 2.5.3 Nhãn trong tên | Nhãn trợ năng chứa và bắt đầu bằng chữ hiển thị | Voice Control "Chạm Lưu nháp" |
| 2.5.4 Lắc / nghiêng | Có nút thay và tắt được | — |
| 2.5.7 Kéo | Mọi thao tác kéo có cách làm không kéo | Bảng dưới |
| 2.5.8 Vùng chạm tối thiểu | Sàn 24 × 24 (chỉ bảng dày màn rộng); mặc định giữ 44 / 48 | Debug vùng chạm |
| 3.2.6 Trợ giúp nhất quán | Liên hệ / chat hỗ trợ / FAQ lặp ở nhiều màn thì cùng vị trí | So các màn |
| 3.3.4 Ngăn lỗi | Tiền / pháp lý / xoá dữ liệu: đảo được, hoặc kiểm + sửa, hoặc bước xem lại | `16-mau.md` §1 |
| 3.3.7 Không nhập lại | Thông tin đã nhập trong cùng quy trình được tự điền / chọn lại | Đi hết luồng |
| 3.3.8 Đăng nhập không bắt nhớ | Cho dán, trình quản lý mật khẩu, passkey / sinh trắc; không CAPTCHA chữ | Dán mật khẩu, tự điền OTP |
| 2.2.1 Giới hạn giờ | Báo trước + gia hạn một chạm, hoặc dài ≥ 10× | Để màn hết phiên |

## Lối thay cho cử chỉ

| Cử chỉ | Lối một chạm |
|---|---|
| Vuốt dòng | Hành động trợ năng của dòng (custom action) + mục trong "…" |
| Kéo thả (kanban, sắp xếp) | Menu "Chuyển tới…" / nút ↑ ↓ |
| Kéo đóng sheet | ✕ hoặc "Huỷ" luôn có; tay nắm bấm được đổi nấc |
| Chụm phóng | Chạm đúp / nút + − |
| Thanh trượt | Ô gõ số cạnh thanh |
| Nhấn giữ mở menu | Nút "…"; khai nhãn hành động ("Mở menu thao tác") |
| Lắc để hoàn tác | Nút Hoàn tác, tắt được |

## Nhãn và thông báo

- Nhãn không ghi loại phần tử ("Gửi", không "Nút gửi"); loại khai bằng vai trò. Nhãn từng dòng trong danh sách là duy nhất.
- Dòng nhiều phần (ô đầu dòng + tên + dòng phụ + số) gộp thành **một** phần tử trợ năng; icon trang trí ẩn.
- Mỗi màn một tiêu đề; sheet / hộp thoại có tiêu đề cửa sổ riêng; đầu nhóm khai là heading.
- Thông báo trạng thái ("Đã thêm vào giỏ", "12 kết quả") đọc mà không dời focus: lịch sự (polite) cho tin / thành công, ngắt lời (assertive) chỉ cho lỗi chặn (WCAG 4.1.3).
- **Đồng bộ lỗi form cho trình đọc**: không đánh dấu lỗi (cả hình lẫn ngữ nghĩa `errorText` / `Semantics` / `accessibilityValue`) trên ô bắt buộc khi người dùng chưa chạm; khi gửi lỗi, đưa focus về ô lỗi đầu hoặc banner tóm tắt và phát **một** câu tóm tắt duy nhất (không bắn N thông báo chồng nhau).
- **Sắp xếp lại danh sách**: khi đổi vị trí mục (↑/↓, "Chuyển tới…"), báo lịch sự vị trí mới ("Đã chuyển lên vị trí 2 trên 8"), giữ focus trên mục vừa dời khi cùng danh sách (chuyển sang mục kế khi dời sang danh sách khác) và tắt trượt khi Giảm chuyển động.
- Nội dung bị làm mờ / khoá (teaser paywall): ẩn phần chữ khoá khỏi trình đọc, thay bằng mô tả ngắn rõ ràng; không để link / nút nhận focus trong vùng mờ.
- Khoá: không focus, không đọc. Chỉ đọc: focus và đọc được.

## Nên

- Màu trạng thái cần phân biệt nhau theo **độ sáng**, không chỉ sắc (đỏ/xanh lá khó với người mù màu đỏ-lục). Thành công nghiêng về xanh dương-lục, lỗi nghiêng về cam-đỏ, kèm icon; tôn trọng cài đặt hệ thống `Differentiate Without Color`.
- Giao diện tương phản cao (theme thêm): chữ ≥ 7:1, viền thay bóng, không kính; tôn trọng **Giảm trong suốt** (`Reduce Transparency` → bỏ mờ kính về nền đặc) và `@media (forced-colors: active)` trong WebView / artifact HTML. Thanh cuộn / chỉ báo cuộn khi hiển thị đạt ≥ 3:1 với nền kề.
- Hỗ trợ "Đậm chữ" hệ thống: độ đậm tăng một bậc vẫn không tràn.
- Toast không nút tự ẩn 4–7 s, nhân theo cài đặt "thời gian thao tác" của hệ (Android `calculateRecommendedTimeoutMillis`); toast có nút ở lại đến khi bấm / đóng / rời màn; trình đọc màn hình bật → không tự ẩn; lỗi không tự ẩn.
- Nội dung động (số đổi, tin mới) báo cho trình đọc màn hình bằng thông báo lịch sự (polite), không cắt ngang.

## Không

- Không đặt chữ lên ảnh không có lớp phủ đảm bảo tương phản.
- Không dùng cỡ chữ dưới 11pt cho bất cứ nội dung nào cần đọc.
- Không khoá cỡ chữ (bỏ qua cài đặt hệ thống) để "giữ bố cục".
- Không chỉ có cử chỉ (vuốt, nhấn giữ, kéo, chụm, lắc) cho một việc — luôn có lối một chạm (bảng trên).
- Không giấu thông tin / chức năng chỉ sau nhấn giữ.
- Không tự phát âm thanh / video mà không có nút dừng.
