# 04 · Thành phần

Luật chung cho mọi thành phần web + bảng tóm chọn thành phần. Thẻ từng thành phần (giải phẫu, số đo, phím / ARIA) ở `thanh-phan.md`.
Đọc khi: dựng hoặc rà một màn bất kỳ; chọn giữa hai thành phần; thêm thành phần mới vào thư viện.

## 1. Nguyên tắc chung

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Màn chỉ ghép thành phần của thư viện; thiếu → thêm vào thư viện (có thẻ trong `thanh-phan.md`), không vẽ tại chỗ trong màn | — | [chung] | Chuẩn | Atomic Design + Carbon · E |
| Dùng phần tử HTML gốc trước (`button`, `a href`, `input`, `select`, `dialog`, `details`, `table`); chỉ dựng widget ARIA khi gốc không làm được, và khi dựng thì làm **đủ** mẫu phím APG | — | [chung] | Sàn | APG · WCAG 4.1.2 · A |
| Link để **đi tới** URL; nút để **làm** việc. Không `div`/`span` có `onclick` | — | [chung] | Sàn | WCAG 4.1.2, 2.1.1 · A |
| Widget tổ hợp (tabs, menu, listbox, radio group, toolbar, grid) = một điểm dừng Tab, bên trong đi bằng mũi tên (`focusgroup` là tăng cường dần khi hỗ trợ, giữ APG JS / headless làm chuẩn) | 1 điểm dừng | [chung] | Sàn | APG · A |
| Lớp phủ đơn giản dùng HTML gốc (`<dialog>.showModal()`, `popover`, `commandfor` — bảng chọn 3 hướng ở `phu-luc-nen-tang-web-hien-dai.md`); combobox, date picker, menu / tabs phức tạp dùng thư viện headless có trợ năng đã kiểm, không tự viết focus trap / bàn phím | — | [app] | Chuẩn | HTML spec + Carbon/Atlassian/USWDS · C |
| Mọi màu, cỡ chữ, khoảng, bo, bóng, thời lượng, z-index lấy từ token (`token.md`); không số tay | 0 giá trị thô | [chung] | Chuẩn | Carbon, Atlassian, Fluent · D |
| Khác nhau chỉ ở hình (cỡ, tông, mật độ) → **biến thể**; khác hành vi / ARIA role → **thành phần mới** | — | [chung] | Chuẩn | Atomic + Carbon · E |
| Thành phần mới phải khai đủ: 8 trạng thái (§3), 3 mật độ, sáng / tối, chữ dài / ngắn / rỗng, vùng bấm (§6) | — | [chung] | Chuẩn | Carbon, Atlassian · D |
| Một mẫu lặp ≥ 3 nơi cùng hành vi → tách thành phần; dưới 3 → dùng thành phần có sẵn + slot | ≥ 3 | [chung] | Hoàn thiện | Atomic · E |
| Sửa lỗi ở thành phần (cả sản phẩm theo), không vá từng màn | — | [chung] | Chuẩn | Atomic · E |
| Control cùng hàng cao bằng nhau (ô nhập = nút bên cạnh); với hàng form có ô mang dòng gợi ý khiến ô bên cạnh bị kéo giãn cao hơn → đặt `align-items: start` trên hàng và `block-size` tường minh từ thang `control-*` (không chỉ `min-block-size`); thẻ cùng hàng vẫn dùng `align-items: stretch` (`03 §7`) | — | [chung] | Chuẩn | Carbon · C; XIAS · C |
| Icon: một bộ, một độ nét, `currentColor`, cỡ 16 / 20 / 24; không emoji; icon trang trí `aria-hidden="true"` → 17 | 16·20·24 | [chung] | Chuẩn | → 17 |
| **1 phông sans thống nhất & thanh cuộn mảnh `4px` chuẩn Chromium**: dùng 1 họ phông có subset `vietnamese` (gói có phông tiêu đề riêng thì thêm 1) (`--font-mono: var(--font-sans)`) kèm `tabular-nums` cho mã và số liệu. Thanh cuộn mảnh `4px` qua `::-webkit-scrollbar`, bọc `scrollbar-width: thin` trong `@supports not selector(::-webkit-scrollbar)` (vì từ Chromium 121+, `scrollbar-width` ghi đè làm tắt `::-webkit-scrollbar` khiến hiện thanh cuộn dày). *(Sai: đặt `scrollbar-width: thin` trực tiếp ở `*`; Đúng: bọc `@supports not` + `::-webkit-scrollbar { width: 4px; height: 4px }`)*. | 1 phông · 4px | [app] | Chuẩn | góp ý người dùng 18/12, nhắc lại 21–22/12/2026 · E |
| **Không dùng thanh màu dọc ở đầu/cạnh phần tử & chống lặp thông tin**: không vẽ vạch/thanh màu dày ở cạnh trái (`border-left: 3–4px` hoặc `::before` dọc) để đánh dấu mục đang chọn, thẻ hay ghi chú — dùng nền nhẹ đồng bộ + viền mảnh `1px` + icon/nhãn rõ. Thông tin đã hiện ở thanh trên hoặc tiêu đề (vd: tên dự án/workspace, kênh, trạng thái) không lặp lại ở cột phụ; ẩn thuật ngữ kỹ thuật thừa (JWT, hash, retry) khỏi màn nghiệp vụ. *(Sai: vạch màu 3px trái dòng chọn + lặp tên dự án/kênh ở 3 cột; Đúng: nền mềm + viền mảnh, mỗi thông tin chỉ hiện 1 lần ở đúng chỗ)*. | 0 vạch trái · 0 lặp | [app] | Chuẩn | Evo Helpdesk v2.8.0 (2026-12-22), góp ý người dùng · E |
| Icon mang nghĩa và viền control ≥ 3:1 với nền kề | 3:1 | [chung] | Sàn | WCAG 1.4.11 · A |

