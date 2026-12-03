# Tài liệu: y tế / sức khoẻ

Người làm: nhánh nghiên cứu "gói y tế" · 2026-11-27 · ~34 trang / tài liệu đã đọc: NHS Service Manual + Design System, NHS CUI (bản lưu trữ), NWIS mobile app standards, HL7 FHIR R5 (Observation, AllergyIntolerance, Dosage, Quantity), SMART App Launch, ISMP Guidelines for Safe Electronic Communication of Medication Information (2025), NIST IR 7804 (EHR Usability Protocol), AHRQ PSNet, CMS Design System, USWDS, W3C WAI (older users, COGA), NN/g, HHS, văn bản Việt Nam (Nghị định 13/2023, QĐ 1666/QĐ-BHXH).
Mục đích: nguồn thô để làm sạch thành `uiux-web/references/nganh/y-te.md` và `uiux-app-mobile/references/nganh/y-te.md` (nhánh lâm sàng / cổng bệnh nhân). Gói mobile `suc-khoe.md` (thể dục, calo, thói quen) đã có ghi thô ở `uiux-app-mobile/nghien-cuu/suc-khoe.md` — tài liệu này **không lặp** phần đó, chỉ thêm phần y tế lâm sàng / bệnh nhân.

**Bậc bằng chứng** (theo `_quyet-dinh-gop.md`): A = WCAG 2.2 / luật bắt buộc · B = nghiên cứu có đo (NN/g, thử nghiệm công bố) · C = hướng dẫn chính thức (NHS, CMS, USWDS, ISMP, NIST, HL7, NHS CUI) · D = quy ước ≥ 3 nguồn · E = một nguồn / suy luận.
**Mức đề xuất**: Sàn = an toàn người bệnh, sai số liệu, trợ năng A/AA · Chuẩn · Hoàn thiện. Luật an toàn người bệnh đánh dấu **[ATNB]**.
**Nền tảng**: web / mobile / chung.

Ghi chú nguồn: NHS CUI (bộ chuẩn ISB 1500–1508: Patient Banner, Medication Line, Date/Time display…) đã bị NHS Digital **rút** năm 2019 nhưng vẫn là bộ quy tắc giao diện lâm sàng chi tiết nhất công khai; NHS Digital nói sẽ giữ lại "những phần còn liên quan tới an toàn người bệnh". Đọc qua bản lưu trữ pacharanero.github.io/nhs-cui. Trang ISMP gốc chuyển về ECRI; bảng "error-prone abbreviations" không tải được (trang chỉ còn khung) → dùng bản PDF *Electronic Guidelines 2025*. Trang Joint Commission trả 403. Trang NHS "date of birth pattern" và "medicines… medical terms" trả 404 → thay bằng NHS date input + GOV.UK / USWDS. Bài PMC bị chặn bằng màn kiểm trình duyệt → lấy số từ tóm tắt JMIR qua tìm kiếm.

---

## Tóm tắt

