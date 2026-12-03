# Lõi mở rộng — Tiến độ (4 thẻ)

Nhóm mốc trạng thái, đếm ngược, chuỗi ngày, danh sách thiết lập: StepTracker · CountdownTimer · StreakCalendar · SetupChecklist. Mục lục, luật tầng và vòng đời: `../thanh-phan-mo-rong.md`; "QĐ n" = `nghien-cuu/_quyet-dinh-gop.md`.

## StepTracker

Mốc trạng thái của một việc đang chạy: đơn hàng, chuyến, đặt chỗ, đề nghị duyệt nhiều cấp.

Trạng thái chuẩn: Thử

### Khi dùng
- Việc có các bước biết trước; người dùng chờ và cần biết "đang ở đâu, tiếp theo là gì".
- Không: tiến độ một con số (28/35) → Progress. Ai làm gì lúc nào → Timeline. Bước của form nhiều bước → chữ "Bước 2/4" của khuôn form. Lộ trình bài học → LessonPath (lms).

### Giải phẫu và số đo
**Ngang (≤ 5 mốc và mỗi mốc chỉ có tên: đơn / chuyến):**
1. Đặt dưới đầu trạng thái (nhãn 15 + ETA / trạng thái lớn — thành phần của ngành).
2. Mốc tròn 36 (icon 18) nối vạch 2; hoặc dạng gọn: thanh 4 chia đoạn.
3. Nhãn dưới mốc `micro`, tối đa 2 dòng, không cắt. Mốc hiện tại: nhãn đậm `ink` + giờ dự kiến.

**Dọc (> 5 mốc, hoặc mốc có người / giờ / ý kiến; duyệt nhiều cấp luôn dọc):**
1. Mỗi cấp một dòng: mốc 24 trái + vạch nối 2 · tên cấp ("Trưởng phòng") `row-title` · người (avatar 32 + tên) · StatusLabel phải · giờ `row-sub`.
2. Ý kiến người duyệt trích 2 dòng + "Xem thêm"; đính kèm ghi số ("2 tệp").
3. Cấp đang chờ: "Đang chờ · 2 ngày"; quá hạn mức → `warning-ink`.

Mốc khác nhau bằng hình, không chỉ màu:

| Mốc | Hình | Màu |
|---|---|---|
| Đã qua | tròn đặc + ✓ | `ink` |
| Hiện tại | tròn đặc + vòng ngoài | `ink` |
| Chưa tới | tròn rỗng có viền | `field-edge` |
| Xong toàn bộ | ✓ | `success-ink` |
| Từ chối / lỗi | ✕ | `danger-ink` |
| Trễ | ! | `warning-ink` |

Vạch nối: đoạn đã qua `ink`, chưa qua `sep`.

### Trạng thái
Đang chờ (mốc hiện tại nhịp nhẹ; tắt khi Giảm chuyển động) · đã qua · trễ ("Trễ 15 phút") · từ chối (✕ + lý do ngay dưới) · trả lại sửa (về mốc người đề nghị — chưa kiểm) · huỷ (cả chuỗi `muted` + nhãn "Đã huỷ") · bỏ qua cấp (chữ "Bỏ qua" — chưa kiểm).

### Trợ năng
- Dải ngang đọc một lần: "Bước 2 trên 4, Đang chuẩn bị. Tiếp theo: Đang giao".
- Dạng dọc: mỗi dòng một phần tử: cấp → người → trạng thái → giờ.
- Đổi mốc: báo lịch sự, không cướp focus.
- Mốc và vạch đã qua ≥ 3:1 với nền (QĐ 19).

### Nền tảng
- iOS: tự dựng (`UIStackView` + `CAShapeLayer`); ngoài app: Live Activity (ActivityKit) + Dynamic Island (chưa kiểm).
- Android: tự dựng; ngoài app: thông báo tiến độ `Notification.ProgressStyle` (Android 16) (chưa kiểm).
- Flutter: tự dựng `Row` / `CustomPaint`. Không dùng `Stepper` của Material (đó là form nhiều bước).
- SwiftUI: tự dựng `HStack` + `Circle` + `Capsule`.
- Compose: tự dựng `Row` + `Canvas`.
- React Native: tự dựng `View`.

