# Gói ngành: Fintech / tài chính

Trạng thái: **Thử** (Appllama 2026-11, ~114 màn / 40 app — mọi app chụp bằng tài khoản trống; + Carbon, NN/g). Khung 390. Lõi mở rộng chỉ trỏ tên.

## 1. Nhận diện + nhánh

Dùng khi việc chính là **tiền của chính người dùng**: số dư, chuyển, nhận, mua bán tài sản, ngân sách.

| Nhánh | Dấu hiệu | Màn trung tâm |
|---|---|---|
| **A. Ngân hàng / ví** | Số dư + Gửi · Nhận; người nhận | Trang chủ số dư → Nhập số tiền |
| **B. Đầu tư / crypto** | Giá sống, biểu đồ, danh mục nắm giữ | Chi tiết tài sản → Đặt lệnh |
| **C. Chi tiêu / ngân sách** | Ghi tay, danh mục, hạn mức theo kỳ | Sổ giao dịch, Ngân sách |

Sổ quỹ trong ERP dùng nhánh C cho ghi chép, gói `erp-b2b.md` cho chứng từ và duyệt.

## 2. Điều hướng

- 5 tab 10/16 (4: 3/16; 3: 2/16 — ví crypto: Danh mục · Đổi · Khám phá).
- Nhãn theo nhánh: A **Trang chủ · Thẻ** (2/2) · Người nhận · Thanh toán; B **Trang chủ · Danh mục · Khám phá** (6/8) · Theo dõi; C **Ngân sách · Giao dịch · Báo cáo · Tài khoản**.
- Việc chính: A **QuickActions dưới số dư** (10/12), không nút +. C nút + nổi ghi giao dịch. B nút chính dính đáy của Chi tiết tài sản (9/9). Thanh tab không chứa hành động (qđ 15).
- Ô tìm: không ở trang chủ ngân hàng; B ở đỉnh tab Khám phá hoặc kính lúp đầu trang; A ở đầu màn chọn người nhận.
- Sáng / Tối theo hệ thống (qđ 22), kể cả ví crypto (12/17 mặc định tối là thói quen app, không phải luật).

## 3. Màn chủ chốt

### Trang chủ số dư (A, B) → **KHUÔN MỚI: Trang chủ số dư** (không phải Bệ phóng)
- Đầu 44: avatar trái; phải: tìm · thông báo · (quét QR).
- BalanceHeader canh trái (ví crypto canh giữa) → (biểu đồ số dư nhỏ ~120 tràn mép) → QuickActions 3–4 (tròn 48–56 + nhãn 12, hoặc viên 36 cuộn ngang; mục đầu đặc).
- Thẻ tài khoản (tên + số dư phải + ›) → "Giao dịch · Xem tất cả" 3–5 dòng → (SetupChecklist: xác minh danh tính, sao lưu ví).
- Trạng thái: số dư 0 → thẻ "Nạp tiền lần đầu" thay danh sách; giao dịch trống "Chưa có giao dịch".

### Tài khoản một tiền tệ (A) → khuôn 3
- Icon 48 → nhãn 13 → số dư 32/700 giữa → chip "Thông tin tài khoản ›" (dòng nhãn – giá trị, mỗi dòng nút chép) → SegmentedControl Tiền tệ · Giao dịch · Tuỳ chọn.

