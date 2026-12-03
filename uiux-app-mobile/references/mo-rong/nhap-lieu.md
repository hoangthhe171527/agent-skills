# Lõi mở rộng — Nhập liệu (5 thẻ)

Nhóm nhập số tiền, ngày giờ, chọn phương án, lý do, xác nhận bằng trượt: AmountEntry · DateTimePicker · OptionCard · ReasonSheet · SlideToConfirm. Mục lục, luật tầng và vòng đời: `../thanh-phan-mo-rong.md`; "QĐ n" = `nghien-cuu/_quyet-dinh-gop.md`.

## AmountEntry

Nhập một số tiền là trường chính: số lớn canh giữa, bàn phím số tự vẽ, chip số nhanh.

Trạng thái chuẩn: Thử

### Khi dùng
- Gửi, nạp, rút, mua, chuyển; ghi thu / ghi chi nhanh; đặt hạn mức, ngân sách; tạm ứng; tip tuỳ chọn.
- Không: form nhiều trường có một ô tiền → FormField + bàn phím số hệ thống, hậu tố "đ". Số lượng hàng → Stepper / ô số (QĐ 18). Hai ô tiền liên kết (gửi / nhận theo tỷ giá) → hai ô số + bàn phím hệ thống.

### Giải phẫu và số đo
Modal toàn màn; sheet lớn cho ghi thu / chi.
1. Thanh trên: ✕ trái · tiêu đề việc giữa ("Chuyển tiền").
2. (Viên số dư khả dụng dưới tiêu đề: "Khả dụng: 3.200.000đ".)
3. (Nguồn → đích: thẻ "Từ … → Đến …" hoặc viên chọn ▾.)
4. Số tiền canh giữa 52–56/700 chữ số đều (chưa có token — đề xuất `money-entry`; trong sheet dùng `money-sheet`). "đ" 0.56em `muted`. Số 0 `muted`; có số → `ink`. Con trỏ sau số. Tự chèn dấu chấm nhóm khi gõ ("12.500.000").
5. Dòng phí / quy đổi `row-sub` `muted` dưới số ("Phí 1.100đ · Đến trong vài giây"). Phí hiện ngay ở đây, không đợi bước sau (QĐ 4).
6. (Chip số nhanh 4 ô ngang cao 36: mức tiền hay dùng, hoặc "25% · 50% · Tối đa". Mức theo VNĐ chưa kiểm.)
7. Bàn phím 3 × 4 chiếm ~40% đáy: phím 1/3 bề ngang × 52–56, chữ số 24–28/400, không viền ô. Trái dưới "000" (VNĐ không có phần thập phân); phải dưới ⌫ (nhấn giữ = xoá hết).
8. Nút chính đáy 52 full ngang: "Xem lại"; hoặc SlideToConfirm khi không có bước Xem lại. Bước Xem lại có nút "<Việc> · <số tiền>" thì không thêm hộp thoại (QĐ 4).
Số dài (QĐ 28): giảm cỡ theo BẬC 56 → 44 → 36 theo số chữ số; không co liên tục kiểu `FittedBox`, không dưới 36, không cắt "…", số luôn đủ. Đây là ngoại lệ chỉ cho ô đang nhập; luật "số không thu" vẫn giữ cho số hiển thị.

### Trạng thái
- 0 / trống: nút chính khoá (màn một trường được khoá, QĐ 17).
- Vượt số dư: số `danger-ink` + viên `danger-tint` dưới số nói cách sửa ("Nạp thêm 11.000đ để tiếp tục"); nút chính đổi nhãn thành "Nạp tiền", không khoá (QĐ 17).
- Dưới tối thiểu: câu `row-sub` ngay dưới nút ("Tối thiểu 10.000đ").
- Hạn mức ngày: "Còn được gửi hôm nay: 20.000.000đ".
- Chưa có tài khoản nguồn: ô "Thêm tài khoản" thay chỗ nguồn.
- Mỗi phím: rung *selection* nhẹ, tắt được.

