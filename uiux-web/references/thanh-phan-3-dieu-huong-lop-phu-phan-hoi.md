# Thẻ thành phần web — Điều hướng + Lớp phủ + Phản hồi + Hiển thị + Trạng thái + Luồng (thẻ 21–39, 63–64)

Mục đích: thẻ thành phần cùng khuôn (Dùng khi / Không dùng khi · Giải phẫu · Số đo · Trạng thái · Phím & ARIA · Lỗi hay gặp); mục lục cả 66 thẻ ở `thanh-phan.md`. Luật chung ở `04-thanh-phan.md`, thang z ở `06-mau-token.md` §9 — thẻ không lặp lại. Dấu **[Sàn]** đánh dấu ý không được miễn.
Đọc khi: dựng / rà tab, accordion, breadcrumb, mục sidebar, modal, hộp gõ để xác nhận, panel, popover, tooltip, toast, banner, ngăn thông báo, huy hiệu, avatar, thẻ, trống, khung xương, tiến độ, stepper, Ctrl/⌘+K.

---

## Điều hướng

### 21. Tabs
**Dùng khi** các mặt của cùng một đối tượng (Khách hàng: Tổng quan · Đơn · Hoạt động), người dùng không cần so sánh giữa tab. **Không dùng khi** lọc (→ chip / phân đoạn), các bước (→ Stepper), cần so sánh nội dung, số mục không biết trước (→ Accordion).
- **Giải phẫu**: dải tab một hàng (nhãn [số đếm `ink-muted`]) + vạch chỉ báo + panel.
- **Số đo**: cao `control-md` (36 / 40) hoặc `control-sm` (32); nhãn 1–2 chữ, `text-sm`; vạch đang chọn 2px `action`; khe giữa tab `space-16`–`space-24`; ≤ ~7 tab hiện; tràn → một hàng duy nhất cuộn ngang kèm mờ mép + `scrollIntoView({ container: 'nearest' })` (hoặc menu tràn dùng `IntersectionObserver` giữ tab đang chọn trong thanh mà không đảo DOM / CSS `order`), không xuống hai dòng.
- **Trạng thái**: đang chọn ≥ 2 tín hiệu (vạch + chữ `ink` 600); chưa chọn vẫn đọc rõ (`ink-muted` ≥ 4.5:1). Vạch di chuyển bằng transform (→ 07). Panel ẩn tĩnh có thể dùng `hidden="until-found"` + `beforematch` để Ctrl+F tự mở đúng tab (đặt đệm/viền trên khung con bên trong, không đặt `display: none`).
- **Phím & ARIA** (APG Tabs): `tablist` (có nhãn; tăng cường `focusgroup="tablist nomemory"` + `focusgroupstart` khi hỗ trợ) > `tab` (`aria-selected`, `aria-controls`); `tabpanel` (`aria-labelledby`). Tab vào tab đang chọn; ←/→ đổi (vòng); Home / End; Tab tiếp vào panel. Kích hoạt tự động khi panel có sẵn; thủ công (Enter / Space) khi panel phải tải. **Tab đổi route = link + `aria-current="page"`**, không dùng `tablist`. Tab trong [app] nên đổi URL (deep link).
- **Lỗi hay gặp**: hai hàng tab; tab viết HOA; tab chọn chỉ khác màu; trộn tab route và tab trong trang cùng kiểu.

### 22. Accordion / disclosure
**Dùng khi** vài phần mà người dùng chỉ cần một số (FAQ, nhóm cài đặt nâng cao, chi tiết phụ). **Không dùng khi** người dùng cần đọc hết; thông tin then chốt.
- **Giải phẫu**: tiêu đề cả hàng bấm được + caret / dấu + (một vị trí, nhất quán) → nội dung. "Mở tất cả" khi ≥ ~4 mục.
- **Số đo**: hàng tiêu đề ≥ `control-md`; padding nội dung `space-16`; kẻ ngăn `line`.
- **Trạng thái**: đóng / mở (caret xoay); ưu tiên cho mở nhiều mục cùng lúc (chỉ dùng `<details name="...">` đóng mục kia khi thật sự cần, tránh làm nhảy tầm nhìn người phóng to); mở mượt bằng `::details-content` + `interpolate-size: allow-keywords` + `contain: layout` + `transition-behavior: allow-discrete`; dùng `hidden="until-found"` + `beforematch` để Ctrl+F tìm được nội dung đang gập; khi in tự mở hết.
- **Phím & ARIA** (APG Accordion / Disclosure): khi mỗi mục cần điều hướng theo heading → `h3 > button` + `aria-expanded` + `aria-controls` (**cấm** đặt `<h2>`/`<h3>` bên trong `<summary>` vì JAWS/TalkBack bỏ vai trò heading trong `<summary>`); panel `role="region"` + `aria-labelledby` (bỏ khi ≥ ~6 panel). Enter / Space. Disclosure đơn không cần heading: `<details><summary>` dùng được.
- **Lỗi hay gặp**: chỉ icon bấm được; mở một mục tự đóng mục khác; animate `height` (→ 07).

