# 09 · Trợ năng

Luật cứng WCAG 2.2 AA mà người dựng UI quyết định được, cộng cấu trúc trang, focus, thông báo động và danh sách soát. Đọc khi: dựng hoặc rà bất kỳ trang / màn nào, trước khi giao, khi chấm X2 (→ 11).

Phím và ARIA của từng thành phần (dialog, menu, tabs, combobox, listbox, grid, tree, toolbar, tooltip, carousel, accordion…): → `thanh-phan.md`. Chương này không lặp lại.

## Nguyên tắc

1. **HTML gốc trước, ARIA sau**: trang có ARIA trung bình 59,1 lỗi, trang không ARIA 42 (WebAIM 2026). Dựng widget ARIA thì làm đủ mẫu phím APG; không chắc thì chọn thứ đơn giản hơn (disclosure thay menu, link thay tabs, `table` thay grid).
2. **Tương phản theo WCAG 2**; APCA chỉ kiểm phụ (qđ 13). Cặp token: → 06.
3. **Máy chỉ bắt một phần** (ước 30–57%), luôn kiểm tay thêm.

## 1. Tiêu chí WCAG 2.2: phần UI quyết định

Mọi dòng là bậc A. Mức Sàn, trừ chỗ ghi khác.

### Sáu tiêu chí mới của 2.2 (hay bị sót nhất)

| Luật | Số | Nhánh | Mức | Căn cứ | Kiểm |
|---|---|---|---|---|---|
| Phần tử đang focus không bị **che hoàn toàn** bởi header / footer dính, thanh hành động đáy, banner cookie, bong bóng chat hay toast. Đặt `scroll-padding-top` / `scroll-padding-bottom` bằng chiều cao thanh dính | ≥ một phần còn thấy | [chung] | Sàn | WCAG 2.4.11 · AA | Tab qua trang có thanh dính; thử cả khi bàn phím ảo đang mở |
| Mọi thao tác kéo (kanban, sắp xếp, slider, cắt ảnh, upload) có lối **nhấp đơn**: menu "Chuyển sang…", nút ↑ / ↓, nhấp vào thanh slider, ô số, nút "Chọn tệp". Hỗ trợ bàn phím **không thay được** | — | [chung] | Sàn | 2.5.7 · AA | Chỉ dùng cú nhấp chuột, không kéo |
| Vùng bấm ≥ 24×24 CSS px, hoặc vòng tròn Ø24 đặt ở tâm mỗi đích không chạm đích khác. Được miễn: link trong câu, control gốc của trình duyệt, chỗ đã có control tương đương đạt chuẩn. Mốc 44 (nút chính, CTA, `pointer: coarse`): → 04 §6 (qđ 1) | 24×24 | [chung] | Sàn | 2.5.8 · AA | Đo hộp bằng DevTools; soi kỹ icon trong hàng bảng |
| Trợ giúp lặp lại (SĐT, email, liên hệ, chat, trợ giúp) nằm **cùng vị trí tương đối** trên mọi trang có nó | — | [chung] | Sàn | 3.2.6 · A | So ba trang |
| Thông tin đã nhập trong cùng quy trình phải được tự điền hoặc chọn lại được ("Địa chỉ giao giống địa chỉ thanh toán"). Được miễn: nhập lại mật khẩu, dữ liệu đã hết hiệu lực | — | [chung] | Sàn | 3.3.7 · A | Đi hết một luồng nhiều bước |
| Đăng nhập không bắt làm bài kiểm nhận thức. Cho **dán** mật khẩu / OTP; cho trình quản lý mật khẩu và passkey tự điền (`autocomplete` `username webauthn` / `current-password` / `new-password` / `one-time-code`); có nút hiện mật khẩu. Cấm chặn dán, bắt gõ ký tự thứ 1-3-5, CAPTCHA chép chữ, câu đố. OTP dùng **một ô** `<input type="text" inputmode="numeric" autocomplete="one-time-code">` (không `type="number"`, không xé 6 ô phá autofill / dán / trình đọc; nếu chia ô trực quan thì dán vào ô đầu tràn đủ) | — | [chung] | Sàn | 3.3.8 · AA; WebAuthn / WebOTP · C | Thử dán; thử trình quản lý mật khẩu / autofill |

