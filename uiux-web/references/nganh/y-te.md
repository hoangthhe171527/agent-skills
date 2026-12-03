# Gói ngành: Y tế

Trạng thái: **Nháp** — NHS Service Manual + Design System, NHS CUI (bản lưu trữ, đã rút 2019 — chỉ giữ luật an toàn), ISMP 2025, NIST IR 7804, HL7 FHIR R5 + SMART (C); AHRQ PSNet, NN/g, JMIR (B); WCAG 2.2, Nghị định 13/2023 (A — chưa đối chiếu văn bản gốc). **Telemedicine: E.** Chưa có nguồn Bộ Y tế. Chụp đo 27/11: 5 site công khai (bài sức khoẻ, đặt lịch); lõi lâm sàng / cổng bệnh nhân chưa đo được vì cần đăng nhập — giữ Nháp (`nghien-cuu/do-san-pham-nganh-2711.md`). Khổ 1440 (lâm sàng) · 390 (cổng bệnh nhân).

Luật **[ATNB]** (an toàn người bệnh: định danh, thuốc, dị ứng, kết quả xét nghiệm) là **Sàn dù bậc C** (qđ 34c). Đọc khi: dựng trang cho nhân viên y tế, cổng bệnh nhân, quản trị phòng khám / bệnh viện, khám từ xa. Bài thông tin sức khoẻ → K17 + luật nội dung §5.

## 1. Nhận diện + nhánh

| Nhánh | Dấu hiệu | Trang trung tâm | Khác biệt |
|---|---|---|---|
| **A. Lâm sàng** (EHR / HIS) | Bệnh nhân theo khoa / buồng; y lệnh, kê đơn, ghi chú | Hồ sơ một bệnh nhân (banner + tab) | Rủi ro nhầm bệnh nhân / liều; cảnh báo hỗ trợ quyết định |
| **B. Cổng bệnh nhân** | Lịch hẹn, kết quả, thuốc, nhắn đội chăm sóc, người nhà | Tổng quan "việc cần làm" | Người dùng có tuổi, lo lắng; 78/93 lượt dùng trên điện thoại (NN/g) |
| **C. Quản trị** | Tiếp đón, lịch bác sĩ, viện phí, BHYT | Hàng đợi tiếp đón, lịch | Tìm trùng / gộp hồ sơ; viện phí → `erp-b2b` + `fintech` |
| **D. Telemedicine** (E) | Kiểm thiết bị, phòng chờ, cuộc gọi | Phòng chờ + cuộc gọi | Lối dự phòng khi video hỏng |

## 2. Người dùng & việc chính

- **A** bác sĩ, điều dưỡng, dược sĩ: mở đúng bệnh nhân + xác nhận danh tính → xem dị ứng / thuốc / kết quả bất thường → ra y lệnh, xử lý cảnh báo → ghi chép, ký. Trang đầu: **bệnh nhân của tôi hôm nay** + cờ việc.
- **B** người bệnh, người nhà được uỷ quyền: đặt / đổi lịch → hiểu kết quả → nhắn tin → tái cấp thuốc → giấy tờ, thanh toán. Trang đầu (K4 biến thể): **lịch hẹn sắp tới** (thứ + ngày giờ tuyệt đối · bác sĩ · nơi / video · chuẩn bị gì · Đổi / Huỷ) + việc cần làm.
- **C** lễ tân, thu ngân: tiếp đón, phát hiện hồ sơ trùng, xếp lịch, viện phí.

## 3. Điều hướng

- **A**: sidebar Bệnh nhân của tôi · Lịch khám · Kết quả chờ xem · Y lệnh chờ ký (huy hiệu **số**). Mở bệnh nhân → PatientBanner + tab route (Tổng quan · Thuốc · Kết quả · Ghi chú · Lịch sử).
- **B**: Tổng quan · Lịch hẹn · Kết quả · Thuốc · Tin nhắn · Tài khoản; bộ chọn hồ sơ (tôi / con / bố) đầu trang, luôn thấy **đang xem hồ sơ của ai**; quyền người nhà theo phạm vi + có hạn (E).
- Chế độ chỉ xem / đào tạo / demo: dải bền ở shell.