### Trợ năng
- Số tiền là vùng chữ sống: đọc "12.500.000 đồng" sau mỗi lần đổi (lịch sự), không đọc từng chữ số.
- Phím là nút có nhãn; ⌫ đọc "Xoá", có hành động trợ năng "Xoá hết".
- Cho dán số và gõ bằng bàn phím ngoài (chưa kiểm — đề xuất).
- Đỏ vượt số dư luôn kèm câu chữ.

### Nền tảng
- iOS: lưới nút tự vẽ (`UIStackView` / `UICollectionView`); rung `UISelectionFeedbackGenerator`; dự phòng bàn phím `.numberPad`.
- Android: lưới nút tự vẽ; rung `HapticFeedbackConstants.KEYBOARD_TAP`; dự phòng `inputType="number"`.
- Flutter: `GridView` nút + `HapticFeedback.selectionClick()`; dự phòng `TextInputType.number`.
- SwiftUI: `LazyVGrid` nút + `.sensoryFeedback(.selection, trigger:)`; dự phòng `.keyboardType(.numberPad)`.
- Compose: `LazyVerticalGrid` nút + `LocalHapticFeedback`; dự phòng `KeyboardOptions(keyboardType = KeyboardType.Number)`.
- React Native: lưới `Pressable` + `expo-haptics` `selectionAsync()`; dự phòng `keyboardType="number-pad"`.

### Nên / không nên
- Nên: số đủ khi gõ, chấm nhóm tự chèn.
- Nên: phí, tỷ giá, thời gian đến hiện ngay dưới số.
- Không: hộp thoại "Bạn chắc chứ?" sau nút gửi.
- Không: bàn phím tự vẽ trong form nhiều trường.
- Không: viết tắt ("12,5tr") ở bất kỳ đâu.

### Học từ app thật
Bàn phím số tự vẽ 5/6 app (Wise dùng bàn phím hệ thống vì có hai ô số). Số hero canh giữa 5/6. Nút chính khoá khi 0: 4/4. Đổi nhãn thành việc sửa ("Nạp tiền") thay vì khoá: eToro 1/4 — QĐ 17 chọn theo. Câu tối thiểu dưới nút: Moonshot. Nguồn → đích + con trỏ: SoFi. Hộp thoại xác nhận trước khi gửi / mua: 0/8 app.

## DateTimePicker

Chọn ngày, giờ, khoảng ngày hoặc khung giờ. Chọn dạng theo việc.

Trạng thái chuẩn: Thử

### Khi dùng
| Việc | Dạng |
|---|---|
| Giờ hẹn gần (đón xe, giao hàng, nhắc việc, giờ vào ca) | Bánh xe trong sheet: Ngày · giờ · phút bước 5 |
| Một ngày trong form (hạn, ngày chứng từ) | Dòng 52 "Ngày · 27/11 ›" mở sheet có chip Hôm nay · Hôm qua (· Ngày mai khi là hạn) + lịch; mặc định hôm nay |
| Khoảng ngày (lưu trú, nghỉ phép, kỳ hợp đồng) | Lịch tháng cuộn dọc trong sheet lớn |
| Ngày có giá / chỗ khác nhau | Dải tuần, giá dưới từng ngày |
| Suất có hạn (đặt bàn, lịch hẹn, ca) | Lưới khung giờ 4 cột hoặc thẻ suất "Còn N chỗ" |
| Ngày xa biết trước (ngày sinh, hạn giấy tờ) | Ô gõ dd/mm/yyyy + lịch phụ (chưa kiểm — đề xuất) |
- Không: kỳ báo cáo, lọc theo kỳ → PeriodPicker (37).

