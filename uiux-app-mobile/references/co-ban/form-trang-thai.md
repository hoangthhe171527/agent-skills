# Thành phần cơ bản — Form và trạng thái (7 thẻ)

Trống, tải, lỗi, ô nhập, chip, cài đặt, mã, số lượng: EmptyState · StateViews · FormField · Chip · SettingsRow · OtpField · Stepper. Mục lục, ánh xạ widget và vòng đời: `../thanh-phan-37.md`; "QĐ n" / "#n" = `nghien-cuu/_quyet-dinh-gop.md`.

## EmptyState

Trống: đúng chỗ nội dung sẽ hiện, một câu, một nút.

### Giải phẫu và số đo
- **Trống thật:** ô icon 56–64 bo 16 nền `fill` + icon `muted` (không bấm được → không màu nhấn) + tiêu đề 17/600 một câu + (mô tả ≤ 2 dòng) + một nút động từ ("Thêm khoản chi"). Không câu hướng dẫn cử chỉ ("Kéo xuống để làm mới").
- **Trống trong khối** (biểu đồ, thẻ): giữ khung, ghi "Chưa có số liệu" đúng chỗ.
- **Trống do lọc / tìm:** một câu + nút chữ "Bỏ lọc", không icon lớn.

### Trợ năng
Câu trống đọc được ngay khi màn mở (không ẩn sau hình).

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| tự dựng `Column` | `ContentUnavailableView` | tự dựng `Column` | `ListEmptyComponent` |

### Nên / không nên
- Nên: nút nói đúng việc tạo
- Không: đoạn giải thích tính năng
- Không: hình minh hoạ chiếm nửa màn
- Không: một dòng chữ trơn không nút

### Học từ app thật
SnapLo · Contacts Empty; Feenko · Empty Home; Expensify (trống tại khu vực).

## StateViews

Đang tải, làm mới và lỗi — trạng thái mọi màn dữ liệu phải có.

### Giải phẫu và số đo
- **Tải lần đầu:** khung xương đúng hình khối thật (khối tổng + 4–6 dòng), xuất hiện sau 150ms.
- **Làm mới:** kéo xuống, giữ dữ liệu cũ.
- **Tải thêm:** dòng khung xương cuối danh sách.
- **Lỗi:** icon 28–30 `muted` + câu chuyện gì + cách sửa + "Thử lại"; có dữ liệu cũ → giữ, báo bằng `Banner`.

### Trợ năng
Khung xương ẩn khỏi trình đọc; đọc "Đang tải đơn hàng" một lần.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `RefreshIndicator.adaptive` + skeleton tự dựng | `.refreshable` + `.redacted(reason: .placeholder)` | `PullToRefreshBox` + placeholder | `RefreshControl` + skeleton |

### Nên / không nên
- Không: vòng quay giữa màn trắng
- Không: mã lỗi thô
- Không: nút "Tải thêm"

## FormField

Ô nhập: nhãn rõ, chữ 16+, lỗi ngay dưới ô khi rời ô.

### Giải phẫu và số đo
Hai kiểu — một kiểu cho cả app:
- **Trong nhóm thẻ** (kiểu iOS): ô ≥ 52, nhãn 12/500 `muted` trên giá trị; kẻ thụt 16.
- **Ô rời** (kiểu Material / web): cao 48–56, bo 12, viền `field-edge` (≥ 3:1), nhãn trên ô.
Đang nhập: vòng `focus` 2. Lỗi: nhãn + viền `danger-ink` + icon lỗi, câu 13 thay chỗ chữ phụ dưới ô (không đẩy bố cục) nói cách sửa; hiện khi rời ô (không trước khi người dùng chạm ô) và **xoá lỗi sớm ngay khi người dùng sửa đúng**. Ô nhiều dòng tự giãn 3 → tối đa 5–6 dòng rồi cuộn bên trong. Quy tắc mật khẩu: liệt kê dưới ô trước khi gõ, đạt thì ✓; có nút hiện mật khẩu.
Nhãn luôn hiện; không chữ gợi ý (placeholder) làm nhãn — gợi ý định dạng đặt **trên ô** dưới nhãn để thanh tự điền / bàn phím không che (ngoại lệ: ô tìm). Đánh dấu phần thiểu số: "(tuỳ chọn)" khi đa số bắt buộc, hoặc * + chú thích một lần. Hậu tố đơn vị / tiền ("đ", "kg") trong ô.
Nhập: cho dán; nhận mọi định dạng (SĐT có dấu cách, +84) rồi tự định dạng; tắt tự sửa + tự viết hoa cho tên, địa chỉ, email, mã; khai mục đích tự điền (autofill) mọi ô cá nhân; không bắt nhập lại trong cùng quy trình; an toàn bộ gõ IME Telex/VNI (không gửi / báo lỗi khi vùng đang ghép dấu còn mở → chương 10).
Chọn giá trị (người, ngày, loại): dòng 52 có › mở sheet / bộ chọn bánh xe.
Trường liên quan (Email + Mật khẩu) chung một nhóm thẻ, kẻ thụt giữa. Ô tiền: bàn phím số, dấu ngăn nghìn tự chèn, đ nhỏ, không cắt số; số gợi ý (còn lại) là chip dưới ô, chạm để điền. Mật khẩu mới: thanh độ mạnh 4 vạch.

