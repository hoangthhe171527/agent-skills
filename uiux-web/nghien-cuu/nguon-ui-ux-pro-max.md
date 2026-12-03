# Nguồn: ui-ux-pro-max

Phạm vi đã đọc:
- Bản skill `C:\Users\My laptop\.claude\skills\ui-ux-pro-max\` (mới hơn, sửa 2026-10-29; dữ liệu verifiedAt 2026-08-26). Gồm SKILL.md, references/quick-reference.md, references/pro-rules.md, scripts/*.py, data/*.csv.
- Bản plugin `C:\Users\My laptop\.claude\plugins\cache\ui-ux-pro-max-skill\ui-ux-pro-max\2.13.0\.claude\skills\` (23 MB). Skill con `ui-ux-pro-max` gần như trùng bản skill, cũ hơn vài file. Đã đọc thêm design-system, ui-styling, brand. Lướt qua design (logo/CIP/icon bằng Gemini), banner-design, slides: không có luật UI web chung.

## Tóm tắt nguồn

- Triết lý: một "cơ sở tri thức tra cứu được" chứ không phải một gu thẩm mỹ. Có 119 luật UX (`ux-guidelines.csv`), 25 loại biểu đồ, 22 stack, 192 hồ sơ ngành, kèm script BM25 (`search.py`) và bộ sinh design system (`--design-system`, có ba núm variance/motion/density).
- Điểm mạnh nhất: **phần luật UX và biểu đồ có bằng chứng**. Mỗi luật ghi nguồn (WCAG 2.2, Apple HIG, Material, Core Web Vitals), có Do/Don't và code mẫu. Nguồn cập nhật WCAG 2.2 rất đầy đủ: 2.4.11 Focus Not Obscured, 2.4.13 Focus Appearance, 2.5.7 Dragging, 2.5.8 Target Size 24px, 3.2.6 Consistent Help, 3.3.7 Redundant Entry, 3.3.8 Accessible Auth. Luật về chữ dài, chip, badge thì hiếm nguồn nào có.
- Điểm yếu: **dữ liệu style, ngành, bảng màu phần lớn là gu**, đôi khi phản a11y (Healthcare → Neumorphism, Financial Dashboard → mặc định nền tối, SaaS → Glassmorphism). `--design-system` với truy vấn "CRM B2B inventory ERP" trả về **khuôn landing** ("Trust & Authority + Conversion", có carousel logo), tức là định tuyến sai cho UI sản phẩm.
- Thiên về mobile ở nhiều chỗ: 44pt, safe-area, haptic, bottom-nav. Với web phải dùng **24×24 CSS px (WCAG 2.5.8)** làm sàn và 44px khi màn là cảm ứng. Bản thân nguồn đã tách rõ hai ngưỡng này.
- Độ tin cậy: luật UX và biểu đồ ở mức cao. Spec component của design-system ở mức trung bình (về cơ bản là mặc định shadcn/Tailwind). Style/ngành/màu ở mức thấp, chỉ dùng làm gợi ý.

## Luật kiểm được theo chương

Ký hiệu độ mạnh: **cứng** = WCAG/chuẩn nền tảng, vi phạm là lỗi; **khuyên** = thực hành tốt có lý do; **gu** = chọn lựa thẩm mỹ.

### 01-khung-dieu-huong

| Chương | Luật (kiểm được) | Số đo | Lý do / nguồn | Độ mạnh |
|---|---|---|---|---|
| 01 | Mục đang ở phải được tô nổi trên menu bằng màu, độ đậm hoặc vạch chỉ báo, không chỉ bằng màu | — | HIG/MD `nav-state-active` | cứng |
| 01 | Mục điều hướng phải có cả icon lẫn nhãn chữ; không làm thanh điều hướng chỉ có icon (rail thu gọn thì phải có tooltip + aria-label) | — | MD `nav-label-icon` | khuyên |
| 01 | Màn ≥1024px dùng sidebar; màn hẹp dùng top/bottom nav | ≥1024px | Material Adaptive | khuyên |
| 01 | Không trộn Tab + Sidebar + Bottom nav ở **cùng một cấp** phân cấp | — | `avoid-mixed-patterns` | khuyên |
| 01 | Vị trí điều hướng giữ nguyên trên mọi trang, không đổi theo loại trang | — | `navigation-consistency` | cứng |
| 01 | Breadcrumb bắt buộc khi phân cấp sâu từ 3 tầng; không dùng cho site phẳng | ≥3 tầng | MD `breadcrumb-web` | khuyên |
| 01 | Mọi màn chính có URL riêng (deep link); trạng thái lọc, tab, trang hiện tại phản ánh lên query param | — | `deep-linking` | cứng |
| 01 | Bấm Back khôi phục vị trí cuộn, bộ lọc và dữ liệu đã nhập; không tự nhảy về trang chủ hay reset stack | — | `state-preservation`, `back-stack-integrity` | cứng |
| 01 | Không dùng `location.replace()` cho điều hướng thường vì nó phá nút Back | — | ux #4 | cứng |
| 01 | Thao tác nguy hiểm (xoá tài khoản, đăng xuất) tách riêng cả về hình lẫn vị trí khỏi các mục điều hướng thường | — | `destructive-nav-separation` | khuyên |
| 01 | Mục không khả dụng (không quyền) thì giải thích lý do thay vì ẩn lặng lẽ (hoặc ẩn hẳn có chủ đích, nhưng nhất quán) | — | MD `empty-nav-state` | khuyên |
| 01 | Không dùng modal cho luồng điều hướng chính | — | HIG `modal-vs-navigation` | khuyên |
| 01 | Sau khi chuyển route trong SPA, chuyển focus về vùng `main` (hoặc h1) cho người dùng screen reader | — | WCAG `focus-on-route-change` | cứng |
| 01 | Có skip link "Bỏ qua tới nội dung chính", ẩn bằng sr-only và hiện khi focus | — | WCAG 2.4.1 | cứng |
| 01 | Header dính không được che control đang focus: đặt `scroll-padding-top: var(--header-height)` | = chiều cao header | WCAG 2.4.11 | cứng |
| 01 | Badge trên mục menu chỉ dùng cho chưa đọc/đang chờ, và xoá sau khi người dùng vào xem | — | HIG/MD `tab-badge` | khuyên |
| 01 | Hành động vượt chỗ thì gom vào menu "Thêm" (overflow) thay vì nhồi | — | MD `overflow-menu` | khuyên |
| 01 | Command palette: gõ để lọc, ↑↓ để chọn, Enter để chạy, Esc để đóng; nhóm kết quả có heading (`CommandGroup heading`) | — | shadcn Command | khuyên |
| 01 | Chỗ trợ giúp (help, chat hỗ trợ) lặp lại trên nhiều trang phải giữ cùng thứ tự tương đối | — | WCAG 3.2.6 | cứng |

### 02-khuon-trang

| Chương | Luật | Số đo | Lý do / nguồn | Độ mạnh |
|---|---|---|---|---|
| 02 | Danh sách/bảng có chọn nhiều + thanh hành động hàng loạt (cột checkbox + action bar), không bắt làm từng dòng | — | ux #91 | khuyên |
| 02 | Danh sách có bộ lọc/tìm kiếm phải có trạng thái "không có kết quả" kèm gợi ý ("Thử tìm X") | — | ux #90 | khuyên |
| 02 | Tìm kiếm có autocomplete thì debounce khi gõ và hiện dropdown gợi ý; có tìm gần đây/gợi ý | debounce ~300ms (gu) | ux #89, MD | khuyên |
| 02 | Form dài tự lưu nháp; đóng sheet/modal khi chưa lưu phải hỏi xác nhận | — | HIG `form-autosave`, `sheet-dismiss-confirm` | khuyên |
| 02 | Luồng nhiều bước có chỉ báo bước ("Bước 2/4") và cho phép quay lại | — | MD `multi-step-progress` | khuyên |
| 02 | Mỗi màn chỉ có **một** CTA chính; hành động phụ nhạt hơn về thị giác | 1 primary/màn | HIG `primary-action` | khuyên (mạnh) |
| 02 | Dashboard kiểu điều hành: tối đa 4–6 KPI, xem được trên một trang, in được | 4–6 KPI | styles: Executive Dashboard | khuyên |
| 02 | Dashboard dữ liệu dày: lưới 12 cột, bảng sort được, có bộ lọc, trạng thái tải, xuất dữ liệu | 12 cột | styles: Data-Dense Dashboard | khuyên |
| 02 | Sản phẩm nặng dữ liệu phải có xuất CSV/ảnh cho biểu đồ và bảng | — | `export-option`; ui-reasoning Analytics `must_have: data-export` | khuyên |
| 02 | Dashboard tài chính: định dạng tiền và số thập phân nhất quán, có nhật ký kiểm toán, xuất Excel | — | styles: Financial Dashboard | khuyên (ngành tài chính) |
| 02 | Landing: thứ tự khung chuẩn là Hero → Giá trị → 3–5 tính năng → Bằng chứng xã hội → CTA → Footer; CTA nhắc lại sau phần bằng chứng | 3–5 tính năng | landing.csv | gu có lý do |
| 02 | Trang FAQ/tài liệu: ô tìm kiếm ở hero → nhóm phổ biến → accordion FAQ → đường liên hệ khi chưa giải quyết | — | landing.csv | khuyên |
| 02 | Onboarding/tour luôn có Bỏ qua và Quay lại | — | ux #88 | khuyên |

### 03-bo-cuc

| Chương | Luật | Số đo | Lý do / nguồn | Độ mạnh |
|---|---|---|---|---|
| 03 | Khoảng cách theo thang 4/8px; không dùng giá trị lẻ ngoài thang | 4·8·12·16·24·32·48·64 | MD `spacing-scale` | khuyên (mạnh) |
| 03 | **Ba bậc mật độ** cho token khoảng cách (xs…3xl): Thoáng `4·8·24·32·48·64·96` / Chuẩn `4·8·16·24·32·48·64` / Dày-dashboard `2·4·8·12·16·24·32` | xem cột trái | `DIAL_TIERS["density"]` trong design_system.py | gu có hệ thống, rất dùng được |
| 03 | Nhịp dọc theo cấp bậc: 16/24/32/48 cho thành phần → nhóm → khu → trang | 16/24/32/48 | pro-rules | khuyên |
| 03 | Data-dense: khe lưới 8px, padding card 12px, chữ nhỏ 12px, dòng bảng 36px, sidebar 240px, header 56px | 8/12/12/36/240/56 | styles: Data-Dense Dashboard | gu tham chiếu |
| 03 | Breakpoint hệ thống, dùng nhất quán | 375/768/1024/1440 (test thêm 320, 414) | ux #65 | khuyên |
| 03 | Mỗi phần tử dùng tối đa 2–3 breakpoint | ≤3 | tailwind-responsive | khuyên |
| 03 | Test đúng tại mép breakpoint (640/768/1024/1280) và ngay trên, ngay dưới | — | tailwind-responsive | khuyên |
| 03 | Không có cuộn ngang ở mobile; bảng rộng bọc `overflow-x-auto` hoặc chuyển thành card | — | ux #69, #71 | cứng (WCAG 1.4.10 reflow 320px) |
| 03 | Viewport meta `width=device-width, initial-scale=1`; **không** tắt zoom | — | ux #68 | cứng |
| 03 | Dùng `min-h-dvh` thay `100vh` ở mobile | — | ux #20 | khuyên |
| 03 | Bề rộng đọc của văn bản 65–75 ký tự (`max-w-prose`); mobile 35–60 | 65–75ch | ux #21, #73 | khuyên |
| 03 | Container desktop có max-width nhất quán (`max-w-7xl mx-auto`), padding đổi theo màn `px-4 md:px-6 lg:px-8` | 1280px | html-tailwind | gu |
| 03 | Thang z-index có tên: dropdown 1000 · sticky 1100 · modal 1200 · popover 1300 · tooltip 1400 (popover/tooltip nằm **trên** modal để dùng được bên trong dialog) | xem cột trái | primitive-tokens | khuyên |
| 03 | Không dùng z-index tuỳ tiện; nền trang trí dùng z âm | — | html-tailwind | khuyên |
| 03 | Thanh cố định (top/bottom) phải chừa padding cho nội dung bên dưới (vd. `pt-20` khi nav cao `h-20`) | = chiều cao thanh | ux #2 | cứng |
| 03 | Tránh vùng cuộn lồng nhau tranh chấp với cuộn chính | — | `scroll-behavior` | khuyên |
| 03 | Dùng container query (`@container`) khi component phải thích nghi theo chỗ chứa, không theo viewport | — | html-tailwind (TW 4.3) | khuyên |
| 03 | Khoảng cách trong danh sách dùng `gap`/`space-y`, không đặt margin cho từng con | — | html-tailwind | khuyên |

### 04-thanh-phan

| Chương | Luật | Số đo | Lý do / nguồn | Độ mạnh |
|---|---|---|---|---|
| 04 | Kích thước nút: sm 32 / default 40 / lg 48 px; padding-x 12/16/24; icon 16/18/20 | 32/40/48 | component-specs | gu (mặc định shadcn) |
| 04 | Input cao bằng nút cùng cỡ (32/40/48); đã chọn chiều cao input thì dùng chung một giá trị (`h-10 px-3`) | 40 mặc định | component-specs, html-tailwind | khuyên |
| 04 | Target trên web tối thiểu **24×24 CSS px** (hoặc đủ khoảng cách bù); màn cảm ứng nên đạt 44 | ≥24 / 44 | WCAG 2.5.8; HIG | cứng (24) / khuyên (44) |
| 04 | Khe giữa các target chạm ≥8px | ≥8px | HIG/MD | khuyên |
| 04 | Nút đang xử lý async: disable + spinner + `aria-busy`, chặn bấm hai lần | — | ux #32 | cứng |
| 04 | Nút chỉ có icon phải có `aria-label`; icon trang trí cạnh chữ dùng `aria-hidden="true"` | — | WCAG | cứng |
| 04 | Link điều hướng dùng `<a>`, hành động dùng `<button>`; dùng `asChild`/`render` để giữ đúng ngữ nghĩa khi bọc | — | shadcn #59/#67/#68 | cứng |
| 04 | Nút bật/tắt hoặc filter chip dạng toggle dùng `<button aria-pressed>`, trạng thái khớp nhãn hiển thị | — | ux #117 | cứng |
| 04 | Bảng: căn trái chữ, căn phải số và cột hành động, căn giữa badge trạng thái | — | component-specs | khuyên (mạnh) |
| 04 | Chiều cao dòng bảng ba bậc: compact 40 · default 48 · comfortable 56; padding ô 12×16 | 40/48/56 | component-specs | gu tham chiếu |
| 04 | Trạng thái dòng: hover gray-50, selected primary/10% | — | component-specs | gu |
| 04 | Bảng sort được thì header là nút focus được (Enter/Space) và có `aria-sort` | — | WCAG `sortable-table` | cứng |
| 04 | Danh sách/bảng trên 50 dòng thì ảo hoá (virtualize) | >50 | `virtualize-lists` | khuyên |
| 04 | Kích thước dialog: sm 384 · default 512 · lg 640 · xl 768 · mobile full (100% − 32px) | 384/512/640/768 | component-specs | gu tham chiếu |
| 04 | Dialog phải có DialogTitle + DialogDescription; bẫy focus, Esc để đóng, trả focus về trigger khi đóng | — | shadcn #13, Radix | cứng |
| 04 | Xác nhận xoá hoặc thao tác không hoàn tác được dùng **AlertDialog** (không dùng Dialog thường), gồm Cancel + Action | — | shadcn #42 | cứng |
| 04 | Nút nguy hiểm dùng màu danger và đặt tách khỏi nút chính | — | HIG/MD `destructive-emphasis` | khuyên |
| 04 | Xoá/hành động hàng loạt nên có "Hoàn tác" trong toast thay vì chỉ hỏi xác nhận | — | HIG `undo-support` | khuyên |
| 04 | Sheet (drawer bên) dùng cho điều hướng phụ/bộ lọc/cài đặt; khai báo rõ `side` | — | shadcn #14 | khuyên |
| 04 | Toast tự tắt sau 3–5s, không cướp focus, phát qua `aria-live="polite"`; Toaster đặt một lần ở layout | 3–5s | ux #82, WCAG | khuyên / cứng (a11y) |
| 04 | Toast có biến thể ngữ nghĩa (`toast.success/error`) | — | shadcn | khuyên |
| 04 | Tooltip cần `TooltipProvider` ở cấp app; nội dung tooltip phải tới được bằng bàn phím, không chỉ hover | — | shadcn #39, WCAG | cứng |
| 04 | Popover căn rõ `align/side`; DropdownMenu nhóm mục và có separator | — | shadcn | khuyên |
| 04 | Skeleton đúng kích thước nội dung thật | — | shadcn #41 | khuyên |
| 04 | Badge: sm 20px/11px chữ · default 24/12 · lg 28/14 | 20/24/28 | component-specs | gu |
| 04 | Card: padding 24, khe 16; card bấm được có hover (shadow sm→md) | 24/16 | component-specs | gu |
| 04 | Chọn đúng loại nhãn gọn theo ngữ nghĩa: badge/tag trạng thái là `<span>` tĩnh; chip lọc là `<button>`; giá trị gỡ được có nút xoá riêng | — | ux #114 | cứng |
| 04 | Tập chip **xuống dòng** (`flex-wrap gap-2`) trước khi cắt nhãn; "+n" phải là nút mở được, không giấu giá trị | — | ux #115 | cứng |
| 04 | Một nhãn đơn trong pill dùng `whitespace-nowrap` + giới hạn bề rộng, `min-w-0`; nhãn bị cắt phải xem được đầy đủ bằng bàn phím/chạm (không chỉ tooltip hover) | — | ux #116 | cứng |
| 04 | Badge đếm thay đổi: phát cả cụm có ngữ cảnh ("3 mục trong giỏ") qua một `role="status" aria-atomic="true"`, không dời focus | — | ux #118 | cứng |
| 04 | Dùng component Select đủ cấu trúc (`SelectTrigger > SelectValue`, `SelectContent > SelectItem`) | — | shadcn | khuyên |
| 04 | Form shadcn: `Field + FieldLabel(htmlFor) + Input(id) + FieldError`, validate bằng Zod (RHF hoặc TanStack Form) | — | shadcn #16–19, #60 | khuyên |
| 04 | Kéo-thả (sắp xếp, kanban) phải có cách thay thế một chạm/bàn phím, vd. nút "Lên/Xuống" hoặc menu vị trí | — | WCAG 2.5.7 | cứng |
| 04 | Carousel/nội dung tự chạy: có Trước/Sau + Tạm dừng, dừng khi focus/hover và khi reduced-motion | — | WCAG 2.2.2 | cứng |
| 04 | Cùng một bộ icon (cùng độ dày nét, bo góc); một kiểu fill/outline cho mỗi cấp; cỡ icon là token (sm/md=24/lg) | nét 1.5 hoặc 2px | pro-rules | khuyên |
| 04 | Không dùng emoji làm icon cấu trúc; dùng SVG (Lucide/Heroicons) | — | pro-rules | khuyên (mạnh) |
| 04 | SVG inline khai báo `width`/`height` để giữ chỗ trước khi CSS tải | — | html-tailwind | khuyên |
| 04 | Icon mang nghĩa và viền control đạt tương phản ≥3:1 với nền kề | ≥3:1 | WCAG 1.4.11 | cứng |

### 04-thanh-phan / Biểu đồ (rút từ charts.csv, giá trị cao)

| Chương | Luật | Số đo | Lý do / nguồn | Độ mạnh |
|---|---|---|---|---|
| 04 | Xu hướng theo thời gian dùng line; dưới 4 điểm thì dùng stat card; trên 6 series thì tách | <4 điểm → KPI; ≤6 series | charts #1 | khuyên (mạnh) |
| 04 | So sánh hạng mục dùng bar, **luôn sắp giảm dần**; <20 hạng mục dùng bar dọc, 20–50 bar ngang, >50 dùng bảng phân trang | 20 / 50 | charts #2 | khuyên (mạnh) |
| 04 | Pie/donut chỉ khi ≤5 hạng mục và các lát chênh nhau ≥5%; quá ngưỡng thì chuyển sang bar xếp chồng 100%; lát lớn nhất đặt ở 12 giờ, ghi % | ≤5 (tối đa 6) | charts #3, `no-pie-overuse` | khuyên (mạnh) |
| 04 | Phễu chuyển đổi 3–8 bước, hiện % chuyển đổi giữa các bước, tô nổi bước rơi nhiều nhất | 3–8 bước | charts #7 | khuyên |
| 04 | KPI so với mục tiêu: 1 KPI dùng gauge; ≥3 KPI dùng lưới bullet chart (3–10) | ≥3 → bullet | charts #8, #18 | khuyên |
| 04 | Waterfall (P&L, chênh lệch ngân sách) 4–12 cột, gom phần nhỏ vào "Khác" | 4–12 | charts #13 | khuyên |
| 04 | Radar chỉ 5–8 trục, 2–3 bộ dữ liệu | 5–8 trục | charts #14 | khuyên |
| 04 | Treemap/sunburst sâu tối đa 3 tầng | ≤3 | charts #11, #20 | khuyên |
| 04 | Scatter cần ≥20 điểm; heatmap cần ≥20 ô | ≥20 | charts #4, #5 | khuyên |
| 04 | Ngưỡng render: <1000 điểm dùng SVG; ≥1000 dùng Canvas + downsample; >10.000 thì gộp theo khoảng | 1k / 10k | charts #1, `large-dataset` | khuyên |
| 04 | Dữ liệu streaming: Canvas, giữ đệm 60–300s, có nút Tạm dừng/Tiếp tục | 60–300s | charts #23 | khuyên |
| 04 | Mọi biểu đồ có **bảng dữ liệu thay thế** + câu tóm tắt insight cho screen reader; điểm/cột focus được bằng bàn phím và hiện giá trị như khi hover | — | WCAG, charts A11y Fallback | cứng |
| 04 | Không truyền tải chỉ bằng màu: thêm nét đứt/ký hiệu/pattern; tránh cặp đỏ-xanh lá đứng một mình | — | WCAG 1.4.1 | cứng |
| 04 | Đường/cột so với nền ≥3:1; nhãn chữ trên biểu đồ ≥4.5:1 | 3:1 / 4.5:1 | WCAG | cứng |
| 04 | Lưới mờ (kiểu gray-200), không tranh với dữ liệu; không gradient/bóng nặng trên dữ liệu | — | `gridline-subtle`, `trend-emphasis` | khuyên |
| 04 | Legend luôn hiện, đặt cạnh biểu đồ, bấm được để bật/tắt series; dữ liệu ít thì ghi nhãn trực tiếp | — | MD | khuyên |
| 04 | Trục có đơn vị, định dạng số/ngày theo locale, ghi rõ độ chia thời gian (ngày/tuần/tháng) và cho đổi | — | HIG/MD | cứng (locale) |
| 04 | Biểu đồ có 3 trạng thái riêng: đang tải (skeleton, không vẽ trục rỗng), trống ("Chưa có dữ liệu" + hướng dẫn), lỗi (thông báo + Thử lại) | — | MD | cứng |
| 04 | Drill-down giữ đường quay lại + breadcrumb | — | `drill-down-consistency` | khuyên |
| 04 | Forecast: thực tế nét liền, dự báo nét đứt, dải tin cậy 15% opacity; dự báo ≤30% chiều ngang trục | 15% / ≤30% | charts #9 | khuyên |
| 04 | Biểu đồ trên mobile: đổi sang bar ngang, ít tick hơn, tự bỏ bớt nhãn trục; không xoay nhãn | — | `responsive-chart`, `axis-readability` | khuyên |

### 05-noi-dung

| Chương | Luật | Số đo | Lý do / nguồn | Độ mạnh |
|---|---|---|---|---|
| 05 | Chữ thân ≥16px trên mobile (tránh iOS tự zoom khi focus input) | ≥16px | ux #67 | cứng (với input mobile) |
| 05 | Chữ nhỏ ≥14px, không dùng cho văn dài; caption ≥12px, dùng ít; không có chữ thân <12px | 14 / 12 | typography-specifications | khuyên |
| 05 | Line-height thân 1.5–1.75, dùng giá trị không đơn vị (unitless) | 1.5–1.75 | ux #72, #112 | khuyên |
| 05 | Thang cỡ chữ cố định (vd. 12·14·16·18·24·32 hoặc 12·14·16·18·20·24·30·36·48); không dùng cỡ tuỳ tiện | — | ux #74 | khuyên |
| 05 | Độ đậm theo cấp: heading 600–700, thân 400, nhãn 500 | 400/500/600–700 | MD `weight-hierarchy` | khuyên |
| 05 | Letter-spacing: display −0.02em; chữ HOA +0.05em; không siết tracking chữ thân | −0.02 / +0.05em | typography-specifications | khuyên |
| 05 | Cột số, giá tiền, đồng hồ đếm dùng số đều nhau (`tabular-nums`) | — | `number-tabular` | cứng (với bảng số) |
| 05 | Ưu tiên xuống dòng hơn cắt chữ. Chữ thiết yếu (nhãn hành động, giá trị chính) **không được** cắt mất: cho xuống dòng, xếp chồng, hoặc có đường xem đầy đủ hiện rõ | — | ux #113 (Critical) | cứng |
| 05 | URL, mã, ID, nội dung người dùng: `overflow-wrap:anywhere` + `min-w-0` ở con flex/grid; **cấm** `word-break: break-all` cho văn xuôi | — | ux #111 | cứng |
| 05 | Heading ngắn nhiều dòng: `text-wrap: balance` + `max-inline-size ~20ch`; không chèn `<br>` cứng hoặc nbsp hàng loạt | ~20ch | ux #110 | khuyên |
| 05 | Text reflow: kích thước co giãn, chiều cao theo nội dung (không cố định height cho khối chữ); chịu được zoom 200% và giãn chữ (WCAG 1.4.12) | zoom 200% | ux #112 (Critical) | cứng |
| 05 | Số và ngày định dạng theo locale (ngày tương đối "2 giờ trước" hoặc ngày theo locale) | — | ux #85, #86 | cứng |
| 05 | Thông báo lỗi nêu **nguyên nhân + cách sửa**, không dùng "Dữ liệu không hợp lệ" | — | HIG/MD `error-clarity` | cứng |
| 05 | Lỗi luôn có đường phục hồi: Thử lại / Sửa / link trợ giúp | — | `error-recovery` | khuyên |
| 05 | Mockup dùng dữ liệu mẫu thật, không dùng lorem | — | ux #87 | khuyên |
| 05 | Nội dung do AI sinh ra phải gắn nhãn rõ; trả lời AI stream theo token; có nút phản hồi (thích/không thích, tạo lại) | — | ux #92, #93, #98 | khuyên |
| 05 | Không bịa số liệu xã hội: số người chờ, đánh giá, "còn X chỗ" chỉ hiện khi là số thật, hiện hành, kiểm chứng được | — | landing.csv (nhiều dòng) | cứng (đạo đức) |
| 05 | Font tiếng Việt: **chọn font có subset `vietnamese`**. Không có VN trên Google Fonts (snapshot 2026-08): Poppins, DM Sans, Outfit, Sora, Figtree, Onest, Instrument Sans, Rubik, Lato, Albert Sans, Urbanist, Fira Code. Có VN: Inter, Be Vietnam Pro, Manrope, Plus Jakarta Sans, Public Sans, IBM Plex Sans, Lexend, Geist, Geist Mono, Archivo, Mulish, Space Grotesk, Bricolage Grotesque, Roboto, Open Sans, Montserrat, Noto Sans, Source Sans 3, Fira Sans, JetBrains Mono, Roboto Mono | — | `google-fonts.csv` cột Subsets (514 họ có VN) | cứng (với sản phẩm tiếng Việt) |
| 05 | Không tin danh sách cặp font (typography.csv) cho tiếng Việt: cặp "Modern Professional" dùng Poppins, "Premium Sans" dùng DM Sans, cả hai đều thiếu VN | — | kiểm chéo | cứng |

### 06-mau-token

| Chương | Luật | Số đo | Lý do / nguồn | Độ mạnh |
|---|---|---|---|---|
| 06 | Tương phản chữ thường ≥4.5:1, chữ lớn (≥18px hoặc ≥14px đậm) ≥3:1; AAA 7:1 | 4.5 / 3 / 7 | WCAG 1.4.3 | cứng |
| 06 | Thành phần UI và vòng focus ≥3:1 | 3:1 | WCAG 1.4.11 | cứng |
| 06 | Màu chữ lỗi/thành công cũng phải ≥4.5:1 | 4.5:1 | `contrast-feedback` | cứng |
| 06 | Dark mode: chữ thường vẫn ≥4.5:1; mức 3:1 chỉ dành cho chữ lớn hoặc UI không phải chữ | 4.5:1 | pro-rules | cứng |
| 06 | Dark mode dùng biến thể sáng hơn/giảm bão hoà, **không** đảo màu; kiểm tương phản riêng cho từng theme | — | HIG/MD | cứng |
| 06 | Thiết kế light và dark cùng lúc; trạng thái pressed/focus/disabled phải phân biệt được ở **cả hai** theme; đường viền/divider không được biến mất ở một theme | — | pro-rules | cứng |
| 06 | Scrim của modal/drawer: đo tương phản trên nền thật, không dùng một opacity cố định cho mọi nơi | — | pro-rules | khuyên |
| 06 | Token ba lớp: **primitive** (`--color-blue-600`) → **semantic** (`--color-primary`) → **component** (`--button-bg`). Đổi theme chỉ override lớp semantic | — | token-architecture | khuyên (mạnh) |
| 06 | Quy ước tên: `--{category}-{item}-{variant}-{state}` (vd. `--button-bg-hover`) | — | token-architecture | gu có hệ thống |
| 06 | Màu đi theo cặp `X` / `X-foreground` (primary/primary-foreground…) | — | shadcn #5 | khuyên |
| 06 | Tên token theo ngữ nghĩa: `destructive` chứ không `red`, `muted` chứ không `gray` | — | shadcn-theming | khuyên |
| 06 | Component không chứa hex hay class palette thô; mọi màu qua token. Tailwind v4: khai báo `@theme { --color-primary: oklch(...) }` + `@theme inline` ánh xạ biến shadcn | — | shadcn #4, html-tailwind | khuyên (mạnh) |
| 06 | shadcn: khai báo đủ bộ semantic ở `:root` và `.dark` (vd. `.dark{--background: oklch(0.145 0 0)}`) | — | shadcn #6 | khuyên |
| 06 | Class Tailwind phải viết đầy đủ để quét tĩnh được (map biến thể → token hoàn chỉnh), không nội suy `bg-${color}-500` | — | html-tailwind | cứng (nếu không sẽ mất CSS) |
| 06 | Tailwind v4: `bg-linear-to-*` thay `bg-gradient-to-*`; `size-*` cho hình vuông; `shrink-0` | — | html-tailwind | khuyên |
| 06 | Bốn màu trạng thái chuẩn: success #22C55E · warning #F59E0B · error #EF4444 · info #3B82F6. Cảnh báo: chữ trắng trên #22C55E/#F59E0B **không** đạt 4.5:1, chỉ dùng làm nền nhạt, icon, hoặc chữ đậm hơn (600–700) | — | color-palette-management | gu + cảnh báo a11y |
| 06 | Thang đổ bóng nhất quán (sm/default/md/lg/xl), không đặt giá trị bóng tuỳ tiện | — | `elevation-consistent` | khuyên |
| 06 | Blur chỉ để báo nền đang bị phủ (modal/sheet), không dùng để trang trí | — | HIG `blur-purpose` | khuyên |

### 07-chuyen-dong

| Chương | Luật | Số đo | Lý do / nguồn | Độ mạnh |
|---|---|---|---|---|
| 07 | Chỉ animate `transform`/`opacity`; không animate width/height/top/left; không `transition-all` | — | ux #13 | cứng (perf) |
| 07 | Thời lượng UI 150–300ms; không dài ≥1000ms cho phần tử UI | 150–300ms | html-tailwind | khuyên |
| 07 | Bảng token: màu/nền/opacity 150ms ease-in-out · transform/shadow 200ms ease-out; fast 150 · normal 200 · slow 300 | 150/200/300 | states-and-variants, primitive-tokens | gu có hệ thống |
| 07 | Hover micro: 150–200ms, dịch chuyển <2px để đọc như phản hồi chứ không phải chuyển động | <2px | motion.csv | khuyên |
| 07 | Scroll reveal nhẹ: 300–400ms, lệch y 8–16px | 8–16px | motion.csv | gu |
| 07 | Exit nhanh hơn enter, khoảng 60–70% thời lượng enter | 60–70% | MD | khuyên |
| 07 | Stagger danh sách 30–50ms mỗi mục; danh sách >10 mục thì 20–40ms | 30–50ms | MD, motion.csv | khuyên |
| 07 | Easing: giảm tốc khi vào, tăng tốc khi ra, linear chỉ cho tiến độ/xoay đều | — | MD | khuyên |
| 07 | Tối đa 1–2 phần tử chuyển động chính mỗi view; chuyển động lặp chỉ dùng cho loader | 1–2 | ux #7, #12 | khuyên |
| 07 | Scale khi nhấn 0.95–1.05 (`active:scale-95`), không làm xê dịch layout xung quanh | 0.95–1.05 | HIG/MD | gu |
| 07 | Mờ dần không dừng lơ lửng dưới opacity 0.2 | ≥0.2 | `opacity-threshold` | khuyên |
| 07 | Animation phải ngắt được và không chặn thao tác. Đổi trạng thái liên tiếp: huỷ animation trước, đặt trạng thái cuối trực tiếp, **không** phụ thuộc sự kiện animationend để đúng logic | — | ux #119 | cứng |
| 07 | Tôn trọng `prefers-reduced-motion`: `motion-reduce:transition-none/animate-none`, hoặc reset toàn cục duration 0.01ms; khi giảm chuyển động vẫn phải hiện trạng thái cuối đọc được (không parallax, không scroll-jacking) | — | WCAG 2.3.3 | cứng |
| 07 | Modal/sheet mở ra từ phía trigger (scale+fade hoặc slide) | — | HIG/MD | gu |
| 07 | Skeleton shimmer: chu kỳ 1.2–1.6s (nhẹ) / tối đa ~1.5s, sweep gradient tốt hơn nhấp nháy opacity; dừng khi tab ẩn | 1.2–1.6s | motion.csv | khuyên |
| 07 | Biểu đồ: animation vào là tuỳ chọn, dữ liệu phải đọc được ngay | — | HIG | khuyên |

### 08-trang-thai

| Chương | Luật | Số đo | Lý do / nguồn | Độ mạnh |
|---|---|---|---|---|
| 08 | Thứ tự ưu tiên khi nhiều trạng thái chồng nhau: disabled > loading > active > focus > hover > default | — | states-and-variants | khuyên (rất dùng được) |
| 08 | Focus ring: 2px, offset 2px, màu ring, lớp offset bằng màu nền; dùng `focus-visible` chứ không bỏ outline | 2px + 2px | states-and-variants, WCAG 2.4.13 | cứng |
| 08 | Trạng thái lỗi của input: viền error + ring error/20% + chữ trợ giúp màu error + icon; xoá khi hợp lệ | — | states-and-variants | khuyên |
| 08 | Disabled: opacity 0.38–0.5 + `cursor:not-allowed` + thuộc tính `disabled`/`aria-disabled` | 0.38–0.5 | MD | cứng (ngữ nghĩa) |
| 08 | Read-only khác disabled cả về hình lẫn ngữ nghĩa (vẫn đọc và copy được) | — | MD | khuyên |
| 08 | Vị trí spinner: nút thì thay icon hoặc nằm giữa · input thì cuối ô · card thì phủ giữa · trang thì giữa viewport | — | states-and-variants | khuyên |
| 08 | Thao tác >1s dùng skeleton thay vì spinner chặn màn; không chớp loader cho việc gần như tức thì (mobile: chỉ hiện khi >300ms) | >300ms / >1s | HIG, app-interface | khuyên |
| 08 | Đang tải phải giữ layout, giữ focus và có `aria-busy` | — | ux #78 | cứng |
| 08 | Giữ chỗ cho nội dung async (aspect-ratio cho media, ô cố định cho số badge) để CLS <0.1 | CLS <0.1 | CWV | cứng |
| 08 | Trạng thái trống có thông điệp hữu ích + hành động ("Chưa có mục nào. Tạo mới") | — | ux #79 | cứng |
| 08 | Request quá thời gian: báo rõ + nút Thử lại; có thông báo offline + phương án suy giảm khi mạng chậm | — | MD | khuyên |
| 08 | Bọc từng khu bằng error boundary để một widget hỏng không làm sập cả trang | — | react #39 | khuyên |
| 08 | Phản hồi trực quan trong ≤100ms sau thao tác; độ trễ input <100ms | ≤100ms | HIG/MD | khuyên |
| 08 | Gửi form: loading → thành công/thất bại; thành công có phản hồi ngắn (toast/check) | — | ux #61, #83 | cứng |
| 08 | Form lỗi: validate khi rời ô (blur), không theo từng phím gõ | — | MD | khuyên |
| 08 | Lỗi nằm **ngay dưới ô**, nối bằng `aria-describedby`, ô có `aria-invalid` | — | WCAG 3.3.1 | cứng |
| 08 | Submit thất bại có ≥2 lỗi: hiện **error summary** focus được ở đầu form (`role="alert" tabindex="-1"`), mỗi mục link tới ô lỗi, chuyển focus vào summary, giữ cả lỗi inline. Không có summary thì focus ô lỗi đầu tiên | — | ux #109 | cứng |
| 08 | Nhãn luôn hiện (không chỉ placeholder); ô bắt buộc có dấu * hoặc "(bắt buộc)"; trợ giúp cố định dưới ô phức tạp | — | WCAG 3.3.2 | cứng |
| 08 | Đúng `type`/`inputmode`/`autocomplete` (email, tel, numeric, current-password) | — | HIG/MD | cứng |
| 08 | Đăng nhập cho phép trình quản lý mật khẩu và dán; có phương án không cần trí nhớ (passkey/OAuth); có nút hiện/ẩn mật khẩu | — | WCAG 3.3.8 | cứng |
| 08 | Không bắt nhập lại thông tin đã nhập trong cùng một luồng (tự điền hoặc cho chọn lại) | — | WCAG 3.3.7 | cứng |

### 09-tro-nang (phần chưa có ở trên)

| Chương | Luật | Số đo | Lý do / nguồn | Độ mạnh |
|---|---|---|---|---|
| 09 | Thứ tự Tab khớp thứ tự thị giác; mọi hành động làm được không cần chuột | — | WCAG 2.4.3 | cứng |
| 09 | Heading tuần tự h1→h6, không nhảy cấp | — | WCAG 1.3.1 | cứng |
| 09 | HTML ngữ nghĩa (`nav`/`main`/`article`/`button`), không dùng `div` làm control | — | WCAG 4.1.2 | cứng |
| 09 | Toàn bộ component được focus phải nhìn thấy, không bị UI dính hay overlay che (AAA: thấy trọn component) | — | WCAG 2.4.11/2.4.12 | cứng (AA) |
| 09 | Không vô hiệu hoá phím tắt hệ thống/a11y | — | HIG | cứng |
| 09 | Video: click-to-play, `preload="none"`, có phụ đề, dừng khi ra khỏi màn | — | ux #96 | cứng (phụ đề) |
| 09 | Kiểm thử: zoom trình duyệt 200%, chỉ bàn phím, NVDA/JAWS, axe DevTools/Lighthouse; dev có thể gắn `@axe-core/react` | 200% | shadcn-accessibility | khuyên |

### 10-hieu-nang

| Chương | Luật | Số đo | Lý do / nguồn | Độ mạnh |
|---|---|---|---|---|
| 10 | Ảnh dùng WebP/AVIF + `srcset/sizes`; ảnh dưới màn đầu dùng `loading="lazy"`; khai báo width/height hoặc aspect-ratio | CLS <0.1 | CWV | cứng |
| 10 | Font: `font-display: swap/optional` + fallback có metric gần giống; chỉ preload font quan trọng | — | MD | khuyên |
| 10 | Tách code theo route/tính năng (`lazy()`/dynamic import); lazy cả nội dung dialog nặng | — | ux #48, shadcn #56 | khuyên |
| 10 | Script bên thứ ba dùng async/defer; analytics tải sau hydration | — | ux #51, react-perf | khuyên |
| 10 | Import trực tiếp từ file nguồn, không qua barrel file | — | react-perf | khuyên |
| 10 | Preload bundle nặng khi hover/focus vào trigger (preload theo ý định) | — | react-perf | khuyên |
| 10 | Công việc mỗi frame <16ms; đưa việc nặng khỏi main thread; debounce/throttle scroll, resize, input | <16ms | HIG/MD | khuyên |
| 10 | `content-visibility: auto` cho khu ngoài màn hình | — | react-perf | khuyên |
| 10 | Render có điều kiện dùng ternary thay `&&` khi giá trị có thể là 0/NaN (tránh in ra chữ "0") | — | react-perf | cứng (bug thật) |
| 10 | Tránh hydration flicker: set dữ liệu chỉ có ở client (theme) bằng inline script trước khi hydrate | — | react-perf | khuyên |
| 10 | React: bật React Compiler trước, chỉ memo tay khi Profiler chứng minh cần; key ổn định theo id | — | react #54, #10 | khuyên |

## Quy trình / cổng / vòng làm việc đáng giữ

1. **Query Contract** (cách hỏi công cụ tra cứu, áp dụng được cho mọi cách tra cứu kể cả đọc file luật):
   - Việc mới hoặc hướng hình toàn hệ thống → `--design-system`. Một mối lo cụ thể → một `--domain`. Đã biết stack → `--stack`.
   - Mỗi truy vấn chỉ một ý chính, 2–5 từ có nghĩa, thêm một ràng buộc (sản phẩm/nền tảng/tương tác).
   - **Kiểm kết quả** (đúng domain, đúng loại, hợp sản phẩm) trước khi dùng. Rỗng hoặc lạc đề thì **thử lại đúng một lần** với truy vấn hẹp hơn. Vẫn trượt thì nói rõ "không có kết quả khớp, đây là mặc định chung", **không bịa**, **không lưu kết quả chưa kiểm**.
   - A11y: tra theo **kết quả quan sát được** ("focus not obscured", "error summary validation") rồi mới tra component, cuối cùng mới tra stack. Không nhận kết quả a11y chung chung cho một tiêu chí WCAG cụ thể.
   - Lỗi chữ/component gọn: tra **kết quả UX trước, stack sau** ("badge chip label wraps" → rồi mới "chip overflow nowrap" --stack html-tailwind).
2. **Dò stack, không đoán**: đọc package.json, pubspec, composer.json… Không dò ra thì hỏi. "A hardcoded default silently misroutes every recommendation."
3. **Master + Overrides** cho design system: `design-system/<slug>/MASTER.md` là nguồn sự thật toàn cục; `pages/<trang>.md` ghi đè cho từng trang. Khi dựng một trang thì đọc MASTER, có file trang thì file trang thắng. **Không ghi đè MASTER đã có** nếu người dùng chưa cho phép rõ (`--force`); phải đọc MASTER trước khi tính chuyện tạo lại. Mô hình này hợp với 13-goi-thuong-hieu (gói thương hiệu = MASTER, khuôn trang/ngành = override).
4. **Ba núm thiết kế** (variance / motion / density, mỗi núm 1–10, chia ba bậc). Đây là cách gọn để phân loại việc ở cổng 12-quy-trinh: dashboard ERP chọn density cao, motion thấp; landing chọn density thấp, motion trung bình. Bậc density ánh xạ thẳng sang thang khoảng cách (xem 03).
5. **Thứ tự ưu tiên khi rà soát** (10 nhóm): A11y (CRITICAL) → Touch & Interaction (CRITICAL) → Performance → Style → Layout → Typography/Color → Animation → Forms → Navigation → Charts. Dùng làm trọng số cho 11-cham-diem.
6. **Pre-delivery checklist** (pro-rules, "canonical — the only one"): quy trình → visual → interaction → light/dark → layout → a11y. Bản web nên giữ: chỉ chạy truy vấn liên quan; rà §1–§3 (CRITICAL+HIGH) lần cuối; test 375px và ngang; bật reduced-motion + chữ lớn nhất; **kiểm dark mode độc lập**; target đạt ngưỡng; không có nội dung bị thanh cố định che.
7. **Brand sync workflow** (plugin brand): `docs/brand-guidelines.md` (nguồn sự thật) → `sync-brand-to-tokens` → `assets/design-tokens.json/.css` → kiểm. Ý tưởng một nguồn sự thật cho thương hiệu sinh ra token là đáng giữ cho 13. Script thì nên viết lại (xem dưới).
8. **Coi kết quả tra cứu là gợi ý, không phải lệnh**: không ghi đè luật repo/người dùng; không đưa dữ liệu riêng của dự án vào truy vấn.

## Tài sản mang theo

| Tài sản | Đường dẫn tuyệt đối | Làm gì | Phụ thuộc | Kích thước | Khuyên |
|---|---|---|---|---|---|
| Danh sách 119 luật UX (bản đọc nhanh) | `C:\Users\My laptop\.claude\skills\ui-ux-pro-max\references\quick-reference.md` | 10 nhóm luật có mã (`color-contrast`, `focus-not-obscured`…) kèm nguồn chuẩn | không | 256 dòng, ~24 KB | **Viết lại** thành checklist tiếng Việt theo chương (bảng ở trên đã làm phần lớn). Nếu cần bản tra mã luật gốc thì chép nguyên làm phụ lục |
| Luật UX đầy đủ (Do/Don't/code) | `...\ui-ux-pro-max\data\ux-guidelines.csv` | 119 dòng, có code mẫu tốt/xấu, mức nghiêm trọng | không | 27 KB | **Chép nguyên** (nhỏ, chất lượng cao, là bằng chứng gốc cho các luật ở trên) |
| Biểu đồ: 25 loại kèm ngưỡng | `...\ui-ux-pro-max\data\charts.csv` | Khi nào dùng / không dùng, ngưỡng dữ liệu, a11y fallback, thư viện | không | 23 KB | **Chép nguyên** hoặc rút thành `04-thanh-phan/bieu-do.md` (bảng ở trên đã rút ngưỡng). Bỏ cột màu hex cứng |
| Pre-delivery checklist + luật "trông chuyên nghiệp" | `...\ui-ux-pro-max\references\pro-rules.md` | Icon, light/dark, layout, checklist | không | 117 dòng | **Viết lại** bản web (bỏ safe-area, haptic, 44pt; giữ phần dark mode, icon, checklist a11y) |
| Spec component + trạng thái | `C:\Users\My laptop\.claude\plugins\cache\ui-ux-pro-max-skill\ui-ux-pro-max\2.13.0\.claude\skills\design-system\references\component-specs.md`, `states-and-variants.md` | Cỡ nút/input/badge/dialog, dòng bảng, thứ tự ưu tiên trạng thái, focus ring | không | 236 + 241 dòng | **Rút số** vào 04/08 (đã làm ở trên). Không cần chép nguyên vì là mặc định shadcn |
| Kiến trúc token 3 lớp | `...\design-system\references\token-architecture.md` (+ `primitive-tokens.md`, `semantic-tokens.md`, `component-tokens.md`) | Primitive→semantic→component, quy ước tên, thang z-index có tên, DTCG JSON | không | ~850 dòng | **Viết lại** gọn (1 trang) trong 06, đổi hex/HSL sang OKLCH cho hợp shadcn hiện tại |
| Template brand guidelines | `...\brand\templates\brand-guidelines-starter.md` | Khung: màu (primary/secondary/neutral/semantic/a11y), chữ, logo (biến thể, khoảng trống, cỡ tối thiểu, điều cấm), giọng văn, hình ảnh, component, changelog | không | 6,9 KB | **Viết lại** thành khuôn gói thương hiệu cho 13 (bỏ phần AI image prompt) |
| Luật dùng logo | `...\brand\references\logo-usage-rules.md` | Khoảng trống = chiều cao logo mark; tối thiểu 120px (đầy đủ), 24px favicon, 32px icon UI; nền sáng/tối dùng biến thể nào; 10 điều cấm | không | 185 dòng | **Rút** 10–15 dòng vào 13 |
| Validator token | `...\design-system\scripts\validate-tokens.cjs` | Quét src tìm hex/rgb/px ≥2 chữ số/rem cứng | Node | 6 KB | **Viết lại**: regex hiện tại không bắt được class Tailwind `text-[13px]`, `bg-blue-500` (palette thô), `bg-[#..]` trong JSX. Ý tưởng tốt cho cổng nghiệm thu (12) |
| Bộ sinh token | `...\design-system\scripts\generate-tokens.cjs` + `templates\design-tokens-starter.json` | JSON 3 lớp → CSS vars | Node | 5 KB + starter | **Bỏ** (Tailwind v4 `@theme` làm việc này trực tiếp) hoặc chỉ giữ starter JSON làm ví dụ |
| Sync brand → token | `...\brand\scripts\sync-brand-to-tokens.cjs`, `inject-brand-context.cjs`, `extract-colors.cjs` | Parse markdown brand → token; trích màu chủ đạo từ ảnh và so với palette | Node (extract-colors có thể cần thư viện ảnh) | ~10 KB mỗi file | **Bỏ**; ý tưởng "trích màu từ logo" thì đã có ở cổng logo của uiux-architect |
| Công cụ tra cứu `search.py` + `core.py` + `design_system.py` | `C:\Users\My laptop\.claude\skills\ui-ux-pro-max\scripts\` | BM25 trên CSV; `--domain`, `--stack`, `--design-system` (núm 3 chiều, `--persist` MASTER/pages) | Python 3, không cần thư viện ngoài; chạy ~0,3s | scripts 695 KB (gồm tests); data 3,1 MB | **Không mang theo làm tài sản chính** (lý do ở dưới). Nếu muốn giữ thì chép nguyên cụm `scripts/` (bỏ `tests/`) + data đã lọc |
| Dữ liệu font Google kèm subset | `...\ui-ux-pro-max\data\google-fonts.csv` | 1934 họ font, có cột Subsets, độ phổ biến, trục variable | không | 732 KB | **Không chép**. Danh sách font có/không có tiếng Việt đã rút ở 05. Nếu cần tra lại: lọc `'vietnamese' in Subsets` |

**Đánh giá công cụ tra cứu (search.py)**: không nên mang theo làm tài sản lõi.
- Phần đáng giá (luật UX, biểu đồ) chỉ khoảng 50 KB CSV. Đọc thẳng hoặc grep là đủ, không cần BM25.
- `--design-system` cho UI sản phẩm thì định tuyến sai: truy vấn ERP ra khuôn landing có carousel logo. Màu/style/ngành ở mức gu, có chỗ phản a11y. Cặp font không kiểm tiếng Việt.
- Bộ dữ liệu 3,1 MB (font 732 KB, Phosphor 840 KB, giấy phép font 444 KB) là gánh nặng bảo trì, có kèm workflow refresh catalog từ upstream.
- Thứ đáng giữ là **hợp đồng truy vấn** (mục Quy trình 1) và **ba núm thiết kế**. Cả hai mang theo được dưới dạng văn bản.
- Nếu người dùng vẫn muốn giữ, phương án gọn: chỉ giữ `ux-guidelines.csv`, `charts.csv`, `stacks/shadcn.csv`, `stacks/html-tailwind.csv`, `stacks/react.csv`, `stacks/nextjs.csv` và tra bằng Grep.

**Dữ liệu ngành (products.csv, ui-reasoning.csv) cho các gói ngành**: đánh giá lại theo đính chính phạm vi.
- Cột **"Key Considerations"** của `products.csv` là **danh sách tính năng/khối bắt buộc theo ngành**. Phần này có ích cho `nganh/` để làm checklist "đủ khối chưa". Ví dụ đáng chép:
  - CRM: danh sách liên hệ có avatar, kanban pipeline, dòng thời gian hoạt động, ghi nhanh cuộc gọi/email/họp, giá trị deal + xác suất, lọc theo tag/phân khúc.
  - Kho: danh sách có ảnh nhỏ, quét mã vạch/QR, badge mức tồn, banner cảnh báo tồn thấp, lọc theo danh mục/vị trí, sửa hàng loạt, nút đặt lại hàng, nhật ký kiểm toán.
  - Hoá đơn: dòng hàng, thuế/chiết khấu, badge Nháp/Đã gửi/Đã trả/Quá hạn, xuất PDF, link thanh toán, hoá đơn định kỳ.
  - Đặt lịch: dải lịch hoặc chọn tháng, lưới khung giờ trống, chọn dịch vụ + nhân viên, tóm tắt xác nhận, nhắc lịch, luồng đổi/huỷ.
  - LMS: khoá đã ghi danh, hạn nộp bài, sổ điểm, diễn đàn, tải file, tích hợp lịch, đồng bộ offline.
  - Cổng bệnh nhân: dòng thời gian xét nghiệm, đơn thuốc kèm tái cấp, đặt lịch, nhắn đội chăm sóc, cảnh báo dị ứng, quyền truy cập cho người nhà.
  - RPA: lưới trạng thái bot, độ sâu hàng đợi, cảnh báo ngoại lệ, nhật ký kiểm toán.
  - Bảo hiểm, bất động sản, khách sạn, logistics cũng có.
  - **Khuyên**: rút cột này của khoảng 25 ngành liên quan thành `nganh/*.md` (vài dòng mỗi ngành). **Không** lấy cột style/màu.
- `ui-reasoning.csv` cột `Decision_Rules.must_have` có vài ràng buộc đáng giữ: Healthcare `wcag-aaa-compliance`; Analytics `data-export` + `virtualize-lists` khi dữ liệu lớn; Banking/Fintech `security-first`; Kids `no dark patterns`. Các cột Style_Priority/Color_Mood/Key_Effects là gu, bỏ.

## Mâu thuẫn & nghi ngờ

- **Target size**: bảng ưu tiên trong SKILL.md ghi "Min 44×44px" chung chung. Đó là luật mobile. Web theo WCAG 2.5.8 là **24×24 CSS px**; 44 là AAA (2.5.5) hoặc mục tiêu khi màn cảm ứng. Chính ux #22/#104 đã tách hai ngưỡng. Với bảng ERP dày, ép 44px cho mọi nút icon trong dòng là phi thực tế. Nên dùng 24px + khoảng cách bù, và 32–40px cho nút icon thường.
- **"Readable font 16px"**: đúng cho chữ thân mobile và cho input (tránh iOS zoom). ERP/bảng desktop dùng 13–14px là chuẩn ngành; 12px cho meta. Nguồn chỉ cấm <12px cho thân, không mâu thuẫn, nhưng câu "Base 16px" dễ bị hiểu thành cấm 14px trong bảng.
- **Inline validation "on blur"** đúng cho đa số trường. Riêng ô mật khẩu mới và ô có quy tắc định dạng, kiểm theo phím gõ sau lần blur đầu ("reward early, punish late") tốt hơn. Nguồn không nói phần này.
- **Toast tự tắt 3–5s** xung đột với WCAG 2.2.1 nếu toast chứa hành động (Hoàn tác) hoặc lỗi. Toast lỗi/có nút nên giữ đến khi đóng, hoặc ≥ ~10s và dừng khi hover/focus. Nguồn chỉ nói chung chung.
- **Disabled opacity 0.5 + `pointer-events:none`**: `pointer-events:none` làm mất tooltip giải thích lý do bị khoá. Với "không quyền" nên dùng `aria-disabled` + vẫn hover/focus được. Nguồn nói tương phản 3:1 cho disabled; WCAG thực tế **miễn** tương phản cho control disabled. Đây là gu, không phải luật.
- **`order-2 lg:order-1`** (tailwind-responsive) làm thứ tự thị giác lệch thứ tự DOM, có thể vi phạm WCAG 1.3.2/2.4.3. Chỉ dùng khi thứ tự đọc vẫn hợp lý.
- **`transition-all`** xuất hiện trong shadcn-accessibility (`transition-all motion-reduce:transition-none`), trái luật "chỉ transform/opacity" của chính nguồn.
- **Reset reduced-motion toàn cục `0.01ms !important`**: làm hỏng các logic dựa vào transitionend và spinner. Nên tắt có chọn lọc. Chính ux #119 cũng cấm phụ thuộc animationend.
- **Spring physics, haptic, swipe-down to dismiss, bottom-nav ≤5, safe-area**: luật mobile, không đưa vào uiux-web, hoặc chỉ ghi chú cho web mobile.
- **Smooth scroll `html{scroll-behavior:smooth}`** (ux #1, mức High) phải kèm tắt khi reduced-motion. Mức High là quá tay.
- **Dữ liệu ngành và style là gu, có chỗ phản a11y hoặc phản thực tế**:
  - Healthcare/Mental Health → **Neumorphism** (tương phản thấp kinh điển), mâu thuẫn ngay với `must_have: wcag-aaa` trong cùng dòng.
  - Financial Dashboard → "Dark Mode (OLED)", anti-pattern "Light mode default". Thực tế kế toán/ERP mặc định nền sáng.
  - SaaS (General) → Glassmorphism.
  - Fintech/Financial → "number animations (count-up)". Với số tiền thật, count-up làm người dùng đọc nhầm giá trị trung gian; nên hiện ngay.
  - E-learning → "No gamification" là anti-pattern. Đây là gu.
- **Brand compliance "primary 60–70% diện tích"** (color-palette-management): áp quy tắc 60-30-10 sai chỗ. Với UI sản phẩm thì nền trung tính chiếm đa số, primary chỉ khoảng 5–10% (CTA, trạng thái active). Approval-checklist lại ghi 60/30/10, tức tự mâu thuẫn.
- **Màu trạng thái mặc định** (#22C55E, #F59E0B làm nền đặc với chữ trắng) không đạt 4.5:1. Mức 3:1 chỉ đủ cho icon/viền.
- **"Cursor-pointer trên mọi phần tử bấm được"** là quy ước web phổ biến, nhưng một số hệ thiết kế (Apple, GitHub Primer) chỉ dùng cho link. Đây là gu, không phải lỗi.
- **Breakpoint 375/768/1024/1440** khác với mặc định Tailwind 640/768/1024/1280. Cần chọn một bộ trong uiux-web và dùng nhất quán.
- **Skill copy và plugin copy lệch nhau** (react.csv, nuxt-ui.csv, threejs.csv, core.py, design_system.py). Skill copy mới hơn (2026-10-29). Nếu cần trích thêm thì lấy từ `C:\Users\My laptop\.claude\skills\ui-ux-pro-max\`.

## Bỏ

- `styles.csv` (88 phong cách, 150 KB), `colors.csv` (192 bảng màu hex), `typography.csv` (74 cặp font, không kiểm tiếng Việt), `landing.csv`, `icons.csv`, `phosphor-icons-upstream.json`, `google-font-licenses.json`, `google-fonts.csv`: catalog gu, nặng, phải bảo trì. Phần đáng giữ đã rút ở trên (font VN, nguyên tắc landing trung thực).
- Cột Style_Priority / Color_Mood / Typography_Mood / Key_Effects của `ui-reasoning.csv` và `products.csv`: gu, có chỗ phản a11y.
- `stacks/*.csv` cho Angular, Astro, Avalonia, Flutter, JavaFX, Jetpack Compose, Laravel, Nuxt, React Native, Svelte, SwiftUI, Three.js, Uno, UWP, Vue, WinUI, WPF: ngoài stack web React/Tailwind/shadcn. Flutter và mobile đã có uiux-app-mobile.
- `react.csv` và `react-performance.csv` phần thuần code (hooks, TypeScript, JS perf như hoist RegExp hay Set lookup): thuộc chuẩn code React, không thuộc chuẩn UI/UX. Chỉ giữ các mục đã đưa vào 10.
- `app-interface.csv`, phần lớn `pro-rules.md`: native mobile.
- Plugin `design` (logo/CIP/icon qua Gemini, 55 style logo), `banner-design`, `slides` (+ `search-slides.py`, `generate-slide.py`, `fetch-background.py`, `slide-token-validator.py`, `html-token-validator.py`): ngoài phạm vi UI web. html-token-validator chỉ quét slide/infographic.
- `ui-styling/references/canvas-design-system.md` + `canvas-fonts/`: thiết kế poster/canvas "museum-quality", không phải UI sản phẩm.
- `ui-styling/scripts/shadcn_add.py`, `tailwind_config_gen.py`: bọc CLI shadcn và config Tailwind v3. Thừa với `npx shadcn@latest` và Tailwind v4 `@theme`.
- `tailwind-utilities.md`, `tailwind-customization.md`, `shadcn-components.md`: tài liệu tham khảo chép lại docs chính thức, dễ lỗi thời. Dùng `https://ui.shadcn.com/llms.txt` và docs Tailwind thay thế.
- `brand/references/voice-framework.md`, `messaging-framework.md`, `asset-organization.md`, `update.md`: khung marketing chung chung. Chỉ có thể mượn ý "3–5 tính cách thương hiệu, mỗi cái có Do/Don't + bảng đổi giọng theo ngữ cảnh" cho 05/13.
- `scripts/tests/`, `validate_data.py`, `.github/workflows/*`, README đa ngôn ngữ, `cli/`: hạ tầng bảo trì của repo gốc.
- Luật Spatial UI/visionOS (ux #94–95), luật 3D asset (ux #97): ngoài phạm vi.