### Giải phẫu và số đo
Chung: sheet (QĐ 8: iOS Huỷ trái, Xong phải; hoặc nút chính đáy "Chọn ngày"). Dòng tóm tắt kết quả 17 giữa, ngay trên nút ("T4 16/9 – T5 17/9 · 1 đêm"). Điều kiện quan trọng (chính sách huỷ, múi giờ) 12 `muted` ngay trên nút.
1. **Bánh xe:** 3–4 cột (Ngày "Hôm nay / T3 3/11" · giờ · phút); dải chọn nền `fill` bo `radius-control` cao 44. Phút bước chia hết 60 (5, 15). 24 giờ theo vi-VN.
2. **Dòng ngày + sheet:** dòng 52 "Ngày · 27/11 ›" (nhãn trái, giá trị phải) → sheet: hàng chip Hôm nay · Hôm qua (· Ngày mai khi là hạn) trên lịch tháng; chip đang chọn `ink` đặc (QĐ 1); chạm chip hay ngày → đóng sheet, dòng đổi giá trị.
3. **Lịch khoảng:** hàng thứ (CN … T7) 13 `muted`; tên tháng 17/700; lưới 7 cột, ô ~53 × 48. Ngày đầu / cuối: tròn đặc `ink` 44, chữ `canvas`; ngày giữa: dải `fill`; quá khứ `muted`, không chọn được. Chip linh hoạt "Đúng ngày · ±1 · ±2 · ±3".
4. **Dải tuần có giá:** 7 cột; thứ 12 `muted`; ngày 15/600; giá 11 dưới ngày. Giá thấp nhất: đậm + "▼", không chỉ đổi màu (chưa kiểm — đề xuất).
5. **Lưới khung giờ:** 4 cột, ô 82 × 44 (mẫu đo 40 — nâng lên 44 cho vùng chạm), khe 10, viền `field-edge` bo `radius-control`; ô chọn `ink` đặc. **Thẻ suất** ~220 × 120 bo `radius-group`: ngày 17/600 · giờ 17 · "Còn 23 chỗ" 13.
Chữ ngày: "Hôm nay / Ngày mai" khi gần; "T4 16/9" ở dòng; "Thứ Tư, 16/9/2026" ở màn xác nhận.

### Trạng thái
- Hết suất / ngày kín: giữ chữ giờ `muted` + gạch ngang + viền đứt; đọc "hết chỗ". Không để ô rỗng không chữ.
- Ngoài phạm vi (quá khứ, quá 90 ngày): `muted`, không chọn được; dòng phụ nói phạm vi ("Từ 30 phút tới 90 ngày tới").
- Đã chọn suất có giữ chỗ: viên CountdownTimer "Đang giữ chỗ 4:59" ngay trên nút đặt.
- Khác múi giờ: "Theo giờ nơi đón" 12 dưới giờ.

### Trợ năng
- Bánh xe: phần tử điều chỉnh, vuốt lên / xuống đổi giá trị.
- Ô lịch là nút có nhãn đủ: "Thứ Tư 16 tháng 9, còn trống, 1.200.000 đồng". Chọn khoảng đọc "Ngày nhận phòng" / "Ngày trả phòng".
- Luôn có lối gõ ngày (chế độ nhập của M3, ô ngày gọn của iOS).
- Hết chỗ không chỉ bằng màu.

### Nền tảng
- iOS: `UIDatePicker` (`.wheels` / `.compact` / `.inline`, `minuteInterval`); `UICalendarView`; khoảng ngày tự dựng.
- Android: `MaterialDatePicker` (`datePicker()`, `dateRangePicker()`); `MaterialTimePicker` (đồng hồ hoặc gõ).
- Flutter: `CupertinoDatePicker(minuteInterval:)`, `showDatePicker`, `showDateRangePicker`, `showTimePicker`.
- SwiftUI: `DatePicker` + `.datePickerStyle(.wheel / .compact / .graphical)`; khoảng ngày tự dựng.
- Compose: `DatePicker`, `DateRangePicker`, `TimePicker` / `TimeInput` trong `DatePickerDialog`; `DisplayMode.Input` để gõ.
- React Native: `@react-native-community/datetimepicker`; khoảng ngày: `react-native-calendars`.

