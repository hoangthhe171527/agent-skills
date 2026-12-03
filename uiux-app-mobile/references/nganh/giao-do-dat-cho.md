# Gói ngành: Giao đồ / gọi xe / đặt chỗ

Trạng thái: **Thử** (Appllama 2026-11, ~103 màn / 9 app). Khung 390 × 844. Lõi mở rộng chỉ trỏ tên. Giỏ + thanh toán nền lấy từ `ecom.md`, gói này chỉ thêm điều ngành.

## 1. Nhận diện + nhánh

Dùng khi người dùng **đặt một dịch vụ gắn với nơi chốn và thời điểm**, rồi theo dõi nó diễn ra.

| Nhánh | Dấu hiệu | Ngữ pháp |
|---|---|---|
| **A. Gọi xe / giao hàng theo tuyến** | Điểm đón → điểm đến, tài xế | Một bản đồ, sheet đổi nội dung theo bước |
| **B. Giao đồ ăn** | Cửa hàng, thực đơn, phí giao, giờ giao | Trang cửa hàng → sheet món → giỏ một cửa hàng → theo dõi |
| **C. Đặt chỗ** (lưu trú, bàn, trải nghiệm) | Ngày / khung giờ, số khách, chính sách huỷ | Chọn thời gian → chọn phòng / suất → giữ chỗ → đã đặt |

Đặt lịch dịch vụ (salon, khám, lớp) chưa có app trong mẫu → dùng nhánh C + mục 9.

## 2. Điều hướng

- Tab: A **3** viên nổi trên bản đồ (Trang chủ · Hoạt động · Tài khoản), cao 56–62; B 5; C 4 (Tìm · Đã lưu · Đặt chỗ · Tài khoản). Tab **Hoạt động / Đơn / Đặt chỗ** riêng (3/3).
- Việc chính = **ô "Đi đâu?" / ô tìm trong thân trang** (5/5), không nút +. A: ô 56 trong sheet đáy + chip "Đặt sau". B: dòng địa chỉ giao ở đỉnh (tên nơi 13 đậm + địa chỉ 11) → ô tìm 48 + lọc → danh mục tròn 72. C: **thẻ tìm 3 dòng** 54 (Điểm đến · Ngày · Khách & phòng) + "Tìm" 48.
- Luồng đặt **toàn màn, ẩn thanh tab** (5/5). Nút chính ở **khay dính**, mang tên lựa chọn ("Chọn Xe 4 chỗ") hoặc việc còn thiếu ("Chọn giờ giao").

## 3. Màn chủ chốt

### Trang chủ gọi xe (A) → **KHUÔN MỚI: Bản đồ + sheet** (MapSheet)
- Bản đồ toàn màn dưới cả thanh trạng thái. Nấc thấp (đỉnh y≈660): tay nắm 36×5 + ô "Đi đâu?" 56 nền `fill` bo 12 + chip "Đặt sau" 28.
- Nấc cao (đỉnh y≈200): tiêu đề 20/700 → 2 ô dịch vụ ~100 → ô "Đi đâu?" → địa điểm gần đây (dòng 64). Biến thể không bản đồ: lời chào `screen-title` → ô tìm viền 2 `accent` 56 → Nhà / Cơ quan.
- Chưa bật vị trí chính xác → viên nổi "Vị trí chính xác: Tắt ›", không chặn đặt.

### Chọn vị trí → **KHUÔN MỚI: Chọn vị trí (ghim giữa)**
- Bước chữ (modal ✕): ô tuyến 2 điểm (MapSheet) → chip Nhà · Cơ quan · Đã lưu → "Đặt trên bản đồ" → gợi ý (ghim + tên 15 + địa chỉ 12).
- Bước bản đồ: **ghim cố định giữa vùng bản đồ thấy được** (4/4), kéo bản đồ để dời. Sheet ~300–330: "Xác nhận điểm đón" 20/700 + "Kéo bản đồ hoặc sửa địa chỉ" 15 → ô địa chỉ 56 → (OptionCard dòng: điểm gợi ý) → "+ Ghi chú cho tài xế" → "Xác nhận" 56.
- Giao đồ: ghim → "Dời ghim tới cổng toà nhà" → form: bản đồ nhỏ 245 + Toà nhà · Tầng / phòng · Hướng dẫn giao · nhãn (Nhà · Cơ quan · Khác) → "Lưu và tiếp tục".

