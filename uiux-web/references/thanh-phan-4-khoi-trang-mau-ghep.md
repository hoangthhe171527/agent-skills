# Thẻ thành phần web — Khối trang & mẫu ghép (thẻ 44–58, 62, 65–66)

Mục đích: thẻ thành phần cùng khuôn (Dùng khi / Không dùng khi · Giải phẫu · Số đo · Trạng thái · Phím & ARIA · Lỗi hay gặp); mục lục cả 66 thẻ ở `thanh-phan.md`. Luật chung ở `04-thanh-phan.md`, thang z ở `06-mau-token.md` §9 — thẻ không lặp lại. Dấu **[Sàn]** đánh dấu ý không được miễn.
Đọc khi: dựng / rà đầu trang, thanh công cụ, thanh chọn nhiều, đầu bản ghi, cặp nhãn–giá trị, nhóm trường, cài đặt, thanh phạm vi, hàng đợi, thanh nút dính, nút thông báo lỗi, bước xem lại, thanh giai đoạn bản ghi, danh sách việc thứ tự tuỳ ý.

---

## Khối trang & mẫu ghép

### 44. PageHeader — đầu trang
**Dùng khi** mọi trang [app] cấp danh sách / tổng quan. **Không dùng khi** trang chi tiết một bản ghi (→ RecordHeader).
- **Giải phẫu**: [breadcrumb] · tiêu đề `h1` [+ số đếm `ink-muted`] · [mô tả một dòng] · hành động bên phải: nút chính + ≤ 2 nút phụ + "⋯". [LocalNav / Tabs ngay dưới].
- **Số đo**: tiêu đề `text-xl`–`text-2xl` (≤ 32, qđ 15); cách nội dung `space-16`–`space-24`; nút cỡ mặc định của gói. Hẹp: hành động phụ gộp vào "⋯", nút chính giữ.
- **Trạng thái**: số đếm theo bộ lọc hiện tại, cập nhật khi đổi; đang tải: tiêu đề hiện ngay, số đếm khung xương.
- **Phím & ARIA**: một `h1` mỗi view; SPA đổi route → cập nhật `<title>` + đưa focus tới `h1`.
- **Lỗi hay gặp**: tiêu đề lặp tên mục sidebar kèm icon to; ba nút chính; mô tả ba dòng đẩy bảng xuống.

### 45. Toolbar — thanh công cụ
**Dùng khi** nhóm ≥ 3 control thao tác trên cùng một vùng (đầu bảng, trình soạn thảo). **Không dùng khi** < 3 control (để rời).
- **Giải phẫu**: trái: tìm + bộ lọc hay dùng; phải: xem / cột · mật độ · xuất · nút chính của vùng. ≤ 5 hành động hiện, còn lại vào "⋯".
- **Số đo**: cao bằng hàng bảng (DataTable); control bậc dưới mặc định một nấc (qđ 7); khe `gap-control`, giữa nhóm `toolbar-group-gap` hoặc kẻ dọc `line`.
- **Trạng thái**: control trong toolbar có đủ 8 trạng thái; bị thay bằng BulkActionBar khi có hàng chọn.
- **Phím & ARIA** (APG Toolbar): `role="toolbar"` + `aria-label`; một điểm dừng Tab; ←/→ đi giữa control, Home / End; ô nhập / select cần chính phím mũi tên đặt cuối hoặc ngoài toolbar. Thanh lọc chỉ gồm ô nhập → không cần `role="toolbar"`.
- **Lỗi hay gặp**: 9 icon không nhãn; nút chính của trang lặp trong toolbar; toolbar xuống 3 hàng khi hẹp (→ gộp "⋯").

