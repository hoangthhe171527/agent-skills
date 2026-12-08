# Thẻ thành phần web — Hành động + Nhập liệu (thẻ 1–17, 59)

Mục đích: thẻ thành phần cùng khuôn (Dùng khi / Không dùng khi · Giải phẫu · Số đo · Trạng thái · Phím & ARIA · Lỗi hay gặp); mục lục cả 66 thẻ ở `thanh-phan.md`. Luật chung ở `04-thanh-phan.md`, thang z ở `06-mau-token.md` §9 — thẻ không lặp lại. Dấu **[Sàn]** đánh dấu ý không được miễn.
Đọc khi: dựng / rà nút, link, menu, ô form, chọn giá trị (cả từ tập lớn), ngày, số tiền, tệp, ô tìm, tóm tắt lỗi.

---

## Hành động

### 1. Button
**Dùng khi** làm một việc (lưu, tạo, gửi, mở lớp phủ). **Không dùng khi** đi tới trang khác (→ Link).
- **Giải phẫu**: [icon trước] nhãn [icon sau / caret]. Icon cùng màu chữ.
- **Số đo**: cao `control-sm` / `control-md` / `control-lg`; padding ngang `space-12` (32) · `space-16` (36–40) · `space-24` (48); icon 16 (≤ 40) / 20 (48); khe icon–nhãn `space-8`; chữ `text-sm` 500–600 ([app]), `text-md` cho cỡ 48 và CTA [mkt]; bo `radius-m` (gói).
- **Trạng thái**: đủ 8 (→ 04 §3). Đang tải giữ bề rộng, nhãn ẩn thị giác nhưng còn cho trình đọc.
- **Phím & ARIA**: `<button type="button">` (trong form, nút gửi `type="submit"`); Enter / Space. Nút bật tắt: `aria-pressed`. Nút mở menu: `aria-haspopup="menu"` + `aria-expanded`. **[Sàn]** tên truy cập = chữ hiển thị (WCAG 2.5.3).
- **Lỗi hay gặp**: hai nút tô đặc cạnh nhau; nhãn "OK", "Gửi"; khoá nút không lý do; nút rỗng; `div` có onclick; nút xuống dòng hai hàng.

### 2. Icon button
**Dùng khi** việc lặp, quen thuộc, ở chỗ chật (hàng bảng, thanh công cụ, đóng). **Không dùng khi** việc hiếm hoặc icon không phổ biến (→ nút chữ).
- **Giải phẫu**: icon trong ô vuông; tooltip chữ.
- **Số đo**: ô vuông = cỡ control (24 / 32 / 40); icon 16 (ô 24–32), 20 (ô 36–48). **[Sàn]** vùng bấm ≥ 24; 44 cho ✕ lớp phủ và khi `pointer: coarse` (Chuẩn, → 04 §6). Khe giữa các icon button ≥ `space-8` hoặc vùng bấm không chồng.
- **Trạng thái**: như Button; bật tắt có trạng thái đang chọn (nền `selected`).
- **Phím & ARIA**: **[Sàn]** `aria-label` tiếng Việt (hoặc chữ `.sr-only`), icon `aria-hidden="true"`. Tooltip cùng chữ, hiện cả hover và focus, kèm phím tắt nếu có. Bật tắt: `aria-pressed`, nhãn không đổi theo trạng thái.
- **Lỗi hay gặp**: không nhãn; tooltip chỉ hover; `aria-label` tiếng Anh khác tooltip; icon 16 vùng bấm 16; năm icon dính nhau.

### 3. Link
**Dùng khi** đi tới URL, bản ghi, tài liệu. **Không dùng khi** thực hiện việc (→ Button).
- **Giải phẫu**: chữ `action`; tuỳ chọn icon ↗ khi ra ngoài / mở tab mới.
- **Số đo**: cỡ chữ theo đoạn chứa; gạch chân `text-underline-offset` ~0.2em; link đứng riêng có vùng bấm ≥ 24.
- **Trạng thái**: mặc định · hover (gạch chân / đậm hơn) · focus-visible · đã thăm (chỉ [nd]).
- **Phím & ARIA**: `<a href>`; Enter (không Space). **[Sàn]** link trong câu văn phân biệt không chỉ bằng màu → gạch chân (WCAG 1.4.1). **[Sàn]** chữ link nói đích, không "bấm vào đây" / "xem thêm" trơn (2.4.4) — lặp "Xem thêm" thì thêm ngữ cảnh sr. Mở tab mới: báo bằng icon + chữ sr "(mở tab mới)".
- **Lỗi hay gặp**: `<a>` không `href` làm nút; `href="#"`; cả hàng bảng là `<a>` chứa checkbox; link màu giống chữ thường.