4.1.1 Parsing đã bị bỏ khỏi 2.2, không kiểm nữa.

### Nhận biết

Cách kiểm từng mục: §14.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Cấu trúc nằm trong mã: heading là `h1–h6`, danh sách là `ul/ol/dl` (Safari bỏ ngữ nghĩa list ngoài `<nav>` khi đặt `list-style: none` / flex / grid → thêm `role="list"`), bảng là `table/th`, nhóm lựa chọn là `fieldset/legend` (**không** bọc checkbox / radio trong `ul/li`), nhãn là `label for`. Chữ trang trí sinh bằng CSS `::before`/`::after` ẩn với trình đọc bằng `content: " →" / ""` (kèm dòng fallback 1 giá trị phía trước; không đặt alt rỗng cho ảnh nội dung) | — | [chung] | Sàn | 1.3.1 · A; CSS Content 3 / Safari · C |
| Thứ tự DOM là thứ tự đọc; CSS `order` / grid không được đảo nghĩa | — | [chung] | Sàn | 1.3.2 · A |
| Hướng dẫn không chỉ dựa vào hình, vị trí hay màu ("bấm nút xanh bên phải") mà phải kèm tên nút | — | [chung] | Sàn | 1.3.3 · A |
| Không khoá xoay dọc / ngang | — | [chung] | Sàn | 1.3.4 · AA |
| Ô nhập thông tin cá nhân có `autocomplete` đúng (`name`, `email`, `tel`, `street-address`…) | — | [chung] | Sàn | 1.3.5 · AA |
| Trạng thái, lỗi, biểu đồ và link trong đoạn văn không chỉ khác nhau bằng màu. Link trong đoạn không gạch chân thì phải tương phản 3:1 với chữ thường **và** đổi dấu hiệu khi hover / focus | 3:1 | [chung] | Sàn | 1.4.1 · A |
| Chữ đạt 4.5:1, chữ lớn (≥ 24px, hoặc ≥ 18,66px đậm) đạt 3:1. Áp cho cả placeholder, chữ phụ, chữ trong nút, chữ trên ảnh (đo vùng kém nhất), ở mọi theme. Ở tầng token: `ink-muted` trên mọi nền, cấm alpha trên chữ → 06 §4 | 4.5 / 3 | [chung] | Sàn | 1.4.3 · AA |
| Zoom 200% không mất nội dung hay chức năng; khối chữ không đặt chiều cao cứng; viewport không có `user-scalable=no` / `maximum-scale=1` | 200% | [chung] | Sàn | 1.4.4 · AA |
| Không dùng ảnh chứa chữ (trừ logo) | — | [chung] | Sàn | 1.4.5 · AA |
| Ở bề rộng 320 CSS px không cuộn ngang. Được miễn: bảng dữ liệu, bản đồ, sơ đồ (khung quanh vẫn phải reflow, qđ 9) | 320 px | [chung] | Sàn | 1.4.10 · AA |
| Viền ô nhập (khi viền là dấu nhận ra ô), icon mang nghĩa, dấu check / radio / núm slider, vòng focus và đoạn biểu đồ đạt 3:1 với màu kề. Được miễn: control đang khoá, logo | 3:1 | [chung] | Sàn | 1.4.11 · AA |
| Chịu được line-height 1.5, khoảng đoạn 2em, giãn chữ 0.12em, giãn từ 0.16em mà không cắt hay chồng chữ: dùng `min-height`, không `height` cho nút / nhãn | các hệ số trên | [chung] | Sàn | 1.4.12 · AA |
| Nội dung hiện khi hover / focus (tooltip, popover) phải đóng được bằng Esc mà không dời focus, rê chuột vào được mà không tắt, và ở lại tới khi người dùng rời đi | — | [chung] | Sàn | 1.4.13 · AA |
| Video có lời có phụ đề; âm thanh tự phát quá 3 s có nút dừng | 3 s | [chung] | Sàn | 1.2.2 · A, 1.4.2 · A |