## 4. Trang chủ chốt

### Danh sách bệnh nhân · [app] → K1
- Tìm tên / mã / ngày sinh → bảng: Họ tên · Ngày sinh (tuổi) · Mã · Buồng-giường · Cờ việc (chữ + icon) · Bác sĩ; nhãn "Tên trùng" trên dòng. **Không** banner ở trang này.

### Thanh định danh bệnh nhân · [app] → **KHUÔN MỚI của gói: PatientBanner**
```
▭ [Vùng 1: toàn ngang, dưới topbar, cố định — không cuộn đi, không bị panel / modal che]
    NGUYỄN Văn An (Ông) · Sinh 05/01/1958 (68 tuổi) · Giới Nam · Mã BN 0012345 · BHYT …
    [Dị ứng: penicilin — phát ban]                        ← nhánh A luôn hiện
▭ (Vùng 2 thu mặc định: địa chỉ · liên hệ · người nhà · nguy cơ · dị ứng đầy đủ)
```
- Mọi trang thuộc một bệnh nhân; `h1` = tên trang. 390: họ, tên, ngày sinh, mã luôn hiện, tên ≤ 2 dòng, không cắt. Ứng dụng nhúng SMART: đọc `need_patient_banner`.

### Hồ sơ · Kê đơn · [app] → K2 / K3 + PatientBanner
- Tổng quan: dị ứng · vấn đề · thuốc hiện tại (5 dòng) · kết quả mới / bất thường · lịch hẹn. Kê đơn: tìm thuốc → liều · đơn vị · đường · tần suất · thời gian · chỉ định | cột phải dính: dị ứng + cân nặng (ngày cân) + tương tác → Xem lại → Ký (chân dính, qđ 22a).

### Danh sách thuốc · [app] → **KHUÔN MỚI của gói** (tab của K2)
```
▭ [Hiện tại | Đã ngừng] · Nhóm theo ▾ · ("3 thuốc ngừng trong 7 ngày qua")
↓ [Thuốc = MedicationLine (cột rộng nhất) · Trạng thái (đậm, ≤ 2 từ) · Bắt đầu · (Ngừng) · Người kê]
```
- Trạng thái: Đang dùng · Chưa bắt đầu · Tạm ngừng (nổi bật) · Hoàn thành · Đã ngừng; mới nhất trước; không cuộn ngang. 390: mỗi thuốc một khối nhiều dòng.

### Kết quả xét nghiệm · [app] → **KHUÔN MỚI của gói: Kết quả có khoảng tham chiếu**
```
A: [Lọc nhóm · ngày · chỉ bất thường] → [Xét nghiệm · Kết quả · Đơn vị · Khoảng tham chiếu · Cờ · Lấy mẫu lúc · Trạng thái]
     Kali   6,1   mmol/L   3,5–5,1   H ▲ Cao   12/11/2026 07:40   Chính thức      (+ xu hướng: line + dải tham chiếu + ChartTable)
B: [Tên dễ hiểu (tên y khoa) · giá trị + đơn vị · thanh số có dải bình thường · 1 câu nghĩa là gì · ai giải thích]
```
- HH / LL lên đầu kèm chữ "Nguy hiểm"; khoảng phụ thuộc tuổi / giới ghi rõ áp cho ai; không có giá trị → lý do.

### Đặt lịch khám · [app] → **KHUÔN MỚI của gói: Đặt lịch theo lịch trống** (K6 rút gọn)
- Chuyên khoa → bác sĩ hoặc "Bất kỳ ai sớm nhất" → dải tuần + **nút giờ trống** ("Thứ Ba, 02/12/2026 · 09:30") → tại phòng khám / video → **Xem lại** (ai · khi nào · ở đâu · chuẩn bị gì · chi phí / BHYT) → Xác nhận + thêm vào lịch. Chọn giờ theo nhánh lịch hẹn của `giao-do-dat-cho`.