### 23. Breadcrumb
Luật dùng (khi nào, bắt đầu / kết thúc, rút gọn) → 01. Thẻ này chỉ hình và ARIA.
- **Giải phẫu**: link cấp trên › … › trang hiện tại (chữ, không link).
- **Số đo**: chữ `text-sm` `ink-muted`, mục hiện tại `ink`; vùng bấm mỗi link ≥ 24; một dòng — hẹp thì chỉ 1–2 cấp cuối; > 4 cấp thì rút giữa thành nút "…" mở danh sách.
- **Phím & ARIA** (APG Breadcrumb): `<nav aria-label="Đường dẫn">` > `<ol>`; mục cuối `aria-current="page"`; dấu phân cách bằng CSS / `aria-hidden`.
- **Lỗi hay gặp**: breadcrumb kiểu lịch sử; mục cuối là link; phân cách là ký tự đọc thành tiếng.

### 24. Sidebar item
Luật điều hướng (số tầng, rail, drawer, `inert`) → 01. Thẻ này là một mục.
- **Giải phẫu**: [icon 16–20] nhãn [huy hiệu căn phải] [caret nếu có nhóm con]. Tiêu đề nhóm `text-xs` `ink-muted`.
- **Số đo**: cao `control-sm`–`control-md` (32–40); padding ngang `space-8`–`space-12`; khe icon–nhãn `space-8`–`space-12`; cả hàng là vùng bấm.
- **Trạng thái**: mục hiện tại ≥ 2 tín hiệu (nền `selected` + chữ đậm hoặc vạch) + `aria-current="page"`; hover nền `surface-2`. Huy hiệu (qđ 25): hàng đợi cần xử lý → **số** kiểu chữ phụ, không nền đỏ; "có mới" → chấm; đỏ chỉ khi khẩn.
- **Phím & ARIA**: mục = `<a href>`; nhóm con = `button` + `aria-expanded` (disclosure), không `role="menu"` / `tree`. Rail thu gọn: `aria-label` + tooltip hover và focus. Huy hiệu đổi số → `role="status"` cả cụm ("Hộp thư, 12 chưa đọc").
- **Lỗi hay gặp**: mục hiện tại chỉ đổi màu chữ; nhãn cắt không tooltip; mục vừa là link vừa mở nhóm.

---

## Lớp phủ

### 25. Modal dialog
**Dùng khi** việc ngắn chặn luồng, ≤ 5 trường, do người dùng khởi động (qđ 20). **Không dùng khi** > 5 trường / cần nhìn bảng (→ Side panel), nhiều bước (→ trang), thông báo / lỗi form, mở tự động.
- **Giải phẫu**: header dính (tiêu đề cụm động từ + ✕) · body cuộn · footer dính (Huỷ phụ + nút chính ngoài cùng phải).
- **Số đo**: rộng S / M / L ≈ 400 / 600 / 800; `max-height: min(85dvh, …)`; padding `space-24`; khe trường `form-gap-inset`; ✕ vùng bấm 44; `radius-l`, `elev-3`, nền `scrim`, `z-modal`. Dưới 600: rộng 100% − 32 hoặc toàn màn. Chặn cuộn nền bằng `dialog:modal { overscroll-behavior: contain }` + `dialog::backdrop { overflow: hidden; overscroll-behavior: contain }` (không cần `body { overflow: hidden }` gây giật layout); vẫn đặt `scrollbar-gutter: stable` nếu có khoá cuộn trang. Chỉ đặt `display: flex / grid` trên `dialog[open]`, không gán vô điều kiện lên `dialog`.
- **Trạng thái**: mở / đóng (vào/ra top layer bằng `@starting-style` + `overlay` + `transition-behavior: allow-discrete` → `07 §5`); đang gửi (nút chính tải, các trường khoá); lỗi máy chủ = inline alert trong body, không đóng modal.
- **Phím & ARIA** (APG Dialog Modal): **[Sàn]** ưu tiên `<dialog>` + `showModal()` (hoặc `command="show-modal"` — không thêm `role="dialog"` / `aria-modal` thừa, không tự viết focus trap; đặt lại `dialog.returnValue = ''` khi đóng), `aria-labelledby` → tiêu đề; Tab / Shift+Tab vòng trong; Esc đóng (`closedby="any \| closerequest \| none"` khi hỗ trợ, vẫn giữ chặn mất dữ liệu trong sự kiện `cancel`); nền `inert`; đóng → trả focus về nút mở. Focus khi mở: ô nhập đầu; nội dung dài → tiêu đề (`tabindex="-1"`). Back = đóng. Bấm nền chỉ đóng khi chưa có thay đổi.
- **Lỗi hay gặp**: focus còn ở trang sau; ✕ là `div`; tiêu đề "Thông báo" / "Xác nhận"; modal mở modal; bảng lớn trong modal; cuộn ngang.