### Vận hành

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mọi chức năng làm được bằng phím; control là `button` / `a href` / `input` gốc (§4) | 100% | [chung] | Sàn | 2.1.1 · A |
| Không kẹt focus (modal nhốt focus phải có Esc và nút đóng); editor nhúng có lối thoát | — | [chung] | Sàn | 2.1.2 · A |
| Phím tắt một ký tự (không kèm Ctrl / Alt) tắt được, đổi được, hoặc chỉ chạy khi control có focus | — | [app] | Sàn | 2.1.4 · A |
| Phiên sắp hết hạn: cảnh báo trước, gia hạn bằng một thao tác, giữ dữ liệu đang nhập (cách làm → 16 §12) | ≥ 20 s | [chung] | Sàn | 2.2.1 · A |
| Thứ tự động tự chạy quá 5 s (carousel, marquee, video nền, số liệu tự cập nhật) có nút dừng | 5 s | [chung] | Sàn | 2.2.2 · A |
| Không nhấp nháy quá 3 lần / giây | 3 / s | [chung] | Sàn | 2.3.1 · A |
| Skip link "Bỏ qua tới nội dung" là phần tử focus được đầu tiên, hiện ra khi focus, nhảy tới `<h1 id="content" tabindex="-1">` (tránh đặt `tabindex="-1"` lên `<main>`, dễ đặt lại điểm xuất phát Tab khi click vào vùng trống trong trang) | — | [chung] | Sàn | 2.4.1 · A; modern-web-guidance · C |
| Mỗi trang / route có `<title>` riêng; SPA đổi title khi đổi route. Định dạng title: → 10 §8–9 | — | [chung] | Sàn | 2.4.2 · A |
| Thứ tự Tab theo thứ tự nhìn; cấm `tabindex` dương | — | [chung] | Sàn | 2.4.3 · A |
| Chữ link nói đích đến; nhiều "Xem thêm" thì thêm chữ ẩn hoặc `aria-describedby` | — | [chung] | Sàn | 2.4.4 · A |
| Có ≥ 2 cách tới một trang (menu + tìm kiếm / sitemap / Ctrl+K) | 2 | [chung] | Sàn | 2.4.5 · AA |
| Heading và nhãn mô tả đúng nội dung | — | [chung] | Sàn | 2.4.6 · AA |
| Thao tác nhiều ngón hoặc vẽ theo đường (chụm, vuốt vẽ) có lối một chạm (nút +/−, mũi tên) | — | [chung] | Sàn | 2.5.1 · A |
| Kích hoạt khi **nhả** (`click`), không ở `mousedown` / `pointerdown`; hoặc có cách huỷ / hoàn tác | — | [chung] | Sàn | 2.5.2 · A |
| Tên truy cập **chứa** chữ nhìn thấy, tốt nhất là bắt đầu bằng chính chữ đó: nút "Gửi" không mang `aria-label="Submit form"`. Áp cho **nhãn**, không cho **giá trị**: ô chọn / combobox hiện giá trị đang chọn ("Ngày chốt mới nhất") thì tên là nhãn ("Sắp xếp") + giá trị được đọc qua vai trò — không cờ 2.5.3; chữ tắt avatar cạnh tên không tính là nhãn (thử thật 27/11: hai lượt chấm khác nhau ở đúng chỗ này) | — | [chung] | Sàn | 2.5.3 · A |
| Nút / ô sửa tại chỗ và nút lặp theo hàng có tên = **việc + đối tượng + giá trị**: "Sửa Sale phụ trách: Trần Hưng", "Đổi trạng thái đơn DH-2026-0143: Mới" — không chỉ giá trị ("Trần Hưng", "Mới"); hành động không chỉ nằm trong `title` | — | [chung] | Sàn | 2.4.6 · AA; 4.1.2 · A (thử thật 27/11) |
| Lắc / nghiêng máy có nút thay thế và tắt được | — | [chung] | Sàn | 2.5.4 · A |

