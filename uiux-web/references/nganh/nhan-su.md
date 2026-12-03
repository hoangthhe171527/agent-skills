# Gói ngành: Nhân sự (HR)

Trạng thái: **Nháp** — luật chính từ Cloudscape (create, details — C), PatternFly (wizard — C), Primer (saving — C), Fiori (nháp-khoá, messaging, value help — C, xác minh 2026-11-27 qua SAPUI5 / SAP CAP — `nghien-cuu/xac-minh-fiori-redwood.md`; chỉ Chuẩn), Moodle grader (lưới — C), W3C COGA (C), luật chốt kỳ của lõi (WCAG 3.3.4 · A), Nghị định 13/2023 (dữ liệu nhạy cảm). **Tuyển dụng, đánh giá, sơ đồ tổ chức: đề xuất E** (chưa có nguồn chính thức đọc được). Chưa chụp đo sản phẩm thật. Chụp đo 27/11: phần lõi chưa đo được vì cần đăng nhập — giữ trạng thái (`nghien-cuu/do-san-pham-nganh-2711.md` §7). Khổ 1440.

Đọc khi: dựng trang hồ sơ nhân viên, tuyển dụng, chấm công / ca, nghỉ phép, lương, đánh giá, sơ đồ tổ chức, hoặc khu tự phục vụ của nhân viên. Duyệt nhiều cấp, nháp-khoá, in chứng từ → `erp-b2b`; đào tạo nhân viên → `lms`.

## 1. Nhận diện + nhánh

Dấu hiệu: đối tượng là **người** (mã NV, phòng ban, chức danh, hợp đồng), dữ liệu theo **kỳ** (công tháng, kỳ lương, kỳ đánh giá), vai nhân viên tự xem / tự gửi đơn.

| Nhánh | Dấu hiệu | Trang trung tâm | Khác biệt |
|---|---|---|---|
| **A. Hồ sơ & tổ chức** | Nhân viên, hợp đồng, phòng ban | Hồ sơ K2 có tab | Dữ liệu nhạy cảm; nhiều người sửa |
| **B. Tuyển dụng** (E) | Tin tuyển, ứng viên, phỏng vấn | Pipeline ứng viên K8 ↔ bảng | Loại có lý do; thư gửi ứng viên xem trước |
| **C. Chấm công & ca** | Công người × ngày, ca, OT | K22 lưới công · K9 lịch ca | Ký hiệu công; chốt công theo kỳ |
| **D. Nghỉ phép** | Đơn nghỉ, số dư, duyệt | Form đơn ngắn + Worklist duyệt | Số ngày tự tính; số dư hiện ngay |
| **E. Lương** | Kỳ lương, bảng lương, phiếu lương | K22 bảng lương → Xem lại → khoá | Như ghi sổ: chốt rồi không sửa |
| **F. Đánh giá** (E) | Kỳ đánh giá, mục tiêu, tự đánh giá | Biểu mẫu nhiều bước | Tự lưu nháp; nộp có Xem lại |
| **G. Tự phục vụ** | "Của tôi": đơn, phiếu lương, lịch làm | Trang việc cần làm | Dùng ít, hay trên điện thoại; form ngắn |

## 2. Người dùng & việc chính

- **HR** (cả ngày): tra / sửa hồ sơ, thêm nhân viên, chốt công / lương (nhiều lỗi kiểm tra), báo cáo theo phòng.
- **Quản lý trực tiếp**: duyệt nghỉ / OT (hàng đợi nhỏ), xem lịch nhóm, đánh giá. **Kế toán lương**: bảng lương, điều chỉnh, xuất.
- **Nhân viên** (ít, hay trên điện thoại): xin nghỉ, xem số dư, xem phiếu lương, cập nhật thông tin cá nhân. Việc chính trang đầu của vai này: "Việc cần làm" + số dư phép.

## 3. Điều hướng

- Sidebar Nhân sự › Nhân viên · Tuyển dụng · Chấm công · Nghỉ phép · Lương · Đánh giá · Sơ đồ tổ chức (`01-dieu-huong.md`). Huy hiệu **số** trên hàng đợi chờ duyệt (qđ 25).
- Khu **Của tôi** (tự phục vụ) tách khỏi khu quản trị: vai nhân viên chỉ thấy khu này (không có quyền → ẩn, qđ 4).
- Ctrl/⌘+K tìm người theo mã / tên; K19 tra hồ sơ theo mã khi HR làm theo giấy tờ (tuỳ). Kỳ (tháng công, kỳ lương) nằm trong URL.