### Trạng thái
Bàn phím đúng loại; "Tiếp" nhảy ô kế. Khoá Lưu: form ngắn (≤ 5 trường) khoá đến khi hợp lệ; form dài không khoá — bấm thì cuộn tới ô lỗi đầu tiên, hiện mọi lỗi một lượt; mọi form khoá ngay sau khi gửi. Chỉ đọc: chữ ≥ 4.5:1, focus được, bỏ viền / dấu bấm (khác khoá). Dữ liệu khó sửa (ngày sinh) → hỏi lại xác nhận.

### Trợ năng
Nhãn gắn với ô (không chỉ placeholder); nối lỗi bằng API ngữ nghĩa (`errorText` / `Semantics` / `.accessibilityValue`) **chỉ sau khi tương tác** (không đọc "lỗi" trên ô bắt buộc chưa chạm) và báo tóm tắt một lần khi gửi lỗi.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `AutofillGroup` + `TextFormField` (`AutofillHints`, `textInputAction`) | `TextField` trong `Form` + `.textContentType` + `.keyboardType` | `OutlinedTextField` + `ContentType` semantics + `KeyboardOptions` | `TextInput` + `autoComplete` + `importantForAutofill` + `keyboardType` |

### Nên / không nên
- Nên: mặc định thông minh (hôm nay, mình, lần trước)
- Nên: "+ Thêm số điện thoại" thay ô trống để sẵn
- Không: chỉ placeholder không nhãn; chặn dán mật khẩu / mã
- Không: lỗi chung "Request failed"
- Không: snackbar đỏ tràn đáy cho lỗi một ô

### Học từ app thật
ChatGPT · Password (quy tắc ✓); LooseLoop, Studley (lỗi dưới ô); Tangem (lỗi số tiền trên số); Hinge · Age confirm.

## Chip

Lựa chọn một / nhiều giá trị trong sheet, form và hàng lọc nhanh.

### Giải phẫu và số đo
Hai cỡ: **chip lọc** cao 32–36 bo tròn hẳn, chữ 14–15 (hàng cuộn ngang trên danh sách, chip cuối bị cắt ở mép); **chip chọn** cao 44 bo `radius-control` (sheet, onboarding). Chọn: **viên `ink` đặc** (mặc định lõi; gói chọn `accent` cho đang chọn thì viên `accent-fill`), chữ đảo, số trong chip α .72, không viền. Chưa chọn: nền `fill` / `card`, chữ `ink` 600, không viền. Chip chọn phải khác nút hành động cạnh nó.

### Trạng thái
Chọn / bỏ: đổi màu `dur-fast`; nhiều lựa chọn → thêm ✓ trái.

### Trợ năng
Vai trò nút bật/tắt với trạng thái; trạng thái chọn không chỉ bằng màu (viền, ✓, độ đậm).

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `ChoiceChip` / `FilterChip` (định kiểu theo token) | `Toggle` + `.toggleStyle(.button)` | `FilterChip` | `Pressable` + `accessibilityState={{selected}}` |

### Nên / không nên
- Nên: chip theo bộ (không chip lẻ); nhãn ≤ 20 ký tự; mọi bộ chip trên một màn cùng kiểu chọn (một / nhiều)
- Không: dùng chip thay SegmentedControl để chia trạng thái danh sách
- Không: chip để đi bước tiếp (đó là nút)

### Học từ app thật
Abide · Sleep; Runway · Models (hàng chip ngang); LUDEX · Filters.

## SettingsRow

Dòng cài đặt: ô icon màu + nhãn + giá trị / › / công tắc. Nhóm trong thẻ bo góc trên nền xám.