### Hiểu được · Bền vững

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| `<html lang="vi">` (hoặc đúng ngôn ngữ trang); đoạn khác ngôn ngữ có `lang` riêng | — | [chung] | Sàn | 3.1.1 · A, 3.1.2 · AA |
| Focus vào một control không tự chuyển trang, gửi form hay mở popup đổi ngữ cảnh | — | [chung] | Sàn | 3.2.1 · A |
| Đổi select / radio / checkbox không tự chuyển trang hay gửi form trừ khi đã báo trước; bộ lọc tự áp được nhưng không dời focus | — | [chung] | Sàn | 3.2.2 · A |
| Điều hướng lặp lại giữ cùng thứ tự giữa các trang; cùng chức năng thì cùng nhãn và icon ở mọi nơi | — | [chung] | Sàn | 3.2.3 · AA, 3.2.4 · AA |
| Lỗi báo bằng **chữ**, chỉ rõ ô nào, kèm cách sửa ("Nhập email dạng ten@congty.vn") | — | [chung] | Sàn | 3.3.1 · A, 3.3.3 · AA |
| Mọi ô có nhãn nhìn thấy; định dạng yêu cầu nói trước ("dd/mm/yyyy"); dấu bắt buộc có chú giải | — | [chung] | Sàn | 3.3.2 · A |
| Giao dịch tiền, pháp lý hay xoá dữ liệu: hoàn tác được, **hoặc** kiểm lỗi rồi cho sửa, **hoặc** có bước xem lại. Chọn kiểu nào: → 16 §Xác nhận theo hệ quả (qđ 21) | — | [chung] | Sàn | 3.3.4 · AA |
| Mọi control có tên, vai trò, trạng thái máy đọc được (`aria-expanded`, `-pressed`, `-checked`, `-selected`, `-current`, `-invalid`) và cập nhật khi đổi. Nút bật/tắt đã **đổi chữ nhìn thấy** ("Tạm dừng" ↔ "Phát") thì **không** đặt thêm `aria-pressed` (tránh đọc "Phát, đang nhấn") | 100% | [chung] | Sàn | 4.1.2 · A; APG · C |

AAA đáng làm: 2.4.13 vòng focus (§6, Chuẩn) · 2.3.3 giảm chuyển động (§12, Chuẩn) · 2.4.12 focus không bị che chút nào và 1.4.6 tương phản 7:1 cho đọc dài / bảng số dày (Hoàn thiện).

## 2. Cấu trúc trang & landmark

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mọi nội dung nằm trong landmark: `header`, `nav`, `main`, `aside`, `footer`, `section` có tên, `<search>`, `form` có tên | — | [chung] | Sàn | WCAG 1.3.1 · A; APG landmarks · C |
| Mỗi trang có đúng **một** `main`, một banner, một contentinfo, đều ở cấp cao nhất | 1 | [chung] | Chuẩn | APG · C |
| Landmark lặp (nhiều `nav`) có nhãn riêng qua heading nhìn thấy hoặc `aria-label`; nhãn không chứa tên vai trò ("Chính", không phải "Điều hướng chính") | — | [chung] | Chuẩn | APG · C |
| [app] nhiều khung (sidebar + danh sách + chi tiết): mỗi khung là một landmark có tên | — | [app] | Chuẩn | inclusive components · C |
| SPA đổi route: cập nhật `<title>`, đưa focus tới `h1` của view mới (`tabindex="-1"`) hoặc thông báo qua live region | — | [app] | Chuẩn | inclusive components · C |
| Dialog không nằm trong landmark; nền phía sau đặt `inert` | — | [chung] | Chuẩn | APG dialog · C |

## 3. Heading

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mỗi trang / view có một `h1` mô tả việc của trang | 1 | [chung] | Chuẩn | a11yproject · C; WCAG 2.4.6 |
| Cấp heading không nhảy (h1 → h3); cỡ chữ là CSS, cấp là cấu trúc | — | [chung] | Chuẩn | WCAG 1.3.1 · A |
| Tiêu đề thẻ / khối dashboard là heading thật; dãy nhãn KPI dùng `dl`, không cần heading | — | [app] | Chuẩn | a11yproject · C |

