# 02a · Khuôn trang [app]

Mục đích: khuôn của bề mặt thao tác — K1–K12 và K19–K22 (K6, K11, K12 cũng dùng ở [mkt]).
Đọc khi: dựng / rà một trang [app] đã chọn K-số ở mục lục `02-khuon-trang.md`. Ký hiệu, luật chung mọi khuôn, khuôn riêng gói → 02.

## [app]

### K1 · Danh sách + bảng
Khi nào: tập bản ghi cùng loại cần quét, lọc, so sánh, làm hàng loạt (đơn, khách, sổ quỹ, tồn kho). Mặc định là bảng; lưới thẻ chỉ khi ảnh là thông tin chính.
```
▭ [Đầu trang: h1 + tổng "1.240 đơn" | nút chính]
↓ (Dải KPI 3–5 ô cao bằng nhau)              chỉ khi trả lời câu hỏi của trang
▭ [Thanh công cụ: Tìm · Lọc · Chế độ xem đã lưu · Cột/mật độ · Xuất]   cao = hàng
↓ (Chip lọc đã áp · "Xoá tất cả" · số kết quả)
↓ [Bảng: đầu cột dính, cột định danh đầu]    hàng 32 / 40 / 48 (qđ 9)
▭ [Phân trang chân: "1–50 / 1.240" · 25/50/100 · Trước/Sau]
```
- Chọn nhiều → thanh "N đã chọn · hành động · Huỷ" thay thanh công cụ (qđ 9, `16-mau.md` §6). Lọc / sắp → `16-mau.md` §4; phân trang → `16-mau.md` §5.
- Mở bản ghi: link ở cột định danh → trang K2; hoặc panel phải **nonmodal** 420–600 giữ bảng, bộ lọc, vị trí cuộn; bản ghi đang mở nằm trong URL.
- Thành phần: PageHeader · Toolbar · SearchField · FilterChip · VariantSelect · DataTable · BulkActionBar · Pagination · SidePanel.
- Trạng thái riêng: không khớp lọc ("Xoá bộ lọc", giữ thanh công cụ) · đang tải lại khi lọc (làm mờ bảng, không nhảy đầu trang) · đang ẩn cột / đang lọc luôn báo.
- Lỗi hay gặp: lưới thẻ cho dữ liệu cần so sánh · bảng rỗng vẫn hiện đầu cột + phân trang · Back mất bộ lọc · ≥ 3 nút hành động lộ trên mỗi hàng · KPI trang trí không liên quan danh sách.

### K2 · Chi tiết bản ghi
Khi nào: một đối tượng có nhiều mặt (khách hàng, đơn, hợp đồng, phiếu).
```
▭ [Breadcrumb]
▭ [Đầu bản ghi: h1 tên đầy đủ (xuống dòng, không cắt) · mã (nút chép) · trạng thái · người phụ trách]
  [ ≤ 1 nút chính · ≤ 2 nút phụ · "⋯" ]       ( Trước / Sau )
▭ (Tab trang: Tổng quan · Đơn · Hoạt động · Tệp)   đổi route (01 §6)
↓ [Thân 2 cột: chính 2/3 | cột phụ 1/3, ≥ 320]   ≥ 1200; hẹp: cột phụ xuống dưới
↓   chính: nhóm thông tin, bảng liên quan (5 dòng + "Xem tất cả")
↓   cột phụ: thuộc tính chính, liên hệ, liên quan
↓ (Dòng thời gian: ô ghi chú trên đầu, mới nhất trên, gộp theo ngày)
```
- Tỉ lệ thân 2/3 – 1/3 (`2fr` / `1fr`), cột phụ ≥ 320; trang giữ bề rộng tối đa, không tràn toàn khung (qđ 34d · SLDS layout + Polaris resource details · C). Gói được nâng cột phụ khi nó chứa bảng / timeline (vd `nganh/crm.md` §7). h1 không cắt; RecordHeader dính bản thu gọn được cắt tên 1 dòng vì h1 đủ vẫn ở đầu trang (qđ 34d).
- Bản ghi đi qua giai đoạn nghiệp vụ (deal, phiếu, đơn qua duyệt nhiều bậc) → StagePath ngay dưới đầu bản ghi (`thanh-phan §StagePath`).
- Sửa trường đơn tại chỗ, nhiều trường → panel / K3 (`16-mau.md` §7). Việc hiếm (nhân bản, xoá, lưu trữ) vào "⋯", xoá ở cuối menu.
- Thành phần: Breadcrumb · RecordHeader · StatusBadge · Tabs (link) · DescriptionList · Timeline · CopyButton · (StagePath).
- Trạng thái riêng: không tồn tại / đã xoá (K12 404 trong vỏ + lối về danh sách) · chỉ đọc (icon khoá + lý do) · người khác đang sửa · đã lưu trữ (banner + Khôi phục).
- Lỗi hay gặp: cặp "Nhãn: Giá trị" lặp vô nghĩa · tên bị cắt "…" ở h1 · 6 nút ngang hàng ở đầu · tab đổi panel nhưng URL không đổi · dòng thời gian không có người / giờ.