### Nên / không nên
- Nên: mốc hiện tại có chữ trạng thái + giờ dự kiến.
- Nên: duyệt nhiều cấp hiện ý kiến cấp trước, đặt trước nút quyết.
- Không: quá 5 mốc ngang.
- Không: mốc chỉ khác nhau bằng màu.
- Không: `accent` cho mốc (mốc không bấm được).

### Học từ app thật
Thanh / mốc tiến độ ở màn theo dõi 2/3 (Bolt thanh mảnh 4; Yango 4 mốc tròn 36, mốc hiện tại tô đặc; Bolt Food chỉ chữ). Lối tắt 5 trạng thái đơn ở tài khoản người mua 1/2 app (Etsy dùng ô 2×2). Dải trạng thái "CHỜ DUYỆT ▾": Joist. Duyệt nhiều cấp: chưa thấy màn nào trong thư viện; bộ việc Duyệt · Từ chối · Yêu cầu sửa · Chuyển người duyệt + ý kiến cấp trước lấy từ tài liệu Oracle / Microsoft — phần dạng dọc là đề xuất.

## CountdownTimer

Đếm ngược tới một mốc thật: hết ưu đãi, hết giữ chỗ, hết cửa sổ sửa đơn, hạn nộp. Biến thể đếm lên cho việc đang chạy.

Trạng thái chuẩn: Thử

### Khi dùng
| Biến thể | Dùng | Chỗ đặt |
|---|---|---|
| Khối | Ưu đãi có giờ kết thúc thật | dải full ngang trong trang |
| Viên | Giữ chỗ, mã giảm sắp hết, mốc chốt đơn ("Đặt trong 43 phút để nhận thứ Sáu") | ngay trên nút chốt / cạnh mã |
| Nút đếm | Cửa sổ ân hạn sau khi đặt: "Sửa (5)" | khay đáy, cạnh nút chính |
| Đếm lên | Ca làm, việc tính giờ đang chạy | đầu màn; huy hiệu số được phép (QĐ 3) |
- Không: mốc không có thật, hoặc tự đặt lại khi tải lại (mẫu tối). Hạn còn > 2 ngày → ngày giờ tuyệt đối ("Hạn 23/11, 17:00"), không đếm giây (chưa kiểm — đề xuất).

### Giải phẫu và số đo
1. Khối: "18 : 05 : 28 : 13" chữ số đều 22/700 + nhãn ngày · giờ · phút · giây 11 dưới; nền `card` hoặc dải tint theo gói (QĐ 25).
2. Viên: cao 28–32, bo `radius-pill`, nền `fill`, chữ `label` chữ số đều: "Đang giữ chỗ 4:59". Dưới 1 giờ: m:ss; từ 1 giờ: h:mm:ss.
3. Nút đếm: nút phụ viền "Sửa (5)" cạnh nút chính "Ổn rồi"; về 0 → tự gửi, nút biến mất.
4. Đếm lên: "Đang trong ca · 3:42:10" `stat` chữ số đều.
Tính từ mốc giờ của máy chủ, không trừ dần trên máy (không trôi, không đặt lại khi tải lại).

### Trạng thái
- Còn < 1 phút: chữ `warning-ink` (chưa kiểm — đề xuất).
- Về 0 — ưu đãi: "Đã kết thúc", giá về giá thường. Giữ chỗ: nhả chỗ + Banner "Hết giờ giữ chỗ · Chọn lại" (chưa kiểm — đề xuất). Nút đếm: tự gửi.
- App ở nền rồi mở lại: tính lại từ mốc; đã quá hạn thì hiện trạng thái hết ngay.

### Trợ năng
- Không đọc từng giây. Đọc khi focus ("Còn 4 phút 59 giây giữ chỗ"); báo lịch sự ở mốc 1 phút và 10 giây.
- Giới hạn giờ áp lên người dùng (giữ chỗ, bài làm có giờ): báo trước khi hết + gia hạn một chạm ("Giữ thêm 5 phút") nếu nghiệp vụ cho. Ngoại lệ: sự kiện thời gian thực như giờ ưu đãi kết thúc (WCAG 2.2.1).
- Giảm chuyển động: số đổi tức thì, không hiệu ứng lật.

