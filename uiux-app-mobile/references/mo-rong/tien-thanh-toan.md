# Lõi mở rộng — Tiền & thanh toán (6 thẻ)

Nhóm giá, tổng tiền, số tăng giảm, hạn mức, ngưỡng, đánh giá: PriceBlock · SummaryDock · DeltaText · LimitBar · ThresholdProgress · RatingSummary. Mục lục, luật tầng và vòng đời: `../thanh-phan-mo-rong.md`; "QĐ n" = `nghien-cuu/_quyet-dinh-gop.md`.

## PriceBlock

Giá một món: giá bán, giá gốc gạch, % giảm, một dòng phụ (từ, đơn giá, trả góp).

Trạng thái chuẩn: Thử

### Khi dùng
- Thẻ và chi tiết sản phẩm, khoá học, món ăn, phòng, gói dịch vụ; dòng giỏ.
- Không: bảng cộng hoá đơn (tạm tính, phí, thuế, tổng) → PriceBreakdown / DocTotals của ngành. Số KPI → TotalCard. Nhập tiền → AmountEntry. Giá biến động (cổ phiếu, coin) → thành phần fintech + DeltaText.

### Giải phẫu và số đo
Một hàng; hẹp thì xuống hàng, giá bán luôn đứng đầu và không cắt.
1. Giá bán `ink` đậm: chi tiết 28–32/700 · thẻ 15–16/600 · dòng `row-money`. Chữ số đều. "đ" nhỏ hơn số (0.56em như `money-hero`), màu theo gói.
2. Giá gốc gạch: `muted`, nhỏ hơn giá bán 2–3 bậc, ngay sau giá bán.
3. Nhãn giảm "−24%": làm tròn số nguyên; cao 22, bo `radius-label`, chữ `label`. Màu theo gói, một kiểu cho cả app (QĐ 25): cặp `success-*` ("tiết kiệm") hoặc `danger-*` / `warning-*` ("khẩn") — không dùng cả hai.
4. Dòng phụ `row-sub`, tối đa một: "Từ 189.000đ" (biến thể khác giá) · "29.700đ/100 tờ" (đơn giá) · "Trả 4 lần 47.250đ" · "159.000đ sau mã" · "2 đêm · 18–20/9".
5. Miễn phí: chữ "Miễn phí" thay "0đ", kèm giá cũ gạch nếu có; màu như nhãn giảm.
Tiền đủ số, không viết tắt ("189.000đ", không "189k").

### Trạng thái
- Đổi biến thể: giá đổi tại chỗ, không nhảy bố cục; báo lịch sự giá mới.
- Hết hàng: giá vẫn hiện, StatusLabel "Hết hàng" cạnh; nút chính đổi thành "Báo khi có hàng" (chưa kiểm — đề xuất).
- Giá có điều kiện chưa đủ ("sau mã", "khi mua 2"): giá thường là giá chính; giá điều kiện ở dòng phụ.
- Đang tải: khung xương đúng bề rộng số.

### Trợ năng
- Gạch ngang không được đọc → nhãn đọc đủ: "Giá 189.000 đồng, giá gốc 250.000 đồng, giảm 24 phần trăm".
- Nhãn giảm có chữ số, không chỉ màu.

### Nền tảng
- iOS: `NumberFormatter` (`vi_VN`) / `.formatted(.currency(code: "VND"))`; gạch: `NSAttributedString.Key.strikethroughStyle`.
- Android: `NumberFormat.getCurrencyInstance(Locale("vi", "VN"))`; gạch: `Paint.STRIKE_THRU_TEXT_FLAG`.
- Flutter: `NumberFormat` (`intl`) + `TextDecoration.lineThrough` + `FontFeature.tabularFigures()`.
- SwiftUI: `Text(value, format: .currency(code: "VND"))` + `.strikethrough()` + `.monospacedDigit()`.
- Compose: `NumberFormat` + `TextDecoration.LineThrough` + `fontFeatureSettings = "tnum"`.
- React Native: `Intl.NumberFormat('vi-VN')` + `textDecorationLine: 'line-through'` + `fontVariant: ['tabular-nums']`.