### Nhập số tiền (gửi, nạp, rút, mua) → **KHUÔN MỚI: Nhập số tiền**
- Modal toàn màn, ✕ trái, tiêu đề giữa ("Chuyển tiền"), viên số dư khả dụng dưới tiêu đề ("Khả dụng: `2.450.000đ`").
- AmountEntry: số 52–56/700 giữa, ký hiệu tiền nhỏ; dòng quy đổi 15 `muted` + ⇅ đổi đơn vị nhập → (thẻ "Từ … → Đến …" chọn nguồn / đích) → (viên tần suất "Một lần, hôm nay") → (chip số nhanh 4 ô hoặc 25% · 50% · Tối đa) → bàn phím số 3×4 ~40% đáy.
- **Phí, tỷ giá, thời gian đến hiện ngay ở màn này**, không đợi màn sau.
- Nút chính đáy 52 "Xem lại" — khoá khi 0. Ví tự lưu ký: SlideToConfirm thay nút.
- Vượt số dư: số `danger-ink` + viên `danger-tint` "Nạp thêm `110.000đ` để tiếp tục" + nút **đổi thành "Nạp tiền"** (qđ 17). Dưới tối thiểu: câu nhỏ dưới nút "Tối thiểu `10.000đ`". Giới hạn ngày: "Còn được gửi hôm nay: …".
- Biến thể **tỷ giá**: viên "Tỷ giá khoá ›" phải trên; 2 số 44 canh phải "Bạn gửi" / "Người nhận được", mỗi số có viên tiền tệ; "Đã gồm phí `36.000đ` ›" → "Đến trong vài giây · Hẹn giờ"; bàn phím hệ thống (2 ô số).
- Biến thể **đặt lệnh**: viên "Thị trường ▾" → sheet Loại lệnh (icon + tên + 1 dòng mô tả + ✓); viên tài sản giữa (chấm `success-ink` = thị trường mở).

### Chọn người nhận (A) → khuôn 6
- Tiêu đề câu hỏi `screen-title` "Gửi cho ai?" → ô tìm → "Gần đây" → danh sách (avatar + tên + số tài khoản rút gọn).
- Người nhận **lần đầu / lạ** → một sheet nêu đúng rủi ro "Bạn chưa giao dịch với tài khoản này. Kiểm tra lại trước khi gửi" + Quay lại · Vẫn gửi.
- Hồ sơ người nhận: nút tròn "Gửi" lớn + công tắc "Tài khoản tin cậy — bỏ bước xác thực khi gửi cho người này".

### Chi tiết tài sản (B) → khuôn 3 + PriceChart
- ‹; phải: theo dõi (☆) · cảnh báo giá · "…".
- (Banner trạng thái nền `fill` viền mảnh: "Tạm ngưng đặt lệnh — đang khắc phục".)
- Logo 32–40 → tên 17–20 (1 dòng) → **giá 36–44/700** → DeltaText "▼ 2.380đ · 2,83% · 24 giờ qua" (dòng thứ hai cho ngoài giờ).
- PriceChart cao 200–240 tràn mép → chọn kỳ 7 mục (1N 1T 1Th 6Th 1Nă 5Nă Tất cả; + "Trực tiếp").
- Hàng hành động viên cuộn ngang (Nạp · Gửi · Mua định kỳ · Lệnh giới hạn) → "Số dư · `0đ` ›" → "Lệnh ›" → số liệu 2 cột (nhãn 12 `muted` / số 15–17: vốn hoá, P/E, khối lượng) → "Giới thiệu".
- **Một nút "Mua" toàn ngang dính đáy** (7/9); "Bán" chỉ khi đang nắm giữ. Cuộn: đầu thu gọn hiện logo + tên + giá 15.
- Trạng thái: thị trường đóng → "Thị trường đóng cửa ⓘ"; tài sản mới → câu rủi ro 12 ngay dưới nút; chưa xác minh → thẻ "Xác minh danh tính" trên biểu đồ.

### Danh sách thị trường / danh mục (B) → khuôn 2
- Ô tìm + ScrollTabs (Xu hướng · Lãi nhất · Lỗ nhất · Của bạn).
- Dòng 56–64: logo 36–40 · mã / tên 15–16/600 · phụ 12–13 `muted` (vốn hoá / số lượng nắm) · phải: giá 15 tabular + DeltaText 12.
- Danh mục: tổng giá trị 36–40 → DeltaText "Toàn thời gian" → (Mua đặc + Bán viền ngang hàng, chỉ app giao dịch nhiều) → "Số dư khả dụng" → "Danh mục của tôi". Trống: "+ Tạo danh mục bằng giao dịch đầu tiên".

