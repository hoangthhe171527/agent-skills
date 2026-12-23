# 03 — Bố cục: lưới, khoảng cách, responsive, mật độ

Mục đích: đặt mọi khối lên trang bằng một thang khoảng cách, một lưới và một bộ mốc responsive dùng chung.
Đọc khi: dựng khung trang mới, chia cột, chọn max-width, làm responsive, đổi mật độ, sửa lỗi "dính / lệch / tràn ngang / bị che trên điện thoại".

Khuôn trang cụ thể (danh sách, chi tiết, dashboard, hero…) → 02. Sidebar, header, rail → 01. Bảng dày → `thanh-phan.md` §DataTable. Giá trị token → `token.md`.

## 1. Thang khoảng cách

`space-0` `2` `4` `8` `12` `16` `20` `24` `32` `40` `48` `64` `80` `96` `128` (px, cố định ở mọi mật độ; viết bằng `rem` trong code). Không số nào ngoài thang.

| Vùng | Bậc | Dùng cho |
|---|---|---|
| Trong thành phần | `space-0`…`space-8` | icon ↔ chữ, đệm ô bảng, đệm trong ô nhập / nút / chip, khe giữa nút liền nhau |
| Thẻ / thành phần lớn | `space-12`…`space-24` | đệm thẻ, panel, modal; khe giữa ô trong modal; khe giữa thẻ trong lưới |
| Trang | `space-32`…`space-80` | giữa các khối lớn, lề vùng nội dung, khe trên–dưới tiêu đề trang |
| Section [mkt] | `space-64`…`space-128` | nhịp dọc giữa các section |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mọi margin / padding / gap lấy từ token `space-*`; không px lẻ, không `p-[13px]` | thang trên | [chung] | Chuẩn | Atlassian+Carbon+Refactoring UI · D; qđ 16 |
| `space-2` và `space-20` chỉ để tinh chỉnh (icon, viền, khe tên–dòng phụ), không dùng cho bố cục | — | [chung] | Hoàn thiện | Atlassian · C |
| Token không đổi giá trị theo khổ màn; đổi **bậc** dùng theo mốc (vd lề `space-32` ở ≥ 1200 → `space-16` ở < 600) | — | [chung] | Chuẩn | Carbon spacing · C |
| Khoảng gói sẵn trong thành phần (thẻ, modal, toolbar); màn không tự đặt đệm tay cho bên trong thành phần | — | [chung] | Chuẩn | qđ 16 |

## 2. Luật lân cận

Khoảng cách nói "cái này thuộc cái kia". Trong nhóm luôn chặt hơn giữa nhóm.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Khoảng trong nhóm < khoảng giữa nhóm; hai khoảng kề nhau chênh ít nhất một bậc thang | chênh ≥ 25% | [chung] | Chuẩn | NN/g visual hierarchy · C; qđ 16 |
| Nhóm bằng khoảng cách trước; chỉ thêm nền / viền khi khoảng cách không đủ tách | — | [chung] | Chuẩn | NN/g · C; qđ 16 |
| Tiêu đề gần nội dung của nó hơn khối phía trên: khe trên tiêu đề ≥ 2× khe dưới | ≥ 2× | [chung] | Chuẩn | NN/g · C |
| Khe giữa mục danh sách > khe giữa các dòng trong một mục | — | [chung] | Hoàn thiện | Refactoring UI · E |
| Một section chỉ một lớp đóng khung chính; không thẻ trong thẻ trong khung bo (→ 14) | ≤ 1 cấp viền | [chung] | Chuẩn | qđ 27 |

Bảng tham chiếu khoảng (mật độ chuẩn, [app]):

| Quan hệ | Khoảng |
|---|---|
| Icon ↔ chữ trong nút / mục menu | `space-8` |
| Nút ↔ nút liền nhau, control ↔ control trong toolbar | `gap-control` (8 ở mật độ chuẩn; sàn qđ 1) |
| Nhãn ↔ ô nhập | `space-4`…`space-8` |
| Ô ↔ ô: form trên trang / trong modal, panel; ô cuối ↔ nút gửi | `form-gap` / `form-gap-inset` / `space-48` → `thanh-phan.md` §FormField |
| Đệm thẻ, panel | `space-16`…`space-24` |
| Thẻ ↔ thẻ trong lưới | `space-16` hoặc `space-24` (một gutter cho cả hai chiều) |
| Tiêu đề trang ↔ khối đầu | `space-24`…`space-32` |
| Khối lớn ↔ khối lớn trong trang | `space-32`…`space-48` |