## 4. Phần tử gốc thay `div onClick`

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Làm việc → `<button type="button">`; đi tới URL → `<a href>`. Cấm `div` / `span` gắn `onClick` | 0 | [chung] | Sàn | WCAG 2.1.1, 4.1.2 · A |
| Ẩn / hiện → `button aria-expanded` hoặc `<details><summary>`; modal → `<dialog>` + `showModal()`; chọn trong danh sách ngắn, không cần tìm → `<select>` gốc | — | [chung] | Chuẩn | APG · C |
| Điều hướng site là danh sách link trong `<nav>`, **không** `role="menu"`; điều hướng theo route **không** dùng tabs ARIA (dùng link + `aria-current="page"`) | — | [chung] | Sàn | APG menu, tabs · C; qđ 18 |
| Nút chưa đủ điều kiện dùng `aria-disabled` để vẫn focus được và nói được lý do (qđ 4) | — | [chung] | Chuẩn | Carbon · C |

## 5. Tên truy cập cho nút icon

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Nút / link chỉ có icon có tên qua `aria-label` hoặc chữ `.sr-only`; tên nói **hành động** ("Xoá đơn"), không nói hình ("thùng rác") | 100% | [chung] | Sàn | WCAG 1.1.1, 4.1.2 · A |
| Icon bên trong nút đặt `aria-hidden="true"`; SVG mang thông tin dùng `role="img"` + tên | — | [chung] | Sàn | WCAG 1.1.1 · A |
| Nút icon có tooltip hiện đúng chữ của tên truy cập; không dùng thuộc tính `title` làm tooltip | — | [chung] | Chuẩn | a11yproject · C |
| Nút lặp theo hàng có tên riêng từng hàng ("Sửa đơn #123", "Chọn đơn #123") | — | [app] | Sàn | WCAG 2.4.6, 4.1.2 |
| Giao diện tiếng Việt thì tên truy cập cũng tiếng Việt, khớp chữ hiển thị | — | [chung] | Sàn | WCAG 2.5.3 · A |

## 6. Focus

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mọi control có vòng focus nhìn thấy. Cấm `outline: none` / `outline: 0` khi không có thứ thay thế | — | [chung] | Sàn | WCAG 2.4.7 · AA |
| Vòng tự vẽ dùng token `focus`, đạt ≥ 3:1 với nền kề (cả trên nền màu / ảnh: thêm vòng ngoài ngược màu) | 3:1 | [chung] | Sàn | WCAG 1.4.11 · AA |
| Vòng dày ≥ 2px, `outline-offset` 2px, hiện qua `:focus-visible` (chuột không thấy, bàn phím luôn thấy) | 2px | [chung] | Chuẩn | WCAG 2.4.13 · AAA |
| Vẽ vòng bằng `outline`, không chỉ bằng `box-shadow`, vì `box-shadow` biến mất trong `forced-colors` (High Contrast của Windows) | — | [chung] | Chuẩn | quy ước · D |
| Trang có thanh dính đặt `scroll-padding-top` / `scroll-padding-bottom` bằng chiều cao thanh (+ `env(safe-area-inset-bottom, 0px)` với thanh đáy) | = chiều cao thanh | [chung] | Sàn | WCAG 2.4.11 · AA (kỹ thuật C43) |
| Phần đang ẩn (sidebar đã thu, drawer đóng, panel ẩn) không nhận focus: dùng `inert` / `hidden` | 0 | [chung] | Sàn | WCAG 2.4.3 · A; qđ 18 |
| Xoá phần tử đang có focus (xoá hàng, đóng thẻ): đưa focus tới mục kế hoặc tiêu đề danh sách, không để rơi về `body` | — | [app] | Chuẩn | quy ước · D |
| Mở / đóng lớp phủ: focus vào trong, đóng thì trả về nút mở: → `thanh-phan.md` | — | [chung] | Sàn | WCAG 2.4.3 · A |