### Chọn xe / gói (A) → Bản đồ + sheet
- Thẻ tuyến nổi đầu (✕ · A → B · +) cao 48 bo 16; bản đồ vẽ tuyến + nhãn "Đón · 12 phút", "Trả · 10:46".
- Sheet nấc giữa (đỉnh y≈230–350) thấy 3–4 dòng; kéo gần đầy cho danh sách dài, nhóm "Phổ biến · Tiết kiệm".
- OptionCard dòng 80–100 (3/3): ảnh xe 64–72 · tên 16–17/600 + số chỗ · "11:19 · 5 phút" · mô tả 13 `muted` · StatusLabel chữ thường ("Đề xuất") · giá phải 16–17/600 ("khoảng `85.000đ`" khi ước). Mặc định chọn dòng đề xuất.
- Giá cao bất thường: banner nêu **mức so sánh** ("Cao hơn thường lệ ~20%").
- Khay: dòng phương thức trả 36–44 ("Tiền mặt ▾") → "Chọn <xe>" 56 + nút vuông 56 lịch "Đặt trước" (3/3).

### Danh sách cửa hàng / chỗ ở (B, C) → khuôn 2
- B: tiêu đề `screen-title` → StoreCard dọc × n (băng chuyền trang chủ: rộng ~188).
- C: thanh tóm tắt tìm dính đầu (‹ · "Đà Lạt · 24–30/9") + "Sắp xếp · Lọc · Bản đồ" → "1.131 chỗ ở" → StoreCard ngang × n. Bản đồ: ghim giá viên 24, chạm → thẻ xem nhanh nổi đáy ~175.
- Đặt bàn: tiêu đề `screen-title` → ô tìm 48 → **một chip gộp "2 khách · Ngày mai · Mọi giờ ▾"** → thẻ 2 cột ảnh 4:3.

### Trang cửa hàng + thực đơn (B) → **KHUÔN MỚI: Trang cửa hàng**
- Bìa 200–250 + nút tròn nổi 40 (‹; lưu / chia sẻ / tìm).
- Tên 26–28/800 → **hàng số liệu** 2–3 ô ngăn vạch (số 15/600 + nhãn 12 `muted`: "4,7 (5.000+) · `15.000đ` phí giao · 25–50 phút", ⓘ cạnh phí) → SegmentedControl "Giao · Tự lấy" (+ "Đặt nhóm") → băng khuyến mãi → "Phổ biến" băng thẻ món 166 (ảnh 4:3 + nút + 28) (3/3) → MenuItemRow theo nhóm.
- Cuộn: đầu thu gọn (‹ + tên / ô "Tìm trong quán") + ScrollTabs neo danh mục (3/3).
- Có món trong đơn → **thanh xem đơn** = SummaryDock dạng viên nổi "(n) Xem đơn · <tổng>".
- Quán đóng: vẫn xem thực đơn; meta "Đóng cửa · Mở lúc 10:00"; thanh đáy "Đặt trước · Từ 10:45".

### Tuỳ chọn món (B) → khuôn 5 biến thể
- Chạm món → ItemOptionsSheet → "Thêm vào đơn · <giá>" → sheet đóng, thanh xem đơn hiện.