### Nên / không nên
- Nên: dòng đơn giá cho hàng nhiều cỡ gói.
- Nên: giá lặp ở nút chốt khi mua ("Thêm vào đơn · 45.000đ").
- Không: giá gạch chưa từng bán thật.
- Không: cả xanh lẫn đỏ cho giảm giá trong một app.
- Không: dồn giá, giá gạch, % vào cột hẹp đến mức cắt chữ.

### Học từ app thật
Giá gạch + % giảm sau giá bán: Walmart, Etsy, SHEIN, TikTok. Màu giảm chia đôi: xanh 2/4 (Walmart, Etsy) vs đỏ / cam 2/4 (SHEIN, TikTok). Ký hiệu tiền nhỏ hơn số 2/3. Dòng trả góp dưới giá 4/4. "Từ …" + số đêm: Airbnb, Booking. Phí giao 0 kèm phí cũ gạch: app giao đồ. Giá khoá học + % giảm: Udemy, Domestika. Mẫu xấu: khay giá cắt chữ "$9.9 / 90% di" (Domestika). Baymard: 67% site thiếu đơn giá.

## SummaryDock

Biến thể BottomDock mang tổng tiền: dòng tổng + ⌃ mở chi tiết tiền + nút việc kế.

Trạng thái chuẩn: Thử

Phần chung (đệm, nền, vùng an toàn, đi theo bàn phím, ẩn thanh tab, đệm cuối danh sách) theo BottomDock ở `co-ban/dieu-huong.md`. Thẻ này chỉ ghi phần khác.

### Khi dùng
- Việc kế gắn với một tổng tiền đang đổi: form chứng từ (hoá đơn, phiếu chi, đơn hàng), giỏ hàng, thanh toán, trang cửa hàng có món trong đơn, chi tiết chỗ ở có giá (giá đổi theo ngày, số đêm).
- Không: màn không tiền (BottomDock). Tổng không đổi và đã to ở đầu màn (DocHeader có `money-hero`; chi tiết khoá có giá) → BottomDock, giá vào nhãn nút ("Mua · 499.000đ"). Nhập số tiền (AmountEntry: số là nội dung chính). Duyệt (ApprovalBar của erp: dòng hệ quả thay dòng tổng).

### Giải phẫu và số đo
1. **Dòng tổng** cao 44, ngay trên nút: nhãn trái 15–17 · số phải 17/700 chữ số đều, đủ số · ⌃ 20 cạnh số. Cả dòng là vùng chạm.
2. **Nhãn theo ngữ cảnh**, không chung chung: "Phải thu" (hoá đơn bán) · "Phải trả" (hoá đơn mua, phiếu chi) · "Tổng tiền hàng" (phiếu kho) · "Tổng" (thanh toán; thêm "gồm phí & thuế" 12 `muted` khi đúng). Chưa tính đủ phí → "Tạm tính", không "Tổng" — giỏ mặc định "Tạm tính" vì phí giao theo địa chỉ.
3. **⌃ mở sheet chi tiết tiền** nấc vừa, có ✕ (QĐ 8): bảng tổng của ngành (DocTotals của erp, PriceBreakdown của ecom). Số trong sheet trùng khít số trong khay.
4. **Nút:**
   - Đi tiếp (giỏ, cửa hàng, chi tiết): "Thanh toán (2 món)", "Chọn phòng".
   - Bước Xem lại (đặt, gửi, chi tiền): "<Việc> · <số tiền>" — "Đặt hàng · 1.250.000đ", "Gửi · 2.000.000đ". Không thêm hộp thoại (QĐ 4). Số đã nằm trong nút thì được bỏ dòng tổng.
   - Form chứng từ: "Lưu".
