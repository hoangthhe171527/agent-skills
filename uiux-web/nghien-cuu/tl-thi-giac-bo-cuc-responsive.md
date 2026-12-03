# Tài liệu: thị giác, typography, màu, bố cục, responsive

> Người nghiên cứu: phạm vi "thiết kế thị giác, typography, màu, bố cục, lưới, responsive". Ngày đọc: 2026-11-27.
> Bậc: A = W3C/WCAG · B = nghiên cứu có đo · C = hướng dẫn chính thức design system lớn · D = quy ước ≥3 nguồn · E = một nguồn / ý kiến.
> Nhánh: chung · web-app · marketing.
> Ghi chú truy cập: m3.material.io là trang JS-render, mọi URL con trả 404 khi đọc máy → số M3 lấy từ bản công khai tương đương (developer.android.com, api.flutter.dev, mã nguồn material-color-utilities và androidx). Refactoring UI: sách trả phí, chỉ đọc được trang chủ + bài "Building your color palette"; số khác lấy từ ghi chép thứ cấp (đánh dấu "thứ cấp"). book.webtypography.net không có nội dung tự do → dùng bản web cũ cùng tác giả (webtypography.net, Richard Rutter). universalprinciplesofdesign.com không công khai nội dung nguyên tắc → chỉ ghi nhận Fitts. m2.material.io trống khi đọc máy → số dark theme lấy từ codelab chính thức của Google.

## Tóm tắt

- Chữ thân: web 15–25px (Butterick), 14–16px (NN/g); line-height 1.2–1.45 (Butterick) nhưng WCAG đòi chịu được 1.5 và chữ có dấu (tiếng Việt) cần rộng hơn → lõi đặt **1.5–1.6 cho đoạn văn tiếng Việt**, 1.4 cho nhãn một dòng.
- Độ dài dòng: 45–75 ký tự, lý tưởng 66 (Bringhurst/Rutter, web.dev); trần 80 (WCAG AAA). Dùng `max-inline-size: 66ch`, không dùng px.
- Phân cấp: ≤3 cỡ chữ chính trên một màn, ≤2 phần tử lớn (NN/g); kiểm bằng "squint test" (làm mờ 5–10px).
- Khoảng cách: thang cố định dựa bội 4/8 (Atlassian, Carbon, Canva, Refactoring UI); hai bậc liền kề cách nhau ≥ ~25%.
- Màu theo **vai trò** (M3: primary/on-primary/container/surface-container…/outline), mỗi màu một dải 9–13 sắc độ định sẵn; dark theme không đảo ngược mà đổi tông (primary tông 40 → 80; surface 98 → 6), mặt cao hơn sáng hơn.
- Responsive: breakpoint theo **nội dung** (web.dev); khung tham chiếu M3: <600 · 600–839 · 840–1199 · 1200–1599 · ≥1600; số pane 1/1/2/3/3, khe giữa pane 24; component dùng container query, trang dùng media query; phải reflow ở 320 CSS px (WCAG 1.4.10).
- Mật độ web-app: hàng bảng 24/32/40/48/64px (Carbon); mỗi bậc density −4px, tối đa −5 (Angular Material), cảnh báo trợ năng khi <0.

## Luật kiểm được

