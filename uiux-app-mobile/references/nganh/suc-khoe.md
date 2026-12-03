# Gói ngành: Sức khoẻ / thể dục / thói quen

Trạng thái: **Thử** (Appllama 2026-11, ~117 màn: 12 app đi trọn luồng + màn lẻ ~40 app; + qđ 7, 11, 29). Khung 390. Lõi mở rộng chỉ trỏ tên.

## 1. Nhận diện + nhánh

Dùng khi việc chính là **ghi lại cơ thể và hành vi của chính người dùng theo ngày**.

| Nhánh | Dấu hiệu | Đơn vị · màn trung tâm | Khác biệt |
|---|---|---|---|
| **A. Tập luyện** | Buổi theo video, ghi set tạ, GPS | Buổi · Phiên đang chạy | Modal toàn màn, số khổng lồ, vùng chạm lớn |
| **B. Ăn uống** | Calo, macro, mã vạch, chụp món | Bữa · Hôm nay + Ghi món | Vòng hiện **còn lại**; ghi ≤ 2 chạm |
| **C. Thói quen + theo dõi** | Thói quen, nước, cảm xúc, cân, chu kỳ, thiết bị đeo | Ngày · Thói quen hôm nay | Dòng là nút; chuỗi; xu hướng trung tính |
| **D. Thiền / ngủ** | Bài nghe, hẹn giờ, điểm ngủ | Phiên nghe | Bằng chứng mỏng (mục 9) |

App lai: điều hướng theo nhánh của tab đầu; phiên tập trong app calo vẫn theo A.

## 2. Điều hướng

- 4–5 tab. Tab 1 = **Hôm nay** theo ngày (7/8). Nhãn: Hôm nay · Tiến độ (6/8) · Khám phá / Kế hoạch (5/8) · Hồ sơ (4/8). Nhãn luôn có chữ.
- Việc chính là **ghi** (6/8 có + nổi). + đặt **ngoài thanh tab** (qđ 15): Fab phía trên thanh, góc phải, hoặc nút tròn riêng cạnh viên thuốc (chương 01).
- + mở cách ghi: lưới 2×2 trên lớp phủ hoặc QuickActions (5/5 app calo): Quét mã vạch · Chụp món · Tìm món · Ghi nhanh. App ghi nhiều loại → + mở sheet chọn loại.
- Đầu Hôm nay: `‹ Hôm nay ▾ ›` (B) hoặc StreakCalendar dải tuần (C) — 6/6. Ô tìm **không ở cấp tab** (0/8).
- Phiên tập, ghi món = **modal toàn màn, ẩn thanh tab** (10/10). ⌄ thu → thanh nhỏ trên thanh tab "Đang tập · 12:04" (đồng hồ đang chạy, qđ 3).
- Sáng / Tối theo hệ thống (qđ 22).

## 3. Màn chủ chốt

### Hôm nay — ngân sách ngày (B) → khuôn 7
- `screen-title` "Hôm nay" + ≤ 2 icon phải (thống kê · 🔥 chuỗi) → `‹ Hôm nay ▾ ›` cao 44–50 (chạm giữa mở DateTimePicker).
- DayGoalCard → "BỮA ĂN" → dòng bữa 56–64 (icon · kcal phải · + 44) → mở bữa: FoodRow đã ghi.
- Khối phụ: Đã đốt (+ "Đồng bộ với Sức khoẻ ›") · Nước (QuickCounter gọn) · Cân nặng · "Tuỳ chỉnh bảng".
- Trạng thái: ngày trống → vòng = mục tiêu, bữa hỏi nhẹ "Bạn đã ăn trưa chưa?" + "Ghi món"; chưa đặt mục tiêu → nút "Đặt mục tiêu"; chưa đồng bộ → dòng mời, không banner đỏ.