### 26. Alert dialog
**Dùng khi** hỏi lại trước việc hệ quả vừa / cao (→ 16 xác nhận theo hệ quả, qđ 21). **Không dùng khi** việc đảo được (→ làm ngay + Hoàn tác); đã có bước Xem lại.
- **Giải phẫu**: tiêu đề câu hỏi nêu đối tượng ("Xoá 3 đơn hàng?") · mô tả hệ quả + số lượng / số tiền · nút an toàn ("Giữ lại") + nút kết quả ("Xoá 3 đơn", `danger`). Hệ quả cao, không đảo được → TypeToConfirmDialog §64.
- **Số đo**: cỡ S (≈ 400); như Modal.
- **Trạng thái**: đang xử lý: nút tải; lỗi máy chủ trong hộp, không đóng.
- **Phím & ARIA** (APG Alert Dialog): `role="alertdialog"`, `aria-modal="true"`, `aria-labelledby`, **`aria-describedby` bắt buộc** → câu hệ quả. Focus mặc định nút an toàn; Esc = huỷ; Enter không kích nút phá huỷ mặc định; không đóng khi bấm nền.
- **Lỗi hay gặp**: "Bạn chắc chứ?" + Có / Không; không nêu số lượng; nút xoá là mặc định; hỏi cho mọi việc nhỏ.

### 27. SidePanel — panel bên / drawer
**Dùng khi** xem / sửa bản ghi > 5 trường, cần thấy danh sách khi làm (nonmodal); bộ lọc dài; chi tiết nhanh. **Không dùng khi** việc chặn ngắn (→ Modal); điều hướng chính trên desktop.
- **Giải phẫu**: panel phải, cao trọn khung: header dính (tiêu đề + [Trước / Sau bản ghi] + ✕) · body cuộn · footer dính nút. Bên trái chỉ cho drawer điều hướng ở màn hẹp.
- **Số đo**: rộng theo bậc S / M / L ≈ 400 / 600 / 800; dưới 840 → toàn màn; padding `space-24`; khe trường `form-gap-inset`; `elev-3`; `overscroll-behavior: contain`; nonmodal: không scrim; modal: `scrim` + `z-modal`.
- **Trạng thái**: đẩy nội dung (inline) hoặc đè (overlay); đang tải bản ghi = khung xương trong panel; có thay đổi chưa lưu → đóng thì hỏi (→ 16).
- **Phím & ARIA**: modal → như Modal dialog. Nonmodal: `<dialog popover="manual">` hoặc `role="dialog"` không `aria-modal` (hoặc `<aside>` có tên), không nhốt focus; mở → focus tiêu đề panel; Esc đóng khi focus trong panel, trả focus về hàng đã mở. Drawer kiêm sidebar desktop dùng phần tử `<nav>` / `<aside>` + `popover="manual"` đổi `role="dialog"` / `inert` động khi thành drawer hẹp (không dùng `<dialog>` vì sidebar không phải dialog). Panel bản ghi có URL riêng (deep link, Back đóng).
- **Lỗi hay gặp**: hai drawer chồng; panel che cột đang cần đọc; mất dữ liệu khi bấm hàng khác.

### 28. Popover
**Dùng khi** nội dung tương tác ngắn gắn với một nút (bộ lọc một trường, chọn ngày, chọn màu, thẻ hồ sơ có nút). **Không dùng khi** > ~3 trường (→ Modal / Panel); chỉ chữ (→ Tooltip).
- **Giải phẫu**: khay neo vào nút kích, [mũi tên tuỳ chọn], nội dung, [nút Áp dụng].
- **Số đo**: padding `space-12`–`space-16`; rộng ~240–400; `radius-m`, `elev-2`, `z-popover`; `overscroll-behavior: contain`; lật khi cách mép < 16 (`position-try-fallbacks` khi dùng Anchor Positioning).
- **Trạng thái**: đóng / mở; mở bằng click (xem nhanh bằng hover được phép khi có độ trễ và vẫn mở được bằng click / bàn phím).
- **Phím & ARIA**: Popover API `popover="auto"` (đóng khi bấm ngoài, Esc, top layer) + Anchor Positioning (**bọc `inset: auto; margin: 0` trong `@supports (position-area: top)`** khi không dùng polyfill để tránh popover rơi về góc `(0,0)`); nút kích `aria-expanded` + `aria-controls` (chỉ trên nút mở/đóng, không đặt `aria-expanded` trên nút hành động thường). Không nhốt focus (nonmodal); mở bằng bàn phím → focus phần tử đầu trong khay; Esc đóng và trả focus về nút.
- **Lỗi hay gặp**: popover bị cắt bởi `overflow: hidden`; mở bằng hover-only; form dài trong popover.