### 4. Dropdown menu / menu button
**Dùng khi** danh sách **hành động** trên một đối tượng (⋯, "Thêm", menu tài khoản), ≥ 3 việc phụ. **Không dùng khi** điều hướng site (→ danh sách link + disclosure, qđ 18), chọn giá trị form (→ Select / Combobox).
- **Giải phẫu**: nút kích (chữ + caret, hoặc ⋯) → khay: nhóm mục, dải ngăn, mục [icon] nhãn [phím tắt căn phải `ink-muted`], mục phá huỷ cuối màu `danger`.
- **Số đo**: mục cao 32–36 (`control-sm`–`control-md`), padding `space-8` `space-12`; khay `radius-m`, `elev-2`, `z-dropdown`; rộng ≥ nút kích; ≤ 7 mục, > 4 thì chia nhóm; menu con tối đa 1 tầng.
- **Trạng thái**: mục hover = mục focus (cùng một tô); mục chọn được (`menuitemradio`) có ✓; mục không dùng được `aria-disabled`, vẫn focus được.
- **Phím & ARIA** (APG Menu Button): nút `aria-haspopup="menu"`, `aria-expanded`; khay `role="menu"`, mục `menuitem` / `menuitemcheckbox` / `menuitemradio`. Enter / Space / ↓ mở + focus mục đầu (↑ → mục cuối); ↑↓ đi (vòng); Home / End; gõ chữ nhảy mục; Enter chọn + đóng; **Esc đóng và trả focus về nút**; Tab đóng và đi tiếp. Mở bằng click (qđ 19).
- **Lỗi hay gặp**: `role="menu"` cho nav; mở bằng hover; Esc không trả focus; menu bị cha `overflow: hidden` cắt; xoá nằm giữa danh sách.

---

## Nhập liệu

### 5. FormField — ô form (nhãn, gợi ý, lỗi)
**Dùng khi** bọc mọi ô nhập, nhóm chọn. Nhà của bố cục form (qđ 22).
- **Giải phẫu**: nhãn (+ `*` hoặc "(không bắt buộc)") → **gợi ý định dạng đặt trên ô** (không bị menu tự điền / bàn phím ảo che) → ô → dòng lỗi (khi có lỗi).
- **Số đo**: nhãn `text-sm` 500, cách ô `space-4`–`space-8`; dòng gợi ý / lỗi `text-sm` (hoặc `text-xs`), cách ô `space-4`. Khoảng giữa field: `form-gap` trên trang (32 ở mật độ chuẩn), `form-gap-inset` trong modal / panel (16; thoáng 24); trước một nhóm `space-32`–`space-40`; ô cuối → nút `space-48`. Form một cột, max-width `form-max` (~640–720) trên trang rộng; chỉ ghép 2–3 ô ngắn liên quan trên một hàng. Độ rộng ô theo dữ liệu (→ Text input). Họ tên ưu tiên một ô `autocomplete="name"`, không regex chỉ-Latin làm lỗi dấu tiếng Việt.
- **Trạng thái**: thường · focus · lỗi · chỉ đọc · khoá. Kiểm khi rời ô sau khi đã nhập (CSS dùng `:user-invalid` thay `:invalid`, trừ `range`; khi đã hiện lỗi thì xoá lỗi sớm ngay khi người dùng sửa đúng); không báo lỗi khi đang gõ lần đầu hay khi Tab qua ô trống; ô hay sai (luật mật khẩu) được kiểm khi gõ, chỉ báo tích cực.
- **Phím & ARIA**: **[Sàn]** `<label for>` nhìn thấy, luôn hiện (placeholder không thay nhãn — WCAG 3.3.2). Đồng bộ CSS + ARIA theo `09 §9`: đặt sẵn `aria-invalid="false"`, chỉ gắn ID lỗi vào `aria-describedby` khi đang lỗi, một vùng `role="status"` tập trung. Bắt buộc: `required` + dấu nhìn thấy có chú giải đầu form; chọn một quy ước (`*` hoặc "(không bắt buộc)") cho cả sản phẩm. Nhóm radio / checkbox: `fieldset` + `legend`. **[Sàn]** `autocomplete` + `enterkeyhint` (`next` / `done` / `search`) đúng mục đích (1.3.5); không chặn dán; không bắt nhập lại (3.3.7).
- **Lỗi hay gặp**: floating label mất tương phản; lỗi chỉ là viền đỏ; lỗi bằng tooltip; xoá dữ liệu người dùng khi lỗi; lỗi chung "Không hợp lệ" (→ 05); hai cột form dài.