### 46. BulkActionBar — thanh "N đã chọn"
**Dùng khi** có ≥ 1 hàng / thẻ đang chọn (qđ 9).
- **Giải phẫu**: "N đã chọn" [· "trên nhiều trang" khi lựa chọn vượt trang hiện tại — qđ 9a] · [link "Chọn tất cả 1.240"] · hành động hàng loạt (≤ 3–4 hiện + "⋯"; phá huỷ cuối) · "Huỷ chọn". Đổi bộ lọc / tìm → lựa chọn bị xoá, thanh trở lại Toolbar + một dòng báo qua `role="status"` (qđ 9a).
- **Số đo**: thay đúng chỗ Toolbar, cao bằng hàng; nền `selected` hoặc `surface-2` để khác Toolbar; danh sách dài cuộn → dính (`z-sticky`).
- **Trạng thái**: số cập nhật theo lựa chọn; đang chạy hàng loạt → tiến độ "12 / 50" + Huỷ khi > 10 s; xong → toast kết quả (đếm thành công / lỗi, link xem lỗi).
- **Phím & ARIA**: số chọn qua `role="status"` ("3 đơn đã chọn"); khi xuất hiện không cướp focus; Esc trong bảng = Huỷ chọn (Hoàn thiện). Hành động phá huỷ → AlertDialog nêu số lượng.
- **Lỗi hay gặp**: thanh nổi đè hàng cuối; không có "Huỷ chọn"; hành động áp cho cả tập lọc mà chỉ ghi "đã chọn 50"; giữ lựa chọn ngầm sau khi đổi bộ lọc (hành động áp lên mục người dùng không còn thấy).

### 47. RecordHeader — đầu trang chi tiết
**Dùng khi** trang / panel chi tiết một bản ghi (đơn, khách, phiếu). Ở chế độ xem, mọi hành động toàn đối tượng (việc kế, Sửa, Nhân bản, Xoá trong "⋯") nằm ở đây; bấm Sửa → chế độ sửa, nút chốt chuyển xuống StickyActionBar (qđ 22a).
- **Giải phẫu**: breadcrumb (hoặc ← về danh sách) · tên bản ghi `h1` · mã (+ CopyButton) · StatusBadge · meta một dòng (người phụ trách, ngày tạo) · hành động: việc tiếp theo của trạng thái hiện tại (chính) + phụ + "⋯" · [Trước / Sau trong danh sách].
- **Số đo**: tên `text-xl`; meta `text-sm` `ink-muted`; mã `tabular-nums`, không cắt; dính khi cuộn ở trang dài (thu gọn còn tên + trạng thái + nút chính; bản thu gọn được cắt tên 1 dòng + tooltip vì `h1` đủ vẫn ở đầu trang — qđ 34d). Highlights (trường tóm tắt ngang dưới tên): ≤ 4 trường, nhãn nhỏ trên giá trị (SLDS page headers · C).
- **Trạng thái**: nút chính đổi theo trạng thái bản ghi (Duyệt → Giao → Đóng); không quyền → ẩn nút; bản ghi khoá → banner chỉ đọc + lý do.
- **Phím & ARIA**: tên là `h1`; Trước / Sau có nhãn ("Đơn trước: #1022"); bản dính không che focus (2.4.11).
- **Lỗi hay gặp**: mã bị cắt "…"; năm nút chính ngang hàng; trạng thái chỉ là màu chữ.

### 48. DescriptionList — cặp nhãn–giá trị
**Dùng khi** hiện thuộc tính của một bản ghi trong trang / panel chi tiết. **Không dùng khi** so sánh nhiều bản ghi (→ DataTable).
- **Giải phẫu**: nhóm có tiêu đề → hàng: nhãn · giá trị [· sửa tại chỗ ✎]. Bố cục: nhãn trái / giá trị phải (≥ 600) hoặc nhãn trên giá trị (hẹp, panel S).
- **Số đo**: nhãn `text-sm` `ink-muted`, cột nhãn ~30–40% hoặc 160–200; giá trị `text-sm` `ink`; hàng cách `space-8`–`space-12`; 1 cột trong panel, 2 cột trên trang rộng (đọc theo hàng).
- **Trạng thái**: thiếu giá trị "—"; sửa tại chỗ: ô thay giá trị, Enter lưu / Esc huỷ, "Đã lưu" ngắn; không quyền sửa → không hiện ✎.
- **Phím & ARIA**: `<dl>` / `<dt>` / `<dd>`; nút ✎ `aria-label="Sửa Số điện thoại"`. **[Sàn]** tiền / ngày / mã không cắt (qđ 26).
- **Lỗi hay gặp**: nhãn và giá trị cùng đậm; căn giá trị theo nhiều mép khác nhau; ẩn trường rỗng làm bố cục nhảy giữa các bản ghi.