## 3. Lưới và cột

| Lớp cửa sổ | Rộng (CSS px) | Cột | Gutter | Lề cửa sổ | Pane |
|---|---|---|---|---|---|
| compact | < 600 | 4 | `space-16` | `space-16` | 1 |
| medium | 600–839 | 8 | `space-16`…`space-24` | `space-24` | 1 (danh sách / chi tiết chồng) |
| expanded | 840–1199 | 12 | `space-24` | `space-24` | 2, khe `space-24` |
| large | 1200–1599 | 12 | `space-24` | `space-24`…`space-32` | 2–3, khe `space-24` |
| XL | ≥ 1600 | 12 | `space-24` | `space-32` + max-width | 3, khe `space-24` |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Lưới cột cho bố cục trang; bên trong thành phần dùng flex / grid tự do | — | [chung] | Chuẩn | M3 codelab + Refactoring UI · C |
| Bố cục nhiều cột dùng CSS Grid, không tính % bằng flex | — | [chung] | Chuẩn | web.dev macro-layouts · C |
| Thứ tự HTML một cột phải hợp lý trước khi xếp cột (màn hẹp và trình đọc nhận đúng thứ tự nguồn) | — | [chung] | Sàn | WCAG 1.3.2 · A |
| Không đảo thứ tự thị giác bằng `order` / `row-reverse` khác thứ tự focus; `reading-flow` chỉ là tăng cường dần (Limited), không thay thứ tự DOM gốc | — | [chung] | Sàn (DOM) · Hoàn thiện (`reading-flow`) | WCAG 2.4.3 · A; CSS Display 4 · C |
| Lưới thẻ tự giãn không tràn khung hẹp: `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` | min ≈ 240–320 | [chung] | Chuẩn | web.dev · C |
| Căn giữa an toàn (`align-items: safe center`) và `min-inline-size: 0` trên con flex không phải control để mục dài không bị cắt mép | — | [chung] | Chuẩn | CSS Align / Flexbox · C |
| Kiến trúc CSS dùng `@layer` (và `:has()`, `@scope` khi hợp — chi tiết `phu-luc-nen-tang-web-hien-dai.md`), tránh reset `*` nặng | — | [chung] | Hoàn thiện | CSS Cascade 5 / Selectors 4 · C |
| Khe giữa hai pane cố định | 24 | [app] | Chuẩn | M3 PaneScaffold · C |
| Dùng thuộc tính logic (`margin-inline`, `padding-block`, `inline-size`, `inset-inline-start`) thay left / right | — | [chung] | Chuẩn | web.dev logical properties · C |

## 4. Khung trang [app]

Shell = sidebar trái (→ 01) + header mảnh + vùng nội dung cuộn độc lập. Shell và bảng tràn hết bề ngang; chỉ vùng đọc / form mới giới hạn bề rộng.