### 6. Text input
**Dùng khi** chữ ngắn một dòng. **Không dùng khi** chữ dài (→ Textarea), số tiền / đơn vị (→ Number).
- **Giải phẫu**: [tiền tố icon / chữ] giá trị [hậu tố: đơn vị, nút xoá, icon lỗi, spinner].
- **Số đo**: cao `control-md` (form), `control-sm` (thanh lọc, bảng); padding ngang `space-12`; chữ `text-sm` [app] desktop, ≥ 16px khi `pointer: coarse` (tránh trình duyệt di động tự phóng); chừa slot phải 24 cho nút xoá / icon / spinner để không nhảy. Độ rộng theo dữ liệu, ví dụ: mã 8–12ch, SĐT ~15ch, email ~30ch, địa chỉ cả cột (ô inline gọn có thể tăng cường `field-sizing: content` kèm `min-inline-size` và `max-inline-size`). **[Sàn]** viền `line-strong` ≥ 3:1.
- **Trạng thái**: viền giữ nguyên độ dày giữa các trạng thái; focus = vòng `focus` (outline), không đổi border; chỉ đọc khác khoá (→ 04 §3).
- **Phím & ARIA**: `type` / `inputmode` / `autocomplete` / `enterkeyhint` / `name` đúng (email, tel, url, `username webauthn`, `one-time-code`, `current-password`); đặt `spellcheck="false"` cho email/username/mã (`autocorrect="off" autocapitalize="none"` cho username). OTP ưu tiên một `<input type="text" inputmode="numeric" autocomplete="one-time-code">` (không `type="number"`, không xé 6 ô). Placeholder (nếu có) chỉ là ví dụ, ≥ 4.5:1. Nút xoá có `aria-label="Xoá nội dung"`.
- **Lỗi hay gặp**: mọi ô full-width; placeholder làm nhãn; chặn dán mật khẩu / OTP; ô OTP 6 ô chặn dán.

### 7. Textarea
**Dùng khi** chữ nhiều dòng (ghi chú, mô tả, nội dung). **Không dùng khi** dữ liệu một dòng.
- **Giải phẫu**: vùng nhập + [bộ đếm ký tự] + dòng gợi ý / lỗi.
- **Số đo**: tối thiểu 3 dòng (`min-block-size: 3lh`, tối đa `10lh` rồi cuộn); ưu tiên tăng cường dần bằng `field-sizing: content` (kèm `width` cố định, `rows` fallback, chú ý `align-self: start` trong flex/grid); không đặt `resize: none` nếu chưa có tự giãn chiều cao hoặc lối đổi cỡ thay thế; padding `space-8` `space-12`.
- **Trạng thái**: như Text input. Có giới hạn: hiện "120/500" (luôn, hoặc từ ~80%); vượt thì vẫn cho gõ, báo lỗi đỏ + số vượt — không cắt ngang chữ.
- **Phím & ARIA**: Enter xuống dòng; gửi bằng Ctrl/⌘+Enter (hoặc Enter trong ô chat) chỉ khi ghi rõ cạnh nút và **[Sàn]** kiểm bộ gõ IME (`e.isComposing || e.keyCode === 229` → `16 §10`). Bộ đếm nối `aria-describedby`, thông báo qua `role="status"` có debounce (không đọc mỗi phím).
- **Lỗi hay gặp**: `maxlength` cắt chữ dán vào không báo; cao cố định 2 dòng; khoá resize.