### Nền tảng
- iOS: `Timer` + `DateComponentsFormatter`; ngoài app: Live Activity (chưa kiểm).
- Android: `Chronometer` (`isCountDown = true`; mặc định đếm lên).
- Flutter: `Timer.periodic` (hoặc `Ticker`), tính từ `DateTime` mốc.
- SwiftUI: `Text(timerInterval: now...deadline)` / `Text(deadline, style: .timer)`.
- Compose: `LaunchedEffect` + `delay(1000)`, tính từ mốc.
- React Native: `setInterval` tính từ mốc + `fontVariant: ['tabular-nums']`.

### Nên / không nên
- Nên: chữ số đều để số không nhảy.
- Nên: đi cùng câu nói hệ quả ("để nhận thứ Sáu", "giữ chỗ").
- Không: đếm ngược giả, đỏ nhấp nháy.
- Không: hai đồng hồ đếm trên một màn.

### Học từ app thật
Khối full ngang ngày : giờ : phút : giây: Walmart. Viên nhỏ cạnh mã giảm: SHEIN. "Đang giữ bàn 4:59" trên nút đặt: Uber (đặt bàn). "Sửa (5)" thay hộp thoại xác nhận: foodpanda. Huy hiệu số khi đồng hồ chấm công chạy: Hours Tracker. Hạn ưu đãi khoá học "5 DAYS / 6H": app LMS. Baymard: 83% site không ghi mốc chốt dạng đếm ngược; cấm đếm ngược tự đặt lại. Giữ chỗ hết giờ: chưa thấy hành vi.

## StreakCalendar

Chuỗi ngày đã làm: số chuỗi lớn + dải tuần / lịch tháng / lưới năm đánh dấu ngày đã làm.

Trạng thái chuẩn: Thử

### Khi dùng
- Việc lặp hằng ngày mà thói quen là mục tiêu: luyện học ngắn, thói quen, ghi ăn uống, tập luyện, uống nước.
- Ba dạng: **dải tuần 7 ô** (đầu màn Hôm nay, màn ăn mừng) · **lịch tháng** (màn chi tiết chuỗi) · **lưới năm** (thẻ thói quen, chỉ xem).
- Không: việc công việc / ERP (chấm công, KPI) — chuỗi tạo áp lực sai chỗ (chưa kiểm — đề xuất). App khoá học dài không có nhịp ngày (0/5 app khoá dài có chuỗi). Chọn ngày → DateTimePicker.

### Giải phẫu và số đo
1. **Đầu:** số chuỗi 64–80/700 chữ số đều + "ngày liên tiếp" + icon chuỗi (màu theo gói, ≥ 3:1). Dưới: 2 ô số phụ `stat` ("Ngày đã làm 23 · Đóng băng còn 1") hoặc "Kỷ lục: 12".
2. **Câu mốc kế:** "Còn 1 ngày tới mốc 7 ngày" `row-sub`. Mốc: 7 · 30 · 50 · 100 · 365.
3. **Lịch tháng:** hàng thứ 13 `muted`; lưới 7 cột, ô ~46; tên tháng 17/700 + ‹ › (vùng chạm 44).
4. **Dải tuần:** 7 ô tròn 36 + chữ thứ 12 phía trên.
5. **Lưới năm:** ô 6, khe 2, mỗi cột một tuần; chỉ xem — chạm cả lưới mở chi tiết, không chạm từng ô.

Ngày khác nhau bằng hình, không chỉ màu:

| Ngày | Hình |
|---|---|
| Đã làm | ô đặc `ink`, số `canvas` (hoặc màu riêng của thói quen theo gói, ≥ 3:1) |
| Hôm nay, chưa làm | vòng viền 2 `ink` |
| Hôm nay, đã làm | ô đặc + vòng ngoài |
| Đóng băng | icon ❄ viền `field-edge` |
| Lỡ | trống, số `muted` — không đỏ, không ✕ |
| Tương lai | số `muted`, không chạm được |

Luật chuỗi:
- Giữ chuỗi chỉ cần **1 việc** (1 bài, 1 lần ghi), tách khỏi mục tiêu ngày. Mục tiêu ngày hiện riêng (vòng "1/5 phút").
- Đóng băng chuỗi tự dùng khi lỡ một ngày; giữ tối đa 2.
- "Ngày" tính theo múi giờ của người dùng.
- Mục tiêu ngày nhỏ; không thưởng làm dồn nhiều bài một lúc.