| Khuôn (→ 02) | Max-width vùng nội dung | Ghi chú |
|---|---|---|
| Danh sách / bảng / kanban / lịch | không giới hạn (tràn vùng) | bảng rộng cuộn ngang trong khung riêng, không cuộn cả trang |
| Dashboard | không giới hạn tới 1600; ≥ 1600 giới hạn ~1600 hoặc thêm cột | lưới khép §7 |
| Chi tiết bản ghi | 960–1200 (thân + cột phụ → 02 K2) | cột phụ xuống dưới ở < 1200 (02 K2) |
| Form trên trang, cài đặt | `form-max` 720 | bố cục form → `thanh-phan.md` §FormField |
| Trình xem bài [nd] trong app | cột đọc §6 | |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Vùng nội dung có `min-width: 0` để con flex / grid co được (bảng, chuỗi dài không đẩy tràn trang) | — | [app] | Sàn | CSS Grid / Flexbox spec · A (lỗi tràn ngang) |
| Chỉ một vùng cuộn dọc chính mỗi màn; header trang và thanh công cụ dính (`position: sticky`) trong vùng đó | — | [app] | Chuẩn | Carbon UI shell + Atlassian · D |
| Form, chi tiết, cài đặt không kéo dãn hết màn rộng | ≤ 720 (form) · ≤ 1200 (chi tiết) | [app] | Chuẩn | Refactoring UI + NN/g line length · E |
| Thanh công cụ thiếu chỗ thì ô tìm + bộ lọc xuống hàng **cùng nhau**: tìm mép trái, lọc / nút mép phải. Sai: ô tìm ở lại cạnh tab, bộ lọc rớt một mình; nút đứng giữa hàng. Đúng: gom tìm + lọc vào một cụm, cụm xuống dòng nguyên khối | — | [app] | Chuẩn | Viomni PR #375, 22/12/2026: người dùng chê nút đứng giữa; lặp ở 3 màn · E |
| Lề trái vùng nội dung = lề phải; tiêu đề trang, thanh công cụ, bảng chung một mép trái | — | [app] | Chuẩn | Carbon 2x grid · C |
| Panel cạnh danh sách (master–detail) ở ≥ 840; < 840 panel thành trang / lớp phủ toàn màn | 840 | [app] | Chuẩn | M3 window class · C |
| Phần tử dính (header, thanh chọn nhiều, chân form) không che trọn phần tử đang focus → 09 §6 | — | [chung] | Sàn | WCAG 2.4.11 · A |
| **Ngân sách khung dính (chống nhiễu)**: thanh fixed / sticky một hàng, tổng cao < 12% viewport, không chồng nhiều thanh dính; banner pháp lý (cookie) không chặn luồng và < 15% viewport | < 12% · < 15% | [chung] | Chuẩn | modern-web-guidance · C |

## 5. Container và nhịp section [mkt]

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Container nội dung có max-width + lề hai bên; nền section được tràn mép, chữ thì không | 1200–1440 + lề `space-16`…`space-32` | [mkt] | Chuẩn | quy ước Carbon 1584 / Tailwind `max-w-7xl` · E |
| Một container cho cả trang (cùng mép trái mọi section) | — | [mkt] | Chuẩn | Carbon 2x grid · C |
| Nhịp dọc section đều nhau, chọn một bậc cho cả trang | desktop `space-80`…`space-128` · < 600: `space-48`…`space-64` | [mkt] | Chuẩn | Carbon 96/160 suy ra · E |
| Đoạn chữ trong section [mkt] vẫn giới hạn dòng §6; tiêu đề ngắn `max-inline-size` ~20ch | ~20ch | [mkt] | Hoàn thiện | E |
| Không quá 2 section liền nhau cùng bố cục (→ 14) | — | [mkt] | Chuẩn | qđ 27 |

## 6. Cột đọc [nd]

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Đoạn văn giới hạn bằng `ch` / `em`, không px | `max-inline-size: 66ch` | [nd] | Chuẩn | web.dev typography + Rutter · C |
| Trần độ dài dòng | 80ch | [nd] | Chuẩn | WCAG 1.4.8 (AAA) · A |
| Bảng, ảnh, khối mã được rộng hơn cột đọc (tối đa ~1.5× cột) nhưng cùng tâm / cùng mép trái | — | [nd] | Hoàn thiện | E |
| Mục lục phụ (trên trang này) chỉ hiện ở ≥ 1200, cạnh phải, dính; < 1200 thành khối gập đầu bài | 1200 | [nd] | Chuẩn | quy ước MDN / Docs · D |

Cỡ chữ, line-height đọc dài → 05 §1–3.

## 7. Lưới khép

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Số cột theo số mục: 4 mục → 4 hoặc 2×2, không 3 + 1 mồ côi | 0 ô mồ côi | [chung] | Chuẩn | qđ 16 · D |
| Thẻ cùng hàng chung mép đáy (`align-items: stretch`); CTA của thẻ ghim đáy, cùng một hàng | — | [chung] | Chuẩn | qđ 16 |
| Tiêu đề, giá, danh sách trong các thẻ cạnh nhau bắt đầu cùng toạ độ Y — dùng `grid-template-rows: subgrid` (Baseline Widely Available) thay vì đặt chiều cao cứng | — | [chung] | Hoàn thiện | CSS Grid 2 · C |
| Một gutter cho cả hai chiều (`gap` một giá trị) | — | [chung] | Chuẩn | qđ 16 |
| Khối dashboard ghép thành hình chữ nhật kín: không lỗ trống cuối hàng, không khối cao lệch nhau trong một hàng | — | [app] | Chuẩn | qđ 16 · số đo 23 màn |