### Mã nhận (A, B) → **KHUÔN MỚI: Mã nhận**
- Modal ✕; (SegmentedControl "Nhận · Quét" 2/6) → viên chọn mạng / tiền (bắt buộc khi đa mạng) → ReceiveCode → nút "Sao chép" (đặc) + "Chia sẻ" (6/6).
- Ngân hàng: Nhận → chọn tiền tệ → thông tin tài khoản có nút chép từng dòng.

### Sổ giao dịch / dòng tiền (A, C) → khuôn 2
- Đầu: tổng kỳ 28–32 + cột vào / ra, **hoặc** PeriodPicker "‹ Tháng 8/2026 ›" + Thu · Chi · Còn → (chip lọc loại).
- **Đầu nhóm ngày** "THỨ TƯ, 05/08" 12–13 HOA `muted` + **tổng ngày phải** (3/3).
- Dòng 56–64: icon danh mục tròn 32–40 (`tone-*`) · tên 15 · (ghi chú chip 11) · số 15 tabular phải (− màu chữ, + `success-ink`).
- Trống: "Giao dịch của bạn sẽ hiện ở đây" + "Nạp tiền". Giới hạn lịch sử ghi rõ.

### Chi tiết giao dịch → khuôn 3
- ‹ + "Giao dịch". Avatar / logo 48 + đối tác (›) + mã phụ 12 → **số 32–36/700 có dấu** → quy đổi 13.
- Nhóm nhãn 13 `muted` – giá trị 15: **Trạng thái** (StatusLabel) · Thời gian "07/10/2026 lúc 18:01" · Phí · Nguồn · **Mã giao dịch** (AddressChip).
- Liên kết đáy "Xem trên trình duyệt chuỗi" (crypto). Sổ ghi tay: chi tiết = form sửa luôn, Xoá chữ `danger-ink` ở đáy.

### Ngân sách theo danh mục (C) → khuôn 2 + TotalCard
- Tên kỳ lớn "Tháng 8/2026 ▾" `screen-title` hoặc PeriodPicker; phải: sắp xếp, +.
- **SegmentedControl 3 mục đổi nghĩa cột số trên cùng danh sách**: Kế hoạch · Đã chi · Còn lại (2/2).
- Banner ✓ "Ngân sách đã cân bằng" → khối tổng (donut "còn … chưa phân bổ" hoặc thước bán nguyệt "CÒN ĐƯỢC TIÊU") → thẻ nhóm (tên 17/700 + tổng) → LimitBar × n → "+ Thêm mục" `accent`.
- Số trong dòng chạm để sửa (ô `fill`, không tô `accent` mọi số). Vuốt trái → Xoá (lối "…" + toast Hoàn tác). Cuối kỳ: thẻ "Đóng tháng".
- Chi tiết ngân sách (khuôn 3 + ChartCard): đường ngân sách nét đứt có nhãn; đường chéo nét đứt = nhịp lý tưởng; "`100.000đ`/ngày".

### Khoản định kỳ (C) → khuôn 3
- Logo 56 → tên 30/700 → giá 26 `muted` → Chu kỳ · **Lần trả tiếp** · Tổng đã trả → "Lịch sử thanh toán" → "Đánh dấu đã huỷ" + chữ "Xoá". Ngày đến hạn chọn bằng lưới ngày 1–30 + "Cuối tháng".

## 4. Luồng chữ ký