## 2. Cấp bậc nút (qđ 5–7)

| Bậc | Hình (token) | Dùng cho |
|---|---|---|
| Chính | nền `action`, chữ `action-ink` (kiểu cụ thể: gói) | Việc chính của vùng |
| Phụ | viền `line-strong`, nền `surface-1`, chữ `ink` | Việc thường, ngang hàng thấp hơn |
| Chữ (ghost) | không nền, chữ `action` hoặc `ink` | Việc phụ, thanh công cụ, Huỷ |
| Phá huỷ | `danger` (đặc hoặc viền / chữ) | Xoá, huỷ đơn — luôn qua xác nhận theo hệ quả → 16 |
| Icon | như Phụ / Chữ, vuông | Việc lặp trong bảng, thanh công cụ (thẻ Icon button) |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Một nút chính mỗi vùng (trang, thẻ, modal, panel). **Chỉ 1 nút `primary` tô màu nhấn xanh (`action`) mỗi màn**; nút chuyển đoạn (segmented) / tab đang chọn phải dùng nền trung tính nâng nhẹ (`surface-1` + `elev-1` + `ink`), tuyệt đối không tô đặc `action` tranh với nút CTA chính | 1 `primary` | [chung] | Chuẩn | Atlassian, Fluent, Polaris · D · qđ 5; góp ý người dùng 18–19/12/2026 |
| Nút phá huỷ không là nút chính, trừ màn mà việc chính là huỷ / xoá | — | [chung] | Chuẩn | qđ 5 |
| Vị trí nút theo kiểu thanh: chân modal / panel / wizard và **thanh nút dính dưới chân** (form dài, chứng từ đang sửa — qđ 22a) căn phải, nút chính ngoài cùng bên phải. Form ngắn **không dính** trên trang: căn trái theo mép ô, nút chính bên trái. Gói được đảo (kiểu Fluent) nhưng nhất quán toàn sản phẩm | — | [chung] | Chuẩn | Carbon, Atlassian, M3 · D · qđ 6, 6a |
| Thang cỡ 24 / 32 / 40 / 48 (`control-xs` → `control-lg`); mặc định là quyết định gói trong {32, 36, 40} | 24·32·40·48 | [chung] | Chuẩn | Carbon, Atlassian, Fluent · D · qđ 7 |
| Không trộn cỡ trong một nhóm nút; bảng / thanh công cụ dày dùng bậc dưới mặc định một nấc | — | [app] | Chuẩn | Carbon · C · qđ 7 |
| Khe giữa nút trong nhóm `gap-control`; giữa hai nhóm `toolbar-group-gap` (mật độ chuẩn: 8 / 16) | 8 / 16 | [chung] | Chuẩn | Carbon · C · qđ 1 |
| Huỷ nhẹ hơn hẳn nút chính; form không có nút Reset / Xoá hết | 0 Reset | [chung] | Chuẩn | NN/g forms · B |
| Enter trong form không kích hoạt hành động phá huỷ | — | [chung] | Sàn | NN/g · B (mất dữ liệu) |
| Sau khi bấm gửi: trạng thái đang tải, chặn gửi trùng | — | [chung] | Sàn | Polaris, Carbon, Atlassian · D (trùng dữ liệu) |
| Nhãn nút = động từ + đối tượng, 1–3 chữ, không "OK" | 1–3 chữ | [chung] | Chuẩn | → 05 |
| Không dùng nút để đi trang; không dùng link để làm việc | — | [chung] | Sàn | USWDS, Polaris · C · A 4.1.2 |
| Nút full-width chỉ trong khung hẹp (< 600 hoặc thẻ / panel hẹp); trên trang rộng nút theo nhãn | — | [chung] | Hoàn thiện | Polaris · C |