### Hôm nay — vòng chỉ số (C) → khuôn 7
- `screen-title` "Hôm nay, 23/7 ▾" + viên "Đang đồng bộ · 64%" → 3 vòng ~100 (Progress, số % 22, nhãn 15; chưa có "–" `muted`) → lưới ô 2 cột nhãn 15 + giá trị 20–22 (qđ 10).
- Trong khoảng: "✓ Trong khoảng thường ngày" + thanh khoảng có chấm; ngoài khoảng: "Cao hơn thường ngày" màu chữ thường (qđ 29).
- Thiếu dữ liệu: **một** trạng thái trống (07) "Đeo đồng hồ khi ngủ để có số liệu" + "Kết nối thiết bị".
- Chu kỳ: dải tuần (ngày kỳ = ô đặc) → câu đếm ngược là phần tử lớn nhất "Kỳ kinh dự kiến sau / 6 ngày" (số 40) → QuickActions 3 (Ghi kỳ · Triệu chứng · Ghi chú).

### Ghi món (B) → khuôn 5 toàn màn + khuôn 6
- ✕ trái; tiêu đề = **tên bữa ▾** ("Bữa sáng ▾", 3/3) → ô tìm 44 → QuickActions 4 (4/4) → SegmentedControl Gần đây · Bữa của tôi · Công thức → FoodRow × n.
- + trên FoodRow = ghi ngay (2/3), dòng đổi ✓, toast "Đã ghi Phở bò · Hoàn tác" (qđ 4, 5); ở lại để ghi tiếp. Đã ghi ≥ 1 → "Xong" phải thanh trên.
- Chụp / quét → ScanView: "Bữa trưa ▾" giữa; chế độ chữ thường Mã vạch · Chụp món · Nhãn dinh dưỡng; mã vạch **tự nhận, không nút chụp**; lần đầu sheet mẹo 1 ảnh đúng + 2 ảnh sai.
- Kết quả AI → khuôn 4: **một thẻ mỗi món** (3/3) — tên sửa được · PortionPicker · kcal + macro · 🗑 44; câu 13 `muted` "Ước tính có thể sai — xem lại trước khi lưu. Không dùng để kiểm tra dị ứng."; bữa ▾ + ngày ▾ mặc định hiện tại → "Ghi 3 món".

### Chi tiết món (B) → khuôn 3 + BottomDock
- (Ảnh 16:9) → tên 20–22 ≤ 3 dòng + hãng 13 → **kcal 28/700** (số chính, 02 §3) → chấm món được ("Rất tốt"), không chấm người → PortionPicker → "Bữa sáng: 129 / 725 kcal" + 3 macro → khay "Thêm vào Bữa sáng" 52.

### Phiên đang chạy (A) → **KHUÔN MỚI: Phiên đang chạy**
```
▭ [✕ / ⌄ 44 | "Bài 1/11 · 00:42" hoặc tên môn | "…" 44]   (+ thanh chia đoạn 3–4 khi có danh sách bài)
↓ [Thân theo biến thể]
▭ [Nút chính ≥ 60 (⏸ viên toàn ngang hoặc tròn 64–100) + ≤ 1 nút phụ ≥ 56]
```
- Ngoại lệ vận động (mục 7) cho a, c và khay nghỉ của b. Đếm vào trên `scrim`: số 96–120 + "Bắt đầu ngay" (2/3).
- Tạm dừng: `scrim` + "Đã dừng" `screen-title` + ▶ 80–100 "Tập tiếp" + "Kết thúc" phụ. Vuốt trước / sau luôn có nút ‹ › (qđ 20).
- "…": Tạm dừng · Kết thúc và lưu · **Bỏ buổi** (đỏ) → hộp thoại "Bỏ buổi tập? 12 phút và 5 set đã ghi sẽ bị xoá." — "Bỏ buổi" đỏ + "Huỷ", không nút mặc định (qđ 4, 9). Kết thúc và lưu: không hỏi.

**a. Theo video / hẹn giờ** — thanh chia đoạn (3/3) → video 50–70% cao → tên bài 22–24 (+ ⓘ) → đồng hồ đếm ngược 64–90 → ⏸ viên ~165×60 + "Bỏ qua bài" tròn 56–60. Chạm vùng trống = tạm dừng (**Thử**). Nghỉ: đổi nội dung cùng màn: "Nghỉ" + số 64–80 + "+20 giây" · "Bỏ qua nghỉ" (≥ 56) + "Tiếp theo 2/11 · Xoay gối · 30 giây".