| Chương | Luật | Số đo / ngưỡng | Nhánh | Bậc | Nguồn (URL) |
|---|---|---|---|---|---|
| 05-noi-dung | Cỡ chữ thân trên web | 15–25px; khi giảm cỡ phải giảm cả line-height và độ dài dòng | marketing | E | https://practicaltypography.com/point-size.html |
| 05-noi-dung | Cỡ chữ thân / tiêu đề phụ / tiêu đề | body 14–16px · subheader 18–22px · header ≤32px | chung | C | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ |
| 05-noi-dung | Line-height đoạn văn (Latin) | 120–145% cỡ chữ; viết không đơn vị (1.2–1.45) | chung | E | https://practicaltypography.com/line-spacing.html |
| 05-noi-dung | Line-height không đơn vị, theo độ dài dòng | 1.5 chung; 1.65 cho article 66ch; 2 cho khối ngắn 45ch; không dùng px | chung | C | https://web.dev/learn/design/typography |
| 09-tro-nang | Chịu được ghi đè khoảng cách chữ | line-height ≥1.5×, sau đoạn ≥2×, letter ≥0.12em, word ≥0.16em mà không mất/chồng nội dung | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html |
| 09-tro-nang | Trình bày đoạn (AAA) | dòng ≤80 ký tự (CJK ≤40); line spacing ≥1.5; khoảng đoạn ≥1.5× line spacing; không căn đều hai bên; phóng 200% không cuộn ngang | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html |
| 05-noi-dung | Độ dài dòng một cột | 45–75 ký tự, lý tưởng 66; nhiều cột 40–50 | chung | D | http://webtypography.net/2.1.2 · https://web.dev/learn/design/typography |
| 05-noi-dung | Độ dài dòng (Butterick) | trung bình 45–90 ký tự kể cả dấu cách; "alphabet test" 2–3 bảng chữ/dòng | chung | E | https://practicaltypography.com/line-length.html |
| 03-bo-cuc | Giới hạn dòng bằng ch/em, không px | `max-inline-size: 66ch` (≈33em) để dòng giữ nguyên khi người dùng đổi cỡ chữ | chung | C | https://web.dev/learn/design/typography · http://webtypography.net/2.1.2 |
| 05-noi-dung | Đơn vị cỡ chữ & khoảng cách | dùng rem/ch, không px cố định cho font-size/độ dài dòng/khoảng cách | chung | C | https://web.dev/learn/design/typography |
| 05-noi-dung | Chữ co giãn (fluid) | `clamp(min, rem + vw, max)`; không dùng vw đơn thuần (chặn phóng chữ) | marketing | C | https://web.dev/learn/design/typography |
| 05-noi-dung | Số cấp tiêu đề | ≤3 cấp, tốt nhất 2 | chung | E | https://practicaltypography.com/headings.html |
| 05-noi-dung | Tiêu đề: nhấn bằng khoảng trống, không IN HOA, không gạch chân, không căn giữa; tắt ngắt từ | tăng cỡ nhỏ nhất thấy được; bold thay italic, không cả hai | chung | E | https://practicaltypography.com/headings.html |
| 05-noi-dung | IN HOA chỉ cho < 1 dòng; giãn chữ khi IN HOA | +5–12% letterspacing (≈0.05em) | chung | D | https://practicaltypography.com/summary-of-key-rules.html · https://rjseymour66.github.io/webdev/refactoring-ui/ (thứ cấp) |
| 05-noi-dung | Đậm/nghiêng | dùng ít nhất có thể, không bao giờ cùng lúc; không gạch chân trừ link | chung | E | https://practicaltypography.com/summary-of-key-rules.html |
| 05-noi-dung | Khoảng giữa đoạn | thụt đầu dòng 1–4× cỡ chữ HOẶC cách đoạn 4–10pt, không dùng cả hai; căn giữa dùng hạn chế | chung | E | https://practicaltypography.com/summary-of-key-rules.html |
| 03-bo-cuc | Nhịp dọc | lấy line-height thân làm đơn vị; margin khối = bội số của nó (vd p: line-height 1.5, margin 1.5em) | marketing | E | http://webtypography.net/2.2.2 |
| 05-noi-dung | Thang cỡ chữ hữu hạn | ít cỡ, quãng liên quan; ví dụ 12/14/16/18/24/36 | chung | D | http://webtypography.net/3.1.1 · https://rjseymour66.github.io/webdev/refactoring-ui/ (thứ cấp) · https://developer.android.com/develop/ui/compose/designsystems/material3 |
| 04-thanh-phan | Không cần đủ 15 kiểu chữ M3 | chọn bộ rút gọn (vd 5 cỡ) | web-app | C | https://developer.android.com/develop/ui/compose/designsystems/material3 |
| 03-bo-cuc | Phân cấp: số cỡ chữ & phần tử lớn | ≤3 cỡ (S/M/L); ≤2 phần tử lớn/màn; phần quan trọng nhất to nhất | chung | C | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ |
| 06-mau-token | Số màu trong thiết kế đơn giản | 2 màu chính + 2 phụ; thiết kế phức tạp ≤3 biến thể tương phản; đỏ dành cho lỗi/cảnh báo | chung | C | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ |
| 11-cham-diem | Squint test | làm mờ 5–10px: nhóm & điểm nhấn phải đúng ý; 20px lộ tiêu điểm ngoài ý muốn | chung | C | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ |
| 11-cham-diem | Kiểm phân cấp bằng nội dung thật | ảnh màu mạnh có thể chiếm tiêu điểm dù là phụ | chung | C | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ |
| 03-bo-cuc | Nhóm bằng khoảng trống trước, khung sau | dùng container chỉ khi khoảng trống không đủ; tiêu đề gần nội dung của nó | chung | C | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ |
| 14-chong-slop | Ít viền | thay viền bằng bóng, nền tương phản, hoặc tăng khoảng cách | chung | E | https://www.refactoringui.com/ |
| 14-chong-slop | Không dùng chữ xám trên nền màu | chỉnh hue/độ sáng về gần màu nền (thường gần trắng) thay vì xám | chung | E | https://www.refactoringui.com/ (mục lục) · https://rjseymour66.github.io/webdev/refactoring-ui/ (thứ cấp) |
| 14-chong-slop | Không kéo giãn nội dung đầy màn hình | dùng max-width, cho co lại trên màn hẹp | chung | E | https://www.refactoringui.com/ · https://rjseymour66.github.io/webdev/refactoring-ui/ |
| 03-bo-cuc | Bắt đầu thừa khoảng trống rồi thu lại; tránh khoảng mơ hồ | khoảng trong nhóm < khoảng giữa nhóm | chung | E | https://www.refactoringui.com/ |
| 06-mau-token | Thang khoảng cách cố định | bội 4/8; hai bậc liền kề cách ≥ ~25%; tránh giá trị ngoài thang | chung | D | https://atlassian.design/foundations/spacing · https://carbondesignsystem.com/elements/spacing/overview/ · https://rjseymour66.github.io/webdev/refactoring-ui/ |
| 06-mau-token | Thang khoảng cách không đổi theo màn; đổi bậc theo breakpoint | vd 16px ở 1440 → 8px ở 768 | chung | C | https://carbondesignsystem.com/elements/spacing/overview/ |
| 03-bo-cuc | Khoảng giữa phần tử danh sách > line-height của mỗi mục | — | chung | E | https://rjseymour66.github.io/webdev/refactoring-ui/ (thứ cấp) |
| 06-mau-token | Bảng màu định sẵn, không lighten()/darken() khi chạy | 9 sắc độ 100–900, gốc 500; xám 8–10 sắc; primary 5–10; accent tới ~10 màu | chung | E | https://www.refactoringui.com/previews/building-your-color-palette |
| 06-mau-token | Thứ tự chọn sắc độ | chọn 500 (nền nút) → 900 (chữ) & 100 (nền nhạt) → 700, 300 → còn lại; xám tối nhất ≠ đen thuần | chung | E | https://www.refactoringui.com/previews/building-your-color-palette |
| 06-mau-token | Màu theo vai trò, mỗi vai trò có cặp "on-" | primary↔on-primary, primary-container↔on-primary-container; surface dùng on-surface / on-surface-variant | chung | C | https://raw.githubusercontent.com/material-components/material-web/main/docs/theming/color.md · https://developer.android.com/develop/ui/compose/designsystems/material3 |
| 06-mau-token | Không ghép màu ngoài cặp vai trò | vd tertiary-container + chữ primary-container = tương phản kém | chung | C | https://developer.android.com/develop/ui/compose/designsystems/material3 |
| 06-mau-token | Đặt tên token theo vai trò, không theo màu | `--accent-color`, không `--highlight-yellow` | chung | C | https://web.dev/articles/prefers-color-scheme |
| 06-mau-token | Tông theo vai trò (M3, light/dark) | primary 40/80 · on-primary 100/20 · container 90/30 · on-container 10/90 · outline 50/60 · outline-variant 80/30 · inverse-surface 20/90 | chung | C | https://raw.githubusercontent.com/material-foundation/material-color-utilities/main/typescript/scheme/scheme.ts |
| 06-mau-token | Bậc mặt nền (surface containers) | light: lowest 100 · low 96 · base 94 · high 92 · highest 90 · surface 98 · dim 87; dark: 4 · 10 · 12 · 17 · 22 · surface 6 · bright 24 | chung | C | https://raw.githubusercontent.com/material-foundation/material-color-utilities/main/typescript/dynamiccolor/color_spec_2021.ts |
| 06-mau-token | Đích tương phản theo vai trò (M3 chuẩn) | on-surface 7:1 · on-surface-variant 4.5:1 · primary 4.5:1 · on-primary 7:1 · outline 3:1 · outline-variant ~1:1 (chỉ trang trí) | chung | C | https://raw.githubusercontent.com/material-foundation/material-color-utilities/main/typescript/dynamiccolor/color_spec_2021.ts |
| 09-tro-nang | Tương phản chữ | ≥4.5:1 (chữ thường), ≥3:1 (chữ lớn ≥18.66px đậm / 24px) | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html |
| 09-tro-nang | Tương phản thành phần không phải chữ (viền ô nhập, icon, focus) | ≥3:1 → viền ô nhập dùng `outline` (3:1), không dùng `outline-variant` | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html |
| 06-mau-token | Không dựa riêng vào màu để mang nghĩa | thêm icon/nhãn | chung | A | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ · https://www.refactoringui.com/ |
| 06-mau-token | Dark theme: khai báo `color-scheme` | `:root{color-scheme: light dark}` để form/thanh cuộn đổi theo | chung | C | https://web.dev/articles/prefers-color-scheme · https://web.dev/learn/design/theming |
| 06-mau-token | Dark theme: chỉ đổi custom property trong `prefers-color-scheme` | selector khác giữ nguyên | chung | C | https://web.dev/learn/design/theming |
| 06-mau-token | Dark theme: không trắng thuần cho chữ | vd rgb(250,250,250); chữ trắng nhấn 87% / vừa 60% / tắt 38% | chung | C | https://web.dev/articles/prefers-color-scheme · https://codelabs.developers.google.com/codelabs/design-material-darktheme/ |
| 06-mau-token | Dark theme: nền nền tảng xám rất tối, không đen thuần | #121212 (M2) / tông 6 (M3 surface) | chung | C | https://codelabs.developers.google.com/codelabs/design-material-darktheme/ · color_spec_2021.ts (trên) |
| 06-mau-token | Dark theme: màu bão hoà "rung" trên nền tối | dùng tông nhạt hơn (M3 primary tông 80); brand/accent-color dịu hơn | chung | C | https://codelabs.developers.google.com/codelabs/design-material-darktheme/ · https://web.dev/learn/design/theming |
| 06-mau-token | Dark theme: mặt cao hơn = sáng hơn | M3 tonal elevation; Atlassian surface raised/overlay sáng dần | chung | D | https://developer.android.com/develop/ui/compose/designsystems/material3 · https://atlassian.design/foundations/elevation · codelab dark theme (trên) |
| 06-mau-token | Dark theme: ảnh | dịu ảnh `brightness(.8) contrast(1.2)` hoặc `grayscale(50%)`; đổi ảnh bằng `<picture>` + media dark; SVG dùng currentColor | chung | C | https://web.dev/learn/design/theming · https://web.dev/articles/prefers-color-scheme |
| 06-mau-token | `theme-color` theo scheme | `<meta name="theme-color" media="(prefers-color-scheme: dark)">`; đổi bằng JS phải nhẹ nhàng | chung | C | https://web.dev/learn/design/theming |
| 04-thanh-phan | Độ cao (elevation) có giới hạn | 6 mức 0…+5; phần tử nghỉ 0–+3; +4/+5 chỉ cho hover/kéo | chung | C | https://raw.githubusercontent.com/material-components/material-web/main/docs/components/elevation.md |
| 04-thanh-phan | Bốn tầng mặt | sunken · default · raised (một tiêu điểm) · overlay (modal, dropdown, menu); cặp surface+shadow luôn đi cùng | web-app | C | https://atlassian.design/foundations/elevation |
| 04-thanh-phan | Bóng: một nguồn sáng, lệch y dương, x≈0; bóng hai lớp | — | chung | E | https://www.refactoringui.com/ · https://rjseymour66.github.io/webdev/refactoring-ui/ (thứ cấp) |
| 04-thanh-phan | Thang bo góc | 4 · 8 · 12 · 16 · 24 (+0 và tròn đầy) | chung | C | https://developer.android.com/develop/ui/compose/designsystems/material3 |
| 03-bo-cuc | Breakpoint theo nội dung, không theo thiết bị | đặt điểm gãy nơi dòng chữ quá dài/bố cục vỡ; text-heavy dùng em | chung | C | https://web.dev/learn/design/media-queries |
| 03-bo-cuc | Window size class (khung tham chiếu) | compact <600 · medium 600–839 · expanded 840–1199 · large 1200–1599 · XL ≥1600 (dp ≈ CSS px) | chung | C | https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes |
| 03-bo-cuc | Size class là của **cửa sổ**, không phải thiết bị; đổi khi đang chạy | không viết logic isTablet; ưu tiên chiều rộng, xét chiều cao khi compact height (<480) | chung | C | https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes |
| 03-bo-cuc | Số pane & khe pane | compact 1 · medium 1 · expanded 2 · large/XL 3; khe giữa pane 24 (0 khi 1 pane) | web-app | C | https://raw.githubusercontent.com/androidx/androidx/androidx-main/compose/material3/adaptive/adaptive-layout/src/commonMain/kotlin/androidx/compose/material3/adaptive/layout/PaneScaffoldDirective.kt |
| 01-khung-dieu-huong | Điều hướng theo cỡ | compact: thanh đáy (≤5 đích); medium: rail; medium-lớn/expanded+: drawer cố định | web-app | C | https://developer.android.com/develop/ui/compose/designsystems/material3 · https://developer.android.com/codelabs/adaptive-material-guidance |
| 02-khuon-trang | Lề cửa sổ | 16 (compact) · 24 (medium trở lên) | chung | C (thứ cấp) | https://experience.sap.com/fiori-design-android/2024/10 (trích lưới M3; trang M3 gốc không đọc được) |
| 02-khuon-trang | Lưới 2x Carbon | 320/4 cột/lề 0 · 672/8/16 · 1056/16/16 · 1312/16/16 · 1584/16/24; tổng gutter 32 | web-app | C | https://carbondesignsystem.com/elements/2x-grid/overview/ |
| 03-bo-cuc | Lưới 12 cột cho bố cục expanded; dòng thân ≤60 ký tự | — | chung | C | https://developer.android.com/codelabs/adaptive-material-guidance |
| 03-bo-cuc | Thiết kế expanded trước, rồi medium | khi đã có compact | web-app | C | https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes |
| 09-tro-nang | Reflow | nội dung cuộn dọc dùng được ở rộng 320 CSS px (=1280 @400%), cuộn ngang ở cao 256px; ngoại lệ: bảng dữ liệu, bản đồ, toolbar cố định — nhưng tiêu đề/tìm/phân trang quanh bảng vẫn phải reflow | chung | A | https://www.w3.org/WAI/WCAG22/Understanding/reflow.html |
| 03-bo-cuc | Bố cục trang: media query; component: container query | `container-type: inline-size`; `@container (min-width: 25em)` | chung | C | https://web.dev/learn/design/micro-layouts |
| 03-bo-cuc | Lưới thẻ không cần media query | `repeat(auto-fill, minmax(15em, 1fr))` + gap 1em; dùng grid khi cần thẳng hàng hai chiều, flex khi một chiều | chung | C | https://web.dev/learn/design/macro-layouts |
| 03-bo-cuc | Thứ tự nguồn một cột phải hợp lý trước khi lên bố cục | màn hẹp nhận đúng thứ tự HTML | chung | C | https://web.dev/learn/design/macro-layouts |
| 03-bo-cuc | Thuộc tính logic | margin-inline / padding-block / inline-size / text-align:end thay left/right | chung | C | https://web.dev/learn/css/logical-properties · https://web.dev/learn/design/internationalization |
| 05-noi-dung | i18n: `lang` trên html và phần tử đổi ngôn ngữ; không nhúng chữ vào ảnh; tránh cột hẹp | `<html lang="vi">` | chung | C | https://web.dev/learn/design/internationalization |
| 05-noi-dung | i18n: line-height đủ cho dấu; phông đủ dải ký tự | — | chung | C | https://web.dev/learn/design/internationalization |
| 05-noi-dung | Tiếng Việt: dấu chồng không được va chạm dòng trên; hoa có dấu cần bộ dấu `.case` thấp/dẹt hơn → chọn phông đã xử lý | kiểm "tưởng tượng", "trước", hoa có dấu chồng | chung | E | https://www.vietnamesetypography.com/design-challenges/ · https://googlefonts.github.io/gf-guide/diacritics.html |
| 05-noi-dung | Tiếng Việt: phông nên/tránh | nên: Noto Serif, Source Sans, IBM Plex Sans; tránh Palatino, Arial (dấu hoa méo); kiểm cả trọng lượng đậm | chung | E | https://www.vietnamesetypography.com/design-challenges/ |
| 10-hieu-nang | Phông web | `font-display: swap`; preload woff2 (kèm crossorigin); `size-adjust` giảm CLS | chung | C | https://web.dev/learn/design/typography |
| 10-hieu-nang | Google Fonts subset | trình duyệt hỗ trợ unicode-range tự lấy subset (gồm vietnamese) → không cần `subset=`; `display=swap`; `text=` cho chữ logo (giảm ~90%) | chung | C | https://developers.google.com/fonts/docs/getting_started |
| 10-hieu-nang | Ảnh responsive | `max-inline-size:100%; block-size:auto`; luôn có width/height; `loading=lazy` dưới màn đầu; `fetchpriority=high` chỉ cho ảnh LCP; srcset w + sizes | chung | C | https://web.dev/learn/design/responsive-images |
| 04-thanh-phan | Bảng: cố định hàng tiêu đề & cột đầu khi bảng to hơn màn; cột đầu là định danh đọc được; zebra/viền nhạt/hover hàng | — | web-app | C | https://www.nngroup.com/articles/data-tables/ |
| 04-thanh-phan | Cỡ hàng bảng | xs 24 · sm 32 · md 40 · lg 48 · xl 64 (xl chỉ khi 2 dòng/hàng); hàng tiêu đề cột = cỡ hàng; phân trang cao = hàng | web-app | C | https://carbondesignsystem.com/components/data-table/style/ |
| 04-thanh-phan | Chữ bảng | tiêu đề bảng 20px · tiêu đề cột 14px/600 · ô 14px/400; khoảng cột 16px | web-app | C | https://carbondesignsystem.com/components/data-table/style/ |
| 04-thanh-phan | Thang density | 0 → −5, mỗi bậc −4px; không áp cho popup (date picker); <0 giảm trợ năng | web-app | C | https://raw.githubusercontent.com/angular/components/main/guides/theming.md |
| 04-thanh-phan | Khoảng giữa control (desktop) | nút↔nút 8 · control↔header 8 · control↔nhãn 12 · vùng nội dung 12 · mép mặt↔chữ 16 | web-app | C | https://learn.microsoft.com/en-us/windows/apps/design/basics/content-basics |
| 12-quy-trinh | Bắt đầu từ tính năng, không từ bố cục; chọn "tính cách"; giới hạn lựa chọn | — | chung | E | https://www.refactoringui.com/ |
| 04-thanh-phan | Fitts: thời gian chạm phụ thuộc kích thước & khoảng cách mục tiêu | — | chung | B | https://universalprinciplesofdesign.com/ |

