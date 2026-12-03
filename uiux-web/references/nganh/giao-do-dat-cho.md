# Gói ngành: Giao đồ / đặt chỗ (trên web: đặt chỗ)

Trạng thái: **Thử** cho nhánh đặt chỗ — Baymard (travel site UX, benchmark lưu trú 2026, tour), NN/g (date input, time-zone selectors, progressive disclosure, sneaking), FTC (quy định phí — Mỹ, tham khảo), WCAG 2.2 (2.2.1, 3.3.4, 3.3.7), Orbit (progressive disclosure — C, đọc repo; Itinerary / glossary — gián tiếp), eBay filtering (C). Nhánh lịch hẹn dịch vụ: **đề xuất** (danh sách khối ngành, E). Nhánh giao đồ / gọi xe: **chưa có nguồn web**, theo gói mobile cùng tên. Baymard chi tiết nằm sau paywall. Chụp đo 27/11: 6 site công khai (chủ 3, kết quả 4, chi tiết 3 — `nghien-cuu/do-san-pham-nganh-2711.md`) → thêm căn cứ D; chưa đủ Ổn định (cần dựng ≥ 3 trang đạt ≥ 80). Khổ 1440.

Đọc khi: người dùng đặt dịch vụ gắn **nơi chốn + thời điểm**. Giỏ + thanh toán dùng `ecom.md`, gói này thêm luật ngành.

## 1. Nhận diện + nhánh

Bề mặt: trang chủ, kết quả, chi tiết = **[mkt]**; đặt, thanh toán, quản lý đặt chỗ = **[app]**.

| Nhánh | Dấu hiệu | Trang trung tâm | Khác biệt |
|---|---|---|---|
| **A. Lưu trú** | Nơi đến + ngày nhận / trả + khách / phòng | Kết quả ↔ bản đồ; bảng hạng phòng | Giá tổng theo số đêm; chính sách huỷ mỗi gói giá |
| **B. Tour / vé / sự kiện** | Ngày + suất + số vé / ghế | Chi tiết tour; sơ đồ ghế | Điểm hẹn, thời lượng, giới hạn; giữ chỗ có giờ |
| **C. Lịch hẹn dịch vụ** (spa, salon, khám, sửa chữa) | Dịch vụ + nhân viên + khung giờ | Lưới khung giờ trống | Đổi / huỷ lịch; nhắc lịch |
| **D. Giao đồ / gọi xe** | Địa chỉ + món / điểm đón + theo dõi | Theo dõi đơn trên bản đồ | Web ít dùng — theo gói mobile |

## 2. Người dùng & việc chính

1. Nhập nơi đến + ngày + số khách ngay trang chủ.
2. Lọc / so sánh theo **giá tổng**, vị trí (bản đồ), đánh giá, tiện ích ngành.
3. Xem chi tiết: ảnh, vị trí trong bối cảnh, giá tổng, chính sách huỷ, thông tin bắt buộc (giờ, điểm hẹn, giới hạn).
4. Chọn hạng phòng / suất / ghế / khung giờ (thường có giữ chỗ có giờ).
5. Đặt + thanh toán, nhận xác nhận; sửa / huỷ trong hạn.

## 3. Điều hướng

- Header [mkt]: logo · loại dịch vụ (Lưu trú · Tour · Vé) · Đặt chỗ của tôi · tài khoản. Ô đặt chỗ **không** nằm trong header trang chủ — nó là nội dung chính (§4).
- Trang kết quả: ô đặt chỗ thu gọn dính đầu, bấm để sửa; tham số tìm nằm trong URL (chia sẻ, Back được — đo 27/11 · D: 3/4).
- Quản lý đặt chỗ: tra bằng mã đặt chỗ + email được, không bắt có tài khoản.

## 4. Trang chủ chốt

### Trang chủ · [mkt] → K13 (biến thể ô đặt chỗ)
- **BookingSearchBar** là khối chính **trên màn đầu** (1440 và 390): nơi đến (gợi ý) · ngày nhận–trả (**DateRangePicker**) · khách / phòng · nút Tìm → ưu đãi / điểm đến → tin cậy → footer.
- Ngày linh hoạt: lựa chọn chính trước; tuỳ chọn phụ (số đêm linh hoạt…) chỉ hiện sau khi bật chế độ đó (Orbit · C).