### 49. CopyButton — nút chép
**Dùng khi** mã, link, khoá API, số tài khoản cần dán nơi khác.
- **Giải phẫu**: icon chép (16) cạnh giá trị, hoặc nút chữ "Chép".
- **Số đo**: icon button `control-xs` (vùng bấm ≥ 24); đứng sát giá trị `space-4`.
- **Trạng thái**: bấm → icon thành ✓ + nhãn "Đã chép" ~2 s rồi về (**không** `disabled` nút trong lúc hiện "Đã chép" vì làm rơi focus và chặn bấm lại); lỗi quyền clipboard → chọn sẵn chữ + "Nhấn Ctrl+C". Nút chép lặp theo dòng / khối mã: luôn hiện sẵn trên `@media (hover: none)`, chỉ ẩn-hiện theo `:hover` **và** `:focus-within` trên chuột. Không toast.
- **Phím & ARIA**: `aria-label="Chép mã đơn #1023"`; vùng `role="status"` đặt **bên ngoài** `<button>` (con bên trong `<button>` bị trình đọc coi là presentational), xen `\u00A0` khi chép lặp để VoiceOver đọc lại (→ `09 §7`).
- **Lỗi hay gặp**: chép chuỗi khác chuỗi hiển thị (có dấu cách, định dạng); chỉ hiện khi hover.

### 50. FieldGroup — nhóm trường
**Dùng khi** form > ~5 trường chia theo chủ đề (Thông tin chung · Giao hàng · Thanh toán).
- **Giải phẫu**: tiêu đề nhóm (+ mô tả một dòng) → các FormField. Nhóm phụ / nâng cao có thể thu gọn (disclosure).
- **Số đo**: tiêu đề `text-md` 600; cách nhóm trước `space-32`–`space-40`; tiêu đề → trường đầu `space-16`; ≤ ~5 trường mỗi nhóm; trên trang rộng có thể bố cục 2 cột "tiêu đề trái / trường phải" (form vẫn một cột trường).
- **Trạng thái**: nhóm có lỗi → đếm lỗi cạnh tiêu đề khi nhóm thu gọn.
- **Phím & ARIA**: radio / checkbox → `fieldset` + `legend`; nhóm ô nhập → `section` + heading (hoặc `fieldset`). Tiêu đề nhóm là nhãn nhóm, không phải eyebrow trang trí (qđ 27).
- **Lỗi hay gặp**: mỗi nhóm một thẻ có bóng (thẻ lồng thẻ); nhóm 1 trường; tiêu đề nhóm viết HOA giãn chữ.

### 51. SettingRow — hàng cài đặt
**Dùng khi** trang cài đặt: mỗi tuỳ chọn một hàng.
- **Giải phẫu**: tên cài đặt + mô tả phụ (trái) · control (phải): Switch (hiệu lực ngay) / Select / nút "Đổi" mở modal.
- **Số đo**: hàng tối thiểu `control-lg`, padding dọc `space-12`–`space-16`; kẻ ngăn `line`; mô tả `text-sm` `ink-muted`, ≤ 2 dòng; control căn phải, cùng một mép cho mọi hàng.
- **Trạng thái**: Switch đổi ngay + "Đã lưu" tại chỗ; Select / ô trong trang có nút Lưu chung → dùng StickyActionBar; không quyền → chỉ đọc + lý do; do cấp trên đặt → khoá + "Quản trị viên đã đặt".
- **Phím & ARIA**: control có nhãn = tên cài đặt (`aria-labelledby`), mô tả nối `aria-describedby`.
- **Lỗi hay gặp**: trộn switch hiệu lực ngay với ô cần Lưu trong một nhóm; control lệch mép.

### 52. ChartTable — bảng dữ liệu của biểu đồ
**Dùng khi** mọi biểu đồ (qđ 10): bản thay thế dạng bảng.
- **Giải phẫu**: nút bật "Xem bảng" / "Xem biểu đồ" trên khung biểu đồ; bảng: cột trục (kỳ / nhóm) + một cột mỗi series; đơn vị ở tiêu đề cột.
- **Số đo**: theo DataTable mật độ compact; số căn phải `tabular-nums`; cùng định dạng số với biểu đồ.
- **Trạng thái**: cùng tải / trống / lỗi với biểu đồ; cùng bộ lọc, kỳ.
- **Phím & ARIA**: **[Sàn]** `<table>` + `<caption>` = tiêu đề biểu đồ (WCAG 1.1.1, 1.3.1); nút bật dùng `aria-pressed` hoặc đổi nhãn. Có thể ẩn thị giác nhưng vẫn cho trình đọc — vẫn phải có lối cho người nhìn.
- **Lỗi hay gặp**: bảng chỉ có trong file xuất; số làm tròn khác biểu đồ.