### Giỏ + thanh toán (B) → khuôn Giỏ / Thanh toán của `ecom.md`, thêm:
- **Một giỏ = một cửa hàng** (3/3): modal ⌄ / ✕, tiêu đề = tên cửa hàng + "Đơn của bạn". Dòng: ô số lượng 48×40 chạm để sửa hoặc Stepper (1 → thùng rác); tuỳ chọn món 13 `muted` dưới tên.
- Đầu giỏ: Giao / Tự lấy + thời gian; "Món hết thì thay bằng… ›"; "Nhắn quán: dị ứng ›".
- ThresholdProgress: "Còn `22.000đ` để không mất phí đơn nhỏ".
- Thanh toán 1 trang: bản đồ nhỏ 124 → Giao / Tự lấy → địa chỉ › → "Để trước cửa" → **"Khi nào?"** → phương thức → mã › → **tip** → tóm tắt (Tạm tính · Phí đơn nhỏ · Phí dịch vụ · Phí giao (7,2 km)) → SummaryDock (tổng ghi "gồm phí & thuế").
- **Thẻ giờ giao** (3/3) = OptionCard ngang: Ưu tiên (+phí) · Tiêu chuẩn "35–55 phút" · Hẹn giờ ("Chọn giờ ›", sau đó ghi "Hôm nay 13:05 (±10 phút)").
- **Tip** (2/3): "100% tip tới người giao" → chip viên 40 "Không · `10.000đ` · `20.000đ` · Khác"; **mặc định "Không"**; đặt trước tóm tắt.
- Nút đổi nhãn theo việc còn thiếu ("Chọn giờ giao" → "Đặt đơn · `301.500đ`").

### Chọn thời gian (A, B, C) → **KHUÔN MỚI: Chọn thời gian** (DateTimePicker)
Dạng theo việc (số đo ở DateTimePicker lõi mở rộng): giờ hẹn gần → **bánh xe** bước 5 phút (2/3) hoặc dòng ngày mở sheet chip "Hôm nay · Ngày mai" + lịch; lưu trú → **lịch khoảng ngày**; chọn phòng → **dải ngày có giá**; đặt bàn → **lưới khung giờ**; trải nghiệm → thẻ suất ~220×120 "Ngày mai, 14/9 · 9:00–10:45 · Còn 23 chỗ". Điều riêng ngành:
- Tiêu đề `screen-title` "Chọn giờ" → (SegmentedControl "Giờ đón · Giờ trả") → bộ chọn → kết quả 17 giữa ("22:06 giờ trả · khoảng 10 phút đi") → **chính sách huỷ 12 `muted` ngay trên nút** → nút "Xác nhận <giờ>" (vd. "Xác nhận 18:30"). Ghi "Theo giờ nơi đón" và giới hạn ("Từ 30 phút tới 90 ngày tới").
- Lịch lưu trú: chip linh hoạt "Đúng ngày · ±1 · ±2 · ±3"; tóm tắt "T4 16/9 – T5 17/9 (1 đêm)" trên nút "Chọn ngày". Dải ngày: giá 11 dưới ngày, giá thấp `success-ink`.
- Giờ hết trong lưới: **giữ chữ giờ** `muted` + gạch, không bỏ trống. Chọn suất xong → SlotHold trên nút "Đặt".

### Theo dõi trực tiếp (A, B) → **KHUÔN MỚI: Theo dõi trực tiếp** (MapSheet)
- Bản đồ: tuyến (nét liền gọi xe, nét chấm giao đồ), ghim quán, nhãn "Giao trước 23:40". Nút nổi theo MapSheet; thêm "An toàn" viên trái trên mép sheet.
- Đầu sheet (3/3): nhãn 15 ("Đón sau") + **số / ETA 28/800 "12 phút"** (gọi xe), hoặc trạng thái 20–24/800 "Đang xác nhận đơn" + "Tới lúc 23:15–23:40" 14 (giao đồ).
- StepTracker (2/3): thanh mảnh 4 hoặc 4 mốc tròn 36 nối vạch, mốc hiện tại đặc.
- DriverCard → (banner tiến độ "Đúng giờ ✓") → hàng tròn 56 + nhãn "Sửa điểm đón · Huỷ chuyến" (khi chưa có tài xế).
- Kéo lên: tuyến dạng Timeline (mỗi điểm ✎, "+ Thêm điểm dừng") · Thanh toán · Khác (Chia sẻ chi tiết · Liên hệ · Huỷ chuyến ›). Giao đồ: "Đơn #VOZDI · 1 món · `301.500đ` ⌄" → giá đầy đủ → "Cần trợ giúp?".
- Trạng thái: đang tìm tài xế (mốc 1 nhấp nháy, chỉ còn Chia sẻ + Huỷ) → đã có tài xế → đang tới.