### Kết quả · [mkt] → **KHUÔN MỚI: Danh sách ↔ bản đồ**
- Ô tìm thu gọn → hàng lọc + sắp xếp + bật bản đồ → 1440: danh sách thẻ trái ~60% | bản đồ phải dính (**ResultsMapSplit**); 768 / 390: danh sách, nút "Bản đồ" đổi toàn khung.
- Thẻ: ảnh · tên · vị trí + khoảng cách · điểm + số đánh giá · **PriceTotalLine** · **CancellationPolicyBadge**.
- Lọc: chip loại hình / tiện ích áp ngay; **khoảng giá**, **vị trí / khoảng cách** áp bằng nút "Xem 86 chỗ ở" (16 §4). Lọc phụ ít dùng gom vào khối thu gọn có nhãn rõ, ô tìm chính luôn hiện; tuỳ chọn rất phức tạp → modal có cấu trúc (Orbit · C).

### Chi tiết lưu trú / tour · [mkt] → K18
- Ảnh → tên, điểm (liên kết đánh giá bên thứ ba nếu có) → vị trí trên bản đồ + khoảng cách tới điểm quan tâm → chọn ngày / khách (giữ từ tìm kiếm) → **RoomRateTable** → tiện ích → chính sách (nhận / trả, huỷ) → đánh giá.
- 1440: cột phải dính "Tổng 3 đêm … · Đặt" theo lựa chọn hiện tại.
- Tour: thời lượng + giờ bắt đầu → điểm hẹn (bản đồ) → yêu cầu / giới hạn (tuổi, thể lực) → mô tả đủ → chính sách huỷ.

### Lịch hẹn dịch vụ (nhánh C) · [app] → K6
- Dịch vụ (thời lượng + giá) → nhân viên ("Bất kỳ" mặc định) → dải ngày / tháng → **lưới khung giờ trống** (nút giờ, hết chỗ ẩn hoặc gạch + `aria-disabled`) → thông tin khách → Xem lại → Đặt.

### Đặt chỗ / thanh toán · [app] → K6
- 1440: form trái ~640 + **TripSummaryAside** dính phải (ngày, khách, phòng, giá tổng chia dòng); 390: tóm tắt thu gọn đầu trang.
- Thông tin khách: mỗi khách / hành khách một **thẻ mở rộng được**, tiêu đề thẻ = tên (thông tin quan trọng nhất), phần còn lại mở là thấy (Orbit · C) → thanh toán (theo `ecom.md`) → **Xem lại + điều khoản huỷ** → "Đặt · `4.350.000 ₫`". Có giữ chỗ: **HoldTimer** trên tóm tắt.

### Xác nhận / quản lý đặt chỗ · [app] → K2
- Mã đặt chỗ (chép được) → ngày giờ **theo giờ nơi đến, ghi rõ thành phố** → địa chỉ + bản đồ + chỉ đường → Sửa · Huỷ (hạn huỷ miễn phí bằng mốc ngày giờ cụ thể) → thêm vào lịch (.ics).

## 5. Luật kiểm được