### 53. ScopeBar — thanh phạm vi
**Dùng khi** dashboard / báo cáo: chọn phạm vi dữ liệu áp cho cả trang (kỳ, chi nhánh / kho / công ty, so sánh với).
- **Giải phẫu**: Date range (preset) · đơn vị · "So với: kỳ trước" · [Làm mới + "Cập nhật 09:14"]. Đặt ngay dưới PageHeader, trên mọi khối.
- **Số đo**: control `control-sm`–`control-md`; khe `space-8`; dính khi cuộn dashboard dài (`z-sticky`).
- **Trạng thái**: đổi phạm vi → mọi khối tải lại riêng (khung xương từng khối, không trang trắng); phạm vi giữ trong URL và nhớ theo người dùng; khác mặc định → chỉ báo + "Đặt lại".
- **Phím & ARIA**: nhóm `role="group"` + `aria-label="Phạm vi dữ liệu"`; thay đổi xong báo qua `role="status"` ("Đang xem 01/11–27/11, Chi nhánh Hà Nội").
- **Lỗi hay gặp**: mỗi khối một bộ chọn kỳ riêng lệch nhau; phạm vi đang áp không hiện khi in / xuất.

### 54. QueueList — danh sách hàng đợi
**Dùng khi** việc cần xử lý lần lượt (hộp thư, chờ duyệt, phiếu hỗ trợ), thường đi với panel chi tiết (khuôn K7; khối hàng đợi ở K4).
- **Giải phẫu**: dòng: [checkbox] · [avatar / kênh] · tiêu đề + đoạn trích 1 dòng · thời gian · trạng thái / người nhận · chấm chưa đọc. Đầu danh sách: bộ lọc nhanh (Của tôi · Chưa xử lý · Tất cả) + số đếm.
- **Số đo**: dòng 56–72 (hai dòng); trích `text-sm` `ink-muted` cắt 1 dòng (có xem đủ ở chi tiết); thời gian căn phải `text-xs`; chưa đọc = chữ đậm + chấm (không chỉ màu).
- **Trạng thái**: đang mở (nền `selected` + tên đậm); chưa đọc; đã gán; mục mới đến không chèn làm nhảy danh sách → "Có 3 mục mới" (nút). Xử lý xong mục → tự chọn mục kế (tuỳ chọn, nhất quán).
- **Phím & ARIA**: danh sách `ul` / `li` với link / nút; phím J / K (lên / xuống), E (xong) là lối phụ, tắt được (WCAG 2.1.4), hiện trong tooltip. Mục đang mở `aria-current="true"`. Số chưa đọc đổi → `role="status"`.
- **Lỗi hay gặp**: danh sách tự nhảy khi tin mới đến; mất vị trí khi quay lại; chưa đọc chỉ khác màu.

### 55. LocalNav — điều hướng cấp trang
**Dùng khi** khu vực có nhiều trang con (Cài đặt, Báo cáo, hồ sơ khách: Tổng quan · Đơn · Hoạt động). Luật vị trí / số tầng → 01.
- **Giải phẫu**: ngang (dưới PageHeader / RecordHeader, kiểu tab) hoặc dọc (cột trái của khu vực Cài đặt, có tiêu đề nhóm).
- **Số đo**: ngang cao `control-md`, nhãn 1–2 chữ; dọc mục `control-sm`–`control-md`, cột 200–240; nhẹ hơn điều hướng chính về thị giác.
- **Trạng thái**: mục hiện tại ≥ 2 tín hiệu (dọc: nền + đậm; ngang: gạch chân + đậm); tràn ngang → cuộn có nút mũi tên.
- **Phím & ARIA**: `<nav aria-label="Cài đặt">` + danh sách link; mục hiện tại `aria-current="page"`. **Không** dùng `tablist` cho LocalNav đổi URL.
- **Lỗi hay gặp**: trông giống hệt tab trong trang; lặp lại mục của sidebar.