| Luồng | Bước | Cửa một chiều |
|---|---|---|
| **A. Gửi tiền** (4–5, trung vị 4) | QuickActions "Gửi" → **modal** (✕) → (chọn cách gửi, **đẩy**) → chọn người nhận **đẩy** (+ sheet rủi ro nếu lần đầu) → Nhập số tiền **đẩy** → Xem lại + xác thực → kết quả | Sau xác thực: thay màn, không ‹ |
| **B. Mua / bán** (3) | Chi tiết → "Mua" → Nhập số tiền (loại lệnh → sheet) → SlideToConfirm (ví tự lưu ký) **hoặc** "Xem lại" → màn Xem lại (sàn, ngân hàng). Thiếu tiền → nút "Nạp tiền" → sheet phương thức nạp | Khớp lệnh |
| **C. Nhận** (2) | "Nhận" → **modal** Mã nhận → Sao chép / Chia sẻ | Không |
| **D. Cảnh báo giá** (3) | Chọn tài sản → giá hiện tại lớn + **6 mức đặt sẵn** (+15% +10% +5% `success-tint` / −5% −10% −15% `danger-tint`) + "Đặt giá mục tiêu ›" → kéo đường ngang trên biểu đồ **hoặc** −/+ (lối một chạm, qđ 20) → "Tạo" | Không — huỷ sau trong danh sách |
| **E. Ghi chi tiêu tay** (1) | + → **modal** "Giao dịch mới": số 44 giữa + SegmentedControl Chi · Thu · Chuyển → Danh mục · Từ ví · Ghi chú · Ngày ‹ › · Lặp lại → "Lưu". Trường hiếm gập "Thêm chi tiết" | Không — sửa / xoá sau |
| **Hẹn giờ** | Chip "Hẹn giờ" → **đẩy** DateTimePicker → "Đặt lịch" (đặc); "Gửi ngay" nút nhẹ | Không |

**Xác nhận theo qđ 4:** tiền rời hệ thống → không hoàn tác; an toàn đặt **trước** (phí sớm → Xem lại hoặc trượt → xác thực). Không hộp thoại "Bạn chắc chứ?" (0/8). Việc hẹn chưa thực thi và ghi chép nội bộ: không hỏi, sửa / huỷ sau.

## 5. Thành phần riêng ngành

Lõi mở rộng dùng ở đây: **QuickActions · AmountEntry · SlideToConfirm · DeltaText · ScanView · DateTimePicker · SetupChecklist · ScrollTabs · LimitBar · SummaryDock**.

**BalanceHeader** — nhãn 13 `muted` ("Tổng số dư") + (icon mắt 20 cạnh nhãn / số) → số 36–44/700 tabular (`money-hero`), ký hiệu tiền 0.56em → DeltaText 13 "▲ `120.000đ` (1,2%) Hôm nay". Ẩn → "••••••" giữ bề rộng, DeltaText cũng ẩn. Tải → khung xương đúng bề rộng số. Không dùng trong thẻ nhiều số (dùng TotalCard).

**PriceChart** — đường 2 px tràn mép trái–phải, không trục Y, không lưới dọc, cao 200–240; đường chấm ngang = giá đầu kỳ; "↑Cao / ↓Thấp" 11 ở hai góc dưới; chấm cuối = giá hiện tại (nhịp khi trực tiếp). Màu: một màu trung tính (5/9) hoặc theo hướng kỳ `success-ink` / `danger-ink` + vùng tô nhạt (4/9) — chọn một cho cả app. Chạm giữ: đường dọc + chấm, giá và thời điểm **thay chỗ giá lớn ở đầu** (không bong bóng); thả → về giá hiện tại. Không dữ liệu → giữ khung + chọn kỳ. Kỳ đang chọn: viên đặc (6/8) hoặc gạch chân.

**ReceiveCode** — QR 220–260 giữa, logo tài sản 48 ở tâm, khung bo 24 → tên ví 15 + AddressChip → câu giới hạn 12–13 trong ô nền `warning-tint` ("Chỉ nhận ETH trên mạng Ethereum — gửi tiền khác sẽ mất") → 2 nút.

Dòng ngân sách = **LimitBar** (lõi mở rộng, thay BudgetLine): dấu "hôm nay", ba mức Đúng nhịp · Sắp vượt · Vượt; số phải đổi theo SegmentedControl Kế hoạch · Đã chi · Còn lại.

**AddressChip** — mã dài rút gọn giữa "0x27f…70ab": 4–6 ký tự đầu + 4 cuối, số tabular, icon chép 16; chạm = chép + toast "Đã sao chép". Dùng cho địa chỉ ví, mã giao dịch, số tài khoản dài.