## Đề xuất số đo nền cho lõi

### 1. Thang khoảng cách (token `space-*`)

Đề xuất: **0 · 2 · 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 128**px (viết bằng rem: 0.125 … 8rem).
- Trùng gần hết với Atlassian (0–80, gốc 8) https://atlassian.design/foundations/spacing, Carbon (2–160) https://carbondesignsystem.com/elements/spacing/overview/, Canva 4–96 (qua tìm kiếm), Refactoring UI 0.25–48rem (thứ cấp) https://rjseymour66.github.io/webdev/refactoring-ui/ → bậc D.
- Quy tắc ≥25% giữa hai bậc liền kề: chỗ 16→20 (25%) là sát ngưỡng; 2 và 20 là bậc "tinh chỉnh", không dùng cho bố cục.
- Phân vùng dùng (theo Atlassian): **0–8 trong component** (icon↔chữ, padding ô bảng, padding input) · **12–24 component lớn / thẻ** · **32–80 bố cục trang & giữa section**. Marketing dùng thêm 96–128 cho khoảng section dọc (E — suy từ Carbon 96/160).
- Không đổi giá trị token theo màn; đổi **bậc** dùng theo breakpoint (Carbon).

### 2. Thang cỡ chữ

**Web-app dày dữ liệu (gốc 14px)** — dựa M3 (developer.android.com/…/material3, api.flutter.dev TextTheme), Carbon bảng, NN/g:

| Token | px / line-height | Dùng | Nguồn |
|---|---|---|---|
| caption | 12 / 16 (tiếng Việt: 12/18) | chú thích, nhãn trục, badge | M3 bodySmall/labelMedium |
| body-sm | 13 / 18 (E) | ô bảng compact | suy diễn (không nguồn trực tiếp) |
| body | 14 / 20 (tiếng Việt văn nhiều dòng: 14/22) | ô bảng, form, menu | M3 bodyMedium, Carbon body-compact-01 |
| body-lg | 16 / 24 | đoạn đọc trong app, mô tả | M3 bodyLarge |
| title-sm | 16 / 24, 500–600 | tiêu đề thẻ, nhóm | M3 titleMedium |
| title | 20 / 28 (hoặc 22/28) | tiêu đề bảng/panel | Carbon heading-03 20px, M3 titleLarge 22/28 |
| headline | 24 / 32 | tiêu đề trang | M3 headlineSmall |
| headline-lg | 28–32 / 36–40 | số KPI, tiêu đề màn lớn | M3 headlineMedium/Large; NN/g header ≤32 |

→ Một màn web-app nên chỉ dùng **3 cỡ chính** (vd 14 · 16 · 24) + caption (NN/g ≤3 cỡ; Android: chọn bộ ~5 kiểu).