## 3. Trạng thái control

Tám trạng thái mọi control tương tác phải vẽ khi áp dụng. Chỉ đọc (read-only) là chế độ riêng, không phải "không dùng được".

| Trạng thái | Tín hiệu (token) | Luật kiểm | Mức | Căn cứ |
|---|---|---|---|---|
| Mặc định | viền `line-strong` (≥ 3:1), chữ `ink` | Nhận ra là bấm / nhập được mà không cần hover | Sàn | WCAG 1.4.11 · A |
| Hover | nền / viền đậm một bậc (`action-hover`, `surface-2`) | Bọc trong `@media (hover: hover)`; không mang thông tin duy nhất; phần tử không tương tác thì không đổi khi hover | Chuẩn | D |
| Focus-visible & focus ô nhập | vòng `focus` 2px (hoặc viền trung tính mảnh trên khung ô nhập) | Nút/link dùng `:focus-visible`, không `outline: none` trơn. Ô nhập / ô tìm có khung bọc ngoài (`.search-field`) đặt `outline: 2px solid transparent` trên `<input>` và nhấn viền trung tính đơn (`border-color: var(--ink)`) trên khung ngoài `:focus-within` — tránh vòng xanh kép khi click chuột mà vẫn đạt WCAG và qua `kiem-token`. *(Sai: hai vòng xanh lồng nhau ở `.search-field`; Đúng: viền đơn trung tính ở khung ngoài)*. | Sàn / Chuẩn | WCAG 2.4.7, 2.4.11, 1.4.11 · A; góp ý người dùng 18/12/2026 |
| Active / nhấn | đậm hơn hover một bậc hoặc `scale(0.98)` | Hiện ≤ 100 ms sau thao tác (Chuẩn, → 07 §3); kích khi nhả, trượt ra ngoài = huỷ (Sàn) | Sàn / Chuẩn | WCAG 2.5.2 · A · NN/g 0,1 s · B |
| Đang chọn | nền `selected` + ≥ 1 tín hiệu nữa (đậm, icon, ✓; tab ngang: gạch chân) | Khác hover và khác focus; ≥ 2 tín hiệu thị giác; kèm `aria-selected` / `aria-pressed` / `aria-checked` / `aria-current` đúng loại | Sàn | WCAG 1.4.1, 4.1.2 · A · NN/g · B |
| Đang tải | spinner thay icon / đặt cạnh nhãn | **Khoá bề rộng** (không nhảy bố cục); **Loading ≠ Disabled**: giữ nguyên độ đậm màu của control (không mượn độ mờ `opacity` của trạng thái vô hiệu); `aria-busy="true"` + chữ sr "Đang lưu…"; chặn bấm lần hai; chỉ hiện sau ~400 ms (→ 08 §2) | Chuẩn | Polaris, Carbon · D · qđ 23; XIAS · C |
| Không dùng được | xem qđ 4 dưới bảng | Luôn có lý do đọc được; không chỉ bằng màu | Sàn | qđ 4 · WCAG 1.4.1 |
| Lỗi | viền `danger` + icon + chữ lỗi dưới ô | `aria-invalid="true"` + `aria-describedby` → chữ lỗi; không chỉ đổi màu viền | Sàn | WCAG 3.3.1, 1.4.1 · A |