### K3 · Tạo / sửa
Khi nào: tạo hoặc sửa một đối tượng. Chọn bề mặt theo qđ 20: **≤ 5 trường → modal** (S/M/L ≈ 400/600/800) · **> 5 trường hoặc cần nhìn bảng → panel phải** · **nhiều bước / phức tạp / chứng từ → trang riêng**.
```
Trang form ngắn:                              Trang chứng từ / form dài (đơn, phiếu, nhập kho) — chế độ sửa:
▭ [Breadcrumb · h1 "Tạo khách hàng"]          ▭ [h1 + số phiếu + trạng thái "Nháp"]
↓ [Nhóm (h2) → trường, một cột]               ↓ [8 cột: đối tác, dòng hàng sửa được] | [4 cột ▭: tóm tắt dính:
↓   max ~640–720                              ↓   tạm tính · chiết khấu · thuế · TỔNG đậm tabular]
↓ [Nút: Lưu (chính, trái) · Huỷ]              ▭ [Chân dính, căn phải: (MessageButton) ··· Huỷ · Lưu nháp · Xác nhận]
```
- **Chỗ đặt hành động (qđ 22a)**: chế độ **sửa** form dài / chứng từ → Lưu · Huỷ · nút chốt ở StickyActionBar **chân dính, căn phải**, MessageButton đầu trái cùng thanh; chế độ **xem** → hành động toàn đối tượng (việc kế · Sửa · "⋯") ở RecordHeader (K2), không có thanh chân. Form ngắn không dính: nút cuối form theo qđ 6.
- Khoảng, nhãn, lỗi, bắt buộc: qđ 22 + `thanh-phan.md` §FormField. Đóng khi có thay đổi: `16-mau.md` §2. Tiền đi / ghi sổ: bước Xem lại (qđ 21). Lỗi nghiệp vụ nhiều chỗ từ máy chủ: §MessageButton (lỗi kiểm trình duyệt vẫn ở ErrorSummary).
- Thành phần: Modal dialog · SidePanel · FormField · FieldGroup · ErrorSummary · Button · StickyActionBar · MessageButton.
- Trạng thái riêng: đang gửi (nút "Đang lưu…", chặn gửi đôi) · lỗi server (giữ dữ liệu, tóm tắt lỗi nhận focus) · có nháp ("Khôi phục nháp lúc 09:42?") · xung đột phiên bản (`16-mau.md` §13).
- Lỗi hay gặp: modal 12 trường cuộn · modal mở modal · form 2 cột so le · nút Reset · nút chính bị `disabled` không lý do ở form dài (qđ 4) · chứng từ dài đặt nút chốt ở đầu trang khi đang sửa · thanh Lưu / Huỷ vẫn hiện ở chế độ xem.