**b. Bảng set (tạ)** — ⌄ · "Bài 1/3" · "Xong" → dải tổng Thời gian · Khối lượng · Lần (17) → thẻ bài (ảnh 56–90 + tên 20 + chip nhóm cơ) → SetLogTable. ✓ set → CountdownTimer nghỉ **tự chạy** (6/6) trong khay đáy: số 56–64, −15 / +15, "Bỏ qua nghỉ"; hết giờ rung + âm. Bảng nhập theo luật thường.

**c. Số khổng lồ (GPS)** — trước: MapSheet + chip môn + "Bắt đầu" tròn 72 + Âm báo · Tự dừng · Chia sẻ vị trí. Khi chạy: WorkoutHUD; vuốt ngang đổi trang số (chấm + nút). Mất vị trí: Banner `warning-tint` "Mất tín hiệu GPS"; số giữ, phiên không dừng.

### Kết thúc phiên (A) → khuôn Kết quả (gói `lms`)
- Thay màn, cửa một chiều: dấu hoàn thành 64–96 → "Xong buổi tập" chữ thường → 3 ô Thời gian · kcal · Bài / Quãng (6/6) → MoodScale "Dễ · Vừa · Khó" **không bắt buộc** (4/6) → "Xong"; "Chia sẻ" phải trên (3/6).
- GPS: "Lưu hoạt động" = khuôn 4 (tên tự đặt, ghi chú, ảnh, cảm giác, quyền xem); "Quay lại phiên" trái thanh.

### Thói quen hôm nay (C) → khuôn 2
- `screen-title` "Hôm nay" + "Tất cả ▾" → StreakCalendar dải tuần → HabitRow × n. Biến thể thẻ: icon 48 + tên 17 + ✓ 52 + lưới năm (chỉ xem).
- Chạm giữ → sheet sửa: Stepper "0 / 1" + chip 1 · 5 · 10 · 50 · 100 + "Đặt lại" · "Lấp đủ ngày".
- Trống (07): "Chưa có thói quen" + "Thêm thói quen".

### Ghi cảm xúc / triệu chứng (C) → khuôn 5
- Sheet "Hôm nay bạn thấy thế nào?" + MoodScale → (cùng sheet, qđ 8) chip "Điều gì ảnh hưởng?" → "Lưu"; bước chip bỏ được ("Lưu luôn"). Chu kỳ: ‹ › đổi ngày, ô tìm, chip theo danh mục.

### Xu hướng cân nặng (C) → khuôn 7
- "72,4 kg" 34–44 + "hôm nay" → DeltaText "▼ 0,4 kg · 7 ngày" **màu chữ thường** (qđ 29) → "Ghi cân nặng" (5/5) → PeriodPicker Tuần · Tháng · 3 tháng · Năm · Tất cả (5/5) → ChartCard + mục tiêu nét đứt có nhãn (3/5, chỉ khi người dùng tự đặt) → lịch sử "72,4 kg · 07/11/2026 17:15".
- Ghi cân = ô gõ số 1 lẻ + "kg" (qđ 18), không thước.

### Kết nối dữ liệu sức khoẻ → khuôn 14 (qđ 7)
- **Ngay trước khi cần** (bật đồng bộ, mở Tiến độ lần đầu). Icon 56–64 → `screen-title` "Kết nối Sức khoẻ" → lý do theo **dữ liệu cụ thể** (4/6) "Đọc bước chân, nhịp tim, calo đã đốt để tự điền nhật ký" + app sẽ ghi gì → **một nút** "Kết nối" mở sheet hệ thống (6/6). Không "Bỏ qua", không ✕.
- Từ chối: dòng mời trong thẻ + "Mở Cài đặt"; nhập tay vẫn đủ dùng. Android: Health Connect.

## 4. Luồng chữ ký