### 8. Select
**Dùng khi** chọn 1 trong ~4–15, không cần tìm. **Không dùng khi** ≤ 3 lựa chọn (→ Radio, qđ 22), > 15 hoặc cần tìm / tạo mới (→ Combobox), chọn hành động (→ Dropdown menu).
- **Giải phẫu**: ô hiện giá trị + chevron; khay danh sách.
- **Số đo**: cao như Text input; chevron 16 ở slot phải; khay `z-dropdown`.
- **Trạng thái**: chưa chọn hiện "Chọn …" (không là giá trị hợp lệ khi bắt buộc); như Text input.
- **Phím & ARIA**: ưu tiên `<select>` gốc (chevron vẽ trên wrapper; tăng cường dần giao diện khay bằng `appearance: base-select` + `::picker(select)` khi cần — giữ chữ thuần trong `<option>` đủ nghĩa cho fallback, không dùng khi muốn giữ bánh xe chọn gốc của OS di động). Tự dựng → mẫu APG Listbox / Select-only combobox: ↑↓, Home / End, gõ chữ, Enter chọn, Esc đóng. **[Sàn]** đổi giá trị không tự gửi form / chuyển trang (WCAG 3.2.2).
- **Lỗi hay gặp**: select 2 lựa chọn; danh sách 200 tỉnh / sản phẩm không tìm được; select tự vẽ bằng `div` không phím.

### 9. Combobox / autocomplete
**Dùng khi** chọn trong danh sách dài, cần tìm, gợi ý từ máy chủ, chọn nhiều, tạo mới tại chỗ. **Không dùng khi** ≤ 15 mục không cần tìm (→ Select).
- **Giải phẫu**: ô nhập [chip đã chọn khi nhiều] [nút mở ▾] → listbox: (nhóm) mục có phần khớp `<mark>` · "Đang tìm…" · "Không thấy “x”" [+ "Tạo “x”"].
- **Số đo**: ô như Text input; mục 32–36; listbox tối đa ~8 mục thấy được (~320) rồi cuộn; lật khi cách mép < 16; debounce gợi ý ~250 ms.
- **Trạng thái**: đóng · mở · đang tải gợi ý · không kết quả · lỗi tải (Thử lại trong khay).
- **Phím & ARIA** (APG Combobox): ô `role="combobox"`, `aria-expanded`, `aria-controls` → `listbox`, `aria-autocomplete`, `aria-activedescendant` → mục sáng; mục `option` + `aria-selected`. **DOM focus luôn ở ô**; ↓ mở / xuống; ↑ lên; Enter chọn + đóng; Esc đóng (lần hai xoá); Alt+↓ mở. Số gợi ý qua `role="status"` ("5 gợi ý"). Chọn nhiều: Backspace ở ô rỗng gỡ chip cuối; mỗi chip có nút gỡ có nhãn.
- **Lỗi hay gặp**: focus nhảy vào list; mục chọn chỉ đổi màu; chọn xong ô hiện ID thay vì tên; gõ tiếng Việt không dấu không ra kết quả có dấu (nên khớp cả hai).

### 10. Checkbox
**Dùng khi** chọn nhiều độc lập; một tuỳ chọn có / không trong form có nút Lưu; chọn hàng trong bảng. **Không dùng khi** lựa chọn loại trừ (→ Radio), hiệu lực ngay (→ Switch).
- **Giải phẫu**: hộp + nhãn bên phải; nhóm: legend + danh sách dọc.
- **Số đo**: hộp 16 nhìn thấy; **[Sàn]** vùng bấm ≥ 24 (cả nhãn bấm được); khe hộp–nhãn `space-8`; giữa mục `space-8`–`space-12`.
- **Trạng thái**: chưa · đã · không xác định (chọn một phần) · + 8 trạng thái control. Dấu ✓ / gạch ≥ 3:1.
- **Phím & ARIA**: `<input type="checkbox">` gốc + `accent-color` hoặc vẽ lại giữ input; Space đổi. Không xác định: thuộc tính `indeterminate` (tự dựng: `aria-checked="mixed"`). Nhóm `fieldset` + `legend`.
- **Lỗi hay gặp**: nhãn phủ định ("Không nhận email"); chỉ ô 16 bấm được; checkbox hàng bảng không nhãn ("Chọn đơn #1023").