**Marketing (gốc 16–18px)** — dựa Butterick 15–25px, Refactoring UI 12–72 (thứ cấp), web.dev clamp:

| Token | px | Ghi chú |
|---|---|---|
| body | 16–18 (clamp(1rem, 0.95rem + 0.25vw, 1.125rem)) | Butterick ≥15px; Medium ≈18px trong cột 680px |
| lead | 20–22 | đoạn mở đầu |
| h3 | 24 | |
| h2 | 30–36 | |
| h1 / hero | 48–60 (clamp(2.25rem, 1.5rem + 3vw, 3.75rem)) | M3 display 45/52–57/64; Refactoring 48/60/72 |

Thang tay (12·14·16·18·20·24·30·36·48·60·72) được ưu tiên hơn modular scale cho UI vì modular cho số lẻ (Refactoring UI, thứ cấp); với marketing nhiều chữ có thể dùng tỉ lệ cổ điển 16→18→24→36 (webtypography.net/3.1.1).

### 3. Độ dài dòng & max-width nội dung

- Đoạn đọc: **`max-inline-size: 66ch`** (≈ 600–700px ở 16–18px) — web.dev, Rutter; trần **80ch** (WCAG 1.4.8); Material codelab ≤60 ký tự thân.
- Nhiều cột / thẻ hẹp: 40–50 ký tự (Rutter).
- Form một cột web-app: 40–60ch cho khối form (E — suy từ quy tắc độ dài dòng, không có nguồn đo riêng trong phạm vi này).
- Khung app: full-bleed cho shell + bảng; vùng nội dung đọc (trang chi tiết, cài đặt) giới hạn ~ 720–960px (E). Lưới Carbon dừng tăng cột ở 1584px; marketing đặt container tối đa ~1200–1440px + lề (E, quy ước phổ biến; không có nguồn chính thức nào đọc được nêu một số cố định).