**Không dùng được (qđ 4)**: không có quyền → **ẩn**. Chưa đủ điều kiện → hiện, dùng `aria-disabled="true"` (vẫn focus được, có tooltip / chữ lý do), chặn hành động bằng JS — không `disabled` + `pointer-events: none`. Form ≤ 5 trường được khoá nút gửi đến khi hợp lệ; form dài cho bấm rồi hiện tóm tắt lỗi. Control khoá được miễn tương phản (WCAG 1.4.3 ngoại lệ) nhưng vẫn phải nhận ra là đang khoá.
**Chỉ đọc**: giữ chữ ≥ 4.5:1, focus và chép được, bỏ viền / dấu hiệu nhập; `readonly` hoặc trình bày thành chữ thường.

**Thứ tự ưu tiên khi chồng**: `disabled` > `loading` > `active` > `focus` > `hover` > `default`. Lỗi và đang chọn là lớp nội dung, cộng thêm lên mọi trạng thái trên (ô lỗi vẫn hiện vòng focus; mục đang chọn vẫn có hover). Viết CSS theo đúng thứ tự này để trạng thái thấp không đè trạng thái cao.

## 4. Chọn bề mặt (qđ 20)

| Việc | Bề mặt | Không dùng |
|---|---|---|
| Sửa / xem tại chỗ một trường đơn giản | Sửa tại chỗ, disclosure | Modal |
| Xác nhận, nhập ≤ 5 trường, việc ngắn chặn luồng | Modal (thẻ Modal dialog) | Panel |
| Hỏi lại trước việc hệ quả vừa / cao | Alert dialog (→ 16 xác nhận theo hệ quả) | Toast, popover |
| > 5 trường, hoặc cần nhìn bảng / danh sách khi sửa | Side panel nonmodal | Modal |
| Nội dung tương tác ngắn gắn với một nút (bộ lọc một trường, chọn ngày, xem nhanh) | Popover | Modal, tooltip |
| Nhãn / giải thích ngắn không tương tác | Tooltip | Popover |
| Nhiều bước, phức tạp, cần URL riêng, cần quay lại sau | Trang riêng (wizard → thẻ Stepper) | Modal nhiều bước |
| Việc làm lặp thường xuyên | Ngay trên trang chính | Bất kỳ lớp phủ nào |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Không lồng modal; không mở hai drawer phủ cùng lúc | 1 lớp chặn | [chung] | Chuẩn | Atlassian, Fluent · D |
| Lớp phủ chặn: Esc + nút ✕ đóng, nhốt focus, trả focus về nút mở, nền `inert` | 4 điều | [chung] | Sàn | APG Dialog · A 2.1.2, 2.4.3 |
| Back trình duyệt khi lớp phủ đang mở = đóng lớp phủ, không rời trang | — | [chung] | Chuẩn | NN/g user control · B |
| Không mở modal theo hẹn giờ / khi vào trang; không modal cho bản tin, lỗi form, quảng cáo | 0 | [chung] | Chuẩn | NN/g modal · B |
| Tiêu đề lớp phủ là cụm động từ khớp nút chính ("Tạo khách hàng" → "Tạo") | — | [chung] | Chuẩn | Carbon, Atlassian, Fluent · D |
| Bề rộng modal S / M / L | ≈ 400 / 600 / 800 | [app] | Chuẩn | Atlassian [nhớ] · qđ 20 |
| Lớp phủ có dữ liệu đang nhập không đóng khi bấm nền; đóng bằng Esc / ✕ khi có thay đổi → hỏi (→ 16), cảnh báo tại chỗ **không** làm xô lệch vị trí nút dưới con trỏ | — | [chung] | Sàn | Carbon · C (mất dữ liệu); modern-web-guidance · C |
| **Thanh lọc nằm ngay trên dữ liệu nó lọc, một kiểu cho cả sản phẩm** (tách khỏi khung bảng hoặc gắn đầu khung đều được; theo màn đang chạy của dự án): gom một cụm, 1–4 lọc hay dùng hiện sẵn, phần còn lại vào `Bộ lọc (N)`; đang lọc → chip có `×` + "Xoá tất cả"; thiếu chỗ thì tìm + lọc xuống hàng cùng nhau. Danh sách ngắn (≤ 1 trang, 1 trạng thái) → chỉ ô tìm hoặc không có gì. *(Sai: màn này gắn trong khung, màn kia để ngoài; ô tìm đè lên tab. Đúng: mọi danh sách cùng một kiểu)* | 1 kiểu / sản phẩm | [app] | Chuẩn | thẻ 20 FilterChip · 16 §4; người dùng 23/12/2026: không lấy mẫu một dự án làm chuẩn chung · E |
| **SidePanel click-to-edit mượt + click ra ngoài để đóng**: mọi trường trong SidePanel mặc định hiển thị như chữ thường, hover nổi nhẹ để bấm sửa trực tiếp tại chỗ (lưu khi `blur`/`Enter`, `Esc` huỷ); bấm ra ngoài vùng panel (backdrop) đóng SidePanel ngay khi không có thay đổi dở dang | click-to-edit | [app] | Chuẩn | góp ý người dùng 18/12/2026 · E |