### 11. Radio
**Dùng khi** chọn 1 trong ~2–7 và cần thấy hết lựa chọn. **Không dùng khi** > 7 (→ Select), chọn nhiều (→ Checkbox).
- **Giải phẫu**: nhóm legend + vòng + nhãn (+ mô tả phụ). Biến thể "ô lựa chọn lớn" (gói cước, cách giao): thẻ có viền, đang chọn viền `action` + ✓.
- **Số đo**: vòng 16; vùng bấm ≥ 24; xếp dọc; ngang chỉ khi ≤ 3 nhãn ngắn.
- **Trạng thái**: như Checkbox (không có không xác định). Đặt sẵn mặc định khi có lựa chọn an toàn / phổ biến; không đặt sẵn cho lựa chọn có hệ quả (đồng ý, thanh toán).
- **Phím & ARIA**: `<input type="radio" name>` gốc trong `fieldset` + `legend`. Tab vào mục đang chọn; mũi tên đổi và chọn luôn.
- **Lỗi hay gặp**: radio đơn lẻ không bỏ chọn được; nhóm không legend; dùng radio cho bật / tắt.

### 12. Switch
**Dùng khi** bật / tắt có hiệu lực **ngay** (cài đặt). **Không dùng khi** form có nút Lưu (→ Checkbox).
- **Giải phẫu**: nhãn tên tính năng (trái) + công tắc (phải) [+ mô tả phụ]; hoặc công tắc + nhãn.
- **Số đo**: rãnh ví dụ 28×16 – 36×20; **[Sàn]** vùng bấm ≥ 24 (cả hàng nhãn bấm được); rãnh + núm ≥ 3:1.
- **Trạng thái**: bật / tắt phân biệt **không chỉ bằng màu** (vị trí núm, có thể ✓ trong núm); đang gửi: núm chuyển ngay (lạc quan), lỗi thì trả về + báo (→ 08 §10).
- **Phím & ARIA**: `role="switch"` + `aria-checked`, hoặc `<input type="checkbox" switch>` (tăng cường dần khi hỗ trợ, giữ fallback ARIA tới khi đạt Baseline); Space đổi. **Nhãn không đổi theo trạng thái** (APG).
- **Lỗi hay gặp**: switch rồi vẫn bắt bấm Lưu; nhãn đổi "Bật" ↔ "Tắt"; dùng màu thương hiệu duy nhất để báo bật.

### 13. Date / date-range picker
**Dùng khi** chọn ngày gần, khoảng ngày báo cáo. **Không dùng khi** ngày đã biết xa (ngày sinh) → ô gõ tay `dd/mm/yyyy` hoặc 3 ô ngày / tháng / năm, không lịch.
- **Giải phẫu**: ô gõ (định dạng trong nhãn / gợi ý) + nút lịch → popover lịch. Khoảng: hai ô Từ–Đến; preset bên trái (Hôm nay · 7 ngày · 30 ngày · Tháng này · Quý này · Tuỳ chọn); 2 tháng cạnh nhau từ 840, 1 tháng khi hẹp.
- **Số đo**: ô ngày ~12ch; ô ngày trong lưới ≥ 32 (44 khi coarse); `z-popover`.
- **Trạng thái**: hôm nay (viền) · đang chọn (`selected` đặc) · trong khoảng (`selected` nhạt) · ngoài min / max (`aria-disabled`, có lý do) · lỗi định dạng khi rời ô.
- **Phím & ARIA** (APG Date Picker Dialog): nút "Chọn ngày" mở dialog; lưới `grid`; mũi tên đi ngày, PgUp / PgDn tháng, Shift+PgUp / PgDn năm, Home / End đầu / cuối tuần, Enter chọn, Esc đóng và trả focus. Ô gõ luôn dùng được không cần lịch. Tuần bắt đầu Thứ Hai (vi-VN); định dạng ngày → 05.
- **Lỗi hay gặp**: chỉ chọn bằng lịch; định dạng ẩn; múi giờ lệch một ngày khi lưu; preset không ghi khoảng cụ thể đang áp.

