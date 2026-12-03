# Nguồn: bộ uiux tự viết

Người đọc: 1/5 (cụm "bộ skill tự viết"). Ngày đọc: 27/11/2026. Không sửa file nguồn nào.

Phạm vi `uiux-web` (theo đính chính của người điều phối): chuẩn web **chung cho mọi dự án** (LMS, ERP, CRM, ecom, fintech, đặt chỗ, y tế, SaaS, landing…), ba tầng giống `uiux-app-mobile`: **lõi** · **gói ngành** (`references/nganh/`) · **gói thương hiệu** (Viomni chỉ là một gói mẫu). Ghi chép này vì vậy đánh dấu mọi luật theo tầng: **Lõi** / **Ngành:<slug>** / **Viomni**.

Viết tắt nguồn (đường dẫn gốc `C:\Users\My laptop\`):

| Mã | File |
|---|---|
| A | `.claude/skills/uiux-architect/SKILL.md` |
| A-art | `.claude/skills/uiux-architect/references/artifact-workflow-template.md` |
| A-aud | `.claude/skills/uiux-architect/references/audit-redesign-rubric.md` |
| A-tok | `.claude/skills/uiux-architect/references/core-tokens-a11y-motion.md` |
| A-dom | `.claude/skills/uiux-architect/references/domain-layouts-and-brand-gate.md` |
| ERP | `uiux-erp-workspace/SKILL.md` = `uiux-architect/subskills/erp-workspace.md` (giống hệt từng chữ) |
| NAV | `uiux-nav-shell/SKILL.md` = `subskills/nav-shell.md` |
| CHAT | `uiux-chat-inbox/SKILL.md` = `subskills/chat-inbox.md` |
| MKT | `uiux-web-marketing/SKILL.md` = `subskills/web-marketing.md` |
| UD | `.claude/skills/uiux-design/SKILL.md` (symlink → `D:\_evo-harness\skills\uiux-design`) + `D:\_evo-harness\contexts\ui\{README,gallery,mobile-390,web-erp-inbox}.md` |
| MC | `.gemini/config/skills/uiux-master-craft/` (SKILL.md, references/tokens-and-scales.md, references/component-recipes.md, scripts/audit-uiux-craft.mjs) |
| MSG | `.agents/skills/messenger-ui-pro/` (SKILL.md, references/tokens-and-components.md, scripts/audit-messenger-ui.mjs) — bản `.gemini` giống hệt |
| DM | `D:\_omnicrm\DESIGN.md` · `D:\_omnicrm\omni-flow\components.json` · `omni-flow/src/styles.css`, `src/components/ui/button.tsx` (đọc đối chiếu) |

---

## Tóm tắt

**Vai trò từng skill**

| Skill | Vai trò thật | Ghi chú |
|---|---|---|
| `uiux-architect` | Bộ điều phối: cổng 0–6 (phân loại → quét dự án → cổng Logo/DESIGN.md → chọn khuôn ngành → artifact → duyệt → code 1:1), 4 reference, 5 subskill, 1 script quét, 3 template HTML | Thân bài tiếng Anh, giọng "prompt quảng cáo" (Zero/Strict/HARD STOP); số đo nhiều nhưng không có cổng nghiệm thu |
| `uiux-erp-workspace` | Khuôn ERP: 4 kiểu màn, màu ≤ 5 %, chữ, bảng, form, biểu đồ, in phiếu | Bản sao 1:1 của subskill |
| `uiux-nav-shell` | Vỏ app web: sidebar 240–272 ↔ rail 58, topbar 48, PageShell 1680, hệ nút 5 trạng thái | Bản sao 1:1 |
| `uiux-chat-inbox` | Hộp thư đa kênh 3 cột, dòng hội thoại, bong bóng 4 kiểu góc, khung soạn, cột ngữ cảnh | Bản sao 1:1; rút từ MSG + chuẩn CRM |
| `uiux-web-marketing` | Landing 7 khối, thang chữ marketing, 2 "ngữ pháp bề mặt", luật chống slop | Bản sao 1:1 |
| `uiux-design` | Bản rút gọn quy trình cho Evo Harness: mã cổng `EVO-UI-GATE-1..3`, khung 1440 / 390×844, 5 trạng thái, `@evo/gallery` (drafted → approved → built → matches) | Do `evo setup` cài lại tự động (xem "Tham chiếu chéo") |
| `uiux-master-craft` (chỉ Gemini) | "11 trụ" (Kole Jain): hai chế độ mật độ, thang chữ 6 bậc, lưới 4pt, ramp 50–950, tối = độ sáng, bóng nhẹ, nút 2:1, 5 trạng thái nút + 4 trạng thái ô nhập, vi tương tác báo kết quả, lớp phủ ảnh; có script kiểm tĩnh | Nguồn gốc của phần lớn số đo trong A-tok |
| `messenger-ui-pro` (Codex + Gemini) | "5 trụ" messenger kiểu iOS người dùng cá nhân: dòng 98, lề 24, nền đá ấm #F6F5F2, kính, chấm xanh, ảnh chân dung | Gu tiêu dùng; nhiều chỗ ngược ERP và ngược gu Viomni hiện tại |

**Trùng nhau**
- Mỗi skill con tồn tại **4 bản giống hệt**: `~/.claude/skills/<skill>`, `uiux-architect/subskills/<x>.md`, `~/.agents/skills/<skill>` (+ `~/.codex/skills`), `~/.gemini/config/skills/<skill>`, và thêm bản kho `D:\_omnicrm\.agents\skills\<skill>`. Bản Codex/Gemini (03/11) chỉ khác bản Claude ở `subskills/app-mobile.md` + một dòng bảng định tuyến (nội dung mobile cũ, đã bị `uiux-app-mobile` v2 thay) — **không có nội dung web nào mà bản Claude thiếu**.
- Khuôn ERP (4 kiểu) chép ở A-dom §3A **và** ERP §1 với số hơi khác (dashboard: A-dom "4-card KPI" vs ERP "4-Metric"; list: KPI 3–5).
- Landing 7 khối chép ở A-dom §3B **và** MKT §1 (A-dom headline ≤ 8 từ, MKT 5–8 từ, 2–3 dòng).
- "Bỏ nhãn kiểu bảng tính, giá trị + icon + nút chép" chép ở ERP §4, CHAT §4, MC trụ 2.
- Ramp OKLCH 50–950, chip trạng thái tối 14 % + chữ pastel: A-tok §1 ≈ MC tokens §4 (cùng hex #6EE7B7/#FCD34D/#FCA5A5/#93C5FD).
- Nút 5 trạng thái + tỉ lệ 2:1: A §6, NAV §4, MC trụ 8–9, DM §3.
- Nhịp chuyển động: A-tok §4, NAV, CHAT, MKT, MSG — năm bộ số gần nhau nhưng không trùng khít.

---

## Luật kiểm được theo chương

Độ mạnh: **Cứng** = vi phạm là lỗi (trợ năng, mất dữ liệu, sai nghĩa) · **Mạnh** = mặc định, lệch phải có lý do · **Gợi ý** = gu/thẩm mỹ, chưa có căn cứ đo. Tầng: **Lõi** áp mọi dự án; **Ngành:x** chỉ trong gói ngành; **Viomni** chỉ trong gói thương hiệu Viomni.

### 01-khung-dieu-huong

| Tầng | Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|---|
| Lõi | Vỏ 3 lớp cùng tông: sidebar không tối/không màu thương hiệu khi nội dung sáng (trừ thương hiệu bắt buộc) | sáng: sidebar #FAFBFC → canvas #F5F7FA → card #FFF; tối: #0D1626 → #0B1422 → #121E30 (giá trị là ví dụ, tên vai trò mới là lõi) | NAV §1 | Mạnh |
| Lõi | Đầu sidebar = logo sản phẩm + tên công ty/không gian làm việc, cao bằng topbar | slot 48; logo 24–28; tên 14 semibold, cắt "…" | NAV §1 | Mạnh |
| Lõi | Sidebar thu gọn thành rail **một cây DOM**, icon không nhảy vị trí; nhãn mờ dần, vẫn còn trong DOM; tooltip phải khi ở rail; phím tắt Ctrl/Cmd+B | 240–272 ↔ 58 (= 20 + icon 18 + 20); mờ nhãn 180–200ms | NAV §2 | Mạnh |
| Lõi | Dòng menu | cao 34–36, bo lg, nhãn 13.5–14 (medium → semibold khi chọn), icon nét 18 (nét 1.8 → 2.2 khi chọn) | NAV §2 | Mạnh |
| Lõi | Mục đang chọn = viên trung tính trượt (translateY), **không** sọc màu trái `border-l-4` | sáng rgba(15,23,42,.055) + viền 1px; tối rgba(255,255,255,.08) | NAV §2, A-tok §2 | Mạnh |
| Lõi | Tách nhóm menu bằng khoảng trắng, không đường kẻ (kẻ chỉ hiện khi hover nhóm) | nhóm cách 16–20; đầu nhóm 11.5 | NAV §2 | Gợi ý |
| Lõi | Huy hiệu số **chỉ** trên hàng đợi cần xử lý (chưa đọc, quá hạn, chờ duyệt), không trên tổng bản ghi; rail → chấm | viên 20, tabular; chấm 6 ở rail | NAV §2 | Mạnh |
| Lõi | Nhóm menu thu gọn dùng `inert` (không chỉ `aria-hidden`); trả focus về nút nhóm trước khi thu | — | NAV §2 | Cứng |
| Lõi | < 768: sidebar thành topbar 48 + ngăn kéo off-canvas có bẫy focus, đóng khi đổi route và Esc | ngăn 280–288 | NAV §2 | Mạnh |
| Lõi | Topbar dính, gọn: trái = nút mở sidebar (aria-label) + breadcrumb `Mục › Trang`; phải = ô Ctrl/Cmd+K + chuông + nút tài khoản | cao 48; nút 32×32; breadcrumb 13 (cha muted, trang hiện tại semibold) | NAV §3, UD web-erp-inbox | Mạnh |
| Lõi | Không đặt nút Tìm + nút Tạo riêng nếu bảng lệnh đã làm cả hai | — | NAV §3 | Gợi ý |
| Lõi | Chuông: icon 18, chấm chưa đọc có tên cho trình đọc, làm mới thời gian thực có chống dội | debounce 500ms | NAV §3 | Mạnh |
| Lõi | Nút tài khoản có `aria-label` chứa đúng tên hiển thị | WCAG 2.5.3 | NAV §3 | Cứng |
| Viomni | Chuông mở **bảng nổi từ chuông**, không chuyển trang; "Xem tất cả" mới sang trang. Header gọn: không nút làm mới, không nhét nút thêm lên header, không lối vào trùng | — | memory `feedback-ui-style-outline-white` | Mạnh (gu đã chốt) |

### 02-khuon-trang

| Tầng | Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|---|
| Lõi | Vùng nội dung chuẩn bọc PageShell; chỉ màn chia cột (hộp thư, bảng vẽ) mới tràn toàn khung | max-w 1680, px 16 / 24 (sm), py 20 | NAV §1 | Mạnh |
| Lõi | Mỗi màn chọn một khuôn có sẵn, không tự chế lưới thẻ | — | A-dom §3, ERP §1 | Mạnh |
| Lõi | Đầu trang: tiêu đề danh từ bên trái + **tối đa 1** nút chính bên phải | — | A-dom §3A, ERP §1 | Mạnh |
| Lõi | Màn tạo/sửa chứng từ nhiều trường: thanh hành động dính trên (Huỷ · Lưu nháp · Xác nhận) + lưới lệch 8/4, cột phải là tóm tắt dính | 8 cột / 4 cột | A-dom §3A.2, ERP §1.2 | Mạnh (khuôn lõi "biểu mẫu chứng từ"; ví dụ là ngành ERP) |
| Lõi | Xem/sửa một dòng từ danh sách bằng **ngăn trượt phải** (Sheet) để giữ bộ lọc + vị trí cuộn | ngăn 420, max 92vw; vào 240–320ms | A-dom §3A.1, ERP §1.1, template ERP | Mạnh |
| Lõi | Màn web minh hoạ đủ 5 trạng thái: khung xương tải, trống, lỗi có thử lại, đã lọc (không kết quả), đủ dữ liệu | — | UD `EVO-UI-WEB-3` | Cứng (cho artifact) |
| Lõi | Mốc khung kiểm: desktop 1440 (UD) / tablet 768 / hẹp 360 (A-aud) / màn rất rộng 2560 (NAV) | — | UD, A-aud §1.3, NAV | Mạnh |
| Ngành:erp-b2b | 4 khuôn ERP: Danh sách/Sổ · Chứng từ 8/4 · Tổng quan · Kanban+Bảng (chi tiết ở mục Gói ngành) | — | A-dom §3A, ERP §1 | Mạnh |

### 03-bo-cuc

| Tầng | Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|---|
| Lõi | Lưới 4pt; khoảng cách lấy bội 4 | 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64 | A §6, A-aud, MC tokens §3 | Mạnh (script MC kiểm được) |
| Lõi | Luật gần: khoảng trong nhóm < khoảng giữa nhóm; nhóm liên quan = 0.5× | app: khối 16–24, cặp 8–12; marketing: khối 32–64, cặp 16 | A §6, MC §1 bảng chế độ | Mạnh |
| Lõi | Ưu tiên khoảng trắng hơn đường kẻ | — | A §6, NAV, CHAT | Gợi ý |
| Lõi | Hai chế độ mật độ, chọn trước khi chọn cỡ chữ: **Marketing** (kể chuyện) vs **App/Dashboard** (quét nhanh); không trộn | xem chương 05/06 | MC §1 | Mạnh |
| Lõi | Lưới cột cho phần lặp (thẻ, bảng tin): 12 / 8 / 4 cột | ≥1024: gap 24 · 768–1023: 16–20 · <768: 12–16 | MC tokens §3 | Gợi ý |
| Lõi | Thẻ anh em cùng hàng cao bằng nhau (`items-stretch`) | — | ERP §2, A-aud | Mạnh |
| Lõi | Không tràn ngang ở 360 / 768 / 1440+ | — | A-aud §1.3 | Cứng |
| Lõi | Không dùng `h-screen`/`100vh` ở trang mở được trên điện thoại → `dvh` | — | A-tok §2 | Cứng |

### 04-thanh-phan

| Tầng | Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|---|
| Lõi | **Tối đa 1 nút chính đặc** mỗi màn/đầu trang; còn lại hạ xuống Phụ/Viền, Ghost (thanh công cụ, dòng), Phá huỷ (chỉ khi có xác nhận) | — | NAV §4, A-aud §1.1 | Cứng |
| Lõi | Nút 5 trạng thái: Mặc định · Hover · Nhấn `scale(.98)` · Tắt · Đang tải (khoá chiều rộng, spinner thay icon, `aria-busy`) | hover 120ms; tắt opacity .45 (NAV) / .5 (code Viomni) | A §6, NAV §4, MC trụ 9, DM §3 | Cứng |
| Lõi | Tỉ lệ đệm nút ~2:1 | h-9 px-4 chuẩn · h-8 px-3 text-xs thanh công cụ · h-10 px-5 hộp thoại/đăng nhập; icon 16, gap 6–8 | NAV §4, MC trụ 8 | Mạnh |
| Lõi | Ô nhập 4 trạng thái: Mặc định (nhãn trên luôn hiện) · Focus (viền + vòng) · Lỗi (viền đỏ + câu ngay dưới) · Cảnh báo (viền vàng + **lối gỡ** dạng link, vd "Đăng nhập?") | ô 36–40; nhãn 13–14 medium; viền ≥ 3:1 | ERP §4, MC trụ 9 + recipe 4 | Cứng |
| Lõi | Không dùng placeholder thay nhãn | — | ERP §4, A-tok §3 | Cứng |
| Lõi | Điều khiển phân đoạn: rãnh chung + viên nổi cho mục chọn; mục tắt mờ .45 | — | MC trụ 1 + recipe 1, CHAT §3 | Mạnh |
| Lõi | Icon đứng một mình có tooltip + `aria-label`; cỡ icon khớp line-height chữ | chữ 15 / lh 24 → icon 20–24, gap 8–10; lh 20–24 → icon 16–20 | A-tok §2, MC trụ 8 | Cứng (tên) / Mạnh (cỡ) |
| Lõi | Một bộ icon nét duy nhất; **không emoji / ký tự Unicode làm icon** | Lucide/Phosphor/SF | A-tok §2, A-art §4 | Mạnh |
| Lõi | Không thẻ lồng thẻ có viền | — | A-tok §2, ERP §1.4 | Mạnh |
| Lõi | Thẻ phẳng | bo 8–12, viền 1px nhạt, bóng `0 1px 2px rgba(…,.03)` | ERP §2 | Gợi ý |
| Lõi | Bỏ cặp "Nhãn: Giá trị" khi dữ liệu tự nói (điện thoại, email, địa chỉ): giá trị + icon muted 15 + nút chép (Copy → Check 1.5s + thông báo cho trình đọc) | icon 15; 1.5s | ERP §4, CHAT §4, MC trụ 2 (script MC dò được) | Mạnh |
| Lõi | Huy hiệu trạng thái không bấm được thì không có hover/focus | — | DM §3 | Mạnh |
| Viomni | Nút icon `<IconButton aria-label>` 36×36, tooltip tuỳ chọn; `<Badge variant="success\|warning\|danger\|info\|neutral">` + `<StatusDot>` | 36 | DM §3 | Mạnh |
| Viomni | Không kết hợp nút viền `text-primary` với nền `--gradient-primary` | — | DM §3 | Mạnh |

### 05-noi-dung

| Tầng | Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|---|
| Lõi | Mọi số (tiền, %, ngày, đếm) `tabular-nums`, cột số **căn phải** cả `<th>` và `<td>`, `whitespace-nowrap` | — | A §6, ERP §3, DM §4 | Cứng |
| Lõi | **Không bao giờ cắt tiền / tổng KPI bằng "…"**; cột chữ mới được `truncate` + `title` | — | A §6, A-aud, ERP §3, UD mobile-390 | Cứng |
| Lõi | In số 0 thật (`0 đ`), rỗng/thiếu = `—` muted | — | ERP §3 | Mạnh |
| Lõi | Tiếng Việt: line-height thân ≥ 1.4 (1.43 ở 14/20) để không xén dấu ệ ẫ ử; tiêu đề ≥ 1.15–1.375 | — | A §1, ERP §3, MKT §2, DM §4 | Cứng |
| Lõi | Định dạng theo locale: `DD/MM/YYYY`, `đ` / `$` | — | A §1, ERP §5 | Mạnh |
| Lõi | Đầu bảng viết hoa đầu câu, **không ALL-CAPS** | th 12 semibold muted | ERP §3 | Mạnh |
| Lõi | Hành động phá huỷ: hộp xác nhận với **động từ cụ thể** ("Xoá khoản chi"), không "OK" | — | A-tok §3 | Cứng |
| Lõi | Dữ liệu mẫu thật trong artifact: tên Việt dài (Nguyễn Hoàng Phương Trang), tiền 10–12 chữ số (128.450.000.000 đ), 0, null | — | A-aud §2.3, A-art §1 | Mạnh |
| Lõi | Không chữ giả (Lorem, Acme, John Doe, "99.99 %" bịa) | — | MKT §4 | Cứng |
| Lõi | Không cần chữ hướng dẫn: tín hiệu (rãnh, viên chọn, hover, mờ khi tắt, tooltip) tự nói | — | MC luận đề + trụ 1 | Mạnh |
| Viomni | Tiền đầy đủ `12.500.000` không `12,5tr`; không lặp tên màn; chạm số tiền để sửa | — | memory `feedback-finance-mobile-less-text-exact-money` (gốc mobile, nên áp cả web) | Mạnh |

### 06-mau-token

| Tầng | Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|---|
| Lõi | Token 3 lớp: Nguyên thuỷ (ramp, không dùng thẳng) → Ngữ nghĩa (`--background --card --popover --foreground --muted-foreground --primary --border --input --positive --warning --negative --info`) → Thành phần (`--sidebar --sidebar-active --table-row-hover`) | — | A-tok §1 | Cứng |
| Lõi | **Không hex thô trong thành phần**; sáng/tối đủ cặp | — | A §6, A-aud §1.4, UD `EVO-UI-WEB-3` (stylelint-canon, không `!important`) | Cứng |
| Lõi | Một màu thương hiệu → ramp OKLCH 11 bậc 50–950 | 50/100: L .97/.93, C .02–.04 (nền chip, hover) · 500/600: L .55/.48, C .16–.23 (nút) · 900/950: L .26/.18 (mực có ánh) | A-tok §1, MC tokens §4 (công thức `--brand-hue`) | Mạnh |
| Lõi | Màu phụ chỉ cho nghĩa: xanh dương tin/focus, đỏ lỗi, vàng cảnh báo, xanh lá thành công | — | MC trụ 5 | Cứng |
| Lõi | Chip trạng thái: sáng = nền nhạt (L ~.95) + chữ cùng sắc đậm (L ~.32, ≥ 4.5:1); tối = nền 10–14 % alpha + chữ pastel sáng; kèm chấm/icon | tối: #6EE7B7 / #FCD34D / #FCA5A5 / #93C5FD | A-tok §1, ERP §2, MC tokens §4 | Mạnh |
| Lõi | **Chống đụng nghĩa** khi logo đỏ/xanh lá/vàng: logo đỏ → khung trung tính 0 % đỏ, nút phá huỷ phân biệt bằng icon + xác nhận; logo xanh lá → chip "tốt" nhạt bạc hà + dấu `+`; logo vàng → không chữ trắng trên vàng (< 2.2:1), dùng mực #0F172A hoặc nút navy + vàng làm nhấn | — | A-dom §1A, ERP §2 | Cứng |
| Lõi | Không màu mặc định AI (#6366F1 tím) khi chưa có thương hiệu | — | A-dom §1 | Mạnh |
| Lõi | Tối = chiều sâu bằng **độ sáng**: canvas < card < popover; viền ≤ 7–10 % trắng; không viền trắng gắt, không bóng đen | vd #040C11 → #0F191F → #17242C | MC trụ 6, tokens §4 (script MC dò viền gắt) | Mạnh |
| Lõi | Bóng: độ mờ thấp, blur cao; "thấy bóng trước là quá đậm" | thẻ `0 12px 32px -4px rgba(0,0,0,.06)`; nổi `0 20px 48px -8px rgba(0,0,0,.14)`; tối: tắt bóng, viền sáng trên `inset 0 1px 0 rgba(255,255,255,.05)` | MC trụ 7 (script dò opacity ≥ .28) | Mạnh |
| Lõi | Mực không đen chết #000 trên nền có ánh | — | A-tok §1, MC trụ 5 | Gợi ý |
| Ngành:erp-b2b | Ngân sách màu: ≤ 3–5 % điểm ảnh có màu bão hoà; 95 % khung xám lạnh | — | ERP §2, A-aud §1.1, A-dom §2 | Mạnh |
| Ngành (bảng tham khảo) | Ma trận màu theo ngành khi chưa có logo (nhiệt độ nền + hướng màu nhấn + tín hiệu tin cậy) — xem mục Gói ngành | — | A-dom §2 | Gợi ý |
| Viomni | Toàn bộ token: xem mục Gói thương hiệu | — | DM §2 | — |

### 07-chuyen-dong

| Tầng | Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|---|
| Lõi | Chỉ động `transform` + `opacity` | — | A §6, A-tok §4, MC trụ 10 | Cứng |
| Lõi | Thang thời lượng | phản hồi tức thì (hover, nhấn, tô dòng) 120–150ms ease-out · menu/popover/viên tab 180–220ms `cubic-bezier(.2,.8,.2,1)` · sheet/ngăn/modal 260–320ms `cubic-bezier(.32,.72,0,1)` | A-tok §4 (NAV 120 / 180–200, template 240, CHAT spring cùng đường cong) | Mạnh |
| Lõi | Giảm chuyển động: `motion-safe:` / `prefers-reduced-motion` → mờ tức thì | — | A-tok §4, A-aud §1.5 | Cứng |
| Lõi | FLIP: đọc hết hình học (`getBoundingClientRect`) trước rồi mới ghi style | — | A-tok §4 | Mạnh |
| Lõi | Vi tương tác báo **kết quả**, không chỉ báo bấm: chip "✓ Đã chép" trượt lên; spinner tìm → ✕ xoá khi xong; khối dùng chung biến hình | 150–220ms | MC trụ 10 + recipe 5 | Mạnh |
| Lõi | Vào màn nghiệp vụ: 0ms (không hiệu ứng vào), khung xương đúng chiều cao | — | ERP §4 | Mạnh |
| Ngành:landing-marketing | Hiện dần khi cuộn bằng transform + opacity, so le; không chiếm cuộn (scroll-jacking) | so le 60–80ms, `cubic-bezier(.16,1,.3,1)` | MKT §4 | Mạnh |

### 08-trang-thai

| Tầng | Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|---|
| Lõi | 5 trạng thái màn: tải (khung xương **đúng chiều cao**) · trống · lỗi + thử lại · đã lọc không có kết quả · đủ | — | UD `EVO-UI-WEB-3`, A-aud §1.4, A-art Flow B | Cứng |
| Lõi | Lỗi một trang không làm sập vỏ (sidebar còn); lỗi fetch báo trong trang, không throw; ánh xạ icon/khóa lạ luôn có dự phòng | — | `omni-flow/docs/FRONTEND_MAINTENANCE.md` §1, §3 (nguyên tắc chung, ví dụ Viomni) | Mạnh |
| Lõi | Lỗi form gắn `aria-describedby` + `aria-invalid="true"` | — | A-tok §3, ERP §4 | Cứng |
| Viomni | Module chưa xong ẩn khỏi menu bằng cờ `VITE_FEATURE_*` + quyền; chart bọc `ClientChart`; mọi `useQuery` qua `ApiState` | — | FRONTEND_MAINTENANCE §2–4 | Mạnh (riêng kho omni-flow) |

### 09-tro-nang

| Tầng | Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|---|
| Lõi | Chữ ≥ 4.5:1 (kể cả placeholder nếu mang gợi ý) | — | A §6, A-tok §3 | Cứng |
| Lõi | Viền điều khiển/ô nhập ≥ 3:1 với nền kề (WCAG 1.4.11) | — | A-tok §3, ERP §4 | Cứng |
| Lõi | Vòng `:focus-visible` rõ, không `outline:none` trơn | vòng 2px + offset | A-tok §3 | Cứng |
| Lõi | SVG trang trí `aria-hidden="true"` | — | A-tok §3 | Cứng |
| Lõi | Vùng chạm điều khiển đính kèm trong khung soạn | 32–36 + aria-label | CHAT §3 | Mạnh |
| Lõi | Thang chấm 5 trụ × 0–4 (= /20) — xem chương 11 | — | A-aud §1 | — |

### 10-hieu-nang

| Tầng | Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|---|
| Lõi | 60fps: chỉ thuộc tính chạy trên compositor | — | A §6, A-aud §1.5 | Cứng |
| Lõi | Tránh layout thrash (FLIP đọc trước ghi sau) | — | A-tok §4 | Mạnh |
| Lõi | Làm mới thời gian thực có chống dội | 500ms | NAV §3 | Mạnh |
| — | (Bộ tự viết không có luật đo LCP/INP/CLS, kích thước gói, ngân sách `backdrop-filter` trên web — để người đọc nguồn khác bổ sung) | — | — | — |

### 11-cham-diem

| Tầng | Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|---|
| Lõi | Thang 5 trụ × 0–4: (1) Thứ bậc + kiềm chế màu · (2) Chữ + độ chính xác số · (3) Bố cục, khoảng cách, sống sót responsive · (4) Trạng thái, token, tối · (5) Trợ năng + chuyển động | 18–20 giao được · 14–17 cần đánh bóng · < 14 làm lại cấu trúc | A-aud §1 | Mạnh (thô; đề xuất đổi sang thang 100 như mobile) |
| Lõi | Kiểm tĩnh tự động (script MC): ≤ 2 họ chữ; ≤ 6 cỡ chữ; dashboard không chữ > 24; tiêu đề ≥ 32 phải tracking âm; khoảng cách lệch 4pt; bóng opacity ≥ .28; viền trắng gắt ở tối; điều khiển thiếu hover/active/disabled/focus; "Nhãn: Giá trị" lặp; lớp phủ ảnh phẳng | các ngưỡng như cột trái | MC `scripts/audit-uiux-craft.mjs` | Mạnh (máy kiểm được) |
| Ngành:inbox-chat | Kiểm tĩnh MSG: không kẻ dòng, không băng "AI", không huy hiệu đỏ, có kính, nền ấm | — | MSG `scripts/audit-messenger-ui.mjs` | Gợi ý (gu tiêu dùng, đừng ép cho CSKH) |

### 12-quy-trinh
Xem mục "Quy trình 6 cổng" bên dưới. Thêm từ UD: hàng ảnh nghiệm thu `@evo/gallery` (`drafted` → `approved` chỉ cần HTML; `built` → `matches` bắt buộc **ảnh chụp app thật**, thiếu thì `exit 1`) — ý tốt nên giữ dưới dạng "nghiệm thu bằng ảnh chụp app thật", bỏ phụ thuộc công cụ evo.

### 13-goi-thuong-hieu
Xem mục "Gói thương hiệu Viomni web" + đề xuất khung quyết định.

### 14-chong-slop

| Tầng | Luật | Nguồn | Độ mạnh |
|---|---|---|---|
| Lõi | Không sọc màu > 1px trái/phải trên dòng/thẻ đang chọn (dùng viên tông nhạt hoặc vòng 1px quanh) | A-tok §2, NAV, CHAT | Mạnh |
| Lõi | Không thẻ lồng thẻ có viền | A-tok §2 | Mạnh |
| Lõi | Không emoji/Unicode làm icon | A-tok §2 | Mạnh |
| Lõi | Không lớp phủ xám phẳng `rgba(0,0,0,.5)` trên ảnh → gradient hướng (0–40 % trong suốt → 78 % tối) hoặc thêm làm mờ tiến dần (`blur(16px)` + `mask-image`) | A-tok §2, MC trụ 11 | Mạnh |
| Lõi | Không "UI bảng tính" (`Nhãn: Giá trị` cùng cỡ cùng màu) | MC trụ 2, ERP, CHAT | Mạnh |
| Lõi | Không > 1 họ chữ (trừ marketing ghép 1 display + 1 thân có chủ đích) ; không > 6 cỡ chữ | MC trụ 4, MKT §2 | Mạnh |
| Lõi | Không Arial/Roboto mặc định chưa chỉnh | MKT §2 | Gợi ý |
| Ngành:landing-marketing | Không gradient tím/xanh neon "AI", không chữ tiêu đề tô gradient | MKT §4 | Mạnh |
| Ngành:landing-marketing | Không 3 cột thẻ bằng nhau có icon trong vòng tròn màu; hai khối liền nhau không cùng hình học lưới | MKT §1.4, §4 | Mạnh |
| Ngành:landing-marketing | Không eyebrow viên chữ HOA trên mọi tiêu đề ("✨ TÍNH NĂNG MỚI") | MKT §4 | Mạnh |
| Ngành:landing-marketing | Gói giá đề xuất: vòng 1px + nổi nhẹ, không phóng `scale(1.08)` | MKT §1.6 | Gợi ý |
| Ngành:inbox-chat | Không băng "✨ AI smart replies" ở đầu hộp thư; gợi ý AI chỉ là dải chip trên khung soạn | MSG, CHAT §3 | Mạnh |

### 15-lop-premium

| Tầng | Luật | Số đo | Nguồn | Độ mạnh |
|---|---|---|---|---|
| Lõi | Nút chính có "nổi xúc giác" nhẹ | `inset 0 1px 1px rgba(255,255,255,.22–.24)`, `inset 0 -1px 1px rgba(0,0,0,.18)`, `0 4px 12px rgba(16,24,40,.12)`; NAV: `0 1px 2px` → `0 2px 6px` khi hover | MC trụ 7 + tokens, NAV §4 | Gợi ý |
| Lõi | Tiêu đề lớn ≥ 32: tracking −0.02 → −0.03em, line-height 1.1–1.2, `text-wrap: balance` (tiếng Việt chồng dấu → ≥ 1.15) | — | MC tokens §1, MKT §2 | Mạnh |
| Lõi | Ảnh chân dung tròn có vòng 1px `ring-black/5`; thiếu ảnh → vòng tròn chữ đầu tông nhạt, không ô vuông chữ gắt | 40–48 (web) | CHAT §1, MSG trụ 5 | Mạnh |
| Lõi | Khung ảnh/ô "viền kép" (Doppelrand): ngoài `p-1.5 rounded-[24px] bg-black/[.035] ring-1 ring-black/[.06]`, trong `rounded-[18px]`; **R_trong = R_ngoài − đệm** | — | MKT §3 | Mạnh (công thức bo lồng là lõi; kiểu viền kép là gợi ý marketing) |
| Lõi | Tối có thể ánh màu thương hiệu (indigo #121026, mận #1D0F1E, rêu #121912) | — | MC tokens §5 | Gợi ý (ngược mobile lõi — xem Mâu thuẫn) |

---

## Quy trình 6 cổng của uiux-architect

Chép đủ ý (nguồn A, A-art, A-dom, A-aud) kèm đề xuất sửa. Phần mobile: **chuyển sang `uiux-app-mobile`**.

### Cổng 0 — Phân loại việc
- **Sửa vi mô (code thẳng, không artifact):** chỉ đổi chữ/nhãn; sửa một thuộc tính khoảng cách/căn lề **≤ 10 dòng**; sửa tràn chữ cục bộ; thay 1 icon — **không** đổi bố cục, luồng, bảng màu. Vẫn áp "sàn tay nghề" của cổng 6.
- **Việc giao diện thật (bắt buộc cổng 1→6):** màn/tính năng mới, làm lại/đánh bóng màn, đổi lưới/menu, form/ngăn/sheet mới, biểu đồ/dashboard, khối landing, việc thương hiệu/theme.
- *Đề xuất:* thêm loại thứ ba **"Rà soát/chấm điểm"** (không code, ra báo cáo + artifact nếu cần) — hiện đang nằm lẫn ở dòng cuối bảng định tuyến. Đổi ngưỡng "≤ 10 dòng" thành "lỗi rõ không đổi bố cục (tràn, che, lệch, dính) ≤ 10 dòng" cho khớp mobile.

### Cổng 1 — Quét dự án
- Chạy `node <skill>/scripts/detect-context.mjs <gốc>` → JSON `stacks, designDocs, logos, svgColors, themeFiles, specDocs`.
- Xác định **màn đã có** (đọc component + spec khớp) hay **chưa có** (đọc kỹ spec).
- Xác định stack, ngành (ERP/Tài chính/CRM/WMS, Mobile, Landing, Hộp thư đa kênh, Y tế/Giáo dục/Bán lẻ), locale (`DD/MM/YYYY`, tabular, `đ`/`$`, line-height ≥ 1.4).
- *Đề xuất:* (a) thêm luật mobile đã chứng minh: **"bản đang chạy vẽ từ code nhánh chính hoặc ảnh người dùng gửi, không từ golden/kit/thiết kế cũ"**; có app cùng màn → giữ nội dung/icon/tông đồng bộ; (b) sửa script (xem Tài sản) để tìm DESIGN.md ở thư mục cha và đọc `components.json`; (c) ngành do agent suy ra, script không làm — ghi rõ.

### Cổng 2 — Logo + màu ngữ cảnh + DESIGN.md (DỪNG nếu thiếu)
- **Có DESIGN.md hoặc logo:** đọc DESIGN.md (hoặc ảnh logo / `svgColors`), dựng ramp OKLCH 50–950 theo ngữ cảnh ngành, chạy **chống đụng nghĩa** (đỏ/xanh lá/vàng). Lấy thêm "tính cách hình học" từ logo: sắc cạnh → bo 6–8 · cân bằng → 10–12 · mềm → 14–20. Nếu chưa có DESIGN.md: sau khi người dùng xác nhận, **ghi** bảng màu + chữ + bo + đường dẫn logo vào DESIGN.md.
- **Chưa có logo:** DỪNG, không bịa màu/không vẽ màn. Hỏi 2–3 câu (tên, ngành + người dùng, tông: *Tin cậy-Chuyên nghiệp / Hiện đại-Tối giản / Năng động-Thân thiện / Cao cấp-Tinh tế*). Đưa **3 phương án logo + bảng màu** (template `brand-logo-proposals.html` hoặc sinh ảnh): icon 64 squircle + lockup ngang trên Sáng và Tối, ô màu Chính/Nền/Mực/Trạng thái, nút CTA mẫu. Chờ duyệt → lưu ngay `logo.svg` + DESIGN.md vào repo.
- *Đề xuất:* (a) chuyển phần sinh logo sang skill **`brandkit`** (người dùng giữ lại) — uiux-web chỉ giữ cổng + đầu ra bắt buộc; (b) nới cổng: dự án nội bộ/công cụ không thương hiệu được chọn "gói trung tính tham chiếu" thay vì dừng cứng; (c) đầu ra của cổng = **gói thương hiệu web** theo khung quyết định (xem mục Gói thương hiệu) chứ không chỉ "palette"; (d) thêm bước đo tương phản bằng script (mobile có `do-tuong-phan.py` — dùng chung).

### Cổng 3 — Chọn khuôn ngành + skill chuyên môn
Bảng định tuyến hiện tại: Mobile → `uiux-app-mobile` · ERP/CRM/WMS/Tài chính/Admin → erp-workspace (4 khuôn, màu ≤ 5 %) · Menu/Header/Vỏ/Nút → nav-shell (vỏ 3 lớp, rail 240–272 ↔ 58 `inert`, topbar 48 mờ, nút 5 trạng thái 2:1) · Landing/Brand/Portfolio → web-marketing (7 khối, màu theo logo, nhịp lệch, cấm slop) · Hộp thư/Chat/AI → chat-inbox (3 cột, `<Kênh> · <Nguồn>`, bong bóng 4 kiểu góc, chip AI dính khung soạn, khung soạn phân đoạn) · Rà soát/Deslop/Làm lại → A-aud (/20 + nâng token không hồi quy).
- *Đề xuất:* (a) nav-shell không phải ngành — vỏ app + hệ nút là **lõi** (chương 01, 04); (b) đổi bảng thành "Chọn gói ngành" kiểu `references/nganh/README.md` của mobile (dấu hiệu nhận ra → gói), có quy tắc app lai (gói chính quyết định điều hướng; mỗi màn theo đối tượng chính); (c) thêm bước "nghiên cứu sản phẩm thật cùng ngành" (MC bước 1.4 đã nói "benchmark against real shipped apps").

### Cổng 4 — Artifact HTML trước
- **Màn đã có (luồng A):** đọc màn + CSS/token + spec để không mất trường/hành động/trạng thái; dựng `<slug>-original.html` trung thực với dữ liệu thật (tên Việt, tiền thật, trạng thái thật); dựng `<slug>-uiux.html` áp mọi luật + token logo; có **thanh chuyển** "1. Bản gốc (Hiện tại) ↔ 2. Bản chuẩn UI/UX (Đề xuất) ↔ Sáng/Tối" một chạm.
- **Màn chưa có (luồng B):** đọc spec + mô hình (vai, trường, hành động, trạng thái biên: trống/tải/lỗi/validation), qua cổng 2 trước; dựng `<slug>-uiux.html` tương tác bằng JS thuần (bấm "+ Thêm mới" mở ngăn/sheet; tab "Đủ dữ liệu / Trạng thái trống"; Sáng/Tối).
- Chất lượng artifact: **một file tự chứa** (CSS biến `:root` + `[data-theme=dark]`, SVG icon nét, không emoji, JS thuần, mở offline); token = đúng bảng màu logo/DESIGN.md/styles.css; khung theo bề mặt: web/ERP/hộp thư = vỏ desktop đầy đủ (sidebar thu gọn + topbar 48 + PageShell) + ngăn/modal chạy được; landing = trang cuộn đầy đủ.
- Nơi lưu: Gemini → `<appDataDir>/brain/<id>/…`; Claude/Codex → `.uiux-artifacts/<slug>/original.html` + `uiux-proposal.html` (gitignore).
- *Đề xuất:* (a) trên Claude Code dùng **Artifact claude.ai** (người dùng quen link claude.ai/artifact/…; memory `artifact-files-blocked-inline-images`: nhúng ảnh base64) — `.uiux-artifacts/` chỉ là bản lưu cục bộ; tên file đổi cho thống nhất (`*-original.html`/`*-uiux.html` ở CLAUDE.md vs `original.html`/`uiux-proposal.html` ở A-art); (b) thêm như mobile: đánh dấu ✚ khối thêm mới, "Cần chốt" ≤ 3 câu, ít chữ; (c) **chụp kiểm trước khi gửi**: 1440 + 768 + 390 (hoặc 360), Sáng + Tối, nheo mắt; (d) công tắc 5 trạng thái phải có sẵn trong template; (e) template phải tuân hợp đồng Artifact (title 2–4 chữ, token trên `:root`, tối theo `prefers-color-scheme` + `data-theme`, khổ hẹp không cuộn ngang).

### Cổng 5 — Duyệt (DỪNG trước khi sửa code)
- Gửi artifact bấm được + tóm tắt ngắn (bố cục, ánh xạ màu logo, cải tiến UX). **Không sửa** `.tsx/.vue/.dart/.swift/.kt` cho tới khi duyệt, trừ khi người dùng bảo bỏ qua.
- *Đề xuất:* thêm bảng "Lý do hay tự đưa ra" như mobile ("gấp, code luôn" → artifact ~15 phút…); ghi lại quyết định đã duyệt vào spec/DESIGN.md (đường dẫn artifact).

### Cổng 6 — Code 1:1 + sàn tay nghề
1. Không hex thô trong thành phần (Nguyên thuỷ → Ngữ nghĩa → Thành phần; sáng/tối đủ cặp).
2. Lưới 4pt + luật gần (trong < ngoài; khoảng trắng hơn đường kẻ).
3. Điều khiển 5 trạng thái (nhấn `scale(.98)`, tải khoá rộng).
4. Số tabular, căn phải, không "…" trên tiền.
5. WCAG AA (≥ 4.5:1 chữ, ≥ 3:1 viền, `aria-label`, `inert`) + chuyển động 60fps transform/opacity.
6. Giữ hợp đồng nghiệp vụ (payload API, route, hook state) + kiểm phạm vi (`scoped-ship-verify`).
- Từ A-aud §2 (làm lại không hồi quy): không đổi tên payload, tên trường form, URL, `data-testid`, handler; **token trước, màn sau** (sửa biến dùng chung + `Button/Sidebar/Topbar/TablePanel/Badge` trước, màn lá sau); thử tên dài, tiền 10–12 chữ số, 0/null, Sáng+Tối.
- *Đề xuất:* thêm **cổng 7 — Nghiệm thu**: chấm điểm (thang 100 giống mobile, không mục nào 0) + ảnh chụp app thật đặt cạnh artifact đã duyệt (ý `@evo/gallery` của UD: built → matches cần ảnh thật); "Không tự dựng": màn chỉ ghép thành phần thư viện (shadcn/ui của dự án), thiếu thì thêm vào thư viện trước.

---

## Gói ngành

**Danh sách gói nên có** (đặt tên thống nhất với `uiux-app-mobile/references/nganh/`: `erp-b2b`, `ecom`, `fintech`, `lms`, `giao-do-dat-cho`; mobile còn thiếu `suc-khoe`, `xa-hoi-chat`, năng suất, nội dung/media, trợ lý AI):

| Gói web | Bộ tự viết có nội dung? | Ghi chú |
|---|---|---|
| `erp-b2b` (ERP, CRM, WMS, kế toán, admin, HR) | **Có, nhiều nhất** (ERP, A-dom §3A, NAV) | Trùng tên mobile |
| `inbox-chat` (hộp thư CSKH đa kênh, live chat, luồng trợ lý AI) | **Có** (CHAT, MSG) | Mobile gọi `xa-hoi-chat` (mạng xã hội tiêu dùng) — web nên tách: nhánh A "CSKH đa kênh" (B2B) / nhánh B "messenger người dùng" / nhánh C "trợ lý AI" |
| `landing-marketing` (landing, trang thương hiệu, portfolio, trang giá) | **Có** (MKT, A-dom §3B, MC chế độ A) | Không có ở mobile |
| `ecom` | Không (chỉ ma trận màu "Bán lẻ" một dòng ở A §1) | Trùng tên mobile |
| `fintech` | Một phần (sổ quỹ, phiếu thu/chi nằm trong ERP) | Trùng tên mobile |
| `lms` | Chỉ ma trận màu (Giáo dục: nền giấy ấm #F8F8F6, indigo/sapphire/emerald, vòng tiến độ, tách vai Học sinh/GV/Phụ huynh) | Trùng tên mobile |
| `giao-do-dat-cho` | Không | Trùng tên mobile |
| `y-te` (phòng khám, dược) | Chỉ ma trận màu (nền tinh khiết #F7FAFC, cyan-teal/cerulean/sage, băng cảnh báo dị ứng rõ, ≥ 4.5:1 mọi nơi) | Mobile có `suc-khoe` (thể dục) — khác; đề nghị web dùng `y-te` |
| `bat-dong-san-cao-cap` (BĐS, nội thất, luxury) | Chỉ ma trận màu (nền "xương" ấm #F7F6F3/#121110, rêu sẫm/đồng/than, khoảng trắng rộng, serif + geometric, ảnh lớn không viền) | Có thể là nhánh của `landing-marketing` |
| `saas-devtools` | Chỉ gợi ý phông (Geist/SF) ở MC | Để sau |

### erp-b2b (ERP / CRM / WMS / Tài chính / Admin)

**Khuôn trang chuẩn** (A-dom §3A, ERP §1 — gộp):
1. **Danh sách / Sổ** (Đơn hàng, Sổ quỹ, Khách hàng, Tồn kho): Topbar 48 (breadcrumb) → Đầu trang (danh từ + ≤ 1 nút chính phải) → **Dải KPI liền một khối 3–5 ô cao bằng nhau** → **Thanh lọc một hàng** (tìm + viên trạng thái/ngày + chế độ xem đã lưu + chuyển chế độ xem) → **TablePanel** (đầu bảng dính, phân trang ở chân) + **ngăn trượt chi tiết**.
2. **Chứng từ** (Tạo đơn, Phiếu thu/chi, Nhập kho): thanh hành động dính (Huỷ · Lưu nháp · Xác nhận) + **8/4**: trái = thông tin khách/NCC + bảng dòng hàng sửa được; phải = tóm tắt dính (Tạm tính, Chiết khấu, Thuế, **Tổng thanh toán** đậm tabular).
3. **Tổng quan điều hành:** thanh phạm vi (Chi nhánh + Kỳ) → 4 KPI cao bằng nhau → hàng 8/4 (biểu đồ xu hướng chính 8 + hàng đợi "Cần duyệt / Quá hạn" 4) → bảng phân tích phụ.
4. **Pipeline Kanban ↔ Bảng** (Cơ hội, Công việc, Ticket): chuyển `Kanban | Danh sách` trong thanh lọc; đầu cột Kanban = số thẻ + tổng giá trị tabular; thẻ ≤ 4 dữ liệu (tiêu đề, khách, giá trị, hạn/avatar), không viền lồng.
- UD `EVO-UI-WEB-1` nói "dải KPI **tối đa 4** thẻ" — ngược "3–5" của ERP; đề nghị chốt **3–5, mặc định 4**.

**Thành phần đặc thù + số đo**
- Bảng: th dính cao 36, 12 semibold muted, viết hoa đầu câu, kẻ dưới 1px; **không kẻ dọc, không sọc vằn**, hover `bg-muted/50`; td 44 (template); cột số căn phải tabular nowrap; ≤ 1 huy hiệu trạng thái/dòng (cao 20–24); 0 thật, rỗng `—`.
- Thang chữ nghiệp vụ (đậm tối đa 600): h1 20–24/28–32 (−0.015em) · h2 16/24 · tiêu đề thẻ/dòng 14/20 · thân/ô 14/20 · meta 13 · nhãn/đầu bảng 12 (sàn 11). (MC dashboard: 24/20/18/16/14/12 — tương thích, MC thêm bậc 18 cho KPI.)
- KPI: nhãn 12 muted, số 22 semibold tabular (template).
- Biểu đồ: ≤ 3–4 chuỗi (màu chính 100 % · tông nhạt 40 % · xám so sánh · màu nghĩa chỉ khi mã hoá lãi/lỗ); **> 4 hạng mục → cột ngang** thay tròn/donut; chỉ lưới ngang đứt 1px, không lưới dọc, không khung; tooltip tabular + số chính xác + % chênh.
- In/PDF chứng từ (`@media print`): giấy #FFF + mực #0F172A, ẩn sidebar/topbar/nút; đầu trang: logo + tên/MST/địa chỉ (trái) — tiêu đề chứng từ + số + ngày DD/MM/YYYY (phải); bảng kẻ `1px solid #CBD5E1`, số căn phải; khối tổng đậm + **"Số tiền viết bằng chữ"**; 3–4 ô ký (Người lập phiếu · Kế toán · Thủ quỹ / Khách hàng), chừa 72 cho dấu/chữ ký.
- Ngăn chi tiết: bỏ "Nhãn: Giá trị" thừa, icon 15 + nút chép.
- Ma trận màu (A-dom §2): ERP/Kế toán: nền slate lạnh #F5F7FA/#0B1422, navy/teal/cobalt/emerald · CRM/CSKH: #F6F8FA/#0D1626, indigo-blue/ocean teal/cobalt, huy hiệu kênh tức thì (Zalo xanh, FB xanh, Web emerald), không mỏi mắt ca 8 giờ · WMS/Kho/Sản xuất/POS: xám lạnh tương phản cao #F3F5F8, cobalt công nghiệp + cảnh báo hổ phách, quét mã/SKU nhanh, vùng chạm lớn.

**Ngoại lệ so với lõi**
- Ngân sách màu ≤ 3–5 % (lõi không đặt ngưỡng).
- Vào màn 0ms, không hiệu ứng vào.
- Thang chữ nén (≤ 24), không dùng cỡ display.
- Huy hiệu số được phép trên menu cho hàng đợi cần xử lý (lõi mobile mặc định chấm không số — web ERP cần số; ghi rõ là ngoại lệ có điều kiện "hàng đợi có SLA").

### inbox-chat (Hộp thư CSKH đa kênh / Chat / Luồng AI)

**Khuôn trang chuẩn** (CHAT §1): 3 cột responsive — ≥ 1280: danh sách 320–360 cố định + luồng `flex-1 min-w-0` + cột ngữ cảnh khách 300–340 thu được · 768–1279: danh sách + luồng, ngữ cảnh mở thành Sheet · < 768: một cột xếp chồng (Danh sách → Luồng → Sheet ngữ cảnh), giữ vuốt lùi. Vỏ tràn toàn khung (không PageShell — NAV §1).

**Thành phần đặc thù + số đo**
- Dòng hội thoại: viên nổi `rounded-xl px-3 py-2.5 mx-2 my-0.5`, **không kẻ dưới, không sọc trái, không tô cả dòng khi chưa đọc**; đang chọn = nền trung tính (`bg-accent/70`; rgba(15,23,42,.06) / rgba(255,255,255,.08)); chưa đọc = tên semibold + xem trước mực đậm + **chấm 8×8** `bg-primary` (không 99+ đỏ trừ khi SLA đòi).
- Avatar tròn 40–48 + vòng 1px; **dòng nguồn `<Kênh> · <Nguồn>`** (11.5–12 muted, cắt "…", huy hiệu kênh 14) — nhận ra nguồn < 200ms (vd `Zalo · Trung Nguyên Piano`, `Facebook · Fanpage Chính`, `Website · LiveChat`).
- Ô tìm viên lõm `rounded-full bg-muted/55 h-9 px-3.5`, một gợi ý phím `/`; chip lọc Tất cả / Chưa đọc / theo kênh.
- Bong bóng 4 kiểu góc (cùng người gửi trong 60s): single 20 bốn góc · first: phía đuôi dưới 5–6 · middle: phía đuôi trên + dưới 5–6 · last: phía đuôi trên 5–6 (avatar + giờ chỉ ở `last`). MSG ghi CSS: ra first `20 20 5 20`, middle `20 5 5 20`, last `20 5 20 20`; vào lật gương.
- Khoảng: trong nhóm 3–4 (dương, không margin âm); đổi người/mốc 12–16. Bong bóng ≤ 72 % (≤ 62ch), chữ 14.5–15 / 1.45, `pre-wrap break-words`.
- Tách ngày: viên dính giữa (`backdrop-blur-md bg-card/85 border rounded-full px-3 py-0.5 text-[11px]`).
- **Ghi chú nội bộ**: chỉ dùng token `warning` (`bg-warning/10 border-warning/30 text-foreground`) + icon khoá/ghi chú, không hex `amber-*`.
- Đầu luồng 52–56 (`bg-card/90 backdrop-blur-md border-b`): avatar, tên, `<Kênh> · <Nguồn>`, chọn người phụ trách, nút cột ngữ cảnh.
- Gợi ý AI: **một hàng chip cuộn ngang ngay trên khung soạn** (`gap-1.5 py-1.5`), không băng đầu đẩy tin xuống.
- Khung soạn: phân đoạn `Trả lời khách | Ghi chú nội bộ` (rãnh `bg-muted/70 p-0.5 rounded-lg`, chế độ ghi chú tô vòng `warning`); textarea tự giãn 40–160; Enter gửi / Shift+Enter xuống dòng; nút đính kèm/mẫu 32–36 có aria-label; nút gửi spring `cubic-bezier(.32,.72,0,1)`. MSG thêm: nút phải đổi mic → mũi tên gửi khi có chữ (`cubic-bezier(.3,.75,.1,1)`); tin mới bay lên từ khung soạn `translateY(12px) scale(.96)` → 0 trong 260ms.
- Cột ngữ cảnh: bỏ "Nhãn: Giá trị" cho liên hệ, chép 1 chạm; nhóm Thẻ, Người phụ trách, tóm tắt Cơ hội/Đơn (tiền tabular không cắt), tạo nhanh (`+ Tạo cơ hội`, `+ Tạo đơn`, `+ Ghi chú`) trong các nhóm thu gọn.

**Nhánh "messenger người dùng" (MSG — gu tiêu dùng, chỉ áp khi sản phẩm là app chat cá nhân):** dòng 92–98, lề 24, gap 14, nền đá ấm #F6F5F2 (tối #0E0E10), chip 36 bo 22, ô tìm kính 44, avatar 52, hàng "Your circle" 4 avatar 64, tiêu đề 27/700 trái, tên 16/600, xem trước 14/1.4, giờ 12.5 tabular, chấm xanh 8 #0A84FF.

**Ngoại lệ so với lõi:** vỏ tràn toàn khung; dòng danh sách không kẻ; huy hiệu đếm thay bằng chấm (trừ SLA); được dùng nền mờ (blur) cho đầu luồng + tách ngày (lõi web nên giới hạn kính ở lớp nổi — xem Mâu thuẫn).

### landing-marketing

**Khuôn trang chuẩn** (MKT §1 + A-dom §3B, gộp): (1) Thanh điều hướng dính tối giản 64: logo trái + 3–4 link neo + 1 CTA tương phản phải (không mega-menu trừ đa sản phẩm) → (2) **Hero có bằng chứng sản phẩm**: tiêu đề ≤ 2–3 dòng ~5–8 chữ `text-balance` + 1 câu kết quả cụ thể + 1 CTA chính + 1 phụ nhẹ; **artifact UI thật chiếm ≥ 45 % trọng lượng thị giác** (dashboard xem trước, sổ, luồng, khung điện thoại) — không ảnh vector stock; cao `100dvh` hoặc `py-20` → (3) Dải tin cậy: logo khách `grayscale opacity-70 hover:opacity-100` hoặc số đo thật tabular → (4) Khối giá trị lệch (7/5, bento `grid-flow-dense`), mỗi ô chứng minh 1 năng lực bằng hình; hai khối liền nhau khác hình học lưới → (5) 3 bước `01 → 02 → 03` → (6) Bảng giá minh bạch (gói đề xuất vòng 1px + nổi, không phóng to) → (7) FAQ accordion + khối CTA kết + footer có logo.

**Số đo:** h1 `clamp(2.5rem, 4.8vw, 4.25rem)` (40–68), lh 1.06–1.12 (tiếng Việt ≥ 1.15), tracking −0.025 → −0.035em · h2 30–42 / 1.15 / −0.02em · h3 20–24 / 600 · thân 16–18 / 1.55, `max-w-[65ch]`, `text-pretty`. MC thang landing 64/42/32/20/16/14 (h1 64/72, h2 42/48, h3 32/38, dẫn 20/28, thân 16/24, nút/meta 14/18–20); nút hero đệm 16 × 32. Khoảng khối `py-20`–`py-32` desktop, `py-12`–`py-16` điện thoại; container 1280–1360; < 768 một cột `px-4`. Phông có cá tính đủ dấu Việt: Plus Jakarta Sans, Be Vietnam Pro, Geist, Satoshi, Instrument Serif, Fraunces.

**Ngữ pháp bề mặt (chọn một, không trộn):** (1) *Biên tập thực dụng*: nền xương ấm #F7F6F3/#FAFAF8, mực #111827, kẻ 1px #E6E5E0, bo 10–12, bóng < .05 · (2) *Viền kép*: xem chương 15; CTA viên tròn.

**Ngoại lệ so với lõi:** được dùng cỡ display > 24 và khoảng 32–64; được ghép 2 họ chữ (display + thân) có chủ đích; hiệu ứng hiện khi cuộn so le; tối đa 1 CTA chính **mỗi khối** (lõi: mỗi màn).

### Ngành khác
Chỉ có ma trận màu A-dom §2 (đã ghi trong bảng danh sách gói). Không có khuôn trang, thành phần hay số đo — các gói `ecom`, `fintech`, `lms`, `giao-do-dat-cho`, `y-te` phải lấy từ người đọc nguồn khác hoặc chuyển thể từ gói mobile cùng tên.

---

## Gói thương hiệu Viomni web

Nguồn: `D:\_omnicrm\DESIGN.md` (DM), `omni-flow/components.json`, đối chiếu `omni-flow/src/styles.css` + `src/components/ui/button.tsx`, memory người dùng. Đây là **gói mẫu**, không phải lõi.

**Đề xuất khung gói web** (bắt chước 9 quyết định mobile, chương 13): 1 màu nhấn · 2 nền + mực (sáng/tối) · 3 phông · 4 thang bo · 5 kính/mờ (ở đâu) · 6 bộ icon · 7 tông phân loại · 8 giọng · 9 **kiểu nút phụ + kiểu vỏ** (sidebar sáng/tối, topbar) + bảng "lựa chọn theo gói". Điền cho Viomni:

| # | Quyết định | Viomni web | Nguồn |
|---|---|---|---|
| 1 | Màu nhấn | Sáng `--primary` **#0159DB** (oklch .508 .212 260.5), hover #0545B6, tint rgba(1,89,219,.08), chữ trên #FFF 6.08:1 · Tối **#5AAEFF** (oklch .735 .145 250), hover #74BDFF, tint 14 %, chữ trên #0A1931 7.46:1 · Quỹ đạo `--orbit/--primary-glow` #2DABFF · Vàng `--sun` #FFC43D luôn đi với mực #0B1A33 (tin chưa đọc) | DM §2, styles.css |
| 2 | Nền + mực | Sáng: canvas #F5F7FA → card #FFF → subtle #EEF1F5 → hover dòng `oklch(.219 .053 259.7 / 3.5%)`; mực #0B1A33, phụ #3A4760, muted #56637A (5.35:1) · Tối: canvas **#0B1422** (navy) → card #121E30 → popover #16233A → hover 4.5 %; mực #E8EDF4, phụ #C9D3E0, muted #9AA8BD (6.19:1) | DM §2 |
| — | Trạng thái | success #008650 / #41DA9D (chip #E3F9EE + #065F3C) · warning #E0A100 / #FFC43D (chip #FFF4D6 + #7A4F00) · destructive #C8322A (5.32:1) / #F0625A (chip #FDECEA + #A32720 / #FF8A80) · info = primary (chip #E6F0FF + #0147B3 / #74BDFF) · neutral #EEF1F5 + #3A4760 / #1A2740 + #C9D3E0 — tương phản do `src/lib/design-tokens.test.ts` tự kiểm | DM §2 |
| 3 | Phông | "Be Vietnam Pro", "Inter Variable", Inter, Segoe UI, Roboto, system-ui; thân 14/20 (1.43); tiêu đề/nhãn `leading-snug` ≥ 1.375; **độ đậm tối đa 600** (ép ở tầng token) | DM §4, styles.css:96–100 |
| 4 | Bo | `--radius` 8 (thẻ) · md 6 (nút, ô nhập) · sm 4 (chip, mục menu) · 2xl 12 (hộp thoại) | styles.css:127 |
| 5 | Kính/mờ | Topbar `bg-card/85 backdrop-blur` (theo NAV); không có quyết định riêng cho web — app đã chốt "càng ít kính càng tốt" | NAV, memory |
| 6 | Icon | Lucide (shadcn `iconLibrary: lucide`); nút icon 36×36 có aria-label | components.json, DM §3 |
| 7 | Tông phân loại | Chưa ghi (app có `OmniHue`) | — |
| 8 | Giọng | Tiếng Việt, ít chữ, không lặp tên màn | memory |
| 9 | Nút + vỏ | Code hiện tại: nút chính **đặc** `bg-primary` + bóng `shadow-primary/20`; `outline` = viền **xám** `--border-strong` #C9D2DE chữ mực; h-9 px-4 / sm h-8 13px / lg h-10 px-8. **Memory người dùng (25/10)**: "web: nút nền trắng + viền xanh + chữ xanh; menu nền trắng; logo trên nền trắng không thành khối đen" → **ngược code + DM** (xem Mâu thuẫn). Vỏ: sidebar sáng (menu trắng); chuông mở bảng nổi | button.tsx, DM §3, memory |

**Khác lõi / chỉ riêng Viomni:** stack shadcn "new-york", `baseColor: slate`, CSS variables, Tailwind v4, alias `@/components/ui`; Astryx 0.7.16 với thứ tự `@layer reset, theme, base, astryx-base, astryx-theme, components, utilities;` ở dòng 1 `styles.css`; nút mặc định `type="button"` khi không `asChild`, `isLoading` khoá rộng + `aria-busy`, tắt = nền `--muted`; logo V-Orbit (`omni-flow/src/assets/brand/omni-mark.svg`, `public/favicon.svg`, `BrandMark.tsx`; dải #00A8FF → #0159DB → #002B80, chữ "Viomni" #0B1A33 + #0159DB); **web giữ màu cũ** (#0159DB) dù app đã đổi sang #1D5FD1 và tối đen trung tính — người dùng: "web thì cứ để vậy".

**Phải sửa trong DESIGN.md khi tách gói:** DM §4 dòng mobile "dùng `FittedBox(scaleDown)` cho tiền" **ngược** luật `uiux-app-mobile` ("không FittedBox quanh số; hẹp → 2 dòng"); DM §2 "Card #132033 Mobile" và màu app đã lỗi thời (app nay #1D5FD1, tối #000/#1C1C1E). Đề nghị DESIGN.md tách rõ phần web / phần app hoặc trỏ app sang `mobile-designvip`.

---

## Tài sản mang theo

| Tài sản | Đường dẫn | Làm gì | Mobile? | Khuyên |
|---|---|---|---|---|
| `detect-context.mjs` | `~/.claude/skills/uiux-architect/scripts/detect-context.mjs` (104 dòng, Node thuần) | Quét tới độ sâu 4: stack (flutter/next/react/RN/vue/svelte/tailwind/laravel, cả thư mục con cấp 1), `DESIGN.md`, file logo (`logo\|brand\|app-icon\|favicon\|mark` + svg/png/webp/jpg, ≤ 20) + tối đa 8 hex trong SVG (bỏ trắng/đen), file theme (`styles/globals/index/app/theme/tokens/variables.css`, `tailwind.config.*`, `app_colors/app_theme/...dart/ts/kt/swift`), spec (`specs?/`, `prd/`, `*spec*.md`, ≤ 25). Chạy thử trên `omni-flow`: 99ms, đúng stack + logo + hex, **không thấy DESIGN.md** (nằm ở thư mục cha) | Dùng chung | **Sửa rồi chép** sang `uiux-web/scripts/`: (1) đi ngược lên thư mục cha tìm `DESIGN.md` tới gốc git/ổ; (2) đọc `components.json` (shadcn style, baseColor, iconLibrary) + `@theme`/`--primary` trong CSS; (3) báo icon lib (`lucide-react`…) và phông; (4) lọc specDocs theo từ khoá màn (25 file đầu là nhiễu); (5) xuất trường `screenExists` gợi ý theo route khớp. Mobile dùng lại được — để ở `uiux-web` và trỏ từ mobile, hoặc chép cả hai |
| `erp-web-compare.html` | `.../uiux-architect/templates/erp-web-compare.html` (182 dòng) | Khung so sánh web: thanh studio 44 (Bản gốc ↔ Bản chuẩn, Mở thử ngăn, Dark Mode), vỏ ERP (sidebar 248, topbar 48 mờ, PageShell 1680, dải KPI 4, bảng th 36 / td 44, nút chính 36), ngăn trượt 420 + nền tối, JS thuần | Không | **Sửa rồi chép** thành `uiux-web/templates/web-compare.html`: token theo vai trò (không teal mặc định — dùng gói tham chiếu trung tính), tối theo `prefers-color-scheme` + `data-theme` (hợp đồng Artifact), title 2–4 chữ, thêm công tắc **5 trạng thái** + **khổ 1440/768/390**, nhãn tiếng Việt ("Tối"), thay "Đóng ✕" bằng SVG (template đang vi phạm luật "không Unicode làm icon"), thêm chỗ ✚ + "Cần chốt"; tách thêm template landing (cuộn dài) và inbox (3 cột) |
| `brand-logo-proposals.html` | `.../templates/brand-logo-proposals.html` (68 dòng) | Thẻ phương án logo: lockup Sáng/Tối, 4 ô màu, nút CTA mẫu. **Chỉ có 1/3 phương án**, eyebrow chữ HOA (trái luật chống slop của chính bộ) | Dùng chung | **Sửa rồi chép** (đủ 3 phương án, thêm hàng chip trạng thái + kiểm tương phản), hoặc **bỏ** nếu giao hẳn phần sinh logo cho `brandkit` — khi đó cổng logo của uiux-web chỉ định đầu ra |
| `mobile-frame.html` | `.../templates/mobile-frame.html` (207 dòng) | Khung 390×844 (viền 10, bo 46, status 9:41 + Dynamic Island, home pill 134×5), Bản gốc/Bản chuẩn/So sánh đôi, 360 hẹp, chữ 1.15×, tối, bottom sheet | **Có — hoàn toàn mobile** | **Chuyển sang `uiux-app-mobile/templates/mobile-frame.html`** và sửa `uiux-app-mobile/SKILL.md:109`. Nên nâng chữ 1.15× → **1.3×** (luật trợ năng mobile lõi) và bỏ nút xanh teal mặc định |
| `audit-uiux-craft.mjs` | `~/.gemini/config/skills/uiux-master-craft/scripts/` (213 dòng) | Kiểm tĩnh 9 luật (xem chương 11), `--mode=landing\|dashboard` | Không | **Chép + sửa**: bỏ khóa "Kole Jain", thêm luật bộ này (hex thô ngoài file token, `100vh`, `border-l-4`, `outline:none`, emoji icon, `…` cạnh số tiền, ALL-CAPS th) → script kiểm của `uiux-web` |
| `audit-messenger-ui.mjs` | `~/.agents/skills/messenger-ui-pro/scripts/` (58 dòng) | Kiểm gu MSG (kẻ dòng, băng AI, huy hiệu đỏ, kính, nền ấm) | Không | **Bỏ** (gu tiêu dùng, ép kính + nền ấm trái gu hiện tại); giữ ý "không kẻ dòng / không băng AI" thành luật trong script trên |
| `component-recipes.md` (MC) | `.../uiux-master-craft/references/` (469 dòng) | 6 công thức HTML/CSS: phân đoạn, thẻ chống bảng tính, nút chính + ghost 5 trạng thái, ô nhập 4 trạng thái có lối gỡ, chip "Đã chép", thẻ ảnh mờ tiến dần | Không | **Rút số đo** vào chương 04/07/15; không chép nguyên (dữ liệu mẫu tiếng Anh, email "kolejain") |
| `tokens-and-scales.md` (MC) | `.../uiux-master-craft/references/` (163 dòng) | Bảng token CSS đầy đủ (ramp `--brand-hue`, bề mặt, nghĩa, bóng, tối, tối ánh màu) | Không | **Rút** vào chương 06 làm "gói tham chiếu trung tính" |
| `11-pillars-reference.html` (MC) | `.../uiux-master-craft/examples/` (269 dòng) | Trang minh hoạ 11 trụ | Không | **Bỏ** |
| `tokens-and-components.md` (MSG) | `.agents/skills/messenger-ui-pro/references/` (337 dòng) | Token `--msg-*` + CSS hộp thư + hình học bong bóng | Không | Rút hình học bong bóng + chuyển động gửi vào `nganh/inbox-chat.md` nhánh B; bỏ phần còn lại |
| Artifact mobile v2 | https://claude.ai/artifact/DvV7D4g3auWYGGSgcZAhUU | Bản trực quan chuẩn mobile (được nhắc trong `subskills/app-mobile.md`) | Có | Thuộc `uiux-app-mobile`, không mang sang |
| `@evo/gallery` | UD + `D:\_evo-harness\contexts\ui\gallery.md` | Máy trạng thái ảnh nghiệm thu, manifest `gallery/design.yaml` (`evo/gallery@1`, platform `web-desktop 1440x900` / `mobile-390 390x844`) | Cả hai | Giữ **ý** (cổng nghiệm thu cần ảnh app thật), bỏ phụ thuộc lệnh `evo` |

---

## Tham chiếu chéo cần sửa

Tìm bằng grep (cả bản Codex `~/.codex`, `~/.agents`, Gemini và bản kho `D:\_omnicrm\.agents`). "→" là đề xuất.

**A. File hướng dẫn agent (chỗ quan trọng nhất)**

| # | File:dòng | Hiện tại | Nên đổi |
|---|---|---|---|
| 1 | `~/.claude/CLAUDE.md:30` | `## 4. Auto-Trigger Skill: \`uiux-architect\` (Logo Gate + HTML Artifact First — BẮT BUỘC)` | `## 4. Auto-Trigger Skill: \`uiux-web\` (web) / \`uiux-app-mobile\` (mobile) — Cổng Logo + Artifact trước` |
| 2 | `~/.claude/CLAUDE.md:32–38` | "…**tự động kích hoạt skill `uiux-architect`** (`~/.claude/skills/uiux-architect/SKILL.md`)…" + 3 bước (Logo, bố cục ngành + App Mobile `Thumb-Zone`/`<= 3 chạm`/`390×844`/`Zero-Ellipsis`, artifact) | "…giao diện **web** → `uiux-web` (`~/.claude/skills/uiux-web/SKILL.md`); **app điện thoại** → `uiux-app-mobile` (+ gói thương hiệu dự án, vd `mobile-designvip`). Cả hai chung: cổng Logo (nằm trong uiux-web), artifact trước, duyệt rồi mới code." Bỏ các số mobile cũ (Zero-Ellipsis kiểu FittedBox) — để skill mobile giữ |
| 3 | `~/.codex/AGENTS.md:20` | heading `uiux-architect` | như #1 |
| 4 | `~/.codex/AGENTS.md:22` | `(~/.codex/skills/uiux-architect/SKILL.md hoặc ~/.agents/skills/uiux-architect/SKILL.md)` | `~/.codex/skills/uiux-web/SKILL.md` hoặc `~/.agents/skills/uiux-web/SKILL.md`; mobile → `uiux-app-mobile` |
| 5 | `~/.gemini/GEMINI.md:24` | heading `uiux-architect` | như #1 |
| 6 | `~/.gemini/GEMINI.md:26` | `(~/.gemini/config/skills/uiux-architect/SKILL.md)` | `~/.gemini/config/skills/uiux-web/SKILL.md`; mobile → `uiux-app-mobile` |
| 7 | `D:\_omnicrm\AGENTS.md:29` | `## 5. Auto-Trigger Skill: \`uiux-architect\` (… Codex + Claude + Gemini)` | `uiux-web` (web `omni-flow`, landing) / `uiux-app-mobile` + `mobile-designvip` (`omni-flow-app`) |
| 8 | `D:\_omnicrm\AGENTS.md:31` | "…skill **`uiux-architect`** tại [`.agents/skills/uiux-architect/SKILL.md`]…" | trỏ `uiux-web` (đường dẫn bản đồng bộ) |
| 9 | `D:\_omnicrm\AGENTS.md:33` | "Áp chuẩn SaaS ERP (`uiux-erp-workspace`), Menu/Shell (`uiux-nav-shell`), Chat đa kênh (`uiux-chat-inbox`), Landing Page (`uiux-web-marketing`)…" | "Gói ngành của `uiux-web`: `nganh/erp-b2b`, `nganh/inbox-chat`, `nganh/landing-marketing`; gói thương hiệu web Viomni: `<đường dẫn gói>`" |
| — | `D:\_omnicrm\CLAUDE.md` | không nhắc | không đổi |

**B. Skill khác nhắc tên cũ**

| # | File:dòng | Hiện tại | Nên đổi |
|---|---|---|---|
| 10 | `~/.claude/skills/uiux-app-mobile/SKILL.md:3` | description "…Routed from uiux-architect…" | "…Routed from uiux-web (cổng Logo + phân loại việc)…" |
| 11 | `~/.claude/skills/uiux-app-mobile/SKILL.md:25` | "Chưa có logo → cổng Logo của `uiux-architect` trước" | "…cổng Logo của `uiux-web` (chương 12/13)…" |
| 12 | `~/.claude/skills/uiux-app-mobile/SKILL.md:109` | `` `../uiux-architect/templates/mobile-frame.html` `` | `templates/mobile-frame.html` (sau khi chuyển file) |
| 13 | `~/.claude/skills/uiux-app-mobile/references/13-goi-thuong-hieu.md:38` | "chạy cổng Logo của `uiux-architect`" | "`uiux-web`" |
| 14 | `~/.claude/skills/uiux-app-mobile/nghien-cuu/hoc-tro-nang-design-system.md:73` | cột đích "12 §3, `mobile-frame.html`" | không bắt buộc; cập nhật nếu đổi đường dẫn |
| 15 | `~/.claude/skills/flutter-architecture/SKILL.md:3` | "NOT for visual design of screens (use uiux-architect / uiux-app-mobile)" | "(use uiux-app-mobile)" |
| 16 | `~/.agents/skills/flutter-architecture/SKILL.md:3` | như #15 | như #15 |
| 17 | `~/.codex/skills/flutter-architecture/SKILL.md:3` | như #15 | như #15 |
| 18 | `~/.gemini/config/skills/flutter-architecture/SKILL.md:3` | như #15 | như #15 |
| 19 | `D:\_omnicrm\.agents\skills\flutter-architecture\SKILL.md:3` | như #15 | như #15 |
| 20 | `~/.agents/skills/uiux-app-mobile/SKILL.md:3, 8, 13` | bản mobile CŨ (03/11): "Routed from uiux-architect", "the entire `uiux-architect` suite", `../uiux-architect/templates/mobile-frame.html` | **thay toàn bộ** bằng bản Claude v2 khi đồng bộ (bản cũ còn luật FittedBox đã bị bác) |
| 21 | `~/.codex/skills/uiux-app-mobile/SKILL.md:3, 8, 13` | như #20 | như #20 |
| 22 | `~/.gemini/config/skills/uiux-app-mobile/SKILL.md:3, 8, 13` | như #20 | như #20 |
| 23 | `D:\_omnicrm\.agents\skills\uiux-app-mobile\SKILL.md:3, 20, 96` + `references/13-goi-thuong-hieu.md:21` | bản kho, nhắc `uiux-architect` + `../uiux-architect/templates/mobile-frame.html` | như #10–13 (hoặc đồng bộ lại từ bản Claude) |

**C. Evo Harness (sẽ tự cài lại `uiux-design` nếu không sửa)**

| # | File:dòng | Hiện tại | Nên đổi |
|---|---|---|---|
| 24 | `D:\_evo-harness\cli\src\harness\orca\setup.ts:9` | `export const BUNDLED_SKILLS = ["evo", "uiux-design", "flutter-arch", "system-design-advisor"] as const` | bỏ `"uiux-design"` (nếu không, `evo setup … --execute` tạo lại symlink ở `~/.agents/skills`, `~/.claude/skills`) — **cần người dùng quyết vì là kho khác** |
| 25 | `D:\_evo-harness\README.md:12` và `:30` | "liên kết 4 skills (`evo`, `uiux-design`, …)", "portable `skills/` (`evo`, `uiux-design`, `flutter-arch`)" | bỏ `uiux-design` |
| 26 | `D:\_evo-harness\contexts\harness\orca-autodetect.md:6` | "tạo junction/symlink 3 bundled skills (`evo`, `uiux-design`, `flutter-arch`)" | bỏ `uiux-design` |
| 27 | `D:\_evo-harness\contexts\ui\*.md` + `cli/dist/contexts-search.json` | nội dung `EVO-UI-GATE/WEB/MOB/GAL` | giữ hoặc trỏ sang `uiux-web`; build lại `contexts-search.json` |

**D. Memory**

| # | File:dòng | Hiện tại | Nên đổi |
|---|---|---|---|
| 28 | `memory/feedback-ban-dang-chay-va-dong-bo-web.md:15` | "…`uiux-architect/subskills/app-mobile.md` chỉ còn con trỏ…" | xoá vế này (subskill không còn) |
| 29 | `memory/skill-web-mot-loi.md:16–17` + `MEMORY.md:34` | mô tả kế hoạch gộp | cập nhật "đã xong" + vị trí mới sau khi làm |

**E. Thư mục/symlink cần xoá sau khi rút** (không phải sửa dòng): `uiux-architect`, `uiux-erp-workspace`, `uiux-nav-shell`, `uiux-chat-inbox`, `uiux-web-marketing` ở **4 nơi** (`~/.claude/skills`, `~/.agents/skills`, `~/.codex/skills`, `~/.gemini/config/skills`) + **bản kho** `D:\_omnicrm\.agents\skills\` (5 thư mục) · symlink `uiux-design` ở `~/.claude/skills` và `~/.agents/skills` (+ `~/.codex/skills`) · `uiux-master-craft` (`~/.gemini/config/skills`) · `messenger-ui-pro` (`~/.agents/skills`, `~/.gemini/config/skills`). Khi xoá symlink trên Windows dùng `cmd /c rmdir` (không `rm -rf`, tránh xoá đích `D:\_evo-harness\skills\uiux-design`).

Tổng: **29 mục sửa nội dung** (≈ 38 dòng trong 22 file) + ~27 thư mục/symlink cần xoá.

---

## Mâu thuẫn & chỗ yếu

**Mâu thuẫn số/luật giữa các nguồn**
1. **Kiểu nút Viomni web:** memory (25/10) "nút nền trắng + viền xanh + chữ xanh" ↔ code `button.tsx` (nút chính đặc, outline viền **xám**) ↔ DM §3 "Solid Primary bắt buộc". Phải hỏi người dùng: "viền xanh" là nút phụ, nút đầu trang, hay mọi nút?
2. **Nền tối:** lõi mobile (chương 13 qđ 2) = **đen trung tính, không ánh màu nhấn**; bộ web (NAV, ERP, A-dom, template, DM) = navy #0B1422; MC còn khuyến khích tối ánh indigo/mận/rêu. Lõi web cần chọn: tên vai trò + "gói quyết định", không cứng hex navy.
3. **Huy hiệu:** NAV/ERP cho số trên hàng đợi; CHAT chấm 8 màu `primary`; MSG chấm xanh #0A84FF và cấm đỏ; app Viomni = chấm **đỏ** không số. → lõi web: số chỉ ở hàng đợi có SLA (ngoại lệ ngành), chấm = màu "cần chú ý" theo gói.
4. **Kính/mờ:** NAV (topbar `backdrop-blur`), CHAT (đầu luồng, tách ngày), MSG (kính khắp nơi) ↔ gu người dùng 25–26/11 "càng ít kính càng tốt", mobile "kính chỉ lớp nổi, ≤ 2 lớp mờ".
5. **Tiền trên mobile:** bản Codex/Gemini `subskills/app-mobile.md` + DM §4 dùng `FittedBox(scaleDown)` ↔ `uiux-app-mobile` v2 cấm FittedBox quanh số.
6. **Dải KPI:** ERP/A-dom 3–5 ↔ UD tối đa 4. **Tắt nút:** NAV opacity .45 ↔ code .5. **Bo thẻ:** ERP 8–12 ↔ DM/styles 8. **Thời lượng ngăn:** A-tok 260–320 ↔ template 240.
7. **Thang chữ:** ERP h1 20–24 ↔ MC dashboard h1 24 + bậc 18; MKT h1 40–68 clamp ↔ MC landing h1 cố định 64. Phông: MC "một họ" ↔ MKT gợi ý ghép serif display.
8. **Dòng hội thoại:** CHAT web `py-2.5` (~56–64) ↔ MSG 92–98 — khác nhánh (B2B vs tiêu dùng), phải tách nhánh trong `inbox-chat`.
9. **Mobile chữ phóng:** template mobile 1.15× ↔ lõi mobile 1.3×.
10. **Tên file artifact:** CLAUDE.md `*-original.html`/`*-uiux.html` ↔ A-art (Claude) `original.html`/`uiux-proposal.html` ↔ thói quen thật: Artifact claude.ai.

**Chỗ yếu của bộ hiện tại**
- **Không có cổng nghiệm thu:** quy trình dừng ở "code 1:1", không chụp kiểm artifact (1440/768/390, Sáng/Tối), không chấm điểm sau code, không so ảnh app thật với artifact (chỉ UD có ý `@evo/gallery`). Mobile đã có cả ba.
- **Luật ERP/Viomni đội lốt lõi:** hex slate/navy, teal #0F766E trong template, ngân sách màu 5 %, topbar 48 đều viết như luật chung — không dùng được cho landing ấm, LMS, ecom.
- **Trùng 4–5 bản giống hệt** → trôi lệch (bản Codex/Gemini mobile đã lệch); thân bài tiếng Anh trong khi người dùng đòi spec tiếng Việt.
- **Giọng tuyệt đối không căn cứ:** "0/17 modern SaaS benchmarks", "247 curated Awwwards", "`< 200ms`" không có nguồn kiểm; mobile có thứ tự bằng chứng (WCAG > nghiên cứu đo > hướng dẫn chính thức > ≥ 3/5 app > một app) — web nên chép.
- **Script quét** không thấy DESIGN.md ở thư mục cha, không đọc `components.json`, không suy ngành (SKILL.md nói như thể có).
- **Template tự vi phạm luật** (✕ Unicode, eyebrow HOA, "Dark Mode" tiếng Anh, chỉ 1/3 phương án logo) và không theo hợp đồng Artifact.
- **Thiếu hẳn** các chương: 10-hieu-nang (LCP/INP/CLS, kích thước gói, ngân sách blur web), nội dung/giọng (câu trống/lỗi/xác nhận), bảng responsive (bảng → thẻ ở hẹp), bảng lệnh Ctrl+K chi tiết, form dài (nhóm, bước), phân quyền/không quyền (trạng thái thứ 6 mobile có), đa công ty (đổi tenant), in ấn chỉ có ERP.
- **Cổng logo cứng** cho mọi dự án mới, kể cả công cụ nội bộ → dễ bị bỏ qua; nên có "gói trung tính tham chiếu".
- Không có "Lý do hay tự đưa ra", "Không tự dựng (chỉ ghép thư viện)", "Một sheet/ngăn mỗi lúc", "Xác nhận theo hệ quả" — các luật mobile đáng mang sang web.

---

## Bỏ

- Toàn bộ `subskills/app-mobile.md` (cả bản Claude con trỏ lẫn bản Codex/Gemini cũ với FittedBox, Thumb-Zone 3 tầng, inset card 16–20) → đã có `uiux-app-mobile`.
- A-dom §3C (Mobile thumb-zone) → thuộc mobile.
- Dòng "Synthesizes 18+ UI/UX craft systems…", các câu "Synthesizes `app-screens.md`, `ui-ux-designer`, Orbit shell…" (tham chiếu tài liệu không tồn tại trong bộ).
- Đường dẫn lưu artifact cho Gemini (`<appDataDir>/brain/<conversation-id>/…`, `ArtifactMetadata`) — chỉ ghi một dòng trong phần đồng bộ Gemini nếu cần.
- Lệnh `evo app gallery check/build`, schema `evo/gallery@1`, `@evo/stylelint-canon` (giữ ý, bỏ công cụ).
- MSG: hàng "Your circle", tiêu đề 27, nền đá ấm, kính toàn phần, chấm xanh #0A84FF cố định, ảnh chân dung bắt buộc, `audit-messenger-ui.mjs`, tên mẫu Mira/Sunday/Zara/Kenji.
- MC: tên/khung "Kole Jain", ví dụ tiếng Anh (Drinks/Food, email kolejain), `11-pillars-reference.html`, danh sách phông Axiforma/Montserrat/Unbounded (không đủ chắc dấu Việt).
- Ma trận màu ngành dạng hex cố định — chỉ giữ hướng (nhiệt độ nền + hướng màu nhấn + tín hiệu tin cậy) đưa vào từng gói ngành.
- Bảng định tuyến 6 dòng của cổng 3 (thay bằng "Chọn gói ngành" kiểu mobile).