### K4 · Dashboard
Khi nào: theo dõi / điều hành; mỗi dashboard **một mục đích** (vận hành = hành động ngay; phân tích = xem sau) — qđ 11.
```
▭ [h1 + thanh phạm vi: kỳ · chi nhánh/đội | "Cập nhật 09:42" · làm mới]
↓ [Câu trả lời chính: khối lớn nhất, trên-trái]   (một dòng phát hiện + nút dẫn tới việc)
↓ (Hàng KPI cao bằng nhau)                        giá trị 16–40 (qđ 11)
↓ [Biểu đồ chính 8 cột | hàng đợi "Cần duyệt / Quá hạn" 4 cột]
↓ (Bảng phân tích phụ: 4–6 dòng + "Xem tất cả")
```
- Ở 1440×900 thấy đủ khối chính + vài dòng đầu mỗi khối; khối gấp (hạn, SLA, lỗi) đứng trước bảng dài. Mỗi số / khối bấm được dẫn tới K1 đã lọc tương ứng.
- **Tổng quan thuần xem (chỉ đọc), ít chữ & biểu đồ trực quan**: `Tổng quan` chỉ dùng để theo dõi và điều hướng đọc chi tiết — **không đặt nút `+ Tạo` / CRUD** trên trang này (chỉ giữ bộ lọc kỳ thời gian bên phải); bỏ mô tả dài/banner giải thích thừa dưới tiêu đề, tối đa 1 nhãn trạng thái mỗi dòng bảng; Tổng quan và Báo cáo bắt buộc có biểu đồ cột hoặc tròn kèm số liệu `tabular-nums` và chú giải rõ; các màn có nhiều nhóm bảng nghiệp vụ chuyển sang **tab ngang** (`.pill-tabs`) thay vì xếp dọc cuộn dài. *(Sai: nút `+ Tạo đơn` trên Tổng quan và 2 bảng xếp dọc; Đúng: Tổng quan chỉ đọc + 2 tab ngang gọn dưới biểu đồ)* — nguồn: 2026-12-18, prototype Evovi ERP v2.6.0, góp ý người dùng.
- Biểu đồ, delta, màu: qđ 10, 11 + `04-thanh-phan.md` §Biểu đồ.
- Thành phần: ScopeBar · KpiCard · ChartCard · ChartTable (bảng thay thế) · QueueList.
- Trạng thái riêng: mỗi khối tải / trống / lỗi **độc lập** (khung xương đúng chiều cao) · dữ liệu cũ (ghi giờ cập nhật cuối) · kỳ chưa có dữ liệu.
- Lỗi hay gặp: tường KPI không câu hỏi · icon trong vòng tròn màu · pie 9 lát · sparkline trang trí · delta xanh/đỏ theo lên/xuống.

### K5 · Cài đặt
Khi nào: cấu hình tài khoản, tổ chức, ứng dụng.
```
▭ [h1 "Cài đặt"]
  [Local nav trái: Chung · Thành viên · Thanh toán · Thông báo · Bảo mật · Tích hợp]   hoặc trang chỉ mục
↓ [Mỗi vùng một trang có h1 + URL riêng]
↓   [Hàng: nhãn + mô tả (cột ~1/3) | control (cột ~2/3)]  ngăn bằng `line`, cách `space-32`
↓ (Vùng nguy hiểm cuối trang: viền / chữ `danger`, ghi hậu quả)
```
- Mỗi trang **một** cách lưu: tự lưu (kèm "Đã lưu") **hoặc** nút Lưu cuối mỗi nhóm; không trộn. Cạnh control có xem trước kết quả khi được (email mời, hoá đơn kỳ tới).
- Thành phần: LocalNav · SettingRow · Switch · Select · DangerZone.
- Trạng thái riêng: chỉ đọc vì thiếu quyền (ghi ai sửa được) · lỗi lưu một hàng (tại hàng, giữ giá trị).
- Lỗi hay gặp: một trang dài cuộn tới anchor · switch tự lưu cạnh ô cần bấm Lưu · xoá tổ chức nằm giữa trang.

### K6 · Wizard nhiều bước
Khi nào: việc dài có thứ tự tự nhiên (nhập dữ liệu ban đầu, tạo chiến dịch, hồ sơ, checkout). ≤ 5 bước; ngắn hơn thì gộp thành một trang.
```
▭ [Tiêu đề việc · ✕ thoát (hỏi nếu có dữ liệu)]   ẩn sidebar
▭ [Stepper: "Bước 2/4 · Sản phẩm" + tên các bước]
↓ [Thân: một cột, một quyết định chính mỗi bước]
↓ [Bước cuối: Xem lại — tóm tắt từng bước + "Sửa"]
▭ [Chân: Quay lại · (Lưu nháp) ········ Tiếp / <Việc> (chính, phải)]
```
- Bước nằm trong URL; Back trình duyệt = bước trước, không mất dữ liệu; nhảy về bước đã xong được. Tự lưu nháp mỗi bước. Kết bằng màn xong: tóm tắt + việc tiếp theo; sau gửi là cửa một chiều.
- Thành phần: Stepper · FormField · ReviewSummary · Button.
- Lỗi hay gặp: dùng tab thay stepper · lỗi chỉ báo ở bước cuối · Back trình duyệt văng khỏi luồng · hỏi lại dữ liệu đã nhập (WCAG 3.3.7).

