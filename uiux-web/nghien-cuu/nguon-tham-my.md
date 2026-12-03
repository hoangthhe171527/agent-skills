# Nguồn: nhóm thẩm mỹ (hallmark, design-taste ×3, gpt-taste, high-end, frontend-design, minimalist, brutalist, stitch)

Ghi chép rút từ 10 skill (đọc 2026-11-27). Các skill này sẽ bị xoá, nên mọi số đo, luật và đường dẫn tài sản đáng giữ đều nằm ở đây.
Phạm vi của uiux-web: chuẩn web CHUNG cho mọi loại dự án (LMS, ERP, CRM, ecom, fintech, đặt chỗ, y tế, SaaS, landing, portfolio…). Viomni chỉ là một gói thương hiệu mẫu. Vì vậy luật landing vẫn giữ, và mỗi luật có cột **Phạm vi**.

**Viết tắt nguồn:** HM = hallmark · DT = design-taste-frontend (bản chính, "tasteskill v2") · DT1 = design-taste-frontend-v1 · DTX = design-taste-frontend-v2-experimental · GPT = gpt-taste · HE = high-end-visual-design · FD = frontend-design · MIN = minimalist-ui · BRU = industrial-brutalist-ui · ST = stitch-design-taste.
**Phạm vi:** Chung · App (màn người dùng làm việc trong đó: bảng, form, dashboard, cài đặt, inbox; ERP/CRM/admin/LMS quản trị/fintech) · Mkt (landing, trang marketing, portfolio, trang sản phẩm) · ND (nội dung đọc dài: blog, tài liệu, bài học).
**Độ mạnh:** cứng (đúng/sai kỹ thuật, trợ năng, trung thực, hoặc có số đo bằng chứng mạnh) · khuyên (mặc định tốt, có thể lệch nếu có lý do ghi lại) · gu (sở thích của tác giả skill, không có bằng chứng).

---

## Tóm tắt từng nguồn