| Luồng | Bước | Cửa một chiều |
|---|---|---|
| **A. Ghi món** (2–3) | + → **modal** Ghi món → + trên FoodRow (ghi ngay, Hoàn tác) **hoặc** **đẩy** Chi tiết → PortionPicker (**sheet**) → "Thêm vào Bữa sáng"; chụp: **modal** ScanView → **sheet** kết quả AI → "Ghi 3 món" → "Xong" về Hôm nay | Không |
| **B. Phiên video** (5) | "Bắt đầu" → **modal** → đếm vào → bài ↔ nghỉ (cùng màn) → Kết quả **thay màn** → "Xong" | Kết quả |
| **C. Phiên tạ** (4) | "Bắt đầu" → **modal** → kg / lần → ✓ → nghỉ tự chạy → lặp → "Xong" → **sheet** "Kết thúc buổi" → "Lưu buổi tập" → Kết quả | Lưu buổi tập |
| **D. GPS** (4) | MapSheet → môn (**sheet**) → "Bắt đầu" → ⏸ → "Kết thúc" → **đẩy** Lưu hoạt động → "Lưu hoạt động" | Lưu hoạt động |
| **E. Thói quen / cảm xúc** (1–2) | Chạm HabitRow; chạm giữ → **sheet** sửa. Cảm xúc: **sheet** MoodScale → chip → "Lưu" | Không |

**Xác nhận (qđ 4):** ghi chép → làm ngay + Hoàn tác; Bỏ buổi → hộp thoại nêu thời lượng + số set.

## 5. Thành phần riêng ngành

Lõi mở rộng dùng ở đây: **StreakCalendar · QuickActions · ScanView · CountdownTimer · MapSheet · DateTimePicker · DeltaText · VideoPlayer**. Không dùng LimitBar cho calo / macro (đổi `danger-ink` khi vượt).

**DayGoalCard** — "Mục tiêu: 1.685 kcal ✎" 15 → 3 cột: Đã ăn (số 22) | vòng 136 "Còn lại" + **số 32/700** | Đã đốt → 3 macro: nhãn 15 + Progress 4 + "0 / 211 g". Còn lại = Mục tiêu − Đã ăn + Đã đốt (2/2). Trạng thái: chưa ghi (vòng rãnh) · đang ghi (`dur-fill`) · chưa đặt mục tiêu · vượt (mục 9). Chỉ cho chỉ số có trần ngày; cân → TotalCard.

**FoodRow** — cao 64: tên 17 (+ ✓ xác minh) → phụ 15 `muted` "129 kcal · 1 khẩu phần (40 g)" → + tròn 36, vùng 44. Trạng thái: thường · vừa ghi (✓ đặc) · trong bữa (ảnh 48–64, kcal 17/700, "…").

**PortionPicker** — viên 44: ô số (bàn phím thập phân) | "g ▾". Đơn vị → sheet bánh xe số · phân số (⅛ ¼ ⅓ ½ ⅔ ¾) · đơn vị; nút chính ngay trên bánh xe. Đổi lượng → kcal cập nhật tức thì. Ô gõ là lối chính (qđ 18).
- Biến thể **thước** (RulerPicker), chỉ onboarding cân / chiều cao: kg | lb → số 34–56 → thước (vạch giữa `accent`, bước 0,1, rung); chạm số → bàn phím (qđ 20). BMI: số + khoảng tham chiếu chữ thường, không nhãn màu.

**SetLogTable** — cột 13 `muted` Set · Lần trước · kg · Lần · ✓; dòng 52–64: số set 17 · "60 kg × 8" · ô số 44 · ô số 44 · ✓ 44. Trạng thái: chờ · đang làm (`fill`) · xong (`success-tint` + ✓) · khởi động ("K"). Biến thể thanh lớn (bài tính giờ): thanh 70 / 118, "60 giây" 40, "Đã làm" ≥ 60.

**WorkoutHUD** — số chính 96–160 chữ số đều + đơn vị 15–17 dưới + đồng hồ 56–90 + 2–4 số phụ 36–48 (lưới 2 cột) + điều khiển ≥ 60. Chữ ≥ 4.5:1 cả trên nền màu. Trạng thái: chạy · tạm dừng · mất tín hiệu · đếm vào · tự dừng. Không đọc từng giây; báo mốc (km, hết hiệp) bằng giọng + rung.