### Nhắn tin · Telemedicine · Tiếp đón
- Nhắn đội chăm sóc → K7 2 khung; đầu luồng "Không dùng cho cấp cứu — gọi 115" + thời gian trả lời dự kiến.
- Telemedicine (E): kiểm camera / micro / mạng → phòng chờ ("Bác sĩ vào lúc ~09:35") → cuộc gọi (phía bác sĩ có banner) → tóm tắt; lối gọi điện khi video hỏng + người thật để hỏi (COGA).
- Tiếp đón → K1: tìm bằng ≥ 2 trường, gợi ý hồ sơ trùng trước khi tạo; lịch bác sĩ → K9.

## 5. Luật kiểm được

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| **[ATNB]** Mọi màn của một bệnh nhân có PatientBanner ở đỉnh, cố định, không bị che; ≥ 2 định danh (họ tên + ngày sinh + mã) | ≥ 2 | [app] | Sàn | ISMP #37 · NIST 1A.1 · CUI |
| **[ATNB]** Banner theo thứ tự tên → ngày sinh (tuổi) → giới → mã; thứ tự Tab trùng | 4 | [app] | Sàn | CUI PAB-0016 |
| **[ATNB]** Không banner ở màn nhiều bệnh nhân; một hồ sơ ở chế độ nhập, hồ sơ thứ hai chỉ xem + cảnh báo; tên trùng / sinh đôi đánh dấu trước khi chọn; ứng dụng tích hợp không giữ định danh bệnh nhân trước | 1 | [app] | Sàn | ISMP #38 · NIST 1A.2/1A.4/1A.7 |
| **[ATNB]** Người đã mất: banner khác cả màu lẫn hoa văn + "Mất <ngày>"; thiếu định danh ghi "Không rõ" / "Chưa ghi", không "?" / "–" | — | [chung] | Sàn | CUI PAB · WCAG 1.4.1 |
| **[ATNB]** Tên bệnh nhân, tên thuốc, liều không cắt "…"; xuống dòng giữa thuộc tính; liều không rơi xuống dòng sau tên + hàm lượng | 0 cắt | [chung] | Sàn | CUI MEDi-012 · ISMP #4, #19 |
| **[ATNB]** Liều: 0 đầu khi < 1, không 0 thừa, số cách đơn vị một dấu cách, ≥ 1.000 đổi đơn vị; một hệ đơn vị (SI) toàn sản phẩm | `0,5 mg` · `1 mg` · `250 mg` | [chung] | Sàn | ISMP · CUI MEDi-014–016 · NIST 1E · qđ 34c |
| **[ATNB]** Không viết tắt tên thuốc; "đơn vị" (không U / IU), `mcg` (không µg), `mL` (không cc); không `@ > < / &` trong dòng thuốc | — | [chung] | Sàn | ISMP 2025 · CUI MEDi-022 |
| **[ATNB]** Tìm thuốc thấy cùng lúc tên + hàm lượng + dạng; hàm lượng xếp theo giá trị (1, 2, 10, 20); tall man (ISMP 2025) cho cặp tên giống | — | [app] | Sàn (màn kê / phát) / Chuẩn | ISMP #5, #15, #16 · qđ 34c |
| **[ATNB]** Y lệnh đủ thuốc · hàm lượng · liều · tần suất · đường dùng · chỉ định; không kê chỉ bằng số viên; khoảng liều tách y lệnh | 6 | [app] | Sàn | ISMP #22, #23 |
| **[ATNB]** Liều theo kg / m²: ô liều-theo-cân + tổng liều hệ thống tính; liều bất thường → cảnh báo kèm khoảng thường dùng; cân kg, cao cm, có ngày đo | — | [app] | Sàn | ISMP #21, #35 · NIST 1B.2–1B.4 |
| **[ATNB]** Không cắt số im lặng (gõ 10000 lưu 100); làm tròn / đổi độ chính xác hiện trước khi lưu | 0 | [chung] | Sàn | NIST 1C.8, 1C.9 |
| **[ATNB]** Dị ứng ở vị trí cố định, thấy trước và trong khi kê / duyệt / cho thuốc | — | [app] | Sàn | ISMP #34 |
| **[ATNB]** 4 trạng thái dị ứng: Có · Không có đã biết (người ghi + ngày) · Chưa ghi · Không tải được; rỗng ≠ "không dị ứng"; chất không được cảnh báo tự động kiểm → ghi rõ | 4 | [chung] | Sàn | CUI PAB-0064, ADR · FHIR |
| **[ATNB]** Kết quả: giá trị + đơn vị + khoảng tham chiếu + cờ chữ / ký hiệu (H, L, HH, LL), màu chỉ phụ; giữ `<` `>` và độ chính xác; trạng thái (sơ bộ · chính thức · đã sửa · nhập nhầm) + giờ lấy mẫu | `< 0,01` · 0,010 ≠ 0,01 | [chung] | Sàn | FHIR Observation · WCAG 1.4.1 |
| **[ATNB]** Liều phức tạp (giảm dần) hiện thẳng, không giấu sau ô bấm; đổi / ngừng thuốc cập nhật mọi chỗ hiển thị | 0 bấm thêm | [chung] | Sàn | NIST 1C.2, 1D.1 |
| **[ATNB]** Gộp hồ sơ nói rõ dữ liệu bị ghi đè + hoàn tác + truy vết; không ghép hồ sơ chỉ bằng một mã | ≥ 2 trường | [app] | Sàn | NIST 1A.8 · NHS number |
| Chế độ chỉ xem / demo / đào tạo hiện rõ; tài khoản thử tách khỏi bệnh nhân thật | — | [app] | Sàn | NIST 1B.7, 1B.8 |
| Ngày giờ lâm sàng `dd/mm/yyyy HH:mm` cố định (không theo locale máy), 24h; đa ngôn ngữ / chia sẻ quốc tế → tháng chữ `05 Thg 1 2009`; tương đối chỉ đi kèm | `05/01/2026 09:43` | [chung] | Sàn | CUI date-time · qđ 34c |
| Ngày sinh: 3 ô trong `fieldset` + `legend`, `autocomplete` `bday-*`, `inputmode="numeric"`, không tự nhảy ô | 3 ô | [chung] | Sàn | WCAG 1.3.5 · NHS date input |
| Cảnh báo phân tầng: chỉ nguy cơ cao chặn (lý do bắt buộc khi bỏ qua); trung bình = dải trong trang; thấp = icon + chữ | bỏ qua > 90% | [app] | Chuẩn | AHRQ PSNet · B |
| Cảnh báo viết khẳng định ("Chỉ tiêm tĩnh mạch"); không câu hỏi phủ định | — | [chung] | Chuẩn | ISMP #28 · NIST 1E.6 |
| Thẻ chăm sóc 3 mức: tiêu đề là hành động ("Gọi 115 nếu:") + chữ ẩn "Khẩn:"; ≤ 2 hộp cảnh báo mỗi trang | 3 · ≤ 2 | [chung] | Sàn (tiêu đề + chữ ẩn) / Chuẩn | NHS care cards · WCAG 1.4.1 |
| Danh sách "không nên": mỗi mục bắt đầu bằng "Không …" (đọc riêng vẫn đúng nghĩa) | — | [chung] | Sàn | NHS do and don't |
| Nội dung cho bệnh nhân: câu ngắn — tiếng Anh ≤ 20 từ; **tiếng Việt ≤ 28 âm tiết** (đếm theo dấu cách ra âm tiết, không ra từ — §9); đoạn ≤ 3 câu; từ thường trước + thuật ngữ trong ngoặc; rủi ro "1 trên 7 người", không % | EN 20 từ · VI 28 âm tiết · 3 câu | [chung] | Chuẩn | NHS content · C (EN); ngưỡng VI · E |
| Kết quả cho bệnh nhân: không tô đỏ cả ô cho lệch nhẹ; thanh số có dải bình thường + vạch "mức bác sĩ bắt đầu lo" | — | [app] | Hoàn thiện | JMIR · B |
| Màn thu thập / đồng ý nói rõ đây là dữ liệu sức khoẻ (nhạy cảm), mục đích, ai xem | — | [chung] | Sàn | Nghị định 13/2023 · A |
| Đẩy / SMS / email chỉ nội dung chung ("Bạn có kết quả mới"); chi tiết sau đăng nhập | 0 dữ liệu bệnh trên màn khoá | [chung] | Sàn | Nghị định 13/2023 · A |
| Nhân viên không lâm sàng không thấy dị ứng / chẩn đoán ở banner | — | [app] | Sàn | CUI PAB-0008 · NIST 1E.7 |
| Tự đăng xuất khi rảnh + cảnh báo gia hạn (→ 16 §12); máy dùng chung không "Ghi nhớ tôi" | — | [app] | Chuẩn | CMS idle timeout |