## 8. Responsive

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Đặt điểm gãy nơi nội dung vỡ (dòng > 75ch, cột quá hẹp), không theo tên thiết bị | — | [chung] | Chuẩn | web.dev media queries · C |
| Mốc tham chiếu dùng chung | 600 · 840 · 1200 · 1600 | [chung] | Chuẩn | M3 window class · C; qđ 17 |
| Media query viết bằng `em` để theo cỡ chữ người dùng | 37.5 · 52.5 · 75 · 100em | [chung] | Hoàn thiện | web.dev · C |
| Bố cục trang dùng media query; thành phần (thẻ, bộ lọc, khối KPI, media object) dùng container query `container-type: inline-size` (tăng cường dần bằng `style()` / `scroll-state()` khi hỗ trợ) | — | [chung] | Chuẩn | web.dev micro-layouts · C; qđ 17 |
| Mỗi phần tử đổi bố cục ở ≤ 3 mốc | ≤ 3 | [chung] | Hoàn thiện | E |
| Viết mobile-first: style gốc cho khổ hẹp, thêm `min-width` | — | [chung] | Chuẩn | Tailwind + web.dev · D |
| Reflow: rộng 320 CSS px chỉ cuộn một chiều, không mất nội dung / chức năng. Miễn: bảng dữ liệu, bản đồ, biểu đồ, thanh công cụ cố định — khung quanh (tiêu đề, tìm, lọc, phân trang) vẫn reflow | 320 | [chung] | Sàn | WCAG 1.4.10 · A; qđ 9 |
| Phóng 200% (1280 → 640) không mất nội dung, không cuộn ngang trang | 200% | [chung] | Sàn | WCAG 1.4.4 · A |
| Logic theo bề rộng cửa sổ / container, không `isTablet`, không đọc user-agent | — | [chung] | Chuẩn | M3 window class · C |
| Sidebar thành drawer dưới 840; từ 840 không giấu điều hướng chính sau ☰ (→ 01) | < 840 | [app] | Chuẩn | M3 window class · C; qđ 18 |

**Khổ kiểm bắt buộc** (artifact và nghiệm thu): **1440 · 1280 · 768 · 390** (qđ 17), cộng **320** cho reflow và phóng 200%. Bảng rộng: kiểm thêm 1024. Mỗi khổ chụp Sáng + Tối.

| Mốc | [app] hay đổi gì |
|---|---|
| < 600 | như 600–839, thêm: bảng → cuộn ngang trong khung hoặc danh sách thẻ; panel → trang; thanh nút đáy dính |
| 600–839 | **sidebar → drawer** (mở bằng ☰, phần ẩn `inert`); 1 pane; hộp thư 3 khung → 1 khung (→ 01, 02) |
| 840–1199 | sidebar mở hoặc rail; master–detail 2 pane |
| ≥ 1200 | sidebar mở có nhãn; 2–3 pane; cột phụ phải |

**Bốn bẫy tràn màn hẹp (280–320px) & bẫy ẩn `.sr-only`:**
1. `<input>` giữ bề rộng nội tại ~20 ký tự trong grid → đặt `inline-size: 100%; min-inline-size: 0`.
2. Con flex/grid giữ `min-width: auto` → đặt `min-inline-size: 0` hoặc `grid-template-columns: minmax(0, 1fr)`.
3. Chuỗi không dấu cách (email, URL, khoá API) → `overflow-wrap: anywhere` (co cả `min-content`; `break-word` đơn thuần không đủ).
4. Pill / tooltip `white-space: nowrap` không giới hạn → `max-inline-size: min(<n>rem, calc(100vw - <gutter>))`.
5. **Bẫy `.sr-only`**: phần tử `.sr-only` dùng `position: absolute` không có cha `position: relative` bên trong vùng cuộn ngang sẽ làm phình `documentElement.scrollWidth` dù mắt nhìn không thấy tràn → luôn bọc cha có `position: relative`.