### 14. Number + đơn vị / tiền
**Dùng khi** số lượng có đơn vị, số tiền, phần trăm. **Không dùng khi** mã số, SĐT (→ Text input `inputmode="numeric"`).
- **Giải phẫu**: ô + hậu tố đơn vị trong ô (₫, kg, %) [+ nút −/+ chỉ cho số nguyên nhỏ].
- **Số đo**: như Text input; giá trị `tabular-nums`; căn phải khi sửa trong bảng; rộng theo độ lớn tối đa.
- **Trạng thái**: tự chèn dấu ngăn nghìn khi gõ (giữ vị trí con trỏ) hoặc khi rời ô; vượt min / max → lỗi khi rời ô nêu khoảng hợp lệ.
- **Phím & ARIA**: `type="text"` + `inputmode="numeric"` / `"decimal"` cho tiền (không `type="number"`: lăn chuột đổi giá trị, mất số 0 đầu, không hiểu dấu chấm vi-VN). Đơn vị nằm trong nhãn hoặc nối `aria-describedby`. Dán "12.500.000" phải hiểu đúng. **[Sàn]** tiền hiện đủ, không viết tắt (qđ 26 → 05).
- **Lỗi hay gặp**: mất dấu ngăn nghìn khi focus; dấu thập phân sai locale; stepper −/+ cho số tiền.

### 15. File upload
**Dùng khi** đính kèm tệp. **Không dùng khi** chỉ nhập một URL.
- **Giải phẫu**: vùng thả + nút "Chọn tệp" + dòng ràng buộc (loại, dung lượng tối đa, số tệp) → danh sách tệp: tên · cỡ · tiến độ % · xong ✓ / lỗi + lý do + Thử lại · nút xoá.
- **Số đo**: vùng thả cao ≥ 96–120; dòng tệp cao `control-md`; ảnh xem trước 40–48.
- **Trạng thái**: chờ · kéo vào (viền `action`) · đang tải % · xong · lỗi (sai loại / quá cỡ / mạng) — kiểm loại và cỡ ở máy khách trước khi tải.
- **Phím & ARIA**: **[Sàn]** có `input type="file"` thật kích bằng nút (WCAG 2.1.1, 2.5.7); kéo thả chỉ là lối thêm. Tiến độ: `progress` có nhãn; xong / lỗi báo qua `role="status"`. Nút xoá `aria-label="Xoá tệp hoa-don.pdf"`.
- **Lỗi hay gặp**: ràng buộc chỉ nói sau khi lỗi; một tệp lỗi huỷ cả lô; tên dài đẩy vỡ dòng (→ qđ 26).

### 16. SearchField — ô tìm
**Dùng khi** tìm trong trang, danh sách, toàn sản phẩm. **Không dùng khi** lối tới lệnh / màn (→ Command palette).
- **Giải phẫu**: icon kính lúp (trái) + ô + nút ✕ (khi có chữ) [+ gợi ý phím "/" hoặc Ctrl K].
- **Số đo**: cao như ô cùng hàng; rộng đủ truy vấn điển hình (≥ ~27 ký tự); ở thanh lọc `control-sm`.
- **Trạng thái**: rỗng · có chữ · đang tìm (spinner ở slot phải) · kết quả "18 kết quả" · 0 kết quả (→ 08 §4).
- **Phím & ARIA**: bọc `<search>` (hoặc `role="search"`); `type="search"` + `enterkeyhint="search"`; nhãn có thể `.sr-only` ("Tìm khách hàng") khi ngữ cảnh rõ. Esc xoá chữ; **[Sàn]** xử lý `Enter` kiểm IME (`16 §10`). Tìm khi gõ chỉ khi phản hồi < 1 s, debounce ~250 ms; số kết quả qua `role="status"`. Phím một ký tự ("/") chỉ khi focus không ở ô nhập và tắt được (WCAG 2.1.4).
- **Lỗi hay gặp**: chỉ có icon phải bấm mới thấy ô (trang tìm nhiều); không ghi phạm vi tìm; nhảy về đầu trang mỗi phím gõ.