### K7 · Hộp thư 3 khung
Khi nào: hàng đợi hội thoại / phiếu cần xử lý tuần tự (CSKH, chat, duyệt). Chi tiết kênh, bong bóng, khung soạn → `nganh/inbox-cskh.md`.
```
[Danh sách 320–360 ▭] | [Luồng: đầu luồng ▭ · tin ↓ · khung soạn ▭] | (Ngữ cảnh 300–340, thu được)
```
- ≥ 1200: 3 khung · 840–1199: 2 khung, ngữ cảnh thành panel · < 840: một khung xếp chồng (Danh sách → Luồng → Ngữ cảnh), Back về danh sách. Tràn toàn khung, mỗi khung cuộn riêng.
- Hàng đang chọn dùng nền `selected` (không giống focus / hover); mục đang mở nằm trong URL.
- Trạng thái riêng: chưa chọn mục (khung giữa gợi ý phím / việc) · hết việc ("Đã xử lý hết") · mất kết nối thời gian thực (banner).
- Lỗi hay gặp: cả trang cuộn một thanh · đổi mục mất chữ đang soạn · huy hiệu đỏ 99+ ở mọi dòng.

### K8 · Kanban
Khi nào: việc đi qua các trạng thái và người dùng cần thấy dòng chảy (cơ hội, công việc, ticket). Luôn có chế độ Danh sách tương đương.
```
▭ [Đầu trang + thanh công cụ: Tìm · Lọc · Kanban | Danh sách]   cùng bộ lọc cho hai chế độ
↓→ [Cột: tên · số thẻ · tổng giá trị tabular]   cột 272–320, bảng cuộn ngang, cột cuộn dọc riêng
     [Thẻ: tiêu đề · đối tượng · giá trị · hạn / avatar]  ≤ 4 dữ liệu
```
- Kéo thả **luôn có lối thay thế**: menu "Chuyển sang…" trên thẻ + bàn phím (WCAG 2.5.7, 2.1.1 — Sàn). Kéo: thẻ nổi `elev-2`, vùng thả hiện rõ; thả lỗi → thẻ về chỗ cũ + báo lỗi tại thẻ. Số đo tay nắm, vạch thả, xem trước → `thanh-phan.md` §DragHandle + DropIndicator.
- Trạng thái riêng: cột trống (vùng thả gợi ý) · vượt giới hạn WIP (đầu cột `warning`) · đang lưu vị trí.
- Lỗi hay gặp: thẻ viền lồng viền · 8 dữ liệu mỗi thẻ · chỉ đổi trạng thái được bằng kéo.

### K9 · Lịch
Khi nào: sự kiện / lịch hẹn / ca theo thời gian.
```
▭ [Hôm nay · ‹ › · khoảng đang xem (h1/h2) ········ Ngày | Tuần | Tháng | Danh sách · + Tạo]
↓ [Lưới thời gian: hôm nay đánh dấu; sự kiện = màu loại + chữ]
```
- Tuần bắt đầu thứ Hai (vi-VN), giờ 24h; hiện múi giờ khi khác múi người dùng. Ngày và chế độ xem trong URL. Chế độ Danh sách là lối thay thế cho trình đọc màn hình.
- Timeline nhân sự / phòng: cột người 160–220, bước ngày 32; loại phân biệt bằng mẫu nền + chữ, không chỉ màu (WCAG 1.4.1).
- Trạng thái riêng: ngày không có lịch · trùng lịch (cảnh báo khi tạo) · sự kiện chờ duyệt (viền đứt + chữ).
- Lỗi hay gặp: sự kiện chỉ phân biệt bằng màu · ô tháng cắt mất sự kiện không có "+n".

### K10 · Trống lần đầu / onboarding
Khi nào: khu vực chưa có dữ liệu; người dùng mới vào sản phẩm.
```
↓ [Trong khối / trang trống: tiêu đề nói vùng này chứa gì · 1 câu lợi ích]
  [1 nút chính tạo mới] (Nhập từ file · Dùng dữ liệu mẫu · Đọc hướng dẫn)
(▭ Danh sách bắt đầu 3–5 việc, ẩn được, nhớ tiến độ)
```
- Danh sách bắt đầu làm theo thứ tự tuỳ ý → `thanh-phan §TaskList`; bắt buộc thứ tự → K6.
- Căn trái trong trang; chỉ căn giữa trong ô nhỏ. Dữ liệu mẫu gắn nhãn "Mẫu" và xoá một chạm. Không tour bắt buộc nhiều bước chặn màn; gợi ý theo ngữ cảnh lúc cần.
- Khác "không khớp lọc" và "không quyền" (→ 08). Lỗi hay gặp: "Không có dữ liệu" trơ · hiện trống khi đang tải · minh hoạ lặp ở 4 khối trống cùng trang.

