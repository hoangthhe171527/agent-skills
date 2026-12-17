# Thành phần

37 thành phần trong 8 nhóm phủ gần hết màn của một app thương mại. Thành phần dùng ở nhiều ngành (media, quét, bản đồ, ngày giờ, nhập tiền…) ở `thanh-phan-mo-rong.md`; thành phần riêng ngành ở `nganh/`; mẫu ghép nhiều thành phần (xác nhận, nháp, lọc…) ở `16-mau.md`. Mỗi thẻ thành phần có: khi dùng, giải phẫu và số đo, trạng thái, trợ năng, ánh xạ 4 nền tảng (Flutter · SwiftUI · Compose · React Native), nên / không nên, app thật đã học, và dòng **Gói Viomni** (tên thành phần trong code Viomni).

## Luật chung cho mọi thành phần

1. **Không tự dựng trong màn.** Màn chỉ ghép thành phần dùng chung; thấy thiếu → thêm vào thư viện, không vẽ tại chỗ.
2. **Chỉ token.** Màu, cỡ chữ, bo góc, khoảng cách, thời lượng lấy từ token; không số tay.
3. **Đủ trạng thái tương tác** khi áp dụng: thường · nhấn · focus (bàn phím / trình đọc) · khoá · chỉ đọc · đang chạy · lỗi. Khoá ≠ chỉ đọc: khoá miễn tương phản, không focus; chỉ đọc giữ chữ ≥ 4.5:1, focus và đọc được, bỏ dấu hiệu bấm (`16-mau.md` §4). **Đang chạy ≠ khoá**: giữ đậm nút + vòng quay, không mờ kiểu `khoá`. **Màu theo ý định**: phá huỷ dùng `danger`/trung tính, cấm `accent`, đồng nhất tới xác nhận.
4. **Đang chọn phải khác hành động** (đặc / đậm / màu). Mặc định lõi `ink`: chip / viên lọc chọn = viên `ink` đặc chữ đảo, không viền; tab chọn iOS = icon đặc + nhãn `ink`, không ô nền (Android: chỉ báo viên M3 56 × 32); phân đoạn chọn = núm `thumb` + chữ `ink` 600. Gói được chọn `accent` cho đang chọn (mặc định iOS). Luôn `accent`: dấu ✓ mục đã chọn trong danh sách / menu, viền + ✓ ô lựa chọn lớn (onboarding, gói trả phí). `accent` = hành động; **ngoại lệ có tên duy nhất** cho nền không bấm được mang màu nhấn: bong bóng tin của mình (ChatBubble gửi đi, `chat-out`) — quy ước nhận diện chủ thể toàn ngành nhắn tin. Mọi nền không bấm được khác mà màu nhấn → đổi.
5. **Vùng chạm ≥ 44 / 48** dù hình nhỏ hơn; hai vùng cách ≥ 8. Nút chính, nút +, app di chuyển / đeo găng: ≥ 56, khe ≥ 12.
5b. **Kích khi nhấc tay** (WCAG 2.5.2): nhấn rồi trượt ra khỏi vùng mới nhấc = huỷ. Mọi vuốt / kéo / chụm / lắc có lối một chạm (chương 08 § Lối thay cho cử chỉ).
6. **Nhãn ngắn để không xuống dòng** trong nút, chip, phân đoạn, tab; tên dữ liệu thì được xuống dòng, không cắt.
7. **Nền tảng trước, tuỳ biến sau**: dùng thành phần gốc của nền tảng khi nó đạt chuẩn (sheet, menu, hộp thoại, công tắc, bộ chọn ngày) rồi định kiểu bằng token; chỉ tự dựng khi gốc không làm được. Bọc một lần trong thư viện; màn không gọi widget gốc thô (bảng thay thế: chương 10).
8. **Sửa ở thành phần, không từng màn**: thấy một thành phần sai kiểu → sửa thành phần (cả app theo). Sửa cục bộ trong một màn cho "giống mẫu" làm lệch mọi màn còn lại.

## Danh mục

| Nhóm | Thành phần | Dùng cho |
|---|---|---|
| **Khung** | TopBar · TabBar · BottomDock | Đầu trang, chuyển khu vực, nút chính đáy màn chi tiết |
| **Tìm & lọc** | SearchBar · SearchScreen · FilterSheet · SegmentedControl · PeriodPicker | Thu hẹp danh sách, tìm toàn app, đổi cách xem, chọn kỳ |
| **Dữ liệu** | TotalCard · ChartCard · GroupList · SwipeRow · StatusLabel · Badge · Avatar · Progress · Timeline · ChatBubble · ProfileHeader | Hiển thị số, danh sách, trạng thái, người |
| **Hành động** | Button · Fab · ActionMenu · AppTile | Làm việc, tạo mới, việc phụ, mở khu vực |
| **Lớp phủ** | Sheet · ConfirmDialog | Việc ngắn, hỏi lại |
| **Phản hồi** | Toast · Banner | Kết quả, hoàn tác, thông tin hệ thống |
| **Trạng thái** | EmptyState · StateViews | Trống, tải, lỗi, làm mới |
| **Nhập liệu** | FormField · Chip · SettingsRow · OtpField · Stepper | Gõ, chọn, bật tắt, mã, số lượng |
| **Luồng** | OnboardingStep · PermissionPrimer · Paywall | Giới thiệu đầu, xin quyền, nâng cấp |

