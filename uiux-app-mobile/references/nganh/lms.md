# Gói ngành: LMS / học tập

Trạng thái: **Thử** (Appllama 2026-11, ~127 màn / 27 app + tài liệu học tập). Số đo trên khung 390. Lõi mở rộng chỉ trỏ tên (`thanh-phan-mo-rong.md`).

## 1. Nhận diện + nhánh

Dùng khi việc chính là **học một nội dung có tiến độ** (khoá, bài, thẻ, đề). Chọn nhánh trước khi vẽ:

| Nhánh | Dấu hiệu | Đơn vị | Lối vào |
|---|---|---|---|
| **A. Khoá dài** | Bán khoá lẻ / thuê bao; video nhiều giờ | Khoá | Danh mục + tìm |
| **B. Luyện ngắn hằng ngày** | Chuỗi ngày, điểm, mục tiêu ngày ở đầu màn | Bài 1–5 phút | Một lộ trình |
| **C. Ôn tập / kiểm tra** | Bộ thẻ, đề, giải bài từ ảnh | Thẻ / câu | Bộ thẻ, camera |

Ranh giới: StatStrip có ở 6/6 app B, 0/5 app A. App lai (khoá dài có bài tập) → A cho điều hướng, B cho màn Làm bài.

## 2. Điều hướng

- **A:** 4–5 tab; tab **Việc học của tôi** 5/5, giữa thanh 4/5; Tìm là tab hoặc nút tròn cạnh thanh 4/5. Việc chính ở **khay đáy của Chi tiết khoá**; không nút + (0/5).
- **B:** 4–5 tab; tab 1 = **Lộ trình** 6/6, Ôn tập 5/6, Xếp hạng 3/6, Hồ sơ 6/6. **Không ô tìm** (0/6). Đổi khoá / cấp bằng dòng "Cấp độ ▾" đầu lộ trình (4/6).
- **C:** bộ thẻ 4 tab (Trang chủ · Tạo · Thư viện · Hồ sơ); giải bài từ ảnh: không thanh tab, màn đầu là camera.
- Nhãn tab luôn có chữ.

## 3. Màn chủ chốt

### Khám phá + tìm khoá (A) → khuôn 2 (kệ ngang) + khuôn 6
- Tiêu đề lớn `screen-title` → Chip chủ đề cao 40 → (banner gói thuê bao cao 78–90) → kệ × n: tiêu đề nhóm 20–22 + "Xem tất cả" 13, CourseCard ló mép phải.
- Tìm: ô viên 44 + "Huỷ"; chưa gõ = chip "Tìm nhiều" 32 + "Duyệt danh mục" ›; kết quả = Chip lọc (chip ▾ mở FilterSheet, nút "Xem n khoá") + dòng ảnh 16:9 120×68.
- Khoá trong gói: nhãn gói thay giá.

### Chi tiết khoá (A, chưa mua) → khuôn 3
- ‹ + chia sẻ (mở modal thì ✕ + lưu).
- Đầu: video xem thử 16:9 (342×192 hoặc tràn 390×219) **hoặc** khối tối ~185 có tên + điểm.
- Tên đậm ≤ 3 dòng (đầu màn chi tiết, luật lõi) — cỡ theo 02 §3: bán lẻ có giá → 20–22; thuê bao không giá → 22–24 → phụ đề 15 `muted` → meta 13 (điểm · học viên · ngôn ngữ · "Cập nhật 9/2026").
- Số chính = **giá** 28 chỉ khi bán lẻ (1/5), lớn hơn tên ≥ 4px; thuê bao không giá.
- Mô tả dài: hiện 4 dòng + "Xem thêm" mở rộng tại chỗ, hoặc màn đẩy. Không sheet (chương 01).
- "Khoá có gì" (dòng icon + 15) → "Bạn sẽ học được" (✓ hoặc chip) → giáo trình: tóm tắt "30 chương · 265 bài · 31 giờ 12 phút" + Accordion (mở sẵn chương 1; sau 5 chương "Thêm 24 chương") + LessonRow; hoặc ScrollTabs Bài học · Dự án · Thảo luận (cao theo thẻ, 44–48) khi có video dính đầu → RatingSummary → giảng viên.
- Khay đáy: BottomDock nút toàn ngang 52 — bán lẻ "Mua · 499.000đ" (giá trong nhãn; giá đã to ở đầu màn nên không SummaryDock), thuê bao "Ghi danh". Có khay → ẩn thanh tab (chương 01).
- Bài khoá: **ẩn hẳn, hoặc tên + điều kiện mở** ("Xong bài 3 để mở", "Mở 01/12", "Gói trả phí"). Mỗi bài ghi thời lượng; chia bài ≤ 6 phút.