### Chi tiết chỗ ở / dịch vụ (C) → khuôn 3, chân giá dính
- MediaGallery 340–350 ("1/24"); thân bo 24 đè ảnh → tên 20–26/800 → điểm → chip "Huỷ miễn phí" → nhận / trả phòng 2 cột → tiện nghi → bản đồ → RatingSummary → **"Điều cần biết"** (icon 24 + tiêu đề 15/600: Nội quy · **Chính sách huỷ** · An toàn).
- Chân dính = SummaryDock dạng gọn: "Từ `1.140.000đ` · 2 đêm · 18–20/9" + "Chọn phòng"; câu "Bạn chưa bị trừ tiền" 13 trên nút (2/2).
- Thẻ giá phòng: "2 người lớn · Không hoàn tiền" → giá n đêm → "Chọn"; đã chọn → ô số lượng + xoá.

### Đã đặt / lịch sử (A, B, C) → khuôn 3 / khuôn 2
- **Không màn cảm ơn** (0/4): sau nút đặt vào thẳng trạng thái đối tượng — theo dõi (B) hoặc "Đặt chỗ của bạn tại <quán>" `screen-title` + "✓ Đã xác nhận" + dòng icon (ngày giờ · số khách) + **chip "Sửa · Huỷ · Gọi"** + "Đường tới" (C).
- Lịch sử: nhóm theo ngày; thẻ bo 16 nền `fill`: icon 40 · "Giao hàng, 14:13" 17/600 · trạng thái · giá · 2 nút trong thẻ "Trợ giúp · Đặt lại". Lưu trú: chip "Sắp tới · Đã qua · Đã huỷ".

## 4. Luồng chữ ký

| Luồng | Bước | Cửa một chiều |
|---|---|---|
| **Gọi xe ngay** (4) | "Đi đâu?" → **modal** tuyến → chọn gợi ý → về **cùng bản đồ**, sheet thành danh sách xe → "Chọn <xe>" → sheet thành xác nhận điểm đón → "Xác nhận" | Mềm: vào "Đang tìm tài xế", vẫn huỷ được (có thể mất phí). Không hộp thoại (0/3) |
| **Đặt đồ ăn** (5) | Trang chủ → **đẩy** cửa hàng → món → **sheet** tuỳ chọn → "Thêm vào đơn · <giá>" → thanh "(n) Xem đơn" → giỏ **modal** → **đẩy** thanh toán (1–3 bước) → "Đặt đơn" | Thật: thay màn bằng theo dõi; ‹ về trang chủ, không về giỏ. Không hộp thoại (0/4); tuỳ chọn cửa sổ "Sửa (5)" |
| **Hẹn giờ** (2–3) | Nút lịch / chip "Đặt sau" → (lần đầu: màn giới thiệu 3 lợi ích) → **modal** chọn giờ → "Xác nhận <giờ>" (vd. "Xác nhận 18:30"). Giao đồ: đẩy **trong** sheet tới bánh xe (‹ tròn trong sheet), không chồng sheet | Không |
| **Đặt bàn / suất** | Chọn ô giờ → **modal** "Đặt bàn" + SlotHold → "Đặt" → Đã xác nhận | Đặt |
| **Huỷ** (2) | Gọi xe: **sheet** trên bản đồ mờ: minh hoạ 140 + "Huỷ chuyến này?" 24/800 + hệ quả 15 + **"Huỷ chuyến" đỏ đặc + "Chờ tài xế" xám đặc** (56) → ReasonSheet tuỳ chọn (radio 56 + "Khác ›"). Giao đồ: "Cần trợ giúp?" (đẩy) → "Huỷ đơn" đỏ đặc → "Đơn đã huỷ" + ReasonSheet tuỳ chọn | Huỷ. **Lý do hỏi SAU khi huỷ** (2/2); **phí huỷ hiện TRƯỚC khi đặt** (3/3) |