## Chọn đúng thành phần

| Muốn… | Dùng | Không dùng |
|---|---|---|
| Đổi cách xem cùng dữ liệu (2–4) | SegmentedControl | Chip, tab trên |
| Chọn giá trị trong form / sheet | Chip (≤ 6) · dòng › mở sheet (nhiều) | Dropdown thô |
| Điều kiện lọc đang áp | Viên lọc dưới SearchBar | Chip chọn |
| Tạo mục mới của danh sách | Fab | BottomDock, nút trên TopBar |
| Việc tiếp theo trên đối tượng đang xem | BottomDock | Fab |
| Việc phụ, hiếm | ActionMenu "…" | Icon rời trên thanh |
| Báo kết quả, hoàn tác | Toast | Hộp thoại |
| Điều còn hiệu lực (mất mạng, thiếu quyền) | Banner | Toast |
| Hỏi trước việc hệ quả vừa / cao | ConfirmDialog (nêu đối tượng + số tiền) | Sheet |
| Hành động tiền đã qua bước Xem lại | Nút "<Việc> · <số tiền>" (hoặc SlideToConfirm) | Thêm hộp thoại |
| Lựa chọn khi đóng phiếu có thay đổi | Action sheet (ActionMenu kiểu sheet): Xoá nháp · Lưu nháp · Tiếp tục sửa | Hộp thoại "Bỏ thay đổi?" |
| Việc ngắn ≤ 4 trường | Sheet | Màn đẩy |
| Bật / tắt có hiệu lực ngay | SettingsRow + công tắc | Ô tick + nút Lưu |
| Số lượng nhỏ (giỏ hàng luôn vậy) | Stepper −/+ | Menu thả số |
| Số lượng lớn / thập phân / có đơn vị | FormField bàn phím số + hậu tố đơn vị | Stepper |
| Số tiền | FormField bàn phím số, dấu ngăn nghìn tự chèn; màn nhập tiền chính → AmountEntry | Stepper |
| Mã xác thực | OtpField | 6 ô nhập rời |
| Thêm mục vào cuối một nhóm | Dòng "Thêm …" trong GroupList | Nút chữ có icon dưới danh sách |
| Chọn một mục trong danh sách | Dòng + ✓ `accent` bên phải | Tô nền dòng màu nhấn |
| Huy hiệu trên tab / ô ứng dụng / chuông | Chấm `notify-dot` (ngoại lệ số: giỏ hàng, đồng hồ đang chạy; gói chọn oval số) | Viên vàng |

## Giới hạn lựa chọn (mặc định, không phải luật cứng)

Bộ nhớ làm việc ~4 khối. Dùng để chia khối, không để cắt tính năng.

| Chỗ | Mặc định | Quá thì |
|---|---|---|
| Menu / action sheet | ≤ 7 mục; > 4 chia nhóm ≤ 4 bằng dải ngăn; hay dùng đầu, phá huỷ cuối | > 7 → danh sách có tìm |
| Thanh tab | 3–5 | Bệ phóng |
| Phân đoạn | 2–4 | Tab cuộn ngang |
| Nhóm trường form | ≤ 4–5 trường | Thêm nhóm có đầu nhóm |
| Phải nhớ từ màn trước | ≤ 4 thứ | Mang sang: tóm tắt dính, chip đã chọn |
| Loại trạng thái trên một màn | ≤ 5–6 | Gộp, lấy màu mức chú ý cao nhất |
| Hành động trên dòng | < 3 icon tại chỗ | ≥ 3 → "…" |

## Vòng đời thành phần

Nháp → Thử (dùng được, còn đổi phá vỡ) → Ổn định → Ngưng dùng (báo trước + nêu thay thế, giữ ít nhất một bản MINOR) → Xoá (ở bản MAJOR). 37 thẻ trong `thanh-phan-37.md` đều Ổn định; thẻ ở `thanh-phan-mo-rong.md` ghi trạng thái từng thẻ. Thêm thành phần mới phải trả lời: đã thử ghép thành phần có sẵn? ≥ 2 app / gói ngành cần? ảnh hưởng thẻ nào? Vào ở "Thử".

**Thử → Ổn định** (#37): thẻ dùng thật trong ≥ 2 màn đạt chấm ≥ 80 (ảnh thật, không `code-read`) ở ≥ 1 app, và phần Giải phẫu không còn mục "(chưa kiểm)". Gói ngành lên Ổn định: 3 màn thật đạt; cỡ file ≤ ~20KB. Đổi trạng thái → ghi `CHANGELOG.md`.

## Đặt tên khi đưa vào code

Tên trong chuẩn là tên vai trò, không phải tên lớp. Gói thương hiệu ánh xạ một-một (`TopBar` → `OmniTopBar`, `AppTopBar`, `HeaderLarge`…) và ghi bảng ánh xạ trong gói: `goi/<tên>/references/thanh-phan.md` (gói Viomni: `goi/viomni/references/thanh-phan.md`), gồm cả thẻ lõi mở rộng. Thành phần chưa có trong code ghi rõ "chưa có — dựng ở <thư mục>".