### 4. Line-height (kể cả tiếng Việt)

| Ngữ cảnh | Latin | Tiếng Việt (đề xuất lõi) | Nguồn / bậc |
|---|---|---|---|
| Đoạn văn thân | 1.4–1.5 | **1.5–1.65** | Butterick 1.2–1.45 (E); web.dev 1.5/1.65 (C); WCAG 1.4.8 ≥1.5 (A, AAA); web.dev i18n "đủ chỗ cho dấu" (C) |
| Nhãn / ô bảng một dòng | 1.25–1.43 (14/20) | **≥1.4**, không `overflow:hidden` theo chiều dọc với chiều cao cứng | M3 14/20 (C); tiếng Việt: E |
| Tiêu đề lớn ≥32px | 1.1–1.25 | **1.2–1.3** (hoa có dấu chồng: Ổ, Ẫ, Ậ) | Refactoring "chữ lớn gần 1" (thứ cấp); Google Fonts `.case` marks (E) |
| Khối trích dẫn ngắn | 2 | 2 | web.dev |

- Luôn viết **không đơn vị** (practicaltypography, web.dev).
- Kiểm thật bằng chuỗi: "Tưởng tượng TRƯỚC ỔN ĐỊNH Ẫm Ậy Ước" ở mọi trọng lượng đang dùng; kiểm không cắt dấu trong nút/chip/hàng bảng có chiều cao cố định (vietnamesetypography.com, E).
- WCAG thử nghiệm cho thấy tăng line-height không làm tách dấu khỏi chữ → không có lý do thẩm mỹ để giữ line-height chật (https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html).
- Phông: chọn phông có subset `vietnamese` thật và dấu hoa đã thiết kế riêng; tránh Arial/Palatino; kiểm trọng lượng đen (Roboto Black có dấu lệch) — vietnamesetypography.com (E).

### 5. Breakpoint / window class

Lõi dùng khung M3 (đơn vị CSS px ≈ dp), viết bằng em trong media query để theo cỡ chữ người dùng:

| Lớp | Rộng | ≈ em | Pane | Điều hướng web-app | Lề cửa sổ |
|---|---|---|---|---|---|
| compact | <600 | <37.5em | 1 | thanh đáy / menu ẩn | 16 |
| medium | 600–839 | 37.5–52.5em | 1 (+ danh sách/chi tiết dạng chồng) | rail | 24 |
| expanded | 840–1199 | 52.5–75em | 2, khe 24 | rail hoặc drawer | 24 |
| large | 1200–1599 | 75–100em | 2–3, khe 24 | drawer cố định | 24 |
| XL | ≥1600 | ≥100em | 3, khe 24 | drawer cố định | 24+ (giới hạn max-width) |

Nguồn: https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes (C) · PaneScaffoldDirective.kt (C) · lề 16/24 qua SAP Fiori trích M3 (C thứ cấp).
- Điểm phụ theo nội dung được phép (web.dev media-queries): vd gãy cột chữ khi dòng > 66ch.
- Bắt buộc kiểm ở **320px** (WCAG reflow, A) và **1280px** (= gốc của 400% zoom).
- Component (thẻ, media object, bộ lọc) dùng **container query** ~25em/40em, không đọc viewport (web.dev micro-layouts).