5. **Dạng gọn** (một hàng): giá trái (số 17/700 + phụ 12 "2 đêm · 18–20/9", chạm → chi tiết) · nút phải ~144×50.
6. **Dạng viên nổi** (thanh xem đơn): cao 56, lề 16, bo `radius-control`, nền `accent-fill`, chữ `on-accent`: số món trong tròn 28 (ngoại lệ giỏ, QĐ 3) · "Xem đơn" · tổng phải.
7. Trên nút tối đa 2 tầng: dòng tổng + một câu ngắn 12–13 ("Bạn chưa bị trừ tiền", chính sách huỷ). Không dải khuyến mãi, không dùng thử chen vào.

### Trạng thái
- Số đổi: đếm `dur-count`; Giảm chuyển động → đổi ngay.
- Đang tính lại (đổi mã, đổi phí): số cũ mờ + vòng nhỏ; nút khoá tới khi có số mới (chưa kiểm — đề xuất).
- Chưa có món / dòng: giỏ trống → không khay. Form → dòng tổng "0đ" vẫn hiện.
- Thiếu điều kiện: nút đổi nhãn thành việc thiếu ("Chọn giờ giao" → "Đặt đơn · 301.500đ", QĐ 17).
- Giá đổi lúc đặt: Banner `warning` đầu màn nêu khoản đổi; khay cập nhật trước khi cho đặt.

### Trợ năng
- Dòng tổng là một nút: "Phải trả 24.990.000 đồng, xem chi tiết". ⌃ không đọc riêng.
- Tổng đổi: báo lịch sự một lần khi ngừng đổi, không đọc từng bước đếm.
- Nút có tiền đọc đủ: "Đặt hàng, 1.250.000 đồng".
- Cỡ chữ trợ năng lớn: dạng gọn xếp chồng (giá trên, nút dưới); số không thu.

### Nền tảng
Khay như BottomDock. Thêm:
- iOS: sheet chi tiết `UISheetPresentationController` (`.medium()`); `UIAccessibility.post(notification: .announcement, …)` khi tổng đổi.
- Android: `BottomSheetDialogFragment`; dòng tổng `accessibilityLiveRegion="polite"`.
- Flutter: `showModalBottomSheet`; `Semantics(liveRegion: true)`; đếm số bằng `TweenAnimationBuilder`.
- SwiftUI: `.sheet` + `.presentationDetents([.medium])`; `.contentTransition(.numericText())`.
- Compose: `ModalBottomSheet`; `Modifier.semantics { liveRegion = LiveRegionMode.Polite }`; `AnimatedContent` cho số.
- React Native: `@gorhom/bottom-sheet`; `accessibilityLiveRegion="polite"` (Android) / `AccessibilityInfo.announceForAccessibility` (iOS).

### Nên / không nên
- Nên: số trong khay, sheet chi tiết và màn Xem lại là một số.
- Nên: phí, thuế lộ ra trước bước cuối.
- Không: hai số tiền trong khay (tạm tính + tổng); chi tiết để ở ⌃.
- Không: khay chồng ≥ 3 tầng.
- Không: đếm ngược hay "Sắp hết" trong nút.

### Học từ app thật
Khay giỏ có tổng 4/4 app bán lẻ: tổng trái khay (SHEIN), trong nút (Instacart), dòng trên nút (Walmart, Etsy). "Phải trả 24,99 ⌃" + Lưu full ngang ở form hoá đơn (Bookipi). Thanh "(3) Xem đơn · tổng" nổi cao 56 bo 12 lề 16 (Wolt). Chân giá dính "Từ … · 2 đêm" + "Chọn phòng", câu "Bạn chưa bị trừ tiền" trên nút 2/2 app lưu trú. Khay "giá trái + nút phải" 2/5 app khoá học bán lẻ (Udemy, Domestika) — chuẩn vẫn chọn BottomDock "Mua · <giá>" vì giá khoá đã to ở đầu màn. Nút "<Việc> · <tổng>": Baymard — trang Xem lại là bước xác nhận, không thêm hộp thoại. Mẫu xấu: khay giỏ chất 4 tầng khẩn (SHEIN); khay thanh toán 3 lớp ~190 (app giao đồ); khay giá dồn vào cột 70 cắt số (LMS).