## 9. Mật độ là theme

Mật độ chỉ đổi **bên trong thành phần và vùng dữ liệu**: cỡ control mặc định, cao hàng bảng, đệm ô, khe thanh công cụ / nhóm control, khoảng giữa ô form. **Không** đổi cỡ chữ, **không** đổi khoảng bố cục trang (lề trang, khoảng giữa section / khối lớn, đệm thẻ ≥ 16 — vẫn lấy từ `space-*` cố định) (qđ 8). Gói chọn mật độ mặc định; người dùng được chọn lại (lưu theo người).

| Token mật độ | Thoáng | Chuẩn | Dày |
|---|---|---|---|
| `control-default` | 40 (gói: 48) | `control-md` (gói: 36 / 40) | `control-sm` 32 |
| `row-h` | 48 | 40 | 32 |
| `cell-px` (đệm ngang ô bảng) | 16 | 16 | 8 |
| `gap-control` (khe giữa control liền nhau) | 12 | 8 | 8 (sàn qđ 1) |
| `toolbar-group-gap` (khe giữa nhóm control) | 24 | 16 | 12 |
| `form-gap` (giữa ô form trên trang) | 40 | 32 | 24 |
| `form-gap-inset` (giữa ô form trong modal / panel) | 24 | 16 | 12 |
| Hợp với | trang hướng khách, cài đặt | mặc định CRM / ERP | sổ cái, tồn kho, log, bảng nhiều cột cho người thạo |

Giá trị + CSS: `token.md` §Mật độ.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mật độ khai báo một chỗ (`[data-density]` trên `<html>` hoặc vùng), không sửa tay từng thành phần | 3 mức | [app] | Chuẩn | Atlassian density · C; qđ 8 |
| Đổi mật độ không đổi cỡ chữ thân | — | [app] | Chuẩn | Carbon + Atlassian · D |
| Đổi mật độ không đổi `space-*`, lề trang, khoảng section, đệm thẻ; thành phần dùng token mật độ (`control-default`, `row-h`…), không gọi thẳng `control-md` | — | [app] | Chuẩn | qđ 8 |
| Hàng tiêu đề cột, thanh công cụ, thanh chọn nhiều, phân trang cao bằng hàng của mật độ đang dùng | — | [app] | Chuẩn | Carbon data table · C; qđ 9 |
| Popup chọn ngày, hộp thoại xác nhận không áp mật độ dày | — | [app] | Chuẩn | Angular Material density · C |
| Mật độ dày chỉ thu đệm, không thu vùng bấm / khe dưới mức của 04 §6 (24 · 8; `pointer: coarse` → `target-touch`) | 24 · 8 | [chung] | Sàn | WCAG 2.5.8 · A; qđ 1 |
| Không trộn hai mật độ trong một bảng / một nhóm control | — | [app] | Chuẩn | qđ 7 |
| Mật độ mặc định chọn theo **thiết bị nhập**, không theo ngành: cảm ứng / máy quét cầm tay → vùng chạm 44; chuột + phím → được Dày (hàng 32); không trộn hai mật độ trong một trang | 44 / 32 | [app] | Chuẩn | Fiori cozy-compact (SAPUI5 Content Densities + theming 2.75rem / 2rem) + Cloudscape density · C; qđ 8b |