### K11 · Đăng nhập / đăng ký / quên mật khẩu
Khi nào: mọi luồng xác thực (cả [app] lẫn [mkt]).
```
↓ [Logo] [h1 "Đăng nhập"]                       thẻ một cột 360–420, giữa trang
↓ [Đăng nhập bằng Google / SSO / passkey]       (nếu có)
↓ [Email] [Mật khẩu + nút hiện/ẩn]  "Quên mật khẩu?" cạnh ô mật khẩu
↓ [Nút chính] · lối đăng ký · trợ giúp (cùng vị trí mọi màn)
```

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Không bắt giải đố / nhớ chữ / chép tay mã; cho dán và cho trình quản lý mật khẩu; CAPTCHA thách thức phải có lối khác | — | [chung] | Sàn | WCAG 3.3.8 · A |
| `autocomplete` đúng: `username webauthn` (Passkey Conditional UI) / `email`, `current-password`, `new-password`, `one-time-code`; tắt `spellcheck="false"` trên email/username (và `autocorrect="off" autocapitalize="none"` trên username không phải email). OTP ưu tiên **một ô** `<input type="text" inputmode="numeric" autocomplete="one-time-code">` (hỗ trợ WebOTP `@domain #code` + `form.requestSubmit()`; nếu chia ô trực quan thì dán vào ô đầu tràn đủ) | — | [chung] | Sàn (`autocomplete` / dán) · Chuẩn (1 ô OTP / Conditional UI) | WCAG 1.3.5, 3.3.8 · A; WebAuthn / WebOTP · C |
| Đăng nhập nhanh trong ngữ cảnh (`Quick Sign-In` / `uiMode: 'immediate'`, kiểm `capabilities.immediateGet`): chỉ dùng ở thao tác ngữ cảnh (thanh toán, lưu mục) có fallback chuẩn, **không** dùng trên trang đăng nhập chuyên dụng hay xác thực lại bước cao | — | [chung] | Hoàn thiện | modern-web-guidance · C |
| Lỗi đăng nhập chung, không lộ tài khoản có tồn tại ("Email hoặc mật khẩu chưa đúng"); khoá tạm thì nói thời gian mở | — | [chung] | Sàn | OWASP · an toàn |
| Quên mật khẩu: một ô email → "Nếu email đã đăng ký, thư đã được gửi" + Gửi lại sau đếm ngược | gửi lại ≥ 30–60 s | [chung] | Chuẩn | E |
| Đặt mật khẩu mới: luật hiện trước, kiểm thời gian thực; không bắt nhập lại khi có nút hiện mật khẩu | — | [chung] | Chuẩn | NN/g · B; WCAG 3.3.7 |
| Đăng ký hỏi tối thiểu (hỏi sau những gì chưa cần); sau đăng nhập trả về đúng URL người dùng định vào | — | [chung] | Chuẩn | NN/g forms · B |
| **Đăng nhập tối giản (ERP nội bộ / SaaS)**: thẻ giữa trang chỉ giữ **Logo + 2 ô (`Tài khoản`, `Mật khẩu` kèm `Quên mật khẩu?` và nút ẩn/hiện) + 1 nút chính `Đăng nhập`** trên nền lưới chấm mảnh kèm chuyển động nhẹ tôn trọng `prefers-reduced-motion`; bỏ phụ đề dài, checkbox thừa và nút demo vai trò rời (đổi vai trò chuyển vào menu Avatar sau khi vào hệ thống). *(Sai: nhồi phụ đề, checkbox, SSO, 5 nút chọn vai trò; Đúng: Logo + 2 ô + 1 nút)* | 2 ô · 1 nút | [app] | Chuẩn | 2026-12-18, Evovi ERP v2.6.0, góp ý người dùng · E |