### 6. Lề & cột

- Web-app: lưới 12 cột ở expanded+ (codelab M3) hoặc 16 cột Carbon ở ≥1056; compact 4 cột, medium 8 cột (Carbon 2x grid).
- Gutter: 16 (Carbon padding cột 16 → tổng 32) hoặc 24 (M3 pane spacer). Đề xuất lõi: **gutter 24 web-app, 16 trên compact**; marketing 24–32 (E).
- "Không phải lúc nào cũng cần lưới" (Refactoring UI) → lưới cho bố cục trang; trong component dùng flex/grid tự do.

### 7. Hệ màu theo vai trò + dark mode

Bộ token tối thiểu (tên theo M3, ánh xạ CSS `--color-*`):
- **Nhấn**: `primary`, `on-primary`, `primary-container`, `on-primary-container` (+ secondary/tertiary nếu thương hiệu cần).
- **Trạng thái**: `error`/`on-error`/`error-container`/`on-error-container`; thêm `success`, `warning`, `info` cùng cấu trúc (M3 không có sẵn — gói thương hiệu bổ sung; Refactoring UI: đỏ/vàng/xanh lá cho phá huỷ/cảnh báo/tích cực).
- **Mặt**: `surface`, `surface-dim`, `surface-bright`, `surface-container-lowest…highest` (5 bậc), `on-surface`, `on-surface-variant`.
- **Viền**: `outline` (≥3:1 — viền ô nhập, focus), `outline-variant` (đường chia trang trí).
- **Đảo**: `inverse-surface`, `inverse-on-surface`, `inverse-primary` (toast/snackbar). `scrim` cho lớp phủ.

Tông light/dark (thang HCT 0–100) — material-color-utilities scheme.ts + color_spec_2021.ts (C):

| Vai trò | Light | Dark |
|---|---|---|
| primary / on-primary | 40 / 100 | 80 / 20 |
| primary-container / on- | 90 / 10 | 30 / 90 |
| surface | 98 | 6 |
| surface-container lowest·low·base·high·highest | 100·96·94·92·90 | 4·10·12·17·22 |
| on-surface / on-surface-variant | 10 / 30 | 90 / 80 |
| outline / outline-variant | 50 / 80 | 60 / 30 |