## 4. Trang chủ chốt

### Danh sách nhân viên · [app] → K1
- VariantSelect (Đang làm · Thử việc · Đã nghỉ) · tìm · lọc phòng / chức danh → bảng: mã · họ tên · phòng · chức danh · ngày vào · trạng thái. Phòng ban → nhân viên → hồ sơ khi cần giữ ngữ cảnh → K21.

### Hồ sơ nhân viên · [app] → K2
- RecordHeader (tên đầy đủ, mã, chức danh, phòng, trạng thái) → tab Thông tin · Hợp đồng · Công · Nghỉ phép · Lương · Đánh giá · Lịch sử. Tab là cửa vào tài nguyên liên quan: xem trước 3–5 dòng + "Xem tất cả" (Cloudscape details hub).
- Lương, số tài khoản, CCCD, sức khoẻ: che mặc định + "Hiện" (theo quyền, có ghi nhật ký).

### Thêm nhân viên / onboarding · [app] → K3 hoặc K6
- ≤ 15 trường chính, ≤ 5 nhóm → một trang (K3); nhiều nhóm hơn (cá nhân, hợp đồng, lương, tài khoản, thiết bị…) → wizard 3–5 bước, tối đa 7 (K6). Vùng chính chỉ có trường bắt buộc không có mặc định tốt + trường ≥ 80% HR cần; còn lại trong "Thông tin thêm" thu gọn.
- Kết bằng Xem lại theo bước; tạo tài khoản / gửi lời mời chạy nền → màn tiến độ → màn hoàn tất có link tới hồ sơ.

### Tuyển dụng · [app] → K8 ↔ K1 (E)
- Cột giai đoạn: Mới · Sàng lọc · Phỏng vấn · Đề nghị · Nhận việc; Loại là hành động, không là cột kéo vào. Thẻ: tên · vị trí ứng tuyển · nguồn · ngày ứng tuyển. Hồ sơ ứng viên K2: CV xem tại chỗ · đánh giá theo tiêu chí · lịch phỏng vấn · trao đổi.

### Bảng công tháng · [app] → K22
- Người × ngày, ký hiệu công + chú giải luôn thấy; ô ghi đè (khác máy chấm công) có dấu + ai / lúc nào; cột tổng (công, phép, OT) chỉ đọc. Chốt công → MessageButton (lỗi nhóm theo người: thiếu chấm ra, trùng ca…) → Xem lại → khoá kỳ.

### Lịch ca · [app] → K9 (timeline người × ngày)
- Đổi ca bằng "Chuyển sang…" + kéo thả (lõi K9, §DragHandle + DropIndicator); trùng ca / vượt giờ cảnh báo khi tạo.

### Nghỉ phép · [app] → K3 (đơn) + K1 Worklist / K7 (duyệt) + K20 (báo cáo)
- Đơn: loại · từ → đến (cả ngày / nửa ngày) · **số ngày tự tính** · **số dư trước → sau** · người duyệt · lý do. Duyệt: thấy người cùng nhóm nghỉ trùng ngày; Từ chối có lý do (→ `erp-b2b` §5).

### Kỳ lương · [app] → K1 → K22 → ReviewSummary
- Bảng lương chỉ đọc mặc định; điều chỉnh tay ở chế độ sửa (ô ghi đè có dấu). Chốt lương = Xem lại: số người · tổng thực lĩnh · chênh so kỳ trước (số + %) → khoá kỳ. Phiếu lương nhân viên: K2 in được, tiền đủ số.

### Sơ đồ tổ chức · [app] → **KHUÔN MỚI: Sơ đồ tổ chức** (E)
- Cây dọc thu / mở (tên · chức danh · số cấp dưới) + **chế độ danh sách thụt cấp** tương đương; tìm người → mở nhánh và focus nút đó; bấm nút → panel hồ sơ tóm tắt.

### Tự phục vụ · [app] → K4 biến thể "việc cần làm" + K3 ngắn
- Việc cần làm (đơn chờ duyệt của tôi, phiếu lương mới, việc onboarding) · số dư phép theo loại · lối tắt Xin nghỉ / Xem phiếu lương. < 840: một cột, form một cột, nút gửi 44.