## 10. Web trên điện thoại

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chiều cao màn dùng `dvh` / `svh` (`min-height: 100dvh`), không `100vh`; chiều ngang dùng `100%` / `100dvw`, không `100vw` (tránh tràn vì thanh cuộn) | — | [chung] | Chuẩn | web.dev viewport units · C; qđ 17 |
| `html, body { overflow-x: clip }` chặn tràn ngang mà không phá `position: sticky` (không dùng `overflow-x: hidden`) | — | [chung] | Chuẩn | qđ 17 · CSS Overflow 3 |
| Chẩn đoán tràn ngang tận gốc (phần tử rộng > viewport) — `clip` chỉ là lưới an toàn, không che lỗi | — | [chung] | Chuẩn | WCAG 1.4.10 · A |
| `<meta name="viewport" content="width=device-width, initial-scale=1">`; không `maximum-scale=1`, không `user-scalable=no`. Tôn trọng cỡ chữ hệ điều hành: thêm `<meta name="text-scale" content="scale">` và **không** gán cứng `font-size` lên `html` / `:root` | — | [chung] | Sàn (zoom) · Chuẩn (text-scale) | WCAG 1.4.4 · A; modern-web-guidance · C |
| Ngăn rò cuộn (`overscroll-behavior: contain`) trên vùng cuộn lồng nhau (sidebar, danh sách, modal, drawer); vùng kéo ngang trên mặt cuộn dùng `overscroll-behavior: chain` | — | [chung] | Chuẩn | CSS Overscroll · C |
| Bản đồ, canvas, ảnh phóng, bảng 2D rộng: hỗ trợ kéo tự do 2 chiều (`scroll-axis-lock: none` + `overscroll-behavior: none`), **không** đặt `touch-action: none` vô điều kiện (phải giữ `pinch-zoom` cho WCAG 1.4.4) | — | [chung] | Chuẩn | WCAG 1.4.4 · A; modern-web-guidance · C |
| Thanh dính đáy / nút nổi cộng vùng an toàn: `padding-bottom: calc(<đệm> + env(safe-area-inset-bottom, 0px))` và `scroll-padding-bottom` tương ứng; dùng `viewport-fit=cover` khi vẽ tràn mép | — | [chung] | Chuẩn | WebKit safe-area · C |
| Nội dung cuối trang không bị thanh dính đáy che: đệm đáy vùng cuộn = cao thanh + vùng an toàn + `space-16` | — | [chung] | Sàn | WCAG 2.4.11 · A |
| Lề cửa sổ < 600 | `space-16` | [chung] | Chuẩn | M3 · C |
| **Tiết kiệm màn hình & pin OLED (Screen Economy)**: màn đầu điện thoại phải hiển thị ngay nội dung thật và lối hành động mà không bị ảnh/hero nuốt trọn; ở nền tối OLED tránh mảng trắng/sáng lớn kéo dài và animation vô hạn không lý do | — | [chung] | Hoàn thiện | XIAS `verify_screen_economy` · C |
| **Màn gập iPhone Duo (Viewport Segments CSS)**: 5 mốc bề rộng Safari 27.1 (`382` ngoài dọc · `385` Split View trong · `594` ngoài ngang · `669` trong dọc · `951` trong ngang, bản lề ~40px ở `455–495px`); mặc định 1 layout xuyên bản lề là hợp lệ; khi chủ động thích ứng gập dùng `@media (horizontal-viewport-segments: 2)` + `env(viewport-segment-width/left/right)` kèm fallback 1 cột, chia 2 pane (danh sách–chi tiết, không đặt chữ/nút hay cột giữa 3 cột đè bản lề), dò tính năng (`window.viewport.segments`) không dò user-agent | — | [chung] | Hoàn thiện | WebKit Safari 27.1 / XIAS · C |

Z-index và lớp chồng → 06 §9. Ô nhập ≥ 16px trên khổ < 600 → 05 §1.

## Soát nhanh

- Mọi khoảng là token `space-*`; trong nhóm < giữa nhóm.
- Thứ tự HTML đúng khi một cột; không `order` đảo focus.
- Bảng / shell tràn; form ≤ 720, chi tiết ≤ 1200, đoạn đọc 66ch.
- Lưới khép: không ô mồ côi, thẻ chung mép đáy, một gutter.
- Mốc 600 / 840 / 1200 / 1600; thành phần dùng container query.
- Chụp 1440 · 1280 · 768 · 390 + reflow 320 + phóng 200%, Sáng / Tối.
- `min-width: 0` ở vùng nội dung; `overflow-x: clip`; `100dvh`.
- Mật độ đổi qua `[data-density]`, chỉ trong thành phần / vùng dữ liệu; không đổi chữ, không đổi khoảng trang; `pointer: coarse` giữ 44.
- Thanh dính đáy cộng `env(safe-area-inset-bottom)`; không che dòng cuối / phần tử focus.