### Trình phát (A) → **KHUÔN MỚI: Trình phát**
- Modal tối ✕ (xem lẻ) **hoặc** đẩy ‹ với video dính đầu 390×219 + ScrollTabs dưới video **Bài học · Bản chữ · Tài liệu** (học theo chuỗi).
- VideoPlayer: trên = phát ra thiết bị ngoài + "…"; giữa = tua ±10 (bài thao tác) / ±15 · ▶ 52; đáy = giờ đã xem · thanh tua · tổng (13, số tabular) · PiP · toàn màn.
- "…" → Sheet: Tốc độ · Phụ đề · Chất lượng · Phát nền. Chọn giá trị = thay nội dung sheet + ✓.
- Dòng đang phát: nền đảo + ▶ thay số.
- Hết video mà bài có bài tập → lớp phủ trên video: nút chính "Làm bài tập · n câu" + "Xem lại"; không tự mở bài tập.
- Bài tập cuối bài mặc định là **luyện tập** (chấm ngay); thành **kiểm tra** (chấm khi nộp) khi tính vào chứng chỉ. Bài nộp file / tự luận: sau khi nộp hiện StatusLabel "Chờ chấm".

### Việc học của tôi (A) → khuôn 2
- SegmentedControl **Khoá · Đã tải** (hoặc Đang học · Đã xong · Đã lưu).
- Có dữ liệu: thẻ viền `accent` có StatusLabel "Đang học" + Progress + "Bài 1/18" → các khoá khác "0/41".
- Trống (5/5): theo chương 07 — ô icon 56–64 nền `fill` + 1 câu + nút "Tìm khoá học".

### Lộ trình (B, Home) → **KHUÔN MỚI: Lộ trình**
- StatStrip 44 → đầu chương (thẻ toàn ngang 342×72 "Chương 1 · Bài 1 · Gọi món" **hoặc** "Cấp A1" + Progress + "0/4 bài" + tải chương) → LessonPath, mốc ôn / thưởng chen giữa → cuối: "Lên cấp? · Làm bài kiểm tra".
- Chạm bài → thẻ nổi neo tại chỗ, không mở màn. Nút ↑ nổi về bài hiện tại khi cuộn xa.

### Làm bài (B, C; bài tập cuối bài của A) → **KHUÔN MỚI: Làm bài**
- **Modal toàn màn, ẩn thanh tab** (6/6). Đầu: ✕ trái + Progress 4–8 viên + (đếm "2/10").
- Nhãn yêu cầu 13–15 giữa, chữ thường ("Câu 3/10") → đề 17–20 (hoặc video 16:9 thanh phát mini / ảnh + nút nghe / ChatBubble).
- AnswerOption ở **nửa dưới**: nút toàn ngang 48–58 xếp dọc, chip từ 44, thẻ ảnh 2 cột 175×230.
- Luyện tập: chạm = chấm ngay; câu dễ phản hồi tại chỗ, cần giải thích → FeedbackSheet. Câu sai **quay lại cuối lượt** đến khi đúng.
- Flashcard: ✕ + "1/69"; thẻ 358×610; 2 nút 170×64 "Cần ôn · Đã thuộc".
- Bài kiểm tra: trước khi vào ghi "5 câu · ~3 phút"; chấm khi bấm "Nộp bài".

### Kết quả (A, B, C) → **KHUÔN MỚI: Kết quả**
- B, C: toàn màn ✕; minh hoạ 160–200; tiêu đề 22–28.
- A (bài tập cuối bài): không minh hoạ lớn, chỉ điểm + nút "Học bài tiếp" về Trình phát.
- Số: "18/19 đúng" **hoặc** 2 ô "Điểm +10 | Chính xác 100%" **hoặc** vòng % + phần tốt / yếu nhất.
- Nút nói việc kế ("Học bài tiếp") + chữ "Sửa câu sai (1)"; kiểm tra: "Làm lại · Xong".
- B nối chuỗi màn (mỗi màn 1 nút gọi tên màn kế): đánh giá bài → mục tiêu ngày "1/5 phút" → chuỗi ngày → xếp hạng. **Cửa một chiều.**