- Dải mỗi màu: 9 sắc độ 100–900 (Refactoring UI) hoặc 13 tông (M3: 0,10,20,30,40,50,60,70,80,90,95,99,100) — chọn một, định sẵn, không sinh lúc chạy.
- Xám: 8–10 sắc, có thể pha nhẹ hue thương hiệu (Refactoring UI "greys can be tinted"; E).
- Web-app: bề mặt phân tầng bằng surface-container (nền app = surface, panel = container-low, thẻ nổi = container-lowest hoặc high trong dark) thay vì viền dày.
- Dark: nền ~tông 6 (#121212-ish), chữ chính ~tông 90 (không #fff), nhấn = tông 80; mặt cao hơn sáng hơn; ảnh dịu `brightness(.8)`; khai báo `color-scheme`; `theme-color` theo media.
- Ba trạng thái theme: theo hệ thống (mặc định) · ép sáng · ép tối (chuẩn artifact-design của dự án; web.dev theming dùng prefers-color-scheme).

### 8. Độ cao / bóng

- Bốn tầng ngữ nghĩa (Atlassian, C): **sunken** (nền cột kanban) · **default** (trang) · **raised** (thẻ kéo được; một tiêu điểm) · **overlay** (menu, popover, dialog, toast). Thêm bóng **overflow** báo nội dung cuộn khuất.
- M3: 0…+5, nghỉ 0–+3, +4/+5 cho hover/kéo (C).
- Bóng hai lớp, nguồn sáng trên, x≈0 (Refactoring UI). Giá trị tham khảo (thứ cấp, rjseymour66): sm `0 1px 2px /5%` · md `0 4px 6px /7% + 0 2px 4px /5%` · lg `0 10px 15px /10% + 0 4px 6px /5%` · xl `0 20px 25px /10% + 0 10px 10px /4%` · 2xl `0 25px 50px /25%`. Lõi đề xuất ánh xạ: raised = sm/md, overlay = lg/xl, modal = xl/2xl.
- Dark: bóng khó thấy → dựa vào mặt sáng hơn (Atlassian; M3 tonal elevation).
- Bo góc: 4 (chip/ô nhập nhỏ) · 8 (nút, ô nhập) · 12 (thẻ) · 16 (dialog, sheet) · 24 (khối marketing) — M3 shape scale (C).

## Mật độ (density) cho web-app

| Mức | Hàng bảng | Cỡ chữ ô | Ô nhập / nút | Khi dùng | Nguồn |
|---|---|---|---|---|---|
| Compact | 32 (xs 24 chỉ cho bảng tra cứu cực dày) | 13–14 | 32 | sổ cái, tồn kho, log, bảng nhiều cột cho người dùng chuyên | Carbon sm/xs; Angular density −2 (−8px) |
| Default / comfortable | 40–48 | 14 | 36–40 | mặc định CRM/ERP | Carbon md/lg |
| Spacious | 64 | 14–16 | 48 | hàng 2 dòng (tên + phụ đề), trang hướng khách | Carbon xl |

- Hàng tiêu đề cột luôn cùng cỡ hàng; thanh phân trang cùng cao hàng; toolbar 48 đi với lg/xl, toolbar nhỏ đi với sm/xs (Carbon).
- Density là thang: 0 → −5, mỗi bậc −4px, dừng ở kích thước tối thiểu còn hiển thị mạch lạc; **không** áp cho popup/date picker; density <0 làm giảm trợ năng → cho người dùng tự chọn, mặc định 0 (Angular Material).
- Khoảng cột 16px, padding ngang tiêu đề bảng 16px (Carbon).
- Bảng to: cố định header + cột đầu, cột đầu là định danh người đọc được, cho ẩn/sắp xếp cột không cần kéo thả, hiện số cột đang ẩn (NN/g data tables).
- Trên màn chạm (pointer: coarse) không dùng compact dưới 40px cho mục tương tác (liên hệ nhóm trợ năng/WCAG 2.5.8 target ≥24px — ngoài phạm vi, chỉ ghi chú).

## Chỗ chưa chắc / ý kiến trái chiều

1. **Cỡ chữ thân**: Butterick 15–25px vs M3/Carbon 14px cho UI vs NN/g 14–16px. → Tách nhánh: web-app 14px (dữ liệu), 16px cho đoạn đọc; marketing ≥16–18px. Butterick viết cho văn bản đọc dài, không cho bảng.
2. **Line-height**: Butterick 1.2–1.45 vs web.dev 1.5–1.65 vs WCAG AAA ≥1.5 vs M3 14/20 (1.43). Với tiếng Việt chưa có nguồn chính thống có số; con số 1.5–1.6 chỉ từ trang công cụ lorem ipsum (yếu) + suy từ web.dev i18n → bậc E, cần kiểm thật bằng ảnh chụp.
3. **Độ dài dòng**: 45–75 (Bringhurst/Rutter) vs 45–90 (Butterick) vs ≤80 (WCAG AAA) vs ≤60 (codelab M3). Chọn 66ch làm mục tiêu, 80ch làm trần.
4. **Thang cỡ chữ**: modular scale cổ điển (Rutter) vs thang tay (Refactoring UI, thứ cấp) vs 15 vai trò cố định (M3). M3 tự nói không cần đủ 15 → lõi dùng thang tay rút gọn.
5. **Nhấn tiêu đề**: Butterick "tăng cỡ nhỏ nhất thấy được, nhấn bằng khoảng trống" vs Refactoring UI/NN/g "phân cấp rõ bằng cỡ + đậm + màu". Butterick nói về tài liệu; UI cần quét nhanh → dùng NN/g cho web-app, Butterick cho trang bài viết dài.
6. **Số màu**: NN/g "2 chính + 2 phụ" vs Refactoring UI "cần nhiều màu hơn bạn nghĩ" (xám 8–10, tới 10 accent). Không thật mâu thuẫn: NN/g nói màu *nhấn đang hiển thị*, Refactoring nói *kho sắc độ*. Lõi: kho đủ dải, mỗi màn ≤2 màu nhấn + màu trạng thái.
7. **Độ cao**: M3 ưu tiên tonal (màu) hơn bóng; Refactoring UI/Atlassian dùng bóng ở light và mặt sáng hơn ở dark. Lõi: light = bóng nhẹ + surface-container; dark = mặt sáng dần, bóng phụ.
8. **Viền**: Refactoring UI "dùng ít viền hơn" vs WCAG 1.4.11 cần ranh giới ≥3:1 cho ô nhập/control. → Bỏ viền trang trí, giữ viền chức năng (outline 3:1).
9. **Breakpoint**: web.dev "theo nội dung" vs M3/Carbon có bảng cố định (M3 600/840/1200/1600; Carbon 320/672/1056/1312/1584). Lõi lấy M3 làm token, cho phép điểm phụ theo nội dung và container query.
10. **Lề 16/24 & khe pane 24** của M3: chỉ xác minh được khe pane (mã androidx); lề 16/24 đến từ trang SAP trích M3 — chưa đọc được trang M3 gốc.
11. **Phông hệ thống**: Butterick khuyên tránh phông hệ thống/Arial; nhưng hiệu năng & dấu tiếng Việt khiến system stack (Segoe UI, SF, Roboto) là lựa chọn an toàn cho web-app; Arial bị vietnamesetypography.com chê dấu hoa. → Lõi: web-app được dùng system stack *trừ Arial làm phông đầu*; marketing dùng phông thương hiệu có subset vietnamese.
12. **Refactoring UI**: mọi số cụ thể (thang khoảng cách rem, type scale 12–72, bóng, 60-30-10) là **thứ cấp** (ghi chép rjseymour66); chỉ "9 sắc độ / 8–10 xám / không lighten()" là đọc từ bài gốc của tác giả. "60-30-10" không tìm thấy trong bài gốc → không đưa vào lõi.
13. **Universal Principles of Design**: trang công khai không có nội dung nguyên tắc thị giác (alignment, proximity…) → không trích được; nếu cần, lấy Gestalt từ nguồn khác (nhóm IA/tương tác).
14. **Density M3**: trang density của Material (m2/m3) không đọc được; con số −4px/bậc lấy từ Angular Material (thực thi chính thức của Google) → bậc C nhưng là bản code, không phải guideline.