### 56. DangerZone — vùng thao tác nguy hiểm
**Dùng khi** cài đặt / chi tiết có việc không đảo được: xoá workspace, chuyển quyền sở hữu, huỷ gói, xoá toàn bộ dữ liệu.
- **Giải phẫu**: khối cuối trang, tiêu đề "Vùng nguy hiểm" → mỗi việc một hàng: tên + hệ quả một câu (trái) · nút `danger` viền (phải).
- **Số đo**: cách nội dung trên `space-48`; viền `danger` hoặc nền `danger-tint`; hàng như SettingRow.
- **Trạng thái**: bấm → AlertDialog; hệ quả cao → TypeToConfirmDialog §64 (qđ 21, 21a); không quyền → ẩn cả khối.
- **Phím & ARIA**: tiêu đề khối là heading; nút ghi kết quả ("Xoá workspace"), không "Xoá" trơn.
- **Lỗi hay gặp**: nút xoá đặt cạnh nút Lưu; nút `danger` đặc làm nút chính của trang.

### 57. StickyActionBar — thanh nút dính
**Dùng khi** trang sửa / form dài / chứng từ ở **chế độ sửa** mà nút Lưu nằm xa; bước wizard; trang cài đặt có nút Lưu chung. **Không dùng khi** chế độ xem bản ghi (hành động ở RecordHeader §47 — qđ 22a).
- **Giải phẫu**: [MessageButton §62] · [trạng thái "Có thay đổi chưa lưu" / "Đã lưu lúc 10:42"] ··· Huỷ · (Lưu nháp) · nút chính. Thanh chân dính: **căn phải**, nút chính ngoài cùng phải (qđ 22a, cùng chiều chân panel / wizard của qđ 6); form ngắn không dính thì nút cuối form căn trái theo mép ô (qđ 6a; luật chung → 04 §2).
- **Số đo**: cao 56–64, padding `space-12`–`space-16`; nền `surface-1` + kẻ trên `line` (hoặc `elev-1`); `z-sticky`; chừa `padding-bottom` cho nội dung bằng chiều cao thanh.
- **Trạng thái**: hiện hẳn hoặc chỉ hiện khi có thay đổi (chọn một, nhất quán); đang lưu → nút tải; lỗi → ErrorSummary / inline alert, thanh vẫn giữ.
- **Phím & ARIA**: **[Sàn]** không che phần tử đang focus (2.4.11) — dùng `scroll-padding-bottom` bằng chiều cao thanh. Thanh là `footer` / `region` có tên; trạng thái lưu qua `role="status"`.
- **Lỗi hay gặp**: che ô cuối form; hai thanh dính chồng (toast + thanh); nút lặp ở đầu và chân trang; thanh Lưu / Huỷ vẫn hiện khi đang xem.

### 62. MessageButton — nút thông báo của trang
**Dùng khi** form / chứng từ / lưới dài có kiểm tra nghiệp vụ phía máy chủ trả nhiều thông báo (lỗi, cảnh báo, thông tin) gắn vào ô / dòng ở nhiều chỗ (vượt hạn mức, sai lệch đối soát, thiếu giá dòng 3). **Không dùng khi** lỗi kiểm phía trình duyệt lúc gửi (→ ErrorSummary §17 — vẫn bắt buộc); form ngắn; bên trong hộp thoại / popover / panel sửa một phần (thông báo nằm trong chính lớp phủ đó).
- **Giải phẫu**: nút đầu trái StickyActionBar: icon mức nặng nhất + số + chữ ("3 lỗi") → popover: lọc theo mức (Lỗi n · Cảnh báo n · Thông tin n) → danh sách xếp nặng → nhẹ, mỗi dòng: tiêu đề ngắn · vị trí ("Dòng 3 · Đơn giá") · cách sửa → bấm dòng = nhảy tới ô và focus ô. **Một nút mỗi trang.**
- **Số đo**: nút cỡ control của thanh; popover rộng 320–400, `max-height` ~60dvh, cuộn trong; mức = cặp `-tint` / `-ink` + icon + chữ.
- **Trạng thái**: ẩn khi 0 thông báo; sửa xong ô → dòng tương ứng biến mất, số giảm; gửi thất bại → popover mở và nhận focus (E — cùng vai ErrorSummary); ô nằm trong dòng thu gọn / tab khác → mở dòng / tab trước khi focus.
- **Phím & ARIA**: nút `aria-expanded` + `aria-controls`, tên gồm số và mức ("3 lỗi, 1 cảnh báo"); số đổi → `role="status"`; mỗi dòng là nút / link nhảy tới ô. **[Sàn]** lỗi vẫn hiện **tại ô / dòng** (chữ + icon, `aria-invalid` + `aria-describedby`) — MessageButton là bản tổng, không thay lỗi tại chỗ (WCAG 3.3.1 · A).
- **Căn cứ**: Fiori elements messages (màu mức nặng nhất + số, bấm → focus ô) + `sap.m.MessagePopover` (mở từ nút ở thanh chân) · C (xác minh SAPUI5 2026-11-27); vế "không đặt trong hộp thoại" · E.
- **Lỗi hay gặp**: "Có 12 lỗi" bằng toast tự tắt; danh sách không link tới ô; nút chỉ có icon; mỗi khối một nút thông báo riêng.