### 17. ErrorSummary — tóm tắt lỗi
**Dùng khi** gửi form có lỗi (bắt buộc từ 2 lỗi; 1 lỗi được focus thẳng ô lỗi). **Không dùng khi** báo lỗi từng ô lúc rời ô.
- **Giải phẫu**: khối `danger-tint` đầu form: tiêu đề "Có 3 lỗi cần sửa" + danh sách link, mỗi link = đúng chữ lỗi tại ô.
- **Số đo**: padding `space-16`; cách form `space-24`; viền trái hoặc viền `danger`.
- **Trạng thái**: hiện khi gửi lỗi; cập nhật khi gửi lại; ẩn khi sửa hết. Lỗi máy chủ không thuộc ô nào → inline alert ngay trên nút gửi.
- **Phím & ARIA**: **[Sàn]** khối nhận focus (`tabindex="-1"`) + `role="alert"`; link focus đúng ô và cuộn có mép đệm không bị header dính che (2.4.11); tiền tố `<title>` "Lỗi (3) – Tạo đơn". Vẫn giữ lỗi tại từng ô (WCAG 3.3.1).
- **Lỗi hay gặp**: chỉ có tóm tắt, không lỗi tại ô; lỗi ở toast; link không focus ô.

### 59. ValueHelpDialog — hộp tra cứu giá trị
**Dùng khi** chọn giá trị từ tập lớn mà cần **nhiều cột để phân biệt** (mã · tên · nhóm · tồn / phòng), lọc theo cột, chọn nhiều, hoặc đặt điều kiện (khoảng mã, "bắt đầu bằng") — đối tác, mặt hàng, tài khoản kế toán, nhân viên. **Không dùng khi** ≤ 10 mục (→ Select / Radio); tìm theo tên là đủ (→ Combobox §9, tới ~200 mục); màn < 600 (→ hộp chọn rút gọn toàn màn: ô tìm + danh sách một cột hai dòng).
- **Giải phẫu**: ô gốc (gõ / dán mã thẳng được) + nút tra cứu cuối ô (icon tìm, nhãn "Tra cứu <đối tượng>") → Modal L: tiêu đề "Chọn <đối tượng>" · tab **Tìm và chọn (n)** · **Đặt điều kiện (n)** · ô tìm + lọc theo cột · bảng (cột định danh đầu) · chip đã chọn · chân: Huỷ · Chọn (n).
- **Số đo**: Modal M / L (≈ 600 / 800); bảng theo DataTable, mật độ của trang; tab đếm `tabular-nums`; chip `control-xs`.
- **Trạng thái**: gõ mã khớp đúng một → nhận luôn, không mở hộp; khớp nhiều / không khớp → báo tại ô + gợi ý Tra cứu; đã chọn nhiều → chip trên ô ("+n" là nút); bảng tải / trống / lỗi như DataTable; lựa chọn giữ khi đổi tab.
- **Phím & ARIA**: nút tra cứu có tên; hộp theo Modal dialog (§25); chọn bằng checkbox / radio có nhãn ở hàng, Enter trên hàng = chọn (một giá trị); chip gỡ có `aria-label`; đóng → focus về ô gốc. Phím mở nhanh (F4) là Hoàn thiện, phải tắt / đổi được (16 §10).
- **Căn cứ**: Fiori elements value help dialog (tập lớn > 1.000 mục, tìm nhiều thuộc tính, tab Đặt điều kiện) · C; đếm trên tab + bản rút gọn điện thoại · E; PatternFly select > 10 mục có typeahead · C.
- **Lỗi hay gặp**: hộp chỉ một cột tên (hai "Công ty An Phát" không phân biệt được); mở hộp là lối duy nhất để nhập; mất lựa chọn khi đổi tab; bản đầy đủ mở trên điện thoại.

---

## Soát nhanh
- Thành phần trong màn có thẻ ở đây? Thiếu → thêm thẻ trước khi dùng.
- Đủ "Không dùng khi" — có đang dùng nhầm (select ≤ 3, switch có Lưu, tab làm lọc, menu cho nav)?
- Số đo lấy từ token; vùng bấm, tương phản viền / chữ đạt?
- Phím & ARIA đúng mẫu APG; focus vào / ra lớp phủ đúng?
- Bảng: căn, đơn vị, dính, chọn nhiều, trạng thái tải / trống / lỗi, giữ URL?
- Mọi ý [Sàn] trong thẻ đã đạt?