### Chuỗi ngày & thưởng (B) → khuôn 7
- Số chuỗi 64–80 → StreakCalendar → 2 ô "Ngày đã học | Đóng băng đã dùng" → mốc 1→7 ngày.
- Nhiệm vụ: "Xong 2 bài" + Progress "1/2" + thưởng + hạn "6 giờ". Xếp hạng: bậc sau khoá, "Còn 5 ngày"; trống "Học một bài để vào bảng tuần này".

### Giải bài từ ảnh (C) → khuôn 6, biến thể camera
- ScanView (khung 4 góc, nút chụp 72). Kết quả: đáp án 28 đậm vạch nhấn trái + "Xem cách giải"; trang bước: đề thu gọn ⌄, bước đánh số.

## 4. Luồng chữ ký

| Luồng | Bước | Cửa một chiều |
|---|---|---|
| **A1. Khám phá → ghi danh** (3–4) | Kệ → **đẩy** Chi tiết → mô tả dài "Xem thêm" tại chỗ / **đẩy** → nút khay → **modal** ghi danh (OptionCard dòng + pháp lý 12 + "Ghi danh") hoặc bảng mua của hệ | Bảng mua của hệ; khoá vào "Việc học của tôi" |
| **A2. Học video** (2–4) | Việc học / Chi tiết → bài → Trình phát (modal ✕ / đẩy ‹) → "…" → sheet; hết video có bài tập → lớp phủ "Làm bài tập · n câu" → Làm bài → Kết quả → "Học bài tiếp" về Trình phát | Không (kiểm tra tính chứng chỉ: Kết quả) |
| **B. Bài hằng ngày** (6–20 câu + 2–4 màn) | Lộ trình → thẻ neo "Bắt đầu" → **modal** Làm bài (mỗi câu một màn) → Kết quả → màn thưởng → Lộ trình, bài kế mở | Kết quả |
| **C. Ôn thẻ / đề** | Bộ thẻ (**đẩy**) → chế độ (Thẻ · Học · Kiểm tra) → **modal** → Kết quả | Kết quả |

## 5. Thành phần riêng ngành

Lõi mở rộng dùng ở đây: **VideoPlayer · RatingSummary · Accordion · ScanView · DocViewer · CountdownTimer · StreakCalendar · OptionCard · ScrollTabs**.

**CourseCard** — ảnh bìa bo 4–8 (16:9) + nhãn trên ảnh (thời lượng phải dưới, "Mới" phải trên) → tên 15–17 đậm ≤ 2 dòng → tác giả 12–13 `muted` → điểm "4,7 (123.193)" 12 → (giá 16 đậm). Rộng kệ 110 / 248 / 295; dòng dọc ảnh 120×68 trái. Meta ≥ 12. Trạng thái: thường · trong gói · đã lưu · đang học (Progress 4 dưới ảnh). Không dùng trong lộ trình.

**LessonRow** — số thứ tự cột 24 · tên 15–16 ≤ 2 dòng · phụ 13 `muted` "Video · 14:37" / "Bài đọc" / "Kiểm tra · 2 câu" · đuôi: ▶ xem thử | ✓ | khoá + điều kiện | tải về | "Chờ đồng bộ" | StatusLabel "Chờ chấm" (bài nộp file / tự luận). Cao 62–72. Đang phát: nền đảo.

**LessonPath** — nút bài tròn 64–70 hoặc thẻ ảnh 110, nối đường mảnh, so le hoặc thẳng dọc. Trạng thái: xong (đặc + ✓) · hiện tại (viền `accent` + vòng tiến độ + bong bóng "Bắt đầu" / "Học tiếp") · khoá (`fill`) · mốc ôn / thưởng. Chạm → thẻ neo: "Từ vựng · 1 phút", tên, 1 dòng, "Bắt đầu". Chỉ nhánh B.

**StatStrip** — cao 44, 3–5 cặp icon + số 15 đậm (chuỗi · mục tiêu "0/20" · thưởng · thông báo); chạm mỗi cặp → sheet / màn chi tiết. Chỉ nhánh B.