## DeltaText

Số thay đổi có dấu, mũi tên và màu: tăng / giảm so với một kỳ.

Trạng thái chuẩn: Thử

### Khi dùng
- Dưới số dư, giá tài sản, KPI, tổng kỳ: "▲ 1.250.000đ · 2,83% · Hôm nay".
- Biến thể sổ giao dịch: "+" tiền vào, "−" tiền ra.
- Không: trạng thái việc (StatusLabel). Số không có kỳ so sánh. Giá khuyến mãi (PriceBlock).

### Giải phẫu và số đo
1. Thứ tự: ▲ / ▼ · dấu + / − (dấu trừ thật "−") · số tuyệt đối đủ số · % hai chữ số thập phân, dấu phẩy ("2,83%") · kỳ ("so với tháng 10", "24 giờ qua").
2. Mũi tên theo HƯỚNG, màu theo NGHĨA (QĐ 23, QĐ 29): tốt `success-ink`, xấu `danger-ink`. Doanh thu, số dư tăng → ▲ `success-ink`. Chi phí, lỗi, quá hạn, thời gian chờ tăng → ▲ `danger-ink`; giảm → ▼ `success-ink`. Chỉ số trung tính (số đơn, lượt xem không có mục tiêu) → mũi tên + màu chữ thường `ink-2`. 0 → `muted`, không mũi tên. Cỡ theo chỗ đặt: 13 dưới số lớn, `row-sub` trong dòng.
3. Đứng một mình trong dòng: viên nền `success-tint` / `danger-tint`, chữ cặp `-ink`.
4. Sổ giao dịch: tiền ra "−50.000đ" `ink`; tiền vào "+50.000đ" `success-ink`. Đỏ chỉ cho giảm giá trị, vượt mức, lỗi.
Viết tắt K / M chỉ cho số liệu thị trường (vốn hoá, khối lượng), không cho tiền của người dùng.

### Trạng thái
- Chưa có kỳ trước: "—" `muted` + "Chưa có kỳ trước", không "0%".
- Ẩn số dư: delta ẩn theo ("••••").
- Đang tải: khung xương đúng bề rộng.
- Mỗi chỉ số khai báo một lần chiều nào là tốt (tăng tốt / giảm tốt / trung tính); màu suy ra từ đó, không chọn tay ở từng màn (QĐ 29).

### Trợ năng
- Đọc bằng chữ, không đọc ký hiệu: "Tăng 1.250.000 đồng, 2,83 phần trăm, hôm nay". Chỉ số xấu đi nói rõ: "Chi phí tăng 12 phần trăm".
- Không dùng màu một mình: luôn có dấu và mũi tên. Mũi tên ≥ 3:1 (QĐ 19).

### Nền tảng
- iOS: `NumberFormatter` (`positivePrefix = "+"`) / `.formatted(.percent.sign(strategy: .always()))`.
- Android: `DecimalFormat("+#,##0;−#,##0")` theo `Locale("vi", "VN")`.
- Flutter: `NumberFormat` (`intl`) + dấu tự thêm + `FontFeature.tabularFigures()`.
- SwiftUI: `Text(value, format: .number.sign(strategy: .always()))` + `.monospacedDigit()`.
- Compose: `DecimalFormat` + `fontFeatureSettings = "tnum"`.
- React Native: `Intl.NumberFormat('vi-VN', { signDisplay: 'exceptZero' })`.

### Nên / không nên
- Nên: luôn kèm kỳ so sánh.
- Nên: một quy ước dấu cho cả màn.
- Không: đỏ cho tiền ra thường lệ.
- Không: đệm số 0 vô nghĩa ("250,00000000").

### Học từ app thật
Xanh tăng / đỏ giảm, luôn có dấu + mũi tên: 16/16 app fintech, không app nào đảo. Tiền ra "−" màu chữ thường, tiền vào "+" xanh: Spendee, Buddy. Viên nền nhạt khi đứng một mình: mẫu fintech. Mẫu xấu: dòng "5 đ" không dấu cạnh tổng "−5 đ" (Buddy); số bán tô đỏ khiến có lãi trông như lỗ (pump.fun). Lõi đã dùng `success-ink` cho "+6 so với tháng 10" ở khối tổng ERP.