**HabitRow** — cao 52–64; icon 32 · tên 15 + "1.000 / 2.000 ml" 13 · nền lấp theo tiến độ (`tone-*`, ≥ 3:1, qđ 19) · nút ✓ / + / ⌨. Kiểu chạm chọn lúc tạo: nhị phân · đếm (+1) · số lượng (bàn phím). Xong = ✓ + nền đặc (hình, không chỉ màu). Bỏ qua hôm nay; không áp dụng → ẩn.

**QuickCounter** — vòng 180–200, số 34 + "/ 8 ly" → "−" 52 | "Uống · 250 ml" viên 52; hoặc hàng 5–8 ly 48. **Lối bớt luôn cạnh lối thêm** (5/5).

**MoodScale** — 5–7 mặt 56–72 + **nhãn chữ 13**; `tone-*`, không đỏ cho mức thấp. Gắng sức: 3 nút 64 "Dễ · Vừa · Khó". Không bắt buộc.

## 6. Dữ liệu & nội dung

- **Năng lượng:** "1.685 kcal", "0 / 211 g", "Còn 596 kcal" (không dấu −).
- **Thời lượng:** đang chạy "12:08", từ 1 giờ "1:12:08"; tóm tắt "1 giờ 23 phút"; ngủ "5 giờ 26 phút".
- **Quãng · tốc độ:** "5,24 km", "18,4 km/h", pace "5:30 /km". **Cân:** "72,4 kg", "▼ 0,4 kg".
- **Nước:** "750 / 2.000 ml", "3 / 8 ly". **Tập:** "Bài 1/11", "Set 2/4", "3 × 8–10 lần · 20 kg", "Nghỉ 1:30". **Chu kỳ:** "Ngày 9 của chu kỳ".
- **Nhãn** (StatusLabel chữ thường): Trong khoảng thường ngày · Cao hơn thường ngày · Chưa có số liệu · Đang đồng bộ 64% · Đã dừng · Mất tín hiệu GPS.
- **Chữ nút:** Bắt đầu · Tạm dừng · Tập tiếp · Bỏ qua bài · +20 giây · Bỏ qua nghỉ · Kết thúc · Lưu buổi tập · Bỏ buổi · Thêm vào Bữa sáng · Ghi 3 món · Uống · 250 ml · Ghi cân nặng · Kết nối.
- **Không phán xét:** mô tả số, không đánh giá người ("Cao hơn thường ngày", không "Bất thường"); vòng hiện **còn lại** (3/3 app calo); bữa trống hỏi nhẹ; chuỗi đứt ghi nhận công sức; không mặc định mục tiêu giảm cân; không nhãn đỏ "Béo phì"; xu hướng cơ thể màu chữ thường (qđ 29).

## 7. Ngoại lệ có điều kiện với luật lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Vùng chạm 44 / 48; ≥ 56 khi di chuyển (qđ 11) | Nút chính ≥ 60, phụ ≥ 56, khe ≥ 12; ✕ / "…" ≥ 44 cách nút chính ≥ 24; chạm vùng trống = tạm dừng (nút ⏸ vẫn hiện) | Màn đang vận động: Phiên đang chạy a, c, khay nghỉ của b | 7/8 app điều khiển ≥ 56; chạm toàn màn 1/8 — phần này **Thử** |
| Tối đa 2 phần tử ≥ 28 (qđ 10) | Số chính ≥ 64 (GPS 96–160), đồng hồ 56–90, 2–4 số phụ 36–48 | Cùng điều kiện; chỉ cho số | 8/8 app |

Không nhận: phiên nền tối mặc định (6/11, qđ 22); + giữa thanh tab (3/8, qđ 15); thước làm lối nhập chính (3/6, qđ 18); xu hướng cơ thể tô xanh / vàng (qđ 29).

## 8. Mẫu xấu