### Giải phẫu và số đo
Cao ≥ 48; ô icon 28–30 bo 8 nền tông; nhãn 16 (+ phụ 13 `muted`); phải: giá trị `muted` + › hoặc công tắc 51 × 31 (bật: `switch-on` xanh lá hệ thống, tắt: `fill-strong` + viền `field-edge`). Kẻ thụt từ chữ.

### Trạng thái
Hai giá trị → công tắc; ≥ 3 giá trị (Ngôn ngữ, Tiền tệ; Giao diện chỉ khi gói chọn cài đặt Sáng / Tối riêng — mặc định theo hệ thống, không có dòng này) → giá trị + › mở danh sách chọn. Công tắc chỉ dùng trong dòng danh sách; ngoài danh sách → nút bật / tắt. Không làm công tắc bật sinh trắc trong app (nút ghi rõ phương thức: "Duyệt bằng Face ID"). Công tắc có hiệu lực ngay, không nút Lưu. Nhóm thông báo: công tắc tổng ở đầu, tắt tổng làm mờ các dòng con. Mục nguy hiểm: thẻ riêng cuối, chữ `danger-ink`.

### Trợ năng
Công tắc đọc nhãn + trạng thái; dòng › là một nút.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `Switch.adaptive` / `CupertinoListTile` + `CupertinoSwitch` | `Form { Section { Toggle; NavigationLink } }` | `ListItem(trailingContent = { Switch(...) })` | `Switch` + `Pressable` row |

### Nên / không nên
- Nên: giá trị hiện tại bên phải ("Theo hệ thống")
- Không: › trên dòng có công tắc
- Không: nút Lưu cho trang công tắc

### Học từ app thật
Hinge · Notifications (công tắc tổng); Dropbox · Settings (mục nguy hiểm thẻ riêng); Grok · Data Controls.

## OtpField

Ô mã một lần: 6 ô, tự điền từ SMS / email, dán là đủ.

### Giải phẫu và số đo
6 ô 44–48 × 56, khe 8, bo 12, viền `field-edge`; ô hiện tại vòng `focus` 2 + con trỏ. Chữ số 24/700 tabular. Dưới: "Gửi lại mã sau 0:30" → thành nút chữ khi hết giờ.

### Trạng thái
Đủ 6 số: tự gửi. Sai: rung nhẹ + viền `danger-ink` + câu "Mã không đúng — còn 2 lần"; giữ số để sửa. Hết hạn: "Mã hết hạn — Gửi lại".

### Trợ năng
Một ô nhập thật (6 ô chỉ là hình) để trình đọc và tự điền hoạt động.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `pinput` + `AutofillHints.oneTimeCode` | `TextField` + `.textContentType(.oneTimeCode)` | `BasicTextField` + `KeyboardType.NumberPassword` + SMS Retriever / User Consent | `TextInput textContentType="oneTimeCode" autoComplete="sms-otp"` |

### Nên / không nên
- Không: 6 ô nhập thật riêng (phá tự điền và dán)
- Không: xoá cả mã khi sai

### Học từ app thật
Facetune · OTP; ChatGPT · Verify; NYT Cooking (lối thay thế "Gửi mã qua email").

## Stepper

Tăng / giảm số lượng nhỏ (1–99) mà không cần bàn phím. Giỏ hàng: luôn Stepper −/+, không menu thả số. Số lớn (hàng trăm, nghìn) / thập phân / có đơn vị (kg, m) → FormField bàn phím số + hậu tố đơn vị, không Stepper.

### Giải phẫu và số đo
Viên thuốc `fill` cao 36; hai nút 44 rộng (− / +) `accent`; số giữa 16/600 tabular, rộng tối thiểu 32. Chạm số → bàn phím số để gõ nhanh. App kho / đeo găng: nút − / + vùng chạm 56.

### Trạng thái
Ở giới hạn: nút tương ứng `muted` và khoá. Nhấn giữ: tăng nhanh dần. Về 0 trong giỏ: hỏi "Bỏ khỏi đơn?" bằng toast hoàn tác, không hộp thoại.

### Trợ năng
Vai trò adjustable: vuốt lên / xuống đổi giá trị; đọc "Số lượng, 2".

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| tự dựng `Row` + `IconButton` | `Stepper(value:in:)` | tự dựng `Row` + `IconButton` | tự dựng `Pressable` + `accessibilityActions` |

### Nên / không nên
- Không: stepper cho số tiền, số > 99, số thập phân
- Không: menu thả số cho số lượng giỏ hàng

### Học từ app thật
Uber · Toppings; Apple Store · Bag.