## LimitBar

Thanh hạn mức / ngân sách: đã dùng so với trần, dấu "hôm nay", ba mức màu theo nghĩa.

Trạng thái chuẩn: Thử

### Khi dùng
- Có một trần cho kỳ hoặc cho khoản: ngân sách danh mục (fintech), ngân sách / hạn mức khi duyệt chi (erp), hạn mức giao dịch ngày, hạn mức tín dụng.
- Không: tiến độ tới đích, càng đầy càng tốt (Progress). "Còn x để <lợi ích>" (ThresholdProgress). Số không có trần (TotalCard, DeltaText).

### Giải phẫu và số đo
1. Hai dạng: **dòng** cao 48–56 trong danh sách · **khối** trong thân màn (màn duyệt: dưới DocHeader; đầu chi tiết ngân sách) — không đặt trên khay đáy.
2. Hàng chữ: tên 15 trái · "đã dùng / trần" 15 phải, chữ số đều ("8.200.000đ / 10.000.000đ"). Có SegmentedControl Kế hoạch · Đã chi · Còn lại → số phải đổi theo phân đoạn.
3. Thanh: 4 (dòng) / 6–8 (khối), bo tròn hẳn, rãnh `fill-strong`. Phần đã dùng tô theo mức (bảng dưới). Vượt → thanh đầy, không dài quá rãnh.
4. **Dấu "hôm nay"**: vạch dọc 2, cao hơn thanh 6, `ink-2`, đặt ở % kỳ đã trôi (ngày 15/30 → 50%). Chỉ khi trần theo kỳ thời gian; hạn mức tín dụng → không dấu.
5. Chữ trạng thái 13 dưới thanh hoặc cuối hàng chữ: "Đúng nhịp" · "Sắp vượt · còn 1.800.000đ" · "Vượt 120.000đ". Thêm nhịp khi có ích: "100.000đ/ngày".

| Mức | Khi | Thanh | Chữ |
|---|---|---|---|
| Đúng nhịp | đã dùng ≤ dấu hôm nay | `success-ink` | "Đúng nhịp" `ink-2` |
| Sắp vượt | qua dấu hôm nay, ≤ 100% | `warning-mark` | "Sắp vượt" `warning-ink` |
| Vượt | > 100% | `danger-ink` | "Vượt <số>" `danger-ink` |

Không có dấu hôm nay → "Sắp vượt" từ 80% (chưa kiểm — đề xuất).

6. **Màu theo NGHĨA (QĐ 29):** bảng trên cho trần không nên vượt (chi tiêu, hạn mức). Mục tiêu sức khoẻ (calo, macro) → màu trung tính `ink-2`, "Vượt 120 kcal" màu chữ thường, không đỏ (chưa kiểm — đề xuất). Phần đã dùng không tô `accent` (khác Progress: đầy không phải tốt).
7. **Khi duyệt (erp):** khối trong thân màn, dưới DocHeader: "Còn 12.500.000đ / 50.000.000đ" + thanh. Khay giữ tối đa 2 tầng: một dòng hệ quả ("Cấp cuối · chi 12.500.000đ từ Quỹ tiền mặt") + ApprovalBar. Khoản đang duyệt là đoạn nhạt nối sau phần đã dùng (chưa kiểm — đề xuất). Khoản làm vượt → "vượt 3.000.000đ"; lúc này mới hỏi lại (QĐ 4: nghiêm trọng × tần suất).

### Trạng thái
- Chưa đặt trần: dòng chỉ có "đã dùng" + chữ "Đặt ngân sách" `accent`; chạm cả dòng.
- 0 đã dùng: rãnh trống, "0đ / 10.000.000đ".
- Kỳ mới: thanh lấp từ 0 `dur-fill`. Kỳ đã đóng: giữ mức cuối, chỉ đọc ("Tháng 10 · Vượt 120.000đ").
- Đổi trần: số + thanh cập nhật ngay, đếm `dur-count`.