**AnswerOption** — toàn ngang 48–58, bo 8–12, chữ 16–17, (chữ A–D trong ô 32); hoặc chip từ 44; hoặc thẻ ảnh. Trạng thái: thường · chọn · đúng (viền 2 `success-ink` + nền `success-tint` + ✓) · sai (nền `danger-tint` + ✕) · bị loại (mờ 40%). Luôn kèm ký hiệu.

**FeedbackSheet** — trượt từ đáy sau khi chấm, cao 360–420, bo trên 28–32 (sheet lõi), `scrim` trên đề: icon 48 + tiêu đề 20 ("Chính xác!" / "Chưa đúng") + thẻ đáp án đúng (nút nghe) + 1–2 câu vì sao + "Câu tiếp" toàn ngang (câu cuối: "Xem kết quả"); "Báo lỗi câu" góc phải.

**Flashcard** — 358×610 bo 16, "Chạm để xem giải thích" đáy thẻ. Chạm = lật; vuốt trái / phải = xếp loại (nghiêng + `danger-tint` / `success-tint` + nhãn). Lối một chạm: 2 nút "Cần ôn · Đã thuộc".
## 6. Dữ liệu & nội dung

- **Giá:** `499.000đ`; giảm "`99.000đ` · −80% · ~~`499.000đ`~~"; thuê bao "Từ `199.000đ`/tháng". Khoá trong gói: không giá.
- **Thời lượng:** khoá "31 giờ 12 phút", "16 bài · 5 giờ 57 phút"; bài "14:37", > 60 phút "1:39:38"; bài ngắn "1 phút".
- **Đánh giá:** "4,7 (123.193)"; người học đủ số hoặc "hơn 500.000 học viên".
- **Tiến độ:** "Bài 1/18", "Câu 3/10", "1/69", "18/19 đúng", "1/5 phút". Tiến độ khoá đếm theo **điều kiện hoàn thành** (xem · đạt điểm · tự đánh dấu), không theo lượt mở.
- **Ngày:** "Bắt đầu 17/9" chỉ khoá có lịch; "Còn 5 ngày"; ngày chuỗi theo múi giờ người học.
- **Nhãn:** Bán chạy · Mới · Miễn phí · Trực tiếp · Cần ôn / Đã thuộc · Chưa học / Đang học · Chờ chấm. Nhãn trạng thái là StatusLabel chữ thường; HOA chỉ cho đầu nhóm (chương 05); không chữ dưới 11.
- **Chữ nút:** "Mua · <giá>" · Lưu · Ghi danh · Bắt đầu học · Học tiếp · Tải về · Nộp bài · Câu tiếp · Học bài tiếp · Xem kết quả · "Làm bài tập · n câu" · Sửa câu sai (n) · Làm lại · Xong · Xem cách giải · Ôn ngay. Không "Tiếp tục" (chương 05).
- **Chuỗi:** giữ chuỗi = 1 bài, tách khỏi mục tiêu ngày; đóng băng giữ ≤ 2. Đứt chuỗi → ghi nhận công sức + mời học lại, không trách, không đếm ngày mất. Nhắc = "12 thẻ đến hạn ôn". Màn mồi thông báo nói **thói quen**, không "giữ chuỗi".

## 7. Ngoại lệ có điều kiện với luật lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Màn gốc tab: tiêu đề lớn + ≤ 2 icon (01) | StatStrip thay tiêu đề | Nhánh B, màn gốc Lộ trình / Ôn tập | 6/6 app B; 0/5 app A |
| Bước chọn có nút chính khoá đến khi chọn (khuôn 13) | Chạm đáp án = chấm ngay | Câu chọn một, chế độ luyện tập. Câu gõ chữ / chọn nhiều / bài kiểm tra → có "Kiểm tra" / "Nộp bài" | 6/6 mẫu; phản hồi ngay ở luyện tập, chấm khi nộp ở kiểm tra (Gagné; tài liệu LMS) |
| Sheet luôn có ✕ hoặc Huỷ (qđ 8) | FeedbackSheet chỉ có "Câu tiếp" | Sheet là bước bắt buộc của luồng; màn dưới có ✕ thoát bài | 3/6 app |
| Không báo thành công khi kết quả đã hiện (05) | Màn Kết quả toàn màn có ăn mừng | Xong bài / mốc chuỗi 7 · 30 · 50 · 100 · 365; không cho việc thường | 4/4 app; dữ liệu công bố: ăn mừng mốc +1,7% người mới còn dùng sau 7 ngày |

## 8. Mẫu xấu