## 6. Dữ liệu & nội dung

- **Tiền:** `12.500.000đ` đủ số, không thập phân; USD 2 số lẻ. Số dư, giá, số tiền **không bao giờ viết tắt**.
- **Viết tắt chỉ cho số liệu thị trường:** vốn hoá "111 Tr", khối lượng "13,4 Tr", "36,0 N VỐN HOÁ".
- **Crypto:** 6–8 thập phân "0,00360432"; giá rất nhỏ "0,0₆1203" (số 0 chỉ số dưới); không đệm số 0 vô nghĩa.
- **Phần trăm:** 2 thập phân, luôn dấu + mũi tên "▲ 24,39%"; 0 → `muted`, không mũi tên.
- **Dấu trong sổ:** tiền ra "−`50.000đ`" màu chữ thường; tiền vào "+" `success-ink`; đỏ chỉ cho giảm giá trị, vượt mức, lỗi (qđ 23). Một quy ước dấu cho cả màn.
- **Ngày giờ:** chi tiết "07/10/2026 lúc 18:01"; hạn "Lần trả tiếp: 13/12/2026"; kỳ "Tháng 8/2026".
- **Nhãn:** Hoàn tất · Đang xử lý · Trực tiếp · Thị trường mở / đóng · Tạm ngưng đặt lệnh · Đúng nhịp / Sắp vượt / Vượt.
- **Chữ nút:** Gửi · Nhận · Nạp tiền · Rút · Đổi · Mua · Bán · Xem lại · Gửi · `2.000.000đ` · Sao chép · Chia sẻ · Đặt lịch · Tạo cảnh báo · Xác minh danh tính. Thanh trượt: "Trượt để gửi".
- **Câu rủi ro** (1 dòng 12–13 cạnh nút chính, chỉ khi có rủi ro cụ thể): "Tài sản mới, biến động mạnh", "Bạn chưa giao dịch với tài khoản này".
- Khoá app sau 5 phút không dùng; mã khoá 4–6 chấm + bàn phím số (2/2).

## 7. Ngoại lệ có điều kiện với luật lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Không rút gọn số trong giao diện thao tác (05) | Viết tắt "Tr / N" | Số liệu thị trường (vốn hoá, khối lượng), không phải tiền của người dùng | 9/9 app B |
| Nội dung trong lề 16; biểu đồ có nhãn trục (khuôn 7) | PriceChart tràn mép, không trục | Biểu đồ giá tài sản ở Chi tiết tài sản / trang chủ số dư | 7/8 app |
| Bước Xem lại đủ, không thêm hộp thoại (qđ 4) | Thêm **một sheet** nêu đúng rủi ro + Quay lại · Vẫn gửi | Người nhận lần đầu / địa chỉ lạ / sai mạng | 1 app + thống nhất 0/8 hỏi lại khi không có rủi ro cụ thể |
| Màn gốc tab: tiêu đề lớn (01) | BalanceHeader là điểm nhìn đầu tiên, không tiêu đề | Màn gốc ví / tài khoản / danh mục | 10/12 app A, B |

Không nhận ngoại lệ "Tối mặc định" (12/17 ví crypto): thói quen app (bậc 4) thua hướng dẫn nền tảng (qđ 22).

## 8. Mẫu xấu

- Hai quy ước dấu trên một màn (dòng chi không dấu, tổng ngày có "−").
- Số bán ra tô đỏ lớn, số thu về xanh nhỏ — lãi trông như lỗ.
- Đệm số 0 vô nghĩa "250,00000000"; mọi số tô `accent` để "chạm sửa".
- Form thêm giao dịch 10 trường trước Lưu (ghi chi tiêu phải ≤ 3 chạm); nhãn "Bắt buộc" đỏ khi chưa chạm.
- Nút "Đặt" lặp trong từng dòng ngân sách; "Đặt lịch" và "Gửi ngay" cùng trọng lượng.
- Sổ lệnh 2 cột + form 8 trường, chữ 11–12 trên 390.
- Hộp thoại "Bạn chắc chứ?" trước mỗi lần gửi / mua thường lệ.