### K12 · Lỗi 403 / 404 / 500
Khi nào: không có quyền, không tồn tại, lỗi máy chủ. Đã đăng nhập → hiển thị **trong vỏ app** (sidebar còn).
```
↓ [h1 lời thường: "Không tìm thấy trang" / "Bạn chưa có quyền xem đơn này" / "Hệ thống đang gặp sự cố"]
↓ [1 câu lý do + việc làm được]
↓ [Nút chính] (lối phụ)
```
- 404: ô tìm + về trang chủ / danh sách cha. 403: ai cấp quyền + "Yêu cầu quyền" + đổi tổ chức nếu bản ghi thuộc tổ chức khác (`16-mau.md` §11, §15). 500: Thử lại + mã sự cố có nút chép + link trạng thái hệ thống.
- Trả đúng mã HTTP (404 là 404, không 200). Không đặt mã lỗi làm tiêu đề; không đùa khi lỗi làm mất việc.

### K19 · Nhập mã
Khi nào: người dùng **biết mã** thứ cần làm (số phiếu, mã hàng, mã nhân viên, mã lô) hoặc cầm máy quét — danh sách là thừa. Gói: `kho-pos`, `erp-b2b`, `nhan-su`, `y-te` (tiếp đón). Căn cứ: Fiori Initial Page — chỉ đoạn trích guideline, không có trong tài liệu SAPUI5 đọc được → E (chỉ Chuẩn; xác minh 2026-11-27).
```
▭ [h1 việc: "Nhận hàng" · ngữ cảnh: kho / ca / quầy]
↓ [Ô mã, focus sẵn: "Số phiếu hoặc quét mã" · nút Tra cứu (ValueHelpDialog) · Enter = mở]   ô control-lg, rộng ~480–640
↓ [Dòng trạng thái role="status": "Không tìm thấy PN-0012 · kiểm lại số hoặc Tra cứu"]
↓ (Gần đây: 5–10 mã vừa mở, link)   (Việc chờ tôi: n → K1 đã lọc)
→ mở K2 / màn xử lý; xong quay về ô mã, ô trống, focus lại ô
```

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Ô mã focus sẵn khi vào trang và sau mỗi lần xử lý xong; Enter = mở | — | [app] | Chuẩn | Fiori Initial Page (chỉ đoạn trích) · E |
| Không tìm thấy / sai loại mã: báo tại chỗ qua `role="status"`, không hộp thoại chặn, focus ở lại ô, chữ đã gõ được chọn sẵn để quét đè | 0 hộp thoại | [app] | Sàn (status) / Chuẩn | WCAG 4.1.3 · A; Fiori (chỉ đoạn trích) · E |
| Mã nhập tay và dán được, không chỉ quét bằng camera / máy quét | — | [app] | Sàn | WCAG 2.1.1 · A |

- Thành phần: Text input · ValueHelpDialog · QueueList (việc chờ). Trạng thái riêng: nhiều kết quả khớp (danh sách chọn) · mã thuộc kho / công ty khác (nói rõ + lối chuyển, `16-mau.md` §15) · ngoại tuyến (xếp hàng chờ gửi, nếu luồng cho phép).
- 768 / 390: giữ nguyên, ô rộng 100%. Lỗi hay gặp: ô mất focus sau khi báo lỗi · hộp thoại "không tìm thấy" bị máy quét bắn Enter vào nút · trang đầu là danh sách 1.000 phiếu khi người dùng chỉ cần mở một mã.