Đã ở lõi, không chép: Xem lại trước khi đặt (→ 16 §1, WCAG 3.3.4) · không bắt gõ lại khách / hành khách đã nhập (→ 09, 3.3.7) · tải lại / thêm (→ 16 §5).

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Giữ chỗ có giờ: cảnh báo trước khi hết + "Gia hạn" dùng nhiều lần, hoặc đưa mọi bước có thể ra khỏi giai đoạn có giờ; hết giờ không xoá dữ liệu đã nhập | — | [app] | Sàn | WCAG 2.2.1 · A |
| Mọi nơi hiện giá: **giá tổng** gồm phí bắt buộc, nổi hơn giá / đêm; không nhãn mơ hồ "phí dịch vụ"; mở được chi tiết | — | [chung] | Sàn | FTC phí · C (Mỹ); NN/g sneaking · B; sai số liệu |
| Mỗi bước của luồng đặt chỉ có **một** hành động chính | 1 | [app] | Chuẩn | Orbit progressive disclosure · C; qđ 5 |
| Tuỳ chọn ẩn (lọc phụ, nâng cao, đếm khách) luôn **thấy là có**: nhãn / nút mở rõ, tóm tắt giá trị hiện tại | — | [chung] | Chuẩn | Orbit · C; NN/g progressive disclosure · B |
| Thuật ngữ nội bộ (segment, leg, sector) không ra giao diện khách; một từ thống nhất cho phần nhỏ nhất của chuyến (vd "chặng") | — | [chung] | Chuẩn | Orbit glossary (gián tiếp) · E; → 05 |
| Ô đặt chỗ là nội dung chính trang chủ, trên màn đầu, nút Tìm nổi | — | [mkt] | Chuẩn | Baymard: 99% người thử tìm ô này ngay · B; đo 27/11 · D (3/3) |
| Giá + ảnh có ngay trên thẻ kết quả, không bắt mở chi tiết | — | [mkt] | Chuẩn | Baymard travel · B; đo 27/11 · D (3/3) |
| Lọc đặc thù ngành: lưu trú (hạng sao, giường, loại phòng, tiện ích), nhà thuê (phòng ngủ / tắm, đỗ xe), tour (thời lượng, hợp gia đình, gồm bữa, độ khó, tuổi) | 5–10 loại | [mkt] | Chuẩn | Baymard: 40% site thiếu · B; đo 27/11 · D (4/4) |
| Chi tiết luôn có vị trí / điểm hẹn trên bản đồ + khoảng cách tới điểm quan tâm | — | [mkt] | Chuẩn | Baymard: 57% thiếu · B; đo 27/11 · D (3/3) |
| Tour ghi đủ: thời lượng, giờ bắt đầu, điểm hẹn, giới hạn, mô tả, chính sách huỷ | 6 trường | [mkt] | Chuẩn | Baymard: tới 83% thiếu · B |
| Điểm tổng hợp bên thứ ba bấm được tới đánh giá gốc | — | [mkt] | Hoàn thiện | Baymard: 85% không · B |
| Lịch khoảng ngày: 2 tháng cạnh nhau (desktop); tô khoảng; ngày đi / về khác kiểu; lưới **không nhảy** khi chọn; vô hiệu ngày quá khứ và cặp phi lý; nhãn "Hôm nay" | 2 tháng | [chung] | Chuẩn | NN/g date input · B |
| Luôn cho gõ ngày: chấp nhận `-` `.` `/` khoảng trắng, có / không số 0 đầu; ngày sai báo + gợi ý, không đoán | — | [chung] | Chuẩn | NN/g date input · B |
| Ít ngày còn chỗ → liệt kê ngày thay lịch | ≤ 10 ngày | [chung] | Chuẩn | NN/g date input · B |
| Lịch giá: so giá nhiều ngày / hạng phòng trên một trang để thử "nếu thì" | — | [mkt] | Hoàn thiện | NN/g progressive disclosure · B |
| Giờ ghi theo thành phố: "Hà Nội (GMT+7)"; bộ chọn múi giờ tự phát hiện + đổi được, sắp theo tên, có ô tìm | — | [app] | Chuẩn | NN/g time-zone selectors · B |
| Hạn huỷ miễn phí là mốc tuyệt đối ("đến 18:00 12/12, giờ Hà Nội"), không "24 giờ trước" | — | [chung] | Chuẩn | Baymard · B; WCAG 3.3.4 G164 |

## 6. Thành phần riêng

Lõi dùng ở đây: Combobox · DatePicker · Stepper (SL) · SidePanel · Map (nếu lõi có) (`thanh-phan.md`). Giỏ / thanh toán: `ecom.md`.

**BookingSearchBar** — nơi đến (combobox gợi ý: thành phố, khu, chỗ ở) · DateRangePicker · GuestRoomPicker · nút Tìm. 1440 một hàng; 390 xếp dọc, ô cao ≥ 44 (qđ 1). Bản thu gọn dính trên trang kết quả: "Đà Lạt · 12–15/12 · 2 khách ✎".