- Nút + giữa thanh tab, nổi 60–64 (3/8) — thanh tab chứa hành động.
- Bắt chấm sao mới lưu kết quả buổi tập (qđ 17).
- Nhãn đỏ "Béo phì" khi chọn cân; "0 kg đã giảm" mặc định; "Lỡ một ngày — chuỗi về 0".
- Nhãn "Bất thường" ⚠ khi chưa có số liệu; lưới đầy ô "Không có dữ liệu" 28pt.
- Quảng cáo đè dòng món / màn nghỉ.
- "Dừng" đỏ và "Vòng" cùng cỡ 44 sát nhau khi đạp xe; ✕ 36 + "Bỏ phần" nhỏ sát mép trên khi tập.
- Màn mồi Sức khoẻ có "Bỏ qua" (qđ 7); thanh tab 5 icon không nhãn.

## 9. Chưa kiểm

Mọi dòng là **đề xuất**.

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Vượt mục tiêu calo | "Vượt 120 kcal" màu chữ thường; vòng đầy giữ màu; không đỏ (qđ 29) |
| Hoàn tác ghi món | Toast "Đã ghi · Hoàn tác" ở lại tới khi rời màn (qđ 4, 5) |
| Phiên bị ngắt | Tự lưu mỗi set / km (qđ 6); mở lại: Banner "Buổi tập đang dở · 12:04" + "Tập tiếp" · "Kết thúc và lưu" |
| Live Activity / màn khoá | Đồng hồ + số chính + ⏸ theo HIG — chưa đo |
| Tự dừng, ngoại tuyến | Ghi tại máy, thanh trạng thái xám (16-mau §10) |
| Thẻ chia sẻ | 9:16: 3 số + bản đồ; không kèm cân / chu kỳ trừ khi người dùng bật |
| Ghi bằng giọng, ghép thiết bị đeo | Chữ nhận được hiện để sửa → thẻ như kết quả AI; ghép thiết bị = chuỗi màn khuôn 13 |
| Thiền / ngủ (D) | Trình phát nền tối (1/1): ✕, tên bài, ▶ 72–80, hẹn giờ tắt chip 15 · 30 · 45 phút; giấc ngủ = khuôn 7 |
| Nhắc giờ | Công tắc + giờ dạng chip + "+" (3/4); xin quyền khi bật nhắc đầu tiên (khuôn 14) |

## 10. Tham chiếu

Mã chỉ mở được tới 2026-12-11; nội dung trên đã đủ để dựng màn không cần mở lại.

- **Hôm nay (B):** `6447434453/oth_327xp` Calo · My Diary · `6478076952/oth_6u99a` Eato · Today
- **Hôm nay (C):** `6456176249/oth_6h08m` Bevel · Home · `1038369065/oth_9m97z` Flo · Today
- **Ghi món:** `341232718/oth_sst1n` MyFitnessPal · Search · `341232718/oth_tev9p` MyFitnessPal · Recent · `6447434453/oth_zzo1y` Calo · Barcode · `6742097746/oth_rkgd9` NubCal · AI Results
- **Chi tiết món:** `1064020872/oth_wa6ax` Foodvisor · Detail · `1064020872/oth_dazbx` Foodvisor · Portion
- **Phiên a:** `1502936453/oth_5s11y` LADDER · Active · `1502936453/oth_zlmnb` LADDER · Paused · `1313192037/oth_xt3cn` Home Workout · Rest
- **Phiên b:** `1048454034/oth_5b4ox` Gymverse · Set · `464254577/oth_50pwy` Strong · Rest
- **Phiên c:** `426826309/oth_veib4` Strava · Recording · `426684873/oth_sfvoy` Sports Tracker
- **Kết thúc:** `1313192037/oth_gc48e` Home Workout · Done · `426826309/oth_ovkdd` Strava · Save
- **Thói quen:** `6443918070/oth_48ehi` HabitKit · Dashboard · `1438388363/oth_jkeyt` InnerGrow · Habit Bar
- **Cảm xúc:** `1438388363/oth_7mbg8` InnerGrow · Mood · `1038369065/oth_3lin4` Flo · Mood Logger
- **Xu hướng cân:** `287529757/oth_6luzu` MyNetDiary · `6741707862/oth_v00n8` Welmi
- **Kết nối:** `1114387800/onb_vbrxm` Fitness App · `469068059/onb_aodmf` Daily Workouts