## 5. Thành phần riêng ngành

Lõi mở rộng dùng ở đây: **MapSheet** (nấc, nút nổi, ghim giữa, ô tuyến) **· StepTracker · DateTimePicker · CountdownTimer · MediaGallery · RatingSummary · PriceBlock · OptionCard · SummaryDock · ScrollTabs · ReasonSheet · ThresholdProgress**.

**StoreCard** — Dọc (B): ảnh 16:10 ~180 bo 12 + nhãn % trái trên + lưu phải trên + chip "4,9 (5.000+)" nền `card` phải dưới; tên 15/600; meta 12 "phí giao · 15–35 phút"; phí 0 = `accent` + gạch phí cũ. Ngang (C): ảnh trái 130×218 bo 8 · tên 15/700 · ô điểm vuông 28 "8,9" + "Tuyệt vời · 25 đánh giá" · khoảng cách · khan hiếm thật · giá phải đáy 20/700 kèm "6 đêm:". Tối đa 1 chip ưu đãi mỗi thẻ.

**MenuItemRow** — cao ~110–130: tên 15–17/600 · mô tả 13–15 `muted` 2 dòng cắt · giá (+ gạch giá cũ) · StatusLabel chữ thường "Phổ biến"; ảnh phải 104–120 bo 8–12; nút + tròn 32–36 nền `card` có bóng đè góc phải dưới ảnh. Vạch ngăn lề 16. Đã có trong đơn: số lượng thay dấu +. Hết món: `muted` + "Hết hôm nay" (chưa kiểm).

**ItemOptionsSheet** — sheet cao ~93% (đỉnh y≈55), tay nắm, ✕ tròn 40 phải trên; ảnh món ~220 → tên 28/800 → giá 17 → mô tả 17 → nhóm tuỳ chọn: tiêu đề 17/600 + luật 15 `muted` ("Chọn ít nhất 1"); dòng 45–48: dấu chọn 22 · tên 17 · "+ `5.000đ`" phải → "Hay mua kèm". Cuộn: đầu sheet thành tên món 17/600 giữa + ✕. Khay nền đặc (không để dòng lộ dưới nút): Stepper ~130 + "Thêm vào đơn · `59.000đ`" 56. Mặc định chọn sẵn mục 0 đồng ("Không sốt"); không bao giờ chọn sẵn mục có phí.

**DriverCard** — ảnh xe 120 + avatar 56 đè góc có huy hiệu điểm; **biển số 15/700** trong ô `fill` kiểu biển thật + màu xe + dòng xe; tên + "4,9". Liên hệ (3/3): ô nhắn viên 48 "Ghi chú điểm đón?" + nút gọi vuông 48, **hoặc** hàng 3–4 nút tròn 56 + nhãn 12 (Gọi · Nhắn · Chia sẻ). Giao đồ chưa có người giao: thay bằng thẻ quán (Gọi quán · Chỉ đường).

**SlotHold** — viên `fill` "Đang giữ chỗ 4:59" mm:ss số tabular, ngay trên nút "Đặt"; đếm bằng CountdownTimer (mốc thật). ≤ 1 phút: chữ `warning-ink`. Hết giờ: chưa kiểm (mục 9).

Khối nhỏ trong màn (không tách thành phần): hàng số liệu cửa hàng, chọn tip, cửa sổ "Sửa (5)" — số đo ở mục 3–4. Thanh xem đơn, tab danh mục dính, thẻ giờ giao, lý do huỷ, thanh tiến độ phí nay là thẻ lõi mở rộng (SummaryDock · ScrollTabs · OptionCard · ReasonSheet · ThresholdProgress).