## 5. Thang lớp phủ (z)

Sáu bậc `z-dropdown` 1000 · `z-sticky` 1100 · `z-modal` 1200 · `z-popover` 1300 · `z-toast` 1400 · `z-tooltip` 1500 — lớp nào chứa gì, top layer, portal, lật hướng: → 06 §9.

## 6. Vùng bấm (qđ 1)

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Vùng bấm ≥ 24×24 CSS px, hoặc tâm cách mọi vùng bấm khác ≥ 24 | 24 | [chung] | Sàn | WCAG 2.5.8 · A |
| Vùng bấm 44×44 cho: nút chính, CTA [mkt], nút ✕ đóng lớp phủ, mọi control khi `@media (pointer: coarse)` | 44 | [chung] | Chuẩn | WCAG 2.5.5 · qđ 1 |
| Khe giữa hai control liền nhau ≥ 8 | 8 | [chung] | Chuẩn | Carbon, Atlassian · D |
| Mở rộng vùng bấm bằng `::before` / padding, không phóng to hình; nhãn của checkbox / radio / switch là một phần vùng bấm | — | [chung] | Chuẩn | E |
| Link trong câu văn được miễn 2.5.8; link đứng riêng (nav, breadcrumb, bảng) thì không | — | [chung] | Sàn | WCAG 2.5.8 ngoại lệ · A |
| Mọi thao tác kéo (sắp xếp, kanban, thanh trượt, chia khung) có lối một nhấp không kéo | — | [chung] | Sàn | WCAG 2.5.7 · A |

## 7. Biểu đồ