### Trợ năng
- Đọc thành một câu: "Ăn uống, đã chi 8.200.000 trên 10.000.000 đồng, sắp vượt, kỳ đã qua 50 phần trăm".
- Mức không chỉ bằng màu: luôn có chữ trạng thái.
- Thanh và dấu hôm nay ≥ 3:1 với rãnh và nền (QĐ 19) — vì thế "Sắp vượt" dùng `warning-mark`, không `warning-ink` nhạt.

### Nền tảng
- iOS: `UIProgressView` không vẽ được dấu → view tự dựng (rãnh + phần dùng + vạch).
- Android: `LinearProgressIndicator` (`indicatorColor` theo mức) + vạch là `View` chồng lên.
- Flutter: `Stack(LinearProgressIndicator + Positioned vạch)` hoặc `CustomPaint`; `Semantics(label:, value:)`.
- SwiftUI: `ProgressView(value:total:)` + `.overlay` vạch; dạng đơn giản `Gauge` + `.gaugeStyle(.accessoryLinear)`.
- Compose: `LinearProgressIndicator(progress = { … }, color = …)` + `Canvas` vạch; `Modifier.semantics { progressBarRangeInfo = …; stateDescription = … }`.
- React Native: `View` rãnh + phần dùng + vạch; `accessibilityRole="progressbar"` + `accessibilityValue={{ min, max, now, text }}`.

### Nên / không nên
- Nên: cả dòng chạm được để xem / sửa.
- Nên: một quy ước mức cho cả app.
- Không: đỏ trước khi thật vượt.
- Không: thanh dài quá rãnh khi vượt.
- Không: nút "Đặt" lặp trong từng dòng.

### Học từ app thật
Dấu "hôm nay" trên thanh + "0đ / trên 100đ" (Spendee). Ba mức có chú giải Đúng nhịp xanh · Sắp vượt cam · Vượt đỏ (Wallet by BudgetBakers). Ba mức rõ 1/4 app ngân sách, dấu hôm nay 1/4 — lựa chọn, đáng lấy vì thanh đơn không báo trước. Thanh 2–4 sát đáy dòng ở chế độ Đã chi / Còn lại (EveryDollar, Buddy). Mẫu xấu: nút "Đặt" lặp 9 dòng (Spendee). ERP: 22 app chưa có so sánh ngân sách khi duyệt — dạng khối là đề xuất. Sức khoẻ: thanh macro "0/211g" dưới vòng calo (Calo); trạng thái vượt chưa quan sát được.

## ThresholdProgress

Thanh "Còn x để <lợi ích>": khoảng còn thiếu tới một ngưỡng có lợi.

Trạng thái chuẩn: Thử

### Khi dùng
- Có ngưỡng thật mà qua thì người dùng được lợi rõ: miễn phí giao, không mất phí đơn nhỏ, đơn tối thiểu của quán, mốc giảm giá ("Mua 2.500.000đ giảm 200.000đ"), mốc thưởng / hạng thành viên.
- Đặt trong giỏ (trên PriceBreakdown hoặc đầu giỏ), gần khay.
- Không: tiến độ học / việc (Progress). Trần không nên vượt (LimitBar). Giỏ trống. Ngưỡng không có thật.

### Giải phẫu và số đo
1. Khối cao ~56 (chưa kiểm — đề xuất): câu 15 "Còn **45.000đ** để miễn phí giao" (số 600, đủ số) → thanh 4 bo tròn, rãnh `fill-strong`, phần đạt `accent` (hoặc `success-ink` theo gói).
2. Nhãn mút phải 12 `muted` khi điều kiện không hiển nhiên: "Miễn phí giao từ 300.000đ".
3. Nhiều mốc (hạng thưởng): chấm mốc trên thanh + nhãn dưới; câu chỉ nói mốc kế (chưa kiểm — đề xuất).
4. Đạt: câu đổi "✓ Đơn được miễn phí giao" `success-ink`, thanh đầy; khối thu còn một dòng.
5. Tuỳ chọn: một lối "Thêm món ›" mở gợi ý vừa khoảng thiếu. Không băng sản phẩm tự chạy.
6. Khoản sẽ mất khi chưa đạt hiện trong PriceBreakdown cùng tên ("Phí đơn nhỏ 15.000đ"), khớp số với câu.