## 5. Luật kiểm được

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chốt công / chốt lương → Xem lại (số người, tổng tiền, chênh so kỳ trước) trước khi khoá kỳ | — | [app] | Sàn | WCAG 3.3.4 · A; qđ 21 |
| Kỳ đã chốt không sửa; mở khoá chỉ người có quyền, bắt buộc lý do, ghi nhật ký; điều chỉnh sau chốt bằng khoản truy lĩnh / truy thu kỳ sau | — | [app] | Sàn | an toàn số liệu · qđ 21 |
| Sơ đồ tổ chức có cấu trúc đọc được (cây / danh sách thụt cấp có ngữ nghĩa), không chỉ hình vẽ | — | [app] | Sàn | WCAG 1.3.1 · A |
| Đơn nghỉ: số ngày do hệ thống tính theo lịch làm việc + ngày lễ; hiện số dư trước và sau khi gửi | — | [app] | Chuẩn | W3C COGA (không dựa tính toán) · C |
| Duyệt nghỉ: thấy ai cùng nhóm nghỉ trùng khoảng ngày | — | [app] | Chuẩn | E |
| Thêm nhân viên: ≤ 15 trường chính / ≤ 5 nhóm → một trang; hơn → wizard 3–5 bước (≤ 7) | 15 · 5 · 3–5 (≤ 7) | [app] | Chuẩn | Cloudscape create · C |
| Vùng chính của form tạo chỉ chứa bắt buộc không có mặc định tốt + trường ≥ 80% người dùng cần; còn lại thu gọn | 80% | [app] | Chuẩn | Cloudscape single-page create · C |
| Hồ sơ nhiều HR cùng sửa → nháp-khoá "Đang sửa bởi …" (→ `erp-b2b` §5) | — | [app] | Chuẩn | Fiori draft · C |
| Chốt công / lương trả nhiều lỗi → MessageButton nhóm theo người, dòng nhảy tới ô | 1 nút / trang | [app] | Chuẩn | Fiori elements messages + MessagePopover `groupItems` · C |
| Chọn nhân viên / phòng từ tập lớn: ValueHelpDialog cột mã · tên · phòng · chức danh; ≤ 10 → Select | > 10 | [app] | Chuẩn | Fiori elements value help dialog · C; PatternFly · C |
| Ký hiệu công có chú giải luôn thấy; mỗi ô đọc được tên đầy đủ ("Nghỉ phép nửa ngày") qua tooltip + chữ ẩn | — | [app] | Chuẩn | WCAG 1.3.1 · A (tinh thần); E |
| Tự phục vụ: một kiểu lưu, một nút gửi, không khoá nút gửi; báo kết quả tại chỗ hoặc banner sau chuyển trang | 1 | [app] | Chuẩn | Primer saving · C |
| Dữ liệu sức khoẻ, đời tư (dữ liệu cá nhân nhạy cảm) và lương, số tài khoản: che mặc định, hiện theo quyền, có nhật ký xem / xuất | — | [app] | Chuẩn | Nghị định 13/2023 · A (phần nhạy cảm); E |
| Màn thu thập dữ liệu nhạy cảm (sức khoẻ, khám tuyển) nói rõ loại dữ liệu, mục đích, ai xem | — | [app] | Sàn | Nghị định 13/2023 Đ.11 · A (đối chiếu văn bản gốc) |
| Tuyển dụng: không hỏi tuổi, giới, ảnh, tình trạng hôn nhân khi không bắt buộc cho vị trí; hỏi thì nói vì sao | — | [app] | Chuẩn | USWDS (hỏi khi cần) · C |
| Loại ứng viên: lý do bắt buộc (nội bộ); thư gửi ứng viên xem trước, gửi có thể hẹn giờ / huỷ trong khung ngắn | — | [app] | Chuẩn | E |

Đã ở lõi / gói khác: duyệt nhiều cấp, từ chối có lý do (→ `erp-b2b`) · lưới công (→ K22) · lịch ca (→ K9) · kéo thả có lối thay (→ §DragHandle + DropIndicator) · tiền đủ số (→ qđ 26).

## 6. Thành phần riêng

Lõi dùng ở đây: DataTable · VariantSelect · ValueHelpDialog · MessageButton · RecordHeader · Tabs · Stepper · ReviewSummary · Kanban card · Timeline.

**LeaveBalance** — mỗi loại phép một hàng: Được hưởng · Đã dùng · Chờ duyệt · **Còn** (đậm, tabular, đơn vị "ngày"); trong form đơn hiện "Còn 8 ngày → sau đơn này 6 ngày".