### Trạng thái
- Chưa có chuỗi: "Bắt đầu chuỗi hôm nay" + việc nhỏ nhất; không hiện "0 ngày" to.
- Hôm nay chưa làm, chuỗi còn: "Làm 1 bài để giữ chuỗi 12 ngày" — không đếm ngược giờ đe doạ.
- Vừa giữ chuỗi: số đếm lên `dur-count`. Tới mốc → màn ăn mừng một lần (dải tuần + số + "Tiếp tục"); Giảm chuyển động → không pháo hoa.
- Đã dùng đóng băng: "Đã dùng 1 đóng băng hôm qua · Còn 1".
- Đứt chuỗi: ghi nhận công sức ("Bạn đã học 12 ngày liền — bắt đầu lại hôm nay nhé"); không trách, không đếm ngày đã mất, không "Lỡ một ngày — về 0".
- Quên ghi hôm qua: cho đánh dấu bù 1–2 ngày (chưa kiểm — đề xuất).

### Trợ năng
- Đầu đọc một lần: "Chuỗi 12 ngày, kỷ lục 20 ngày, còn 1 ngày tới mốc 30".
- Ô lịch đọc ngày + trạng thái: "Thứ Ba 4 tháng 11, đã học". Lưới năm là một phần tử có tóm tắt ("Năm 2026: 180 ngày đã làm").
- Mọi dấu ngày ≥ 3:1 với nền (QĐ 19); trạng thái phân biệt bằng hình.
- Nhắc giữ chuỗi qua thông báo: không dùng mức Time Sensitive cho nhắc thường (HIG).

### Nền tảng
- iOS: lịch tháng `UICalendarView` + `UICalendarViewDecoration`; dải tuần, lưới năm tự dựng.
- Android: tự dựng (`RecyclerView` lưới 7 cột).
- Flutter: tự dựng `GridView` 7 cột; lưới năm `CustomPaint` (hoặc `table_calendar`).
- SwiftUI: `LazyVGrid` 7 cột; lưới năm `Canvas`.
- Compose: `LazyVerticalGrid(GridCells.Fixed(7))`; lưới năm `Canvas`.
- React Native: `react-native-calendars` (`markedDates`) / lưới `View` tự dựng.

### Nên / không nên
- Nên: câu mốc kế tiếp ("còn 1 ngày tới mốc").
- Nên: đóng băng chuỗi; ngày theo múi giờ người dùng.
- Không: ngày lỡ màu đỏ hoặc ✕.
- Không: chuỗi đòi xong cả mục tiêu ngày mới được giữ.
- Không: số chuỗi làm huy hiệu điều hướng (huy hiệu = chấm, QĐ 3).

### Học từ app thật
Lịch tháng 7 cột, hôm nay có vòng, ngày đã học tô + 2 ô "Ngày đã học · Đóng băng đã dùng": Duolingo, Elevate. Dải chỉ số có 🔥 chuỗi ở đầu Home 6/6 app luyện ngắn, 0/5 app khoá dài. Chuỗi màn sau bài "Day 1 · 2 · 3": SmartyMe. Thói quen: lưới ô cả năm (HabitKit), chấm tuần (Productive) — 2/3 app. Dải tuần 7 ô đầu màn Hôm nay: Flo, InnerGrow, Productive. 🔥 số chuỗi trên thanh trên: app ghi calo. Màn ăn mừng chuỗi toàn màn sau lần đầu 4/4 (Fabulous, JustFit, Productive, Lose Weight for Men). Mẫu xấu: "Lỡ một ngày — chuỗi về 0" (JustFit). Duolingo công bố: giữ chuỗi bằng 1 bài +3,3% giữ chân ngày 14; đóng băng giữ tối đa 2; ăn mừng mốc +1,7% người mới còn dùng sau 7 ngày.

## SetupChecklist

Thẻ "Còn vài bước": việc thiết lập còn thiếu, tự ẩn khi xong.

Trạng thái chuẩn: Thử

### Khi dùng
- Tài khoản / công ty mới thiếu cấu hình để dùng đủ: thông tin công ty, thuế, phương thức thanh toán, mời thành viên; xác minh danh tính, sao lưu ví.
- Đặt đầu màn Tổng quan / Trang chủ, dưới đầu trang, trên dữ liệu.
- Không: hướng dẫn tính năng (OnboardingStep). Chỉ một việc → Banner có nút ("Xác minh danh tính"). Lỗi cần xử lý ngay (Banner). Việc thường ngày (danh sách việc). Quảng bá ("Giới thiệu bạn").