### 29. Tooltip
**Dùng khi** nhãn của icon button, chữ bị cắt, giải thích ngắn, phím tắt. **Không dùng khi** thông tin bắt buộc, nội dung có link / nút (→ Popover), nhãn ô nhập.
- **Giải phẫu**: hộp chữ ngắn (một dòng, ≤ ~80 ký tự), nền đảo (`ink` / chữ `bg`), [phím tắt].
- **Số đo**: chữ `text-xs`–`text-sm`; padding `space-4` `space-8`; `radius-s`; cách phần tử `space-4`–`space-8`; `z-tooltip`.
- **Trạng thái**: hiện sau ~500 ms khi hover, ngay khi focus; ẩn khi rời / blur / Esc.
- **Phím & ARIA**: **[Sàn]** đạt WCAG 1.4.13: tắt được bằng Esc, rê chuột vào tooltip được, không tự biến mất khi đang trỏ; hiện cả khi focus bàn phím. `role="tooltip"` + `aria-describedby` từ phần tử (với icon button: nhãn nằm ở `aria-label`, tooltip chỉ hiện chữ đó — **không** lặp lại đúng tên truy cập vào `aria-describedby` gây đọc đôi). Không dùng thuộc tính `title`. Phần tử `disabled` gốc không nhận hover / focus → dùng `aria-disabled`. Tăng cường dần bằng `popover="hint"` + `interestfor` + Anchor Positioning; thông tin quan trọng người dùng cảm ứng / trình đọc phải tiếp cận → **toggletip** (nút `i`/`?` có `popovertarget` + `popovertargetaction="show"`) hoặc đặt chữ thẳng lên trang.
- **Lỗi hay gặp**: tooltip lặp đúng nhãn đã hiện; che nội dung nó mô tả; chứa link.

### 64. TypeToConfirmDialog — hộp gõ để xác nhận
**Dùng khi** việc hệ quả **cao, không đảo được hoặc dây chuyền** (mức Cao của 16 §1): xoá vĩnh viễn workspace / tổ chức / dữ liệu, thu hồi hàng loạt khoá đang dùng, xoá dự án kèm mọi việc. **Không dùng khi** đảo được (→ làm ngay + Hoàn tác); mức vừa (→ Alert dialog §26); tiền đi / ghi sổ (→ ReviewSummary).
- **Giải phẫu** (họ Alert dialog): tiêu đề nêu đối tượng ("Xoá vĩnh viễn workspace An Phát?") · khối hệ quả: mất gì (có số: 1.240 đơn, 12 thành viên) · giữ gì · ai bị ảnh hưởng · [tiền đề chưa xong: danh sách việc phải làm trước + link — chưa xong thì không hiện ô gõ, nút kết quả ẩn] · ô gõ: nhãn "Gõ **An Phát** để xác nhận" · nút an toàn "Giữ lại" + nút kết quả `danger` ghi đúng việc ("Xoá workspace").
- **Chữ phải gõ (qđ 21a)**: xoá **một** đối tượng → gõ tên đối tượng; xoá **nhiều** / đối tượng không có tên ngắn → gõ một từ cố định đã dịch ("xoá"), không bắt gõ n tên, không bắt gõ "confirm" tiếng Anh trong giao diện Việt. Khớp: không phân biệt hoa thường, bỏ khoảng trắng thừa; tiếng Việt nhận cả có dấu lẫn không dấu (E). Không chặn dán (qđ 22).
- **Số đo**: Modal S / M; ô rộng 100%; như Alert dialog.
- **Trạng thái**: nút kết quả `aria-disabled` + lý do ("Gõ đúng tên để bật") tới khi khớp; đang xử lý → nút tải, khoá ô; lỗi máy chủ trong hộp, không đóng, giữ chữ đã gõ; xong → đưa người dùng ra khỏi đối tượng vừa xoá (trang cha) + báo kết quả, **không** Hoàn tác.
- **Phím & ARIA**: `role="alertdialog"` + `aria-modal="true"`, `aria-labelledby`, `aria-describedby` → khối hệ quả. Focus đầu vào ô gõ (an toàn vì nút phá huỷ còn `aria-disabled`); **[Sàn]** Enter trong ô không chạy hành động — phải bấm nút kết quả (16 §1); Esc = Giữ lại; không đóng khi bấm nền. Nhãn ô nối với tên cần gõ (đọc được cả chữ đậm).
- **Căn cứ**: Cloudscape delete with additional confirmation · C; 16 §1 (WCAG 3.3.4 · A); qđ 21a.
- **Lỗi hay gặp**: gõ "confirm" trong giao diện tiếng Việt; bắt gõ 12 tên khi xoá 12 mục; chặn dán; nút xoá bật sẵn khi ô rỗng; hộp không nói mất bao nhiêu dữ liệu; Enter trong ô xoá luôn.