### Trạng thái
- Giỏ đổi: số + thanh cập nhật ngay; Giảm chuyển động → không lấp động.
- Đạt ngưỡng: báo một lần (câu đổi + rung nhẹ *success* tuỳ gói).
- Tụt dưới ngưỡng (bỏ món): câu trở lại "Còn …"; không cảnh báo đỏ.
- Ngưỡng có điều kiện riêng (chỉ món của quán, tính trước giảm giá): ghi điều kiện ở nhãn mút hoặc ⓘ.
- Không áp được (đổi sang Tự lấy, ngoài vùng): ẩn khối.

### Trợ năng
- Đọc một câu: "Còn 45.000 đồng để miễn phí giao, đã đạt 85 phần trăm". Đạt ngưỡng → báo lịch sự.
- Câu tự đủ nghĩa; thanh chỉ minh hoạ. Thanh ≥ 3:1 với rãnh (QĐ 19).

### Nền tảng
- iOS: `UIProgressView` + `UILabel`; `UIAccessibility.post(notification: .announcement, …)` khi đạt.
- Android: `LinearProgressIndicator` + `TextView`; câu `accessibilityLiveRegion="polite"`.
- Flutter: `LinearProgressIndicator(value:)` + `Semantics(liveRegion: true)`.
- SwiftUI: `ProgressView(value:total:)` + `.accessibilityElement(children: .combine)`.
- Compose: `LinearProgressIndicator(progress = { … })` + `Modifier.semantics { liveRegion = LiveRegionMode.Polite }`.
- React Native: thanh `View` + `accessibilityLiveRegion="polite"` / `AccessibilityInfo.announceForAccessibility`.

### Nên / không nên
- Nên: số còn thiếu đủ số, cùng cách tính với PriceBreakdown.
- Nên: chỉ mốc gần nhất.
- Không: đếm ngược hay "Sắp hết ưu đãi" kèm thanh.
- Không: màu đỏ / cảnh báo khi chưa đạt (chưa đạt không phải lỗi).
- Không: nhãn ngưỡng đè lên nút chính.

### Học từ app thật
"Còn 22,55 nữa để không mất phí đơn nhỏ" + thanh màu dưới trong giỏ (foodpanda) — 1 app. Bán lẻ chỉ ghi chữ: "Miễn phí giao (đơn ≥ $15)", "Chi $125 giảm $20"; chưa thấy thanh ở 4 app bán lẻ. Mốc thưởng: nhiệm vụ "Xong 2 bài" + Progress 1/2 + thưởng (Duolingo) — gần nghĩa, khác hình. Laws of UX (goal-gradient): gần đích thì cố hơn. Mẫu xấu: nhãn "Miễn phí giao" đè góc nút trong khay giỏ 4 tầng (SHEIN).

## RatingSummary

Tổng đánh giá: điểm trung bình, số lượt, phân bố, chủ đề, vài nhận xét mẫu.

Trạng thái chuẩn: Thử

### Khi dùng
- Chi tiết sản phẩm, khoá học, cửa hàng, chỗ ở, người bán, tài xế. Dạng gọn trong thẻ / dòng: "★ 4,7 (5.000+)".
- Không: điểm nội bộ (KPI, đánh giá nhân viên) → TotalCard / Progress. Nhập đánh giá sau dịch vụ → khuôn riêng (chưa kiểm).