**DateRangePicker** — 2 tháng cạnh nhau (desktop), 1 tháng cuộn dọc (390); ô gõ tay song song; giá theo ngày tuỳ chọn; ngày hết chỗ gạch + `aria-disabled`; phím mũi tên đi ngày, PageUp/Down đổi tháng (APG date picker). Chọn ngày đi → focus sang ngày về, lưới đứng yên.

**GuestRoomPicker** — nút tóm tắt "2 người lớn · 1 trẻ · 1 phòng" mở **popover** (việc làm một lần trong luồng) chứa stepper Người lớn · Trẻ em (+ tuổi từng trẻ) · Phòng (Orbit · C).

**ResultsMapSplit** — danh sách ↔ bản đồ đồng bộ (hover / focus thẻ = nổi ghim; bấm ghim = cuộn tới thẻ); "Tìm trong vùng này" chỉ chạy khi bấm, không tự tải lại khi kéo bản đồ. Bản đồ không bắt buộc để đặt được (lối thay: danh sách + khoảng cách bằng chữ).

**PriceTotalLine** — "Tổng 3 đêm `4.350.000 ₫` · gồm phí" + nút mở chi tiết (giá × đêm, phí, thuế); giá / đêm là dòng phụ nhỏ hơn.

**RoomRateTable** — hàng = hạng phòng × gói giá; cột: giường · sức chứa · chính sách huỷ · bữa · giá tổng · chọn SL; chọn → cột tóm tắt cập nhật.

**CancellationPolicyBadge** — "Huỷ miễn phí đến 18:00 12/12 (giờ Hà Nội)"; không hoàn tiền → chữ rõ "Không hoàn tiền", không chỉ màu.

**HoldTimer** — "Giữ chỗ còn 09:45" + "Gia hạn"; cảnh báo ở 2 phút qua live region; hết giờ → thông báo + "Giữ lại" (dữ liệu đã nhập còn nguyên).

**TripSummaryAside** — dính cột phải checkout: ảnh nhỏ · tên · ngày · khách · giá tổng chia dòng · chính sách huỷ.

**ItineraryTimeline** (nhánh B vé nhiều chặng — **đề xuất E**, Orbit Itinerary đọc gián tiếp) — chuỗi chặng: điểm dừng (giờ + nơi) → nối (thời lượng, hãng / phương tiện, chờ nối chuyến) → điểm dừng; điểm dừng có trạng thái **đã huỷ** bằng chữ; chặng mở / thu chi tiết; chặng chỉ nhận focus khi bấm được.

**TimeSlotGrid** (nhánh C) — nút giờ theo buổi (Sáng · Chiều · Tối), radio group; hiện múi giờ khi khách khác múi giờ cơ sở.

**Icon nghiệp vụ** (Lucide; quy tắc dùng → 17): lịch đặt `calendar-days` · khách sạn `bed-double` · chuyến bay `plane` · địa điểm `map-pin` · bản đồ `map` · vé `ticket` · giờ `clock` · hành lý `luggage` · xe `car` · số khách `users` · huỷ miễn phí `calendar-x` · giữ chỗ `timer`.

## 7. Ngoại lệ có điều kiện với lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Hero [mkt] mang thông điệp chính ở màn đầu | Ô đặt chỗ thay hero làm khối chính | Site đặt chỗ / OTA / chuỗi khách sạn | Baymard 99% · B |
| Không đồng hồ đếm ngược | Đồng hồ giữ chỗ | Chỗ thật bị khoá cho người khác; có gia hạn hoặc tối thiểu bước trong giai đoạn giữ | WCAG 2.2.1 · A |
| Giá hiển thị gọn một số | Giá tổng + lối mở chi tiết; tổng nổi hơn giá / đêm | Lưu trú, vé | FTC · C |
| Bộ chọn ngày một tháng | Hai tháng cạnh nhau | Chọn khoảng ngày trên desktop | NN/g · B |

## 8. Lỗi hay gặp

- Ô đặt chỗ dưới hero / băng chuyền, phải cuộn mới thấy.
- Giá / đêm trên danh sách, bước cuối mới cộng phí dọn dẹp, phí dịch vụ.
- Lịch nhảy vị trí sau khi chọn ngày đi → bấm nhầm ngày về.
- Chỉ lọc giá + sao; không lọc giường / tiện ích.
- Tour không có điểm hẹn trên bản đồ, không chính sách huỷ.
- Giờ không ghi múi giờ; "huỷ miễn phí 24 giờ trước" không có mốc cụ thể.
- Bản đồ tự tải lại kết quả mỗi lần kéo, danh sách nhảy.
- Bước đặt có 2–3 nút chính; ô số khách bày sẵn 3 stepper chiếm chỗ.