Luật chọn và vẽ biểu đồ (qđ 10). Khung, trạng thái, ARIA của một biểu đồ → thanh-phan §ChartCard; bảng thay thế → §ChartTable; ô số → §KpiCard; dashboard (một câu hỏi, khối lớn nhất mang câu trả lời) → 02.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chọn dạng theo câu hỏi: 1 giá trị → KpiCard; xu hướng theo thời gian → line; so sánh nhóm → bar; quan hệ → scatter; phần của tổng → bar xếp chồng 100% | — | [chung] | Chuẩn | NN/g dashboards · B |
| Line: dưới 4 điểm → KpiCard; ≤ 6 series (khuyên ≤ 4), quá thì tách biểu đồ nhỏ | < 4 · ≤ 6 | [chung] | Chuẩn | qđ 10 |
| Bar sắp giảm dần (trừ trục thời gian / thứ tự tự nhiên); ≤ 12 nhóm bar dọc, 13–50 bar ngang, > 50 → bảng. Trục ngày: lượng rời từng ngày (phiếu, đơn) → bar dọc, tới 31 cột | 12 · 50 | [chung] | Chuẩn | qđ 10 |
| Pie / donut ≤ 5 lát, các lát chênh ≥ 5%; tránh ở dashboard | ≤ 5 · 5% | [chung] | Chuẩn | NN/g · B · qđ 10 |
| Giá trị so với mục tiêu → bullet chart, không gauge tròn; không 3D | 0 gauge · 0 3D | [chung] | Chuẩn | NN/g · B |
| Độ lớn mã hoá bằng chiều dài / vị trí; màu không mã hoá độ lớn | — | [chung] | Chuẩn | NN/g · B |
| Trục cột / đếm bắt đầu từ 0; một trục y (hai đơn vị → hai biểu đồ); 4–7 vạch trục y bước tròn; 3–5 đường lưới ngang mảnh; nhãn trục x không xoay | 0 · 1 trục · 4–7 · 3–5 | [chung] | Chuẩn | ≥ 3 nguồn · D |
| Một dataset giữ một màu trên cả dashboard; series dùng `data-1`…`data-8` đúng thứ tự; phân biệt thêm bằng nét / ký hiệu / nhãn trực tiếp | — | [chung] | Chuẩn | Carbon dataviz · C |
| Không phân biệt series chỉ bằng màu; đường / cột ≥ 3:1 với nền và với nhau; chữ trên biểu đồ ≥ 4.5:1 | 3:1 · 4.5:1 | [chung] | Sàn | WCAG 1.4.1, 1.4.11, 1.4.3 · A |
| Mọi biểu đồ có bảng dữ liệu thay thế (ChartTable) + câu tóm kết luận cho trình đọc | — | [chung] | Sàn | WCAG 1.1.1 · A |
| Mọi biểu đồ có 3 trạng thái tải / trống / lỗi riêng (→ 08) | 3 | [chung] | Chuẩn | qđ 10 |
| Chú giải ≤ 5 mục, cạnh biểu đồ, cùng vị trí trên cả dashboard; một series thì không chú giải | ≤ 5 | [chung] | Chuẩn | Carbon · C |
| Trục, số, ngày định dạng theo locale; ghi đơn vị và độ chia thời gian | — | [chung] | Chuẩn | → 05 |
| Render: SVG < 1.000 điểm; Canvas từ 1.000; gộp theo khoảng từ 10.000 | 1k · 10k | [chung] | Chuẩn | qđ 10 |
| Dự báo vẽ nét đứt sau mốc hiện tại; đường tham chiếu đứt mảnh có nhãn | — | [app] | Hoàn thiện | E |

## 8. Bảng tóm thành phần

Tên đầu cột là tên thẻ trong `thanh-phan.md` (chương khác trỏ bằng `thanh-phan §<Tên>`).