### K20 · Danh sách phân tích
Khi nào: người dùng cần **thấy bộ lọc làm đổi phân bố** trước khi xuống từng dòng (công nợ theo tuổi nợ, tồn theo nhóm, nghỉ phép theo phòng, việc quá hạn theo đội). Khác K4 (nhiều câu hỏi, khối độc lập) và K1 (không biểu đồ). Gói: `erp-b2b`, `nhan-su`, `kho-pos`, `du-an-cong-viec`. Căn cứ: Fiori Analytical List Page · C (SAPUI5: biểu đồ + bảng lai, visual filter — https://ui5.sap.com/docs/topics/3d33684b08ca4490b26a844b6ce19b83.html).
```
▭ [h1 + VariantSelect (tên + "[chưa lưu]") | Xuất]
▭ [Thanh lọc: ô lọc / chip · "Bộ lọc (n)" · (Áp dụng — chỉ khi dữ liệu lớn)]
↓ [Biểu đồ chính bar / line, cao ~200–280 — bấm phần tử = thêm lọc, hiện thành chip]
↓ [Chế độ: Biểu đồ + bảng | Chỉ bảng | Chỉ biểu đồ]
↓ [Bảng K1: dòng tổng nhóm, số căn phải] + phân trang
```

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Lọc chọn từ biểu đồ hiện thành chip gỡ được, cùng dải với lọc thường; bảng, tổng, đếm cập nhật theo | — | [app] | Chuẩn | 16 §4; Fiori ALP (vế chip chỉ đoạn trích) · E |
| Lọc bằng biểu đồ làm được bằng bàn phím hoặc qua ChartTable (chọn trong bảng thay thế cũng lọc) | — | [app] | Sàn | WCAG 2.1.1 · A |
| Lọc thủ công (nút Áp dụng / Enter) cho dữ liệu lớn, áp ngay chỉ khi dữ liệu nhỏ; vùng kết quả xám + "Bấm Áp dụng để cập nhật" tới khi áp | — | [app] | Chuẩn | Fiori elements filter bar · C (thủ công / áp ngay — https://ui5.sap.com/docs/topics/4bd7590569c74c61a0124c6e370030f6.html); làm xám · E |

- Dạng biểu đồ, số nhóm, màu: qđ 10 + 04 §7. Trạng thái riêng: biểu đồ trống vì lọc (giữ trục + "Xoá lọc") · quá 50 nhóm → chỉ bảng.
- < 840: biểu đồ trên, bảng thành danh sách; mặc định "Chỉ bảng" ở 390 (E). Lỗi hay gặp: lọc từ biểu đồ không hiện chip (bảng ít đi không rõ vì sao) · biểu đồ và bảng lọc lệch nhau · pie nhiều lát làm biểu đồ lọc.

### K21 · Cột linh hoạt
Khi nào: người dùng đi **danh sách → bản ghi → bản ghi con** liên tục và cần giữ ngữ cảnh (việc → việc con; đơn → dòng hàng → lô; phòng ban → nhân viên). Khác K1 + panel (panel phụ cho danh sách) và K7 (hàng đợi xử lý lần lượt): ở K21 các cột là trang ngang hàng, mỗi cột có URL. Gói: `du-an-cong-viec`, `erp-b2b`, `nhan-su`. Căn cứ: Fiori Flexible Column Layout · C (SAPUI5 https://ui5.sap.com/docs/topics/e762257125b34513b0859faa1610b09e.html · https://ui5.sap.com/docs/topics/623b01e57b2349e0888d9dc16020b135.html); tỉ lệ cột E.
```
[Cột 1: K1 rút gọn — tìm + danh sách] | [Cột 2: K2 bản ghi] | (Cột 3: bản ghi con)
  đầu cột 2–3: tiêu đề · Mở rộng / Toàn màn · ✕ đóng cột          mỗi cột cuộn riêng
```
- Co giãn (mốc qđ 17 / 18a; tỉ lệ E): ≥ 1200 ba cột ≈ 25 / 50 / 25, cột 1 ≥ 280 · 840–1199 hai cột, mở cột 3 thì cột 1 thu · < 840 một cột, Back theo cột.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Bản ghi của mọi cột đang mở nằm trong URL; Back trình duyệt đóng cột sâu nhất | — | [app] | Chuẩn | Fiori FCL · C (route trỏ tới mảng trang đang hiện); vế Back · E; qđ 18 |
| Tối đa 3 cột; mở cấp thứ 4 trở đi → cột cuối **toàn màn** (cấp sau tiếp tục ở cột cuối), có breadcrumb / Back về; đã mở toàn màn thì các cấp sau cũng toàn màn; không thu nhỏ thêm | 3 | [app] | Chuẩn | Fiori FCL semantic helper · C (sửa 2026-11-27, trước ghi "dịch trái") |
| Mở cột → focus tiêu đề cột mới; đóng → focus về hàng đã mở; hàng đang mở ở cột trước nền `selected` + `aria-current` | — | [app] | Chuẩn | WCAG 2.4.3 · A; K7 |

- Đổi bản ghi ở cột trước khi cột sau có thay đổi chưa lưu → `16-mau.md` §2. Thành phần: SearchField · DataTable / QueueList · RecordHeader · Tabs · SidePanel (không dùng chung với K21 trên cùng cấp).
- Lỗi hay gặp: cột 1 co dưới ~280 cắt tên · 4 cột hẹp · URL chỉ giữ cột 1 · bấm hàng khác ở cột 1 mất chữ đang sửa ở cột 2.

### K22 · Lưới sửa
Khi nào: nhập / sửa **nhiều ô một lượt** trên lưới hàng × cột (chấm công người × ngày, kiểm kê mặt hàng × số đếm, bảng lương, ngân sách, mục tiêu). Gói: `erp-b2b`, `nhan-su`, `kho-pos`, `du-an-cong-viec`. Căn cứ: Moodle grader · C; Cloudscape inline edit · C.
```
▭ [h1 + kỳ / kho · VariantSelect | Sửa (bật chế độ sửa) · Xuất]
▭ [Thanh lọc + chú giải ký hiệu: ô ghi đè · ô lỗi · ô khoá]
↓→ [Lưới: cột tên dính trái · đầu cột dính · ô nhập trực tiếp · cột tổng chỉ đọc]   hàng theo mật độ (qđ 8b)
▭ [Chân dính, căn phải: "n thay đổi chưa lưu" · (MessageButton) ··· Huỷ · Lưu thay đổi]   chỉ ở chế độ sửa (qđ 22a)
```
- Chọn kiểu lưu: vài ô rời trong bảng thường → sửa từng ô (`16-mau.md` §7: ✓ / ✕ theo ô); ≥ 2 cột sửa được và sửa nhiều ô một lượt → chế độ sửa + lưu lô.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mặc định chỉ xem; lưu lô = chế độ sửa tường minh + "Lưu thay đổi"; không trộn lưu từng ô với lưu lô trong một lưới | 1 kiểu / lưới | [app] | Chuẩn | Moodle grader · C; Primer saving · C |
| Mọi ô tới được và sửa được bằng bàn phím (data grid → `thanh-phan.md` §DataTable); Esc trả giá trị cũ | — | [app] | Sàn | WCAG 2.1.1 · A; APG grid |
| Lỗi tại ô bằng chữ + icon, không chỉ viền màu; lưu lô có lỗi: nói trước "chỉ lưu ô hợp lệ" hay "tất cả hoặc không", không mất ô đã gõ | 0 ô mất | [app] | Sàn | WCAG 1.4.1, 3.3.1 · A; 16 §8 |
| Ô ghi đè (khác giá trị hệ thống tính) có dấu + tooltip ai · lúc nào · giá trị gốc; ô khoá (kỳ đã chốt, không quyền) khác biệt + lý do | — | [app] | Chuẩn | Moodle grader · C |
| Đang sắp theo cột vừa sửa → không sắp lại tự động (hàng không nhảy khỏi tầm mắt); có nút Làm mới | — | [app] | Chuẩn | Cloudscape inline edit · C |

- Rời trang / đổi kỳ còn thay đổi → `16-mau.md` §2; người khác vừa sửa cùng ô → §13. Trạng thái riêng: đang lưu (khoá lưới, nút tải) · lưu một phần ("Đã lưu 118 · 2 lỗi" → MessageButton) · kỳ đã chốt (chỉ đọc + banner + lối mở khoá cho người có quyền).
- < 840: không sửa lưới; mở theo hàng (một người → form các ngày) (E). Lỗi hay gặp: lưu ngầm từng ô không báo · mất cột tên khi cuộn ngang · Enter gửi cả trang · "Có lỗi" không chỉ ô nào · số căn trái.

## Soát nhanh
- [ ] K1: chip lọc + đếm, phân trang có tổng, Back giữ trạng thái; mở bản ghi bằng link / panel nonmodal.
- [ ] K2: chính 2/3 · cột phụ 1/3 (≥ 320); h1 không cắt; ≤ 1 nút chính ở đầu bản ghi.
- [ ] K3 chọn modal / panel / trang theo số trường (qđ 20); chứng từ có tổng dính; đang sửa → nút ở chân dính phải, đang xem → ở RecordHeader (qđ 22a).
- [ ] K4 mỗi khối tải / lỗi độc lập; số bấm được dẫn tới danh sách đã lọc.
- [ ] K8 kéo thả có lối bàn phím / menu; K9 không chỉ phân biệt bằng màu.
- [ ] K11 cho dán, `autocomplete` đúng, không lộ tài khoản tồn tại.
- [ ] K12 trong vỏ app, đúng mã HTTP, có lối đi tiếp.
- [ ] K19 ô mã giữ focus, lỗi tại chỗ · K20 lọc từ biểu đồ thành chip · K21 mọi cột trong URL · K22 chế độ sửa + "Lưu thay đổi", lỗi tại ô.