### Nên / không nên
- Nên: một dạng cho một việc, giống nhau khắp app.
- Nên: tóm tắt kết quả + điều kiện ngay trên nút.
- Không: bánh xe cho khoảng ngày hay ngày sinh xa.
- Không: phút bước không chia hết 60.
- Không: ô hết chỗ chỉ là viền đứt rỗng.

### Học từ app thật
Bánh xe bước 5 phút trong sheet 2/3 app đặt-ngay-hoặc-hẹn (Uber, Wolt); ô ngày gọn + chip Hôm nay / Ngày mai: Bolt. Lịch tháng cuộn dọc + chip ±n ngày: Booking. Dải tuần có giá: Airbnb. Lưới khung giờ 4 cột + giữ chỗ đếm ngược: Uber (đặt bàn). Thẻ suất "Còn N chỗ": Airbnb. Chính sách huỷ trước nút đặt 3/3 app đặt chỗ. Giờ vào ca chọn bằng bánh xe "lúc…": Hours Tracker. Mẫu xấu: giờ hết = ô viền đứt không chữ (Uber).

## OptionCard

Thẻ lựa chọn: 2–4 thẻ viền, chọn một; thẻ đang chọn có viền 2 và dấu chọn.

Trạng thái chuẩn: Thử

### Khi dùng
- Chọn một trong 2–4 phương án, mỗi phương án cần hơn một dòng (thời gian, phí, mô tả): hình thức nhận, giờ giao, chọn xe / gói dịch vụ, gói ghi danh, điểm đón gợi ý.
- Hai kiểu: **thẻ ngang** (2–3 thẻ chia đều một hàng: Giao · Nhận tại cửa hàng; Ưu tiên · Tiêu chuẩn · Hẹn giờ) · **thẻ dòng** (xếp dọc full ngang: chọn xe, gói ghi danh, điểm đón).
- Không: lựa chọn một từ ngắn (Chip, SegmentedControl). Chọn nhiều (ô chọn trong GroupList). Hơn 6 phương án (danh sách radio). Gói trả phí trong app (thẻ gói của Paywall). Biến thể sản phẩm (VariantPicker của ecom). Đáp án bài làm (AnswerOption của lms).

### Giải phẫu và số đo
1. Thẻ nền `card`, viền 1 `field-edge`, bo `radius-control`, đệm 12–16. Cả thẻ là vùng chạm.
2. **Thẻ ngang:** cao 60–80, chia đều, khe 8. Icon 20–24 · tên 15/600 · phụ 13 `ink-2` (ETA, khung giờ) · phí ("+15.000đ"; "Miễn phí" `success-ink`).
3. **Thẻ dòng:** cao 64–100. (Ảnh / icon 40–72 trái) · tên 16–17/600 + phụ 13 · (StatusLabel "Đề xuất") · giá phải 16–17/600 chữ số đều.
4. **Đang chọn (QĐ 1):** viền 2 `ink` (gói được chọn `accent`) **và** dấu chọn — radio 22 hoặc ✓ trong tròn, góc phải trên. Không chỉ dựa vào độ dày viền.
5. Nhóm có nhãn câu hỏi phía trên, 15/600: "Khi nào?", "Nhận hàng".
6. Thẻ cần thêm bước (Hẹn giờ): "Chọn giờ ›"; chọn xong ghi giá trị trong thẻ ("Hôm nay 13:05 (±10 phút)").

### Trạng thái
- Mặc định: chọn sẵn phương án đề xuất hoặc miễn phí. Không chọn sẵn phương án tốn thêm tiền. Không có mặc định an toàn → không chọn sẵn; nút chính đổi nhãn thành việc thiếu ("Chọn giờ giao", QĐ 17).
- Không khả dụng: vẫn hiện, nền `fill`, chữ `muted`, lý do 13 ("Hiện không khả dụng", "Tối thiểu 500.000đ"). Không chọn được.
- Đổi chọn: viền đổi `dur-fast`; giá liên quan cập nhật ngay (tổng ở SummaryDock đếm `dur-count`).
- Thẻ mở bộ chọn (Hẹn giờ → DateTimePicker): huỷ bộ chọn → giữ lựa chọn cũ.