## 6. Dữ liệu & nội dung

- **Thời gian:** khoảng phút ở danh sách "25–50 phút"; **giờ đồng hồ khi đã đặt** "Tới lúc 23:15–23:40", "Giao trước 23:40"; sai số "(±10 phút)"; gọi xe "5 phút · 11:19" và số lớn "12 phút". "Hôm nay / Ngày mai" thay ngày khi gần.
- **Tiền:** `45.000đ` đủ số; phí 0 = "`0đ` ~~`15.000đ`~~"; "Đơn tối thiểu `120.000đ`"; giá ước "khoảng `85.000đ`"; lưu trú "6 đêm: ~~`6.958.000đ`~~ `4.871.000đ`". Tổng ghi "gồm phí & thuế".
- **Đánh giá:** "4,7 (5.000+)"; ô điểm "8,9 Tuyệt vời · 25 đánh giá".
- **Khoảng cách:** "4,6 km", "cách trung tâm 1,7 km". **Mã:** "Đơn #VOZDI", biển số "51F-123.45".
- **Nhãn:** Đang tìm tài xế · Đang xác nhận đơn · Đã có tài xế · Đang tới điểm đón · Đón sau 5 phút · Đã xác nhận (`success-ink` ✓) · Đã huỷ (`danger-ink`) · Đóng cửa · Mở lúc 10:00 · Hiện không khả dụng.
- **Chữ nút:** Đặt sau · Chọn <xe> · Xác nhận điểm đón · Thêm vào đơn · <giá> · Xem đơn · Chọn giờ giao · Xác nhận <giờ> · Đặt đơn · <tổng> · Ổn rồi / Sửa (5) · Chọn ngày · Chọn phòng · Đặt · Huỷ chuyến / Chờ tài xế · Đặt lại. Câu trấn an trên nút: "Bạn chưa bị trừ tiền", "Huỷ miễn phí tới 3 ngày trước".

## 7. Ngoại lệ có điều kiện với luật lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Sheet có ✕ / Huỷ; nấc vừa ~50% / lớn (qđ 8) | MapSheet thường trực 3 nấc (thấp 22–35% · giữa 50–72% · cao 82–95%), không ✕ | Sheet là nền của màn có bản đồ sống; bản đồ chừa ≥ 200 ở nấc giữa | 3/3 app gọi xe |
| Huy hiệu = chấm (qđ 3) | Số món trong tròn 28 trên thanh xem đơn | Thanh xem đơn / giỏ | qđ 3 (giỏ); 3/3 |
| Nút phá huỷ không là nút chính; 1 nút đặc (qđ 2) | Nút đỏ đặc "Huỷ chuyến" + nút xám đặc "Chờ tài xế" | Huỷ đơn / chuyến **đang chạy** | qđ 2; 1/1 gọi xe + trang trợ giúp giao đồ |
| Tiền rời hệ thống: không hoàn tác, an toàn đặt trước (qđ 4) | Cửa sổ "Sửa (5)": thẻ "Đang đặt đơn…" + "Ổn rồi" (đặc) + "Sửa (n)" (viền) đếm 5→0, hết giờ tự gửi | Đơn chưa chuyển tới quán; không thay bước tóm tắt phí trước đó | 1/4 app — **lựa chọn** |

## 8. Mẫu xấu

- Ô khung giờ hết để trống, không ghi giờ; nhãn nút không khớp bước.
- Khay thanh toán chồng 3 lớp (dùng thử thành viên + dải khuyến mãi + nút, ~190).
- Khay nổi không nền trên danh sách tuỳ chọn.
- Mỗi thẻ nhiều chip ưu đãi + giá gạch + "Chỉ còn 1"; "Giá cao hơn thường lệ" không kèm mức so sánh.
- Banner lặp ở thẻ nổi và sheet; nhãn ghim che tuyến.
- Hộp thoại "Bạn chắc chứ?" trước khi gọi xe / đặt đơn.