## 9. Chưa kiểm

Thư viện chụp bằng tài khoản trống. Mọi dòng là **đề xuất**.

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Xem lại + xác thực + kết quả + biên nhận | Xem lại = khuôn 3 tóm tắt (người nhận · số · phí · thời gian đến · nguồn) + SummaryDock bước Xem lại "Gửi · `2.000.000đ`" → sinh trắc hệ thống → màn kết quả thay màn, không ‹: số + trạng thái + "Xong" + "Chia sẻ biên nhận" |
| Giao dịch đang chờ / lỗi / hoàn tiền | StatusLabel trên dòng (Đang xử lý xanh dương · Lỗi `danger-ink` · Hoàn tiền), số bị từ chối gạch ngang `muted`; ≥ 2 tín hiệu (chữ + ký hiệu) |
| Thẻ: khoá / mở, xem số thẻ, hạn mức | Khoá thẻ = công tắc hiệu lực ngay (`switch-on`); số thẻ che, hiện 4 số cuối, xem đủ sau xác thực, tự ẩn sau ~30 s |
| Đổi tiền tệ hiển thị số dư | Chạm tên tiền tệ ở BalanceHeader → sheet chọn |
| Ẩn số dư | "••••••" ở BalanceHeader và cả số trong danh sách giao dịch; nhớ lựa chọn |
| Hoá đơn đến hạn / trả sau | Dòng "Đến hạn 13/12 · `1.200.000đ`" + nút "Trả ngay" → luồng A |
| Hạn mức giao dịch, cấp xác minh | Câu "Còn được gửi hôm nay: `48.000.000đ`" dưới số; vượt → nút đổi thành việc cần làm ("Nâng hạn mức") |
| Chạm giữ biểu đồ; xem lại lệnh sàn | Theo PriceChart; Xem lại lệnh = giá ước tính · phí · trượt giá (chip 0,5% · 2% · 3% · Tuỳ chỉnh) |

## 10. Tham chiếu

Mã chỉ mở được tới 2026-12-11; nội dung trên đã đủ để dựng màn không cần mở lại.

- **Trang chủ số dư:** `612261027/oth_luc75` Wise · Home Dashboard · `1481947260/oth_17rhr` Kraken · Portfolio Overview
- **Tài khoản một tiền tệ:** `612261027/oth_rpikj` Wise · USD Account
- **Nhập số tiền:** `674984916/oth_3c63w` eToro · BTC Trade Amount Entry · `1191985736/oth_cdwrx` SoFi · Transfer Amount Entry · `612261027/oth_m9qd7` Wise · Transfer Amount · `674984916/oth_bbrli` eToro · Order Type Selector
- **Chi tiết tài sản:** `1481947260/oth_y8me4` Kraken · Crypto Asset Detail · `1191985736/oth_bmdh2` SoFi · ETF Price Overview
- **Danh sách / danh mục:** `6503993131/oth_k2t1j` Moonshot · Coin Discovery · `6761892518/oth_6zpi3` Finrise · Portfolio Dashboard
- **Mã nhận:** `1278383455/oth_vgu1z` Coinbase Wallet · Receive Crypto · `1354868448/oth_mdpxz` Tangem · Receive Ethereum
- **Sổ giao dịch:** `635861140/oth_8k721` Spendee · Home · `936422955/oth_lqchm` Buddy · Daily Transactions
- **Chi tiết giao dịch:** `6717572591/oth_fq9kb` pump.fun · Transaction Details · `486312413/oth_n9p23` Money Lover · Transaction Extra Details
- **Ngân sách:** `942571931/oth_5rrmc` EveryDollar · Spent Budget Categories · `1032467659/oth_7u4a4` Wallet · Budgets Overview · `635861140/oth_l7rc6` Spendee · Shopping Budget
- **Định kỳ:** `6692620188/oth_te78d` Orbit · Subscription Details