### Trợ năng
- Nhóm là radio group có nhãn. Mỗi thẻ đọc một lần đủ: "Tiêu chuẩn, 35 đến 55 phút, miễn phí, đã chọn, 2 trên 3".
- Viền chưa chọn và dấu chọn ≥ 3:1 với nền (QĐ 19).
- Cỡ chữ trợ năng lớn: thẻ ngang chuyển xếp dọc, không cắt chữ.

### Nền tảng
- iOS: thẻ tự dựng (`UIControl` / `UIButton`) + `accessibilityTraits` có `.selected`.
- Android: `MaterialCardView` (`isCheckable`, `isChecked`), nhóm chọn một tự quản.
- Flutter: `InkWell` + `Container` viền + `Semantics(inMutuallyExclusiveGroup: true, checked:)`.
- SwiftUI: `Button` + `.accessibilityAddTraits(.isSelected)` trong `ForEach`.
- Compose: `OutlinedCard` + `Modifier.selectable(selected, role = Role.RadioButton)` trong `Modifier.selectableGroup()`.
- React Native: `Pressable accessibilityRole="radio"` + `accessibilityState={{ checked }}` trong `View accessibilityRole="radiogroup"`.

### Nên / không nên
- Nên: phí và thời gian nằm ngay trong thẻ.
- Nên: các thẻ cùng cỡ, cùng thứ tự thông tin.
- Không: chỉ đổi màu viền, không dấu chọn.
- Không: chọn sẵn phương án có phí (Ưu tiên, bảo hiểm).
- Không: nút riêng trong thẻ.

### Học từ app thật
Thẻ chọn viền 2: Giao / Nhận tại cửa hàng / Giao nhanh (Walmart); thẻ "Không khả dụng" xám (Instacart). Giờ giao Ưu tiên · Tiêu chuẩn · Hẹn giờ 3/3 app giao đồ (Wolt, Uber, foodpanda). Dòng xe đang chọn = thẻ viền 2 bo 12–20 3/3 (Bolt, Uber, Lyft), chọn sẵn dòng đề xuất. Điểm đón gợi ý dạng thẻ viền + "Phổ biến" (Bolt). Gói ghi danh: thẻ viền nhấn + pháp lý 12 (Coursera). Dấu chọn kèm viền: chưa thấy trên ảnh — thêm theo QĐ 19.

## ReasonSheet

Sheet hỏi lý do: chip hoặc radio lý do + ô chữ. Bắt buộc hoặc tuỳ chọn.

Trạng thái chuẩn: Thử

### Khi dùng
- **Bắt buộc** — lý do là một phần của quyết định, người sau phải đọc: từ chối, yêu cầu sửa (duyệt), huỷ duyệt / phiếu điều chỉnh sau ghi sổ (QĐ 4). Báo cáo vi phạm (chưa kiểm — đề xuất).
- **Tuỳ chọn** — lý do để cải thiện dịch vụ, việc chính đã xong: huỷ chuyến / huỷ đơn (hỏi SAU khi huỷ), "Không quan tâm", huỷ gói (chưa kiểm — đề xuất).
- Không: thay bước xác nhận việc phá huỷ (QĐ 4; sheet lý do đến sau). Đánh giá sao (chip lý do là bước 2 của sheet đánh giá). Form nhiều trường (khuôn 4).

### Giải phẫu và số đo
1. Sheet nấc vừa; ✕ / Huỷ trái (QĐ 8). Tiêu đề `sheet-title` là câu hỏi theo việc: "Lý do từ chối", "Cần sửa gì?", "Có chuyện gì?".
2. Phụ 13–15 `ink-2` một dòng khi cần nói ai đọc: "Người đề nghị sẽ thấy lý do này".
3. Lý do 4–7 mục; hay gặp nhất trước; "Khác" cuối.
   - Lý do ngắn 1–3 từ → Chip cao 36–40, xuống dòng.
   - Lý do dài → dòng radio 48–56, vạch ngăn, radio phải.