### 58. ReviewSummary — bước xem lại
**Dùng khi** trước khi gửi tiền, ghi sổ, nộp bài thi, đặt chỗ (qđ 21, WCAG 3.3.4). Có bước này thì không thêm hộp thoại xác nhận.
- **Giải phẫu**: các nhóm đã nhập (DescriptionList), mỗi nhóm có "Sửa" quay về đúng bước / trường · khối tổng (số tiền, phí, tổng cuối đậm nhất) · điều khoản (nếu có) · nút kết quả "<Việc> · <số tiền>" ("Chuyển 12.500.000 ₫").
- **Số đo**: tổng cuối `text-lg`–`text-xl` `tabular-nums`, căn phải; nhóm cách `space-24`.
- **Trạng thái**: sửa xong quay lại Xem lại (không về bước đầu); đang gửi → nút tải, chặn gửi trùng; lỗi → giữ dữ liệu, báo tại khối liên quan; xong → trang kết quả có mã tham chiếu.
- **Phím & ARIA**: tiêu đề `h1`/`h2` "Xem lại trước khi gửi"; link "Sửa" có ngữ cảnh ("Sửa người nhận"). **[Sàn]** số tiền hiện đủ, khớp số sẽ ghi.
- **Lỗi hay gặp**: Xem lại thiếu phí / tổng; "Sửa" xoá dữ liệu các bước sau; nút ghi "Tiếp tục" ở bước cuối.

### 65. StagePath — thanh giai đoạn của bản ghi
**Dùng khi** bản ghi đi qua các giai đoạn nghiệp vụ có thứ tự và người dùng đổi giai đoạn bất kỳ lúc nào (lead, deal, phiếu hỗ trợ, đơn qua duyệt nhiều bậc). Đặt ngay dưới RecordHeader (K2). **Không dùng khi** luồng nhập liệu có Tiếp / Quay lại (→ Stepper §38); trạng thái 2–3 giá trị không thứ tự (→ StatusBadge).
- **Giải phẫu**: dải bước ngang, mỗi bước = tên + trạng thái (xong ✓ · hiện tại · chưa · đang xem); bước cuối là **một** kết cục chọn khi đóng: **Thắng** hoặc **Thua** (hai kiểu khác nhau, không phải hai bước nối nhau) · nút phải dải: "Đánh dấu hoàn thành giai đoạn" (sang bước kế); người dùng chọn bước khác → nút thành "Đặt làm giai đoạn hiện tại" (lùi / nhảy được) · (▾ panel hướng dẫn: trái ≤ 5 trường chính của giai đoạn, sửa tại chỗ; phải hướng dẫn ≤ 1.000 ký tự).
- **Số đo**: co theo **bề rộng vùng chứa** (container query), không theo viewport: nhỏ 360–564, vừa 565–1280; tràn → cuộn ngang có nút cuộn; vùng hẹp hiện tên rút gọn + tooltip đủ. Bước cao `control-md`; nút của dải là nút chính của vùng dải (qđ 5: một nút chính mỗi vùng).
- **Trạng thái**: giai đoạn của bản ghi khác bước đang xem — giai đoạn hiện tại có chữ "Giai đoạn hiện tại" + `aria-current="step"` (E); đang lưu → nút tải; trường chính bắt buộc chưa điền → nút nói thiếu gì, mở panel tới ô (qđ 4, không `disabled` trơn); chọn Thua → hỏi lý do (E). Đổi giai đoạn bằng kéo thẻ Kanban (K8) cũng phải làm được ở đây.
- **Phím & ARIA**: **[Sàn]** bước xong có ✓ + chữ sr "đã xong", bước hiện tại có chữ — không chỉ đổi màu (WCAG 1.4.1). **[Sàn]** vai + trạng thái đọc được (4.1.2) — theo SLDS: không có panel hướng dẫn → `role="listbox"` + `aria-orientation="horizontal"`, bước `role="option"` + `aria-selected` = bước đang xem; có panel → `tablist` / `tab` + `aria-expanded` theo panel. **[Sàn]** ←/→ đi giữa bước, focus và chọn cùng lúc (2.1.1).
- **Căn cứ**: SLDS Path + Trailhead Path & Kanban · C; mẫu `listbox` cho dải bước lạ so với APG — thử với trình đọc màn hình trước khi lên Ổn định.
- **Lỗi hay gặp**: bước chỉ khác màu; "Thắng → Thua" là hai bước nối nhau; đổi giai đoạn chỉ bằng kéo Kanban; trường chính của giai đoạn không hiện nơi đổi giai đoạn → điền thiếu.

