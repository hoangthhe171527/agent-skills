# Nguồn: nhóm sửa / rà soát / hệ thống / công cụ

Phạm vi: 16 skill trong `C:\Users\My laptop\.claude\skills\`. Đã đọc hết SKILL.md và mọi file kèm (references, scripts, templates, data). Riêng `ui-styling/canvas-fonts/` (81 file font OFL) và `design-system/scripts/*slide*` chỉ đọc lướt, vì thuộc phần poster và slide.

Nguyên tắc ghi: uiux-web là **chuẩn web chung cho mọi ngành** (LMS, ERP, CRM, ecom, fintech, đặt chỗ, y tế, SaaS, landing…). Luật nào chỉ đúng cho một ngành thì gắn nhãn `[landing]`, `[erp]`… Riêng shadcn/Tailwind chỉ là **phụ lục nền tảng**. Không nguồn nào trong nhóm này nói về Vue, MUI hay Ant, nên không có ánh xạ cho các nền đó.

Ký hiệu độ mạnh: **cứng** = vi phạm là lỗi, máy hoặc mắt kiểm được · **khuyên** = mặc định, được lệch khi có lý do · **gu** = thẩm mỹ, tuỳ thương hiệu.
Dấu ⊕ = tôi bổ sung từ hiểu biết chung để có số đo; nguồn không ghi. Người tổng hợp nên kiểm lại các dòng này.

---

## Tóm tắt từng nguồn

| Nguồn | Tóm tắt | Giá trị cho uiux-web |
|---|---|---|
| redesign-existing-projects | Quy trình Scan → Diagnose → Fix cho dự án có sẵn. Có checklist rà soát dài (typography, màu, layout, state, nội dung, component, icon, code, "AI hay quên") và thứ tự sửa 7 bước. Thiên về marketing/premium, nhiều luật gu. | Cao: chương 14, 12, 01 (rail sidebar rất cụ thể) |
| baseline-ui | Bộ luật MUST/NEVER ngắn để "deslop" UI React + Tailwind. Quy về stack, primitive, tương tác, animation, typography, layout, hiệu năng, design. Cách review: trích dòng → lý do → sửa. | Rất cao: phần lớn kiểm được bằng máy |
| improve-ui | Rà soát chỉ đọc, chứng minh từng phát hiện bằng 3 bằng chứng (contract, runtime, correction). Có vòng tự phản biện, tối đa 3 phát hiện, xuất bảng, rồi viết plan theo template cho agent khác làm. | Cao: chương 11 (cổng bằng chứng), phụ lục template plan |
| fixing-accessibility | 9 nhóm luật a11y xếp ưu tiên: tên truy cập, bàn phím, focus/dialog, ngữ nghĩa, form, thông báo, tương phản, media, ranh giới công cụ. Có mẫu sửa trước/sau. | Rất cao: chương 09 gần như chép nguyên |
| fixing-motion-performance | 9 nhóm luật hiệu năng animation: mẫu cấm, chọn cơ chế, đo đạc, cuộn, paint, layer, blur, view transitions. Có bảng thuật ngữ composite/paint/layout và mẫu FLIP. | Rất cao: chương 07 + 10 |
| fixing-metadata | 8 nhóm luật metadata/SEO: trùng lặp, title/description, canonical/robots, OG/Twitter, icon/manifest, JSON-LD, locale. Có quy trình 5 bước. | Cao: chương 10 (luật có, nhưng **không có số**) |
| design-system | Token 3 lớp (primitive → semantic → component), spec component (kích thước, state), state & variant, Tailwind integration (HSL, thời v3). Có script sinh và kiểm token. Phần slide (CSV, generate-slide.py) không liên quan web. | Rất cao: chương 06, 04, 08; script validate/generate |
| ui-styling | shadcn/ui + Tailwind: theming (CSS vars HSL, next-themes), component catalog, a11y theo Radix, utilities, responsive (breakpoints, container queries), @theme v4. Có phần "canvas design" cho poster. | Cao cho phụ lục nền tảng; nhiều chỗ **lỗi thời** (xem Mâu thuẫn) |
| create-design-md | Dựng DESIGN.md từ repo hoặc URL theo pipeline bằng chứng `role → value → source → scope → recurrence → confidence`. Frontmatter YAML theo schema `@google/design.md`, cổng lint + export. | Cao: chương 13 + phụ lục quy trình |
| component-canvas | Dựng canvas pan/zoom để soi component thật cùng các biến thể. Luật so sánh "đổi một prop, giữ mọi thứ khác", preview an toàn, không sửa component. | Trung bình: rút luật so sánh biến thể vào 12 |
| create-canvas | Canvas tự do để thử phương án: registry trong source, tên đọc được, copy tên, gesture tách khỏi input preview, lưu layout. | Thấp: chỉ giữ ý "preview an toàn" |
| imagegen-frontend-web | Chỉ đạo sinh ảnh mẫu landing: **một ảnh ngang cho mỗi section**, đa dạng composition, hero giant/mid/mini, khung "concept spine", "second-read moment", palette khoá, chống slop, checklist 21 câu. | Trung bình–cao cho `nganh/landing` + 14 + 15 |
| imagegen-frontend-mobile | Bản mobile của skill trên. Phần dùng được cho web: khoá "design bible", ảnh sau chữ có scrim, luật "chữ nhỏ = chưa xong", icon không mặc định, palette sạch. | Thấp–trung bình |
| image-to-code | Ảnh mẫu trước, phân tích sâu, rồi code bám ảnh. Các luật chống hộp lồng hộp, giảm micro-UI, khung media cố định tỉ lệ, chống trôi thiết kế, thứ tự xử lý chi tiết thiếu. | Trung bình: checklist trích xuất + chống trôi vào 12 |
| ui-skills-root | Router cho CLI `npx ui-skills`: chọn 1–3 skill nhỏ nhất. | Bỏ (chỉ giữ ý "nạp ít chương nhất") |
| full-output-enforcement | Cấm placeholder (`// ...`, "phần còn lại tương tự") và có cách ngắt khi gần hết token. Không có luật UI. | Một dòng ở chương 12 |

---

## Luật kiểm được theo chương

### 01 · khung điều hướng

| Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|
| Sidebar desktop mặc định mở kèm nhãn. Rail icon chỉ là tuỳ chọn người dùng bật, mỗi đích một icon | rail 56–72px | redesign | khuyên |
| Dưới breakpoint tablet, sidebar thành drawer off-canvas, không thành rail | `< md/lg` | redesign | khuyên |
| Mỗi mục rail và nút thu/mở có vùng chạm đủ lớn | ≥ 44×44px | redesign | cứng |
| Nhãn của mục rail vẫn nằm trong DOM (visually hidden), tooltip hiện cả khi hover lẫn khi focus bàn phím | — | redesign | cứng |
| Nút thu/mở là `<button>` có accessible name và `aria-expanded` | — | redesign | cứng |
| Rail và nút thu/mở không nằm trong cha `hidden`/`inert`. Phần sidebar mở rộng đang ẩn phải là `inert`/`hidden`/`display:none`, vì `aria-hidden="true"` không gỡ phần tử khỏi tab order | — | redesign | cứng |
| Mục đang active có highlight. Khi thu gọn, tiêu đề nhóm thay bằng divider mảnh | — | redesign | cứng / khuyên |
| Nav luôn chỉ ra trang hiện tại (⊕ `aria-current="page"`) | — | redesign | cứng |
| Không có ngõ cụt: mọi trang trong luồng có đường quay lại | — | redesign | cứng |
| Có skip link "Bỏ qua tới nội dung", ẩn tới khi focus | `sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50` | redesign, ui-styling | cứng |
| Command palette: gõ để lọc, ↑↓ di chuyển, Enter chọn, Esc đóng, có trạng thái "Không có kết quả" | — | ui-styling (shadcn-a11y, Command) | cứng |
| Dropdown menu: Space/Enter mở, ↑↓ di chuyển, Esc đóng, Tab đóng và chuyển focus | — | ui-styling | cứng |
| Tabs: phím mũi tên di chuyển, Space/Enter kích hoạt, panel `aria-labelledby` trỏ về trigger | — | ui-styling | cứng |
| Phím tắt của khung (Space, mũi tên, Esc, undo) không được cướp phím của control bên trong | — | component-canvas, create-canvas | cứng |
| "Dashboard nào cũng có sidebar trái" là gợi ý xem xét top nav hoặc command menu nổi, không phải luật | — | redesign | gu (mâu thuẫn với erp) |

### 02 · khuôn trang

| Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|
| Cấm `h-screen`/`height:100vh` cho khối toàn màn | dùng `h-dvh` / `min-h-dvh` | baseline, redesign | cứng |
| Nội dung có container giới hạn, căn giữa | max-width 1200–1440px; Tailwind `max-w-7xl` (1280) + `px-4 sm:px-6 lg:px-8` | redesign, ui-styling | khuyên |
| Phần tử `fixed` tôn trọng `env(safe-area-inset-*)` | — | baseline | cứng |
| Dùng landmark ngữ nghĩa `<nav> <main> <aside> <section> <article>`, không "div soup" | — | redesign, ui-styling | cứng |
| Có trang 404 riêng, hữu ích, đúng thương hiệu | — | redesign | khuyên |
| `[landing]` Footer có link Chính sách bảo mật + Điều khoản; có banner cookie nếu luật sở tại đòi | — | redesign | cứng (landing) |
| `[landing]` Màn đầu trên laptop nhỏ vẫn thấy rõ headline, sub, CTA chính và một tiêu điểm hình | ⊕ khung kiểm 1280×720 / 1366×768 | image-to-code | cứng (landing) |
| `[landing]` Footer không thành "trại link" 4 cột; chỉ giữ đường chính + link pháp lý | — | redesign | gu |

### 03 · bố cục

| Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|
| Spacing theo thang gốc 4px, không giá trị lẻ ngoài thang | 0, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 36, 40, 48, 56, 64, 80, 96px | design-system (primitive) | cứng |
| Spacing semantic: trong component 4/8/12/16; giữa section 32/48/64; lề trang 16 (x), 24 (y) | `--spacing-section: 48px` | design-system (semantic) | khuyên |
| Breakpoint chuẩn | sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536 | ui-styling | cứng (thống nhất một bộ) |
| Mobile-first: style gốc cho màn nhỏ, rồi thêm `md:`/`lg:`. Không viết desktop-first | — | ui-styling | khuyên |
| Mỗi phần tử dùng tối đa 2–3 breakpoint | ≤ 3 | ui-styling | khuyên |
| Component đáp ứng theo cha thì dùng container query (`@container`, `@md:`), không dùng viewport | — | ui-styling | khuyên |
| Kiểm ở các mốc 320, 640, 768, 1024, 1280px, xoay ngang, zoom trình duyệt 200% | 6 mốc | ui-styling (responsive + a11y) | cứng (khi rà soát) |
| Bố cục nhiều cột dùng CSS Grid, không tính % bằng flex | — | redesign | khuyên |
| Thang z-index cố định, cấm giá trị tuỳ tiện kiểu `9999` hoặc `z-[…]` | dropdown 1000 · sticky 1100 · modal 1200 · popover 1300 · tooltip 1400 | design-system, baseline, redesign | cứng |
| Phần tử vuông dùng `size-*`, không ghép `w-*` + `h-*` | — | baseline | khuyên |
| Trong nhóm card cạnh nhau: CTA ghim đáy thành một hàng; tiêu đề, giá, list bắt đầu cùng toạ độ Y | — | redesign | cứng (mắt kiểm) |
| Bo góc: phần tử trong bo nhỏ hơn container ngoài, không bo đều một giá trị cho mọi thứ | ⊕ r_trong = r_ngoài − padding | redesign | khuyên |
| Căn quang học: icon cạnh chữ, nút play trong tròn lệch 1–2px khi cần | 1–2px | redesign | gu |
| Padding dọc của section: đáy thường cần lớn hơn đỉnh một chút | — | redesign | gu |
| Không lồng hộp: card trong card trong khung bo; một section chỉ một "nước đóng khung" chính | ≤ 1 cấp viền trong section ⊕ | image-to-code | khuyên |
| Mật độ theo ngữ cảnh: `[erp]` dày được; `[landing]` thoáng, khoảng giữa các section đều nhau | — | redesign, imagegen-web | khuyên |
| Đơn vị tương đối (`rem`, `%`, `max-width`), không cố định chiều rộng bằng px | — | redesign | khuyên |

### 04 · thành phần

| Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|
| Kích thước button | sm 32px (px 12, chữ 14, icon 16) · default 40px (px 16, chữ 14, icon 18) · lg 48px (px 24, chữ 16, icon 20) · icon 40×40 | design-system (component-specs) | khuyên (shadcn hiện dùng h-8/9/10, xem Mâu thuẫn) |
| Kích thước input | sm 32 · default 40 (pad 8×12, chữ 14) · lg 48 (pad 12×16, chữ 16) | design-system | khuyên |
| Variant button: default, secondary, outline, ghost, link, destructive. Không thêm variant "gradient" | 6 variant | design-system, ui-styling | khuyên |
| Hành động phá huỷ hoặc không hoàn tác được dùng `AlertDialog` có Huỷ và Xác nhận | — | baseline, ui-styling | cứng |
| Button chỉ có icon phải có `aria-label`; svg bên trong `aria-hidden` | — | baseline, a11y, ui-styling | cứng |
| Mọi thứ có hành vi bàn phím/focus dùng primitive có sẵn (Radix / Base UI / React Aria). Không tự dựng lại keyboard/focus | — | baseline, a11y | cứng |
| Không trộn hai hệ primitive trong cùng một bề mặt tương tác | — | baseline | cứng |
| Không chặn dán (paste) trong `input`/`textarea` | — | baseline | cứng |
| Cấm `window.alert()` để báo lỗi | — | redesign | cứng |
| Không lạm dụng modal: việc đơn giản thì sửa tại chỗ, slide-over hoặc mở rộng tại chỗ | — | redesign | khuyên |
| Độ rộng dialog | sm 384 · default 512 · lg 640 · xl 768 · full = 100% − 32px (mobile) | design-system | khuyên |
| Lớp phủ dialog | `rgb(0 0 0 / .5)` | design-system | khuyên |
| Bảng: chữ căn trái, **số căn phải**, status/badge căn giữa, cột hành động căn phải | — | design-system | cứng |
| Chiều cao hàng bảng | compact 40 · default 48 · comfortable 56; padding ô 12×16 | design-system | khuyên |
| Hàng đang chọn: nền primary/10%; hover: nền muted | 10% | design-system | khuyên |
| Card: padding 24, gap 16; header `24 24 0`, footer `0 24 24` | — | design-system | khuyên |
| Card chỉ dùng khi độ nổi diễn tả thứ bậc. Không mặc định "viền + bóng + nền trắng" | — | redesign | gu |
| Badge | sm h20 chữ 11 · default h24 chữ 12 · lg h28 chữ 14 | design-system | khuyên |
| Spinner: trong button thay icon; trong input ở cuối; card thì overlay giữa; trang thì giữa viewport | — | design-system (states) | khuyên |
| Dead link `href="#"`: hoặc nối link thật, hoặc disabled rõ ràng | — | redesign | cứng |
| Một primary rõ cho mỗi tầng viewport. Secondary phải trông thứ cấp (outline/ghost/link), không nhân bản primary | 1 primary / vùng | imagegen-web, redesign | cứng |
| Toast không được là kênh duy nhất cho thông tin quan trọng | — | a11y | cứng |
| Form: mọi input có `<Label htmlFor>`; trường bắt buộc có `*` kèm `sr-only "(bắt buộc)"`; nhóm trường dùng `fieldset` + `legend` | — | ui-styling, a11y | cứng |
| Biểu đồ chọn theo dữ liệu: bar dọc 3–12 nhóm; bar ngang ≤ 15 hoặc khi nhãn dài; line khi chuỗi thời gian ≥ 10 điểm; pie/donut ≤ 6 lát (tốt nhất 2–5), luôn ghi %, cấm 3D; stacked ≤ 5 đoạn; grouped ≤ 4 nhóm × ≤ 8 hạng mục; funnel 6–8 bước; radar ≤ 8 trục, ≤ 3 đối tượng; waterfall 10–15 mục; gauge/KPI chỉ 1 số, kèm giá trị bằng chữ | ngưỡng như trên | design-system (`data/slide-charts.csv`) | khuyên |
| Series trong chart phân biệt bằng pattern hoặc nhãn, không chỉ bằng màu; heatmap dùng thang màu an toàn cho mù màu | — | slide-charts.csv | cứng |
| `[landing]` Chart chỉ xuất hiện khi loại site cần (analytics, infra, giá…). Còn lại dùng bằng chứng người thật | — | imagegen-web | khuyên |
| Badge kiểu viên "New/Beta", avatar toàn hình tròn, công tắc sáng/tối mặt trời–mặt trăng, FAQ accordion | — | redesign | gu |

### 05 · nội dung

| Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|
| Heading dùng `text-wrap: balance`, đoạn văn dùng `text-wrap: pretty` | `text-balance` / `text-pretty` | baseline, redesign | cứng |
| Số liệu dùng chữ số đều cột | `font-variant-numeric: tabular-nums` | baseline, redesign | cứng |
| UI dày dùng `truncate` / `line-clamp` thay vì để vỡ dòng | — | baseline | khuyên |
| Độ rộng đoạn văn | ≈ 65 ký tự (⊕ `max-w-prose` = 65ch) | redesign | cứng |
| Có đủ bậc độ đậm cho thứ bậc chữ | 400 / 500 / 600 / 700 | redesign, design-system | khuyên |
| Thang cỡ chữ | 12 · 14 · 16 · 18 · 20 · 24 · 30 · 36 · 48px | design-system | khuyên |
| Thang line-height | 1 · 1.25 · 1.375 · 1.5 · 1.625 · 2 | design-system | khuyên |
| Không chỉnh `letter-spacing` trừ khi được yêu cầu (redesign thì cho tracking âm ở headline lớn) | thang −0.05 → 0.05em | baseline ↔ redesign | khuyên (xem Mâu thuẫn) |
| Viết hoa đầu câu, không Viết Hoa Mọi Chữ trong tiêu đề | — | redesign | cứng |
| Không lạm dụng ALL CAPS cho tiêu đề phụ | — | redesign, imagegen-web | khuyên |
| Thông báo thành công không có "!"; lỗi nói thẳng, không "Oops!" | vd "Kết nối thất bại. Thử lại." | redesign | cứng |
| Giọng chủ động: "Chúng tôi không lưu được thay đổi", không dùng câu bị động mơ hồ | — | redesign | khuyên |
| Link có chữ mang nghĩa, cấm "bấm vào đây" | — | a11y | cứng |
| Cấm lorem ipsum, "John Doe", "Acme/Nexus/SmartFlow/NovaCore/Flowbit". Dữ liệu mẫu phải thực tế, số không tròn | vd 47,2%, không 50% / 99,99% | redesign, imagegen-* | cứng (mock/demo) |
| Mỗi người trong dữ liệu mẫu có avatar riêng; ngày bài viết không trùng nhau | — | redesign | khuyên |
| Cấm từ sáo: Elevate, Seamless, Unleash, Next-Gen, Game-changer, Delve, Tapestry, Revolutionize, Transformative, "powerful solution". ⊕ Bản tiếng Việt cần có danh sách riêng (vd "nâng tầm", "liền mạch", "đột phá", "giải pháp toàn diện", "kỷ nguyên mới") | — | redesign, imagegen-web | cứng |
| `[landing]` H1 hero ngắn | 5–10 từ, 1–3 dòng (tối đa 3) | imagegen-web, image-to-code | cứng (landing) |
| Chữ nhỏ tới mức khó đọc thì thiết kế chưa xong: cắt bớt nội dung hoặc tách màn, không thu nhỏ chữ | ⊕ thân ≥ 14px ở UI dày, ≥ 16px ở trang đọc | imagegen-mobile §29 | cứng |
| Chữ đặt trên ảnh phải có lớp đỡ (scrim, fade, mask). Cấm đặt chữ trực tiếp lên ảnh rối | — | imagegen-mobile §18, imagegen-web | cứng |

### 06 · màu & token

| Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|
| Token 3 lớp: primitive (giá trị thô) → semantic (mục đích) → component. Component không tham chiếu primitive trực tiếp | 3 lớp | design-system | cứng |
| Không có hex/rgb thô trong component; luôn qua token | máy kiểm: `validate-tokens.cjs` | design-system | cứng |
| Đặt tên `--{category}-{item}-{variant}-{state}`; category gồm color, space, font-size, radius, shadow, duration | vd `--button-bg-hover` | design-system | khuyên |
| Dark mode **chỉ** đè lớp semantic, không đè primitive hay component | — | design-system | cứng |
| Mỗi màu nền semantic có cặp `-foreground` | primary/primary-foreground… | ui-styling, design-system | cứng |
| Tên theo nghĩa (`destructive`, `muted`), không theo màu (`red`, `gray`) | — | ui-styling | cứng |
| Bộ semantic tối thiểu: background, foreground, card, popover, primary, secondary, muted, accent, destructive, border, input, ring + success / warning / error / info (mỗi màu kèm foreground) | ≈ 16 cặp | design-system | cứng |
| Nền warning vàng đi với chữ tối, không chữ trắng | warning-fg = gray-900 | design-system | cứng |
| Tương phản WCAG AA: chữ thường 4.5:1; chữ lớn (≥ 18px, ⊕ hoặc ≥ 14px đậm) 3:1; thành phần UI 3:1; chỉ báo focus 3:1. AAA: 7:1 / 4.5:1 | các tỉ lệ như trên | design-system (states), ui-styling | cứng |
| Không truyền tải trạng thái chỉ bằng màu; kèm icon, chữ hoặc pattern | — | a11y, design-system | cứng |
| Mỗi view chỉ một màu accent | 1 | baseline, redesign | khuyên |
| Một họ xám duy nhất (ấm hoặc lạnh), không trộn | — | redesign | khuyên |
| Độ bão hoà accent vừa phải | < 80% | redesign | gu |
| Nền tối không dùng `#000` thuần | ⊕ dùng #0a0a0a / #121212 / navy sẫm | redesign | khuyên |
| Không gradient trừ khi được yêu cầu; cấm gradient tím/xanh "AI" và gradient nhiều màu; cấm glow làm affordance chính | — | baseline | cứng (product UI) |
| `[landing]` Gradient tông thấp, cùng palette, một sắc (vignette, nền ảnh) thì cho phép. Cấm rainbow/mesh, tím→xanh, hồng→cam, chữ gradient | — | imagegen-web | khuyên (landing) |
| Palette landing: 1 primary + 1 secondary + 1 accent (dùng ít) + thang neutral; giữ nguyên palette khi đổi section | 3 + neutral | imagegen-web | khuyên |
| Không chèn một section tối đột ngột giữa trang sáng (và ngược lại) | — | redesign | khuyên |
| Ưu tiên thang bóng mặc định Tailwind; bóng nhuốm theo sắc nền, một hướng sáng chung | sm/md/lg/xl/2xl | baseline, redesign | khuyên / gu |
| Dùng token có sẵn (theme, Tailwind) trước khi tạo token mới | — | baseline | cứng |
| Primitive định nghĩa bằng OKLCH để thang sáng đều | vd `oklch(0.55 0.22 264)` | ui-styling (tailwind-customization) | khuyên |
| Disabled | opacity 0.5 | design-system | khuyên (xem Mâu thuẫn) |
| Radius gốc | `--radius: 0.5rem`; sm = r−4, md = r−2, lg = r (⊕ shadcn v4: 0.625rem, xl = r+4) | design-system, ui-styling | khuyên |

### 07 · chuyển động

| Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|
| Chỉ animate thuộc tính compositor | `transform`, `opacity` | baseline, motion-perf, redesign | cứng |
| Cấm animate thuộc tính layout | `width height top left right bottom margin padding` (⊕ cả `inset`, `gap`, `flex-basis`) | baseline, motion-perf | cứng |
| Thuộc tính paint (`background`, `color`, `border`, `box-shadow`, `filter`, gradient, mask) chỉ animate trên phần tử nhỏ, cục bộ (chữ, icon) | — | baseline, motion-perf | cứng |
| Phản hồi tương tác ngắn | ≤ 200ms | baseline | cứng |
| Thời lượng theo loại: đổi màu/nền 150ms ease-in-out; transform 200ms ease-out; opacity 150ms ease; shadow 200ms ease-out | token `--duration-fast 150 / normal 200 / slow 300` | design-system | khuyên |
| Entrance dùng `ease-out`; không tự chế đường cong easing trừ khi được yêu cầu | — | baseline | khuyên |
| Không thêm animation khi không ai yêu cầu (product UI) | — | baseline | khuyên |
| Tôn trọng `prefers-reduced-motion`: tắt chuyển động không thiết yếu | CSS: `animation-duration: .01ms; iteration-count: 1; transition-duration: .01ms`; Tailwind `motion-reduce:transition-none` | mọi nguồn | cứng |
| Animation lặp phải dừng khi ra khỏi màn | IntersectionObserver | baseline, motion-perf | cứng |
| Blur: chỉ animate nhỏ, ngắn, một lần; cấm blur liên tục hoặc trên bề mặt lớn; cấm animate `backdrop-filter` lớn | blur ≤ 8px | motion-perf, baseline | cứng |
| `will-change` chỉ bật trong lúc đang animate, rồi gỡ | — | baseline, motion-perf | cứng |
| Không dẫn animation bằng sự kiện `scroll` / `scrollY` / `scrollTop`; dùng `animation-timeline: view()` / scroll-timeline hoặc IntersectionObserver | — | motion-perf | cứng |
| Không xen kẽ đọc và ghi layout trong cùng frame; đo một lần rồi animate bằng transform (FLIP) | — | motion-perf | cứng |
| Vòng `requestAnimationFrame` phải có điều kiện dừng; gom tối đa 1 lần ghi transform mỗi frame | ≤ 1 lần ghi / frame | motion-perf, canvas | cứng |
| Không animate CSS variable cho transform/opacity/position; không animate biến được kế thừa | — | motion-perf | cứng |
| Không trộn nhiều hệ animation cùng đo/ghi layout; không migrate dở API trong một component | — | motion-perf | cứng |
| View Transitions chỉ cho chuyển trang, không cho UI tương tác dày hoặc cần huỷ giữa chừng | — | motion-perf | khuyên |
| Tránh animate ảnh lớn hoặc bề mặt toàn màn | — | baseline | khuyên |
| Phản hồi nhấn | `scale(0.98)` hoặc `translateY(1px)` | redesign | khuyên |
| `scroll-behavior: smooth` cho anchor, ⊕ đặt trong `@media (prefers-reduced-motion: no-preference)` | — | redesign | khuyên |
| Khi cần animation JS: `motion/react`; entrance trong Tailwind: `tw-animate-css` | — | baseline | khuyên (phụ lục) |

### 08 · trạng thái

| Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|
| Thứ tự ưu tiên khi nhiều state chồng nhau | disabled > loading > active > focus > hover > default | design-system | cứng |
| Mọi phần tử tương tác có đủ hover, active (nhấn), focus-visible | — | redesign, design-system | cứng |
| Loading dùng skeleton theo đúng hình layout, không spinner tròn chung chung | — | baseline, redesign | khuyên |
| Empty state có **đúng một** hành động tiếp theo rõ ràng | 1 CTA | baseline, redesign | cứng |
| Lỗi hiện cạnh nơi người dùng thao tác; lỗi form hiện inline dưới trường | — | baseline, redesign, design-system | cứng |
| Trường lỗi: viền màu error, focus ring error 20%, helper text màu error đặt dưới, có icon, tự xoá khi giá trị hợp lệ | ring 2px + 20% | design-system | khuyên |
| Trường đang focus: viền primary + ring primary 20% | — | design-system | khuyên |
| Button loading: `aria-busy="true"` + chữ sr-only "Đang tải…", opacity 0.7, `cursor: wait` | 0.7 | design-system | khuyên |
| Disabled không chỉ dựa vào màu; nút submit bị disabled phải giải thích lý do | — | a11y | cứng |
| Trạng thái lỗi kết nối hoặc tải có thông báo trực tiếp và đường thử lại | — | redesign | cứng |
| Validation phía client cho email, trường bắt buộc, định dạng | — | redesign | cứng |

### 09 · trợ năng

| Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|
| Mọi control tương tác có accessible name; mọi input/select/textarea có nhãn | — | a11y | cứng |
| Icon trang trí có `aria-hidden` | — | a11y | cứng |
| Không dùng `div`/`span` làm nút; ưu tiên `button`, `a`, `input` gốc; không thêm ARIA khi HTML gốc đã đủ | — | a11y | cứng |
| Mọi phần tử tương tác tới được bằng Tab, thứ tự hợp lý; cấm `tabindex` > 0 | 0 / −1 | a11y | cứng |
| Focus luôn nhìn thấy; dùng `focus-visible`. Cấm `outline:none` / `focus:outline-none` khi không có thay thế | ring 2px + offset 2px, tương phản 3:1 | a11y, design-system, ui-styling | cứng |
| Dialog: bẫy focus, đặt focus ban đầu bên trong, Esc đóng, trả focus về trigger, mở không làm cuộn trang | — | a11y | cứng |
| Role ARIA nếu dùng thì đủ thuộc tính bắt buộc; heading không nhảy cấp; list dùng `ul/ol > li`; bảng dùng `th` | — | a11y | cứng |
| Lỗi nối với trường bằng `aria-describedby`; trường sai có `aria-invalid="true"`; helper text cũng nối bằng describedby; trường bắt buộc được đọc ra | — | a11y, ui-styling | cứng |
| Lỗi form nghiêm trọng dùng `aria-live`; tin thường `polite`, khẩn cấp `assertive` | — | a11y, ui-styling | cứng |
| Control mở/đóng có `aria-expanded` + `aria-controls` | — | a11y | cứng |
| Tương tác chỉ có khi hover phải có đường tương đương bằng bàn phím | — | a11y | cứng |
| Ảnh có alt đúng: ảnh mang nghĩa thì mô tả, ảnh trang trí thì `alt=""`; cấm `alt="image"` | — | a11y, redesign | cứng |
| Video có lời nói thì có phụ đề; không tự phát media có tiếng | — | a11y | cứng |
| Vùng chạm | ≥ 44×44px (⊕ WCAG 2.2 AA tối thiểu 24×24) | redesign, ui-styling | cứng |
| Không vỡ bố cục khi zoom 200% | 200% | ui-styling | cứng |
| Kiểm bằng Lighthouse, axe DevTools, `@axe-core/react` khi dev, thử chỉ dùng bàn phím, đọc thử bằng NVDA | — | ui-styling | khuyên |
| Sửa tối thiểu, không refactor ngoài phạm vi, không đổi thư viện UI khi chưa được yêu cầu | — | a11y | cứng (quy trình) |

### 10 · hiệu năng & metadata

| Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|
| Mỗi trang định nghĩa metadata ở **một** chỗ; cấm trùng title/description/canonical/robots | 1 thẻ mỗi loại | metadata | cứng |
| Metadata phải xác định (không ngẫu nhiên); escape chuỗi động hoặc do người dùng nhập; mọi trang có title/description mặc định an toàn | — | metadata | cứng |
| Mọi trang có `<title>` theo một định dạng thống nhất | ⊕ ≤ 60 ký tự, vd "Trang · Thương hiệu" | metadata | cứng |
| Trang chia sẻ hoặc tìm kiếm được có meta description dạng chữ thuần | ⊕ ≈ 150–160 ký tự | metadata | cứng |
| `canonical` trỏ URL ưu tiên; `og:url` = canonical; title / description / canonical / og:url thống nhất với nhau | — | metadata | cứng |
| `noindex` chỉ cho trang riêng tư, trùng lặp hoặc staging; robots khớp ý định truy cập; trang phân trang có canonical đúng | — | metadata | cứng |
| OG bắt buộc: `og:title`, `og:description`, `og:image` (URL tuyệt đối), `og:type` (website/article); `twitter:card=summary_large_image` | ⊕ ảnh 1200×630 | metadata, redesign | cứng |
| Có favicon chạy trên mọi trình duyệt, `apple-touch-icon`, manifest hợp lệ nếu dùng, `theme-color` đặt có chủ ý | ⊕ apple-touch-icon 180×180 | metadata, redesign | cứng / khuyên |
| JSON-LD chỉ khi khớp nội dung thật; cấm bịa rating, review, giá; tối đa 1 khối mỗi trang | 1 | metadata | cứng |
| `<html lang>` đúng (⊕ `vi`); `og:locale` (⊕ `vi_VN`) khi có bản địa hoá; hreflang chỉ khi trang đó tồn tại | — | metadata | cứng |
| Kiểm social card trên URL thật, không trên localhost | — | metadata | cứng |
| Tailwind: cấm ghép tên class động (`bg-${c}-500`); dùng map tĩnh hoặc safelist | — | ui-styling | cứng |
| Không dùng `useEffect` cho thứ tính được ngay lúc render | — | baseline | cứng |
| Mọi import phải có trong `package.json` (chống import ảo) | — | redesign | cứng |
| Tránh nhiều hoặc lớn các layer được promote; kiểm layer bằng DevTools khi hiệu năng quan trọng | — | motion-perf | khuyên |
| Virtualization hay memo chỉ thêm khi có số đo profiling; unmount ngoài màn có thể mất input và focus | — | create-canvas | khuyên |
| `content-visibility: auto` cho khối dài ngoài màn | utility `content-auto` | ui-styling | khuyên |
| Không có số CWV nào trong nhóm nguồn này (⊕ LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 lấy từ nguồn khác) | — | — | — |

### 11 · chấm điểm (rubric rà soát)

| Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|
| Mỗi phát hiện đi kèm: trích đúng dòng/snippet → lý do (1 câu) → cách sửa cụ thể ở mức code | 3 phần | baseline, a11y, motion-perf, metadata | cứng |
| Phát hiện chỉ được giữ khi đủ 3 bằng chứng: **Contract** (luật thiết kế ràng buộc hoặc mâu thuẫn trực tiếp trong cùng một tác vụ), **Runtime** (giá trị đó thật sự tới được bề mặt qua đường render), **Correction** (đúng một cách sửa, không phải bịa ý định sản phẩm) | 3/3 | improve-ui | cứng |
| Kết quả tìm kiếm, sự lặp lại hay khác biệt implementation chỉ là ứng viên, chưa là phát hiện. "Prefer / generally" không lập thành contract | — | improve-ui | cứng |
| Phán xét về thứ bậc, mật độ, độ rõ, khả năng khám phá, cảm giác nhất quán cần ảnh render hoặc bằng chứng người dùng; đọc source không đủ | — | improve-ui | cứng |
| Vòng phản biện: mở lại nguồn, xoá phát hiện nếu sai lệch, luật không áp, có phản chứng, nhiều cách sửa, bịa ý định, hoặc trùng gốc với phát hiện khác | 6 lý do xoá | improve-ui | cứng |
| Xếp theo độ tin cậy → tác động → độ phủ → chi phí; báo cáo tối đa 3; chọn 1 "Sửa trước" | ≤ 3 | improve-ui | khuyên |
| Ưu tiên khi chấm a11y: tên → bàn phím → focus/dialog → ranh giới công cụ (critical) > ngữ nghĩa, form (high) > thông báo > tương phản > media | 9 hạng | a11y | cứng |
| Ưu tiên khi chấm motion: mẫu cấm + ranh giới (critical) > chọn cơ chế > đo đạc, cuộn > paint > layer > blur > view transition | 9 hạng | motion-perf | cứng |
| Ưu tiên khi chấm metadata: trùng lặp/đúng sai → title/desc → canonical/index → social → icon → JSON-LD → locale | 8 hạng | metadata | cứng |
| Mọi lựa chọn không mặc định phải nêu ràng buộc biện minh (kích thước bề mặt, thời lượng, yêu cầu tương tác) | — | motion-perf | khuyên |
| Một check chỉ được tính là đạt khi đã thật sự chạy; biên dịch hay đọc source không chứng minh hành vi trên trình duyệt | — | component-canvas, create-canvas | cứng |
| `[landing]` Bộ câu tự kiểm (rút từ 21 câu): thứ bậc rõ? hero sạch? không dấu vết AI? code được từ đây? các section thuộc cùng một thương hiệu? trang thở được, khoảng section đều? đúng 1 second-read? composition đa dạng? có đường hook → proof → action? palette nhất quán? | 10 câu | imagegen-web §17 | khuyên |

### 12 · quy trình (luật dạng bước, chi tiết ở mục sau)

| Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|
| Làm việc trong stack hiện có; không migrate framework hay thư viện style; kiểm phiên bản Tailwind (v3 hay v4) trước khi sửa config | — | redesign, motion-perf, a11y, metadata | cứng |
| Đổi nhỏ, xem lại được; không viết lại từ đầu; thử lại sau mỗi thay đổi | — | redesign | cứng |
| Code giao đi không có placeholder (`// ...`, `// TODO`, "phần còn lại tương tự") | 0 | full-output-enforcement | cứng |
| Khi so sánh biến thể: đổi **một** prop, giữ nguyên wrapper, dữ liệu, chữ, icon, theme, khoảng cách. So size thì mọi nút cùng chữ và `variant="default"` | 1 biến | component-canvas, create-canvas | cứng |
| Preview hay artifact dùng dữ liệu giả hoặc mock; không gọi API thật, không ghi dữ liệu thật, không dùng credential production | — | component-canvas, create-canvas | cứng |

### 13 · gói thương hiệu

| Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|
| Khoá một "design bible" trước khi làm nhiều màn: palette, typography, nhịp thang chữ, spacing, radius, icon, xử lý ảnh, độ texture, họ CTA, card/list, bóng | 12 mục | imagegen-mobile §6, imagegen-web §5/§16 | cứng |
| DESIGN.md: chỉ ghi ngôn ngữ thiết kế đang chi phối, không ghi mọi giá trị đang tồn tại. Giá trị chuẩn nằm ở YAML frontmatter, lý do và cách áp nằm ở Markdown | — | create-design-md | cứng |
| Chỉ ghi "Don't" khi nguồn chi phối cấm rõ ràng; không bịa tính cách thương hiệu | — | create-design-md | cứng |
| Một giá trị chỉ thành luật toàn sản phẩm khi xuất hiện ở ≥ 2 bề mặt hoặc template, hoặc có token/guidance đặt tên | ≥ 2 | create-design-md | cứng |
| Không tạo token song song `-light` / `-dark`; giá trị theme phụ để trong bảng `## Themes` nếu spec không hỗ trợ theme | — | create-design-md | cứng |
| Icon: một bộ, một độ dày nét; không trộn nét và đặc (redesign còn coi Lucide/Feather là "mặc định AI") | 1 stroke width | redesign, imagegen-mobile | cứng / gu |
| Có favicon thương hiệu | — | redesign | cứng |
| Hướng theo brief: minimalist → hero mini, nền đặc; editorial → bất đối xứng, tương phản chữ mạnh; SaaS/fintech → hero mid, gradient rất nhẹ, độ rõ cao; ecom → lấy sản phẩm làm trung tâm, CTA không thể nhầm; agency → giant hoặc mini, dứt khoát | — | imagegen-web §1 | khuyên |
| Ngành/vùng có tên trong brief thì chỉnh palette và tính khí chữ cho hợp, không mặc định kiểu "startup SF" | — | imagegen-web §18 | khuyên |

### 14 · chống slop (dấu vết AI kiểm được)

| Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|
| Cấm dãy 3 card bằng nhau làm hàng tính năng; thay bằng zig-zag 2 cột, lưới bất đối xứng, cuộn ngang | 3 cột đều = cờ đỏ | redesign | khuyên |
| `[landing]` Hero chữ trái / ảnh phải không phải mặc định; không lặp ở 2 section liền nhau | — | imagegen-web | khuyên |
| `[landing]` Cùng một composition anchor không quá 2 section liền nhau; cùng một background mode không quá 3; trang ≥ 3 anchor khác nhau | 2 / 3 / ≥ 3 | imagegen-web §2/§18 | khuyên |
| Cấm 3 cột thống kê giống nhau ("99% hài lòng", "∞ scale") khi không ai yêu cầu KPI | — | imagegen-web | cứng |
| Cấm dashboard giả với chart vô nghĩa | — | imagegen-*, image-to-code | cứng |
| Cấm gradient tím/xanh "AI", blob hay quả cầu trôi nổi, glow tràn lan, glassmorphism chồng không lý do | — | redesign, baseline, imagegen-* | cứng |
| Cấm chữ gradient làm đường tắt cho cảm giác "premium" | — | imagegen-web | cứng |
| Cấm micro-UI rác: pill thừa, nhãn giả hệ thống kiểu "00 orchestration layer", chip vô nghĩa, hàng metadata nhỏ vô dụng | — | image-to-code §17 | cứng |
| Cấm marquee logo lặp lại 6 khối mờ không đọc nổi; dấu chấm carousel không có ngữ nghĩa | — | imagegen-web | khuyên |
| Hero không nhồi pill, số giả, badge, logo nhỏ | — | imagegen-web, image-to-code | cứng |
| Font mặc định của trình duyệt hoặc "Inter cho mọi thứ" bị coi là dấu vết AI (gợi ý Geist, Outfit, Satoshi, Cabinet Grotesk) | — | redesign | gu (xem Mâu thuẫn: tiếng Việt) |
| Ẩn dụ icon sáo rỗng (tên lửa = Launch, khiên = Security) | — | redesign | gu |
| Quy tắc chung: không gradient, không tím, không glow làm affordance (product UI) | — | baseline | cứng |

### 15 · lớp premium

| Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|
| Glass thật = `backdrop-filter: blur` + viền trong 1px + bóng trong mờ để mô phỏng khúc xạ mép | viền 1px | redesign | gu |
| Lớp grain/noise: phủ `position: fixed; pointer-events: none`, độ đậm rất nhẹ | — | redesign | gu |
| Bóng nhuốm màu theo sắc nền, không đen trong suốt | — | redesign | gu |
| Entrance so le: dịch trục Y + fade, không mount mọi thứ cùng lúc | — | redesign | gu |
| `[landing]` Đúng **một** "second-read moment" mỗi trang (một numeral cỡ lớn, một vệt bleed, một lần đổi chất liệu…), và nó phải giúp thứ tự quét | đúng 1 | imagegen-web | khuyên |
| `[landing]` Chọn dứt khoát một hero scale: giant / mid / mini; mini là kiềm chế tự tin | 1 trong 3 | imagegen-web | khuyên |
| `[landing]` Cường độ nền đổi ít nhất 2 lần dọc trang (sáng → đậm → dịu); dùng ≥ 2 kiểu crop ảnh khác nhau | ≥ 2 / ≥ 2 | imagegen-web §18 | khuyên |
| `[landing]` Một "concept spine" (hiện vật, hành trình, công cụ chính xác, hệ sống, sân khấu, hồ sơ) xuyên suốt hình và chữ | 1 | imagegen-web | gu |
| Spotlight border theo con trỏ, parallax card stack, split-screen scroll, text mask reveal | — | redesign | gu (chỉ landing, phải theo luật 07) |

### nganh/

| Ngành | Luật | Nguồn |
|---|---|---|
| landing-marketing | Gói section mặc định: 4 = Hero, Tính năng, Bằng chứng, CTA · 8 = + Trust bar, Product showcase, Use cases, Pricing · 12 = + Problem/solution, Workflow, Metrics/integration, FAQ, CTA + footer | imagegen-web §15 |
| landing-marketing | Mỗi section có một việc (hook / proof / educate / convert); section cuối = 1 CTA mạnh + một dấu hiệu tin cậy; bảng giá làm nổi gói đề xuất bằng màu và độ nhấn, không bằng chiều cao | imagegen-web, redesign |
| landing-marketing | Mặc định: landing 6 section, website đầy đủ 8 | imagegen-web |
| erp-b2b | Mật độ dày là hợp lệ; bảng số căn phải + tabular-nums; hàng 40/48/56; sidebar mở có nhãn là mặc định | design-system, redesign, baseline |
| khác (ecom) | Ảnh sản phẩm làm trung tâm; gradient không cạnh tranh với sản phẩm | imagegen-web |

---

## Quy trình rà soát / redesign / dựng DESIGN.md / token 3 lớp

### A. Rà soát một bề mặt có sẵn (→ chương 11, phần lõi)
Gộp từ improve-ui và các fixing-*:
1. **Chọn bề mặt**: một app, một họ màn phục vụ một tác vụ chính. Lần từ route và layout xuống component, variant, token, style. Không bắt đầu bằng cách grep toàn repo.
2. **Dựng lại hệ cục bộ**: DESIGN.md hoặc guidance đang hiệu lực, token, theme, primitive đang chi phối. Ghi khối "Ngôn ngữ thiết kế": bề mặt, nguồn, quyết định, chủ sở hữu, ngoại lệ (mặc định "Không có").
3. **Quét ứng viên** theo checklist chương 01–10 (máy trước, mắt sau).
4. **Cổng 3 bằng chứng** (contract, runtime, correction), rồi **vòng phản biện**.
5. **Báo cáo**: bảng `# | Vấn đề | Bằng chứng | Đề xuất | Phạm vi | Độ tin cậy`, tối đa 3 dòng, kèm một dòng "Sửa trước". Nếu không còn gì, ghi "Không có phát hiện đủ căn cứ".
6. **Chờ chọn** rồi mới viết plan (template ở phụ lục), mỗi thay đổi một plan.
- Gợi ý cho uiux-web: tách hai chế độ. **Quét nhanh** (luật cứng 01–10, dạng snippet → lý do → sửa) và **Rà soát sâu** (cổng 3 bằng chứng, ≤ 3 phát hiện). improve-ui loại a11y/perf trừ khi được yêu cầu; uiux-web nên giữ chúng như các lượt riêng.

### B. Redesign dự án có sẵn (→ chương 12)
1. Scan: framework, cách style (Tailwind v3/v4, CSS thuần…), pattern hiện tại, `package.json`.
2. Diagnose: chạy checklist chương 14 + 08 + 05, liệt kê mọi pattern chung chung, điểm yếu và state còn thiếu.
3. Fix theo thứ tự rủi ro thấp, tác động cao: **(1)** đổi font → **(2)** dọn palette → **(3)** hover/active → **(4)** layout, spacing, max-width → **(5)** thay component sáo → **(6)** loading/empty/error → **(7)** tinh thang chữ và spacing.
4. Luật đi kèm: giữ stack, không phá chức năng, kiểm dependency trước khi import, đổi nhỏ để review được.
- Với ngữ cảnh người dùng (artifact trước, duyệt rồi mới code), bước 3 nên tách thành: artifact gốc → artifact đề xuất → duyệt → code.

### C. Dựng DESIGN.md (→ chương 13 + phụ lục)
1. Chọn chế độ: **repo** (có source, ưu tiên) hoặc **URL** (chỉ khi xem được bản render; không dựng từ copy hay HTML thô).
2. Thu bằng chứng theo thứ tự: DESIGN.md và guidance → token, theme, biến, global CSS → primitive và variant → route đại diện → implementation cục bộ. URL: lấy computed style ở desktop và mobile, tối đa 3 trang khác template.
3. Ghi sổ bằng chứng `role → value → source → scope → recurrence → confidence`.
4. URL-mode: chỉ ghi khi đủ quan sát + cơ sở (đo được hoặc lặp lại) + hệ quả (làm đổi quyết định implementation).
5. Chọn đích export: `css-tailwind` (v4), `json-tailwind` (v3), `dtcg` (khác).
6. Viết frontmatter tối thiểu (`version: alpha`, `name`, `description`), chỉ thêm `colors / typography / rounded / spacing / components` khi nguồn đã đặt tên. Typography là mapping có tên, trường hợp lệ gồm `fontFamily, fontSize, lineHeight, fontWeight, letterSpacing`. Chỉ có `--radius` thì ghi `rounded.base`. Tên token khớp `^[a-zA-Z0-9][a-zA-Z0-9-]*$`.
7. Markdown theo thứ tự: Overview → Colors → Themes → Typography → Layout → Elevation & Depth → Shapes → Components → Do's and Don'ts. Câu nào không đổi quyết định implementation thì xoá.
8. Kiểm: `npx @google/design.md lint DESIGN.md` → `export --format <đích>` (mọi nhóm đã điền phải xuất ra: colors → `--color-*`, typography → `--font-*`/`--text-*`, rounded → `--radius-*`, spacing → `--spacing-*`) → `diff` khi cập nhật bản cũ.
- Nên thành phụ lục "Dựng DESIGN.md", còn chương 13 chỉ giữ nguyên tắc. ⚠ Cần kiểm gói npm `@google/design.md` có thật và còn chạy không (xem Mâu thuẫn).

### D. Token 3 lớp (→ chương 06)
1. **Primitive**: thang màu (gray 50–950, brand 50–950, đỏ/xanh lá/vàng), spacing 4px, cỡ chữ, line-height, weight, tracking, radius, shadow, duration, z-index. Không mang nghĩa.
2. **Semantic**: background/foreground, card, popover, primary (+hover/active/foreground), secondary, muted, accent, destructive, success/warning/error/info, border/input/ring, spacing-component/section/page, font-heading/body/label/caption, ring-width 2px, ring-offset 2px, opacity-disabled 0.5.
3. **Component**: button-*, input-*, card-*, badge-*, alert-*, dialog-*, table-* chỉ tham chiếu semantic.
4. **Dark**: chỉ đè semantic trong `.dark` (hoặc `[data-theme]`).
5. **Nguồn sự thật**: JSON theo DTCG (`$value`, `$type`, tham chiếu `{primitive.color.blue.600}`), dùng `generate-tokens.cjs` sinh CSS, `validate-tokens.cjs` kiểm code.
6. Đổi từ token phẳng sang 3 lớp: tách hex thành primitive, đặt alias semantic, rồi để component trỏ vào semantic.

### E. "Ảnh/artifact mẫu trước khi code" (→ chương 12, mục `[landing]`; thay cho imagegen-web + image-to-code)
Người dùng không giữ imagegen/image-to-code làm skill riêng, và luật toàn cục đòi **HTML artifact trước**. Nên quy đổi thành:
1. Suy ra số section (mặc định landing 6, website 8). Khoá design bible (chương 13).
2. Mỗi section là một khối artifact hoặc một ảnh ngang (16:9 / 16:10 / 21:9), **không gộp nhiều section vào một khung**. Section nào chưa rõ thì làm lại khối mới, không cắt từ khung lớn.
3. Ghi lựa chọn cho từng section (anchor, background mode, kiểu CTA), rồi kiểm luật đa dạng ở chương 14.
4. Khi code từ ảnh hoặc screenshot (kể cả ảnh người dùng gửi), trích theo checklist: chữ đọc được → quan hệ cỡ/độ đậm/số dòng → khoảng cách (headline↔sub, chữ↔nút, giữa card, đỉnh/đáy section, gutter, padding card) → nút (cỡ, radius, đặc hay viền, thứ bậc) → màu (nền, panel, accent, thứ bậc chữ, viền, sắc bóng) → radius, divider, bóng → lưới.
5. **Chống trôi**: không đơn giản hoá thành template, không ép spacing rộng thành chật, không thay chữ mạnh bằng thứ bậc nhạt, không lồng hộp lại.
6. Gặp chi tiết thiếu thì xử lý theo thứ tự: giữ ngôn ngữ nhìn thấy → giữ logic layout và spacing → giữ họ component → giữ độ trau chuốt → làm ảnh chi tiết hoặc làm lại section → cuối cùng mới chọn phương án dễ code nhất mà vẫn trung thành.

### F. Trang soi component (→ phụ lục hoặc bỏ)
Rút từ component-canvas: nếu cần trang xem biến thể (kiểu Storybook), áp **luật so sánh 1 biến** (chương 12), hiển thị đủ variant và state có thật, không bịa variant, liệt kê những gì đã bỏ kèm lý do, kiểm hover/focus bằng chuột và phím thật (không thêm class giả), không ép nhiều modal mở cùng lúc. Bỏ phần camera pan/zoom.

---

## shadcn/Tailwind (phụ lục nền tảng + chương 06)

### Ánh xạ token 3 lớp → shadcn
| Lớp | Ở đâu trong shadcn/Tailwind | Ghi chú |
|---|---|---|
| Primitive | Tailwind v4 `@theme { --color-brand-50 … --color-brand-950: oklch(…) }` hoặc palette mặc định của Tailwind | Nguồn ui-styling dùng OKLCH cho `@theme`. Đúng hướng |
| Semantic | Biến shadcn trong `:root` / `.dark`: `--background --foreground --card(-foreground) --popover(-foreground) --primary(-foreground) --secondary(-foreground) --muted(-foreground) --accent(-foreground) --destructive(-foreground) --border --input --ring --radius` | ⊕ v4 còn có `--chart-1…5`, `--sidebar --sidebar-foreground --sidebar-primary(-foreground) --sidebar-accent(-foreground) --sidebar-border --sidebar-ring` |
| Nối semantic → utility | v3 (nguồn): `tailwind.config` `colors.primary.DEFAULT = 'hsl(var(--primary))'`. ⊕ v4: `@theme inline { --color-primary: var(--primary); --radius-lg: var(--radius); … }` | v4 lưu giá trị màu đầy đủ (`oklch(...)`), không lưu kênh HSL trần |
| Component | `components/ui/*.tsx` với `cva` (variants + sizes + defaultVariants) dùng utility semantic (`bg-primary text-primary-foreground hover:bg-primary/90`) | Biến CSS cấp component (`--button-bg`) như design-system hiếm khi cần. Lớp component của shadcn chính là cva |
| Trạng thái thiếu | shadcn chỉ có `destructive` | Thêm `--success --warning --info` (+ `-foreground`) ở `:root`/`.dark`, rồi nối trong `@theme inline` |
| Radius | `--radius` gốc; sm = r−4px, md = r−2px, lg = r | ⊕ v4: xl = r+4px, mặc định 0.625rem |
| Dark mode | `darkMode: ['class']` (v3) · ⊕ v4: `@custom-variant dark (&:is(.dark *));` · next-themes `attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange` + `suppressHydrationWarning` trên `<html>` | Nhiều theme: `[data-theme="x"] { --primary: … }` |

### Quy ước component
- `cn()` = `clsx` + `tailwind-merge` cho mọi logic class (baseline, cứng).
- Component nằm trong repo nên sửa trực tiếp. Tuỳ biến một lần thì dùng `className`; lặp lại thì tạo variant mới trong cva (ui-styling).
- `asChild` để trigger dùng chính Button; Dialog cần đủ `DialogTitle` + `DialogDescription` (a11y).
- `components.json`: `style` (new-york / default), `tailwind.cssVariables: true`, base color (slate/gray/zinc/neutral/stone).
- Form: react-hook-form + zod + `FormField/FormItem/FormLabel/FormControl/FormDescription/FormMessage` (FormMessage tự nối `aria-describedby`).
- Ưu tiên primitive đang có của dự án; dự án mới thì baseline gợi ý Base UI. **Không trộn** Radix với Base UI trong cùng một bề mặt.
- Icon: shadcn mặc định Lucide (redesign coi đây là "mặc định AI", xem Mâu thuẫn).

### Bẫy thường gặp
1. **HSL vs OKLCH**: ui-styling và design-system viết theo thời v3 (`--primary: 222 47% 11%` + `hsl(var(--primary))`). ⊕ shadcn hiện nay (Tailwind v4) lưu `oklch(...)` đầy đủ. Bọc `hsl(var(--x))` quanh giá trị oklch sẽ làm vỡ màu im lặng. Luật design-system "Use HSL format for opacity control" đã lỗi thời, vì `bg-primary/50` chạy với mọi định dạng trong v4.
2. **Phiên bản Tailwind**: kiểm v3 hay v4 trước khi đụng config (redesign). `tailwind_config_gen.py` sinh config v3 dạng `module.exports`.
3. **Class động** `bg-${color}-500` bị purge mất, nên dùng map tĩnh.
4. **Bỏ qua token**: ví dụ trong ui-styling viết `bg-white dark:bg-gray-900 border-gray-200`, đúng thứ cần cấm. Phải dùng `bg-background`, `bg-card`, `border-border`.
5. **Focus**: `focus:outline-none` không có thay thế là sai; dùng `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`.
6. **Gói lỗi thời** ⊕: `tailwindcss-animate` → `tw-animate-css` (v4); `useToast`/Toast → Sonner; CLI `npx shadcn-ui@latest` → `npx shadcn@latest` (requirements.txt của ui-styling còn tên cũ).
7. **Chiều cao mặc định**: spec design-system cho button/input 40px; ⊕ shadcn new-york hiện là `h-9` (36px), sm `h-8`, lg `h-10`. Phải chốt trong token, không để hai chuẩn cùng tồn tại.
8. **Variant "gradient"** trong ví dụ cva của ui-styling (tím→hồng) vi phạm chương 14.
9. **Accordion animate `height`** theo `--radix-accordion-content-height` (tailwind-integration). Đây là ngoại lệ cho phép (phần tử nhỏ, một lần) của luật "cấm animate layout"; cần ghi rõ là ngoại lệ.
10. **z-index**: shadcn dùng `z-50` cho overlay, khác thang 1000+ của design-system. Phải chọn một thang.
11. **`h-screen`** trong ví dụ (`min-h-screen`) thì đổi thành `min-h-dvh`.
12. ⊕ v4 bỏ tuỳ chọn `container.center/padding` trong config; cần `@utility container { … }` hoặc dùng `mx-auto max-w-7xl px-4`.
13. `validate-tokens.cjs` bỏ qua file tên `globals.css`, `tokens.*`, `tailwind.config*`. Đặt token ở file tên khác sẽ bị báo nhầm.

### Nền tảng khác
Không nguồn nào trong cụm nói về Vue, MUI, Ant hay Angular. Phần trung lập nền tảng gồm token 3 lớp bằng CSS variables, JSON DTCG và `generate-tokens.cjs`, áp được cho mọi stack. Phụ lục cho nền khác cần lấy từ nhóm nguồn khác.

---

## Tài sản mang theo

| Tài sản (đường dẫn tuyệt đối) | Làm gì | Phụ thuộc | Khuyên |
|---|---|---|---|
| `C:\Users\My laptop\.claude\skills\design-system\scripts\validate-tokens.cjs` (+ `scripts\tests\test_validate_tokens.py`) | Quét `.css .scss .tsx .jsx .ts .js .vue .svelte` tìm hex, `rgb()`, px ≥ 2 chữ số, rem hardcode; bỏ qua #000/#fff, globals.css, tokens.*; có vi phạm thì exit 1 | Node, không cần package; test cần pytest | **Chép, sửa nhỏ**: thêm `oklch()/hsl()`, giá trị tuỳ tiện Tailwind `-[#…]`, `-[13px]`, `z-[…]`; bỏ emoji (console Windows); cho cấu hình danh sách bỏ qua |
| `C:\Users\My laptop\.claude\skills\design-system\scripts\generate-tokens.cjs` | JSON (primitive / semantic / component / dark.semantic) → CSS vars theo lớp; giải tham chiếu `{a.b.c}`; `--format tailwind` ra config v3 | Node, không cần package | **Chép, viết lại nhánh tailwind** để xuất `@theme inline` v4 và tên biến kiểu shadcn |
| `C:\Users\My laptop\.claude\skills\design-system\templates\design-tokens-starter.json` | Mẫu token 3 lớp (gray, blue, red, green, yellow, spacing, fontSize…) | — | **Viết lại**: đổi sang OKLCH, tên semantic theo shadcn, thêm success/warning/info, chart, sidebar |
| `C:\Users\My laptop\.claude\skills\design-system\scripts\embed-tokens.cjs` | Đọc `assets/design-tokens.css` rồi in CSS inline (`--minimal`, `--style`) cho HTML độc lập | Node; cần file ở `assets/` | **Viết lại tối giản** nếu muốn nhúng token vào HTML artifact; nếu không thì bỏ |
| `C:\Users\My laptop\.claude\skills\design-system\scripts\html-token-validator.py` | Kiểm slide/infographic HTML có dùng token; danh sách rgba "được phép" hardcode theo một thương hiệu khác | Python | **Bỏ** (giữ ý: một bản kiểm cho artifact HTML có thể dựng từ validate-tokens) |
| `C:\Users\My laptop\.claude\skills\design-system\data\slide-charts.csv` | 25 loại chart: khi dùng, khi tránh, số nhóm tối đa, ghi chú a11y | — | **Rút** thành bảng chọn chart ở chương 04 (đã làm ở trên); bỏ file |
| `C:\Users\My laptop\.claude\skills\design-system\references\*.md` (7 file) | Token, spec, state, Tailwind | — | **Rút vào chương 06/04/08** (đã làm); không chép nguyên vì viết theo HSL/v3 |
| `C:\Users\My laptop\.claude\skills\design-system\scripts\` các file slide còn lại (`generate-slide.py`, `search-slides.py`, `slide_search_core.py`, `slide-token-validator.py`, `fetch-background.py`) + `data\slide-*.csv` còn lại | Sinh slide, tìm BM25, lấy ảnh Pexels | Python, API key | **Bỏ** |
| `C:\Users\My laptop\.claude\skills\improve-ui\references\plan-template.md` | Template plan sửa giao diện: chuỗi bằng chứng, quyết định, tái dùng, thay đổi (Change/Preserve/Verify), phạm vi (Inherit/Verify/Exclude), kiểm chứng, điều kiện dừng, cập nhật tài liệu | — | **Chép nguyên (dịch sang tiếng Việt)** làm phụ lục template |
| `C:\Users\My laptop\.claude\skills\ui-styling\references\shadcn-accessibility.md` (mục Testing Checklist) và `tailwind-responsive.md` (Testing Checklist) | Checklist 14 mục a11y; checklist 10 mục responsive | — | **Rút** vào chương 09/03 (đã làm) |
| `C:\Users\My laptop\.claude\skills\ui-styling\scripts\shadcn_add.py`, `tailwind_config_gen.py` (+ tests, `.coverage`) | Gọi lại CLI shadcn; sinh config v3 | Python, Node | **Bỏ** (dùng `npx shadcn@latest add` trực tiếp) |
| `C:\Users\My laptop\.claude\skills\ui-styling\canvas-fonts\` (81 file font OFL) và `references\canvas-design-system.md` | Font cho poster/canvas; triết lý "museum-quality" | — | **Bỏ**. Artifact web dùng Google Fonts. Nhiều font không có glyph tiếng Việt |
| `C:\Users\My laptop\.claude\skills\create-design-md\SKILL.md` | Quy trình DESIGN.md + schema | `npx @google/design.md` (lint / export / diff / spec) | **Viết lại** thành phụ lục "Dựng DESIGN.md" (bước ở mục C); giữ nguyên các luật shape YAML |
| `C:\Users\My laptop\.claude\skills\component-canvas\SKILL.md` | Canvas soi biến thể | — | **Không giữ làm skill**; rút luật so sánh 1 biến + preview an toàn vào chương 12 (mục F) |
| `C:\Users\My laptop\.claude\skills\create-canvas\SKILL.md` | Canvas thử nghiệm tự do | — | **Bỏ**; chỉ giữ luật preview an toàn |
| `C:\Users\My laptop\.claude\skills\imagegen-frontend-web\SKILL.md` | Chỉ đạo ảnh mẫu landing | Công cụ sinh ảnh | **Không giữ làm skill**; đưa vào `nganh/landing-marketing` + mục E chương 12 (một khối cho mỗi section, design bible, kiểm đa dạng, gói section) |
| `C:\Users\My laptop\.claude\skills\image-to-code\SKILL.md` | Ảnh → phân tích → code | Công cụ sinh ảnh | **Không giữ làm skill**; rút checklist trích xuất + chống trôi + thứ tự xử lý chi tiết thiếu vào mục E (dùng cả khi người dùng gửi screenshot) |
| `C:\Users\My laptop\.claude\skills\imagegen-frontend-mobile\SKILL.md` | Ảnh mẫu app mobile | — | **Bỏ**; chỉ giữ 3 ý cho web: design bible, scrim cho chữ trên ảnh, "chữ nhỏ = chưa xong" |
| `C:\Users\My laptop\.claude\skills\improve-ui\agents\openai.yaml` | Metadata cho Codex | — | **Bỏ** |

---

## Mâu thuẫn & nghi ngờ

1. **Thời lượng animation**: redesign "200–300ms cho mọi phần tử tương tác" ↔ baseline "phản hồi tương tác không quá 200ms" ↔ design-system "màu 150ms, transform 200ms". → Đề xuất: phản hồi tương tác ≤ 200ms (màu 150ms), 300ms chỉ cho overlay/panel vào ra.
2. **Có nên thêm animation**: baseline "NEVER add animation unless requested" ↔ redesign và imagegen khuyến khích stagger, spring, scroll reveal. → Product UI theo baseline; `[landing]` theo lớp premium, vẫn chịu luật 07.
3. **Letter-spacing**: baseline cấm đổi `tracking-*` ↔ redesign khuyên tracking âm cho headline lớn, dương cho nhãn nhỏ. → Chốt bằng token (vd `--tracking-tight` cho display ≥ 36px), cấm chỉnh tay rải rác.
4. **Gradient**: baseline cấm trừ khi được yêu cầu ↔ imagegen-web "allowed and encouraged" nếu tông thấp, cùng palette. → Product UI cấm; landing cho phép theo danh sách được phép/bị cấm.
5. **Khoảng trắng**: redesign "nhân đôi spacing" ↔ ERP cần dày. Chính redesign cũng ghi "dense ok cho dashboard". → Gắn nhãn ngành.
6. **Sidebar**: redesign coi "dashboard luôn có sidebar trái" là dấu vết generic ↔ chuẩn ERP và chính phần rail của redesign. → Sidebar là mặc định cho app nhiều module; top nav cho app ít đích (⊕ ≤ 5–7 đích).
7. **Font**: redesign gọi Inter là dấu vết AI, gợi ý Satoshi, Cabinet Grotesk, Clash, Geist, Outfit. ⚠ Satoshi, Cabinet, Clash (Fontshare) **không có glyph tiếng Việt đầy đủ**; Geist và Outfit cần kiểm subset `vietnamese`. Inter, Be Vietnam Pro, Roboto… có tiếng Việt. → Thêm luật cứng ⊕: "font phải có subset vietnamese, kiểm chữ 'Ấ Ợ ữ ặ'" vì chuẩn dùng chung cho mọi dự án VN.
8. **Icon**: redesign và imagegen-mobile coi Lucide là "mặc định AI" ↔ shadcn dùng Lucide mặc định. → Luật cứng là một bộ icon, một độ dày nét; còn chọn bộ nào là gu.
9. **Disabled**: design-system đặt `opacity:.5` + `pointer-events:none` ↔ a11y đòi "submit disabled phải giải thích lý do" (cần tooltip, mà `pointer-events:none` chặn hover). Ngoài ra design-system ghi "disabled vẫn giữ 3:1", trong khi opacity .5 thường rớt dưới 3:1 (WCAG miễn cho disabled). → Dùng `aria-disabled` + chặn bằng JS khi cần tooltip; không dùng `pointer-events:none` cho nút cần giải thích.
10. **Vùng chạm**: nguồn ghi 44×44 ↔ ⊕ WCAG 2.2 AA chỉ đòi 24×24. → Web desktop: tối thiểu 24 (cứng), khuyên 32–40; touch: 44.
11. **Kích thước button/input**: design-system 32/40/48 ↔ shadcn hiện tại 32/36/40 (⊕). Phải chốt một bộ.
12. **z-index**: thang 1000–1400 (design-system) ↔ `z-50` (shadcn, Tailwind). Phải chốt một thang.
13. **HSL (nguồn) ↔ OKLCH (Tailwind v4 / shadcn hiện tại, và cả `tailwind-customization.md` của chính ui-styling)**. Nguồn tự mâu thuẫn. → Chuẩn: OKLCH.
14. **improve-ui loại a11y/perf/metadata** trừ khi được yêu cầu ↔ fixing-* coi chúng là critical. → Khác mục đích (rà soát nhận diện thương hiệu vs rà soát kỹ thuật); uiux-web nên chạy thành các lượt riêng.
15. **image-to-code bắt buộc "sinh ảnh trước"** ↔ luật toàn cục người dùng "HTML artifact trước". → Quy về artifact; ảnh sinh chỉ là tuỳ chọn cho landing.
16. **Dữ liệu "lộn xộn hữu cơ"** (47,2%, ngày ngẫu nhiên) của redesign chỉ áp cho mock/demo; không được "randomize" dữ liệu thật.
17. **`scroll-behavior: smooth`** (redesign) cần chặn theo reduced-motion; nguồn không nói.
18. **Nghi ngờ công cụ**: `npx @google/design.md` (create-design-md) chưa kiểm được có tồn tại hay ổn định không, cần mạng. Đừng biến lint/export thành bước bắt buộc trước khi xác minh. CLI `npx ui-skills` cũng chưa kiểm.
19. **metadata không có số**: mọi ngưỡng độ dài title/description/kích thước OG ở trên là ⊕. Cần nguồn khác xác nhận.
20. **"Card chỉ dùng khi có elevation"** (redesign) đi ngược thói quen ERP (card KPI, card form). Coi là gu.

---

## Bỏ

- Toàn bộ hệ slide của design-system (CSV chiến lược, layout, copy, màu theo cảm xúc, Duarte sparkline, Chart.js trong slide, `generate-slide.py`, `search-slides.py`, `fetch-background.py`). Riêng bảng chart đã rút.
- `ui-styling/references/canvas-design-system.md` và `canvas-fonts/`: triết lý poster "museum-quality", font mảnh 200–300.
- `ui-styling/scripts/*` (gọi lại CLI, sinh config v3) cùng tests và `.coverage`.
- Phần camera, gesture, pan/zoom, lưu layout, chặn swipe lịch sử của component-canvas và create-canvas.
- Cấu hình "dial" (DESIGN_VARIANCE 8, VISUAL_DENSITY 4…) của imagegen và image-to-code: con số cảm tính, không kiểm được.
- Luật đếm ảnh ("8 section = 8 ảnh", "Codex-specific") và phần khung thiết bị mobile.
- "Combinatorial variation engine" (chọn 4 signature component, 2 kiểu motion-implied…): gu, chỉ giữ ý "chọn rồi cam kết".
- ui-skills-root (router CLI ngoài). Ý còn giữ: nạp ít chương nhất có thể.
- full-output-enforcement ngoài một dòng "không placeholder trong code giao".
- `improve-ui/agents/openai.yaml`.
- Các ví dụ code cụ thể (form login, dark-mode toggle, plugin Tailwind tuỳ biến) trong ui-styling: tài liệu chính thức đã có, không phải luật.