4. Ô chữ nhiều dòng (≥ 3 dòng): **bắt buộc** → luôn hiện, nhãn thật ("Ghi rõ để người đề nghị sửa đúng"); **tuỳ chọn** → chỉ mở khi chọn "Khác". Có giới hạn → bộ đếm ký tự.
5. Chân sheet: nút chính nêu việc ("Từ chối", "Gửi yêu cầu sửa", "Gửi"). Tuỳ chọn → thêm "Bỏ qua" dạng chữ.
6. Nút trong sheet không đỏ đặc (QĐ 32); nhãn đã nói rõ việc.

### Trạng thái
- Bắt buộc: nút khoá tới khi có lý do; chọn "Khác" thì phải có chữ (form ngắn được khoá nút, QĐ 17). Dưới nút một dòng 13 `muted` nói vì sao khoá.
- Tuỳ chọn: "Gửi" khoá tới khi chọn; "Bỏ qua" luôn bật. Đóng sheet = bỏ qua; việc chính đã xong vẫn giữ.
- Hỏi sau: sheet / màn mở ngay sau khi việc xong; tiêu đề xác nhận việc đã xong ("Đã huỷ chuyến") rồi mới hỏi.
- Chạm một lý do là gửi luôn: chỉ cho tuỳ chọn, không có ô chữ.
- Gửi xong: đóng sheet + kết quả ("Đã từ chối · Đã báo người đề nghị").
- Đã gõ chữ: chạm ngoài / vuốt xuống không xoá chữ (QĐ 6).
- Lỗi gửi: giữ chữ, Banner lỗi trong sheet.

### Trợ năng
- Nhóm lý do là radio group, nhãn = tiêu đề.
- Nút khoá đọc kèm lý do: "Từ chối, mờ, cần chọn lý do".
- Ô chữ có nhãn thật, không chỉ chữ gợi ý.
- Mở: tiêu điểm vào tiêu đề. Đóng: trả tiêu điểm về nút đã mở sheet.

### Nền tảng
- iOS: `UISheetPresentationController` (`.medium()`, `.large()`); `isModalInPresentation = true` khi đã gõ chữ.
- Android: `BottomSheetDialogFragment` + `ChipGroup` (`singleSelection`) hoặc `RadioGroup`; `TextInputLayout` nhiều dòng.
- Flutter: `showModalBottomSheet(isScrollControlled: true)` + `ChoiceChip` / `Radio`; `TextField(maxLines: null, minLines: 3)`.
- SwiftUI: `.sheet` + `.presentationDetents([.medium, .large])` + `.interactiveDismissDisabled(hasText)`; `TextField(axis: .vertical)`.
- Compose: `ModalBottomSheet` + `FilterChip` trong `FlowRow` hoặc `RadioButton` + `Modifier.selectableGroup()`; `OutlinedTextField(minLines = 3)`.
- React Native: `@gorhom/bottom-sheet` + chip `Pressable accessibilityRole="radio"`; `TextInput multiline`.

### Nên / không nên
- Nên: lý do bằng lời người dùng, không mã nội bộ.
- Nên: lý do lưu cùng đối tượng, hiện ở Timeline / StepTracker cho người sau.
- Không: hỏi lý do trước khi cho huỷ.
- Không: bắt buộc lý do khi khách tự huỷ đơn của mình.
- Không: sheet lý do chồng lên sheet khác — thay nội dung sheet đang mở (QĐ 8).

### Học từ app thật
Huỷ chuyến: sheet huỷ → modal "Có chuyện gì?" radio 56 + "Khác ›", "Xong" mờ tới khi chọn (Bolt). Huỷ đơn: màn "Đơn đã bị huỷ" + radio lý do không bắt buộc, chạm là gửi (Bolt Food). Hỏi lý do SAU khi huỷ 2/2. "Không quan tâm" → sheet 7 chip lý do + "Gửi" khoá tới khi chọn + "Bỏ qua" (Instagram). Báo cáo bài → sheet lý do (Instagram, X). Từ chối / Yêu cầu sửa trong bộ hành động duyệt chuẩn (Oracle, Microsoft); bắt buộc lý do hay không: chưa có nguồn đọc được — chưa kiểm.