### 66. TaskList — danh sách việc thứ tự tuỳ ý
**Dùng khi** một việc lớn chia nhiều phần, người dùng **không làm hết một lần** hoặc cần tự chọn thứ tự (hồ sơ ghi danh, thiết lập ban đầu, onboarding tài khoản — K10). **Không dùng khi** thứ tự bắt buộc (→ Stepper §38, K6); việc có người phụ trách + hạn (→ `nganh/du-an-cong-viec.md`).
- **Giải phẫu**: (tóm tắt "Đã xong 3 / 7 phần") · nhóm có tiêu đề ngắn giải thích nhóm → dòng: tên việc (ngắn, chữ thường đầu câu) · (gợi ý ≤ 1 câu ngắn, không link, không dấu chấm) · trạng thái bên phải · nút gửi cuối trang chỉ chạy khi **mọi** việc "Đã xong".
- **Số đo**: dòng ≥ `control-lg`, kẻ ngăn `line`; trạng thái căn phải, cùng một mép.
- **Trạng thái**: "Đã xong" = **chữ thường, không nền** (`ink`); việc cần làm ("Chưa xong", "Đang làm", "Có lỗi") = tag StatusBadge — việc còn phải làm mới nổi, không tô xanh "Xong". Việc chưa làm được (thiếu điều kiện) không là link, nêu điều kiện. Quay lại từ một việc → về đúng danh sách, trạng thái cập nhật.
- **Phím & ARIA**: `ul` / `li`; **cả dòng bấm được** nhưng chỉ **một** link (tên việc, phủ dòng bằng `::after`); trạng thái nối vào link bằng `aria-describedby`; tiêu đề nhóm là heading.
- **Căn cứ**: GOV.UK task list (DfE dẫn) · C.
- **Lỗi hay gặp**: "Xong" xanh đậm nổi hơn việc cần làm; ép thứ tự nhưng vẫn dùng task list; dòng có nhiều link / nút con; nút gửi bấm được khi còn việc chưa xong mà không nói việc nào.

---

## Soát nhanh
- Thành phần trong màn có thẻ ở đây? Thiếu → thêm thẻ trước khi dùng.
- Đủ "Không dùng khi" — có đang dùng nhầm (select ≤ 3, switch có Lưu, tab làm lọc, menu cho nav)?
- Số đo lấy từ token; vùng bấm, tương phản viền / chữ đạt?
- Phím & ARIA đúng mẫu APG; focus vào / ra lớp phủ đúng?
- Bảng: căn, đơn vị, dính, chọn nhiều, trạng thái tải / trống / lỗi, giữ URL?
- Mọi ý [Sàn] trong thẻ đã đạt?