| Thành phần | Khi dùng | Thay vì | Thẻ |
|---|---|---|---|
| Button | Làm một việc | Link, chữ có onclick | thanh-phan §Button |
| Icon button | Việc lặp quen thuộc, chỗ chật | Icon trơ không nhãn | §Icon button |
| Link | Đi tới URL / bản ghi | Nút điều hướng | §Link |
| Dropdown menu | Danh sách **hành động** trên đối tượng (⋯) | Hàng icon ≥ 3; `role="menu"` cho điều hướng | §Dropdown menu |
| FormField | Bọc mọi ô: nhãn, gợi ý, lỗi | Placeholder làm nhãn | §FormField |
| FieldGroup | Nhóm trường có tiêu đề trong form dài | Mỗi nhóm một thẻ có bóng | §FieldGroup |
| Text input | Chữ ngắn một dòng | Textarea cho dữ liệu ngắn | §Text input |
| Textarea | Chữ nhiều dòng | Input cho ghi chú dài | §Textarea |
| Select | Chọn 1 trong 4–15, không cần tìm | Radio khi ≤ 3; combobox khi nhiều | §Select |
| Combobox | Chọn trong danh sách dài / cần tìm / tạo mới | Select > 15 mục | §Combobox |
| Checkbox | Bật tắt có nút Lưu; chọn nhiều | Switch trong form có Lưu | §Checkbox |
| Radio | Chọn 1 trong ≤ 5–7, cần thấy hết | Select khi ≤ 3 | §Radio |
| Switch | Bật tắt có hiệu lực ngay | Checkbox + Lưu | §Switch |
| Date / date-range | Chọn ngày, khoảng báo cáo | 3 select ngày / tháng / năm | §Date picker |
| Number / tiền | Số có đơn vị, số tiền | `type="number"` cho tiền / mã | §Number |
| File upload | Đính kèm tệp | Vùng kéo thả không nút | §File upload |
| SearchField | Tìm trong trang / danh sách | Icon kính lúp trơ | §SearchField |
| ErrorSummary | Gửi form lỗi | Toast lỗi | §ErrorSummary |
| DataTable | So sánh nhiều bản ghi theo nhiều cột | Lưới thẻ cho dữ liệu so sánh | §DataTable |
| Toolbar | ≥ 3 control thao tác trên một vùng | Hàng icon rời không nhóm | §Toolbar |
| BulkActionBar | Có hàng đang chọn: "N đã chọn · hành động · Huỷ" | Hành động hàng loạt ẩn trong menu | §BulkActionBar |
| QueueList | Hàng đợi xử lý lần lượt (hộp thư, chờ duyệt) | Bảng cho việc đọc từng mục | §QueueList |
| Pagination | Bảng / danh sách dài cần mốc | Cuộn vô hạn cho dữ liệu làm việc | §Pagination |
| FilterChip | Thanh lọc + chip điều kiện đang áp | Lọc ẩn không chỉ báo | §FilterChip |
| ScopeBar | Phạm vi cả trang dashboard / báo cáo (kỳ, đơn vị, so sánh) | Mỗi khối một bộ chọn kỳ | §ScopeBar |
| Tabs | Các mặt của cùng một đối tượng (trong trang) | Tab làm bộ lọc / làm bước | §Tabs |
| LocalNav | Trang con của một khu vực (đổi URL) | `tablist` cho route | §LocalNav · → 01 |
| Accordion | Vài phần, người dùng chỉ cần một số | Tab khi cần đọc hết | §Accordion |
| Breadcrumb | Cây ≥ 3 tầng | Breadcrumb cho site phẳng | §Breadcrumb · → 01 |
| Sidebar item | Mục điều hướng chính [app] | Menu xổ ≥ 2 tầng | §Sidebar item · → 01 |
| Modal dialog | Việc ngắn chặn, ≤ 5 trường | Modal nhiều bước | §Modal dialog |
| Alert dialog | Hỏi lại việc hệ quả vừa / cao | Dialog thường "Bạn chắc chứ?" | §Alert dialog |
| SidePanel | Sửa > 5 trường, xem chi tiết cạnh danh sách | Modal che bảng | §SidePanel |
| Popover | Nội dung tương tác ngắn gắn nút | Tooltip có nút | §Popover |
| Tooltip | Nhãn icon, giải thích ngắn | Thông tin bắt buộc trong tooltip | §Tooltip |
| Toast | Kết quả thao tác, Hoàn tác | Lỗi form, tin quan trọng | §Toast |
| Inline alert / banner | Điều còn hiệu lực (khối / toàn trang) | Toast cho điều phải xử lý | §Inline alert |
| StatusBadge | Trạng thái, phân loại, đếm | Màu đơn độc, nút giả tag | §StatusBadge |
| Avatar | Đại diện người (tròn) / tổ chức, thương hiệu (vuông bo) | Icon người chung chung khi có tên; một hình cho cả người lẫn tổ chức | §Avatar |
| Card | Nhóm thông tin một đối tượng | Card lồng card; card bọc bảng | §Card |
| Empty state | Vùng không có gì để hiện | "Không có dữ liệu" trơn | §Empty state · → 08 |
| Skeleton | Tải vùng / trang 1–10 s | Spinner giữa nội dung | §Skeleton · → 08 |
| Progress / spinner | Thao tác đang chạy; tiến độ % | Chỉ báo tĩnh | §Progress |
| Stepper | Luồng nhiều bước có thứ tự | Tabs | §Stepper |
| ReviewSummary | Xem lại trước khi gửi tiền / ghi sổ / nộp | Hộp thoại "Bạn chắc chứ?" | §ReviewSummary |
| Command palette | Lối tắt Ctrl/⌘+K tới màn, bản ghi, lệnh | Lối duy nhất tới lệnh | §Command palette |
| ChartCard | Xu hướng, so sánh, cơ cấu | Bảng số khi cần thấy xu hướng | §ChartCard · §7 |
| ChartTable | Bảng thay thế của mọi biểu đồ | Biểu đồ không có số | §ChartTable |
| KpiCard | Một con số trả lời câu hỏi | Biểu đồ < 4 điểm | §KpiCard |
| Timeline | Nhật ký hoạt động, lịch sử bản ghi | Bảng cho sự kiện theo thời gian | §Timeline |
| PageHeader | Đầu trang danh sách / tổng quan: `h1` + hành động | Tiêu đề lặp sidebar | §PageHeader |
| RecordHeader | Đầu trang chi tiết: tên, mã, trạng thái, việc tiếp theo | Năm nút chính ngang hàng | §RecordHeader |
| DescriptionList | Thuộc tính một bản ghi (nhãn–giá trị) | Bảng 2 cột không ngữ nghĩa | §DescriptionList |
| CopyButton | Chép mã, link, khoá | Toast "Đã chép" | §CopyButton |
| SettingRow | Một tuỳ chọn trên trang cài đặt | Switch + nút Lưu | §SettingRow |
| DangerZone | Việc không đảo được trong cài đặt | Nút xoá cạnh nút Lưu | §DangerZone |
| StickyActionBar | Nút Lưu dính ở trang sửa / form dài | Nút lặp đầu và chân | §StickyActionBar |
| Kanban card | Việc chạy qua các trạng thái | Kéo thả không lối thay | §Kanban card |
| ValueHelpDialog | Chọn từ tập lớn cần nhiều cột / điều kiện để phân biệt | Combobox một cột tên cho mã trùng tên | §ValueHelpDialog |
| VariantSelect | Chế độ xem / bộ lọc lưu sẵn, một mỗi trang | Mỗi bảng một bộ lưu; view chung ai cũng ghi đè được | §VariantSelect |
| DragHandle + DropIndicator | Sắp lại / chuyển mục bằng kéo, kèm lối "Di chuyển…" | Cả mục là vùng kéo; kéo là lối duy nhất | §DragHandle + DropIndicator |
| MessageButton | Nhiều lỗi nghiệp vụ từ máy chủ trên form / chứng từ dài | Toast "Có 12 lỗi" | §MessageButton |
| NotificationDrawer | Trung tâm thông báo mở từ chuông | Việc khẩn chỉ nằm trong ngăn | §NotificationDrawer · → 16 §14 |
| TypeToConfirmDialog | Việc không đảo được, hệ quả cao (qđ 21a) | Alert dialog "OK" cho xoá vĩnh viễn | §TypeToConfirmDialog |
| StagePath | Giai đoạn nghiệp vụ của một bản ghi, đổi bất kỳ lúc nào, kết cục Thắng / Thua | Stepper (wizard có Tiếp / Quay lại); màu đơn độc cho giai đoạn | §StagePath |
| TaskList | Nhiều phần làm theo thứ tự tuỳ ý, không xong một lần (hồ sơ, thiết lập ban đầu) | Stepper khi không bắt buộc thứ tự; tô xanh "Xong" nổi nhất | §TaskList |

## Soát nhanh
- Màn có control nào vẽ tại chỗ, không từ thư viện?
- Mỗi vùng ≤ 1 nút chính; nút phá huỷ không là nút chính; vị trí nút đúng qđ 6?
- Đủ 8 trạng thái; focus-visible thấy được, không bị che; đang tải không nhảy bề rộng?
- Nút "không dùng được" có lý do; không có quyền thì ẩn?
- Bề mặt đúng bảng §4; không modal lồng modal; Back đóng lớp phủ?
- Biểu đồ đúng dạng (§7), có ChartTable, không phân biệt chỉ bằng màu?
- z-index chỉ 6 token; vùng bấm ≥ 24 (44 cho nút chính / ✕ / cảm ứng); khe ≥ 8?
- Mọi thao tác kéo có lối một nhấp?