## SlideToConfirm

Kéo núm hết rãnh để chốt lệnh tiền không đảo ngược, khi không có màn Xem lại.

Trạng thái chuẩn: Thử

### Khi dùng
- Gửi, rút, đổi trên ví tự lưu ký: lệnh không thu hồi được, người dùng làm thường xuyên.
- Chỉ một lớp an toàn: màn Xem lại (nút "Gửi · 12.500.000đ") **hoặc** trượt — không chồng hai lớp, không thêm hộp thoại (QĐ 4).
- Không: phá huỷ dữ liệu (xác nhận theo mức hệ quả, QĐ 4). Việc thường lệ đảo được (làm ngay + hoàn tác). Trong sheet có nút khác bên cạnh.
- Ngành thứ hai (xác nhận đã giao, kết thúc ca): chưa kiểm — đề xuất.

### Giải phẫu và số đo
- Rãnh viên thuốc cao 56–64, rộng full − 32, nền `fill`, ở đáy trên vùng an toàn.
- Núm tròn 48–56 bên trái, nền `accent-fill`, icon » `on-accent`.
- Chữ giữa 15/600 `ink-2`: "Trượt để gửi 12.500.000đ" (việc + số tiền).
- Kéo: chữ mờ dần theo núm. Qua 85% → rung *impact*. Nhấc tay khi đã qua 85% mới kích (QĐ 20); thả sớm → núm bật về `dur-base`.

### Trạng thái
- Khoá (số 0 / không hợp lệ): rãnh nhạt, núm `fill-strong`, chữ `muted`; câu lý do dưới rãnh.
- Đang xử lý: núm thành vòng quay ở cuối rãnh; chữ "Đang gửi…".
- Xong: thay màn kết quả (cửa một chiều, không ‹).
- Lỗi: núm bật về + Banner lỗi, không tự ẩn.

### Trợ năng
- Lối không kéo (WCAG 2.5.7, QĐ 20). Trình đọc màn hình bật: phần tử là nút "Gửi 12.500.000 đồng", chạm đúp để kích. Không trình đọc: nhấn giữ núm 1,5 s (vòng lấp quanh núm) cũng chốt (chưa kiểm — đề xuất).
- Núm và rãnh ≥ 3:1 với nền.
- Giảm chuyển động: không nảy khi bật về.

### Nền tảng
- iOS: tự dựng `UIPanGestureRecognizer` + `accessibilityActivate()`; rung `UIImpactFeedbackGenerator`.
- Android: tự dựng (`ViewDragHelper`) + `AccessibilityNodeInfo.AccessibilityAction.ACTION_CLICK`.
- Flutter: `GestureDetector(onHorizontalDragUpdate:, onHorizontalDragEnd:)` + `Semantics(button: true, onTap:)`.
- SwiftUI: `DragGesture` + `.accessibilityAddTraits(.isButton)` + `.accessibilityAction`.
- Compose: `Modifier.anchoredDraggable` + `Modifier.semantics { onClick(label = …) }`.
- React Native: RNGH `Gesture.Pan` + Reanimated + `accessibilityRole="button"` + `onAccessibilityTap`.

### Nên / không nên
- Nên: số tiền nằm trong chữ của rãnh.
- Nên: phí và thời gian đến hiện trên màn trước khi trượt.
- Không: trượt + sinh trắc + hộp thoại cho cùng một lệnh.
- Không: trượt là lối duy nhất.

### Học từ app thật
Trượt để xác nhận 2/6 luồng tiền ra (ví tự lưu ký, ví crypto); ngân hàng dùng màn Xem lại. Chữ quen: "Trượt để gửi / đổi / bắt đầu". Hộp thoại "Bạn chắc chứ?" trước gửi / mua: 0/8. Lối thay bằng nút cho trình đọc: nghiên cứu fintech yêu cầu, chưa thấy trên ảnh.