## 9. Chưa kiểm

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Quy định giá tổng tại Việt Nam | Coi là luật B + C tham khảo; chưa tra luật nội địa; FTC chưa xác minh hiệu lực sau 05/2025 |
| Nhánh C lịch hẹn | Theo danh sách khối ngành (dải lịch, lưới giờ, chọn dịch vụ + nhân viên, tóm tắt, nhắc lịch, đổi / huỷ) — E |
| Nhánh D giao đồ / gọi xe trên web | Theo gói mobile `giao-do-dat-cho.md`; theo dõi đơn = StepTracker + bản đồ, cập nhật không đẩy nội dung (WCAG 2.2.2) |
| Sơ đồ chọn ghế (chưa có nguồn C: Orbit không có, Backpack không đọc được) | Lưới ghế là nút có tên ("Hàng C ghế 12, còn trống, `350.000 ₫`"); lối thay: chọn "Ghế tốt nhất còn lại" (WCAG 2.5.7 nếu kéo) |
| Hành lý, bảng giá chi tiết vé | Theo Orbit (C, chung): thứ người dùng cần so sánh / hành động luôn tới được; bảng giá = PriceTotalLine mở chi tiết |
| Giá động / tăng giá theo giờ | Không thông báo khan hiếm nếu không có dữ liệu thật (ecom §5) |
| Giá tổng nổi hơn giá / đêm (Sàn) — đo 27/11: 1/4 làm đủ; 2 site lớn hiện "mỗi đêm, trước thuế và phí" nổi nhất hoặc tách "+ thuế và phí", 1 site lọc theo giá / đêm chưa thuế | Giữ Sàn (FTC · C, NN/g · B; thực tế sai không thành căn cứ); lọc giá theo đêm chấp nhận được nếu thẻ vẫn hiện tổng gồm phí |
| ResultsMapSplit ở 1440 — đo 27/11: 1/4 (chia ~53 / 47, không 60 / 40); 3 site dùng cột lọc trái ~265 + danh sách, bản đồ là ô nhỏ / nút mở toàn khung hoặc trang riêng | Chia khung khi bản đồ là tiêu chí chính (nhà thuê); khách sạn nhiều bộ lọc → cột lọc trái + nút "Bản đồ"; chưa thành luật |
| Ô đặt chỗ thu gọn dính đầu trang kết quả — đo 27/11: 1/3 (2 site để thanh đầy đủ, không dính) | Giữ đề xuất §3 |
| Hạn huỷ có giờ + thành phố — đo 27/11: 2/2 site ghi mốc **ngày** tuyệt đối, 0/2 ghi giờ / múi giờ | Giữ luật (Baymard · B; WCAG G164); mốc ngày là mức tối thiểu đã thấy |

## 10. Tham chiếu

- Tài liệu: Baymard (travel site UX best practices, travel accommodations UX benchmark 2026) · NN/g (date input, time-zone selectors, progressive disclosure, sneaking) · FTC Rule on Unfair or Deceptive Fees FAQ · WCAG 2.2 (2.2.1, 3.3.4, 3.3.7) · APG date picker dialog · Orbit (progressive disclosure; Itinerary, glossary — gián tiếp) · eBay filtering patterns. URL: `nghien-cuu/tl-goi-nganh.md` §Đặt chỗ, `tl-ds-nganh-khach-hang.md` §4.
- Đã chụp đo 27/11 (1440, công khai — `nghien-cuu/do-san-pham-nganh-2711.md`): Booking.com (chủ, kết quả, chi tiết), Airbnb (chủ, kết quả, chi tiết), Agoda (chủ, chi tiết), Trip.com (kết quả), iVIVU (kết quả). Bị chặn: Traveloka, Klook; Trip.com chi tiết đòi đăng nhập.
- Sản phẩm để xem mẫu (chưa chụp đo): GetYourGuide, Calendly.