**AttendanceCell + Legend** — ô ký hiệu công (chữ, không chỉ màu) + chú giải dính trên lưới; ô ghi đè có dấu góc + tooltip; ô thiếu dữ liệu chữ "Thiếu giờ ra".

**PayslipView** — phiếu lương: kỳ · thu nhập (từng khoản) · khấu trừ (bảo hiểm, thuế, khác, có "−") · **Thực lĩnh** đậm; in được (`@media print`), tiền đủ số.

**OrgChart** (E) — cây dọc + chế độ danh sách; nút: avatar 32 · tên · chức danh · số cấp dưới · thu / mở; `tree` theo APG khi điều hướng bằng phím, hoặc danh sách lồng `ul` khi chỉ đọc.

**MaskedValue** — giá trị nhạy cảm "•••• ₫" + nút "Hiện" (`aria-pressed`, tên "Hiện lương"); tự che lại khi rời trang.

**Icon nghiệp vụ** (Lucide; quy tắc dùng → 17): nhân viên `user` / `users` · hồ sơ `id-card` · tuyển dụng `user-plus` · chấm công `clock` · ca `calendar-clock` · nghỉ phép `calendar-x` · lương `banknote` · phiếu lương `file-text` · đánh giá / mục tiêu `target` · sơ đồ tổ chức `network` · tự phục vụ `circle-user` · nhạy cảm (che) `eye-off`.

## 7. Ngoại lệ có điều kiện với lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Tiền hiển thị đủ số, không che / cắt (qđ 26) | Che lương / số tài khoản bằng "••••" + nút Hiện | Trường lương / tài khoản trong hồ sơ, bảng lương ở chế độ xem; người xem có quyền mở | E; Nghị định 13/2023 |
| Mỗi trang một cách lưu (K5) | Tự lưu nháp đánh giá + nút Nộp riêng | Biểu mẫu đánh giá dài nhiều phiên (Nộp là hành động hệ quả, không phải Lưu) | 16 §13 |

## 8. Lỗi hay gặp

- Form thêm nhân viên 40 trường một trang, không nhóm.
- Chốt lương báo "Có 12 lỗi" bằng toast, không chỉ người nào.
- Hai HR mở cùng hồ sơ, cả hai lưu, mất thay đổi.
- Đơn nghỉ bắt nhân viên tự đếm ngày; không thấy số dư.
- Bảng công chỉ phân biệt bằng màu ô.
- Lương hiện trong danh sách nhân viên cho mọi người xem.
- Sơ đồ tổ chức là ảnh / canvas không đọc được, không tìm được người.
- Kỳ lương đã chốt vẫn sửa được ô.

## 9. Chưa kiểm

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Tuyển dụng, đánh giá, sơ đồ tổ chức: không nguồn chính thức đọc được | Khuôn ở §4 (E); chụp đo ≥ 3 sản phẩm trước khi lên Thử |
| Luật Fiori đã xác minh qua SAPUI5 (2026-11-27) | Có thể nâng khi gói đủ điều kiện khác |
| Phiếu lương theo quy định VN (BHXH, BHYT, BHTN, thuế TNCN, giảm trừ gia cảnh) | Liệt kê từng khoản theo mẫu của doanh nghiệp; đối chiếu văn bản hiện hành trước khi thành luật |
| Phạm vi "dữ liệu nhạy cảm" của Nghị định 13 với lương / tài khoản | Che mặc định như dữ liệu nhạy cảm (an toàn hơn) tới khi đối chiếu văn bản gốc |
| Chấm công nửa ngày, ca qua đêm, nhiều lần vào / ra | Ô hiển thị tổng + mở chi tiết các lần chấm; ca qua đêm gắn ngày bắt đầu ca (E) |

## 10. Tham chiếu

- Tài liệu: Cloudscape (create, single-page create, multi-page create, details) · PatternFly (wizard) · Primer (saving) · SAP Fiori (draft, messaging, value help — SAPUI5 / CAP [đọc] 2026-11-27) · Moodle (Grader report) · W3C COGA · USWDS (create a user profile) · WCAG 2.2 (3.3.4, 1.3.1) · Nghị định 13/2023/NĐ-CP. URL: `nghien-cuu/tl-ds-doanh-nghiep.md`, `tl-y-te.md` (Nghị định 13).
- Sản phẩm để xem mẫu (chưa chụp đo): Workday, BambooHR, Personio, Rippling, Tanca, Base HRM, MISA AMIS HRM.