| Nguồn | Triết lý | Độ tin cậy |
|---|---|---|
| **HM** hallmark v2.0 (182 file) | "Trông như được làm, không như được sinh ra." Có một **Floor** (16 luật không được miễn), các **cổng (gate)** theo 3 hạng Floor / Reflex (miễn được nếu ghi lý do) / Finish (chi tiết hoàn thiện), linter `sloplint.mjs` kiểm tĩnh + render, và chia ba phạm vi page / component / **app screen** (với app thì bỏ luật hero/fold/ngân sách chữ). Kho kiến thức tay nghề rất dày: craft, trạng thái, vi tương tác, dark mode, data-viz, responsive, export token sang Tailwind v4/shadcn. | Cao về kỹ thuật và trợ năng (số đo cụ thể, kiểm được bằng máy). Phần "house rule" (cấm eyebrow, cấm chữ hoa giãn cách, cấm dấu chấm giữa) là gu nhưng ghi rõ là gu. |
| **DT** design-taste-frontend v2 | Chỉ đạo nghệ thuật rút từ nghiên cứu **247 site gallery** (One Page Love, Awwwards) + **23 màn sản phẩm thật** (app-screens.md). Script bốc thăm hướng thiết kế, `inspect.mjs` đo trên Chrome thật, vòng phê bình theo thang Awwwards. Nhấn mạnh: bỏ đồ trang trí mới là một nửa; nửa kia là **chất** (chữ to hơn, nội dung đầy đủ, hình thật). | **Cao nhất trong cụm**: phần lớn số đến từ đo pixel, có median và tỉ lệ (vd "icon trong ô màu: 1% site điểm cao vs 28% site yếu"). Tự ghi rõ luật nào là "house rule"/gu của chủ (cấm hairline, mono, violet). `app-screens.md` là tài liệu ERP/dashboard giá trị nhất trong cả cụm. |
| **DT1** v1 | 3 núm vặn (VARIANCE 8 / MOTION 6 / DENSITY 4), quy ước React/Next/Tailwind, kho "creative arsenal" (glass, magnetic, perpetual motion, bento 2.0). | Thấp. Tự mâu thuẫn (cấm animate layout nhưng khuyên `transition: all`). Chỉ giữ vài rào kỹ thuật. |
| **DTX** v2-experimental (1228 dòng) | Đọc brief → "Design Read" một dòng → núm vặn có bảng suy luận → chọn design system chính thống → kỷ luật bố cục (hero vừa màn, đếm eyebrow, cấm zigzag 3 lần) → **pre-flight 60 ô**. Có giao thức redesign + bảo toàn SEO. | Trung bình. Luật cứng dạng đếm được rất tiện để chấm; nhiều luật rút từ "production tests" nhưng không có số liệu công bố. Tự nhận phạm vi là landing/portfolio, KHÔNG cho dashboard. |
| **GPT** gpt-taste | Giả lập RNG Python để chọn layout, khung AIDA, GSAP pin/scrub, bento không lỗ (`grid-flow-dense`), H1 tối đa 2–3 dòng. | Thấp, gu nặng (khuyên glass pill, radial blur, hover scale mọi card: trái với HM/DT). Giữ: luật H1 2–3 dòng, bento khít, cấm meta-label "SECTION 01". |
| **HE** high-end-visual-design | "Agency $150k": Double-Bezel (vỏ ngoài + lõi trong, bán kính đồng tâm), nút lồng icon, nav đảo kính, chuyển động lò xo. | Thấp, gu. Trái HM/DT ở nhiều điểm (eyebrow pill, `transition-all`, glass). Giữ làm **biến thể premium** + vài rào hiệu năng (blur chỉ trên phần tử fixed). |
| **FD** frontend-design (bản của Anthropic) | Bắt nguồn từ chủ đề; kế hoạch token (4–6 màu hex, chữ, layout ASCII, nguyên tắc) → tự soát xem có ra mặc định không → mới code. Liệt kê **5 cụm dấu hiệu AI** (kem + serif + đất nung #D97757; đen + xanh axit; báo giấy hairline; bộ thẻ SaaS; khung chữ hoa/dấu chấm giữa/mũi tên). Phần viết chữ giao diện rất tốt. | Cao về tư duy và microcopy; ít số. |
| **MIN** minimalist-ui | Tối giản "kiểu tài liệu" (kiểu Notion): đơn sắc ấm, viền 1px #EAEAEA, pastel nhạt cho tag, nút #111. | Gu (phong cách cố định) → biến thể. Một số mục trái Floor HM (khung cửa sổ macOS giả, tag chữ hoa). |
| **BRU** industrial-brutalist-ui | Swiss Print (nền giấy, chữ đen nặng, đỏ #E61919) hoặc Tactical Telemetry (CRT tối, mono). Góc 90°, viền thấy rõ, `gap:1px` để kẻ lưới. | Gu (phong cách cố định) → biến thể. |
| **ST** stitch-design-taste | Sinh `DESIGN.md` cho Google Stitch: không khí, màu có tên + hex + vai trò, chữ, component, layout, chuyển động, danh sách cấm. | Trung bình. Khung DESIGN.md dùng được; nội dung luật là bản sao DT1 (lò xo, perpetual loop, cấm Inter). |

---

## Luật kiểm được theo chương

### 01 · khung điều hướng

| Luật | Số đo | Nguồn | Độ mạnh | Phạm vi |
|---|---|---|---|---|
| Sidebar chỉ dùng khi có nhiều hơn khoảng 7 điểm đến; ít hơn thì dùng top bar. Sidebar gập thành menu khi hẹp | > ~7 đích; gập dưới 60rem | HM | khuyên | App |
| Sidebar có nhãn, rộng theo chuẩn | 210–292px, median 230, phổ biến 224–240 | DT (đo 23 màn) | cứng | App |
| Hàng menu: vùng bấm 32px, bước 34px; icon outline 14–20px (median 16) nét ~1.5; nhãn 14px/400, cách icon 8–10px | như cột trái | DT | khuyên | App |
| Mục đang chọn = viên xám trung tính, nhãn giữ nguyên; trên nền tối chỉ đổi độ sáng. Thanh màu bên trái chỉ gặp 1/23 màn | viên: bo 4–16 (median 8), lùi 8–14px, nền ~#e9e9e9–#ededed | DT | khuyên | App |
| Không đặt sidebar tối hoặc bão hoà màu cạnh canvas sáng | 0/17 màn sáng làm vậy | DT | khuyên (bằng chứng) | App |
| Nhãn nhóm menu viết hoa đầu câu, xám, không viết hoa toàn bộ | 12–13px; khoảng trên 22–56px | DT, HM(67) | cứng | App |
| Đầu shell ghi tên + dấu của sản phẩm và phạm vi (workspace/công ty) dạng switcher hoặc breadcrumb | — | DT | cứng | App |
| Số đếm trên mục menu chỉ cho hàng đợi cần xử lý, nhãn nói rõ đếm cái gì ("Yêu cầu 5") | — | DT | khuyên | App |
| Mục menu mở màn khác, không phải anchor cuộn trong một trang dài | — | DT | khuyên | App |
| Top bar phải chứa thứ có thật (tìm kiếm, switcher, tên đối tượng). Không để top bar trống | cao 44–51px (median 48) hoặc 64px kèm rule 1px; 9/23 màn không có top bar | DT | khuyên | App |
| Ô tìm kiếm top bar có gợi ý phím tắt | ~548×32 giữa cửa sổ, hoặc 457–537×36 | DT | khuyên | App |
| Bảng lệnh Ctrl/Cmd+K mở tức thì, ô nhập giữ focus suốt; vạch chọn trượt bằng transform, các hàng không di chuyển; Enter chọn, Esc đóng; chỉ fade ở lần mở đầu, không fade khi lọc | trượt 120ms | HM | cứng | Chung |
| Tab gạch chân đặt trên rule 1px full-width; vạch chọn dày 1–4px (median 2), rộng bằng nhãn hoặc dư 8–11px | — | DT | khuyên | App |
| Segmented control rộng bằng các lựa chọn; chỉ full-width dưới ~480px | — | DT | khuyên | Chung |
| Hàng tab cuộn ngang khi thiếu chỗ, không xuống dòng | — | HM | cứng | Chung |
| Bộ lọc/tab/phân trang lưu trong URL | — | HM | cứng | App |
| Nav marketing: một dòng, wordmark + 3–5 link + một action; chiếm không quá ~1/10 màn đầu | cao 56–80px (HM), mặc định 64–72, tối đa 80 (DTX); median 3 link (DT) | HM, DT, DTX (3/10) | cứng | Mkt |
| Logo dẫn về trang chủ, có `aria-label` | — | HM | cứng | Chung |
| Trên điện thoại sidebar thành top bar 48px + sheet toàn màn (nav, switcher, tài khoản), hoặc thanh đáy 4–5 đích. Sidebar còn chiếm trên 30% bề rộng điện thoại = FAIL | 48px; ≤30% | DT | cứng | App |
| Nút nổi (FAB) chỉ khi là action chính duy nhất của màn và không che gì ở mọi bề rộng | 24–56px | DT | khuyên | App |
| Không đặt nav cố định đè lên nội dung ở bất kỳ vị trí cuộn nào (pill nổi là chỗ hay đè nhất) | — | DT | cứng | Chung |
| Không có hai phần tử `position: sticky; top: 0` chồng nhau | phần tử thứ hai `top: var(--banner-height)` | HM (Floor 56) | cứng | Chung |

### 02 · khuôn trang

| Luật | Số đo | Nguồn | Độ mạnh | Phạm vi |
|---|---|---|---|---|
| Mỗi màn app trả lời **một câu hỏi** trước. Khối lớn nhất mang câu trả lời; con số lớn nhất trả lời câu ở hàng tiêu đề | khối chính ~200–360px cao | DT | cứng (bằng chứng) | App |
| Có **một phát hiện** ("9 người không đến trong khi 8 người chờ chỗ") đặt ở dòng dưới tiêu đề, cạnh action nó dẫn tới | — | DT | khuyên | App |
| Ở 1440×900, mọi khối brief yêu cầu đều thấy được tiêu đề + vài hàng đầu; danh sách dài cắt 4–6 hàng + "Xem tất cả"; khối gấp (hạn, SLA, lỗi) đứng trước bảng dài | 4–6 hàng | DT | cứng | App |
| Việc làm nhiều nhất cách màn đầu **một cú bấm** (nút chính ở hàng tiêu đề, action trên chính hàng cần làm) | 1 click | DT | cứng | App |
| Tiêu đề màn là danh từ, không chào hỏi (chào chỉ hợp trang chủ cá nhân); mỗi màn đúng một h1 | 18–32px (median 24), 600–700 | DT, HM | cứng | App |
| Dòng phụ dưới tiêu đề nói về dữ liệu (phát hiện, kỳ, phạm vi), không nói về giao diện ("trang này hiển thị…") | 14–16px xám | DT | khuyên | App |
| Bên phải tiêu đề chỉ có action thật, hoặc dấu thời gian cập nhật + nút làm mới | — | DT | khuyên | App |
| Dashboard: ít số hơn nhưng thật: một số chính, một biểu đồ hỗ trợ, một bảng. Không dựng tường KPI/đồng hồ | 1+1+1 | HM | khuyên | App |
| Màn danh sách đầy đủ: ghi tổng ở trên, header bảng dính khi cuộn, phân trang ở cuối có ghi khoảng ("1–50 / 1.284") | — | DT | cứng | App |
| Cột phải (right rail) chỉ cho luồng phụ ổn định (gần đây, chi tiết đối tượng đang chọn) | `1fr 384px`, gap 24 | DT | khuyên | App |
| Danh sách điều khiển pane chi tiết (inbox, hàng đợi): hàng đang chọn dùng nền `--active` của menu, không trông như focus ring hay hover | — | DT | cứng | App |
| Cài đặt: mỗi mục là một hàng: cột nhãn (tiêu đề 16/500 + mô tả 14 xám) cạnh panel; các mục ngăn bằng rule 1px | nhãn ~450, panel ~700 (#fafafa, bo 16, pad 16); rule cách 32px trên/dưới | DT | khuyên | App |
| Cài đặt: mỗi vùng (chung, thành viên, thanh toán, thông báo) là một màn riêng có h1 riêng; không làm một trang dài cuộn tới anchor | — | DT | cứng | App |
| Mỗi màn cài đặt chỉ một cách lưu: tự lưu kèm dấu "Đã lưu", hoặc một nút Lưu cuối mỗi panel. Không trộn hai kiểu | — | DT | cứng | App |
| Cạnh control cài đặt có bản xem trước kết quả (email mời, thông báo, hoá đơn kỳ tới) | — | DT | khuyên | App |
| Thao tác phá huỷ ở mục riêng cuối trang, nút chữ hoặc viền màu negative, ghi hậu quả, xác nhận gọi đúng tên đối tượng | — | DT, HM | cứng | App |
| Lịch/timeline: cột người 160–220px, nhóm theo đội; ngày kẻ 1px, cuối tuần tối hơn một bậc, hôm nay = vạch 1px màu dữ liệu; thanh cao 20–24px bo 4; mỗi loại booking một dấu riêng (nghỉ phép = nền nhạt, ốm = gạch chéo 1px, chờ duyệt = viền đứt) | bước 32px (40–44 nếu có dòng phụ) | DT (house) | khuyên | App |
| Landing dựng theo **giải phẫu của việc** khách đến làm (đăng ký, đặt chỗ, mua, tải, thuê…), không theo khuôn hero → 3 tính năng → CTA → footer | — | HM, DT, DTX, FD (4/10) | cứng | Mkt |
| Viết "luận điểm" trước: mỗi section = một khẳng định + bằng chứng; section không có khẳng định thì xoá | 1 dòng/section | DT | khuyên | Mkt |
| Hero: tiêu đề + một câu + action chính cùng thấy được ở 1280×800 không cần cuộn | 1280×800 | HM (Floor 12), DTX, GPT | cứng | Mkt |
| Hero tối đa ~4 phần tử chữ; cấm tagline dưới CTA, dải "được tin dùng bởi", giá, bullet trong hero (chuyển xuống section dưới) | ≤4 | DTX | khuyên | Mkt |
| Hero padding trên tối đa ~6rem; thừa chiều cao thì tăng cỡ hình/chữ, không thêm chữ | ≤ `pt-24` | DTX, HM | khuyên | Mkt |
| 6–9 section kể cả hero và footer (5 nếu brief mỏng); ≤ 450 chữ hiển thị/trang; ≤ ~80 chữ trong mỗi cửa sổ 900px | như cột trái | HM (Floor 13, gate 58) | gu (house rule) | Mkt |
| Hai section liền nhau không cùng bố cục; zigzag ảnh-chữ tối đa 2 lần liên tiếp; trang 8 section dùng ≥ 4 họ bố cục | 2; 4/8 | DTX, HM, DT (3/10) | khuyên | Mkt |
| Kết trang bằng chính việc khách đến làm (đặt chỗ, khung mua, nút tải, ngày + địa chỉ), không mặc định ô nhận email | — | HM (85) | khuyên | Mkt |
| Footer là phần kết có thiết kế, không phải sơ đồ site 4 cột | cao 200–400px | HM, DT | khuyên | Mkt |
| Bảng giá: nhấn một gói bằng nút + một chữ, không đổi màu thẻ; nút các gói thẳng hàng ở đáy | — | HM | khuyên | Mkt |
| Câu tuyên bố/trích dẫn lớn đánh dấu là `<p>`/`<blockquote>`, không phải heading | ≤36px desktop, ≤24px phone, ~25 chữ, ≤3 dòng | DT | khuyên | Mkt |
| Trang đọc dài: line-height cao hơn, measure hẹp hơn | lh 1.65–1.75; 60–75ch | HM | cứng | ND |

### 03 · bố cục

| Luật | Số đo | Nguồn | Độ mạnh | Phạm vi |
|---|---|---|---|---|
| Khoảng cách theo thang token; giá trị thô ở chỗ đã có token = lỗi; tối đa 3 "chỉnh quang học" lệch thang | 2·4·8·12·16·24·40·64·96·144 | HM (Floor 24a) | cứng | Chung |
| App theo nền 4px: gap thẻ 6–24 (median 16), padding thẻ 12–34 (median 20), khoảng giữa nhóm 24–64; **một** giá trị gutter cho cả ngang và dọc (trộn 12/16, 20/24 bị bắt ở 8/23 màn) | như cột trái | DT | cứng (bằng chứng) | App |
| Phép cộng lưới phải khép: ghi phép tính vào comment (vd `3×372 + 2×17 = 1152`) | — | DT | khuyên | App |
| Số cột chọn theo số mục; không để ô mồ côi ở hàng cuối; thẻ lẻ thì cho span. Bento có đúng số ô bằng số nội dung | 4 KPI → 4 cột | DT, HM(F20), DTX, GPT (4/10) | cứng | Chung |
| Các thẻ cùng hàng chung mép đáy (`ragged-row`). Thẻ bị kéo giãn chỉ được ghim action/tổng ở đáy, không ghim chú thích | dải trống trong thẻ > 40px = cảnh báo | DT | cứng | App |
| Bảng ≤5 cột hoặc danh sách ≤6 hàng không kéo full canvas; ghép cặp với khối kế bên | ~760px ở 1440 | DT | khuyên | App |
| Một mép trái chạy từ header tới hàng cuối; cả trang chỉ 2–3 đường neo chữ (6 đường = đặt từng thứ một) | 2–3 | DT | khuyên | Chung |
| Container marketing: có giới hạn và căn giữa; ở 1920 gutter tăng, measure và số cột lưới giữ nguyên | cap 1360–1520, gutter ≥ 120 ở 1920 | HM (Floor 14) | cứng | Mkt |
| Canvas app: fluid padding 17–64 (median 29), nội dung 1120–1312px; hoặc cột giữa 1100–1250px. Cột hẹp 624/864 bị đánh dấu lãng phí | như cột trái | DT | khuyên | App |
| Lưới 12 cột, gap 32px, gutter 64px ở 1440 | — | HM | khuyên | Mkt |
| Khoảng giữa section marketing rõ lớn hơn mọi khoảng bên trong, và thay đổi giữa các chỗ nối | 120–176 (HM), 120–240 (DT, median ~240) | HM, DT | khuyên | Mkt |
| Khoảng trên heading ≥ 2× khoảng dưới heading | 2× | HM(71), DT | cứng | Chung |
| Hai breakpoint dùng chung cả trang, đơn vị rem | 60rem (layout), 40rem (chữ); gutter 24 → 16px | HM | khuyên | Chung |
| Dưới 60rem: lưới nhiều cột thành một cột, sticky thôi dính, sidebar/cột lọc desktop thành menu hoặc disclosure | — | HM | cứng | Chung |
| Tablet (641–1100px) là một dải riêng: sidebar gập, bảng giữ 4–5 cột với dòng phụ; hai panel xếp chồng khi một cái dưới ~340px | — | DT | khuyên | App |
| `overflow-x: clip` trên cả `html` và `body`; không `hidden` (làm hỏng sticky), không `100vw` | — | HM (Floor 4) | cứng | Chung |
| Chiều cao full màn dùng `dvh`/`svh`, không `vh`/`h-screen` | `min-h-[100dvh]` | HM, DT1, DTX, HE, ST (5/10) | cứng | Chung |
| Track lưới chứa ảnh dùng `minmax(0,1fr)`; heading lớn có `overflow-wrap: break-word; min-width: 0`; con flex cần co thì `min-width: 0` | — | HM (Floor 5) | cứng | Chung |
| Dùng CSS Grid cho khung trang, Flex trong component; không dùng phép toán phần trăm kiểu `w-[calc(33%-1rem)]` | — | HM, DT1, DTX, ST | cứng | Chung |
| Mật độ = ba thông số di chuyển cùng nhau: bước hàng, padding, cỡ chữ. Không thu chữ mà giữ padding | thưa 6–25 điểm dữ liệu: pad 20–24, hàng 56–92, chữ 14–16 · vừa 25–50: hàng 44–56, pad 16–24 · dày ~120: chữ 13, hàng list 28, hàng bảng 42, pad 32 | DT | cứng | App |
| Khoảng trống "được đặt" (lưới cố định, gap lặp lại) trông bình tĩnh; khoảng trống "bị thừa" (lưới không khớp dữ liệu, cột trống mọi hàng, thẻ giãn) trông dở dang | — | DT | khuyên | Chung |
| Bậc bề mặt: khoảng trắng → hairline 1px → giếng tô nền → thẻ (viền **hoặc** bóng, không cả hai). Không thẻ trong thẻ, không thẻ trắng trên trang tô màu | — | HM (Floor 11 + gate 4), DT, FD | cứng | Chung |
| Bán kính: mỗi cấp lồng một giá trị, đồng tâm `trong = ngoài − padding` (≥ 2px) | — | HM, HE | cứng | Chung |
| Bán kính hai cực: chặt 4–8px hoặc mềm 16–24px; 11–12px hiếm; control theo thẻ; lồng nhau giảm dần (20, 10, 8, 5, 4); ≤ 3 bán kính panel/màn | như cột trái | DT (đo), DTX (khoá hình dạng) | khuyên | Chung |
| Thang z-index 8 bậc, không rải `z-50` tuỳ tiện | base 1 · raised 10 · dropdown 100 · sticky 200 · sticky-nav 300 · modal 400 · toast 500 · tooltip 600 | HM, DT1, DTX, HE | cứng | Chung |

### 04 · thành phần

| Luật | Số đo | Nguồn | Độ mạnh | Phạm vi |
|---|---|---|---|---|
| Một nút tô đầy (primary) mỗi màn (dialog tính là màn riêng); không hai nút tô đầy cạnh nhau; nút phụ là viền hoặc chữ | 1 | HM(F4), DT, DTX, ST (4/10) | cứng | Chung |
| App: primary thường là gần-đen; 12/23 màn không có nút tô đầy nào | `#1d1f20`, nhãn trắng | DT | khuyên (bằng chứng) | App |
| Chiều cao control: marketing 44–52; app 32–40 kèm vùng bấm 44 (48 với con trỏ thô); các control cùng hàng cùng cao; tối đa 2 cỡ nút cách nhau ≥ 6px | app đo được 27–40, median 34, hay gặp 32 và 36 | HM, DT | cứng | Chung |
| Input cao bằng nút bên cạnh; độ dày viền không đổi giữa các trạng thái; focus ring là `outline` (lùi vào trong với input), không đổi border | outline 2px, offset −3px | HM (39a), DT | cứng | Chung |
| Disabled = 3 kênh cùng lúc: `opacity: .55` + `cursor: not-allowed` + thuộc tính native (hoặc `aria-disabled` nếu cần focus). Disabled vẫn đọc được và nói vì sao | — | HM, DT | cứng | Chung |
| Field: nhãn cách 4–8px phía trên; dòng helper cách ~4px dưới, giữ chỗ `min-height: 1lh`; lỗi thay helper trên cùng dòng; chừa slot phải ~24px cho nút xoá/icon lỗi/spinner để không nhảy | như cột trái | HM (F14) | cứng | Chung |
| App form: nhãn 14/500 cách 8–10px; input 38–40px bo 8–10; 16px giữa các field; 24px từ mô tả tới nhãn đầu; input nền trắng viền 1px #e5e7eb kể cả trên panel xám | như cột trái | DT | khuyên | App |
| Không floating label, không placeholder thay nhãn; placeholder chỉ ghi định dạng ("01/01/2026") | — | HM, DT, DTX, DT1, ST (5/10) | cứng | Chung |
| Kiểm hợp lệ khi blur (sau khi đã chạm), sau đó theo từng lần nhập; không ở phím đầu tiên. Submit chỉ khoá khi đang gửi; submit lỗi thì focus field sai đầu tiên | — | HM | cứng | Chung |
| Mỗi field có `name`, `autocomplete`, `type`, `inputmode` đúng; không chặn dán; mọi `<button>` có `type` | input 16px trên mobile | HM | cứng | Chung |
| Toggle: on = xanh semantic hoặc gần-đen, không dùng màu thương hiệu | 28×16 – 33×20 | DT | khuyên | App |
| Select native với chevron tuỳ biến trên wrapper; checkbox/radio native + `accent-color`; combobox: listbox không đẩy nội dung, `aria-expanded`, mũi tên/Enter/Esc | textarea `min-height: 6rem`, `resize: vertical` | HM | cứng | Chung |
| Bảng: header 11–14px (median 12), weight thường, xám, viết hoa đầu câu; **không** dải nền header; không viết hoa toàn bộ | header row 36–40px | DT (0/11 có dải nền), HM | cứng | App |
| Hàng bảng: một dòng 36–53px (median 45); hai dòng có media 56–92px (median 72); dòng 2 nhỏ hơn một cỡ, xám, cách ~21px | như cột trái | DT | cứng (bằng chứng) | App |
| Không zebra (0/23); rule hàng 1px đậm hơn bề mặt 3–7%; chỉ rule ngang, không viền ngoài, không bọc bảng trong thẻ | #ededed–#f4f4f4 trên trắng | DT, HM | cứng | App |
| Số căn phải, chữ số tabular; header cột số căn phải sát giá trị; cột định danh chiếm 1/3–1/2 bề rộng và không bao giờ là cột bị cắt | — | DT, HM | cứng | App |
| Glyph sắp xếp chỉ hiện ở cột đang sắp; checkbox chỉ khi có thao tác hàng loạt (18px, nét 2, bo 3) | — | DT | khuyên | App |
| Action trên hàng: không có, hoặc một kebab cuối hàng; khi hàng cần làm (hoá đơn phải trả, đơn phải đóng) dùng nút ghost/chữ trong một cột cố định cùng bước hàng | — | DT | khuyên | App |
| Hai số đo xếp chồng trong một ô (số đếm trên % xám 12px; ngày trên giờ), cùng mép phải | — | DT | khuyên | App |
| ID: mono cỡ body, cắt ~8 ký tự + "…" + icon chép 12px | 8 ký tự | DT | khuyên | App |
| Status pill: chữ ≥ 11px, nền nhạt + chữ đậm cùng sắc; một dấu trạng thái mỗi hàng; pill không bao giờ bị bóp (`flex:none; white-space:nowrap`); nền bão hoà + chữ trắng chỉ khi dưới ~1/5 số hàng mang nó | cao 15–28 (median 20), chữ 12/500; xanh #dcfae5/#04250e, đỏ #ffedea/#831c1e, cảnh báo #fffbeb/#92400e | DT | cứng | App |
| Media trong hàng: logo 16px, avatar 24–32, hàng hai dòng 48–50; một slot media cố định để chữ thẳng mép | gap media–chữ 10–16 (median 12) | DT | khuyên | App |
| Danh sách tổng quan không phân trang (0/23): cắt hàng + "Xem tất cả" + ghi tổng | — | DT | cứng | App |
| KPI: không icon trong vòng tròn màu (0/23), không sparkline (0/23), không ô tô màu. Mặc định: một khung chia bằng divider 1px; nhãn ở trên giá trị | giá trị 16–40 (median 24), không bao giờ ≥ 48; nhãn 12–16 (median 14); giá trị ≈ 1.7× nhãn | DT, HM | cứng (bằng chứng) | App |
| Con số trả lời câu hỏi của màn lớn hơn hẳn các số anh em | 30–36px, ≥ 1.3× | DT | khuyên | App |
| Delta: màu nói **tốt/xấu**, không nói lên/xuống (chi phí, lỗi, độ trễ giảm là tốt); thay đổi bằng 0 hoặc không xác định = xám; từ 0 thì ghi "+4 (mới)"; kỳ so sánh ghi bằng chữ ("so với 30 ngày trước") | delta 10–15px, không lớn hơn nhãn | DT | cứng | App |
| Chọn dạng biểu đồ theo câu hỏi: 1 giá trị → ô số; 2–5 giá trị → hàng số hoặc thanh ngang; theo thời gian → đường; > ~7 nhóm → bảng; phần của tổng → thanh xếp chồng 100% | — | HM, DT | cứng | Chung |
| Biểu đồ: 3–5 gridline ngang 1px liền; không trục y kẻ đường; tick y 4–7, bước tròn, tick trên cao hơn max; nhãn x 4–8, không xoay; đường 2px đoạn thẳng (không spline), không marker; cột góc vuông hoặc bo đầu ≤ 2–4px, dày ≤ 24px; trục cột/đếm bắt đầu từ 0 | như cột trái | HM, DT | cứng | Chung |
| Một sắc mỗi biểu đồ; một chủ thể giữ một màu khắp màn; ≤ 4 sắc/màn (> 6 = FAIL); sắc đó đặt trên phần tử dữ liệu chính; không chú giải cho một chuỗi; chú giải ≤ 5 mục, swatch chính là dấu thu nhỏ | 4/6 | DT, HM | cứng | Chung |
| Một trục y; không bao giờ trục kép, hai đơn vị → hai biểu đồ nhỏ | — | HM | cứng | Chung |
| Chú thích sự kiện bất thường (bước nhảy > ~3× thay đổi thường); đường tham chiếu đứt 1px có nhãn ở đầu; dự báo sau hôm nay vẽ đứt | — | DT | khuyên | App |
| Kích thước plot | cao 112–264 (median ~195), rộng 316–1136 (median ~570); trên phone full width 160–200 cao | DT | khuyên | App |
| Dialog: `<dialog>` + `showModal()`, `inert` trang phía sau; đóng bằng Esc, bấm nền, nút đóng; focus đầu vào phần tử tương tác đầu tiên (không phải nút đóng); modal là phương án cuối sau sửa tại chỗ/disclosure | `max-height: min(80dvh, 40rem)` | HM | cứng | Chung |
| Popover/menu: Popover API, anchor positioning, lật khi cách mép < 16px; không đặt trong cha `overflow: hidden` | 16px | HM | cứng | Chung |
| Tooltip: hover chờ 800–1000ms, focus 0ms; giữ khi trỏ di vào tooltip; Esc đóng (WCAG 1.4.13); dạng chữ trần hoặc hộp không mũi tên | — | HM (Floor 17), DT | cứng | Chung |
| Toast chỉ cho lỗi và hiệu ứng người dùng không thấy được; thành công đã thấy thì im lặng; một góc; dừng tự ẩn khi hover/focus; toast lỗi có "Thử lại" và không tự biến mất | dừng 4–6s | HM, FD | cứng | Chung |
| Hoàn tác thay cho xác nhận: thao tác đảo được chạy ngay + "Hoàn tác"; thao tác không đảo được (xoá tài khoản) bắt gõ tên đối tượng | Hoàn tác 5–10s | HM | cứng | Chung |
| Chép vào clipboard: nhãn đổi thành "Đã chép", không toast | 2.5s | HM | khuyên | Chung |
| Icon: một thư viện, một độ nét, đúng lưới, `currentColor`; không đặt trong ô màu; không emoji làm icon | 16/20/24/32px; nét 1.5 hoặc 2 | HM (Floor 11), DT, DT1, DTX, MIN, ST (6/10) | cứng | Chung |

### 05 · nội dung

| Luật | Số đo | Nguồn | Độ mạnh | Phạm vi |
|---|---|---|---|---|
| Thân chữ marketing ≥ 16px; chữ chạy không dưới 12px, chữ chức năng không dưới 11px | 16 / 12 / 11 | HM(75), DT, DT1, ST | cứng | Chung |
| Cỡ chữ app (đo): tiêu đề 24, KPI 24, tiêu đề thẻ 16 (500–600), body/menu/ô 14, nhãn/meta 12, tick trục 12, pill 11–12 (sàn 11) | 4–9 cỡ/màn, median 6; thang gọn: 12/14/16/24, 12/14/18/24, 12/14/16/30 | DT | cứng (bằng chứng) | App |
| Chữ app không phải chữ trưng bày: h1 18–32, không số nào ≥ 48 | inspector cảnh báo ở 34 và 48 | DT | cứng | App |
| Marketing: ít cỡ, cách xa nhau; tối đa 5 cỡ; display ≥ 4× body | median tiêu đề/body = 4.3 (site điểm cao 4.7); hero median 72px (5vw) | DT, HM (tỉ lệ 1.25; app 1.125–1.2) | khuyên (bằng chứng) | Mkt |
| Line-height body 1.5–1.65; app 20px cho chữ 14, 24px cho chữ 16 | — | HM, DT | cứng | Chung |
| Measure 45–75 ký tự (FD: < 80) | 65ch mặc định | HM, DT, DT1, DTX, FD, ST (6/10) | cứng | Chung |
| Tối đa 2 họ chữ (+1 "outlier" chỉ một vai: wordmark, số, code); tối đa 3 weight đang dùng; 700 chỉ một việc mỗi màn | 2 họ / 3 weight | HM, DT, FD, DTX (4/10) | cứng | Chung |
| App: một grotesk (23/23 màn dùng neo-grotesk, 14 chỉ một họ); họ thứ hai chỉ một việc (mono cho ID/số) | — | DT | khuyên (bằng chứng) | App |
| Display: tracking âm, leading chặt; chữ hoa có thể xuống dòng thì line-height ≥ 1.0 | tracking −0.02 đến −0.04em; lh 1.0–1.15 (HM) / 0.85–1.05 (DT) | HM (Floor 55a), DT, DT1 | cứng | Mkt |
| Tiêu đề ≤ 2 dòng ở mọi bề rộng; tính trước bằng `ký tự/dòng ≈ bề rộng ÷ (cỡ × k)` với k = 0.40 (condensed) / 0.50 (grotesk, serif) / 0.58 (chữ rộng, chữ hoa) | hero ≈ 32 ký tự / ~5 chữ (EN) | DT, DTX, GPT (2–3 dòng), HM (3–4/10) | cứng | Mkt |
| Nhãn, chú thích, header bảng, link nav, tag: dùng họ chữ thân, nhỏ hơn một bậc, viết hoa đầu câu, không giãn chữ. Không chữ hoa giãn cách ≤ 15px | tracking ≤ 0.03em | HM (Floor 9 / gate 67), DT, FD, DTX (4/10) | cứng (house) | Chung |
| App: tối đa một nhãn chữ hoa giãn cách mỗi màn (nhãn ngữ cảnh của switcher) | 1 | DT | khuyên | App |
| Không một từ được nhấn riêng trong heading (italic, màu, đậm, gạch chân, highlight); nhấn bằng xuống dòng hoặc dòng thứ hai cỡ khác | — | HM (Floor 3), DT, FD (3/10; DTX cho phép italic/đậm cùng họ) | khuyên | Chung |
| Chữ số tabular cho số so sánh/cập nhật; kiểm rằng font thật có tabular (`tabular-nums` phải đổi bề rộng chữ số) | — | HM(F6), DT | cứng | Chung |
| Số thập phân cố định theo loại số (tiền 2, % 1–2, đếm 0); có dấu phân nghìn; mọi thay đổi có dấu (+/−); không khoảng trắng sau ký hiệu tiền ($) | — | DT | cứng | Chung |
| → **Chuyển sang vi-VN** (đề xuất cho uiux-web): VND 0 số lẻ, dấu chấm phân nghìn (12.500.000 ₫), `Intl.NumberFormat('vi-VN')`; không viết tắt "12,5tr" trong bảng tiền | — | (suy ra) | khuyên | Chung |
| Giá trị thiếu = gạch ngang xám; số 0 thật in ra bình thường ("0 ₫", "0%"); không in "--" ở cỡ giá trị (trông như đang tải) | — | DT | cứng | App |
| Ngày so sánh giữa các hàng căn phải, cùng định dạng; ngày gần dùng chữ ("Hôm nay", "Hôm qua") | (DT dùng ISO; vi-VN: dd/mm/yyyy) | DT | khuyên | App |
| Một sự kiện hiện hai lần là **một biến** trong dữ liệu; tổng và delta tính từ chính các phần đã làm tròn đang hiển thị; mọi con số tương đối nêu mốc so sánh | — | DT | cứng | App |
| Dùng từ nghề của sản phẩm ("Chờ khách phản hồi", "Đến hạn ngày 28"), không danh từ chung ("Mục", "Bản ghi", "Trạng thái") | — | DT | khuyên | App |
| Nút = động từ của hành động ("Lưu thay đổi", không "Gửi"); một hành động giữ một tên suốt luồng (nút "Đăng" → toast "Đã đăng"); một ý định chỉ một nhãn trên cả trang | 1–3 chữ | FD, HM, DT, DTX (4/10) | cứng | Chung |
| Thông báo lỗi: chuyện gì xảy ra, vì sao (nếu biết), làm gì tiếp; không "Oops", không chấm than, không xin lỗi lan man | 1 câu | HM, FD | cứng | Chung |
| Trạng thái trống: cái gì đang trống, vì sao quan trọng, một action | 3 dòng | HM, FD | cứng | Chung |
| Spinner chỉ hiện sau 150–300ms, hiện ít nhất 300ms; quá 2s thì thêm chữ "Đang tải…" | 150–300 / 300 / 2000ms | HM | khuyên | Chung |
| Không bao giờ bịa số liệu, lời chứng thực, tường logo, số khách hàng | — | HM (Floor 8), DT, DTX, FD, DT1, ST (6/10) | cứng | Chung |
| Dữ liệu mẫu phải trông như mẫu, tổng cộng khớp, ngày theo thứ tự; viết assert trong file dữ liệu (`console.assert`) | — | DT, HM | cứng | Chung |
| Phép thử đối thủ (swap/competitor test): thay tên đối thủ vào tiêu đề, nếu vẫn đúng thì viết lại bằng danh từ chỉ sản phẩm này có | — | HM, DT | khuyên | Mkt |
| Tiêu đề section nói khách sẽ thấy/được gì, không nhãn loại ("Tính năng", "Câu chuyện") | ≤ 6 chữ (EN) | HM | khuyên | Mkt |

### 06 · màu và token

| Luật | Số đo | Nguồn | Độ mạnh | Phạm vi |
|---|---|---|---|---|
| Mọi màu và mọi `font-family` qua token khai báo ở `:root`/khối theme; không literal ngoài khối token | — | HM (Floor 1), DT (6/10 nói tương tự) | cứng | Chung |
| OKLCH; bốn lớp: giấy, mực, 5–9 xám trung gian (đều ngả nhẹ về sắc neo), một accent kèm `--accent-ink`; màu focus cùng sắc accent | giấy sáng L 92–98 C .005–.015; giấy tối L 12–18; mực L 16–24 / 88–96; accent C .12–.22; focus C .18–.22, L lệch ≤ 5% | HM | khuyên | Chung |
| Accent là tín hiệu, không phải màu nền: dưới 5% mỗi viewport (tư thế "Restrained") | < 5% (fail > 8%) | HM, DT (2/10) | khuyên | Chung |
| App: màu nằm trên **dữ liệu**, không trên chrome; accent chỉ cho action chính, vùng đang chọn, trạng thái | median ~3% pixel có màu; 17/23 ≤ 5% | DT (đo), HM | cứng (bằng chứng) | App |
| Tư thế màu khai báo trước khi code: Restrained / Committed (một màu 30–60% bề mặt) / Full palette (3–4 vai có tên) / Drenched | — | HM | khuyên | Mkt |
| Tương phản: body 4.5:1 (mục tiêu 7:1) hoặc APCA Lc 60; chữ lớn, icon, focus ring, mép field 3:1 (Lc 45); placeholder cũng 4.5:1 | xám nhạt nhất giữ được trên trắng ≈ #6b6b6b | HM (Floor 40), DT, DTX | cứng | Chung |
| Chữ trên nền màu dùng mực ghép đôi; không chữ xám trên nền màu; panel tối đổi màu chữ ngay trong cùng rule | — | HM (41), DT | cứng | Chung |
| Đường kẻ app ba bậc: mép thẻ ~#eaeaea, rule hàng #efefef–#f4f4f4, viền control ~#d1d5db | ~1.2:1 trên trắng | DT | khuyên | App |
| Chữ ba tầng: chính ~#111, phụ ~#606060, tầng ba vẫn ≥ 4.5:1 | — | DT | cứng | App |
| Xanh trạng thái làm chữ phải đủ tối (#247b50, 5.2:1); pill dùng cặp nhạt/đậm; khi accent là xanh lá thì `--positive` = accent | — | DT | cứng | App |
| Đỏ và xanh không bao giờ là tín hiệu duy nhất; đỏ tối đa một dấu mỗi đối tượng | — | HM, DT | cứng | Chung |
| Không `#000`/`#fff` thuần làm màu ngoài khối token; xám ngả nhẹ về sắc neo | chroma ≥ .005 | HM (7a), DT1, DTX, MIN, BRU, ST (6/10) | khuyên | Chung |
| Dark mode **suy ra**, không đảo ngược: sắc không đổi; nâng cấp bề mặt = sáng hơn +3% L mỗi bậc; accent giảm chroma .02–.04, tăng L 5–10%; body weight −50; tắt bóng (dùng ring 1px inset); thẻ sáng hơn nền; ảnh không bao giờ `invert` | như cột trái | HM | cứng | Chung |
| Dark: tối đa hai xám phụ, cách xa nhau | ~#b4b4b4 (phụ), ~#949494 (meta) | DT | khuyên | Chung |
| Dark: `color-scheme: light dark`; `[data-mode]` thắng media query; script inline 4 dòng đọc localStorage trước khi vẽ để không nháy | — | HM, DT | cứng | Chung |
| Màn có nhiều hơn một họ accent bị đánh dấu | 1 họ | DT | khuyên | App |
| Gradient: chỉ dải một sắc (các stop lệch ≤ 40°), vùng tô dưới một đường biểu đồ (≤ 14%), hoặc scrim trung tính dưới chữ trên ảnh (30–55%) | — | HM, DT | khuyên | Chung |
| Tông hai người khác nhau nằm cạnh nhau cách ≥ 60° sắc; màu định danh người luôn nhạt, không vào chú giải | 60° | DT | khuyên | App |
| Token xuất sang Tailwind v4: màu/font/text/radius/shadow/ease vào `@theme static`, còn lại ở `:root`; **không bao giờ** đặt tên `--spacing-<name>` (làm hỏng `max-w-*`); `base.css` import với `layer(base)`; import token ngay sau `@import` cuối | — | HM (export-formats) | cứng | Chung |
| shadcn/ui: trỏ biến của shadcn vào token vai trò (`--background: var(--color-paper)`, `--primary: var(--color-accent)`, `--primary-foreground: var(--color-accent-ink)`…), không tạo bộ biến song song | — | HM | cứng | Chung |
| Thương hiệu thật: không bao giờ lấy màu từ trí nhớ; đọc CSS trang chủ, gom 3–6 giá trị lặp lại, ghi `brand-spec` | — | HM (brand-truth) | cứng | Chung |

### 07 · chuyển động

| Luật | Số đo | Nguồn | Độ mạnh | Phạm vi |
|---|---|---|---|---|
| Chỉ animate `transform` và `opacity`; không `transition: all`; không animate width/height/top/left (margin/padding cũng tránh); accordion dùng `grid-template-rows: 0fr → 1fr` | — | HM (Floor 2), DT, DTX, HE, MIN, DT1, ST (7/10) | cứng | Chung |
| Thời lượng | HM: micro 120 (nhấn, tick, màu) / short 220 (hover, tooltip, menu) / long 420 (modal, drawer, accordion) · DT: nhấn 140, hover 180, UI 240, menu 150–250, dialog/drawer 250–450 | HM, DT | khuyên | Chung |
| Thoát nhanh hơn vào | thoát = 60–75% lúc vào | HM, DT | khuyên | Chung |
| Easing: ease-out khi vào, ease-in khi rời hẳn, ease-in-out khi bật/tắt; không `ease` mặc định; `linear` chỉ cho tiến độ/scrub; không bounce/overshoot trên trạng thái UI | DT: out `cubic-bezier(.22,1,.36,1)`, expo `(.16,1,.3,1)` cho reveal ≥ 800ms, in-out `(.76,0,.24,1)`, exit `(.55,.055,.675,.19)` | HM (12), DT | cứng | Chung |
| App: chuyển động là trạng thái, không trang trí; không màn nào "biểu diễn" màn vào | chỉ micro + short | HM, DT | cứng | App |
| Mỗi animation có fallback `prefers-reduced-motion: reduce`: chuyển động không gian thành crossfade opacity ngắn, trạng thái vẫn đổi | 150ms crossfade | HM (Floor 7), DT, DTX, MIN, GPT (5/10) | cứng | Chung |
| Nội dung hiện được khi tắt script: chỉ ẩn dưới class `.js`, hoặc dùng `@starting-style` | — | HM (Floor 7), DT | cứng | Chung |
| Tối đa một reveal mỗi trang, một lần | tổng 0.4–0.8s; stagger 30–50ms giữa hàng, 60–100ms giữa khối, tổng ≤ 500ms | HM, FD | khuyên | Mkt |
| Không: parallax (DT cho phép < 8%), con trỏ tuỳ biến, chiếm cuộn (scroll hijack), preloader/bộ đếm, chữ gõ/scramble, vòng lặp vô hạn trừ loader | — | HM, DT, DT1, DTX (4/10) | cứng | Chung |
| Mọi vòng lặp dừng khi ra khỏi màn và khi giảm chuyển động; chạy quá 5s phải có nút tạm dừng thấy được | 5s | HM (Floor 18), DT | cứng | Chung |
| Hover: một tín hiệu mỗi phần tử, đặt trên vật chứa không trên ảnh; phần tử không tương tác thì không phản ứng; bọc trong `@media (hover: hover)` | — | HM (11), FD, DT | cứng | Chung |
| Focus ring xuất hiện tức thì, không animate | 0ms | HM (Floor 15) | cứng | Chung |
| Vạch chỉ báo tab di chuyển bằng transform (translate + scaleX), không đổi `width` | 220ms | HM | cứng | Chung |
| Modal: nền fade, panel scale .96 → 1 với ease-out; đóng ở ~65% thời lượng với ease-in | 420ms | HM | khuyên | Chung |
| Số nhảy (number tick): đếm từ giá trị trước, `Intl.NumberFormat`, `aria-live` chỉ đọc giá trị cuối | 400–800ms | HM | khuyên | App |
| Cập nhật lạc quan: đổi UI ngay, gửi request phía sau, lỗi thì hoàn lại + toast "Thử lại" không tự tắt | — | HM | cứng | App |
| Tìm khi gõ: debounce, công bố số kết quả sau khi debounce dừng, đánh dấu khớp bằng `<mark>` | 250ms | HM | khuyên | Chung |
| Kéo-thả sắp xếp: tay nắm hiện khi hover/focus, bóng 50%, vạch thả 1px màu accent, phím mũi tên sắp được, `aria-live` báo | — | HM | cứng | App |
| React: không dùng `useState` cho giá trị liên tục (chuột, cuộn); dùng motion value; component chuyển động là lá `'use client'` cô lập; `useEffect` có cleanup; không `window.addEventListener('scroll')` (dùng IntersectionObserver/scroll-timeline) | — | DT1, DTX, HE, GPT (4/10) | cứng | Chung |
| `backdrop-blur` chỉ trên phần tử fixed/sticky; grain/noise chỉ trên pseudo-element fixed `pointer-events: none`; `will-change` chỉ khi sắp animate | — | HE, DT1, DTX, ST (4/10) | cứng | Chung |

### 08 · trạng thái

| Luật | Số đo | Nguồn | Độ mạnh | Phạm vi |
|---|---|---|---|---|
| Mỗi control đủ 8 trạng thái: default, hover, focus-visible, active, disabled, loading, error, success | 8 | HM | cứng | Chung |
| Mỗi vùng tải dữ liệu đủ 4 trạng thái: đang tải, trống, lỗi, đầy | 4 | HM, DT, DT1, DTX, ST (5/10) | cứng | App |
| Đang tải = bố cục cuối cùng, mỗi giá trị thay bằng thanh xám phẳng đúng kích thước thật (giá trị 24px → thanh 24px), nhãn và header hiện ngay, **không shimmer gradient**, không nhảy layout khi có dữ liệu; làm mới dữ liệu đang có thì giữ giá trị cũ + cập nhật dấu thời gian | — | DT (house) | khuyên | App |
| Spinner chỉ trong nút, thay nhãn, nút không đổi bề rộng | — | HM | cứng | Chung |
| Lỗi nằm trong chính khối bị lỗi, không banner toàn màn: một câu "không tải được X, cập nhật lần cuối 09:14" + nút chữ "Thử lại"; màu negative chỉ ở icon nhỏ | — | DT | cứng | App |
| Khối trống giữ khung + tiêu đề, thêm một câu trải hết khối (`grid-column: 1 / -1`) | hộp viền đứt 1px, bo 8, cao ~38px | DT | khuyên | App |
| Thẻ phụ trống thì điền dữ liệu tham chiếu (vd kỳ trước), không để một hộp đứt nét giữa 400px trắng | — | DT | khuyên | App |
| Biểu đồ trống vẫn vẽ: đường 0, cột thiếu cho kỳ trống, không minh hoạ "Chưa có dữ liệu" | — | DT, HM | cứng | App |
| Lần chạy đầu (cả màn trống): giữ khung + tiêu đề, đặt action đầu tiên ở đúng chỗ dữ liệu sẽ xuất hiện, tiến độ thiết lập ghi % thật | — | DT | khuyên | App |
| Số đếm theo bộ lọc/view hiện tại, tính lại mỗi lần đổi | — | DT | cứng | App |
| Thành công = chính kết quả từ server; không success nếu không có request ("gửi giả" bị cấm) | — | HM (Floor 70) | cứng | Chung |
| Dữ liệu cũ/tĩnh có dấu thời gian + nút làm mới; ảnh chụp không làm mới được thì báo một dòng | — | DT | khuyên | App |
| Hạn mức/sử dụng: thanh đúng tỉ lệ, ghi cả hai đầu ("12,7k / 20,0k") | — | DT | cứng | App |
| Ô bị sửa trong lưới sửa được có dấu thay đổi + mốc so sánh | — | DT | khuyên | App |

### 09 · trợ năng

| Luật | Số đo | Nguồn | Độ mạnh | Phạm vi |
|---|---|---|---|---|
| Mọi phần tử tương tác có `:focus-visible`, xuất hiện ngay; ring ≥ 3:1 so với cả phần tử và nền; không `outline: none` mà không thay thế | `outline: 2px solid var(--focus); outline-offset: 2px` (input: −3px) | HM (Floor 6), DT, FD | cứng | Chung |
| Vùng bấm tối thiểu, mở rộng mà không đổi hình: `::before { inset: -12px }` | 44×44 (48 với con trỏ thô) | HM, DT, ST | cứng | Chung |
| SVG/canvas trang trí có `aria-hidden="true"` hoặc nhãn; biểu đồ có `role="img"` + `aria-label` nói nó cho thấy gì | — | HM (Floor 33), DT | cứng | Chung |
| Heading đi từng bậc, không nhảy cấp; một h1 mỗi màn | — | HM(F21), DT | cứng | Chung |
| Mọi field có `<label>` (hoặc `aria-label`); lỗi gắn bằng `aria-describedby` + `aria-invalid`; bắt buộc có `aria-required` + chữ thấy được, không chỉ màu | — | HM | cứng | Chung |
| Mọi hover có tương đương bằng bàn phím; không gì chỉ hiện khi hover | — | HM, DT | cứng | Chung |
| Nội dung tự xoay có dừng khi hover và focus | — | HM (Floor 18) | cứng | Chung |
| Glass phải có fallback nền đặc cho `prefers-reduced-transparency` | — | DTX | cứng | Chung |
| Tài liệu có `lang`, `<title>` bằng lời của trang, meta description một câu | — | HM(F23) | cứng | Chung |
| Dùng thuộc tính logic (`margin-inline-start`); chừa chỗ cho chuỗi dài hơn 30–40% (quan trọng với tiếng Việt có dấu); không hard-code định dạng ngày/số | 30–40% | HM | cứng | Chung |
| Nhãn nút và link nav chính không xuống dòng ở mọi bề rộng 320–1920: rút gọn nhãn → `nowrap` → gập hàng vào menu | — | HM (Floor 49a), DTX | cứng | Chung |

### 10 · hiệu năng

| Luật | Số đo | Nguồn | Độ mạnh | Phạm vi |
|---|---|---|---|---|
| Core Web Vitals | LCP < 2.5s, INP < 200ms, CLS < 0.1 | DTX | cứng | Chung |
| Không `loading="lazy"` trên phần tử LCP; ảnh LCP `fetchpriority="high"`; video LCP có poster preload | — | HM (Floor 28a) | cứng | Chung |
| Mọi `<img>` có `width` + `height`; `srcset` theo bề rộng; lazy dưới fold | — | HM | cứng | Chung |
| Video tự chạy: `autoplay muted loop playsinline` + `poster`; WebM AV1/VP9 rồi MP4 | < 2 MB / 10s | HM | cứng | Mkt |
| Font: preconnect, chỉ tải weight dùng, `font-display: swap`, fallback cùng kiểu có `size-adjust`/`ascent-override` để không xô fold; `font-synthesis: none`; ưu tiên variable font | — | HM, DT, DTX | cứng | Chung |
| Visual hero nặng không quá | < 2 MB | HM | khuyên | Mkt |
| Đo trên bản build production, không dev server (bundler từng làm rơi `backdrop-filter`) | — | DT | cứng | Chung |
| Redesign: giữ slug URL, anchor ID, nhãn nav chính, tên/thứ tự field form, sự kiện analytics, `data-testid`; không sửa test để redesign qua | — | DTX, HM | cứng | Chung |

### 11 · chấm điểm

| Luật | Số đo | Nguồn | Độ mạnh | Phạm vi |
|---|---|---|---|---|
| Phân hạng luật thành Floor (không miễn) / Reflex (miễn được, ghi lý do có bằng chứng, lý do ≥ 24 ký tự và gắn với trang này) / Finish (trả lời, không chặn); miễn cùng một luật 3 lần liên tiếp = phong cách nhà, chuyển vào DESIGN.md | — | HM | khuyên (mô hình cho uiux-web) | Chung |
| Phê bình trước khi build: 6 trục 1–5 (Philosophy, Hierarchy, Execution, Specificity, Restraint, Variety); trục < 3 thì sửa kế hoạch trước; ghi trục yếu nhất + cách sửa | 6 trục | HM | khuyên | Mkt |
| Điểm kiểu Awwwards: thiết kế 40%, dùng được 30%, sáng tạo 20%, nội dung 10%; kèm danh sách **trần điểm** (còn FAIL → ≤ 6.0; có eyebrow/mono/01-02-03/gradient trang trí/bóng nghỉ → ≤ 6.5; không có nút action chính ở màn đầu → dùng được ≤ 7…); tối đa 3 vòng | công thức có trọng số | DT | khuyên | Mkt |
| Câu hỏi phê bình màn app (7 câu): câu hỏi được khối lớn nhất trả lời? các khối chung mép? màu chỉ trên dữ liệu/trạng thái/action chính? số cộng khớp và thẳng chữ số? số 0 ra số 0, thiếu ra gạch? swatch khớp dấu? phone gập nav và khối vẫn trả lời câu hỏi? | 7 | DT | cứng | App |
| 14 lượt nhìn ảnh chụp (1 giây rồi 5 giây; nheo mắt; che logo; đếm mép trái 2–3; khoảng trống "nghỉ" vs "lỗ"; …); thứ tự sửa: ý tưởng → phân cấp → bố cục → chữ → hình → màu → chi tiết → chuyển động | — | DT | khuyên | Chung |
| Người soát ở ngữ cảnh mới (subagent không thừa hưởng transcript), chỉ nhận ảnh + nguồn; chữ đầu: recapture / rebuild / fix / ship; ≤ 8 phát hiện xếp theo chi phí | ≤ 8 | HM | khuyên | Chung |
| Không bao giờ báo "đã qua" một kiểm tra chưa chạy | — | HM, DT | cứng | Chung |

### 12 · quy trình (luật dạng cổng; chi tiết ở mục "Quy trình / cổng đáng giữ")

| Luật | Số đo | Nguồn | Độ mạnh | Phạm vi |
|---|---|---|---|---|
| Phân loại việc trước tiên: trang (đọc, cuộn) / màn app (làm việc trong đó) / component; mỗi loại có bộ luật riêng | 3 loại | HM, DT | cứng | Chung |
| Đọc dự án trước khi hỏi (DESIGN.md, token, Tailwind config, package.json, font) và in một khối pre-flight (giữ gì, đưa gì mới) | — | HM, DTX, DT1 | cứng | Chung |
| Hỏi một lần duy nhất (nội dung/chất liệu thật, người dùng, việc cần làm, tông); câu nào bỏ trống thì tự suy ra và ghi suy luận một dòng | 1 tin nhắn | HM, DTX | khuyên | Chung |
| Kiểm package.json trước khi import thư viện; thiếu thì in lệnh cài | — | DT1, DTX | cứng | Chung |
| Kiểm kê chất liệu: thật / hình / vắng mặt. Thứ vắng mặt thì vắng, không bịa | — | HM | cứng | Chung |
| Kế hoạch → tự soát "có phải mặc định không" → build | 2 lượt | FD, HM (Picks block) | khuyên | Chung |
| Thứ tự build: token → khung/hero → các phần → trạng thái → chuyển động sau cùng | — | DT, HM | khuyên | Chung |

---

## Chống slop: danh sách cấm (gom từ 10 nguồn)

Cột **Phạm vi** quan trọng: nhiều luật chỉ dành cho trang marketing.

| Dấu hiệu "AI làm" | Thay bằng | Nguồn (số nguồn) | Độ mạnh | Phạm vi |
|---|---|---|---|---|
| Gradient tím→xanh / tím→hồng / cyan trên nền tối, kể cả chữ gradient | một sắc neo, mực đặc | HM(Floor), DT, DT1, DTX, ST, FD (6/10) | cứng | Chung |
| Accent tím/indigo mặc định (lỗi của làn sóng 1) | bảng màu chọn cho sản phẩm; thương hiệu đã tím thì giữ | DT, DTX, DT1, ST (4/10) | gu (DT ghi rõ: 10/23 màn thật dùng tím làm màu dữ liệu) | Chung |
| Nền kem vàng + accent đất nung/gỉ sét (+ serif tương phản cao): "look Claude" | đá/xương ít chroma, mực xanh lá/nâu đậm, ảnh thật, hoặc một trường màu ấm phẳng | HM(65), DT, FD, DTX (4/10) | khuyên | Chung |
| Swatch mặc định framework (indigo-500, violet-600, slate-900 của Tailwind) | màu pha bằng OKLCH cho trang | HM(74) | khuyên | Chung |
| Nền gần-đen + một accent neon/xanh axit + glow | nền tối trung tính, độ sáng phân tầng, màu trên dữ liệu | DT, FD, HE(ngược lại: khuyên dùng) | khuyên | Chung |
| Glow, aurora, mesh blob, quả cầu mờ, quầng sáng sau chữ | bề mặt đặc/hạt; chiều sâu bằng độ sáng và bóng có offset | HM(29), DT, DT1, DTX, ST (5/10) | khuyên | Chung |
| Glass / backdrop-blur panel, nav pill nổi có blur | bề mặt đặc lệch một bậc tông; thanh nav phẳng | DT, HM(genre), FD (3/10) — HE, GPT, MIN khuyên ngược | gu | Chung |
| Bóng xám mềm dưới mọi thẻ; viền 1px + bóng rộng trên cùng một bề mặt | bậc tông hoặc viền; bóng chỉ cho thứ thật sự nổi (menu, popover, dialog) | HM(F24), DT, FD, MIN (4/10) | cứng | Chung |
| Thẻ trong thẻ | một lớp bao | HM(Floor), DT, DTX (3/10) | cứng | Chung |
| Ba thẻ bằng nhau, icon trong ô bo tròn trên tiêu đề | bố cục section khác nhau; icon inline | HM(3), DT, DT1, DTX, ST, FD (6/10) | cứng | Mkt |
| Icon trong vòng tròn/ô màu trên KPI hoặc thẻ (0/23 màn thật) | nhãn + số | DT, HM(F5) | cứng | App |
| Sparkline trên KPI (0/23), "+12,5%" xanh trên mọi KPI | xu hướng ở biểu đồ riêng; delta có mốc, xám khi 0 | DT | cứng | App |
| "Chào mừng trở lại, An 👋" làm tiêu đề dashboard | tiêu đề danh từ 24/600 | DT | cứng | App |
| Sidebar navy/tím đậm + viên màu + thanh trái trên canvas sáng | sidebar cùng nền trang, viên xám trung tính | DT | khuyên | App |
| Bảng zebra + header chữ hoa giãn cách + dải nền header + checkbox/avatar/chip/kebab trên mọi hàng | rule + căn lề; header 12px xám viết hoa đầu câu; một dấu trạng thái; action khi cần | DT, HM | cứng | App |
| Chip trạng thái bão hoà chữ trắng | nền nhạt chữ đậm cùng sắc | DT | cứng | App |
| Biểu đồ cầu vồng, mỗi cột một màu, spline mượt + chấm mọi điểm, donut dày có nhãn trên lát | một sắc/biểu đồ, đường thẳng 2px, ring mảnh hoặc thanh xếp chồng | DT, HM | cứng | Chung |
| Dashboard giả dựng bằng div xám (hero "product UI" bằng div, terminal giả, cửa sổ giả) | ảnh chụp sản phẩm thật (capture), hoặc component thật trong slot | HM(47c, 84), DT, DTX, GPT (4/10) | cứng | Mkt |
| Khung trình duyệt/hệ điều hành vẽ tay (3 chấm đèn, thanh URL) | ảnh chụp thật trong `<figure>`, không chrome | HM(Floor 47a) — MIN khuyên ngược | cứng | Mkt |
| **Eyebrow**: nhãn nhỏ chữ hoa giãn cách phía trên heading ("TÍNH NĂNG", "SELECTED WORK"), pill "Mới/Beta" trên tiêu đề | mở section bằng chính heading; thông tin đưa vào heading hoặc câu đầu | HM(Floor 9), DT, FD, GPT; DTX nới (≤ 1 per 3 section); HE khuyên ngược (5 nguồn cấm) | cứng (house) | Chung |
| Chữ hoa nhỏ giãn cách rải khắp màn (DT đo: 16% site điểm cao vs 57% site yếu) | viết hoa đầu câu ở cỡ đọc được | HM(Floor 9), DT, FD, DTX (4/10) | cứng (bằng chứng) | Chung |
| Mono làm "giọng kỹ thuật" cho nhãn, chú thích, meta | họ chữ thân; tabular cho số. Mono chỉ cho code/ID | HM(64), DT, FD (3/10) — BRU, DT1/ST (mật độ > 7) ngược | khuyên | Chung |
| Đánh số chỉ mục 01/02/03, "(001)", "Bước 2" khi nội dung không phải trình tự | thứ tự bằng vị trí/cỡ/lời; `<ol>` thật nếu đúng là danh sách có thứ tự | DT, FD, GPT, DTX, HM(54) (5/10) | khuyên | Mkt |
| Một từ trong heading được tô màu/italic/serif/gạch chân | heading một weight, một kiểu, một màu | HM(Floor 3), DT, FD (3/10) | khuyên | Chung |
| Chuỗi meta nối bằng dấu chấm giữa (A · B · C), mũi tên dính vào chữ link ("Xem thêm →"), chấm trạng thái trang trí | xuống dòng, cột, hairline; động từ làm nhãn | HM(Floor 10), FD, DTX (3/10) | cứng (house) | Chung |
| Gạch ngang dài (em/en dash) làm thói quen | dấu phẩy, hai chấm, dấu chấm, ngoặc | HM(19), DTX (cấm tuyệt đối), DT (≤ vài cái), FD | khuyên | Chung |
| Hero căn giữa 4 tầng (tiêu đề, phụ đề, 2 nút, screenshot bên dưới) | tối đa 2 phần tử căn giữa; phá một trục | HM(6b), DT, DT1, DTX, ST (5/10; GPT khuyên ngược) | khuyên | Mkt |
| Heading câu dài 3–4 dòng ở cỡ display | tiêu đề ~5 chữ, phần còn lại xuống câu phụ | DT, DTX, GPT, HM (4/10) | cứng | Mkt |
| Thứ tự section kho: hero, logo, 3 tính năng, testimonial, giá, CTA | thứ tự của luận điểm / giải phẫu của việc | HM(8), DT, FD (3/10) | khuyên | Mkt |
| Bịa số liệu, testimonial, tường logo, số ca, sao đánh giá, "10.000+ đội nhóm" | số người dùng đưa, ô chữ trống chờ điền, hoặc không gì | HM(Floor), DT, DTX, FD, DT1, MIN, ST (7/10) | cứng | Chung |
| Tên giữ chỗ (John Doe, Acme, Nexus, Lorem ipsum; bản Việt: Nguyễn Văn A, Công ty ABC) | dữ liệu mẫu tin được, liệt kê để thay | HM(19), DT, DT1, DTX, MIN, ST (6/10) | cứng | Chung |
| Số "hoàn hảo" giả (99,99%, 50%), độ chính xác kỹ thuật bịa ("5,8 mm") | số thật hoặc ghi rõ là mẫu | DT1, DTX, ST (3/10) | cứng | Chung |
| Từ sáo marketing: seamless, robust, empower, elevate, unlock, unleash, next-gen, world-class, game-changer… (bản Việt đề xuất: "liền mạch", "nâng tầm", "đột phá", "giải pháp toàn diện hàng đầu", "tối ưu trải nghiệm") | nói sản phẩm làm gì bằng danh từ của nó | HM(Floor 19), DT, DT1, DTX, MIN, ST (6/10) | cứng | Chung |
| Câu sửa "Không chỉ là X, mà là Y", tam đoạn "Nhanh. Gọn. An toàn.", "X được tái định nghĩa", tiêu đề có dấu hai chấm "Tên: công cụ cho…" | một khẳng định cụ thể | HM, DT (2/10) | khuyên | Mkt |
| Hai CTA cùng ý định ("Liên hệ" + "Trò chuyện" + "Bắt đầu dự án") | một nhãn cho mỗi ý định, dùng khắp trang | DTX | cứng | Chung |
| Nút phụ sáo cạnh nút chính ("Tìm hiểu thêm", "Bắt đầu", "Đặt lịch demo") | link chữ đi tới nơi thật | HM(19), DT, ST | khuyên | Mkt |
| Chữ trang trí: chữ xoay dọc, gợi ý "Cuộn xuống", huy hiệu phiên bản/BETA trong hero, dải giờ/thời tiết/toạ độ, dải chữ hoa mono dưới hero, chú thích ảnh giả, "01 / 4" trên tile | xoá; sự thật thì thành chú thích hoặc dòng footer | HM(66), DTX, DT, ST, GPT (5/10) | khuyên | Mkt |
| Hình minh hoạ vẽ tay bằng SVG (vật, cây, người, phong cảnh), gói minh hoạ (unDraw, Humaaans, nhân vật 3D) | ảnh thật, sản phẩm thật, hoặc chữ lớn | HM(80), DTX (2/10) | khuyên | Mkt |
| Ô hình trống chỉ có gradient; hàng ≥ 24 dấu giống nhau để "đếm" | ảnh, sản phẩm, hoặc đặt con số bằng chữ | HM(81, 82) | khuyên | Mkt |
| Emoji làm icon hoặc bullet | một thư viện icon | HM(Floor), DT, DT1, DTX, MIN, ST, GPT (7/10) | cứng | Chung |
| Fade-up giống nhau trên mọi khối; hover nâng/zoom mọi thẻ và ảnh; bounce; vòng lặp vô nghĩa (chấm nhấp nháy, shimmer, huy hiệu quay); reveal không chạy để lại khoảng trắng | một chuyển động chữ ký; hover một tín hiệu; nội dung hiện mặc định | HM, DT, FD (3/10; DT1/ST/HE/GPT khuyên ngược) | cứng | Chung |
| Form "gửi giả" in "Đã gửi"/"Cảm ơn" mà không có request | `data-endpoint` trống + câu nói rõ chưa nối | HM(Floor 70) | cứng | Chung |
| Toast ăn mừng cho hiệu ứng người dùng đã thấy | thành công im lặng | HM(16), FD | cứng | Chung |
| Một bán kính 12–16px cho mọi thứ bất kể cấp | vuông hoặc tròn hẳn, chọn một lần; đồng tâm theo cấp | DT, FD (2/10) | khuyên | Chung |
| Font mặc định của mô hình làm display (Inter, Roboto, Open Sans, Poppins, Lato…); kit "Geist/Inter trên #f8f8f8, thẻ trắng 12px" | font chọn cho dự án; app được phép grotesk quen thuộc nhưng phải có "mặt" riêng (nền ngả màu sản phẩm, dấu sản phẩm, sắc thương hiệu trên dữ liệu chính) | HM(1), DT, DT1, DTX, HE, MIN, ST, GPT (8/10) | khuyên (app: gu) | Mkt (App nới) |
| Trang "né tránh": bỏ hết dấu hiệu mà không thêm gì (trang trống lịch sự) | chất: chữ to hơn, nội dung đầy đủ, hình thật, một ý tưởng từ chủ đề | DT (đã kiểm mù: trang giàu có lỗi vẫn thắng trang sạch mà mỏng), HM(77–79) | cứng (bằng chứng) | Chung |

---

## Biến thể phong cách (cho chương 13 / 15)

Mỗi biến thể là một gói token + quyết định, không phải luật lõi. Floor (trợ năng, trung thực, hiệu năng) vẫn áp dụng.

**A. Kiểu app (từ DT `library/app.json`, rút từ 23 màn thật): hợp nhất cho ERP/CRM/admin**

| Kiểu | Nền | Hợp với | Nước đi chữ ký |
|---|---|---|---|
| achromatic-ledger | sáng | trang chủ tiền, báo cáo, cài đặt có hạn mức | chrome không màu; biểu đồ bằng mực; một tín hiệu nhỏ nơi số đổi |
| framed-sheet | sáng | analytics B2B, nền tảng dev, builder | một khung chữ L tô nền (#f6f6f6–#f9fbfc); trang trên tấm trắng lùi 8px, bo 10–16, viền 1px #eaeaea, không bóng |
| accent-ladder | sáng | admin cho người sáng tạo/doanh nghiệp nhỏ có gói | sắc đầy đủ chỉ trên dấu nhỏ; các tint nhạt trên mọi vùng |
| editorial-greeting | sáng | trang chủ đội/cá nhân | lời chào làm h1 trong cột 12 giữa; mọi số weight thường |
| pastel-consumer | sáng | ví, ngân sách | ô pastel cùng sắc dưới một bán kính lớn; phân cực tiền nhẹ |
| true-black-flat | tối | cộng đồng, sự kiện, media | nâng cấp chỉ bằng độ sáng; màu chỉ trên dữ liệu |
| data-terminal | tối | thị trường, giám sát | mọi lựa chọn = cùng một đường accent 1px; dấu +/− thay vì màu trên số |

Năm kiểu shell (DT, đếm trên 23 màn): **Open plane** (5: sidebar trên nền trang, không top bar, gutter 24–64) · **Tinted frame + white sheet** (8: sidebar + top bar chung nền tô, trang trên tấm trắng lùi 8px bo median 16) · **Ruled T-frame** (4: sidebar 210–240 + top bar 64 cùng nền, ngăn bằng rule 1px; 3/4 là tối) · **Icon rail** (3: rail 50–60px, icon 15–18 bước 34–49; tiết kiệm ~180px) · **No sidebar** (3: top bar 46–48 + cột giữa 1088–1208, cho báo cáo/ít đích).

**B. Kiểu trang (marketing/nội dung)**

| Biến thể | Khi nào dùng | Token / quyết định đặc trưng |
|---|---|---|
| **Modern-minimal** (HM genre) | SaaS, enterprise, API, dev tool, B2B, billing | accent = mực hoặc một sắc trên focus + một control; hero hai cột (chữ + slot lớn); viền mảnh thấy được, bo 8px; cho phép giấy `#fff` và xám zero-chroma; pill viền + pill mực; cấm italic serif body, glass, gradient chữ, giọng mono |
| **Editorial** (HM genre, mặc định cho tiêu dùng) | portfolio, tạp chí, podcast, câu chuyện thương hiệu | bất đối xứng (tỉ lệ cột 2:5, 3:7); hairline thay viền thẻ; drop cap, fleuron, double rule; italic trong body được phép; một dải `<mark>` sau x-height; cấm hero căn giữa toàn bộ, glass, giấy/mực thuần |
| **Atmospheric** (HM genre) | công cụ AI, nhạc, video, giọng nói, tối | canvas là thiết kế; cho phép 2 vầng sáng radial cố định (mỗi cái 20–30% canvas, không animate); accent tới 30%; hero căn giữa được |
| **Playful** (HM genre) | vui, thân thiện, trẻ em, game, cộng đồng | cho phép lò xo trên nút chính + một khoảnh khắc nhân vật (khai báo "spring posture"); hero căn giữa được |
| **Minimalist "tài liệu"** (MIN) | workspace/tài liệu, sản phẩm kiểu Notion, trang tri thức | nền `#FFFFFF`/`#F7F6F3`/`#FBFBFA`; mực `#111111`/`#2F3437`, phụ `#787774`; viền `1px #EAEAEA`; thẻ bo 8–12, pad 24–40; nút `#111` bo 4–6 không bóng; tag pastel (đỏ `#FDEBEC`/`#9F2F2D`, xanh dương `#E1F3FE`/`#1F6C9F`, xanh lá `#EDF3EC`/`#346538`, vàng `#FBF3DB`/`#956400`); `<kbd>` viền + nền `#F7F6F3`; body lh 1.6. **Bỏ** khi gộp: tag chữ hoa giãn cách, khung cửa sổ macOS giả, blob nền trôi (trái Floor HM) |
| **Brutalist – Swiss Print** (BRU) | portfolio, tạp chí, thương hiệu muốn thô và chính xác | nền `#F4F4F0`/`#EAE8E3`, mực `#050505`–`#111`, accent duy nhất đỏ `#E61919`; góc 0; display grotesk nặng chữ hoa `clamp(4rem,10vw,15rem)`, tracking −0.03 đến −0.06em, lh 0.85–0.95 (HM: chữ hoa xuống dòng phải ≥ 1.0); lưới thấy rõ bằng `display:grid; gap:1px` trên nền tương phản; rule full-width; số khổng lồ tràn viewport |
| **Brutalist – Telemetry/CRT** (BRU) | trang dev/giám sát mang chất kỹ thuật, không phải ERP hằng ngày | nền `#0A0A0A`/`#121212`, chữ `#EAEAEA`, đỏ `#E61919`, xanh terminal `#4AF626` chỉ cho một phần tử; mono 10–14px chữ hoa tracking 0.05–0.1em; scanline `repeating-linear-gradient` 2px/4px; thẻ ngữ nghĩa `<data> <samp> <kbd> <output> <dl>`. Không trộn hai chế độ trong một giao diện |
| **High-end / premium** (HE) | trang tiêu dùng cao cấp, agency, ra mắt sản phẩm | **Double-Bezel**: vỏ ngoài (nền `black/5`, ring 1px `black/5`, pad 6–8px, bo `2rem`) + lõi trong (highlight inset `0 1px 1px rgba(255,255,255,.15)`, bo `calc(2rem − 0.375rem)`); nút pill với icon cuối nằm trong vòng tròn riêng 32px dịch chéo khi hover; section `py-24`–`py-40`; ba "không khí": Ethereal Glass (OLED `#050505`), Editorial Luxury, Soft Structuralism. **Bỏ** khi gộp: eyebrow pill, `transition-all`, scroll-reveal có blur trên mọi phần tử |
| **Stitch/taste chuẩn** (ST) | khi cần sinh DESIGN.md cho công cụ sinh màn (Stitch) | nền `#F9FAFB`, bề mặt `#FFFFFF`, mực `#18181B`, phụ `#71717A`, viền `rgba(226,232,240,.5)`; một accent bão hoà < 80%; ba núm vặn |

Núm vặn đáng giữ (DTX/DT1/ST) làm **ngôn ngữ mô tả**, không làm cơ chế bốc thăm: VARIANCE (1 đối xứng → 10 hỗn loạn), MOTION (1 tĩnh → 10 điện ảnh), DENSITY (1 phòng tranh → 10 buồng lái). Preset của DTX: SaaS landing 7/6/4 · agency 9/8/3 · tiêu dùng cao cấp 7/6/3 · editorial/blog 6/4/3 · **dịch vụ công / quy định / trợ năng ưu tiên 3/2/5** · redesign giữ gìn = giữ nguyên, motion +1. Đề xuất thêm cho uiux-web: **app ERP/CRM ≈ 2/2/7–8**.

---

## Quy trình / cổng đáng giữ

1. **Phân loại phạm vi** (HM, DT): page / app screen / component. Component ⇒ phải xuất đủ 8 trạng thái và một file **preview 8 trạng thái** ép từng trạng thái bằng class phụ (`.btn:hover, .btn.is-hover {…}`), rất hợp làm artifact duyệt. App screen ⇒ bỏ hero, fold, ngân sách chữ, nhịp section, reveal, ảnh minh hoạ.
2. **Pre-flight** (HM bước 0): thứ tự tín hiệu: `DESIGN.md` (hệ khoá, thắng mọi thứ) → brand spec / thương hiệu thật (đọc CSS thật) → font, màu, spacing, thư viện motion, framework của dự án → **sản phẩm chạy được** (URL, dev server) thì chụp bằng `capture.mjs`. In một khối: giữ gì (file:line), đưa gì mới.
3. **Hỏi một lần** (HM, DTX): chất liệu (cái quan trọng nhất), người dùng, việc cần làm, tông ("sạch và hiện đại" không phải là tông). "Cứ làm đi" ⇒ suy ra và nói đã chọn gì. Không bao giờ suy ra *sự thật* (số, trích dẫn, logo).
4. **Design Read một dòng** (DTX): "Đọc việc này là: <loại trang> cho <người dùng>, ngôn ngữ <vibe>, nghiêng về <design system/họ thẩm mỹ>". Rẻ, nên giữ làm dòng đầu của artifact.
5. **Kiểm kê** (HM): thật / hình / vắng. **App** (DT 2.1): đối tượng + trường + đơn vị, độ lớn thực tế (kể cả tài khoản mới), người dùng (mở bao lâu một lần, thiết bị), việc cần làm, đồ riêng của sản phẩm; rồi viết **file dữ liệu mẫu** có assert.
6. **Câu hỏi + phát hiện + khối** (DT 2.2): một câu hỏi của màn, một phát hiện, danh sách khối = câu trả lời cho các câu hỏi kế tiếp; khối không có câu hỏi thì xoá. **Câu ý tưởng** cho trang (DT): "Trên trang này, [thứ thuộc về chủ đề] trở thành [thiết bị mà hướng thiết kế đòi]" + phép thử đối thủ. **"Một thứ sống"** cho landing: một tương tác dùng nội dung thật (chọn gỗ xem ghế, nhập khoản vay xem tiền tháng), chạy trên phone, có fallback không script. **Chữ ký** cho app: một phần tử chỉ sản phẩm này có (sổ cái, hàng đợi, dòng thời gian).
7. **Picks block** (HM): bản kê quyết định duy nhất, cửa sổ để người dùng chỉnh hướng: Shape · Theme · Chrome (nav, footer) · Hero · Signature · Sections · Material (thật/hình/vắng) · Sweep. Bản app thay Shape/Hero/Sections bằng `Screen · <mô tả> · states: loading, empty, error`. **Hợp làm phần mô tả của artifact chờ duyệt.**
8. **Kế hoạch 2 lượt** (FD): token gọn (4–6 hex có tên, chữ + vai, layout bằng câu + ASCII wireframe, nguyên tắc) → so với brief: phần nào giống mặc định thì sửa và nói đã đổi gì.
9. **Build** theo thứ tự (DT, HM): token → khung (app: shell rỗng + phép cộng lưới; trang: hero trước, soát hero trước khi làm phần dưới) → dữ liệu → trạng thái → chuyển động sau cùng. Stylesheet có sẵn chỉ được **thêm vào** (import token ngay sau `@import` cuối, không dưới rule hay `@tailwind`).
10. **Quét (sweep)**: lint tĩnh → render ở nhiều bề rộng (HM: 320, 375, 414, 768, 1024, 1280, 1440, 1920; DT: 1440, 768, 390) → sửa mọi FAIL → đi qua các cổng cần phán đoán → **soát ở ngữ cảnh mới** → sửa → **tối đa 1 vòng xác nhận** (HM: "một lượt kiểm, một lô sửa, tối đa một vòng xác nhận"; DT: tối đa 3 vòng).
11. **Redesign** (HM + DTX), ba độ sâu không trộn: **full** (giữ nội dung + dây nối, đổi hệ + bố cục) / **restyle** (giữ layout, đổi màu/chữ/bo/bóng/motion/control) / **polish** (chỉ sửa thứ cổng chỉ ra). Luôn giữ: nội dung, dây nối (link, form, field, handler, route, id, `data-testid`, analytics), file (không xoá file/route khi chưa có kế hoạch được duyệt), thương hiệu đã chọn, câu chữ (trừ khi cổng copy chỉ ra; liệt kê trước/sau). Ghi bản **before** (ảnh + danh sách link/form/handler/selector) → sau khi xong so lại (`FAIL kept` nếu mất thứ gì) → trang so sánh before/after. Polish phát hiện vấn đề cấu trúc thì **in ra**, không tự rebuild. Đòn bẩy theo thứ tự rủi ro (DT/DTX): chữ → màu → khung/nhịp → trạng thái → thay component kho.
12. **Khoá hệ thống** vào `DESIGN.md` khi có ≥ 2 trang (HM design-md, ST): nhiều trang thì cùng theme/chữ/accent, chỉ khác shape.
13. **Báo cáo** (HM, DT): đã chọn gì, dữ liệu mẫu cần thay (liệt kê được), kiểm tra nào không chạy được và vì sao, mọi ảnh tìm được kèm giấy phép. "Một lần pass bịa ra cũng là slop."

Núm/dial đáng giữ: VARIANCE / MOTION / DENSITY làm từ vựng (xem trên); **tư thế màu** Restrained / Committed / Full palette / Drenched (HM); **tính cách chuyển động** still / severe (0,7–0,75×) / brisk (0,85–0,9×) / calm (1,0–1,3×) (HM microinteractions), dùng để nhân thời lượng token.

---

## Tài sản mang theo

Ghi chú môi trường: theo bộ nhớ dự án, `node` không có trên PATH ở máy này ⇒ gọi bằng đường dẫn đầy đủ. Các script render tự tìm Chrome ở `C:\Program Files\Google\Chrome\Application\chrome.exe` hoặc đọc `CHROME_PATH`.

| Đường dẫn tuyệt đối | Làm gì | Khuyên |
|---|---|---|
| `C:\Users\My laptop\.claude\skills\design-taste-frontend\references\app-screens.md` | 1200 dòng số đo 23 màn sản phẩm thật: shell, sidebar, title, KPI, chart, bảng, form, cài đặt, mật độ, trạng thái, phone, luật app, dấu hiệu dashboard AI | **Chép nguyên** vào `uiux-web/tham-khao/` làm cơ sở bằng chứng (các chương trích số từ đây) |
| `C:\Users\My laptop\.claude\skills\design-taste-frontend\assets\charts.js` | Biểu đồ SVG không phụ thuộc: line, bars, diverging, ring, barList, plan, bullet, timeline, matrix, timeStrip; đúng luật §6; số theo `<html lang>` (vi-VN chạy được); `role="img"` + `aria-label`; escape chuỗi | **Chép nguyên** (dùng trong artifact HTML) |
| `C:\Users\My laptop\.claude\skills\design-taste-frontend\assets\app.css` | Nền móng app trung tính: token mặc định theo số đo, shell, title row, panel, dải KPI chia, bảng, pill, control, tab, trạng thái trống, gập phone | **Chép nguyên**, thay token bằng gói thương hiệu (artifact khởi đầu cho ERP) |
| `C:\Users\My laptop\.claude\skills\design-taste-frontend\assets\base.css`, `base.js` | Nền móng trang trung tính: reset, tên token, bước chữ fluid, lưới, focus/selection, helper motion | Chép nguyên (tuỳ chọn, cho artifact landing) |
| `C:\Users\My laptop\.claude\skills\design-taste-frontend\scripts\inspect.mjs` + `scripts\lib\cdp.mjs`, `probe.mjs`, `rules.mjs`, `inspection-files.mjs` | Mở trang trên Chrome thật ở 1440/768/390, đo (số dòng tiêu đề, cỡ chữ, font thực tải, tương phản, tràn, lề, khoảng trống, ragged-row, panel-void, icon chip, số tabular, sắc biểu đồ, tỉ lệ màu), chụp ảnh; `--app` dùng luật màn app; `--allow rule`. Node 22+, không phụ thuộc | **Chép nguyên cả bộ** (không cần `app-draw.mjs`). Lưu ý: luật trang mang gu DT (cấm hairline, mono, violet) ⇒ dùng `--app` cho ERP hoặc `--allow` |
| `C:\Users\My laptop\.claude\skills\design-taste-frontend\scripts\lint.mjs` | Quét tĩnh mã nguồn (html/css/jsx/tsx/vue…) tìm dấu hiệu bị cấm + câu sáo; `--app`; Node 18+ | Chép nguyên |
| `C:\Users\My laptop\.claude\skills\hallmark\scripts\sloplint.mjs` + `sloplint-render.mjs` + `C:\Users\My laptop\.claude\skills\hallmark\references\gates.md` | Linter cổng HM: tĩnh (CSS, markup, cả utility Tailwind trong component) + render 8 bề rộng; `--scope page|component|app`, `--stage hero`, `--before`/`--kept` cho redesign; **đọc bảng hạng từ `../references/gates.md`** | Chép nguyên **cùng nhau** theo đúng cấu trúc thư mục (scripts/ + references/gates.md) làm công cụ phụ; không sửa gates.md (ID gắn chặt với script). Nếu uiux-web viết bộ cổng riêng thì viết lại linter, đừng vá |
| `C:\Users\My laptop\.claude\skills\hallmark\scripts\fixtures\` | Ví dụ pass/fail (slopped.html, eyebrow-pass/fail, tailwind-pass/fail Hero.tsx, waiver, kept before/after, 4 exemplar theo genre) | Chép cùng sloplint (làm test và ví dụ minh hoạ cho chương 14) |
| `C:\Users\My laptop\.claude\skills\hallmark\scripts\capture.mjs` | Chụp sản phẩm thật: route ở 1440×900 + 390×844, `--full`, `--selector`, `--dark`, `--scale 2`; `--cdp <port>` gắn vào app desktop/WebView đang chạy | **Chép nguyên** (hợp bước "Artifact gốc" chụp màn hiện trạng) |
| `C:\Users\My laptop\.claude\skills\hallmark\scripts\lint-hook.mjs` + `install-hook.mjs` | Hook PostToolUse chạy sloplint mỗi lần Write/Edit, chỉ báo Floor | Tuỳ chọn (chỉ nếu giữ sloplint) |
| `C:\Users\My laptop\.claude\skills\hallmark\references\interaction-and-states.md`, `microinteractions.md`, `patterns.md` | Bảng 8 trạng thái, công thức field, overlay, công thức vi tương tác (nút, input, toast, modal, menu, tooltip, tab, number tick, clipboard, kéo thả, lạc quan, tìm khi gõ, Ctrl+K), mẫu code (nút 8 trạng thái, segmented, rail, form chưa nối, reveal không cần script) | **Viết lại** vào ch04/07/08 (số đã rút ở bảng trên); giữ đoạn code mẫu |
| `C:\Users\My laptop\.claude\skills\hallmark\references\export-formats.md` | Bộ token + ánh xạ sang Tailwind v4 (`@theme static`), v3, DTCG json, **shadcn/ui** | Chép gần nguyên vào ch06 (đúng stack React + shadcn + Tailwind) |
| `C:\Users\My laptop\.claude\skills\hallmark\references\dark-mode.md`, `data-viz.md`, `responsive.md`, `craft.md` | Công thức suy dark mode, data-viz, responsive, tay nghề chữ/màu/bề mặt/copy | Viết lại (đã rút ở bảng trên) |
| `C:\Users\My laptop\.claude\skills\hallmark\references\redesign.md`, `review-finish.md`, `brand-truth.md`, `design-md.md` | Giao thức redesign 3 độ sâu, prompt người soát ngữ cảnh mới, giao thức lấy màu thương hiệu thật, khuôn DESIGN.md | Viết lại vào ch12/11/13; prompt soát có thể chép gần nguyên |
| `C:\Users\My laptop\.claude\skills\design-taste-frontend\references\critique.md`, `tells.md`, `research.md` | Thang điểm + trần điểm + mẫu ROUND; sổ dấu hiệu có niên đại (3 làn sóng); nghiên cứu 247 site | `critique.md`, `tells.md`: viết lại vào ch11/14. `research.md`: chép nguyên vào `tham-khao/` (nguồn số liệu) |
| `C:\Users\My laptop\.claude\skills\design-taste-frontend\references\type.md`, `colour.md`, `copy.md`, `layout.md`, `motion.md` | Số đo chữ/màu/copy/layout/motion của trang marketing; motion có recipe (masked line, shutter, pinned story…) | Viết lại phần luật; motion recipe chỉ giữ nếu có gói landing |
| `C:\Users\My laptop\.claude\skills\design-taste-frontend\scripts\assets.mjs` | Tìm ảnh/video giấy phép mở (Openverse, Wikimedia, Art Institute of Chicago, Met), tải kèm credit, in dòng credit | Tuỳ chọn cho gói landing (chép nguyên); cần mạng |
| `C:\Users\My laptop\.claude\skills\design-taste-frontend\assets\scenes\` + `scripts\scenes.mjs` + `references\scenes.md` | Scroll scene (stage.js/css) + script chụp từng % của scene | Tuỳ chọn gói landing; không đưa vào lõi |
| `C:\Users\My laptop\.claude\skills\design-taste-frontend\scripts\draw.mjs`, `lib\app-draw.mjs`, `library\*.json` (~1,8 MB) | Bốc thăm hướng thiết kế từ thư viện 247 site; `--app` bốc 7 kiểu app | **Bỏ** script; 7 kiểu app + 5 shell đã rút ở mục Biến thể. `library/app.json` có thể giữ làm tham khảo nếu muốn tra "signature elements" |
| `C:\Users\My laptop\.claude\skills\hallmark\scripts\theme.mjs` + `references\themes\` (50 theme md + jpg, `index.json`) + `scripts\photos.json` (755 ảnh Wikimedia có giấy phép) | Chia theme, bốc shape/hero/nav, scaffold `tokens.css`/`base.css`, tìm ảnh thư viện, ghi log xoay vòng | Không vào lõi. Nếu cần thư viện cảm hứng landing: chép nguyên cả cụm như gói phụ (theme.mjs phụ thuộc themes/ và photos.json) |
| `C:\Users\My laptop\.claude\skills\hallmark\references\macrostructures.md` + 21 file con, `anatomy.md`, `layout.md` | 21 shape trang, giải phẫu theo việc (đăng ký, đặt chỗ, mua, thử, thuê, tham gia, nghe…), "SaaS section deck", 17 bố cục section + 8 tư thế hero có số | Viết lại thành `nganh/landing-marketing` (giữ bảng giải phẫu và 17 bố cục) |
| `C:\Users\My laptop\.claude\skills\stitch-design-taste\SKILL.md` (mục Output Format), `DESIGN.md` | Khuôn DESIGN.md 7 mục (màu có tên + hex + vai trò) | Viết lại thành khuôn gói thương hiệu (ch13) |
| `C:\Users\My laptop\.claude\skills\design-taste-frontend-v2-experimental\SKILL.md` (Appendix A/B) | Lệnh cài + nguồn chính thức của Material 3, Fluent v9, Carbon, Polaris, Atlassian, Primer, GOV.UK, USWDS, Bootstrap, Radix, shadcn | Viết lại thành bảng ngắn "khi nào dùng design system chính thống" (ch13); bỏ phần Liquid Glass |
| `hallmark\scripts\imagegen.mjs`, `picture.mjs`, `refcheck.mjs`, `install.mjs` | Sinh ảnh qua Together AI (cần API key), ảnh theme, kiểm tham chiếu nội bộ skill, cài skill | Bỏ |

---

## Mâu thuẫn giữa các nguồn & với thực tế app dày dữ liệu

| Chủ đề | Bên A | Bên B | Đề xuất cho uiux-web |
|---|---|---|---|
| **Hairline / viền 1px** | DT cấm trên trang (house, tự thừa nhận hairline phổ biến *hơn* ở site điểm cao: 61% vs 52%) | HM dùng hairline làm bậc bề mặt; DT `app-screens` cho phép viền 1px trên app (12/17 màn sáng); MIN, BRU dựa vào viền | App: viền 1px + rule hàng là chuẩn. Mkt: tuỳ biến thể. Không đưa lệnh cấm hairline vào lõi |
| **Mono** | HM, DT, FD: mono chỉ cho code/ID | DT1, ST: DENSITY > 7 thì mọi số dùng mono; BRU: mono là giọng chính | Lõi: tabular-nums của họ chữ thân cho số; mono cho ID/khoá/code. Mono-cho-mọi-số là quyết định của một kiểu (data-terminal), không phải luật |
| **Eyebrow** | HM Floor cấm tuyệt đối; DT, FD, GPT cấm | DTX nới ≤ 1/3 section; HE bắt buộc pill eyebrow | Lõi: không eyebrow (bằng chứng DT về chữ hoa giãn cách). App được một nhãn ngữ cảnh/màn |
| **#000 / #fff thuần** | HM (7a), DT1, DTX, MIN, ST cấm | DT đo: 3/6 màn tối dùng nền #000 và inspector chấp nhận; HM genre modern-minimal cho phép giấy #fff | Khuyên ngả nhẹ; cho phép #fff giấy và #000 trong kiểu true-black-flat. Không xếp "cứng" |
| **Biểu đồ phần-của-tổng** | HM: không bao giờ pie/donut/gauge, dùng thanh xếp chồng | DT: ring mảnh 3–5 phần được (5/23 màn), nét 3–5px trên ring 90–154px | Thanh xếp chồng 100% mặc định; ring mảnh ≤ 5 phần khi không lặp số đã có cạnh đó; donut dày + nhãn trên lát vẫn cấm |
| **Shimmer skeleton** | DT1, ST: skeleton shimmer | DT: thanh xám phẳng, **không shimmer** | Thanh phẳng đúng kích thước (giảm chuyển động, không gây xao nhãng trên màn dày) |
| **Chuyển động** | HM, DT, FD: ít, có mục đích, không lò xo trên UI, không vòng lặp | DT1, ST, HE, GPT: lò xo `stiffness 100 / damping 20`, perpetual loop, hover scale mọi thẻ, "giao diện tĩnh bị cấm" | Lõi theo HM/DT (có lập luận trợ năng + hiệu năng). Lò xo chỉ trong biến thể playful có khai báo |
| **Glass** | HM, DT, FD cấm/cảnh báo | HE, GPT, MIN (blur nhẹ nav), DT1 "liquid glass" | Không vào lõi web. Gói thương hiệu có thể bật (vd app Viomni dùng kính chỉ ở thanh tab/menu) với fallback `prefers-reduced-transparency` và blur chỉ trên phần tử fixed |
| **Dấu gạch ngang** | HM, DTX: cấm em và en dash (DTX: khoảng số cũng dùng `-`) | DT: en dash cho khoảng (9–5); một hai em dash là "văn" | Cấm em dash trang trí; khoảng số chọn một kiểu và dùng nhất quán. Tiếng Việt ít dùng em dash nên rủi ro thấp |
| **Viết hoa đầu câu cho nhãn** | HM, DT, FD | MIN (tag chữ hoa giãn cách), BRU (mọi meta chữ hoa) | Lõi: viết hoa đầu câu. Chữ hoa chỉ trong biến thể brutalist |
| **Container** | HM: container có giới hạn 1360–1520, căn giữa | DT trang: đừng bọc `max-width:1200` theo phản xạ, để đồ lớn tràn mép, chỉ giới hạn measure chữ; cap 1760–1920 | Mkt: tuỳ biến thể. App: fluid 17–64px padding hoặc cột 1100–1250 (số DT) |
| **Theme cả trang** | DTX: một theme, section không đảo màu | DT: đổi trường màu theo section là nước đi mạnh nhất (site điểm cao trung vị 2 nền) | App: một theme. Mkt: cho phép trường màu theo chương với cạnh cứng, có chủ đích |
| **Font** | HM: Inter/Roboto/system-ui bị cấm làm display; Geist/Instrument là "bão hoà" | DT1/ST/GPT khuyên Geist, Satoshi (chính là thứ HM gọi là bão hoà); DT app: 23/23 màn dùng neo-grotesk, kit "Geist/Inter trên #f8f8f8" bị chê | App: cho phép grotesk quen thuộc (trợ năng, tiếng Việt có dấu đầy đủ là tiêu chí đầu tiên); tạo "mặt" bằng màu nền, dấu sản phẩm, sắc dữ liệu. Mkt: font chọn có lý do |
| **Hero căn giữa** | HM, DT, DT1, DTX, ST: tránh | GPT: "Cinematic Center (highly preferred)" | Tránh mặc định; hợp lệ cho manifesto/ra mắt/atmospheric |
| **`overflow-x`** | HM Floor: `clip` trên html + body | GPT: `overflow-x-hidden` trên `<main>` | `clip` (`hidden` phá sticky) |
| **Ngân sách chữ landing** | HM: ≤ 80 chữ/900px, ≤ 450 chữ/trang | DT: "viết đầy đủ nội dung" (menu đủ giá, mỗi phòng đủ chi tiết); trang mỏng thua trang dày trong kiểm mù | Hai luật hợp nhau nếu hiểu: ít *câu chữ quảng cáo*, đủ *dữ liệu khách cần*. Ngân sách HM là gu (house rule); không áp cho ND và App |
| **Quy tắc landing áp vào app** | DTX tự nhận không dành cho dashboard; HM/DT tự tắt luật hero, fold, ngân sách chữ, nhịp section, reveal, ảnh khi phạm vi = app | — | uiux-web phải gắn **Phạm vi** cho từng luật như bảng trên. Các luật Mkt KHÔNG chạy trên màn App; ngược lại các số mật độ/bảng của App không áp cho landing |
| **Section 120–240px, py-32/48** (DT, GPT, HE, MIN) | — | Màn app dùng khoảng 24–64 giữa nhóm | Chỉ Mkt |
| **"≥ 4 ảnh thật mỗi trang"** (DT floor), "ảnh thật kể cả trang tối giản" (DTX) | — | App không cần ảnh minh hoạ; ND tuỳ | Chỉ Mkt |
| **Cấm dashboard KPI 4 thẻ đều nhau** (DT1 bento 2.0 lại khuyên bento có vòng lặp vô hạn trên mọi thẻ) | — | — | Theo DT app-screens (bằng chứng) |

---

## Bỏ

- **Cơ chế bốc thăm** (HM `theme deal/draw`, DT `draw.mjs`, GPT "giả lập RNG Python", HE "roll the dice"): mục đích là chống hội tụ giữa nhiều lần build landing; với chuẩn chung + gói thương hiệu cố định thì phản tác dụng. Giữ ý tưởng "phép thử gương / đối thủ" thay vì RNG.
- **Log xoay vòng và fingerprint 6 trục** (HM `.hallmark/log.json`, gate 8/32): chỉ có nghĩa khi một agent build nhiều landing liên tiếp.
- **Stamp CSS bắt buộc ở dòng 1** (HM Floor 15 + 20): cơ chế riêng của sloplint; giữ ý "ghi lại miễn trừ có lý do", bỏ định dạng stamp.
- **"Creative arsenal" của DT1/DTX** (gooey menu, dock magnification, holographic foil, hover image trail, glitch, particle explosion, mesh gradient động, text scramble, custom cursor, scroll hijack, Dynamic Island…) và **Bento 2.0 "Motion-Engine"** của DT1 (vòng lặp vô hạn mọi thẻ, typewriter, overshoot): trái trợ năng/hiệu năng và trái bằng chứng của DT bản chính.
- **Thư viện "ảnh giữ chỗ" picsum/Unsplash** (DT1, DTX, GPT, MIN, ST): ảnh ngẫu nhiên không thật; HM/DT bản chính đã thay bằng ảnh có giấy phép + credit, hoặc chụp sản phẩm thật.
- **Danh sách font "hãy dùng"** (DT1/ST: Geist, Outfit, Cabinet Grotesk, Satoshi; DTX: pool serif xoay vòng; ST: Fraunces/Instrument được phép trong khi DTX cấm đúng hai font đó): danh sách thay thế nào cũng thành dấu hiệu mới trong vài tháng (DT tells.md nói thẳng). Giữ quy trình chọn font, bỏ danh sách tên.
- **Danh sách hex cấm của DTX** cho "tiêu dùng cao cấp" và 7 bảng màu xoay vòng: quá hẹp ngữ cảnh; ý chung (tránh kem + đồng + nâu espresso mặc định) đã nằm trong bảng chống slop.
- **Ràng buộc thư viện icon** (DT1: chỉ Phosphor/Radix; DTX: không Lucide; HE: cấm Lucide/FontAwesome/Material; MIN: cấm Lucide/Feather/Heroicons; HM: Lucide mặc định): mâu thuẫn chéo, thuần gu. Luật lõi chỉ là: một thư viện, một độ nét, đúng lưới, theo dự án đang dùng (Viomni web dùng thư viện của shadcn).
- **Mệnh lệnh stack** (DT1/DTX: RSC mặc định, Tailwind v4 bắt buộc, Motion thay Framer, không `<link>` Google Fonts): thuộc kiến trúc dự án, không thuộc chuẩn UI. Giữ: kiểm package.json, khoá phiên bản Tailwind, cô lập client component.
- **Giao thức Block Library của DTX** (schema frontmatter cho các block chưa tồn tại) và **Appendix C Liquid Glass**: chưa có nội dung thật / chỉ dành cho nền tảng Apple.
- **Scroll scene, pinned story, horizontal pan GSAP** (DT scenes, DTX 5.A/5.B, GPT): chỉ đáng giữ trong gói landing tuỳ chọn, không vào lõi.
- **"Khung cửa sổ macOS giả"** (MIN) và **ký tự ASCII/® ™ làm hình trang trí, crosshair, mã giả "REV 2.6"** (BRU): trái Floor HM 47a và luật "không chữ trang trí"; nếu dùng biến thể brutalist thì chỉ trên trang marketing.
- **Phần imagegen qua Together AI và comp-before-build** (HM signal 9, `comp.md`, `imagegen.mjs`): phụ thuộc API key bên thứ ba.