---

## Phản hồi

### 30. Toast
**Dùng khi** báo kết quả một thao tác (đã lưu, đã gửi), kết quả không thấy tại chỗ, có Hoàn tác (qđ 3). **Không dùng khi** lỗi form (→ cạnh ô), điều còn hiệu lực (→ Banner), cần quyết định (→ dialog).
- **Giải phẫu**: icon trạng thái + 1–2 dòng (≤ ~60 ký tự) + tối đa 1 hành động 1–2 chữ ("Hoàn tác", "Xem") + ✕ (khi không tự ẩn).
- **Số đo**: rộng ~320–400; padding `space-12`–`space-16`; xếp ≤ 3, cách `space-8`; `elev-2`, `z-toast`; vị trí: gói chọn, **một** vị trí cho cả sản phẩm, không che nút chính ở chân trang / panel.
- **Trạng thái**: không nút → tự ẩn 5–8 s, dừng đếm khi hover / focus; có nút hoặc báo lỗi → **không tự ẩn**. Toast mới đẩy toast cũ nhất khi vượt 3. **Không** hiện toast bên trong hoặc phía sau một modal dialog đang mở (bị `inert` hoặc bỏ sót — hiện inline trong modal hoặc xếp hàng chờ đóng modal).
- **Phím & ARIA**: **[Sàn]** vùng `role="region"` có tên dùng `popover="manual"` (top layer), bên trong có vùng `role="status"` (lỗi khẩn: `role="alert"`) có sẵn trong DOM trước khi chèn chữ (tăng cường `ariaNotify()` khi hỗ trợ; xen `\u00A0` tránh VoiceOver nuốt tin lặp); không tự dời focus khi xuất hiện; khi người dùng đóng thủ công một toast thì chuyển focus sang toast kế hoặc trả về vị trí trước. Nêu loại bằng chữ ("Đã lưu", "Lỗi:"). **[Sàn]** không bao giờ đặt hành động **duy nhất** trong toast — Hoàn tác / nút trong toast phải luôn có lối cố định khác (thùng rác, Ctrl/⌘+Z, lịch sử).
- **Lỗi hay gặp**: toast cho lỗi form; toast Hoàn tác tắt sau 3 s; ba vị trí toast khác nhau; toast "thành công" khi không có request.

### 31. Inline alert / banner
**Dùng khi** điều còn hiệu lực: trong một khối (inline — lỗi tải khối, cảnh báo hạn mức) hoặc toàn trang / ứng dụng (banner — mất mạng, hết hạn gói, chế độ chỉ đọc, bảo trì). **Không dùng khi** kết quả nhất thời (→ Toast), quảng cáo trong [app].
- **Giải phẫu**: icon + [tiêu đề] + câu nói chuyện gì và làm gì + ≤ 2 hành động chữ + [✕ khi đóng được]. Bốn tông: `info` · `success` · `warning` · `danger`, mỗi tông = nền `-tint` + chữ `-ink` + icon.
- **Số đo**: padding `space-12`–`space-16`; inline: ngay trên khối liên quan / trên nút gửi; banner: trên cùng vùng nội dung dưới header, full-width, ≤ 1 banner cùng lúc (nhiều → gộp, lấy mức cao nhất).
- **Trạng thái**: không tự ẩn; đóng được trừ khi phải xử lý (gói hết hạn); biến mất khi điều kiện hết (có mạng lại → báo ngắn rồi ẩn).
- **Phím & ARIA**: **[Sàn]** mức độ không chỉ bằng màu — icon + chữ ("Cảnh báo:") (1.4.1). Chèn động khẩn → `role="alert"`; chèn động thường → `role="status"`; có sẵn khi tải trang → không cần live region. ✕ có `aria-label="Đóng thông báo"`.
- **Lỗi hay gặp**: banner chồng banner; dùng `warning` vàng với chữ trắng (→ qđ 13); banner đẩy nội dung nhảy khi hiện / ẩn liên tục.