## 6. Thành phần riêng

**PatientBanner** — §4; họ HOA, tên hoa đầu (`NGUYỄN Văn An`; cơ sở quy định HOA toàn bộ thì theo); nhãn ngắn không dấu hai chấm ("Sinh", "Mã BN"), giá trị đậm hơn nhãn; không ảnh; vùng 2 là disclosure; banner là `region` "Thông tin bệnh nhân".

**MedicationLine** — hoạt chất (thường, đậm) → (biệt dược, hoa chữ đầu) → hàm lượng → dạng → "LIỀU" + liều đậm → tốc độ → thời gian → đường dùng → tần suất; ngăn " — "; cách dòng trong một thuốc 120–140%, giữa hai thuốc ≥ 100%.

**AllergyBlock** — 4 trạng thái; chất trái, phản ứng phải (1–2 từ); sắp A→Z; nguy cơ (thấp / cao / không đánh giá được) tách khỏi mức nặng phản ứng đã xảy ra.

**LabResultRow · ResultNumberLine** — H / L `warning-ink` + chữ, HH / LL `danger-ink` + "Nguy hiểm", N không tô; thẻ bệnh nhân có thanh số (dải bình thường, vạch lo ngại, điểm giá trị có nhãn).

**SlotPicker** — dải tuần (ngày còn trống có số khung) + nút giờ trống (`radio` nhóm theo buổi); hết chỗ → "Ngày gần nhất còn trống: …".