1. **Định danh người bệnh là luật số một.** Mọi màn lâm sàng có thanh định danh cố định trên đầu (họ tên + ngày sinh + mã), **không cuộn đi**, không che, không hiện trên màn nhiều bệnh nhân; ≥ 2 định danh (ISMP #37, NIST 1A.1), NWIS mobile đòi 3.
2. **Không cắt chữ ở dữ liệu lâm sàng**: tên thuốc, liều, tên bệnh nhân — xuống dòng, không "…" (CUI MEDi-012/025, MPB-0054, NIST 1C.1, ISMP #4/#19).
3. **Số liệu thuốc**: có số 0 đứng đầu (`0,5 mg`), không số 0 thừa sau dấu thập phân (`1 mg`, không `1,0 mg`), không viết tắt tên thuốc, đơn vị viết rõ (`đơn vị`, không `U`/`IU`), cân nặng chỉ kg, chiều cao chỉ cm.
4. **Trạng thái "không có" phải nói rõ loại không có**: "Không có dị ứng đã biết" ≠ "Chưa ghi dị ứng" ≠ "Không tải được dị ứng" (CUI PAB-0064, ADR-0051/0054; FHIR). Danh sách rỗng **không** được hiển thị như "không dị ứng".
5. **Kết quả xét nghiệm**: giá trị + đơn vị + khoảng tham chiếu + cờ bất thường bằng **chữ / ký hiệu** (H, L, HH, LL), không chỉ màu; giữ dấu so sánh `<`, `>`; giữ độ chính xác; ghi trạng thái (sơ bộ / chính thức / đã sửa) và giờ lấy mẫu.
6. **Cảnh báo phân tầng**: chỉ cảnh báo nguy cơ cao mới chặn (interruptive); tỉ lệ bỏ qua cảnh báo trong EHR thường > 90% (AHRQ). Bệnh nhân: thẻ chăm sóc 3 mức (không khẩn / khẩn / cấp cứu) có tiêu đề là hành động; ≤ 2 hộp cảnh báo mỗi trang (NHS).
7. **Viết cho người có hiểu biết sức khoẻ thấp**: > 4/10 người lớn khó hiểu nội dung sức khoẻ, > 6/10 khi có số liệu (NHS); đích mức đọc 9–11 tuổi, câu ≤ 20 từ, đoạn ≤ 3 câu; "1 trên 7 người" thay "14,3%".
8. **Quyền riêng tư**: dữ liệu sức khoẻ là dữ liệu cá nhân **nhạy cảm** (Nghị định 13/2023); thông báo đẩy / SMS không chứa nội dung bệnh; tự khoá theo thời gian có cảnh báo gia hạn; phân quyền theo vai (nhân viên hành chính không thấy dị ứng / chẩn đoán).

---

## Nhánh trong ngành

| Nhánh | Dấu hiệu nhận ra | Trang trung tâm | Khác biệt chính |
|---|---|---|---|
| **A. Lâm sàng (EHR / HIS cho nhân viên y tế)** | Danh sách bệnh nhân theo khoa / buồng / lịch khám; hồ sơ bệnh án; y lệnh, kê đơn, bảng theo dõi thuốc (MAR), ký ghi chú | Hồ sơ một bệnh nhân (banner + tab) | Mật độ cao, phím tắt, nhiều cửa sổ; rủi ro "nhầm bệnh nhân", "nhầm liều", "nhầm chế độ"; cảnh báo hỗ trợ quyết định; phân quyền theo vai |
| **B. Cổng bệnh nhân / đặt khám** | "Lịch hẹn của tôi", kết quả xét nghiệm, đơn thuốc + xin tái cấp, nhắn tin đội chăm sóc, hồ sơ người nhà | Trang chủ "Việc cần làm" + kết quả | Người dùng phổ thông, có tuổi, đang lo lắng; ngôn ngữ đơn giản; số liệu phải giải thích; 78/93 lượt dùng trên điện thoại (NN/g) |
| **C. Quản trị bệnh viện / thanh toán** | Tiếp đón, xếp lịch phòng khám, viện phí, BHYT, kho dược, báo cáo | Hàng đợi tiếp đón, lịch bác sĩ, hoá đơn | Gần `erp-b2b` + `fintech`; khác ở định danh bệnh nhân khi tiếp đón (tìm trùng, gộp hồ sơ) và mã BHYT |
| **D. Telemedicine** | Phòng chờ ảo, kiểm thiết bị, cuộc gọi video, ghi chú sau khám | Phòng chờ + cuộc gọi | Chuỗi chuyển giao số ↔ trực tiếp; nhắn tin không đồng bộ được ưa hơn; người dùng chê "bị vội, mất kết nối" |
| (E. Thông tin sức khoẻ / tự chăm sóc) | Bài về bệnh, triệu chứng, khi nào cần đi khám | Bài viết (K17) + thẻ chăm sóc | Gần nhánh [nd] lõi; thêm thẻ chăm sóc, danh sách nên / không nên |

Sản phẩm lai (phòng khám có cổng bệnh nhân + HIS): điều hướng theo nhánh người dùng quay lại hằng ngày; luật an toàn hơn thắng (README §Sản phẩm lai 4).

---

## Người dùng & việc chính

**A. Lâm sàng** — bác sĩ, điều dưỡng, dược sĩ, kỹ thuật viên.
1. Mở đúng bệnh nhân từ danh sách (theo buồng / lịch) và xác nhận danh tính — mỗi lần.
2. Xem nhanh tình trạng: dị ứng, thuốc đang dùng, kết quả mới / bất thường, dấu hiệu sinh tồn.
3. Ra y lệnh / kê đơn (tìm thuốc, chọn liều, đường dùng, tần suất, chỉ định) và xử lý cảnh báo.
4. Ghi chép (ghi chú khám, theo dõi), ký.
5. (Điều dưỡng) cho thuốc theo bảng MAR, ghi lại.
Việc chính của trang đầu: **danh sách bệnh nhân của tôi hôm nay** + cờ việc cần xử lý (kết quả bất thường, thuốc đến giờ).

**B. Cổng bệnh nhân** — người bệnh, người nhà (được uỷ quyền).
1. Đặt / đổi / huỷ lịch khám (6/9 người tham gia nêu đặt lịch online là lợi ích chính — NN/g).
2. Xem kết quả xét nghiệm và hiểu nó (bình thường không? có cần làm gì?).
3. Nhắn đội chăm sóc, không đồng bộ (5/9 ưu tiên — NN/g).
4. Xem đơn thuốc, xin tái cấp.
5. Điền giấy tờ trước khám (nơi hay vấp nhất — NN/g), thanh toán.
Việc chính của trang đầu: **lịch hẹn sắp tới + việc cần làm** (giấy tờ, kết quả mới, tin nhắn).

**C. Quản trị** — lễ tân, thu ngân, điều phối lịch, quản lý khoa.
1. Tiếp đón: tìm bệnh nhân, phát hiện hồ sơ trùng / tên giống, tạo mới.
2. Xếp lịch bác sĩ / phòng, xử lý huỷ / đổi.
3. Lập viện phí, đối chiếu BHYT. 4. Báo cáo.

**D. Telemedicine** — bệnh nhân + bác sĩ.
1. Kiểm thiết bị / mạng trước giờ khám. 2. Vào phòng chờ, biết còn chờ bao lâu. 3. Khám qua video (banner bệnh nhân vẫn ở phía bác sĩ). 4. Nhận tóm tắt sau khám, đơn, lịch tái khám.

---

## Trang / màn chủ chốt

Mã khuôn theo `02-khuon-trang.md`. Số đo không lấy từ trang thật → **chưa kiểm**.

### KHUÔN MỚI: Thanh định danh bệnh nhân (Patient banner) · [app] — dùng trên mọi trang thuộc một bệnh nhân
```
▭ [Vùng 1 — luôn hiện, toàn ngang, ngay dưới topbar, cố định không cuộn đi]
    NGUYỄN Văn An (Ông) · Sinh 05/01/1958 (68 tuổi) · Giới Nam · Mã BN 0012345 · BHYT 79 1234 5678
    [Dị ứng: penicilin — phát ban]   ← khối dị ứng luôn hiện ở nhánh lâm sàng (xem ngoại lệ)
▭ (Vùng 2 — thu gọn mặc định, mở/thu cả khối: địa chỉ · liên hệ · người nhà · nguy cơ · dị ứng đầy đủ)
```
- Thứ tự cố định: **tên → ngày sinh (+ tuổi) → giới → mã** (CUI PAB-0016), tab order cùng thứ tự (PAB-0076). Họ viết HOA để tách họ / tên (PAB-0053; NWIS). Nhãn ngắn không dấu hai chấm ("Sinh", "Mã BN" — PAB-0033/0036/0042); giá trị đậm hơn nhãn (PAB-0044–0046).
- Thiếu dữ liệu: "Không rõ" / "Chưa ghi", **không** "?" hay "–" (PAB-0019).
- Người bệnh đã mất: nền khác cả **màu lẫn hoa văn** + "Mất 12/03/2026" + "Tuổi lúc mất 80" (PAB-0055–0060) — không chỉ màu.
- Không ảnh (PAB-0021, MPB-0024). Không hiện trên màn nhiều bệnh nhân (PAB-0015).
- Ứng dụng nhúng (SMART on FHIR): đọc `need_patient_banner`; host đã có banner thì app không vẽ lại.
- Mobile (micro banner): vẫn ở đỉnh, toàn ngang, cố định; tối thiểu họ + tên + ngày sinh + mã, **tên không cắt**, cho xuống dòng (MPB-0017, MPB-0054); địa chỉ, giới vào vùng mở rộng (MPB-0028); chỉ hiển thị, không nhập (MPB-0008). Khi tên rất dài: NWIS cho cắt họ bằng "…" nhưng vẫn giữ họ + chữ đầu tên + mã + ngày sinh → mâu thuẫn với MPB-0054 (xem Chỗ chưa chắc).

### Danh sách bệnh nhân · [app] → K1
`[h1 "Bệnh nhân của tôi" + số] → [thanh: Tìm (tên / mã / ngày sinh) · Lọc khoa / buồng / bác sĩ · ca] → [bảng: Họ tên · Ngày sinh (tuổi) · Mã · Buồng-giường · Cờ việc (kết quả bất thường, thuốc đến giờ) · Bác sĩ]`.
- Tên giống nhau / sinh đôi / cùng họ tên: đánh dấu "Tên trùng" ngay trên dòng và trước khi mở (NIST 1A.7). Không có banner ở trang này.
- Mobile: danh sách dòng 2 hàng (tên + ngày sinh · mã), cờ việc bên phải; không thu thành thẻ ảnh.

### Hồ sơ bệnh nhân · [app] → K2 + banner
`[Banner] → [Tab route: Tổng quan · Thuốc · Kết quả · Ghi chú · Lịch sử] → [Tổng quan: dị ứng · vấn đề đang có · thuốc hiện tại (5 dòng) · kết quả mới / bất thường · lịch hẹn]`.
- h1 là tên trang (vd "Thuốc"), danh tính nằm ở banner (khác K2 lõi: h1 = tên đối tượng).
- Mở bệnh nhân thứ hai trong cùng phiên: cảnh báo rủi ro nhầm bệnh nhân (NIST 1A.2); chỉ **một** hồ sơ ở chế độ nhập tại một thời điểm, hồ sơ thứ hai chỉ xem, chuyển hồ sơ cần thao tác có chủ ý và thấy rõ (ISMP #38).
- Chế độ đặc biệt (chỉ xem, demo, đào tạo) phải hiện rõ (NIST 1B.8).

### KHUÔN MỚI: Danh sách thuốc · [app] (tab của K2)
```
▭ [Hiện tại | Đã ngừng]  (mặc định Hiện tại)  · Nhóm theo ▾ · (thông báo: "3 thuốc ngừng trong 7 ngày qua")
↓ [Bảng: Thuốc (cột rộng nhất, trái) · Trạng thái (đậm, không trống) · Bắt đầu · (Ngừng) · Người kê]
↓   dòng thuốc = MedicationLine:  amoxicilin  500 mg viên nang — LIỀU 1 viên — uống — 3 lần/ngày — 7 ngày
```
- Hiện tại mặc định, sắp theo ngày bắt đầu mới nhất (CUI MEDv-062, MEDv-099); trạng thái bắt buộc, chữ đậm, ≤ 2 từ (MEDv-162/163/042): Đang dùng · Chưa bắt đầu · Tạm ngừng (nổi bật, vẫn thuộc "Hiện tại") · Hoàn thành · Đã ngừng (MEDv-166–171).
- Thông báo "ngừng gần đây" có khoảng thời gian + số lượng (MEDv-074/075/077).
- Không cuộn ngang; ngày cột cố định độ rộng (MEDv-153/160).
- Mobile: mỗi thuốc một khối nhiều dòng (tên → liều → đường + tần suất → ngày), **không cắt**; công tắc Hiện tại / Đã ngừng dạng segmented.

### MedicationLine (thành phần) · chung
Thứ tự: **tên hoạt chất → (tên biệt dược) → hàm lượng → dạng → liều → tốc độ → thời gian dùng → đường dùng → tần suất** (CUI MEDi-051). Tên hoạt chất chữ thường đậm (MEDi-001/002; ISMP #1); biệt dược hoa chữ đầu (ISMP #3 — CUI nói HOA cả từ, xem Chỗ chưa chắc). Nhãn "LIỀU" trước liều, liều + đơn vị đậm (MEDi-007/038). Ngăn thuộc tính bằng " — " (MEDi-018). Xuống dòng giữa thuộc tính, không tách nhãn khỏi giá trị, **không cắt** (MEDi-008/010/012); không để tên + hàm lượng ở dòng 1 còn liều của bệnh nhân rơi xuống dòng 2 (ISMP #19). Cách dòng trong một thuốc 120–140 %, giữa hai thuốc ≥ 100 % (MEDi-036/037). Tránh ký hiệu `@ > < / \ & °` (MEDi-027).

### Kê đơn / y lệnh · [app] → K3 (trang chứng từ) + banner
`[Banner] → [Tìm thuốc] → [Liều · đơn vị · đường · tần suất · thời gian · chỉ định (bắt buộc)] → [Cột phải dính: dị ứng + cân nặng (ngày cân) + cảnh báo tương tác] → [Xem lại → Ký]`.
- Kết quả tìm thuốc: tên + hàm lượng + dạng thấy cùng lúc, không cuộn ngang / hover (ISMP #15); tall man cho cặp tên giống (ISMP #5); nếu không tìm động, đòi ≥ 5 ký tự đầu (ISMP #13); hàm lượng xếp theo giá trị, không theo chữ số đầu (1, 2, 3, 10, 20 — ISMP #16).
- Bắt đủ thành phần y lệnh; không kê chỉ bằng "số viên / số ống" (ISMP #23a); khoảng liều / nhiều tần suất → tách y lệnh (ISMP #23b); ô chỉ định (ISMP #22).
- Liều theo kg / m²: ô liều-theo-cân **và** tổng liều do hệ thống tính (ISMP #21); đổi chế độ liều phải nói rõ đơn vị (mcg/kg/phút vs mcg/phút — NIST 1B.2); liều bất thường → cảnh báo kèm khoảng thường dùng (NIST 1B.3).
- Dị ứng hiện **trong tầm mắt ngay trước / trong khi kê**, ở vị trí cố định; cảnh báo dị ứng không thay việc hiển thị (ISMP #34).
- Mobile: kê đơn trên điện thoại hạn chế; nếu có, mỗi trường một hàng, xem lại toàn màn trước khi ký.

### KHUÔN MỚI: Kết quả xét nghiệm · [app] (nhánh A dạng bảng; nhánh B dạng thẻ)
```
Nhánh A (bảng):
▭ [Lọc: nhóm xét nghiệm · khoảng ngày · chỉ bất thường]
↓ [Bảng: Xét nghiệm · Kết quả · Đơn vị · Khoảng tham chiếu · Cờ · Lấy mẫu lúc · Trạng thái]
↓   Kali   6,1   mmol/L   3,5–5,1   H ▲ Cao   12/11/2026 07:40   Chính thức
↓ (Xu hướng: biểu đồ đường + dải khoảng tham chiếu, bảng thay thế)
Nhánh B (bệnh nhân, mỗi chỉ số một thẻ):
↓ [Tên dễ hiểu (tên y khoa) · giá trị + đơn vị · thanh số (number line) có dải bình thường + vạch "nhiều bác sĩ chưa lo cho tới mức này" · 1 câu nghĩa là gì · việc nên làm / ai giải thích]
```
- Cờ = chữ + ký hiệu (H/L/HH/LL, "Cao", "Rất cao — nguy hiểm"), màu chỉ phụ (WCAG 1.4.1). Mã diễn giải FHIR: `N`, `A`, `AA`, `H`, `HH`, `L`, `LL` (HH/LL = mức nguy hiểm).
- Khoảng tham chiếu: `low`/`high` là **bao gồm**; thiếu `low` = "≤ 2,3"; nhiều khoảng = "HOẶC" (FHIR Observation). Khoảng phụ thuộc tuổi / giới / thai → ghi rõ áp cho nhóm nào.
- Dấu so sánh `<` / `>` là một phần của giá trị ("< 0,01"), không được bỏ (FHIR Quantity.comparator "modifies the meaning"); giữ độ chính xác (0,010 ≠ 0,01).
- Trạng thái: Sơ bộ / Chính thức / Đã sửa / Nhập nhầm — giá trị "nhập nhầm" không hiện như kết quả thật; đã sửa thì hiện giá trị cũ gạch + lý do (đề xuất, E).
- Giờ: **giờ lấy mẫu** (effective) là giờ chính; giờ trả kết quả (issued) là phụ.
- Không có giá trị: hiện lý do (dataAbsentReason), không ô trống.
- Mobile: chỉ hiện kết quả khi màn đủ chỗ; không vừa → báo dùng thiết bị khác (NWIS) — với bệnh nhân: thẻ dọc, không bảng 7 cột.

### Trang chủ cổng bệnh nhân · [app] → K4 biến thể "việc cần làm"
`[h1 "Xin chào" không — h1 = "Tổng quan"] → [Lịch hẹn sắp tới: ngày giờ tuyệt đối · bác sĩ · nơi / video · chuẩn bị gì · Đổi / Huỷ] → [Việc cần làm: giấy tờ trước khám, kết quả mới, tin nhắn chưa đọc, đơn sắp hết] → [Lối tắt: Đặt lịch · Kết quả · Thuốc · Nhắn tin] → [Đổi hồ sơ: tôi / con / bố (người nhà)]`.
- Mobile: tab đáy Tổng quan · Lịch hẹn · Hồ sơ (kết quả, thuốc) · Tin nhắn · Tài khoản (đề xuất E); chuyển hồ sơ người nhà ở đầu màn, luôn thấy đang xem hồ sơ của ai.

### KHUÔN MỚI: Đặt lịch khám (lịch trống của bác sĩ) · [app] → K6 rút gọn
`[Chọn chuyên khoa / lý do] → [Chọn bác sĩ hoặc "bất kỳ ai sớm nhất"] → [Ngày (dải tuần) + khung giờ trống dạng nút] → [Hình thức: tại phòng khám / video] → [Xem lại: ai · khi nào · ở đâu · chuẩn bị gì · chi phí / BHYT] → [Xác nhận + thêm vào lịch]`.
- Giờ tuyệt đối + thứ ("Thứ Ba, 02/12/2026 · 09:30"); múi giờ khi khám video khác vùng. Báo trước giấy tờ / thời gian cần có (COGA 4.6.4). Nhắc lịch (COGA 4.8.7).
- Dùng nhánh lịch hẹn của `giao-do-dat-cho` cho phần chọn giờ; thêm phần chuẩn bị + BHYT.

### Nhắn tin đội chăm sóc · [app] → K7 thu gọn (2 khung)
- Đầu luồng nói rõ **không dùng cho cấp cứu** + thời gian trả lời dự kiến; thẻ cấp cứu (care card emergency) khi người dùng chọn chủ đề triệu chứng nặng (đề xuất E, dựa NHS care cards).

### KHUÔN MỚI: Telemedicine — phòng chờ + cuộc gọi · [app]
`[Kiểm thiết bị: camera · micro · loa · mạng (trước giờ khám)] → [Phòng chờ: "Bác sĩ sẽ vào lúc ~09:35" · vị trí trong hàng · việc làm trong lúc chờ (điền triệu chứng)] → [Cuộc gọi: video · tắt mic/cam · chat · chia sẻ ảnh · (phía bác sĩ: banner + ghi chú)] → [Sau khám: tóm tắt, đơn, lịch tái khám, lối nhắn tin]`.
- Có lối dự phòng khi video hỏng (gọi điện) và người thật để hỏi (COGA 4.8.1). Nội dung chi tiết **chưa kiểm** (không có nguồn có đo về phòng chờ).

### Bài thông tin sức khoẻ · [nd] → K17 + thẻ chăm sóc
`[h1 tên bệnh dễ hiểu (tên y khoa)] → [tóm tắt] → [triệu chứng] → [tự chăm sóc: danh sách nên / không nên] → [thẻ chăm sóc: không khẩn → khẩn → cấp cứu] → [cảnh báo ≤ 2]`.

### Quản trị: tiếp đón, lịch bác sĩ, viện phí · [app] → K1 / K9 / K3
- Tiếp đón: tìm bệnh nhân bằng ≥ 2 trường; gợi ý hồ sơ trùng trước khi tạo; gộp hồ sơ nói rõ dữ liệu nào bị ghi đè + hoàn tác + truy vết (NIST 1A.8).
- Lịch bác sĩ / phòng: K9 (timeline người × ngày); viện phí: `erp-b2b` (chứng từ) + `fintech` (cách ghi tiền).

---

## Luật kiểm được

| Luật | Số | Nền tảng | Mức | Bậc | URL |
|---|---|---|---|---|---|
| **[ATNB]** Mọi màn của một bệnh nhân có thanh định danh ở đỉnh, toàn ngang, cố định (không cuộn đi, không che) | ≥ 2 định danh (ISMP); 3 (NWIS) | chung | Sàn | C | https://pacharanero.github.io/nhs-cui/guidance/patient-identification-and-information-entry-and-display/patben/ · https://online.ecri.org/hubfs/ISMP/Resources/ISMP_Electronic_Guidelines.pdf (#37) |
| **[ATNB]** Thứ tự cố định: tên → ngày sinh (tuổi) → giới → mã; tab order trùng | 4 mục | chung | Sàn | C | https://pacharanero.github.io/nhs-cui/guidance/patient-identification-and-information-entry-and-display/patben/ (PAB-0016/0076) |
| **[ATNB]** Mỗi màn hiển thị / tiêu đề có ≥ 2 định danh; ứng dụng tích hợp mở từ EHR không giữ định danh của bệnh nhân trước | ≥ 2 | chung | Sàn | C | https://nvlpubs.nist.gov/nistpubs/ir/2012/NIST.IR.7804.pdf (1A.1, 1A.4, 1A.5) |
| **[ATNB]** Không hiện banner trên màn nhiều bệnh nhân; chỉ một hồ sơ ở chế độ nhập, hồ sơ thứ hai chỉ xem | 1 hồ sơ nhập | chung | Sàn | C | ISMP #38 (PDF trên) · CUI PAB-0015 |
| **[ATNB]** Mở hồ sơ thứ hai cùng lúc → cảnh báo; bệnh nhân tên giống / sinh đôi → đánh dấu trước khi chọn | — | chung | Sàn | C | NIST IR 7804 (1A.2, 1A.7) |
| **[ATNB]** Người bệnh đã mất: banner khác cả màu và hoa văn + nhãn "Mất" + ngày | — | chung | Sàn | C + A (WCAG 1.4.1) | CUI PAB-0055/0056 · https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html |
| **[ATNB]** Thiếu dữ liệu định danh / ngày giờ: chữ "Không rõ" / "Chưa ghi", không "?" / "–" | — | chung | Sàn | C | CUI PAB-0019 · https://pacharanero.github.io/nhs-cui/guidance/patient-identification-and-information-entry-and-display/datetimedispqig/ (D+Ta-0022) |
| **[ATNB]** Micro banner (mobile): họ, tên, ngày sinh, mã luôn hiện; tên không cắt (xuống dòng được) | 4 mục | mobile | Sàn | C | https://pacharanero.github.io/nhs-cui/guidance/patient-identification-and-information-entry-and-display/micropatban/ (MPB-0017, MPB-0054) |
| Họ viết HOA, tên viết thường hoa đầu để tách họ / tên | — | chung | Chuẩn | C | CUI PAB-0053 · https://nwisbeta.github.io/mobile-app-design/standards/data-display |
| **[ATNB]** Tên thuốc, liều, dòng thuốc: không cắt, không "…"; xuống dòng giữa thuộc tính | 0 cắt | chung | Sàn | C | https://pacharanero.github.io/nhs-cui/guidance/medications-management/medlineqig/ (MEDi-012/025) · NIST 1C.1 · ISMP #4 |
| **[ATNB]** Không để liều của bệnh nhân rơi xuống dòng sau tên + hàm lượng | — | chung | Sàn | C | ISMP #19 |
| **[ATNB]** Số < 1 có số 0 đứng đầu; không số 0 thừa sau dấu thập phân | `0,5 mg` · `1 mg` (không `,5` / `1,0`) | chung | Sàn | C | CUI MEDi-015/016 · https://home.ecri.org/blogs/ismp-resources/list-of-error-prone-abbreviations |
| **[ATNB]** Không viết tắt tên thuốc ("nitro", "KCl"), không gắn số vào tên ("5-FU"), không chỉ số trên/dưới (vitamin B₆) | — | chung | Sàn | C | ISMP #2, #7, #8 · CUI MEDi-022 |
| **[ATNB]** Đơn vị viết rõ: "đơn vị" (không `U`, `IU`), `mcg` (không `µg`), `mL` (không `cc`) | — | chung | Sàn | C (A nếu phục vụ BV Mỹ do Joint Commission công nhận) | https://home.ecri.org/blogs/ismp-resources/list-of-error-prone-abbreviations · https://jointcommission.org/standards/standard-faqs/hospital-and-hospital-clinics/information-management-im/000001457 |
| **[ATNB]** Cân nặng chỉ kg (g cho trẻ sơ sinh nhẹ cân), chiều cao chỉ cm, kèm ngày đo; cân / cao lệch ngưỡng theo tuổi → cảnh báo | — | chung | Sàn | C | ISMP #35, #36 |
| **[ATNB]** Kết quả tìm thuốc: tên + hàm lượng + dạng thấy cùng lúc, không cuộn ngang / hover | — | chung | Sàn | C | ISMP #15 |
| **[ATNB]** Tall man (chữ HOA đậm phần khác) cho cặp tên thuốc giống nhau trong danh sách chọn, kết quả tìm, MAR | theo danh sách FDA/ISMP | chung | Chuẩn (Sàn ở màn kê / phát thuốc) | C (bằng chứng hỗn hợp) | ISMP #5 · https://psnet.ahrq.gov/issue/fda-and-ismp-lists-look-alike-drug-names-recommended-tall-man-letters |
| Tìm thuốc không động → đòi ≥ 5 ký tự đầu | 5 ký tự | chung | Chuẩn | C | ISMP #13 |
| Hàm lượng xếp theo giá trị số, không theo chữ số đầu | 1, 2, 3, 10, 20 mg | chung | Sàn | C | ISMP #16 |
| **[ATNB]** Y lệnh có đủ: thuốc, hàm lượng, liều, tần suất, đường dùng, chỉ định; không kê chỉ bằng số viên / ống; khoảng liều tách y lệnh | 6 thành phần | web | Sàn | C | ISMP #22, #23 |
| **[ATNB]** Liều theo kg / m²: có ô liều-theo-cân và tổng liều hệ thống tính; đổi chế độ liều báo rõ đơn vị | — | web | Sàn | C | ISMP #21 · NIST 1B.2, 1B.6 |
| **[ATNB]** Liều cao / thấp bất thường → cảnh báo kèm khoảng thường dùng, theo nhóm (trẻ nhỏ) | — | chung | Sàn | C | NIST 1B.3, 1B.4 |
| **[ATNB]** Không cắt số im lặng (gõ 10000 lưu 100); làm tròn / đổi độ chính xác phải hiện trước khi lưu | 0 | chung | Sàn | C | NIST 1C.8, 1C.9 |
| **[ATNB]** Dị ứng / phản ứng thuốc hiện ở vị trí cố định, thấy được ngay trước và trong lúc kê / duyệt / cho thuốc | — | chung | Sàn | C | ISMP #34 |
| **[ATNB]** Bốn trạng thái dị ứng tách bạch: Có dị ứng đã biết · Không có dị ứng đã biết (kèm người ghi + ngày) · Chưa ghi / chưa hỏi · Không tải được; danh sách rỗng ≠ "không dị ứng" | 4 | chung | Sàn | C | CUI PAB-0064 · ADR-0051–0054 https://pacharanero.github.io/nhs-cui/guidance/clinical-noting-and-terminology/advdrugrisks/ · https://www.hl7.org/fhir/allergyintolerance.html |
| Dị ứng: chất gây ở trái, phản ứng ở phải bằng 1–2 từ khoá; sắp theo tên hoạt chất A→Z; không lặp cùng chất | — | chung | Chuẩn | C | ADR-0005/0009/0013/0018 |
| **[ATNB]** Chất / thuốc không được hệ thống cảnh báo kiểm → nói rõ "không có cảnh báo tự động" cạnh tên | — | chung | Sàn | C | ADR-0055/0056 |
| Phân biệt "mức nguy cơ" (criticality: thấp / cao / không đánh giá được) với "mức nặng của phản ứng đã xảy ra" (nhẹ / vừa / nặng) | 2 trường | chung | Chuẩn | C | https://www.hl7.org/fhir/allergyintolerance.html |
| Danh sách thuốc: mặc định "Hiện tại", trạng thái bắt buộc + đậm, tạm ngừng được làm nổi, thông báo ngừng gần đây (khoảng + số) | — | chung | Chuẩn | C | https://pacharanero.github.io/nhs-cui/guidance/medications-management/medlistqig/ |
| **[ATNB]** Kết quả: giá trị + đơn vị + khoảng tham chiếu + cờ bằng chữ / ký hiệu (H, L, HH, LL); màu chỉ phụ | — | chung | Sàn | A (1.4.1) + C | https://www.hl7.org/fhir/observation.html · https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html |
| **[ATNB]** Giữ dấu so sánh `<`/`>` và độ chính xác của giá trị | `< 0,01` · 0,010 ≠ 0,01 | chung | Sàn | C | https://www.hl7.org/fhir/datatypes.html (Quantity, decimal) |
| **[ATNB]** Kết quả ghi trạng thái (sơ bộ / chính thức / đã sửa / nhập nhầm) và giờ lấy mẫu | — | chung | Sàn | C | https://www.hl7.org/fhir/observation.html |
| **[ATNB]** Thông tin cần để hiểu liều phức tạp (giảm dần theo ngày) hiện thẳng, không giấu sau ô bình luận phải bấm | 0 bấm thêm | chung | Sàn | C | NIST 1D.1, 1D.2 |
| Ghi chú chưa ký được đánh dấu "đang soạn" và người được chỉ định thấy được | — | web | Chuẩn | C | NIST 1D.3 |
| Đổi / ngừng thuốc cập nhật mọi chỗ hiển thị (tóm tắt ra viện không giữ liều cũ); dữ liệu tự làm mới | — | chung | Sàn | C | NIST 1C.2, 1C.7, 1D.4 |
| Chép nội dung từ hồ sơ bệnh nhân khác → đánh dấu đoạn đã chép | — | web | Chuẩn | C | NIST 1A.9 |
| Gộp hồ sơ: nói rõ dữ liệu bị ghi đè, có hoàn tác ngay, truy được nhãn cũ | — | web | Sàn | C | NIST 1A.8 |
| Ngày nhập vô lý cho bối cảnh (ngày sinh = hôm nay ở phòng khám người lớn) → cảnh báo | — | chung | Chuẩn | C | NIST 1C.11 |
| Không câu hỏi phủ định ("Bạn không muốn thoát?") | — | chung | Chuẩn | C | NIST 1E.6 |
| Cảnh báo dạng khẳng định ("Chỉ tiêm tĩnh mạch") thay vì phủ định ("Không tiêm tuỷ sống") | — | chung | Chuẩn | C | ISMP #28 |
| Cảnh báo phân tầng: chỉ nguy cơ cao mới chặn; mức thấp không chặn; tuỳ theo vai (bác sĩ / dược sĩ) | override > 90 % | web | Chuẩn | B (số đo) + C | https://psnet.ahrq.gov/primer/alert-fatigue |
| Chế độ đặc biệt (chỉ xem, demo, đào tạo) hiện rõ; tài khoản thử tách khỏi bệnh nhân thật | — | chung | Sàn | C | NIST 1B.7, 1B.8 |
| Đơn vị đo nhất quán một hệ trong toàn sản phẩm (SI) | — | chung | Sàn | C | NIST 1E.1, 1E.2 · NWIS data-display |
| Ngày giờ lâm sàng: năm 4 số, ngày 2 số, tháng không mơ hồ, giờ 24h `HH:mm`, giây chỉ khi cần; ngày giờ cách nhau một dấu cách | `05/01/2026 09:43` | chung | Sàn | C | https://pacharanero.github.io/nhs-cui/guidance/patient-identification-and-information-entry-and-display/datetimedispqig/ |
| Giờ ước lượng ghi "Khoảng 02:00"; thời lượng số nguyên, bỏ đơn vị bằng 0 | `2 ngày 4 giờ` | chung | Chuẩn | C | như trên (D+Tb-0014–0031) |
| Ngày sinh: 3 ô ngày / tháng / năm trong fieldset + legend; `autocomplete` `bday-day`/`bday-month`/`bday-year`; `inputmode="numeric"`; không tự nhảy ô | 3 ô | chung | Sàn | A (1.3.5) + C | https://service-manual.nhs.uk/design-system/components/date-input · https://designsystem.digital.gov/patterns/create-a-user-profile/date-of-birth/ |
| Ô mã bệnh nhân / BHYT: nhận dấu cách / gạch, ≥ 12 ký tự, `inputmode="numeric"`, kiểm tổng (nếu có), báo khi gõ nhầm loại mã khác; gợi ý tìm mã ở đâu | ≥ 12 ký tự | chung | Chuẩn | C | https://service-manual.nhs.uk/design-system/patterns/ask-users-for-their-nhs-number |
| Hiển thị mã đã nhập theo nhóm chuẩn, không xuống dòng giữa mã | `999 123 4567` | chung | Chuẩn | C | như trên |
| **[ATNB]** Không ghép hồ sơ chỉ bằng một mã; mã không biết → lối khác (ngày sinh + địa chỉ) | ≥ 2 trường | chung | Sàn | C | như trên |
| Tóm tắt lỗi trên đầu, nhận focus, link tới ô; tiêu đề trang thêm "Lỗi:" | — | chung | Sàn | A (3.3.1) + C | https://service-manual.nhs.uk/design-system/components/error-summary |
| Thẻ chăm sóc (care card) 3 mức không khẩn / khẩn / cấp cứu; tiêu đề là 1 hành động ("Gọi 115 nếu:"); có chữ ẩn "Khẩn:" cho trình đọc màn hình; thẻ cấp cứu không link khác | 3 mức | chung | Sàn (tiêu đề + chữ ẩn) / Chuẩn | C + A (1.4.1) | https://service-manual.nhs.uk/design-system/components/care-cards |
| Hộp cảnh báo (warning callout) ≤ 2 mỗi trang, tiêu đề cụ thể, chữ ẩn "Quan trọng:"; không dùng thay thẻ chăm sóc | ≤ 2 | chung | Chuẩn | C | https://service-manual.nhs.uk/design-system/components/warning-callout |
| Danh sách nên / không nên: mỗi mục "không nên" bắt đầu bằng "Không …" (đọc riêng vẫn đúng nghĩa); xếp dọc, không hai cột | — | chung | Sàn | C | https://service-manual.nhs.uk/design-system/components/do-and-dont-lists |
| Nội dung cho bệnh nhân: mức đọc 9–11 tuổi (khó thì 11–14); câu ≤ 20 từ; đoạn ≤ 3 câu; từ thường trước, thuật ngữ trong ngoặc | 20 từ · 3 câu | chung | Chuẩn | C | https://service-manual.nhs.uk/content/how-we-write |
| Số rủi ro dạng "1 trên 7 người" thay "14,3 %"; không trộn kiểu số trong một ngữ cảnh; đặt số trong câu | — | chung | Chuẩn | C | https://service-manual.nhs.uk/content/numbers-measurements-dates-time |
| Kết quả cho bệnh nhân: thanh số có dải bình thường + vạch "mức bác sĩ bắt đầu lo" thay bảng trơn | giảm số người muốn gọi gấp | chung | Hoàn thiện | B | https://www.jmir.org/2018/3/e98/ · https://www.jmir.org/2014/8/e187 |
| Hỏi giới / ngày sinh / dữ liệu nhạy cảm chỉ khi cần, nói vì sao + chia sẻ với ai | — | chung | Chuẩn | C | https://designsystem.digital.gov/patterns/create-a-user-profile/sex/ |
| Thời hạn phiên: cảnh báo trước khi đăng xuất, cho gia hạn; không mất dữ liệu đang nhập | ≥ 20 s để gia hạn | chung | Sàn | A (2.2.1) + C | https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html · https://design.cms.gov/components/idle-timeout/ · https://www.w3.org/TR/coga-usable/#avoid-data-loss-and-timeouts-pattern |
| Thông báo đẩy / SMS / email: nội dung chung ("Bạn có tin nhắn mới"), chi tiết chỉ sau đăng nhập | 0 dữ liệu bệnh trên màn khoá | mobile | Sàn | E (nguồn nhà cung cấp) + luật dữ liệu nhạy cảm | https://indigitall.com/en/blog/hipaa-compliant-push-notifications-the-ultimate-guide-for-healthcare-in-2026/ · Nghị định 13/2023 |
| Phân quyền theo vai: nhân viên không lâm sàng không thấy dị ứng / dữ liệu lâm sàng ở banner | — | chung | Sàn | C | CUI PAB-0008 · NIST 1E.7 |
| Không dựa vào trí nhớ / tính toán của người dùng (đổi đơn vị, tính liều, nhớ mã) | — | chung | Chuẩn | C | https://www.w3.org/TR/coga-usable/#do-not-rely-on-users-calculations-or-memorizing-information-pattern |
| Có lối gặp người thật (điện thoại, chat) ở luồng đặt khám / telemedicine | — | chung | Chuẩn | C | https://www.w3.org/TR/coga-usable/#provide-human-help-pattern |
| Cổng bệnh nhân dùng tốt trên điện thoại kể cả giấy tờ trước khám | 78/93 lượt dùng là điện thoại | chung | Chuẩn | B | https://www.nngroup.com/articles/healthcare-customer-journeys/ |
| Chữ thân cổng bệnh nhân nhắm tương phản 7:1 | 7:1 | chung | Hoàn thiện | A (AAA 1.4.6, không bắt buộc) | https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html |
| Ứng dụng SMART nhúng: tôn trọng `need_patient_banner` (host đã có banner thì không vẽ lại; không có thì app phải vẽ) | — | web | Chuẩn | C | https://hl7.org/fhir/smart-app-launch/scopes-and-launch-context.html |

---

## Nội dung & số liệu y tế

**Định danh**
- Bộ tối thiểu: **họ tên + ngày sinh + mã** (mã người bệnh của cơ sở; mã BHXH / BHYT nếu có). ISMP đòi ≥ 2 định danh duy nhất; NWIS đòi 3 (tên, mã, ngày sinh hoặc tuổi).
- Dạng tên: `NGUYỄN Văn An` — họ HOA, tên hoa đầu (CUI / NWIS); danh xưng trong ngoặc nếu có, không khuyến khích thu (NWIS). Tên gọi khác (preferred name) dưới họ (PAB-0054).
- Tuổi trong ngoặc ngay sau ngày sinh, không nhãn: `Sinh 05/01/1958 (68 tuổi)` (PAB-0034).
- Mã Việt Nam (chưa kiểm đủ, xem Chỗ chưa chắc): mã BHXH 10 chữ số = số trên thẻ BHYT mẫu QĐ 1666 (từ 01/4/2021, không chia ô); thẻ cũ 15 ký tự = 2 chữ mã đối tượng + … + 10 số cuối là mã BHXH. Ô nhập nên nhận cả hai dạng và tự lấy 10 số cuối (đề xuất E). Căn cước 12 số.

**Số và đơn vị**
- Số 0 đứng đầu: `0,5 mg`; không số 0 thừa: `5 mg` không `5,0 mg` (ISMP / CUI MEDi-015/016). Đổi đơn vị để tránh thập phân khi được (`500 mg` thay `0,5 g` — MEDi-014).
- Dấu cách giữa số và đơn vị: `250 mg` (CUI MEDi-041, ISMP). NHS (nội dung cho công chúng) viết liền `250mg` → với giao diện lâm sàng theo ISMP / CUI; tiếng Việt vốn có dấu cách.
- Không viết tắt nguy hiểm: `U`/`IU` → "đơn vị"; `µg` → `mcg`; `cc` → `mL`; `QD`/`QOD` → "mỗi ngày" / "cách ngày"; không `@ > < / &` trong dòng thuốc. Đường dùng nếu viết tắt thì HOA không dấu chấm (IV, IM, SUBQ, PO — ISMP #11); với người Việt nên ghi chữ ("tiêm tĩnh mạch", "uống") khi đủ chỗ (E).
- Tên thuốc: hoạt chất chữ thường (ISMP #1), không muối trừ khi muối đổi nghĩa (ISMP #2), không ký hiệu thương hiệu ™ ®, không tên biệt dược đã ngừng (ISMP #3).
- Đơn vị SI, nhất quán (NWIS, NIST 1E); đơn vị theo UCUM ở dữ liệu (FHIR `Quantity.code`), chữ hiển thị theo `Quantity.unit` dễ đọc.
- Bệnh nhân: số rủi ro "1 trên 7", tránh %; số liền nhau viết chữ một bên ("một hoặc hai viên 200 mg", không "1 hoặc 2 200 mg" — NHS).

**Ngày giờ**
- Lâm sàng: dạng ngắn cố định, **không phụ thuộc cài đặt vùng của máy** (D+Ta-0010); 24 giờ (D+Tb-0001); nửa đêm `00:00`, phút cuối ngày `23:59`. CUI dùng `05-Jan-2009`; Việt Nam dùng `05/01/2009` — xem Chỗ chưa chắc.
- Với bệnh nhân: dạng dài "Thứ Ba, 2 tháng 12 năm 2026" (CUI D+Ta-0011; NHS: tháng viết đủ vì trình đọc màn hình đọc chữ viết tắt không nhất quán).
- Khoảng: "từ … đến …", không gạch nối (NHS); khoảng giờ hai ô "Từ" / "Đến" (D+Tb-0013).
- Giờ lấy mẫu / giờ cho thuốc là giờ tuyệt đối; giờ tương đối ("2 giờ trước") chỉ đi kèm.

**Mức đọc**
- NHS: đích 9–11 tuổi; câu ≤ 20 từ; đoạn ≤ 3 câu; chủ động; tránh "tốt / xấu" khi mô tả kết quả; nói cụ thể ("chờ khoảng 6 tuần", không "có thể lâu").
- > 4/10 người lớn khó hiểu nội dung sức khoẻ, > 6/10 khi có số (NHS health literacy). Công cụ đo mức đọc chỉ để ưu tiên sửa, phải thử với người thật.
- Tiếng Việt: chưa có chuẩn mức đọc tương đương — đề xuất câu ≤ 20 từ, thuật ngữ Hán-Việt / Latin kèm từ thường ("tăng huyết áp (cao huyết áp)") (E).

---

## Màu & cảnh báo

- **Không màu đơn độc** (WCAG 1.4.1 · A): cờ H/L, mức khẩn, người đã mất, dị ứng — luôn có chữ / ký hiệu. NHS care card và warning callout dựa vào **tiêu đề nói hành động** + chữ ẩn ("Khẩn:", "Quan trọng:") vì người khiếm thị không nhận ra thẻ bằng màu.
- **Mức khẩn cho bệnh nhân (NHS care cards)**: Không khẩn (xanh dương: gặp bác sĩ gia đình / nhà thuốc) · Khẩn (đỏ: cần làm sớm, chưa phải cấp cứu) · Cấp cứu (đỏ + xám đậm: gọi cấp cứu / tới khoa cấp cứu ngay). Đặt gần nhau thì xếp theo khả năng và mức nặng. Map token: `info` / `danger` / `danger` + nền đậm — tên token cụ thể để gói thương hiệu quyết.
- **Warning callout**: ≤ 2 mỗi trang "để người đọc yên tâm thay vì sợ"; tương phản NHS vượt AAA (tiêu đề 11,92:1; nội dung 13,69:1); dùng chữ, không dấu "!" làm tín hiệu chính.
- **Lâm sàng — kết quả**: H / L (ngoài khoảng) dùng `warning` + chữ; HH / LL (nguy hiểm) dùng `danger` + chữ "Nguy hiểm" + đưa lên đầu danh sách; N không tô màu (đề xuất E — mã từ FHIR, màu là suy luận).
- **Bệnh nhân — kết quả gần bình thường**: bảng trơn khiến người đọc thấy **khẩn nhất**, thanh số dạng dải màu chuyển thấy ít khẩn nhất; thêm "vạch nhiều bác sĩ chưa lo" giảm mạnh số người muốn gọi bác sĩ gấp / tới viện (Zikmund-Fisher, JMIR 2014, 2018 · B). → không tô đỏ cả ô cho giá trị hơi lệch.
- **Cảnh báo hỗ trợ quyết định**: tỉ lệ bỏ qua trong EHR thường > 90 %, có nghiên cứu tới 96 %; 25 cảnh báo chiếm 90 % lượng cảnh báo chặn, tập trung vào chúng giảm từ 7.250 xuống 4.400 / tuần (AHRQ PSNet + nghiên cứu dẫn) → phân tầng: nguy cơ cao = hộp thoại chặn có lý do bắt buộc khi bỏ qua; trung bình = dải trong trang; thấp = biểu tượng + chữ trong dòng. "Hard stop" chỉ cho mức nặng nhất (đã ghi nhận làm chậm điều trị).
- **Dị ứng**: "Có dị ứng đã biết" nhấn mạnh nhất (biểu tượng riêng + kiểu chữ dữ liệu); "Không có dị ứng đã biết" kiểu dữ liệu, biểu tượng giảm nhấn; "Chưa ghi" / "Không tải được" kiểu nhãn, "Không tải được" có biểu tượng riêng (PAB-0067–0072). Không gắn "mức nặng" cho nguy cơ dị ứng (ADR §3.3.2) — mức nặng chỉ mô tả phản ứng đã xảy ra.
- **Người đã mất**: màu **và** hoa văn khác, giữ được cả khi chiếu (PAB-0056).
- **Tránh phán xét** (bổ sung từ `suc-khoe.md`): không đỏ cho dữ liệu cơ thể bình thường lệch nhẹ; NHS tránh "tốt / xấu".

---

## Quyền riêng tư

- **Pháp lý VN**: Nghị định 13/2023/NĐ-CP xếp thông tin tình trạng sức khoẻ và đời tư ghi trong hồ sơ bệnh án vào **dữ liệu cá nhân nhạy cảm** (trừ nhóm máu); xử lý dữ liệu nhạy cảm phải báo chủ thể biết dữ liệu thuộc loại nhạy cảm (khoản 8 Điều 11 — theo nguồn tổng hợp, cần đối chiếu văn bản gốc). → màn xin đồng ý / thông báo phải nói rõ loại dữ liệu.
- **Hiển thị theo vai**: banner theo phân quyền, nhân viên không lâm sàng không thấy dị ứng (PAB-0008); vùng chỉ một số vai dùng thì ẩn hoặc xám với vai khác (NIST 1E.7). "Không hiện nhiều hơn cần" (NWIS).
- **Một bệnh nhân một lúc**: banner không ở màn nhiều bệnh nhân; danh sách bệnh nhân hiện tối thiểu cột cần để chọn đúng (E).
- **Khoá / hết phiên**: tự đăng xuất sau thời gian không dùng (CMS Idle timeout — trang không công bố số phút), cảnh báo trước và cho gia hạn (WCAG 2.2.1); không mất dữ liệu đang nhập (COGA 4.5.9). Máy dùng chung ở khoa: thời hạn ngắn + đăng nhập lại nhanh (passkey / thẻ) (E).
- **Thông báo**: thông báo đẩy và SMS hiện trên màn khoá mặc định → nội dung chung, chi tiết sau đăng nhập; payload không chứa dữ liệu bệnh (nguồn nhà cung cấp · E). Email nhắc lịch không ghi chuyên khoa nhạy cảm (E).
- **Mobile**: ẩn nội dung khi app vào nền (ảnh chụp đa nhiệm), mở lại bằng sinh trắc học (đề xuất E, chưa có nguồn y tế cụ thể).
- **Chia sẻ / người nhà**: người dùng luôn thấy đang xem hồ sơ của ai; quyền người nhà theo phạm vi (lịch hẹn, thuốc, kết quả) và có hạn; trẻ vị thành niên có phần riêng (đề xuất E — chưa tìm được hướng dẫn công khai có bậc C).
- **Thu dữ liệu**: hỏi giới, ngày sinh, dân tộc… chỉ khi cần, nói vì sao và chia sẻ với ai (USWDS).
- **Ngoài HIPAA**: dữ liệu đã chuyển sang app không phải đơn vị chịu HIPAA thì mất bảo vệ HIPAA (HHS) — liên quan khi tích hợp app bên thứ ba (chỉ áp nếu phục vụ Mỹ).

---

## Ngoại lệ có điều kiện so với lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| K2: h1 = tên đầy đủ của đối tượng | Danh tính ở **banner cố định**; h1 = tên trang (Thuốc, Kết quả…) | Trang thuộc một bệnh nhân, nhánh lâm sàng | CUI PAB · ISMP #37 |
| Đầu trang dính tuỳ chọn | Banner bệnh nhân **bắt buộc dính**, không thu khi cuộn, không bị panel / modal che | Như trên | PAB-0011/0013, MPB-0011/0013 |
| Chữ dài cắt "…" trong ô hẹp, tooltip | **Không cắt** tên thuốc, liều, tên bệnh nhân; xuống dòng | Dữ liệu lâm sàng | MEDi-012/025, MPB-0054, NIST 1C.1 |
| Mật độ bảng 32 / 40 / 48 | Dòng thuốc cao theo nội dung, cách dòng 120–140 % trong dòng, ≥ 100 % giữa dòng | Danh sách thuốc, MAR | MEDi-036/037 |
| Thời gian tương đối trong dòng thời gian | Thời điểm lâm sàng luôn tuyệt đối `dd/mm/yyyy HH:mm`, tương đối chỉ kèm | Kết quả, cho thuốc, ghi chú | CUI D+T |
| Trạng thái trống một câu ("Chưa có dữ liệu") | Dị ứng: 4 trạng thái tách bạch, có người ghi + ngày | Khối dị ứng | PAB-0064, ADR-0051/0054 |
| Delta / số liệu dùng màu ngữ nghĩa | Cờ kết quả = chữ / ký hiệu (H, L, HH, LL) + màu phụ; cổng bệnh nhân tránh đỏ cho lệch nhẹ | Trang kết quả | FHIR · WCAG 1.4.1 · JMIR |
| Ô tìm gợi ý sau 1–2 ký tự | Tìm thuốc: kết quả hiện tên + hàm lượng + dạng, tall man; tìm không động → ≥ 5 ký tự | Chọn thuốc khi kê / phát | ISMP #5, #13, #15 |
| Định dạng số vi-VN tự do (`1.000`) | Liều ≥ 1.000 ưu tiên đổi đơn vị (`1 g`) hoặc chữ ("1 triệu đơn vị"); không số 0 thừa | Liều thuốc | MEDi-014, ISMP (E cho phần vi-VN) |
| Thông báo / chuông nêu nội dung | Thông báo ngoài app (đẩy, SMS, email) chỉ nội dung chung | Mọi thông báo chứa dữ liệu sức khoẻ | Nghị định 13 · E |
| Phiên đăng nhập dài, "Ghi nhớ tôi" | Tự đăng xuất khi rảnh + cảnh báo gia hạn; máy chung không "ghi nhớ" | Nhánh lâm sàng / máy chung | CMS idle timeout · WCAG 2.2.1 |
| Chữ thân tương phản AA 4,5:1 | Cổng bệnh nhân nhắm 7:1 (Hoàn thiện) | Nhánh B, người dùng cao tuổi | WCAG 1.4.6 (AAA) · WAI older users |
| Màn mồi / cảnh báo hiếm | Cảnh báo chặn được phép (dị ứng nặng, liều nguy hiểm) với lý do bắt buộc khi bỏ qua | Chỉ mức nguy cơ cao | AHRQ PSNet |

---

## Lỗi hay gặp

- Banner cuộn đi theo trang, hoặc bị panel phải che → mất định danh lúc ký y lệnh.
- Ứng dụng tích hợp (PACS, xét nghiệm) vẫn hiện tên bệnh nhân trước khi link hỏng (NIST 1A.4).
- Danh sách dị ứng rỗng hiện như "không dị ứng"; "Không dị ứng" không ghi ai xác nhận, khi nào.
- Tên thuốc cắt "metFORM…" trong ô chọn; hai thuốc tên giống đứng cạnh nhau không tall man.
- Liều `1.0 mg` (đọc nhầm 10 mg), `.5 mg` (đọc nhầm 5 mg), `10U` (U đọc thành 0 → 100).
- Hàm lượng xếp theo chữ: 1 mg, 10 mg, 2 mg, 20 mg.
- Ô số giới hạn 3 ký tự cắt 10000 thành 100 không báo.
- Liều giảm dần giấu trong ô bình luận phải bấm từng ô.
- Kết quả chỉ tô đỏ ô, không H/L; mất dấu `<`; làm tròn 0,010 thành 0,01; không phân biệt kết quả sơ bộ / chính thức; giờ trả kết quả thay giờ lấy mẫu.
- Cổng bệnh nhân đổ kết quả dạng bảng trơn không giải thích (NN/g: người bệnh phải hỏi người khác).
- Mọi tương tác thuốc đều bật hộp thoại chặn → bấm bỏ qua theo phản xạ.
- Ngày `03/04/2026` trong phần mềm ngoại theo tháng/ngày → nhầm ngày.
- Ô "Bạn không muốn huỷ lịch?" (phủ định).
- Danh sách "không nên" mà mục không bắt đầu bằng "Không" → đọc riêng thành lời khuyên ngược.
- Thông báo đẩy "Kết quả HIV của bạn đã có" trên màn khoá.
- Đăng xuất tự động không cảnh báo, mất form đang điền dở.
- Ảnh bệnh nhân trên banner (CUI khuyên không — dễ tin ảnh hơn đọc định danh).
- Trang thông tin bệnh nhân đặt 4–5 hộp cảnh báo đỏ — người đọc sợ, bỏ qua.

---

## Chỗ chưa chắc

1. **NHS CUI đã bị rút (2019)** — luật vẫn cụ thể và có lý do an toàn, nhưng không còn là chuẩn hiện hành; NHS Digital chỉ hứa giữ "phần liên quan an toàn". Đề xuất: bậc C, giữ các luật an toàn (banner, dòng thuốc, ngày giờ, dị ứng); bỏ chi tiết trang trí.
2. **Dạng ngày**: CUI `05-Jan-2009` (tháng chữ để tránh nhầm ngày/tháng) vs vi-VN `05/01/2009`. Đề xuất tạm: `dd/mm/yyyy` cố định (không theo locale máy), năm 4 số, 24h; sản phẩm đa quốc gia hoặc có nhân viên dùng phần mềm Mỹ → `05 thg 1 2009`. Chưa có nguồn Bộ Y tế.
3. **Dấu thập phân tiếng Việt** (`0,5`) vs tài liệu gốc Anh (`0.5`); dấu chấm nghìn vi-VN (`1.000`) có thể bị người quen chuẩn Anh đọc thành `1,000`/`1.0`. Đề xuất (E): theo vi-VN nhất quán toàn sản phẩm, tránh số ≥ 1.000 ở liều bằng cách đổi đơn vị; không trộn hai kiểu.
4. **Khoảng trắng số–đơn vị**: NHS nội dung công chúng `250mg` vs ISMP / CUI `250 mg`. Chọn `250 mg` (lâm sàng + quen tiếng Việt).
5. **Viết hoa biệt dược**: CUI MEDi-003 "HOA cả từ" vs ISMP #3 (2025) "hoa chữ đầu, không HOA cả từ" (để chữ HOA dành cho tall man). Chọn ISMP (mới hơn).
6. **Bảng viết tắt ISMP** không tải được (trang chỉ còn khung, Joint Commission 403). Các mục `U`, `IU`, `QD` xác nhận qua FAQ Joint Commission (kết quả tìm kiếm); số 0 thừa / thiếu, `µg`, `cc`, `QOD`, `MS/MSO4` là kiến thức phổ biến của danh sách đó, chưa đọc tận gốc lần này.
7. **Tên dài trên mobile**: MPB-0054 (không cắt tên) vs NWIS (cắt họ bằng "…" nếu quá dài, giữ họ + chữ đầu tên + mã + ngày sinh). Đề xuất: xuống tối đa 2 dòng, không cắt; nếu vẫn tràn thì theo NWIS.
8. **Định danh Việt Nam**: cấu trúc mã BHYT 15 ký tự / 10 số và ngày chuyển mẫu thẻ — các nguồn tổng hợp không thống nhất (01/4/2021 theo QĐ 1666 vs nơi in thẻ mới từ 2023); BHXH đang chuyển sang mã định danh cá nhân (căn cước 12 số). Chưa có thuật toán kiểm tổng công bố cho mã BHXH (khác NHS modulus 11). Cần kiểm với văn bản BHXH gốc trước khi viết luật ô nhập.
9. **Viết HOA họ tên người Việt**: CUI HOA họ để tách họ / tên; bệnh án VN thường HOA cả họ tên. Chưa có nguồn Bộ Y tế cho giao diện → đề xuất HOA họ (theo CUI) nhưng chấp nhận HOA toàn bộ nếu cơ sở quy định.
10. **Thông báo đẩy và người nhà / uỷ quyền**: chỉ có nguồn nhà cung cấp (E) và suy luận từ Nghị định 13; chưa có hướng dẫn chính thức về giao diện truy cập thay mặt (proxy access).
11. **Telemedicine**: NN/g chỉ có nghiên cứu nhật ký 9 người (telehealth là kênh duy nhất bị chê); không tìm được nghiên cứu có đo về phòng chờ, kiểm thiết bị. Khuôn telemedicine là đề xuất E.
12. **Số liệu cảnh báo**: ngưỡng thời gian tự đăng xuất không có nguồn (CMS không công bố số). Đề xuất tạm: lâm sàng 15 phút, cổng bệnh nhân 30 phút, cảnh báo trước 2 phút (E).
13. **Nghiên cứu thanh số (Zikmund-Fisher)**: chỉ đọc tóm tắt qua tìm kiếm (2014: 1.620 người lớn; 2018: vạch "mức bác sĩ chưa lo" giảm cảm giác khẩn), chưa đọc toàn văn để lấy cỡ hiệu ứng.
14. **Màu cụ thể cho H / HH**: không nguồn nào trong đợt này quy định màu cờ kết quả lâm sàng; chỉ có luật "không màu đơn độc". Phần map token ở mục Màu là đề xuất.
15. **NIST IR 7865** (hướng dẫn EHR cho nhi) chưa đọc được toàn văn; chỉ dùng NIST IR 7804 (bảng kiểm 1A–1E).

---

## URL đã dùng

- NHS care cards: https://service-manual.nhs.uk/design-system/components/care-cards
- NHS warning callout: https://service-manual.nhs.uk/design-system/components/warning-callout
- NHS do and don't lists: https://service-manual.nhs.uk/design-system/components/do-and-dont-lists
- NHS error summary: https://service-manual.nhs.uk/design-system/components/error-summary
- NHS date input: https://service-manual.nhs.uk/design-system/components/date-input
- NHS number pattern: https://service-manual.nhs.uk/design-system/patterns/ask-users-for-their-nhs-number
- NHS how we write: https://service-manual.nhs.uk/content/how-we-write
- NHS numbers, measurements, dates and time: https://service-manual.nhs.uk/content/numbers-measurements-dates-time
- NHS health literacy: https://service-manual.nhs.uk/content/health-literacy
- NHS CUI (lưu trữ) — mục lục: https://pacharanero.github.io/nhs-cui/ · Patient banner: …/guidance/patient-identification-and-information-entry-and-display/patben/ · Micro banner: …/micropatban/ · Date/time: …/datetimedispqig/ · Medication line: …/guidance/medications-management/medlineqig/ · Medication list: …/medlistqig/ · ADR: …/guidance/clinical-noting-and-terminology/advdrugrisks/
- NHS Digital rút CUI: https://digital.nhs.uk/blog/transformation-blog/2019/why-we-are-withdrawing-the-nhs-common-user-interface · ISB 1500–1508: https://digital.nhs.uk/data-and-information/information-standards/information-standards-and-data-collections-including-extractions/publications-and-notifications/standards-and-collections/isb-1500-1508-common-user-interface
- NWIS mobile app data display: https://nwisbeta.github.io/mobile-app-design/standards/data-display
- HL7 FHIR Observation: https://www.hl7.org/fhir/observation.html · AllergyIntolerance: https://www.hl7.org/fhir/allergyintolerance.html · Dosage: https://www.hl7.org/fhir/dosage.html · Datatypes (Quantity): https://www.hl7.org/fhir/datatypes.html
- SMART App Launch: https://hl7.org/fhir/smart-app-launch/scopes-and-launch-context.html · https://jira.hl7.org/browse/FHIR-40006
- ISMP Electronic Guidelines 2025: https://online.ecri.org/hubfs/ISMP/Resources/ISMP_Electronic_Guidelines.pdf · Error-prone abbreviations: https://home.ecri.org/blogs/ismp-resources/list-of-error-prone-abbreviations · Tall man: https://psnet.ahrq.gov/issue/fda-and-ismp-lists-look-alike-drug-names-recommended-tall-man-letters
- Joint Commission FAQ do-not-use: https://jointcommission.org/standards/standard-faqs/hospital-and-hospital-clinics/information-management-im/000001457
- NIST IR 7804 EHR Usability Protocol: https://nvlpubs.nist.gov/nistpubs/ir/2012/NIST.IR.7804.pdf
- AHRQ PSNet alert fatigue: https://psnet.ahrq.gov/primer/alert-fatigue
- CMS Design System: https://design.cms.gov/ · Idle timeout: https://design.cms.gov/components/idle-timeout/
- USWDS sex: https://designsystem.digital.gov/patterns/create-a-user-profile/sex/ · DOB: https://designsystem.digital.gov/patterns/create-a-user-profile/date-of-birth/
- W3C WAI older users: https://www.w3.org/WAI/older-users/ · COGA: https://www.w3.org/TR/coga-usable/
- WCAG 2.2 Understanding: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html · …/timing-adjustable.html · …/contrast-enhanced.html · …/identify-input-purpose.html
- NN/g healthcare customer journeys: https://www.nngroup.com/articles/healthcare-customer-journeys/
- Zikmund-Fisher: https://www.jmir.org/2014/8/e187 · https://www.jmir.org/2018/3/e98/
- HHS health apps / access right: https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/access-right-health-apps-apis/index.html
- Thông báo đẩy (nhà cung cấp, E): https://indigitall.com/en/blog/hipaa-compliant-push-notifications-the-ultimate-guide-for-healthcare-in-2026/
- Nghị định 13/2023/NĐ-CP: https://thuvienphapluat.vn/van-ban/Cong-nghe-thong-tin/Nghi-dinh-13-2023-ND-CP-bao-ve-du-lieu-ca-nhan-465185.aspx · Điều 2: https://hethongphapluat.com/nghi-dinh-13-2023-nd-cp-ve-bao-ve-du-lieu-ca-nhan/dieu-2
- QĐ 1666/QĐ-BHXH mẫu thẻ BHYT: https://thuvienphapluat.vn/van-ban/bao-hiem/Quyet-dinh-1666-QD-BHXH-2020-mau-the-bao-hiem-y-te-458650.aspx · https://thuvienphapluat.vn/hoi-dap-phap-luat/cau-truc-ma-the-bhyt-330924.html
