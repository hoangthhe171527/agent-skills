# Tài liệu: trợ năng web

> Người nghiên cứu: phạm vi "Trợ năng web & thiết kế bao hàm" — đọc ngày 27/11/2026.
> Bậc bằng chứng: **A** = chuẩn W3C/WCAG (có số tiêu chí + mức) · **B** = nghiên cứu có đo · **C** = hướng dẫn chính thức (APG, tutorial WAI, design system) · **D** = quy ước · **E** = ý kiến.
> Nguồn chính: WCAG 2.2 (https://www.w3.org/TR/WCAG22/), Understanding WCAG 2.2, ARIA APG (https://www.w3.org/WAI/ARIA/apg/), WAI tutorials, inclusive-components.design, a11yproject checklist, WebAIM Million 2026.

## Tóm tắt

- WCAG 2.2 AA là sàn pháp lý thực tế; 2.2 bỏ 4.1.1 Parsing, thêm 6 tiêu chí A/AA mà UI hay sót: **2.4.11 Focus Not Obscured**, **2.5.7 Dragging Movements**, **2.5.8 Target Size (Minimum) 24×24**, **3.2.6 Consistent Help**, **3.3.7 Redundant Entry**, **3.3.8 Accessible Authentication**. [A]
- Đo thật (WebAIM Million, 02/2026): 95,9% trang chủ có lỗi phát hiện được, TB 56,1 lỗi/trang; 6 lỗi đứng đầu: chữ tương phản thấp 83,9%, ảnh thiếu alt 53,1%, input thiếu nhãn 51%, link rỗng 46,3%, nút rỗng 30,6%, thiếu `lang` 13,5%. Trang **có ARIA** trung bình 59,1 lỗi so với 42 ở trang không dùng → "dùng HTML gốc trước, ARIA sau". [B] https://webaim.org/projects/million/
- Đây đúng là các lỗi UI do AI dựng hay mắc: xám nhạt trên trắng, nút chỉ có icon không tên, placeholder thay nhãn, `div onClick`, `outline:none`, thanh dính che focus, `role="menu"` cho menu điều hướng, toast có nút bấm rồi biến mất.
- Luật vàng thiết kế: tương phản 4.5:1 chữ / 3:1 chữ lớn + thành phần + icon + focus; không chỉ dùng màu; mọi thứ làm được bằng bàn phím, focus luôn thấy và không bị che; vùng chạm ≥ 24×24 (nên 44×44 cho thao tác chính); nhãn nhìn thấy được và nằm trong accessible name; lỗi nói bằng chữ, gắn với ô.
- Thành phần phức tạp (dialog, tabs, combobox, menu, grid, tree) phải theo đúng mẫu phím của APG; nếu không chắc → chọn thành phần đơn giản hơn (disclosure thay menu, link thay tabs, table thay grid).
- Tương phản: WCAG 2 vẫn là chuẩn chuẩn tắc; APCA đã bị rút khỏi bản nháp WCAG 3 (07/2023), thuật toán WCAG 3 chưa chốt → chỉ dùng APCA làm tham khảo phụ, màu vẫn phải đạt WCAG 2.

## Luật cứng cho thiết kế (WCAG 2.2 AA)

Chỉ liệt kê những gì người thiết kế/agent viết UI quyết định được. Bậc bằng chứng của mọi dòng là **A**. URL Understanding có dạng `https://www.w3.org/WAI/WCAG22/Understanding/<slug>.html`; quickref: https://www.w3.org/WAI/WCAG22/quickref/

### Nhận biết (Perceivable)

| Tiêu chí | Luật thiết kế kiểm được | Ngưỡng | Kiểm bằng | URL |
|---|---|---|---|---|
| 1.1.1 Non-text Content (A) | Mọi `img` có `alt`; ảnh trang trí `alt=""`; nút/link chỉ có icon có accessible name mô tả **hành động** ("Xoá đơn"), không mô tả hình ("thùng rác"); SVG thông tin `role="img"` + tên; SVG trang trí `aria-hidden="true"` | 100% | axe + soi DOM | /non-text-content |
| 1.3.1 Info and Relationships (A) | Heading là `h1–h6`, danh sách là `ul/ol/dl`, bảng dữ liệu là `table/th`, nhóm radio/checkbox bằng `fieldset/legend`, nhãn bằng `label for` | — | axe + đọc cây a11y devtools | /info-and-relationships |
| 1.3.2 Meaningful Sequence (A) | Thứ tự DOM = thứ tự đọc; không đảo thứ tự bằng CSS `order`/grid làm sai nghĩa | — | tắt CSS / trình đọc màn hình | /meaningful-sequence |
| 1.3.3 Sensory Characteristics (A) | Hướng dẫn không chỉ dựa vào hình/vị trí/màu ("bấm nút xanh bên phải") — kèm tên nút | — | mắt | /sensory-characteristics |
| 1.3.4 Orientation (AA) | Không khoá dọc/ngang | — | xoay máy | /orientation |
| 1.3.5 Identify Input Purpose (AA) | Ô thông tin cá nhân có `autocomplete` đúng (`name`, `email`, `tel`, `street-address`, `current-password`, `new-password`, `one-time-code`…) | — | soi DOM | /identify-input-purpose |
| 1.4.1 Use of Color (A) | Trạng thái/lỗi/biểu đồ/link trong đoạn văn không chỉ khác màu: thêm icon, chữ, gạch chân, hoa văn. Link trong đoạn văn không gạch chân phải tương phản 3:1 với chữ thường **và** có dấu hiệu khác khi hover/focus | — | mắt, chế độ xám | /use-of-color |
| 1.4.2 Audio Control (A) | Không tự phát âm thanh > 3 s mà không có nút dừng | 3 s | mắt | /audio-control |
| 1.4.3 Contrast (Minimum) (AA) | Chữ thường ≥ 4.5:1; chữ lớn (≥ 24px thường hoặc ≥ 18.66px đậm) ≥ 3:1. Áp cả placeholder, chữ trên ảnh/gradient (đo vùng kém nhất), chữ trong nút, chữ phụ xám | 4.5:1 / 3:1 | devtools contrast, axe | /contrast-minimum |
| 1.4.4 Resize Text (AA) | Zoom 200% không mất nội dung/chức năng; không đặt chiều cao cố định cho khối chữ | 200% | Ctrl + | /resize-text |
| 1.4.5 Images of Text (AA) | Không dùng ảnh chứa chữ (trừ logo) — dùng chữ thật + webfont | — | mắt | /images-of-text |
| 1.4.10 Reflow (AA) | Ở 320 CSS px rộng (≈ 1280px zoom 400%) không cuộn ngang; ngoại lệ: bảng dữ liệu, bản đồ, sơ đồ, thanh công cụ cần 2 chiều | 320 px / 256 px cao | devtools 320px, zoom 400% | /reflow |
| 1.4.11 Non-text Contrast (AA) | Viền ô nhập (khi viền là thứ duy nhất nhận ra ô), icon mang nghĩa, dấu check/radio/thumb slider, vòng focus tự vẽ, đoạn biểu đồ cần thiết ≥ 3:1 với màu kề. Miễn: control disabled, logo, ảnh chụp | 3:1 | devtools picker | /non-text-contrast |
| 1.4.12 Text Spacing (AA) | Chịu được line-height 1.5, khoảng đoạn 2×, letter 0.12em, word 0.16em mà không cắt/chồng chữ → không cố định `height` của nút/nhãn, dùng `min-height` | các hệ số trên | bookmarklet text-spacing | /text-spacing |
| 1.4.13 Content on Hover or Focus (AA) | Tooltip/popover hiện khi hover/focus phải: **đóng được** bằng Esc không dời focus; **rê chuột vào được** mà không tắt; **ở lại** tới khi rời/đóng | — | chuột + bàn phím | /content-on-hover-or-focus |

### Vận hành (Operable)

| Tiêu chí | Luật thiết kế kiểm được | Ngưỡng | Kiểm bằng | URL |
|---|---|---|---|---|
| 2.1.1 Keyboard (A) | Mọi chức năng làm được bằng phím; control là `button`/`a href`/`input` gốc; không `div onClick` | 100% | bàn phím (Tab, Shift+Tab, Enter, Space, mũi tên, Esc) | /keyboard |
| 2.1.2 No Keyboard Trap (A) | Không kẹt focus (trừ modal có Esc + nút đóng); editor nhúng phải có lối thoát | — | bàn phím | /no-keyboard-trap |
| 2.1.4 Character Key Shortcuts (A) | Phím tắt 1 ký tự (không Ctrl/Alt) phải tắt được / đổi được / chỉ chạy khi control có focus | — | bàn phím | /character-key-shortcuts |
| 2.2.1 Timing Adjustable (A) | Phiên hết hạn: cảnh báo ≥ 20 s trước, cho gia hạn (≥ 10 lần) bằng thao tác đơn giản | 20 s | thử | /timing-adjustable |
| 2.2.2 Pause, Stop, Hide (A) | Nội dung chuyển động tự chạy > 5 s (carousel, marquee, video nền, ticker số liệu tự cập nhật) có nút dừng | 5 s | mắt | /pause-stop-hide |
| 2.3.1 Three Flashes (A) | Không nhấp nháy > 3 lần/giây | 3/s | mắt | /three-flashes-or-below-threshold |
| 2.4.1 Bypass Blocks (A) | Có skip link "Bỏ qua tới nội dung" hiện khi focus + landmark `main` | — | Tab đầu trang | /bypass-blocks |
| 2.4.2 Page Titled (A) | `<title>` riêng mỗi trang/view, dạng "Việc cụ thể – Mục – Sản phẩm"; SPA đổi title khi đổi route | — | tab trình duyệt | /page-titled |
| 2.4.3 Focus Order (A) | Thứ tự Tab theo thứ tự nhìn; cấm `tabindex` dương; mở dialog → focus vào trong; đóng → trả về nút mở | — | bàn phím | /focus-order |
| 2.4.4 Link Purpose (In Context) (A) | Chữ link nói đích đến; tránh "Xem thêm"/"Bấm vào đây" trùng nhau (nếu bắt buộc: thêm chữ ẩn hoặc `aria-describedby`) | — | danh sách link của SR | /link-purpose-in-context |
| 2.4.5 Multiple Ways (AA) | ≥ 2 cách tới một trang: menu + tìm kiếm / sitemap / command palette | 2 | mắt | /multiple-ways |
| 2.4.6 Headings and Labels (AA) | Heading và nhãn mô tả đúng chủ đề | — | mắt + SR | /headings-and-labels |
| 2.4.7 Focus Visible (AA) | Có vòng focus nhìn thấy; cấm `outline:none` không thay thế; dùng `:focus-visible` | — | bàn phím | /focus-visible |
| **2.4.11 Focus Not Obscured (Minimum) (AA)** — mới | Phần tử có focus không bị **che hoàn toàn** bởi header/footer dính, banner cookie, chat bubble, thanh hành động đáy, toast. Dùng `scroll-padding-top/bottom` = chiều cao thanh dính (kỹ thuật C43) | ≥ một phần thấy được | Tab qua trang có thanh dính | /focus-not-obscured-minimum |
| 2.5.1 Pointer Gestures (A) | Thao tác nhiều ngón / theo đường (pinch, vuốt vẽ) có cách 1 ngón 1 chạm (nút +/−, nút mũi tên) | — | chuột 1 cú | /pointer-gestures |
| 2.5.2 Pointer Cancellation (A) | Kích hoạt khi **nhả** (`click`), không ở `mousedown`/`pointerdown`; hoặc có huỷ/hoàn tác | — | nhấn giữ rồi kéo ra | /pointer-cancellation |
| 2.5.3 Label in Name (A) | Accessible name **chứa** chữ nhìn thấy (tốt nhất bắt đầu bằng nó): nút "Gửi" không được `aria-label="Submit form"` | — | so `aria-label` với chữ | /label-in-name |
| 2.5.4 Motion Actuation (A) | Lắc/nghiêng máy phải có nút thay thế và tắt được | — | mắt | /motion-actuation |
| **2.5.7 Dragging Movements (AA)** — mới | Mọi kéo-thả (kanban, sắp xếp danh sách, slider, upload, cắt ảnh, bản đồ) có cách **chạm/nhấp đơn**: menu "Chuyển sang cột…", nút lên/xuống, nhấp vào thanh slider, ô nhập số, nút mũi tên bản đồ. **Hỗ trợ bàn phím KHÔNG đủ** | — | chỉ dùng chuột nhấp | /dragging-movements |
| **2.5.8 Target Size (Minimum) (AA)** — mới | Vùng bấm ≥ 24×24 CSS px; hoặc nếu nhỏ hơn thì vòng tròn Ø24 px đặt tâm mỗi đích không chạm đích khác. Ngoại lệ: link trong câu, control gốc trình duyệt, có control tương đương đạt chuẩn, bắt buộc | 24×24 | devtools đo hộp | /target-size-minimum |

### Hiểu được (Understandable)

| Tiêu chí | Luật thiết kế kiểm được | Ngưỡng | Kiểm bằng | URL |
|---|---|---|---|---|
| 3.1.1 Language of Page (A) | `<html lang="vi">` (hoặc đúng ngôn ngữ) | — | axe | /language-of-page |
| 3.1.2 Language of Parts (AA) | Đoạn khác ngôn ngữ có `lang` riêng | — | soi DOM | /language-of-parts |
| 3.2.1 On Focus (A) | Focus vào không tự mở trang/submit/mở popup đổi ngữ cảnh | — | bàn phím | /on-focus |
| 3.2.2 On Input (A) | Đổi select/radio/checkbox không tự chuyển trang hay submit, trừ khi báo trước; bộ lọc tự áp được nhưng không dời focus | — | thử | /on-input |
| 3.2.3 Consistent Navigation (AA) | Menu lặp lại giữ cùng thứ tự giữa các trang | — | so trang | /consistent-navigation |
| 3.2.4 Consistent Identification (AA) | Cùng chức năng = cùng nhãn/icon khắp nơi ("Lưu" không lúc "Lưu" lúc "Cập nhật") | — | so trang | /consistent-identification |
| **3.2.6 Consistent Help (A)** — mới | Nếu có trợ giúp lặp lại (SĐT/email người thật, form liên hệ, chat, FAQ/help center, chatbot) thì đặt **cùng vị trí tương đối** trên mọi trang | — | so trang | /consistent-help |
| 3.3.1 Error Identification (A) | Lỗi tự phát hiện được báo bằng **chữ**, chỉ rõ ô nào | — | submit rỗng | /error-identification |
| 3.3.2 Labels or Instructions (A) | Mọi ô có nhãn nhìn thấy; định dạng yêu cầu nói trước (vd "dd/mm/yyyy"); đánh dấu bắt buộc bằng chữ/ký hiệu có chú giải | — | mắt | /labels-or-instructions |
| 3.3.3 Error Suggestion (AA) | Lỗi kèm cách sửa ("Nhập email dạng ten@congty.vn") | — | submit sai | /error-suggestion |
| 3.3.4 Error Prevention (Legal, Financial, Data) (AA) | Giao dịch tiền/pháp lý/xoá dữ liệu: hoàn tác được **hoặc** kiểm lỗi + cho sửa **hoặc** bước xem lại & xác nhận | — | thử luồng | /error-prevention-legal-financial-data |
| **3.3.7 Redundant Entry (A)** — mới | Thông tin đã nhập trong cùng quy trình phải tự điền hoặc chọn lại được (vd "Địa chỉ giao = địa chỉ thanh toán"); ngoại lệ: bảo mật (nhập lại mật khẩu), bắt buộc, dữ liệu hết hiệu lực | — | đi hết luồng nhiều bước | /redundant-entry |
| **3.3.8 Accessible Authentication (Minimum) (AA)** — mới | Đăng nhập không bắt buộc bài kiểm nhận thức (nhớ/chép/giải đố) trừ khi có lối khác. Phải: cho **dán** vào ô mật khẩu/OTP, cho password manager tự điền (`autocomplete`), có hiện mật khẩu; nên có passkey/magic link/OAuth. Cấm: chặn paste, bắt gõ ký tự thứ 1-3-5, CAPTCHA chép chữ, câu đố toán | — | thử dán, thử password manager | /accessible-authentication-minimum |

### Bền vững (Robust)

| Tiêu chí | Luật thiết kế kiểm được | Ngưỡng | Kiểm bằng | URL |
|---|---|---|---|---|
| 4.1.2 Name, Role, Value (A) | Mọi control có tên, vai trò, trạng thái máy đọc được (`aria-expanded`, `aria-pressed`, `aria-checked`, `aria-selected`, `aria-current`, `aria-invalid`) và cập nhật khi đổi | 100% | axe + cây a11y | /name-role-value |
| 4.1.3 Status Messages (AA) | Thông báo không nhận focus ("Đã lưu", "18 kết quả", "3 lỗi", "Đã thêm vào giỏ") phát qua `role="status"` (lịch sự) hoặc `role="alert"` (lỗi khẩn), `role="log"` (chat) | — | trình đọc màn hình | /status-messages |

### AAA đáng làm (không bắt buộc, nên làm cho thao tác chính)

| Tiêu chí | Lý do làm | Ngưỡng | URL |
|---|---|---|---|
| 2.5.5 Target Size (Enhanced) | Nút chính, nút trên thiết bị cảm ứng, hàng danh sách mobile | 44×44 CSS px | /target-size-enhanced |
| 2.4.13 Focus Appearance | Định nghĩa vòng focus "đủ tốt": diện tích ≥ chu vi dày 2 CSS px quanh control, tương phản ≥ 3:1 giữa trạng thái có/không focus → mặc định `outline: 2px solid` + `outline-offset: 2px` | 2px, 3:1 | /focus-appearance |
| 2.4.12 Focus Not Obscured (Enhanced) | Không bị che **chút nào** | 0% che | /focus-not-obscured-enhanced |
| 1.4.6 Contrast (Enhanced) | Văn bản dài, bảng số liệu dày | 7:1 / 4.5:1 | /contrast-enhanced |
| 2.3.3 Animation from Interactions | Tôn trọng `prefers-reduced-motion` (parallax, phóng to, trượt lớn) | tắt được | /animation-from-interactions |
| 3.3.9 Accessible Authentication (Enhanced) | Bỏ cả ngoại lệ "chọn ảnh có ô tô" | — | /accessible-authentication-enhanced |
| 2.4.10 Section Headings | Chia nội dung dài bằng heading | — | /section-headings |
| 3.3.6 Error Prevention (All) | Xem lại/hoàn tác cho mọi form | — | /error-prevention-all |

## Thẻ trợ năng theo thành phần (APG + inclusive components)

Nguyên tắc chung [C, APG "No ARIA is better than bad ARIA"; B, WebAIM]: dùng phần tử HTML gốc trước (`button`, `a href`, `input`, `select`, `details/summary`, `dialog`, `table`). Chỉ dựng widget ARIA khi gốc không làm được, và khi dựng thì làm **đủ** mẫu phím. Widget tổ hợp (tabs, menu, listbox, grid, tree, toolbar, radio group) = **một điểm dừng Tab**, bên trong đi bằng mũi tên (roving `tabindex` hoặc `aria-activedescendant`).

### Nút (button) & nút icon [A 4.1.2, 2.5.3; D]
- `<button type="button">` (trong form nếu không submit). Link chỉ để **đi tới** URL; nút để **làm** việc.
- Nút chỉ có icon: `aria-label` hoặc chữ ẩn (`.sr-only`); icon bên trong `aria-hidden="true"`. Nên có tooltip hiện chữ đó cho người nhìn.
- Disabled: ưu tiên `aria-disabled="true"` + giải thích lý do (vẫn focus được) hơn là `disabled` làm nút biến mất khỏi Tab. [E/D]
- Lỗi hay gặp: `div`/`span` có onClick; nút rỗng (30,6% trang chủ); `aria-label` tiếng Anh khác chữ hiển thị.

### Toggle / Switch [C] https://www.w3.org/WAI/ARIA/apg/patterns/switch/ · https://inclusive-components.design/toggle-button/
- Ba lựa chọn: `button aria-pressed` (toggle tức thì), `role="switch"` + `aria-checked` (bật/tắt), `input type="checkbox"` (giá trị gửi kèm form).
- Phím: Space đổi (Enter tuỳ chọn).
- **Nhãn KHÔNG đổi khi trạng thái đổi** (APG gọi là "critical"). Nếu đổi chữ (Phát → Dừng) thì bỏ `aria-pressed`.
- Trạng thái nhìn không chỉ bằng màu (vị trí núm, chữ Bật/Tắt, icon). Track/núm ≥ 3:1.

### Dialog (modal) [C] https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
- `role="dialog"` (hoặc `<dialog>` + `showModal()`), `aria-modal="true"`, `aria-labelledby` → tiêu đề nhìn thấy; `aria-describedby` chỉ khi nội dung đơn giản.
- Phím: Tab/Shift+Tab **vòng trong** dialog; Esc đóng; có nút đóng nhìn thấy trong vòng Tab.
- Focus khi mở: phần tử focus được đầu tiên; nội dung dài → focus tiêu đề (`tabindex="-1"`); hành động không hoàn tác → focus nút **ít phá hoại nhất** (Huỷ); hộp thông tin → nút OK.
- Khi đóng: trả focus về nút mở (nếu nút đã mất → phần tử hợp lý kế tiếp).
- Nền phía sau `inert`. Không bọc dialog trong landmark.
- Lỗi hay gặp: focus còn ở trang sau; Tab chạy ra ngoài; nút X là `div`; không Esc.

### Alert dialog (xác nhận) [C] https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/
- `role="alertdialog"`, `aria-modal="true"`, `aria-labelledby` + **`aria-describedby` bắt buộc** trỏ tới câu cảnh báo. Dùng cho "Xoá 12 đơn?"; phím như dialog.

### Menu button & menu hành động [C] https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/ · /patterns/menubar/
- Nút: `aria-haspopup="menu"` (hoặc true), `aria-expanded`, tuỳ chọn `aria-controls`. Menu: `role="menu"`; mục: `menuitem` / `menuitemcheckbox` / `menuitemradio` + `aria-checked`.
- Phím: Enter/Space/↓ mở và focus mục đầu (↑ → mục cuối); ↑/↓ di chuyển (có thể vòng); Home/End; gõ chữ nhảy mục; Enter chọn + đóng; Esc đóng **và trả focus về nút**; Tab đóng menu và đi tiếp (Tab không đi giữa các mục).
- **Không dùng `role="menu"` cho điều hướng site** — điều hướng là danh sách link trong `<nav>` + disclosure (inclusive components; APG đóng khung menu là "hành động"). Mục vừa điều hướng vừa mở menu con: tránh.
- Lỗi hay gặp: menu điều hướng gắn `role="menu"` → người dùng SR bị chuyển sang chế độ ứng dụng, mất phím đọc link; mở menu bằng hover-only.

### Disclosure (ẩn/hiện, menu điều hướng thả xuống, nút hamburger) [C] https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/
- `button` + `aria-expanded` (+ `aria-controls` tuỳ chọn). Enter/Space bật/tắt. Có thể dùng `<details><summary>`.
- Hamburger: là `button` (không phải link), đặt **trong** `<nav>`, danh sách là phần tử kế tiếp trong thứ tự focus; không dựa vào `aria-controls` (chỉ JAWS hỗ trợ ổn). [C, inclusive components]
- Menu thả xuống của điều hướng: mở bằng click/Enter (không hover-only), không đóng ngay khi chuột lệch ra (có độ trễ), Esc đóng và trả focus về nút. [C, WAI menus tutorial]

### Accordion [C] https://www.w3.org/WAI/ARIA/apg/patterns/accordion/
- Mỗi tiêu đề = `button` nằm **duy nhất** trong heading đúng cấp (`h3 > button`); `aria-expanded`, `aria-controls`; panel có thể `role="region"` + `aria-labelledby` (bỏ khi ≥ ~6 panel mở cùng lúc).
- Panel không cho đóng → `aria-disabled="true"` trên nút. Tab đi bình thường qua các nút.

### Tabs [C] https://www.w3.org/WAI/ARIA/apg/patterns/tabs/ · https://inclusive-components.design/tabbed-interfaces/
- `tablist` (có nhãn) > `tab` (`aria-selected`, `aria-controls`) ; `tabpanel` (`aria-labelledby` → tab). Dọc: `aria-orientation="vertical"`.
- Phím: Tab vào tab đang chọn; ←/→ đổi tab (vòng); Home/End; Tab tiếp → vào panel. Panel không có gì focus được → `tabindex="0"`.
- Kích hoạt tự động (đổi khi focus) nếu panel hiện ngay; **thủ công** (Enter/Space) nếu panel phải tải.
- **Không dùng tabs ARIA cho điều hướng trang/route** — đó là link + `aria-current="page"`. Nhiều tab/không biết trước số lượng → accordion. Màn hẹp: xếp dọc.

### Combobox / autocomplete / select tuỳ biến [C] https://www.w3.org/WAI/ARIA/apg/patterns/combobox/
- Ô `role="combobox"` (có nhãn), `aria-expanded`, `aria-controls` → `listbox`; mục `option` + `aria-selected`; `aria-autocomplete` = none/list/both; `aria-activedescendant` trỏ mục đang sáng.
- **DOM focus luôn ở ô nhập**; ↓ mở + xuống; ↑ lên; Enter chọn + đóng; Esc đóng, giữ giá trị (tuỳ chọn xoá); Alt+↓ mở không dời focus; ←/→ về ô nhập.
- Số kết quả ("5 gợi ý") qua live region `status`.
- Lỗi hay gặp: dropdown tự vẽ bằng `div` không phím; focus nhảy vào list; mục chọn chỉ đổi màu. Nếu không cần tìm → dùng `<select>` gốc.

### Listbox [C] https://www.w3.org/WAI/ARIA/apg/patterns/listbox/
- `listbox` > `option`; chọn nhiều: `aria-multiselectable="true"`; dùng `aria-selected` **hoặc** `aria-checked`, không cả hai.
- Phím: ↑/↓, Home/End, gõ chữ; nhiều lựa chọn: Space bật/tắt, Shift+↑/↓, Ctrl+A.
- **Option không chứa link/nút/checkbox** (SR đọc phẳng) → cần tương tác trong ô thì dùng grid. Tên option ngắn, không lặp tiền tố.

### Bảng dữ liệu tĩnh & data grid [C] https://www.w3.org/WAI/ARIA/apg/patterns/grid/ · https://inclusive-components.design/data-tables/ · https://www.w3.org/WAI/tutorials/tables/
- Mặc định dùng `<table>`: `<caption>` (hoặc heading ngay trước), `th scope="col"`/`scope="row"`, bảng nhiều tầng tiêu đề dùng `id/headers`. Cấm bảng dàn trang; cấm `div` giả bảng.
- Cột sắp xếp: **nút** bên trong `th`, `aria-sort="ascending|descending"` trên `th` đang sắp, nhãn "Sắp theo <cột>".
- Bảng rộng: bọc khung `overflow-x:auto` + `tabindex="0"` (chỉ khi tràn) + `role="region"/"group"` + `aria-labelledby` → caption; có gợi ý "cuộn để xem thêm". Không đổi `display` của `tr/td` khi responsive (mất ngữ nghĩa bảng) — màn rất hẹp chuyển sang cấu trúc `h3 + dl`.
- **Data grid** (`role="grid"`) chỉ khi ô sửa được/tương tác nhiều: một điểm dừng Tab; mũi tên đi từng ô (không vòng); Home/End hàng; Ctrl+Home/End; PgUp/PgDn; Enter/F2 vào sửa, Esc thoát; Shift+Space chọn hàng, Ctrl+Space chọn cột, Ctrl+A tất cả. `aria-rowcount`/`aria-rowindex` khi ảo hoá; `aria-selected`; `aria-readonly`.
- Lỗi hay gặp: checkbox chọn hàng không nhãn ("Chọn đơn #123"); icon hành động trong hàng < 24px và dính nhau; tiêu đề cột là `div`.

### Tree view (cây thư mục, cây tổ chức) [C] https://www.w3.org/WAI/ARIA/apg/patterns/treeview/
- `tree` (có nhãn) > `treeitem`, con trong `group`; `aria-expanded` trên nút cha (lá không có); `aria-selected` hoặc `aria-checked`; `aria-level/setsize/posinset` khi tải động.
- Phím: → mở / vào con đầu; ← đóng / về cha; ↑/↓; Home/End; Enter hành động mặc định; gõ chữ; `*` mở tất cả anh em.
- Sidebar điều hướng nhiều cấp **không cần** tree: dùng `nav` + danh sách lồng + disclosure. [D]

### Toolbar [C] https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/
- `role="toolbar"` + nhãn; chỉ dùng khi ≥ 3 control. Một điểm dừng Tab; ←/→ đi giữa các nút; Home/End. Tránh control cần chính phím mũi tên (nếu có, đặt cuối).

### Tooltip [C — mẫu APG còn đang làm, chưa đồng thuận] https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/
- `role="tooltip"`, control trỏ tới bằng `aria-describedby`; hiện khi hover **và** focus (có độ trễ ngắn); Esc đóng; không nhận focus; **không chứa nội dung tương tác** (cần nút → non-modal dialog/popover).
- Phải đạt 1.4.13 (rê vào được, ở lại). Không dùng thuộc tính `title` làm tooltip (a11yproject). Tooltip không thay nhãn nhìn thấy cho ô nhập.

### Breadcrumb [C] https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/
- `<nav aria-label="Breadcrumb">` (ở giao diện tiếng Việt: "Đường dẫn") > `<ol>` link; mục hiện tại `aria-current="page"`; dấu phân cách bằng CSS/`aria-hidden`.

### Carousel / slider ảnh [C] https://www.w3.org/WAI/ARIA/apg/patterns/carousel/ · https://www.w3.org/WAI/tutorials/carousels/
- Có nút Trước/Sau; chọn slide bằng tab hoặc nhóm nút; tự chạy thì **nút Dừng/Chạy đặt đầu vòng Tab**; dừng khi focus vào hoặc hover; chỉ chạy lại khi người dùng bấm.
- `region`/`group` + `aria-roledescription="carousel"` + nhãn (không chứa chữ "carousel"); mỗi slide `group` + `aria-roledescription="slide"` + tên ("3 / 5"). Vùng slide `aria-live="off"` khi tự chạy, `"polite"` khi dừng.
- Khuyến nghị [D/E]: không tự chạy; carousel trên landing thường kém hiệu quả → ưu tiên lưới tĩnh.

### Feed / cuộn vô hạn [C] https://www.w3.org/WAI/ARIA/apg/patterns/feed/
- `role="feed"` + nhãn; mỗi mục `article` + `aria-labelledby`, `aria-posinset`, `aria-setsize` (-1 nếu không biết); `aria-busy="true"` khi đang nạp, nhớ trả về false. PgDn/PgUp giữa bài (phải ghi chú cho người dùng).
- Cuộn vô hạn làm mất footer → ưu tiên nút "Tải thêm" hoặc phân trang; sau khi tải thêm, focus ở mục mới đầu tiên. [D]

### Thông báo / toast / live region [C] https://inclusive-components.design/notifications/ · [A 4.1.3]
- Vùng live (`role="status"` + `aria-live="polite"`) phải **có sẵn trong DOM trước** khi chèn chữ vào.
- Không dời focus tới toast; toast **không chứa nút** (cần quyết định → dialog). Nếu bắt buộc có "Hoàn tác" trong toast → toast không tự biến mất khi đang hover/focus, thời gian đủ dài, và hành động cũng có ở chỗ khác. [E — khác ý kiến tuyệt đối của inclusive components]
- Nêu loại bằng chữ ("Lỗi:", "Đã lưu") không chỉ màu. `role="alert"`/`assertive` chỉ cho lỗi khẩn.

### Card [C] https://inclusive-components.design/cards/
- Nhóm card bằng `ul/li`; mỗi card có heading cùng cấp; **một** link chính trên heading, kéo phủ cả card bằng `::after` (không bọc cả card trong `<a>`); ảnh đặt sau heading trong DOM; "Xem thêm" thị giác `aria-hidden` + `aria-describedby`; `:focus-within` giống hover.

### Pagination [D]
- `nav aria-label="Phân trang"`; trang hiện tại `aria-current="page"`; nút Trước/Sau có chữ; mỗi số ≥ 24×24 (nên 44 trên cảm ứng).

### Kéo-thả (kanban, sắp xếp, upload) [A 2.5.7, 2.1.1]
- Luôn có lối không kéo: nút "Chuyển…" mở menu đích, nút ↑/↓, ô số thứ tự; vùng upload có nút "Chọn tệp" thật (`input type=file`). Thông báo kết quả qua `status` ("Đã chuyển Đơn 123 sang Đang giao").

## Theo trang

### Cấu trúc trang & landmark [C] https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/
- Mọi nội dung nằm trong landmark: `header` (banner), `nav`, `main`, `aside` (complementary), `footer` (contentinfo), `section` có tên (region), `<search>`, `form` có tên.
- Mỗi trang đúng **một** `main`, một banner, một contentinfo; banner/main/complementary/contentinfo ở cấp cao nhất.
- Landmark lặp (nhiều `nav`) → nhãn riêng qua `aria-labelledby` heading nhìn thấy hoặc `aria-label`; **không** ghi tên vai trò vào nhãn ("Chính", không "Điều hướng chính").
- Skip link là phần tử focus được đầu tiên, hiện khi focus, nhảy tới `main` (`tabindex="-1"` trên đích nếu cần). [A 2.4.1]
- Web app nhiều khung (sidebar + list + detail): mỗi khung là landmark có tên; SPA đổi route → cập nhật `<title>` + đưa focus tới `h1` của view mới (hoặc thông báo qua live region). [C inclusive components]
- `<html lang>`; viewport **không** `user-scalable=no` / `maximum-scale=1`. [A 1.4.4, a11yproject]

### Heading [C a11yproject; A 1.3.1, 2.4.6]
- Một `h1` mỗi trang/view mô tả việc của trang; cấp lồng logic, không nhảy cấp vì cỡ chữ (cỡ là CSS, cấp là cấu trúc).
- Tiêu đề card/khối dashboard là heading thật để SR nhảy được; nhãn KPI không cần heading nếu nhiều (dùng `dl`).

### Bảng dữ liệu → xem thẻ "Bảng dữ liệu" ở trên.

### Form & lỗi [C] https://www.w3.org/WAI/tutorials/forms/ · /forms/labels/ · /forms/notifications/
- Nhãn `<label for>` nhìn thấy, đặt **trên** hoặc trái ô; checkbox/radio nhãn bên **phải**. Ẩn nhãn chỉ khi ngữ cảnh rõ (ô tìm kiếm cạnh nút Tìm) — ẩn bằng `.sr-only`, không `display:none`.
- **Placeholder không phải nhãn** (biến mất khi gõ, tương phản thường thấp) [D, đồng thuận rộng; 3.3.2 A]. Floating label chấp nhận được nếu nhãn luôn còn thấy và đạt tương phản.
- Nhóm radio/checkbox: `fieldset` + `legend`.
- Gợi ý/định dạng: chữ dưới nhãn, nối bằng `aria-describedby`.
- Bắt buộc: `required` (hoặc `aria-required`) + dấu nhìn thấy có chú giải ("* bắt buộc"), hoặc đánh dấu ô tuỳ chọn khi đa số bắt buộc. [D]
- Thời điểm kiểm: khi submit (đầy đủ, focus ô lỗi đầu tiên) ; khi rời ô (định dạng chặt như ngày; thông báo `assertive`); khi gõ chỉ cho phản hồi tích cực/đo độ mạnh (`polite`). Không báo lỗi khi người dùng chưa gõ xong. [C]
- Lỗi sau submit: tiền tố `<title>` ("Lỗi (2) – Tạo đơn"), **tóm tắt lỗi đầu form** có heading + danh sách link tới từng ô; mỗi ô lỗi `aria-invalid="true"` + thông báo cạnh ô qua `aria-describedby`; icon + chữ, không chỉ viền đỏ. Cập nhật không tải lại → khối tóm tắt `role="alert"`. [C, A 3.3.1/3.3.3]
- `autocomplete` đúng mục đích [A 1.3.5]; không bắt nhập lại cái đã nhập [A 3.3.7]; form tiền/xoá có bước xem lại hoặc hoàn tác [A 3.3.4].
- Không giới hạn thời gian; nếu bắt buộc thì cảnh báo + gia hạn [A 2.2.1].
- Form nhiều bước: chỉ báo tiến độ ("Bước 2/4: Giao hàng") bằng chữ, bước hiện tại `aria-current="step"`, giữ dữ liệu khi quay lại.
- Hỏi ít trường nhất có thể (trường thừa tăng tỉ lệ bỏ). [C]

### Ảnh & alt [C] https://www.w3.org/WAI/tutorials/images/decision-tree/
- Thông tin → alt ngắn mô tả nội dung/ý; trang trí hoặc lặp lại chữ cạnh bên → `alt=""` (hoặc ảnh nền CSS); chức năng (ảnh trong link/nút) → alt = đích/hành động; ảnh chữ → alt chứa đúng chữ đó; ảnh phức tạp (biểu đồ, sơ đồ) → alt ngắn + mô tả/bảng số liệu ngay trên trang.
- Không bắt đầu "Hình ảnh của…" (SR đã đọc "ảnh"). [D]
- Avatar cạnh tên người → `alt=""`. Logo trong link về trang chủ → alt = tên sản phẩm/"Trang chủ".
- Biểu đồ: không chỉ phân biệt bằng màu (thêm nhãn trực tiếp/hoa văn), đoạn ≥ 3:1, có bảng số liệu thay thế. [A 1.4.1, 1.4.11, 1.1.1]

### Carousel → xem thẻ "Carousel"; nguyên tắc: dừng được [A 2.2.2], phím được [A 2.1.1], thông báo được, không tự chạy [D].

### Nội dung động / live region [A 4.1.3; C]
- `status` (polite): "Đã lưu", "18 kết quả", "Đang tải…", số giỏ hàng. `alert` (assertive): lỗi chặn. `log`: chat, nhật ký hoạt động. Không dùng `alert` cho thông tin thường.
- Không là status message: mở dialog, đổi trang, mở/đóng accordion/menu (đã có `aria-expanded`).
- Skeleton/loading: vùng đang nạp `aria-busy="true"`; thông báo một lần "Đang tải", một lần "Đã tải xong" — không đọc từng ô skeleton. [D]
- Nội dung tự cập nhật (dashboard realtime, ticker) có nút dừng nếu chuyển động/đổi liên tục [A 2.2.2]; không đẩy live region mỗi giây.
- Chuyển động: bọc hiệu ứng lớn trong `@media (prefers-reduced-motion: no-preference)` [AAA 2.3.3, a11yproject].

### Xác thực [A 3.3.8, 3.3.7, 1.3.5]
- Ô `username`/`email` + `current-password` / `new-password`; OTP `autocomplete="one-time-code"` và **cho dán**; không chia OTP thành 6 ô mà chặn paste (nếu chia, dán vào ô đầu phải tràn đủ 6).
- Nút hiện/ẩn mật khẩu (`aria-pressed` hoặc đổi nhãn); không bắt "nhập lại mật khẩu" khi đã có hiện mật khẩu [E].
- Lối không nhận thức: passkey/WebAuthn, magic link email, OAuth (Google/Apple…). CAPTCHA: ưu tiên vô hình/không thách thức; nếu có thử thách thì chỉ loại nhận dạng vật thể (AA) và có lối khác.
- Hết phiên: cảnh báo trước ≥ 20 s + gia hạn; sau đăng nhập lại giữ dữ liệu đang nhập [A 2.2.1, 2.2.5 AAA].
- Trợ giúp ("Quên mật khẩu", "Liên hệ hỗ trợ") ở cùng vị trí mọi màn xác thực [A 3.2.6].

### Responsive / mobile web [A; C] https://www.w3.org/WAI/standards-guidelines/mobile/
- W3C không có chuẩn mobile riêng; WCAG 2.2 áp cho web mobile (bản nháp WCAG2Mobile đang làm). Áp: 1.3.4 xoay, 1.4.10 reflow 320px, 1.4.4 zoom (không khoá zoom), 2.5.1/2.5.2/2.5.4/2.5.7/2.5.8, 1.3.5.
- Hover không tồn tại trên cảm ứng: không giấu chức năng chỉ hiện khi hover (nút hành động hàng bảng, menu). [D]
- Thanh dính đáy + bàn phím ảo: kiểm 2.4.11 (ô đang nhập không bị thanh che).

## Danh sách soát trợ năng trước khi giao

**Mắt (6)**
1. Chữ ≥ 4.5:1 (chữ lớn ≥ 3:1) kể cả placeholder, chữ phụ xám, chữ trên ảnh, cả theme sáng **và** tối.
2. Viền ô nhập, icon mang nghĩa, trạng thái chọn, đoạn biểu đồ, vòng focus ≥ 3:1.
3. Không thông tin nào chỉ bằng màu (lỗi, trạng thái, link trong đoạn, biểu đồ) — xem ở chế độ xám.
4. Mọi đích bấm ≥ 24×24 hoặc cách đủ (vòng Ø24); nút chính/cảm ứng ≥ 44×44.
5. Zoom 200% và khung 320px: không mất nội dung, không cuộn ngang (trừ bảng/bản đồ); text-spacing không cắt chữ.
6. Mọi ô có nhãn nhìn thấy (không chỉ placeholder); lỗi có chữ + icon cạnh ô; trợ giúp cùng vị trí mọi trang.

**Bàn phím (9)**
7. Tab từ đầu trang: skip link hiện ra đầu tiên và hoạt động.
8. Đi hết trang chỉ bằng phím: mọi chức năng làm được; thứ tự theo thứ tự nhìn; không `tabindex` dương.
9. Vòng focus luôn thấy rõ (≥ 2px, 3:1) trên mọi control, cả trên nền màu/ảnh.
10. Focus không bao giờ bị header/footer dính, banner cookie, chat bubble, toast **che hoàn toàn** (`scroll-padding`).
11. Dialog: focus vào trong khi mở, Tab vòng trong, Esc đóng, trả focus về nút mở.
12. Menu/popover/combobox: mở bằng Enter/Space/↓, mũi tên đi, Esc đóng và trả focus; không hover-only.
13. Widget tổ hợp (tabs, toolbar, listbox, grid, tree) là một điểm dừng Tab, bên trong đi bằng mũi tên đúng APG.
14. Mọi kéo-thả có lối nhấp đơn (menu Chuyển, nút ↑/↓, nhấp thanh slider) — thử chỉ bằng chuột nhấp.
15. Không kẹt focus; phím tắt 1 ký tự tắt được; phần tử ẩn không nhận focus.

**Trình đọc màn hình (8)** — NVDA + Chrome/Firefox, VoiceOver + Safari
16. `<title>` riêng mỗi trang/route; `lang` đúng; một `h1`; heading không nhảy cấp; landmark đủ và có tên khi lặp.
17. Mọi nút/link (nhất là chỉ có icon) đọc ra tên có nghĩa; tên chứa chữ nhìn thấy; link không trùng "Xem thêm".
18. Trạng thái đọc đúng: mở/đóng (`aria-expanded`), chọn (`aria-selected`/`checked`/`pressed`), trang hiện tại (`aria-current`), lỗi (`aria-invalid` + mô tả).
19. Thông báo "Đã lưu", số kết quả, lỗi sau submit được đọc mà không dời focus (`status`/`alert`, vùng có sẵn trong DOM).
20. Bảng: caption + `th scope`; cột sắp xếp đọc ra `aria-sort`; checkbox hàng có nhãn riêng.
21. Ảnh: thông tin có alt có nghĩa, trang trí `alt=""`, biểu đồ có bảng/mô tả thay thế.
22. Form: nhãn, gợi ý, bắt buộc, lỗi đều đọc ra khi focus vào ô; nhóm radio đọc legend.
23. Đổi route SPA: focus/thông báo tới nội dung mới; tải thêm/vô hạn không làm mất vị trí.

**Tự động (5)**
24. axe DevTools / Lighthouse a11y: 0 lỗi nghiêm trọng (chỉ bắt ~30–40% vấn đề — không thay kiểm tay) [E, con số ước lượng phổ biến].
25. Kiểm tương phản token màu (cả 2 theme) bằng script WCAG 2 trước khi dựng.
26. HTML hợp lệ, không ID trùng (ID trùng phá `aria-labelledby`/`for`).
27. Đăng nhập: thử dán mật khẩu/OTP, thử password manager tự điền.
28. `prefers-reduced-motion` bật → hiệu ứng lớn tắt; không có gì nhấp nháy > 3 lần/giây; carousel/video tự chạy có nút dừng.

## Chỗ chưa chắc

1. **24px hay 44px vùng chạm.** WCAG 2.2 AA chỉ đòi 24×24 (2.5.8) — là sàn "trung bình các site lớn", không phải mức thoải mái; 44×44 là AAA (2.5.5), trùng Apple HIG 44pt; Material 48dp. Đề xuất cho skill: **Web application desktop**: tối thiểu 24 (hàng bảng dày, toolbar icon 28–32 với khoảng cách), **mọi thứ chạm được trên cảm ứng / nút chính / Marketing site**: 44. Cần chốt bằng gói ngành (ERP dày dữ liệu có thể chỉ đạt 24). Nghiên cứu đo về kích thước ngón (MIT Touch Lab ~10–14 mm, Parhi 2006 ~9,2 mm) chưa đọc trực tiếp trong đợt này — [B, chưa xác minh].
2. **APCA vs WCAG 2 contrast.** WCAG 2 (4.5:1 / 3:1) vẫn là chuẩn chuẩn tắc và pháp lý. APCA bị rút khỏi bản nháp WCAG 3 từ 07/2023; bản nháp 09/2025 và 03/2026 ghi thuật toán "chưa xác định" (https://www.w3.org/TR/WCAG3/, https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html). WCAG 2 có điểm mù (chữ trắng trên cam/xanh vừa "đạt" nhưng khó đọc; chữ mỏng cỡ nhỏ đạt 4.5:1 vẫn mờ; dark mode). Đề xuất: **bắt buộc đạt WCAG 2**, APCA (Lc ≥ 60 chữ thân, ≥ 75 chữ nhỏ) chỉ là kiểm phụ cho dark mode/chữ mỏng — [E].
3. **Tooltip:** mẫu APG còn "work in progress, chưa đồng thuận"; hành vi trên cảm ứng chưa có chuẩn → tránh đặt thông tin cần thiết chỉ trong tooltip.
4. **Toast có nút "Hoàn tác":** inclusive components nói toast không nên tương tác; nhiều design system (Material snackbar, Gmail) có. Chưa có tiêu chí WCAG cấm trực tiếp, nhưng đụng 2.2.1 (thời gian) + 2.1.1 (khó tới bằng phím) + 2.4.11 (che focus). Đề xuất: cho phép nếu không tự tắt khi hover/focus, có phím tắt/lối khác, thời gian ≥ 10 s hoặc tới khi đóng — [E].
5. **`role="switch"`**: hỗ trợ SR chưa đều (ChromeVox bỏ qua vai trò); `checkbox` gốc an toàn hơn khi nghi ngờ.
6. **`aria-controls`**: chỉ JAWS hỗ trợ thực sự → không dựa vào nó để truyền nghĩa; đặt nội dung điều khiển ngay sau nút trong DOM.
7. **Skeleton/loading & `aria-busy`**: hỗ trợ SR không đồng đều; chưa có mẫu APG chính thức cho skeleton → quy ước [D].
8. **Disabled vs `aria-disabled`**: WCAG miễn tương phản cho control disabled (1.4.11, 1.4.3), nhưng nút mờ không giải thích lý do gây khó cho nhận thức — đề xuất `aria-disabled` + lý do, [E].
9. **Data grid ARIA vs bảng thường**: grid tốn công làm đủ phím và dễ hỏng; nhiều chuyên gia khuyên chỉ dùng khi thật sự cần sửa tại ô — APG nói rõ trade-off nhưng không có ngưỡng.
10. **Độ phủ của kiểm tự động**: con số "axe bắt 30–57% lỗi" khác nhau theo nguồn (Deque tự công bố ~57%, GDS 2017 ~30–40%) — chưa xác minh trong đợt này.

---
**URL đã đọc trong đợt:**
- https://www.w3.org/TR/WCAG22/ · https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html · /target-size-minimum.html · /accessible-authentication-minimum.html · /non-text-contrast.html · /dragging-movements.html · /status-messages.html
- APG: https://www.w3.org/WAI/ARIA/apg/patterns/ dialog-modal, alertdialog, tabs, combobox, menu-button, menubar, disclosure, accordion, grid, listbox, treeview, toolbar, tooltip, switch, carousel, feed · https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/
- Tutorials: https://www.w3.org/WAI/tutorials/forms/ · /forms/labels/ · /forms/notifications/ · /images/decision-tree/ · /tables/ · /page-structure/ · /menus/ · /carousels/ · https://www.w3.org/WAI/tips/designing/
- https://inclusive-components.design/ menus-menu-buttons, notifications, data-tables, cards, toggle-button, tabbed-interfaces
- https://www.a11yproject.com/checklist/ · https://www.w3.org/WAI/standards-guidelines/mobile/ · https://webaim.org/projects/million/