**CareCard** — 3 mức, tiêu đề hành động, chữ ẩn mức; thẻ cấp cứu không chứa link khác.

**Icon nghiệp vụ** (Lucide; quy tắc dùng → 17): bệnh nhân `user-round` · hồ sơ `clipboard-list` · thuốc `pill` · dị ứng `triangle-exclamation-point` (`triangle-alert`) · xét nghiệm `flask-conical` · sinh hiệu `heart-pulse` · lịch khám `calendar-check` · bác sĩ `stethoscope` · khám từ xa `video` · cấp cứu `siren` · BHYT `id-card`.

## 7. Ngoại lệ có điều kiện với lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| K2: `h1` = tên đối tượng | Danh tính ở banner; `h1` = tên trang | Trang thuộc một bệnh nhân | CUI · ISMP #37 |
| "…" khi có lối xem đủ (qđ 26) | Không cắt tên bệnh nhân / thuốc / liều kể cả có tooltip | Dữ liệu lâm sàng | CUI MEDi-012 · NIST 1C.1 |
| Hàng bảng 32 / 40 / 48 (qđ 9) | Dòng thuốc cao theo nội dung | Danh sách thuốc, bảng cho thuốc | CUI MEDi-036 |
| Thời gian tương đối (Timeline) | Thời điểm lâm sàng luôn tuyệt đối | Kết quả, cho thuốc, ghi chú | CUI date-time |
| Trống một câu (08) | Dị ứng 4 trạng thái có người ghi + ngày | Khối dị ứng | CUI PAB-0064 |
| Ít hộp thoại chặn (16 §1) | Hộp thoại chặn có lý do bắt buộc khi bỏ qua | Chỉ cảnh báo nguy cơ cao | AHRQ PSNet |
| Thông báo nêu nội dung (16 §14) | Đẩy / SMS / email chỉ nội dung chung | Thông báo chứa dữ liệu sức khoẻ | Nghị định 13/2023 |

## 8. Lỗi hay gặp