## 7. Live region

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Vùng live có **sẵn trong DOM trước** khi chèn chữ vào; khi phát lại cùng một chuỗi (vd "Đã chép") trên VoiceOver, xen kẽ `\u00A0` để không bị nuốt tin. `ariaNotify()` là tăng cường dần khi hỗ trợ — vẫn giữ vùng live DOM làm fallback Sàn | — | [chung] | Sàn (DOM live) · Hoàn thiện (`ariaNotify`) | WCAG 4.1.3 · AA; inclusive components · C |
| `role="status"` (lịch sự) cho "Đã lưu", "18 kết quả", "Đang tải", số trong giỏ; `role="alert"` chỉ cho lỗi chặn và tóm tắt lỗi form; `role="log"` cho chat và nhật ký | — | [chung] | Sàn | WCAG 4.1.3 · AA |
| Không phát qua live region việc mở dialog, đổi trang, mở / đóng accordion hay menu (đã có `aria-expanded`) | — | [chung] | Chuẩn | APG · C |
| Đọc cả cụm có ngữ cảnh ("Hộp thư, 3 chưa đọc"), không đọc mỗi con số (qđ 25) | — | [chung] | Chuẩn | qđ 25 |
| Dashboard thời gian thực không đẩy live region mỗi giây: gom lại, hoặc chỉ báo khi người dùng hỏi | — | [app] | Chuẩn | quy ước · D |

## 8. Bảng dữ liệu (phần trợ năng)

Bố cục, mật độ, số đo bảng: → `thanh-phan.md` §18 DataTable (qđ 9).

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Bảng dữ liệu là `<table>` có `<caption>` (hoặc heading ngay trước + `aria-labelledby`) và `th scope="col"` / `"row"`. Cấm `div` giả bảng, cấm dùng bảng để dàn trang | — | [chung] | Sàn | WCAG 1.3.1 · A |
| Cột sắp xếp được: **nút** đặt trong `th`; `aria-sort` nằm trên `th` đang được sắp | — | [app] | Sàn | WCAG 4.1.2 · A; APG · C |
| Ô chọn tất cả có trạng thái lưng chừng (`indeterminate` / `aria-checked="mixed"`) | — | [app] | Sàn | WCAG 4.1.2 · A |
| Bảng rộng: khung `overflow-x: auto` + `tabindex="0"` (chỉ khi tràn) + `role="region"` có nhãn trỏ tới caption | — | [chung] | Chuẩn | inclusive components · C |
| Không đổi `display` của `tr` / `td` khi responsive (mất nghĩa bảng); màn quá hẹp thì chuyển sang `h3` + `dl` | — | [chung] | Chuẩn | inclusive components · C |
| Hành động hàng hiện khi hover cũng phải hiện khi focus (`:focus-within`) và trên cảm ứng | — | [app] | Sàn | WCAG 2.1.1 · A |
| Bảng ảo hoá có `aria-rowcount` / `aria-rowindex`; `role="grid"` chỉ dùng khi sửa tại ô: → `thanh-phan.md` | — | [app] | Chuẩn | APG grid · C |

## 9. Form (phần trợ năng)