## 9. Chưa kiểm

Mọi dòng là **đề xuất**.

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Đánh giá sau dịch vụ | Sheet sau khi hoàn tất: sao 5 (lối một chạm) + chip lý do + tip tuỳ chọn; bỏ qua được |
| Thông báo đẩy / màn khoá; chặng cuối (đã tới, đã giao, trễ, thiếu món) | Cùng ETA + mốc hiện tại; thêm mốc vào StepTracker; trễ → banner giờ mới + "Cần trợ giúp?"; hoàn tất → biên nhận + đánh giá |
| Đổi lịch / huỷ đặt chỗ | Chip "Sửa" → Chọn thời gian với chênh giá hiện trước nút; huỷ → nêu số tiền hoàn trước khi bấm, nút đỏ đặc trong sheet |
| Đặt lịch dịch vụ (salon, khám, lớp) | Chọn người phục vụ (dòng avatar) → lưới khung giờ theo tuần → SlotHold → xác nhận + nhắc lịch |
| Nhóm tuỳ chọn có giới hạn; bấm thêm khi thiếu bắt buộc | Luật "Chọn tối đa 3" + đếm "2/3"; thiếu → cuộn tới nhóm + luật `danger-ink` (qđ 17) |
| Quán đóng / ngoài vùng / hết món ở danh sách | StoreCard `muted` + "Mở lúc 10:00" / "Ngoài vùng giao"; món hết `muted` không có + |
| Giữ chỗ hết giờ | Nhả chỗ, sheet "Hết thời gian giữ chỗ" + "Chọn lại giờ" |
| Địa chỉ Việt Nam | Số nhà · hẻm / ngõ · phường; tra cứu theo vị trí + ô tay luôn có (theo `ecom.md`) |

## 10. Tham chiếu

Mã chỉ mở được tới 2026-12-11; nội dung trên đã đủ để dựng màn không cần mở lại.

- **Trang chủ gọi xe:** `675033630/oth_8apcv` Bolt · Home Map · `529379082/oth_1en4k` Lyft · Home
- **Chọn vị trí:** `675033630/oth_sxapa` Bolt · Confirm Pickup Spot · `758103884/oth_356z0` foodpanda · Delivery Address Details
- **Chọn xe:** `675033630/oth_sip7u` Bolt · Select Ride · `368677368/oth_c77m4` Uber · Choose Ride Type
- **Danh sách:** `1451492388/oth_aovdm` Bolt Food · Store Directory · `367003839/oth_6dd5h` Booking.com · Property Search Results
- **Trang cửa hàng:** `943905271/oth_b3mld` Wolt · Restaurant Overview · `368677368/oth_8r6xy` Uber · Restaurant Details
- **Tuỳ chọn món:** `943905271/oth_wnkrm` Wolt · Food Item Details · `943905271/oth_ubqy5` Wolt · Customization Options
- **Giỏ + thanh toán:** `758103884/oth_xglpm` foodpanda · Shopping Cart · `943905271/oth_62zph` Wolt · Checkout
- **Chọn thời gian:** `368677368/oth_210xh` Uber · Schedule Ride Time · `367003839/oth_p1vue` Booking.com · Date Picker · `368677368/oth_jd7vx` Uber · Restaurant Reservation
- **Theo dõi:** `1451492388/oth_aw28x` Bolt Food · Order Tracking Map · `675033630/oth_2c0pv` Bolt · Driver En Route · `1437157286/oth_jjbt8` Yango · Courier En Route
- **Chi tiết chỗ ở:** `401626263/oth_2v8bv` Airbnb · Hotel Details · `367003839/oth_9r9ks` Booking.com · Property Details
- **Đã đặt / lịch sử:** `368677368/oth_0vem9` Uber · Reservation Confirmation · `1437157286/oth_2df3m` Yango · My Rides and Orders