- Banner cuộn đi / bị panel che lúc ký y lệnh; ảnh bệnh nhân trên banner.
- Dị ứng rỗng hiện như "không dị ứng"; "Không dị ứng" không ghi ai xác nhận.
- `1.0 mg` (đọc thành 10 mg), `.5 mg`, `10U`; tên thuốc cắt "metFORM…"; hàm lượng xếp 1, 10, 2, 20 mg.
- Kết quả chỉ tô đỏ, mất dấu `<`, làm tròn 0,010 → 0,01; giờ trả kết quả thay giờ lấy mẫu.
- Mọi tương tác thuốc đều bật hộp thoại chặn → bỏ qua theo phản xạ.
- Thông báo đẩy lộ tên xét nghiệm trên màn khoá; tự đăng xuất không cảnh báo, mất form.

## 9. Chưa kiểm

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| NHS CUI đã rút; bảng viết tắt ISMP chưa đọc tận gốc | Giữ luật an toàn; mục viết tắt đã xác nhận qua Joint Commission FAQ (`U`, `IU`, `QD`) |
| Mã BHXH / BHYT Việt Nam (10 số / 15 ký tự; căn cước 12 số) | Ô nhận cả hai dạng, lấy 10 số cuối (E); đối chiếu văn bản BHXH trước khi viết luật ô nhập |
| Viết hoa biệt dược (CUI vs ISMP 2025) · tên dài trên 390 | Theo ISMP 2025 · tối đa 2 dòng, không cắt |
| Thời hạn tự đăng xuất | Lâm sàng 15 phút, cổng bệnh nhân 30 phút, cảnh báo trước 2 phút (E) |
| Màu cờ H / HH; chữ 7:1 (AAA) cho người cao tuổi; telemedicine; quyền người nhà; nhi khoa; nguồn Bộ Y tế | Ánh xạ token §6, 7:1 (Hoàn thiện, nhánh B), khuôn telemedicine đều là E |
| Ngưỡng câu tiếng Việt 28 âm tiết (E) — đo 27/11: 2 site tiếng Anh đạt "≤ 20 từ" (86–88% câu, 86–100% đoạn ≤ 3 câu); 1 site tiếng Việt câu TB 24 **âm tiết** (đếm theo dấu cách) | Lý do: từ tiếng Việt TB ~1,3–1,5 âm tiết (nhiều từ ghép 2 âm tiết) → 20 từ ≈ 26–30 âm tiết; lấy 28. Đo lại khi có hướng dẫn nội dung y tế tiếng Việt hoặc bộ tách từ |
| Ngày sinh 3 ô — đo 27/11: 1 bệnh viện VN dùng 1 ô `type=date`, không `autocomplete` | Giữ Sàn (WCAG 1.3.5 · A; NHS); một quan sát, không bác |
| Màn đặt lịch nói rõ dữ liệu sức khoẻ — đo 27/11: 1 bệnh viện VN có ô đồng ý "xử lý dữ liệu cá nhân" nhưng không nêu riêng dữ liệu sức khoẻ | Giữ Sàn (Nghị định 13/2023) |

## 10. Tham chiếu

- Tài liệu: NHS Service Manual + Design System · NHS CUI ISB 1500–1508 (lưu trữ) · NWIS · ISMP Electronic Guidelines 2025 · Joint Commission do-not-use · NIST IR 7804 · AHRQ PSNet · HL7 FHIR R5 · SMART App Launch · CMS Design System · USWDS · W3C COGA · WCAG 2.2 · NN/g healthcare · JMIR (Zikmund-Fisher) · Nghị định 13/2023/NĐ-CP · QĐ 1666/QĐ-BHXH. URL: `nghien-cuu/tl-y-te.md`.
- Đã chụp đo 27/11 (trang công khai — `nghien-cuu/do-san-pham-nganh-2711.md`): NHS website (bài bệnh), Mayo Clinic (bài bệnh), Hello Bacsi (bài bệnh), Vinmec (đặt lịch), Tâm Anh (đặt lịch).
- Sản phẩm để xem mẫu (chưa chụp đo — cần đăng nhập): Epic MyChart, NHS App, Oracle Health, Doctolib, Jio Health.