### Giải phẫu và số đo
1. **Đầu khối:** số 34–40/700 chữ số đều + 5 sao 16 + "123.193 đánh giá" `row-sub`. Biến thể ô điểm (lưu trú): ô vuông 28 số "8,9" + chữ hạng "Tuyệt vời" + số lượt.
2. **Phân bố, chọn một:** 5 thanh 5★ → 1★ (rãnh `fill-strong` cao 6, phần đạt `ink`, % phải `row-sub`) · 3 thanh tiêu chí (Chất lượng 4,8 · Giao hàng 4,9 · Hỗ trợ 5,0) · hai ô "78 đánh giá · 99% hài lòng" · phân bố vừa cỡ "Nhỏ 2% · Đúng cỡ 91% · Rộng 7%" (thời trang).
3. **Chip chủ đề có số:** "Dễ dùng (21)", chạm để lọc nhận xét. Dùng Chip lọc của lõi.
4. **Băng ảnh người mua:** ô 96 × 96 cuộn ngang; chạm mở MediaGallery toàn màn.
5. **Thẻ nhận xét:** tên + sao + "2 ngày trước" · nội dung tối đa 4 dòng + "Xem thêm" · ⋯ (Báo cáo). "Người mua đã xác minh" khi có.
6. Cuối khối: "Xem 78 đánh giá ›".
Số: dấu thập phân phẩy ("4,7"). Dạng gọn làm tròn có "+" ("5.000+"); đầu khối ghi đủ số.

### Trạng thái
- Chưa có đánh giá: "Chưa có đánh giá", không hiện 0★ (chưa kiểm — đề xuất).
- Dưới 5 đánh giá: hiện số lượt, không hiện phân bố (chưa kiểm — đề xuất).
- Đang tải: khung xương đúng khối.

### Trợ năng
- Đầu khối đọc một lần: "4,7 trên 5 sao, 123.193 đánh giá". Từng sao không đọc riêng.
- Thanh phân bố đọc "5 sao, 72 phần trăm".
- Sao đầy / nửa / rỗng khác nhau bằng hình, luôn kèm số. Mọi sao ≥ 3:1 với nền (QĐ 19). Sao chưa chấm vẽ viền `field-edge` (≥ 3:1) hoặc bỏ hẳn; không tô `fill-strong` (chỉ ~1,35:1 trên `card`) (QĐ 30).

### Nền tảng
- iOS: tự dựng `UIStackView` + SF Symbols `star.fill` / `star.leadinghalf.filled` / `star`.
- Android: `RatingBar` chỉ đọc (`isIndicator`) hoặc tự dựng.
- Flutter: tự dựng `Row` + `Icon(Icons.star_rounded)` trong `Semantics(label:)`.
- SwiftUI: `HStack` + `Image(systemName: "star.fill")` + `.accessibilityElement(children: .ignore)` + `.accessibilityLabel`.
- Compose: tự dựng `Row` + `Icon` + `Modifier.semantics(mergeDescendants = true)`.
- React Native: tự dựng `View` + `accessible` + `accessibilityLabel`.

### Nên / không nên
- Nên: sao màu chữ `ink`, hoặc một màu đánh giá duy nhất của gói dùng mọi nơi (QĐ 24).
- Nên: chạm sao ở đầu chi tiết → cuộn tới khối đánh giá.
- Không: sao vàng nhạt < 3:1 trên nền trắng.
- Không: sao chưa chấm tô `fill-strong`.
- Không: sao thành màu nhấn thứ hai cạnh nút chính.

### Học từ app thật
Số lớn + sao + số lượt: Udemy, Etsy, Airbnb, Booking. Phân bố 5 thanh có %: Udemy. Ba thanh tiêu chí: Etsy. Phân bố vừa cỡ: SHEIN. Chip chủ đề có số: Etsy và app lưu trú ("Bãi biển 2 · Sạch sẽ 4"). Ô điểm + chữ hạng: Booking. Sao màu chữ: Coursera; % hài lòng thay sao: Domestika. Sao màu riêng ngoài màu nhấn (một app LMS) phá luật một màu nhấn — nghiên cứu khuyên sao màu chữ.