### 63. NotificationDrawer — ngăn / bảng thông báo
**Dùng khi** trung tâm thông báo của [app] mở từ chuông; luật hành vi (gộp, đọc / chưa đọc, cài đặt theo kênh) → 16 §14. Hai dạng: **bảng nổi** neo vào chuông (mặc định, 16 §14) · **ngăn mép phải** khi thông báo chia nhiều nhóm hoặc có hành động trong dòng (Duyệt, Trả lời). **Không dùng khi** việc phải làm ngay (sắp hết hạn thẻ, vượt hạn mức → Banner / Alert dialog — không chỉ để trong ngăn); kết quả thao tác vừa làm (→ Toast).
- **Giải phẫu**: đầu: "Thông báo" + số chưa đọc · Chưa đọc | Tất cả · "⋯" (Đánh dấu tất cả đã đọc · Bỏ tất cả khỏi danh sách · Cài đặt) · ✕. Thân: nhóm theo loại dạng accordion (**≤ 3–4 nhóm**, mở một nhóm, nhớ nhóm đang mở; huy hiệu nhóm ẩn khi 0) hoặc Hôm nay / Trước đó → mục: chấm chưa đọc + chữ đậm · avatar / icon loại · câu "ai · làm gì · trên cái gì" · thời điểm · (≤ 1 hành động) · "⋯" mục (Đánh dấu đã đọc / chưa đọc · Bỏ khỏi danh sách). Chân: "Xem tất cả" → trang đầy đủ có lọc.
- **Số đo**: rộng 360–420; ngăn cao trọn khung dưới header, bảng `max-height` ~70dvh; mục padding `space-12`, mới nhất trên; lớp như SidePanel nonmodal (không scrim).
- **Trạng thái**: thời điểm tương đối khi **< 1 giờ** ("12 phút trước"), sau đó tuyệt đối ("09:42", "Hôm qua 16:10", "12/11/2026"); trống "Bạn đã xem hết"; lỗi tải trong ngăn + Thử lại; tin mới khi đang mở → nút "2 thông báo mới", không chèn làm nhảy mục đang focus. "Bỏ khỏi danh sách" chỉ gỡ khỏi ngăn, **không** xoá đối tượng — nhãn nói đúng vậy.
- **Phím & ARIA**: chuông `button` + `aria-expanded` + `aria-controls`, tên gồm số ("Thông báo, 3 chưa đọc"); ngăn / bảng là dialog nonmodal có tên: mở → focus tiêu đề, Esc đóng và trả focus về chuông; mục là link tới đúng đối tượng (mở = đã đọc); nhóm theo §Accordion; số đổi → `role="status"`. Chưa đọc không chỉ bằng đậm / màu: chấm + chữ ẩn "Chưa đọc".
- **Căn cứ**: PatternFly notification drawer · C; 16 §14 · D.
- **Lỗi hay gặp**: "Có cập nhật" không nói việc nào; "Xoá" trong ngăn xoá luôn đối tượng; 8 nhóm; chỉ thời gian tương đối; việc khẩn chỉ nằm trong ngăn.

---

## Hiển thị

### 32. StatusBadge — huy hiệu / thẻ trạng thái
**Dùng khi** trạng thái của bản ghi (status tag), phân loại (tag), đếm (huy hiệu số), có mới (chấm). **Không dùng khi** cần bấm (→ chip / nút).
- **Giải phẫu**: status tag = [chấm / icon] + chữ trên nền `-tint`, chữ `-ink`; tag phân loại = trung tính (`surface-2` / `ink`) hoặc màu không mang nghĩa trạng thái; huy hiệu số = số kiểu chữ phụ; chấm 6–8.
- **Số đo**: cao 20–24; chữ `text-xs` 500 (không nhỏ hơn 11px); padding ngang `space-4`–`space-8`; `flex: none; white-space: nowrap` (không bị bóp); ≤ 20 ký tự; số > 99 → "99+".
- **Trạng thái**: tĩnh. Bảng nghĩa màu (qđ 12): đỏ = lỗi / cần chú ý · cam / vàng = cảnh báo · xanh lá = xong / tốt · xanh dương = thông tin / đang xử lý · xám = nháp / chưa bắt đầu. ≤ 5–6 loại trạng thái trên một màn; trạng thái gộp lấy màu mức cao nhất.
- **Phím & ARIA**: `<span>` tĩnh. **[Sàn]** chữ ≥ 4.5:1, chấm / viền mang nghĩa ≥ 3:1, không chỉ màu (có chữ). Tag gỡ được: nút ✕ riêng có nhãn. Huy hiệu số đổi → `role="status"` `aria-atomic="true"` cả cụm có ngữ cảnh (qđ 25).
- **Lỗi hay gặp**: căn giữa trong cột bảng; nền bão hoà chữ trắng cho mọi trạng thái; tag làm link; huy hiệu đỏ cho hàng đợi bình thường.

### 33. Avatar
**Dùng khi** đại diện người / tổ chức cạnh tên, trong danh sách, bình luận, người phụ trách.
- **Giải phẫu**: ảnh; dự phòng chữ cái (1–2 ký tự, lấy từ tên gọi — từ cuối của tên tiếng Việt) trên nền định danh nhạt; [chấm trạng thái].
- **Số đo**: 24 (hàng bảng, timeline) · 32 (danh sách) · 40 (đầu thẻ) · 64+ (hồ sơ); đặt `width` / `height` hoặc `aspect-ratio` chống CLS. Nhóm chồng ≤ 3–5 + "+n".
- **Hình theo loại** (qđ 34d): **tròn = người**; **vuông bo = tổ chức / thương hiệu / trang / nhóm / bot / hệ thống** — người dùng phân biệt tài khoản người với tài khoản tổ chức (Garden avatar · C). Bo cụ thể của hình vuông: gói (`radius-s` / `radius-m`).
- **Trạng thái**: đang tải ảnh → nền dự phòng; ảnh lỗi → chữ cái.
- **Phím & ARIA**: cạnh tên → `alt=""`; đứng một mình → `alt` = tên. Chữ cái dự phòng ≥ 4.5:1. Chấm trạng thái có chữ sr ("Đang trực tuyến"). "+n" là nút mở danh sách đủ.
- **Lỗi hay gặp**: `alt="avatar"`; màu nền ngẫu nhiên chữ trắng thiếu tương phản; avatar làm nút không nhãn; công ty / bot cũng tròn như người.