Bố cục form, thời điểm kiểm, khoảng cách: → `thanh-phan.md` §5 FormField (qđ 22).

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Nhãn `<label for>` nhìn thấy được. Placeholder không phải nhãn. Chỉ ẩn nhãn khi ngữ cảnh đã rõ (ô tìm cạnh nút Tìm), ẩn bằng `.sr-only`, không `display: none` | — | [chung] | Sàn | WCAG 3.3.2, 1.3.1 · A |
| Nhóm radio / checkbox dùng `fieldset` + `legend` | — | [chung] | Sàn | WCAG 1.3.1 · A |
| Gợi ý đặt **trên ô** (hoặc chỗ không bị menu tự điền / bàn phím ảo che) và nối bằng `aria-describedby`. Đồng bộ lỗi CSS + ARIA: dùng `:user-invalid` (trừ `input[type="range"]`) thay `:invalid`; đặt sẵn `aria-invalid="false"` ngay khi tải (Firefox / Safari mặc định đọc ô `required` trống là lỗi); **chỉ gắn ID lỗi vào `aria-describedby` khi ô thực sự đang lỗi** (phần tử `display: none` được `aria-describedby` trỏ tới vẫn bị trình đọc đọc ra!); lỗi gồm icon + chữ, không chỉ viền đỏ; dùng một vùng live `role="status"` tập trung thay vì bật/tắt `aria-live` từng ô | — | [chung] | Sàn | WCAG 3.3.1 · A, 1.4.1 · A; modern-web-guidance · C |
| Bắt buộc: `required` (hoặc `aria-required`) kèm dấu nhìn thấy có chú giải | — | [chung] | Sàn | WCAG 3.3.2 · A |
| Gửi lỗi: thêm tiền tố vào `<title>` ("Lỗi (2) · Tạo đơn"); khung tóm tắt `role="alert"` nhận focus, mỗi lỗi là link tới đúng ô | — | [chung] | Chuẩn | WAI forms tutorial · C |
| Form nhiều bước: tiến độ bằng chữ ("Bước 2/4: Giao hàng"); bước hiện tại `aria-current="step"`; quay lại vẫn giữ dữ liệu | — | [chung] | Chuẩn | WAI · C |
| Nút hiện mật khẩu dùng `aria-pressed` hoặc đổi nhãn; không bắt nhập lại mật khẩu khi đã có nút hiện | — | [chung] | Chuẩn | WCAG 3.3.8 · AA (ý); E |

## 10. Ảnh & alt

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Ảnh mang thông tin: alt ngắn nói ý chính. Ảnh trang trí, hoặc ảnh lặp lại chữ ngay cạnh: `alt=""`. Ảnh trong link / nút: alt = đích / hành động. Ảnh chữ: alt = đúng chữ đó | — | [chung] | Sàn | WCAG 1.1.1 · A; WAI decision tree · C |
| Không mở đầu alt bằng "Hình ảnh của…"; avatar cạnh tên người: `alt=""`; logo trong link về trang chủ: alt = tên sản phẩm | — | [chung] | Chuẩn | WAI · C |
| Biểu đồ: alt ngắn + bảng dữ liệu hoặc mô tả ngay trên trang; series phân biệt thêm bằng nhãn / nét (qđ 10) | — | [chung] | Sàn | WCAG 1.1.1, 1.4.1 · A |
| Icon SVG trang trí: `aria-hidden="true"`, `focusable="false"` | — | [chung] | Sàn | WCAG 1.1.1 · A |

## 11. Nội dung động

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Carousel tự chạy: nút Dừng / Chạy nằm đầu vòng Tab; dừng khi hover hoặc focus vào. Mặc định nên không tự chạy | 5 s | [chung] | Sàn (nút dừng) · Chuẩn (không tự chạy) | WCAG 2.2.2 · A; APG · C |
| Danh sách vô hạn: ưu tiên nút "Tải thêm" hoặc phân trang; tải xong thì focus vào mục mới đầu tiên; `aria-busy` trong lúc nạp | — | [chung] | Chuẩn | APG feed · C |
| Vùng đang tải: `aria-busy` + báo một lần → 08 §3 | — | [chung] | Chuẩn | → 08 §3 |

## 12. Giảm chuyển động

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Hiệu ứng lớn (parallax, trượt dài, phóng to, cuộn mượt) chỉ chạy trong `@media (prefers-reduced-motion: no-preference)` | — | [chung] | Chuẩn | WCAG 2.3.3 · AAA |
| Bản giảm chuyển động **có chủ đích**: bỏ dịch chuyển, giữ phản hồi trạng thái (đổi màu, opacity ngắn). Thời lượng, kỹ thuật: → 07 | — | [chung] | Chuẩn | qđ 24 |

## 13. Lỗi phổ biến (WebAIM Million, 02/2026)

95,9% trang chủ có lỗi phát hiện được, trung bình 56,1 lỗi / trang. Sáu lỗi đứng đầu cũng là lỗi UI do AI dựng hay mắc:

| Lỗi | % trang | Chặn bằng |
|---|---|---|
| Chữ tương phản thấp (xám nhạt trên trắng) | 83,9 | §1 1.4.3 · `kiem-token` · cặp token → 06 |
| Ảnh thiếu alt | 53,1 | §10 |
| Ô nhập thiếu nhãn (placeholder thay nhãn) | 51,0 | §9 |
| Link rỗng (icon không tên) | 46,3 | §5 |
| Nút rỗng | 30,6 | §5 |
| Thiếu `lang` | 13,5 | §1 3.1.1 |

AI còn hay để: `div onClick`, `outline: none`, thanh dính che focus, `role="menu"` cho điều hướng.

## 14. Danh sách soát trước khi giao (29 mục)

**Mắt (7)**: 1 chữ 4.5:1 / 3:1 kể cả placeholder, chữ phụ, chữ trên ảnh, ở Sáng **và** Tối · 2 viền ô, icon mang nghĩa, trạng thái chọn, đoạn biểu đồ, vòng focus 3:1 · 3 không gì chỉ bằng màu (chế độ xám) · 4 đích ≥ 24, nút chính / cảm ứng ≥ 44 · 5 zoom 200% và 320 px không mất gì, không cuộn ngang; text-spacing không cắt chữ · 6 mọi ô có nhãn nhìn thấy, lỗi có chữ + icon cạnh ô · 7 trợ giúp cùng vị trí mọi trang.

**Bàn phím (9)**: 8 Tab đầu trang ra skip link · 9 đi hết trang bằng phím, thứ tự theo thứ tự nhìn, không `tabindex` dương · 10 vòng focus luôn rõ, cả trên nền màu / ảnh · 11 focus không bị thanh dính, banner, chat, toast che hết · 12 dialog: focus vào, Tab vòng trong, Esc đóng, trả focus · 13 menu / popover / combobox mở bằng phím, không gì chỉ mở bằng hover · 14 widget tổ hợp một điểm dừng Tab (→ `thanh-phan.md`) · 15 kéo có lối nhấp; đăng nhập dán được · 16 không kẹt focus, phím tắt một ký tự tắt được, phần ẩn không nhận focus.

**Trình đọc màn hình (8)**, NVDA + Chrome, VoiceOver + Safari: 17 title riêng mỗi route, `lang`, một `h1`, heading không nhảy, landmark có tên khi lặp · 18 nút / link đọc ra tên có nghĩa, chứa chữ nhìn thấy · 19 trạng thái `aria-expanded` / `-selected` / `-checked` / `-pressed` / `-current` / `-invalid` đọc đúng · 20 "Đã lưu", số kết quả, lỗi gửi được đọc mà không dời focus · 21 bảng: caption, `th scope`, `aria-sort`, checkbox hàng có nhãn · 22 alt đúng loại, biểu đồ có bảng thay thế · 23 nhãn, gợi ý, bắt buộc, lỗi đọc ra khi vào ô; radio đọc legend · 24 đổi route SPA: focus / thông báo tới nội dung mới.

**Tự động (5)**: 25 axe / Lighthouse a11y 0 lỗi nghiêm trọng · 26 `do-tuong-phan` tương phản cặp token bốn theme (0 trượt) + `kiem-token` không `chu-alpha` · 27 không ID trùng · 28 `do-tinh`: không `outline: none` trơn, heading nhảy cấp, chữ < 12px · 29 bật `prefers-reduced-motion`: hiệu ứng lớn tắt, không gì nháy > 3 lần / giây.

## Soát nhanh

- HTML gốc, không `div onClick`; nút icon có tên nói hành động.
- Chữ 4.5:1, dấu không chữ 3:1, ở mọi theme.
- Vòng focus `:focus-visible` ≥ 2px, 3:1; không `outline: none` trơn; `scroll-padding` cho thanh dính.
- Kéo có lối nhấp; đích ≥ 24; đăng nhập cho dán.
- Một `main`, một `h1`, landmark có tên; title đổi theo route.
- Live region có sẵn trong DOM; `status` cho tin thường, `alert` chỉ cho lỗi chặn.
- Bảng: `caption`, `th scope`, `aria-sort`. Form: `label`, `fieldset`, `aria-describedby`, `aria-invalid`.
- Phím / ARIA từng thành phần: `thanh-phan.md`.