- Thanh khuyến mãi cố định trên thanh tab (có đếm ngược) — ăn ~48 vùng ngón cái mọi màn.
- Thanh tab chỉ icon 5–6 mục; nút chữ HOA xám trên nền tối (trông như tắt).
- Khay giá dồn giá + % + giá gạch vào cột 70 → cắt số.
- Dòng tác giả 4 dòng màu liên kết; meta thẻ 10–11 chồng 4 dòng.
- Bài khoá chỉ xám + khoá, không nói điều kiện.
- Quảng cáo chen giữa bộ thẻ học.
- "Bắt đầu 17/9" trên khoá tự học.
- Tô sáng / đọc lại làm tính năng học chính; thưởng học dồn; video một bài > 9 phút.

## 9. Chưa kiểm

| Chỗ thiếu | **Đề xuất tạm** (chưa có ảnh app) |
|---|---|
| Trình phát: tự ẩn điều khiển, PiP khi rời màn, tự phát bài kế, xoay ngang | Ẩn sau ~3 s khi phát, chạm hiện lại; đếm ngược bài kế có nút huỷ; cho xoay ngang ở toàn màn |
| Chi tiết khoá sau khi mua | Số chính đổi từ giá sang **% hoàn thành theo điều kiện** + khay "Học tiếp: <bài>" |
| Việc học có dữ liệu (A) | Thẻ "Đang học" + danh sách khoá có Progress "Bài x/y" |
| Thoát giữa bài | Theo qđ 6: luyện tập tự lưu, đóng không hỏi, mở lại "Học tiếp"; kiểm tra có giờ → hộp thoại nêu mất gì |
| Câu gõ chữ | Nút "Kiểm tra" đáy, khoá đến khi có chữ |
| Chứng chỉ đã cấp | Khuôn 3 + DocViewer; "Chia sẻ" + "Tải PDF" |
| Nhắc học | Dòng giờ nhắc mở DateTimePicker bánh xe; mục tiêu phút/ngày bằng chip |
| Ngoại tuyến | Tải theo bài · chương · khoá; hỏi trước ≥ 20 MB (Wi-Fi) / ≥ 2 MB (di động); dòng không tải được ghi lý do; bài chưa gửi "Chờ đồng bộ" + "Đồng bộ ngay"; thi ngoại tuyến chỉ khi không giới hạn giờ (theo tài liệu LMS) |

## 10. Tham chiếu

Mã chỉ mở được tới 2026-12-11; nội dung trên đã đủ để dựng màn không cần mở lại.

- **Khám phá + tìm:** `736535961/oth_snod5` Coursera · Explore Home · `562413829/oth_a4xje` Udemy · Search · `1273867416/oth_m7ya5` MasterClass · Library Content Filters
- **Chi tiết khoá:** `562413829/oth_aqfh1` Udemy · Course Overview · `562413829/oth_llwrl` Udemy · Course Curriculum · `736535961/oth_sfjm6` Coursera · Project Enrollment
- **Trình phát:** `562413829/oth_ictop` Udemy · Lecture Player · `916819843/oth_cp8n5` Skillshare · Class Video Player · `916819843/oth_bwuaf` Skillshare · Video Options
- **Việc học:** `562413829/oth_2wwih` Udemy · My Learning Empty · `829587759/oth_9yyyv` Babbel · Current Course Detail
- **Lộ trình:** `570060128/oth_b881m` Duolingo · Course Lesson Path · `379968583/oth_sib76` Busuu · Lesson Detail Card · `1286609883/oth_12xm2` Speak · Essential Travel Phrases
- **Làm bài:** `829587759/oth_dtj1z` Babbel · Correct Image Choice · `379968583/oth_s2it2` Busuu · Incorrect Answer Sheet · `1542571008/oth_0i4l1` Gauth · Review Flashcard
- **Kết quả:** `829587759/oth_ta5mw` Babbel · Goal Celebration · `379968583/oth_jq3o1` Busuu · Lesson Complete · `1047116087/oth_nrc8e` TeachMe · Quiz Breakdown
- **Chuỗi ngày:** `570060128/oth_1x10f` Duolingo · Streak Overview · `570060128/oth_sirrk` Duolingo · Quests
- **Giải bài từ ảnh:** `919087726/oth_7lfzk` Photomath · Camera Capture · `919087726/oth_82yy3` Photomath · Solutions Overview