### Giải phẫu và số đo
1. Thẻ `card`, bo `radius-group`, đệm 16.
2. Đầu: tiêu đề 15/600 nói lợi ích khi xong ("Còn 2 bước để gửi hoá đơn") · ✕ 44 phải.
3. Dưới tiêu đề: Progress thanh 4 + "3/5" 13 chữ số đều. Tính cả bước đã có thật (tài khoản đã tạo = 1/5 ✓); không tiến độ giả.
4. Dòng 48–56: dấu tròn 22 (chưa: viền `field-edge`; xong: ✓ đặc `success-ink`) · việc 15, mở đầu bằng động từ ("Thêm thông tin thuế") · (phụ 13 "~1 phút") · ›. Cả dòng chạm → mở đúng màn làm việc đó.
5. Việc xong: chữ `muted` gạch ngang, hoặc dồn xuống cuối.
6. 3–5 việc; nhiều hơn → "Xem tất cả (7)".
7. Việc an toàn (ví chưa sao lưu): dấu `warning-mark` + chữ "Chưa sao lưu", đứng đầu.

### Trạng thái
- Xong một việc: quay về thẻ, dòng tick `dur-base`, số đếm tăng.
- Xong hết: thẻ hiện một lần "Đã thiết lập xong ✓", lần mở sau ẩn hẳn.
- Đóng ✕: ẩn khỏi Tổng quan; còn lối trong Cài đặt / Tài khoản ("Thiết lập 3/5").
- Việc an toàn chưa xong mà đã đóng thẻ: còn Banner một dòng ở Trang chủ (chưa kiểm — đề xuất).
- Đã có dữ liệu thật (đã gửi hoá đơn): tự đánh dấu các việc đã ngầm xong; thẻ không ở lại khi đã dùng thật.
- Người dùng không có quyền làm việc đó (nhân viên, không phải chủ): không hiện việc đó (QĐ 17).

### Trợ năng
- Thẻ là nhóm có tiêu đề; đọc "Còn 2 bước, đã xong 3 trên 5".
- Mỗi dòng đọc trạng thái: "Thêm thông tin thuế, chưa xong, nút".
- Xong / chưa khác bằng hình (✓ đặc vs vòng rỗng), dấu ≥ 3:1 (QĐ 19).
- ✕ có nhãn "Ẩn việc thiết lập".

### Nền tảng
- iOS: `UICollectionView` list (`UICollectionLayoutListConfiguration(appearance: .insetGrouped)`) + `UIProgressView`.
- Android: `MaterialCardView` + `LinearProgressIndicator` + dòng `RecyclerView`.
- Flutter: `Card` + `LinearProgressIndicator(value:)` + dòng tự dựng (`InkWell`).
- SwiftUI: `Section` + `ProgressView(value:total:)` + `Button` mỗi dòng; icon `checkmark.circle.fill` / `circle`.
- Compose: `Card` + `LinearProgressIndicator(progress = { … })` + dòng `Modifier.clickable`.
- React Native: `View` thẻ + thanh `View` + `Pressable` mỗi dòng.

### Nên / không nên
- Nên: tiêu đề nói được gì khi xong.
- Nên: thứ tự theo phụ thuộc rồi theo giá trị (thuế trước gửi hoá đơn).
- Không: thẻ "Bắt đầu" còn hiện khi đã có dữ liệu.
- Không: trộn việc quảng bá vào việc thiết lập.
- Không: chặn dùng app tới khi xong hết.

### Học từ app thật
Thẻ "CÒN VÀI BƯỚC…" 3–4 dòng tick, xong gạch ngang, ✕ ẩn, thanh tiến độ mảnh, chỉ hiện khi chưa xong (Wave). Trang chủ ví: thẻ việc cần làm đóng được — xác minh danh tính, sao lưu ví; ví chưa sao lưu có ⚠ (Backpack); "Xác minh danh tính" chèn trên biểu đồ (Kraken Pro). Mẫu fintech trộn thẻ quảng bá cùng chỗ — không nên. Mẫu xấu ERP: thẻ "Bắt đầu" không tự ẩn khi đã có dữ liệu. Laws of UX (goal-gradient, Zeigarnik): tiến độ từ điểm xuất phát thật tăng tỉ lệ hoàn tất. HIG: hoãn thiết lập không thiết yếu, có mặc định tốt. Dùng cho LMS / sức khoẻ: chưa kiểm.