### 34. Card
**Dùng khi** nhóm thông tin của một đối tượng trong lưới / danh sách (sản phẩm, dự án, khối dashboard). **Không dùng khi** dữ liệu so sánh nhiều cột (→ Data table); bọc mọi khối cho "đẹp".
- **Giải phẫu**: [media] · tiêu đề (heading thật) · meta · nội dung · [hành động chân thẻ].
- **Số đo**: padding `space-16`–`space-24`; khe giữa thẻ `space-16` (một gutter cả hai chiều); viền `line` **hoặc** `elev-1` (chọn một cho sản phẩm); `radius-l` (gói). Thẻ cùng hàng chung mép đáy (→ 03).
- **Trạng thái**: thẻ bấm được: hover = `:focus-within` (viền đậm / `elev-2`), không nảy lớn; đang chọn: viền `action` + ✓.
- **Phím & ARIA**: nhóm thẻ `ul` / `li`; mỗi thẻ heading cùng cấp; thẻ bấm được = **một** link trên tiêu đề, phủ cả thẻ bằng `::after`; nút phụ bên trong nâng lên trên lớp phủ, bấm riêng. Ảnh sau heading trong DOM.
- **Lỗi hay gặp**: thẻ lồng thẻ (qđ 27); bọc cả thẻ trong `<a>` chứa nút; bảng trong thẻ có bóng; lưới thẻ có ô mồ côi.

---

## Trạng thái

### 35. Empty state
Loại trống và nội dung từng loại → 08 §4. Thẻ này là hình.
- **Giải phẫu**: [minh hoạ, `alt=""`] · tiêu đề nói cái gì đang trống · 1 câu vì sao / làm gì · **một** hành động chính · [link trợ giúp / mẫu].
- **Số đo**: minh hoạ ≤ ~120–160 (vùng lớn), không có ở vùng nhỏ; tiêu đề `text-md`–`text-lg`; khe `space-8`–`space-16`; căn trái trong vùng lớn, căn giữa chỉ trong ô nhỏ; giữ khung + tiêu đề vùng.
- **Trạng thái**: chỉ hiện khi đã tải xong và chắc chắn trống. Nhiều vùng trống cùng màn → chỉ chữ + nút chữ, không lặp minh hoạ, không nhiều nút chính.
- **Phím & ARIA**: tiêu đề là heading đúng cấp; sau khi lọc ra trống → số "0 kết quả" qua `role="status"`.
- **Lỗi hay gặp**: "Không có dữ liệu" trơn; hiện trống khi đang tải; ba nút ngang hàng; minh hoạ to đẩy nút xuống dưới màn đầu.

### 36. Skeleton
**Dùng khi** tải vùng / trang 1–10 s (qđ 23). **Không dùng khi** nút, ô nhập, menu, modal, toast (→ spinner trong control); thao tác < 1 s.
- **Giải phẫu**: bố cục cuối cùng; mỗi giá trị thay bằng thanh phẳng đúng kích thước thật; nhãn, tiêu đề, tiêu đề cột thật hiện ngay.
- **Số đo**: thanh nền `surface-2` / `surface-3`, `radius-s`; cao = cỡ dòng chữ thật (`text-sm` → ~14 trong dòng 20); số hàng khung xương ≈ số hàng sẽ hiện trong màn đầu.
- **Trạng thái**: hiện sau ~400 ms; thay bằng dữ liệu không nhảy bố cục (CLS < 0.1). Shimmer tuỳ gói, chu kỳ 1.2–1.6 s, tắt khi giảm chuyển động / tab ẩn.
- **Phím & ARIA**: vùng `aria-busy="true"` + `inert` (không cho Tab vào khối giả); vùng `role="status"` có sẵn báo "Đang tải danh sách đơn" một lần, xong đặt lại `aria-busy="false"` và gỡ `inert`; thanh `aria-hidden="true"`. Ở `forced-colors`: chỉ thanh placeholder trang trí (không chứa chữ) được dùng `forced-color-adjust: none` với màu hệ thống `Canvas` / `GrayText` để vẫn nhìn thấy khung tải.
- **Lỗi hay gặp**: khung xương chỉ có header / footer; khung xương khác bố cục thật; nhấp nháy opacity cả trang.

### 37. Progress / spinner
**Dùng khi** thao tác đang chạy: spinner (không biết bao lâu, 1–10 s), thanh xác định (biết %, > 10 s), đếm lô ("3 / 50"). **Không dùng khi** tải vùng có bố cục (→ Skeleton); < 1 s.
- **Giải phẫu**: spinner + chữ nói đang làm gì ("Đang tải bình luận…"); thanh: nhãn + thanh + % / thời gian còn lại + Huỷ. Hạn mức / mức dùng là `meter`, ghi cả hai đầu ("12.700 / 20.000").
- **Số đo**: spinner 16 (trong nút) · 24 (khối) · 32 (vùng lớn); thanh cao 4–8, bo `radius-full`; quay `linear` (→ 07).
- **Trạng thái**: xác định / không xác định — không dùng cả hai cho một việc; thanh không đứng ở 99%; xong → kết quả thật; lỗi → chữ + Thử lại tại chỗ.
- **Phím & ARIA**: `<progress>` hoặc `role="progressbar"` + `aria-valuenow` / `min` / `max` + `aria-valuetext` ("3 trên 50 tệp"), có nhãn; spinner: chữ thấy được hoặc `role="status"` chữ sr. Không đẩy live region mỗi %, chỉ mốc (25 / 50 / 75 / xong).
- **Lỗi hay gặp**: spinner toàn trang chặn mọi thứ; spinner không chữ quá 2 s; "Vui lòng không bấm lại".

---

## Luồng & công cụ

### 38. Stepper — wizard
**Dùng khi** luồng nhiều bước có thứ tự (≤ 5 bước khuyên), mỗi bước cần dữ liệu bước trước. **Không dùng khi** các mặt ngang hàng (→ Tabs).
- **Giải phẫu**: dải bước (số / ✓ + nhãn + trạng thái: xong · hiện tại · chưa · lỗi) · tiêu đề bước "Bước 2/4: Giao hàng" · nội dung · chân: Quay lại · [Lưu nháp] · Tiếp tục (chính, phải). Bước cuối = Xem lại khi có tiền / ghi sổ / nộp (qđ 21).
- **Số đo**: dải bước ngang từ 840, thu thành "Bước 2/4 · Giao hàng" khi hẹp; nút theo qđ 6.
- **Trạng thái**: bước xong bấm được để quay lại; quay lại không mất dữ liệu; bước lỗi có dấu và lý do; lưu nháp được.
- **Phím & ARIA**: dải bước `<ol>`, bước hiện tại `aria-current="step"`, trạng thái bằng chữ sr ("đã xong"). Đổi bước → focus tiêu đề bước. Back trình duyệt = bước trước (không rời luồng) hoặc cảnh báo mất dữ liệu.
- **Lỗi hay gặp**: không quay lại được; bước lỗi chỉ đỏ; > 7 bước không nhóm.

### 39. Command palette
**Dùng khi** sản phẩm ≥ ~20 màn / lệnh, có người dùng thường xuyên. Chỉ là lối phụ (qđ 18) — mọi lệnh có lối giao diện thường.
- **Giải phẫu**: dialog: ô tìm · nhóm kết quả có tiêu đề (Màn · Bản ghi · Lệnh · Gần đây) · mục [icon] nhãn [đường dẫn phụ] [phím tắt căn phải] · chân gợi ý phím (↑↓ chọn · Enter mở · Esc đóng).
- **Số đo**: rộng M (≈ 600); đặt ~20–25% từ trên; ~8–10 kết quả thấy được rồi cuộn; mục 36–40; `z-modal`.
- **Trạng thái**: trống → gần đây / gợi ý; đang tìm; không kết quả → "Không thấy “x”" + lối tìm toàn văn.
- **Phím & ARIA**: Ctrl/⌘+K mở (không đè phím trình duyệt); dialog modal chứa combobox + listbox (như thẻ Combobox: focus ở ô, `aria-activedescendant`). Khớp tiếng Việt có dấu / không dấu và từ đồng nghĩa. Có nút mở trên topbar kèm gợi ý phím.
- **Lỗi hay gặp**: lệnh chỉ có trong palette; không nhóm; Esc không trả focus.

---

## Soát nhanh
- Thành phần trong màn có thẻ ở đây? Thiếu → thêm thẻ trước khi dùng.
- Đủ "Không dùng khi" — có đang dùng nhầm (select ≤ 3, switch có Lưu, tab làm lọc, menu cho nav)?
- Số đo lấy từ token; vùng bấm, tương phản viền / chữ đạt?
- Phím & ARIA đúng mẫu APG; focus vào / ra lớp phủ đúng?
- Bảng: căn, đơn vị, dính, chọn nhiều, trạng thái tải / trống / lỗi, giữ URL?
- Mọi ý [Sàn] trong thẻ đã đạt?
