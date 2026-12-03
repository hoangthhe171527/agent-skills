# Nguồn: impeccable

Phiên bản đọc: SKILL.md v4.8.0, engine 0.1.18 (Apache 2.0). Đã đọc: SKILL.md, toàn bộ `reference/` (45 file + `degraded/`), `scripts/` (launcher, metadata, checksums, chạy thử `impeccable.exe detect --list-rules` và quét một file mẫu), 4 agent `~/.claude/agents/impeccable-*.md`. Bản Gemini (`~/.gemini/config/skills/impeccable/`) gần như trùng: khác đường dẫn `.agent/` thay `.claude/`, có `allowed-tools`, và THIẾU đoạn "rendition prior" (cream/serif/lamplight) trong new-work.md, nên bản `.claude` mới hơn.

## Tóm tắt nguồn

- Triết lý: "design director" có chính kiến. Phân loại bề mặt theo **mode** (Persuade / Operate / Read / Experience) rồi mới quyết định mức táo bạo. Ở Operate/Read thì sự táo bạo thể hiện bằng độ chính xác và kiềm chế; ở Persuade/Experience thì cam kết trọn vẹn một "thế giới thị giác".
- Điểm mạnh nhất: (1) **bộ dò tĩnh 62 luật** (`impeccable.exe detect`) chạy offline, không cần Node, quét HTML/CSS/JSX/TSX/URL và trả exit code; (2) rubric chấm điểm hoàn chỉnh (Nielsen 10×0–4, cognitive load 8 mục, 5 persona, audit kỹ thuật 5×0–4, P0–P3); (3) danh sách "craft floor" và "slop", tức các dấu hiệu UI do AI làm, có số đo; (4) định dạng DESIGN.md theo spec Google Stitch.
- Phần lớn khối lượng (new-work, visualize, component-review, live, generate) là cỗ máy riêng của impeccable: tung xúc xắc chọn hướng, trang quyết định, comp ảnh AI, gate đo pixel. Phần này nặng, cần sinh ảnh và model frontier, nên KHÔNG đáng mang theo nguyên trạng.
- Độ tin cậy: số WCAG/CWV/HIG là luật có chuẩn. Ngưỡng của detector (11px, 1.3 leading, 80ch, 8px padding…) là ngưỡng thực dụng, có lý do. Danh sách font/màu "AI" và lệnh cấm kicker là **gu mạnh** có quan sát thực tế, không phải chuẩn; chỉ áp cứng cho Persuade/Experience, còn ở Operate thì chỉ khuyên.

## Luật kiểm được theo chương

Độ mạnh: **cứng** = chuẩn/không ngoại lệ trừ khi brief ghim; **khuyên** = mặc định tốt, có điều kiện; **gu** = sở thích thẩm mỹ của nguồn.

| Chương | Luật (kiểm được) | Số đo | Lý do / nguồn gốc | Độ mạnh |
|---|---|---|---|---|
| 12-quy-trinh | Phân loại mode theo **bề mặt được yêu cầu**, không theo sản phẩm: landing của tool vẫn là Persuade, docs của hãng thời trang vẫn là Read | 4 mode: Persuade (landing, pricing), Operate (app, dashboard, admin, settings), Read (docs, help, changelog), Experience (portfolio, gallery) | SKILL.md Modes | cứng |
| 12-quy-trinh | Phân biệt **refinement** (giữ danh tính, hành vi, copy) và **redesign** (thay hẳn thế giới); không "đánh bóng" lớp vỏ đã bị loại bỏ | — | SKILL.md "Refinement preserves; redesign replaces" | cứng |
| 12-quy-trinh | Thành phần/section mới trong bề mặt đã có thì **kế thừa** thế giới hiện tại, không mở lại bài toán danh tính | — | new-work §1 | cứng |
| 12-quy-trinh | Thiếu DESIGN.md không có nghĩa là greenfield: code đang chạy là bằng chứng thị giác | — | SKILL.md | cứng |
| 12-quy-trinh | Hỏi trước khi làm: 2–3 câu liên quan mỗi vòng, mặc định 1 vòng; không hỏi giá trị CSS hay "chọn phong cách" | Operate: task, thông tin, trạng thái quan trọng, tần suất, ràng buộc | new-work §2, shape.md | khuyên |
| 12-quy-trinh | Kiểm bằng ảnh render ở đúng kích thước sẽ ship; gom lỗi rồi mới chụp lại; **tối đa 2 vòng kiểm** | desktop 1440 + mobile 390 + viewport thật của người dùng | SKILL.md, new-work §7 | khuyên |
| 12-quy-trinh | Ảnh chụp chỉ là bằng chứng khi hợp lệ: tắt/chờ xong animation vào trang, chụp full-page từ đỉnh, mở lại từng file kiểm (không đen/trắng, đúng section) | — | new-work §7 | cứng |
| 12-quy-trinh | Vòng kiểm phải đi qua mọi trạng thái tương tác (mở/đóng, hover, focus, lỗi, trống, nội dung quá dài), không chỉ màn tĩnh | — | new-work §7 | cứng |
| 12-quy-trinh | Người rà soát cuối phải là **ngữ cảnh mới** (không kế thừa hội thoại build), chỉ nhận gói đầu vào | 4 kết luận: recapture / rebuild / fix / ship; ≤8 fix | agent finish-reviewer | khuyên |
| 12-quy-trinh | Polish xử lý theo thứ tự: (1) task hỏng/mất dữ liệu/không truy cập được → (2) thiếu trạng thái loading/empty/error/success/disabled/permission → (3) flow, hierarchy, responsive, drift → (4) visual/motion → (5) dọn code | 5 bậc | polish.md §3 | khuyên |
| 12-quy-trinh | Phân loại drift trước khi sửa: thiếu token / triển khai lẻ (nên dùng component chung) / lệch khái niệm (IA, flow) / lỗi cục bộ; sửa ở tầng hẹp nhất đúng | 4 loại | polish.md §1 | khuyên |
| 12-quy-trinh | Khi đề xuất biến thể: viết **1 câu "identity lock"** ghi giá trị thật (màu nền/accent, font, topology, xử lý bề mặt, giọng copy); 3 biến thể đi 3 **trục khác nhau** | 6 trục: hierarchy, topology, hệ chữ, chiến lược màu, mật độ, phân rã cấu trúc | live.md Phase A–D | khuyên |
| 12-quy-trinh | Mặc định giữ danh tính ("default"); chỉ "departure" khi người dùng nói rõ là làm lại. Không chắc thì chọn default | ~90% phiên là default | live.md Phase B | khuyên |
| 12-quy-trinh | Squint test biến thể: hai biến thể có mô tả 1 dòng "vần nhau" thì làm lại; khác màu thì phải khác theme + hue chủ đạo, không phải 3 sắc độ | — | live.md Phase D | khuyên |
| 12-quy-trinh | Overdrive/hiệu ứng tham vọng: đưa 2–3 hướng kèm trade-off (hỗ trợ trình duyệt, hiệu năng, độ phức tạp) và chờ chọn trước khi code | — | overdrive.md | cứng |
| 12-quy-trinh | Hướng thị giác phải ghi thành "direction contract" 6 khối ngắn trước khi code: THESIS, OWN-WORLD, STORY, FIRST VIEWPORT, FORM, FINISH; khối nào đọc như "mood" thì chưa quyết xong | ~150 từ | new-work §5 | khuyên |
| 12-quy-trinh | Không chép direction contract/ghi chú thiết kế vào source hay bundle (comment, data-*, JSON-LD, hidden DOM) | — | new-work §5 | cứng |
| 13-goi-thuong-hieu | DESIGN.md viết **sau khi build xong, từ code đã ship**; không viết luật trước rồi bảo vệ nó | — | new-work §5, agent documenter | khuyên |
| 13-goi-thuong-hieu | Không bao giờ ghi lỗi craft-floor (kicker, glyph icon, hard shadow…) vào DESIGN.md thành luật; ghi riêng vào dòng "không canonize" | — | agent documenter | cứng |
| 13-goi-thuong-hieu | DESIGN.md theo spec Stitch: frontmatter YAML (colors, typography, rounded, spacing, components) + 8 mục theo thứ tự cố định: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Components, Do's and Don'ts | component token ≤8 prop: backgroundColor, textColor, typography, rounded, padding, size, height, width | document.md | khuyên |
| 13-goi-thuong-hieu | Token tham chiếu `{colors.primary}`; component được tham chiếu primitive, primitive không tham chiếu nhau; frontmatter là chuẩn, prose không lặp giá trị khác | — | document.md | cứng |
| 13-goi-thuong-hieu | Shadow, motion, breakpoint, focus ring không nhét vào frontmatter mà để file phụ (`design.json` extensions) | tonal ramp 8 bước, L ~15%→95%, giảm chroma gần trắng/đen | document.md Step 4b | khuyên |
| 13-goi-thuong-hieu | Viết "Named Rules": `**The [Tên] Rule.** [một câu]` (vd "The One Voice Rule: accent ≤10% màn hình"), mỗi mục 1–3 luật | 1–3/mục | document.md | khuyên |
| 13-goi-thuong-hieu | Tên màu mô tả theo vai trò/sắc thái ("Deep Muted Teal-Navy"), giá trị kỹ thuật để trong ngoặc; nhóm màu theo vai trò (Primary/Secondary/Tertiary/Neutral), không theo hex | — | document.md | khuyên |
| 13-goi-thuong-hieu | Gói thương hiệu cho Operate chỉ được "cho mượn" 4 thứ: **type, palette, density, một signature move**; không được quyết layout, mô hình điều hướng hay control | 4 thứ | mode-operate.md | cứng |
| 13-goi-thuong-hieu | Brief/thương hiệu ghim (font, màu, thời kỳ) thắng mọi cảnh báo slop; ép brief theo gu mình là thất bại | — | SKILL.md "The brief wins" | cứng |
| 13-goi-thuong-hieu | Chỉ trích xuất token/component khi dùng **≥3 lần cùng ý đồ**; hai thứ trông giống nhưng khác mục đích thì để riêng | ≥3 | extract.md | khuyên |
| 06-mau-token | Chọn **chiến lược màu** trước khi chọn màu: Restrained (neutral pha màu + 1 accent), Committed (1 màu bão hòa phủ 30–60% bề mặt), Full palette (3–4 vai trò có tên), Drenched (bề mặt chính là màu) | 30–60%; 3–4 vai trò | new-work §4 | khuyên |
| 06-mau-token | Operate mặc định Restrained; accent chỉ dành cho primary action, lựa chọn hiện tại và chỉ báo trạng thái, không trang trí | — | operate.md | cứng (Operate) |
| 06-mau-token | Operate: thêm **một lớp neutral thứ hai** cho sidebar/toolbar/panel, lệch ấm/lạnh nhẹ so với nền nội dung | 2 lớp neutral | operate.md | khuyên |
| 06-mau-token | Chuẩn hóa từ vựng trạng thái bằng token semantic | hover, focus, active, disabled, selected, loading, error, warning, success, info | operate.md | cứng |
| 06-mau-token | Màn xám + 1 accent không phải "kiềm chế" mà là mặc định thiếu chau chuốt; màu ở Operate phải làm việc thật: shell (rail/header), state, data series, selection | — | mode-operate.md | gu |
| 06-mau-token | Palette mới trên web dùng OKLCH; ramp thay đổi L, **giảm chroma ở L cực trị** | — | colorize.md | khuyên |
| 06-mau-token | Ưu tiên màu tường minh, không xếp chồng nhiều lớp overlay trong suốt (contrast phụ thuộc ngữ cảnh) | — | colorize.md | khuyên |
| 06-mau-token | Dark mode phải được thiết kế (elevation và contrast riêng), không đảo ngược cơ học | — | colorize.md, audit.md | cứng |
| 06-mau-token | Sáng hay tối chọn theo **cảnh sử dụng thật** (ai, ở đâu, ánh sáng nào), viết 1 câu, không theo ngành | 1 câu cảnh | new-work §4, craft-floor | khuyên |
| 06-mau-token | Đổi theme thì remap token semantic, không đổi primitive rải rác; không hard-code màu ngoài token | audit Theming 0–4 | colorize.md, audit.md | cứng |
| 06-mau-token | "Quieter": giảm bão hòa xuống 70–85%, accent ~10% bề mặt, xám pha ấm/lạnh thay xám thuần | 70–85%; 10% | quieter.md | gu |
| 06-mau-token | Rút gọn: 1–2 màu + neutral, không 5–7 màu | ≤2 màu nhấn | distill.md | khuyên |
| 09-tro-nang | Contrast chữ thường **≥4.5:1**, chữ lớn ≥3:1; control, icon, focus indicator ≥3:1; placeholder cũng ≥4.5:1 | 4.5 / 3 / 3 | WCAG AA (craft-floor, colorize) | cứng |
| 09-tro-nang | Chữ phụ trên nền màu: pha từ hue của nền hoặc foreground, **không dùng xám** | detector `gray-on-color` | craft-floor | cứng |
| 09-tro-nang | Màu không được là mã duy nhất: thêm text, hình, icon hoặc vị trí; với data dùng thêm L/chroma/shape/label/pattern; mô phỏng mù màu | — | colorize.md | cứng |
| 09-tro-nang | Vùng chạm tối thiểu 24×24 CSS px (WCAG 2.5.8), trừ khi vòng tròn 24px đặt giữa target không chạm target khác; pointer thô thì khuyên 44×44 | 24 (AA) / 44 (khuyên) | audit.md | cứng 24 / khuyên 44 |
| 09-tro-nang | `prefers-reduced-motion` phải có **phương án thay thế có chủ đích** (bỏ dịch chuyển, giữ opacity/màu/feedback); cấm "kill" toàn cục bằng 0.01ms | — | audit.md, animate.md | cứng |
| 09-tro-nang | Heading không nhảy cấp (h1 rồi h3) | detector `skipped-heading` | audit/detector | cứng |
| 09-tro-nang | Tên đọc cho screen reader khớp nhãn hiển thị; icon-only control phải có accessible name; link text có nghĩa khi đứng một mình | — | clarify.md | cứng |
| 09-tro-nang | Thứ tự DOM/focus/touch khớp thứ tự thị giác ở mọi breakpoint | — | layout.md | cứng |
| 09-tro-nang | Giữ zoom trình duyệt 200% và cài đặt cỡ chữ người dùng không vỡ layout | 200% | typeset, harden | cứng |
| 09-tro-nang | Thông báo thay đổi động (loading/success/error) qua live region; focus management trong modal; skip link cho trang dài | — | harden.md | cứng |
| 09-tro-nang | Kiểm Windows high-contrast mode | — | harden.md | khuyên |
| 05-noi-dung | Body web tối thiểu **16px**; chỉ chữ phụ thật sự mới 14px; input <16px bị iOS Safari zoom khi focus | 16 / 14 | typeset, harden | cứng (input) / khuyên |
| 05-noi-dung | Chữ thân <12px là lỗi (tối thiểu 14, lý tưởng 16); chữ chức năng (link, nút, nav, label, ô bảng, meta) **<11px là lỗi**, kể cả ở footer; chỉ smallprint pháp lý được 10px; đưa 8px vào thang token không hợp thức hóa nó | 12 / 11 / 10 | detector `tiny-text`, `undersized-ui-text` | cứng |
| 05-noi-dung | Độ dài dòng văn xuôi 65–75ch (typeset cho 45–75ch); detector phạt khi >1 dòng vượt ~80ch; bảng/data được 120ch+ | 65–75ch; >80 lỗi | craft-floor, typeset, operate, `line-length` | cứng (văn xuôi) |
| 05-noi-dung | Line-height <1.3 là lỗi; body 1.5–1.7; dòng càng rộng càng cần leading lớn | 1.3 / 1.5–1.7 | `tight-leading`, typeset | cứng |
| 05-noi-dung | Tracking chữ thân >0.05em là lỗi (chỉ nhãn HOA ngắn mới được rộng); display không chặt hơn **-0.04em** | 0.05em / -0.04em | `wide-tracking`, craft-floor, `extreme-negative-tracking` | cứng |
| 05-noi-dung | Display tối đa 6rem; headline cả câu không được phóng cỡ display chiếm hết viewport đầu | 6rem | craft-floor, `oversized-h1` | khuyên |
| 05-noi-dung | Hierarchy phẳng: nếu **mọi** bước giữa heading và body đều <1.25× thì lỗi; Operate dùng tỉ lệ 1.125–1.2 giữa các bước nhưng vẫn cần ít nhất một bước ≥1.25 | 1.25×; 1.125–1.2 | `flat-type-hierarchy`, operate.md | cứng |
| 05-noi-dung | Operate: **một family** thường là đủ; thang rem **cố định**, không clamp/fluid cho heading của product UI | 1 family | operate.md, typeset | khuyên |
| 05-noi-dung | Giới hạn hệ chữ khi rút gọn: 1 family, 3–4 cỡ, 2–3 weight | 3–4 cỡ; 2–3 weight | distill.md | khuyên |
| 05-noi-dung | Không dùng display font cho label, nút, data trong product UI | — | operate.md | cứng (Operate) |
| 05-noi-dung | Chữ sáng trên nền tối: tăng line-height một chút, tăng tracking một chút, tăng weight một bậc nếu face cần | 3 trục | typeset.md | khuyên |
| 05-noi-dung | `text-wrap: balance` cho heading và khối ngắn căn giữa; `text-wrap: pretty` cho body; ngắt tay chỉ giữa các cụm và phải kiểm ở mọi độ rộng | — | typeset (Butterick), `straggler`, `unbalanced-heading` | khuyên |
| 05-noi-dung | Khoảng cách đoạn **hoặc** thụt dòng đầu, không dùng cả hai | — | typeset | khuyên |
| 05-noi-dung | Không viết HOA đoạn văn dài (≥80 ký tự text riêng của phần tử); nút, nav, nhãn HOA thì được | 80 ký tự | `all-caps-body` | cứng |
| 05-noi-dung | Không căn đều (justify) trong cột hẹp nếu không có hyphenation (CJK/Thai/Arabic được miễn) | — | `justified-text` | cứng |
| 05-noi-dung | Số trong bảng dùng tabular numerals (font-feature) | — | craft-floor "browser surfaces", typeset | cứng |
| 05-noi-dung | Lỗi phải trả lời được 3 ý: cái gì hỏng, vì sao (nếu biết và hữu ích), cách khôi phục; mã nội bộ không được là thông điệp chính | 3 ý | clarify.md, Nielsen #9 | cứng |
| 05-noi-dung | Nút xác nhận gọi đúng tên hành động, không "Có/Không/OK/Submit"; hành động phá hủy nêu đối tượng và hậu quả; **ưu tiên Undo hơn hộp xác nhận** khi khôi phục được | — | clarify.md | cứng |
| 05-noi-dung | Label luôn hiển thị; placeholder chỉ là ví dụ; yêu cầu định dạng đặt trước khi submit; bắt buộc/tùy chọn đánh dấu nhất quán | — | clarify.md | cứng |
| 05-noi-dung | Loading nêu đúng thao tác thật ("Đang tải dự án…"); progress xác định khi có; **không bịa progress** | — | clarify, harden, delight | cứng |
| 05-noi-dung | Mỗi ý nói một lần: heading đã nói thì intro phải thêm thông tin hoặc bỏ; cùng một khái niệm dùng cùng động từ và danh từ khắp sản phẩm (có glossary) | — | clarify, distill | cứng |
| 05-noi-dung | Câu thông điệp dịch được trọn vẹn, không nối mảnh chuỗi; biến/số có cấu trúc để đảo thứ tự; số nhiều qua thư viện i18n | — | clarify, harden | cứng |
| 05-noi-dung | Ngày/số/tiền định dạng bằng `Intl.DateTimeFormat`/`Intl.NumberFormat` theo locale (vi-VN: 1.000.000), không tự ghép | — | harden.md | cứng |
| 05-noi-dung | Dự phòng 30–40% chiều dài khi dịch; không đặt độ rộng cố định cho nút/ô chữ (`w-24` sai, `px-4` đúng) | 30–40% | harden.md | cứng |
| 05-noi-dung | Câu chủ động ("Lưu thay đổi"); bỏ thuật ngữ nội bộ; định nghĩa tại chỗ nếu buộc phải dùng | — | distill, critique | khuyên |
| 05-noi-dung | Đùa cợt bị cấm ở lỗi liên quan tiền, quyền riêng tư, xóa, mất truy cập, việc bị chặn | — | clarify, delight | cứng |
| 03-bo-cuc | Nhóm bằng **khoảng gần** trước khi thêm container hay viền; tight trong nhóm, rộng giữa nhóm | — | layout, craft-floor | cứng |
| 03-bo-cuc | Khoảng **trên heading > khoảng dưới heading** | detector `heading-rhythm` | craft-floor, layout | cứng |
| 03-bo-cuc | Thang spacing có tài liệu, **bước 4**; không giá trị lẻ tùy tiện; không lặp một giá trị khắp nơi | base 4 | layout, `monotonous-spacing` | khuyên |
| 03-bo-cuc | Padding trong container có viền/nền màu ≥8px, lý tưởng 12–16px | 8 / 12–16 | `cramped-padding` | cứng |
| 03-bo-cuc | Đoạn thân cách mép viewport ≥16px (≤480px viewport: ≥12px); lý tưởng 24–32px | 16 / 12 / 24–32 | `body-text-viewport-edge` | cứng |
| 03-bo-cuc | Squint test: làm mờ chi tiết vẫn nhận ra phần tử chính, phụ và các nhóm lớn theo thứ tự | — | layout.md | cứng |
| 03-bo-cuc | Dùng `gap` cho nhịp anh em; container query khi cùng component xuất hiện ở nhiều ngữ cảnh; con flex/grid có `min-width: 0` | — | layout, harden | khuyên |
| 03-bo-cuc | Responsive của product UI là **cấu trúc** (thu sidebar, bảng responsive, đổi số cột), không phải chữ fluid | — | operate.md | cứng (Operate) |
| 03-bo-cuc | Mobile-first với `min-width`; breakpoint theo nội dung, thường 3 mốc | 640 / 768 / 1024 | adapt.md | khuyên |
| 03-bo-cuc | Desktop có `max-width`, không kéo giãn tới 4K; viewport đầu phải giữ ở 1280–1600, không chỉ ở một độ rộng | 1280–1600 | adapt, new-work §6 | khuyên |
| 03-bo-cuc | Phát hiện input bằng `@media (pointer)`/`(hover)`, không bằng kích thước màn; **không để chức năng phụ thuộc hover** | — | adapt.md | cứng |
| 03-bo-cuc | Safe area: `env(safe-area-inset-*)` + `viewport-fit=cover`; footer `max(1rem, env(safe-area-inset-bottom))` | — | adapt.md | cứng (mobile web) |
| 03-bo-cuc | Tablet: 2 cột / master-detail, không 1 hay 3 cột | 2 cột | adapt.md | khuyên |
| 03-bo-cuc | Không ẩn chức năng cốt lõi trên mobile; IA giống nhau giữa các ngữ cảnh | — | adapt.md | cứng |
| 03-bo-cuc | Section nhiều cột mở đầu: không để một cột chạy quá fold trong khi cột kia lơ lửng | `first-viewport-column-overflow` | detector | khuyên |
| 03-bo-cuc | Card trong thanh cuộn ngang/tab panel phải có inset đều hai bên, không dính mép | `edge-flush-cards` | detector | cứng |
| 03-bo-cuc | Mật độ được phép ở Operate: bảng nhiều hàng, panel nhiều label; nhất quán quan trọng hơn bất ngờ | — | operate "permissions" | khuyên |
| 03-bo-cuc | In: bỏ nav/footer/control, ngắt trang hợp lý, hiện URL đầy đủ, thêm số trang và ngày in. Email: rộng tối đa 600px, 1 cột, CSS inline, layout bảng, CTA là nút | 600px | adapt.md | khuyên |
| 02-khuon-trang | Operate: khung shell trước (nav, các vùng làm việc, dữ liệu đọc đầu tiên và trạng thái của nó), rồi mới đến signature move | — | mode-operate.md | cứng |
| 02-khuon-trang | Read: khung (masthead, rail, tiêu đề) mang thương hiệu; **cột đọc yên tĩnh**: body ~16px, đo 60–75 ký tự, mono chỉ cho code; có next/prev và mục lục | 60–75ch; 16px | mode-read.md | cứng (Read) |
| 02-khuon-trang | Persuade: viewport đầu phải có **hành động thật ở dạng hoạt động** (ô tìm chuyến bay, slot lịch khám, nút thêm giỏ), không chỉ link trang trí | — | mode-persuade.md | cứng (landing) |
| 02-khuon-trang | Persuade: "hero chia đôi (chữ trái, sản phẩm phải, hàng badge) + hàng card đều" là template, dù khoác màu gì | — | mode-persuade.md | gu |
| 02-khuon-trang | Memory test: người xem rời đi sau 1 viewport, một giờ sau họ mô tả được gì? Nếu chỉ là "mood" thì chưa đạt | — | new-work §6 | khuyên |
| 02-khuon-trang | Dashboard: số tiêu đề biến động theo thời gian thì cho xem lịch sử gần đây và đánh dấu điểm thay đổi; màu state (đỏ critical, hổ phách degraded) chỉ đặt nơi mang nghĩa | — | mode-operate Comps | khuyên |
| 02-khuon-trang | Mock/artifact dùng dữ liệu thật hoặc khả tín (đơn vị, giá trị hợp lý) và ít nhất một trạng thái đáng xem (cảnh báo, empty filter); cấm ô placeholder | ≥1 trạng thái | mode-operate Comps | cứng |
| 02-khuon-trang | Dữ liệu minh họa được tạo ở độ trung thực đầy đủ và ghi rõ là mẫu; **không bịa claim thương mại** (giá, khách hàng, benchmark, tính năng không có) | — | new-work §3 | cứng |
| 02-khuon-trang | Onboarding: tour 3–7 bước, luôn có "Bỏ qua", chạy lại được từ menu trợ giúp, chỉ hiện một lần, không khóa toàn UI | 3–7 bước | onboard.md | khuyên |
| 02-khuon-trang | Welcome: giá trị, thời gian ước tính trung thực, có skip; hỏi thông tin tối thiểu; giới thiệu 1–3 khái niệm; hiện tiến độ ("bước 1/3") | 1–3 khái niệm | onboard.md | khuyên |
| 04-thanh-phan | Mọi control tương tác có đủ: default, hover, focus, active, disabled, loading, error (+success) | 7–8 trạng thái | operate, polish | cứng |
| 04-thanh-phan | Overlay (dropdown/popover/tooltip) phải thoát container: dùng `<dialog>`, popover API, `position: fixed` hoặc portal; không đặt trong cha `overflow: hidden/auto` | `clipped-overflow-container` | operate, detector | cứng |
| 04-thanh-phan | Modal là lựa chọn cuối: chỉ khi cần ngắt hoặc khóa focus; thử inline/progressive trước | — | operate, craft-floor | khuyên |
| 04-thanh-phan | **Không lồng card trong card**; card không phải container mặc định cho layout | `nested-cards` | craft-floor, distill | cứng |
| 04-thanh-phan | Một bộ icon, một nét và một weight, từ thư viện thật hoặc SVG tự vẽ; **cấm emoji/Unicode thay icon** | — | craft-floor | cứng |
| 04-thanh-phan | Nhất quán: cùng hình nút, cùng từ vựng form control, cùng kiểu icon; nút "Lưu" khác nhau ở hai nơi thì một nơi sai | — | operate.md | cứng |
| 04-thanh-phan | Không tái phát minh affordance chuẩn để "có cá tính" (form control lạ, modal phi chuẩn) | — | operate.md | cứng (Operate) |
| 04-thanh-phan | Hành động: 1 primary, 1–2 secondary, phần còn lại vào menu | 1 + ≤2 | critique (cognitive load) | khuyên |
| 04-thanh-phan | Chống submit hai lần: disable nút khi đang gửi; có optimistic update kèm rollback | thử bấm 10 lần liên tiếp | harden.md | cứng |
| 04-thanh-phan | Control kéo (slider, drag, dải cuộn): xử lý `pointercancel`, `lostpointercapture`, nhả ngoài control, `blur`; có `touch-action`; sau gián đoạn lần chạm sau vẫn chạy | — | harden, audit | cứng |
| 04-thanh-phan | Ô chữ có `maxlength`/`pattern`/`required` + `aria-describedby` trỏ đến gợi ý ràng buộc | — | harden.md | khuyên |
| 04-thanh-phan | Tìm kiếm debounce ~300ms; handler cuộn throttle ~100ms | 300 / 100 ms | harden.md | khuyên |
| 04-thanh-phan | Danh sách/bảng lớn: phân trang hoặc virtual scroll, không tải 10.000 dòng một lúc | 1000+ mục phải thử | harden, optimize | cứng |
| 04-thanh-phan | Cùng một chữ lặp ≥3 lần ở các vị trí khác cấu trúc trong một card là thừa | ≥3 | `repeated-container-text` | khuyên |
| 04-thanh-phan | Text không được bị phần tử khác đè; nội dung không tràn container rồi bị cắt hay chạm mép | `text-occlusion`, `text-overflow` | detector | cứng |
| 04-thanh-phan | Mobile: bottom sheet thay dropdown; vùng chạm 44×44 kèm khoảng cách | 44 | adapt.md | khuyên |
| 04-thanh-phan | Bảng trên mobile: chuyển thành card (`display:block` + `data-label`) | — | adapt.md | khuyên (có điều kiện, xem Mâu thuẫn) |
| 08-trang-thai | Loading bằng **skeleton**, không spinner giữa nội dung | — | operate.md | khuyên |
| 08-trang-thai | Phân biệt 5 loại empty: lần đầu / người dùng đã xóa hết / không có kết quả (gợi ý bỏ lọc) / không có quyền (giải thích, cách xin) / lỗi tải (thử lại) | 5 loại | onboard, clarify | cứng |
| 08-trang-thai | Empty lần đầu gồm: cái gì sẽ hiện ở đây, vì sao có giá trị, CTA tạo mục đầu tiên (+ mẫu/template), hình minh họa, link trợ giúp | 5 phần | onboard.md | khuyên |
| 08-trang-thai | Xử lý theo mã API: 400 lỗi validation tại ô; 401 về đăng nhập; 403 báo không đủ quyền; 404 trạng thái không tìm thấy; 429 báo giới hạn tần suất; 500 lỗi chung + liên hệ hỗ trợ | 6 mã | harden.md | cứng |
| 08-trang-thai | Lỗi validation inline cạnh ô, giữ nguyên dữ liệu đã nhập; một component lỗi không được khóa cả màn | — | harden, Nielsen #9 | cứng |
| 08-trang-thai | Lỗi mạng: thông điệp rõ + nút thử lại + xử lý timeout/offline | — | harden.md | cứng |
| 08-trang-thai | Quyền: không xem / không sửa / chỉ đọc, kèm giải thích vì sao | 3 mức | harden.md | cứng |
| 08-trang-thai | Thử dữ liệu cực đoan: tên dài 100+ ký tự, rỗng, 1 ký tự, emoji, RTL, CJK, số tỷ, 1000+ mục, 50+ option | — | harden.md | cứng |
| 08-trang-thai | Trạng thái phải giữ khi refresh hoặc chuyển tab giữa luồng (draft, autosave) | — | persona Riley/Casey, Nielsen #5 | khuyên |
| 08-trang-thai | Success thường ngày thì ngắn gọn; ăn mừng tỉ lệ với tần suất và hậu quả, không ăn mừng một cú click bình thường | — | delight, clarify | khuyên |
| 07-chuyen-dong | Thời lượng theo khoảng cách và hậu quả: feedback 100–150ms; đổi trạng thái 150–300; layout/overlay/view transition 300–500; màn vào được dàn dựng 500–800 | 4 dải | animate.md | khuyên |
| 07-chuyen-dong | Operate: hầu hết transition 150–250ms; **không** dàn dựng page-load; motion chỉ để báo state/feedback/loading/reveal | 150–250 | operate.md | cứng (Operate) |
| 07-chuyen-dong | Ra nhanh hơn vào; ease-out kiểu `cubic-bezier(0.16, 1, 0.3, 1)` (expo/quart); **không bounce/elastic** theo phản xạ | — | animate, quieter, `bounce-easing` | khuyên |
| 07-chuyen-dong | Một khoảnh khắc chuyển động có chủ đích; không rải hiệu ứng, không dùng cùng một kiểu entrance cho mọi section | 1 focal | craft-floor, animate | khuyên |
| 07-chuyen-dong | Nội dung **hiện sẵn mặc định**; JS chỉ làm đẹp lối vào (script lỗi không được giấu trang) | `content-hidden-at-rest` | animate, detector | cứng |
| 07-chuyen-dong | Không animate thuộc tính layout (`width/height/top/left/margin`); dùng transform/FLIP/grid; blur/filter/shadow giới hạn vùng nhỏ | — | animate, optimize | cứng |
| 07-chuyen-dong | `will-change` chỉ bật trong lúc animation đã biết, không để thường trực | — | audit, animate | cứng |
| 07-chuyen-dong | Stagger chỉ khi thứ xuất hiện là một danh sách, có giới hạn tổng delay; không biến mọi section thành stagger | — | animate.md | khuyên |
| 07-chuyen-dong | Loop không thiết yếu dừng khi ra khỏi màn hoặc tab bị ẩn; âm thanh chỉ khi người dùng bật | — | animate, delight, overdrive | cứng |
| 07-chuyen-dong | Cấm marquee tự cuộn; chấm nhấp nháy chỉ cho dữ liệu sống thật; con trỏ gõ giả ở hero là slop | `marquee`, `pulsing-dot`, `blinking-cursor` | detector | cứng / khuyên |
| 07-chuyen-dong | "Quieter": quãng dịch chuyển 10–20px thay vì 40px | 10–20px | quieter.md | gu |
| 07-chuyen-dong | Hiệu ứng mới (View Transitions, scroll-driven, WebGL) luôn có fallback qua `@supports` hoặc feature detection | — | overdrive.md | cứng |
| 10-hieu-nang | CWV: LCP <2.5s, INP <200ms, CLS <0.1 | 2.5s / 200ms / 0.1 | optimize.md | cứng |
| 10-hieu-nang | Đo trước rồi mới tối ưu; sửa nút thắt lớn nhất trước; đo trên Android rẻ, mạng 3G | — | optimize.md | cứng |
| 10-hieu-nang | Ảnh: WebP/AVIF, chất lượng 80–85%, `srcset`/`sizes`, lazy dưới fold, **không lazy trên fold**; đặt kích thước hoặc `aspect-ratio` chống CLS | 80–85% | optimize, adapt | cứng |
| 10-hieu-nang | Font: `font-display: swap/optional`, subset, preload font chính, chỉ tải weight đang dùng, fallback có metric tương thích | — | optimize, typeset | cứng |
| 10-hieu-nang | Animation 60fps (16ms/khung); dưới 50fps thì giản lược; tài nguyên nặng (WebGL/WASM) khởi tạo lười khi gần viewport | 60 / 50 fps | overdrive, optimize | cứng |
| 10-hieu-nang | Danh sách dài: `content-visibility: auto`, virtual scroll (TanStack Virtual); `contain` cho vùng độc lập; gom đọc rồi mới ghi layout | — | optimize.md | khuyên |
| 10-hieu-nang | Code-split theo route, `lazy()` component nặng (chart); bỏ dependency không dùng | — | optimize.md | khuyên |
| 10-hieu-nang | Dọn: event listener, subscription, timer; hủy request khi unmount | — | harden.md | cứng |
| 10-hieu-nang | Không có lỗi script khi tải trang | `script-error` | detector | cứng |
| 11-cham-diem | Nielsen 10 heuristic × 0–4 = /40; heuristic không áp dụng được ghi n/a và chuẩn hóa lại tổng | 36–40 Xuất sắc, 28–35 Tốt, 20–27 Chấp nhận, 12–19 Kém, 0–11 Nguy cấp; theo %: 90/70/50/30 | critique.md | cứng |
| 11-cham-diem | Chấm thật: 4 = xuất sắc thật sự; giao diện thực tế thường đạt 20–32/40 | — | critique.md | khuyên |
| 11-cham-diem | Cognitive load: 8 mục (một trọng tâm, chunk ≤4, nhóm, hierarchy, một việc một lúc, ≤4 lựa chọn, không bắt nhớ từ màn trước, progressive disclosure) | trượt 0–1 tốt, 2–3 vừa, ≥4 nguy cấp | critique.md | cứng |
| 11-cham-diem | Bộ nhớ làm việc ≤4 mục tại một điểm quyết định; 5–7 là sát ngưỡng; ≥8 là quá tải | 4 / 5–7 / 8+ | Cowan 2001 | khuyên |
| 11-cham-diem | Nav cấp 1 ≤5 mục (còn lại nhóm); sidebar tài liệu ≤4 mục ngang cấp mỗi tầng trước khi nhóm | 5 / 4 | critique.md | khuyên (xem Mâu thuẫn) |
| 11-cham-diem | Mức độ: P0 chặn hoàn thành task; P1 khó khăn lớn hoặc vi phạm WCAG AA; P2 phiền nhưng có đường vòng; P3 đánh bóng. Phân vân thì hỏi "người dùng có gọi hỗ trợ không?", có thì ≥P1 | P0–P3 | critique, audit | cứng |
| 11-cham-diem | Audit kỹ thuật 5 chiều × 0–4 = /20: A11y, Performance, Theming, Responsive, Implementation Integrity | 18–20 / 14–17 / 10–13 / 6–9 / 0–5 | audit.md | cứng |
| 11-cham-diem | Báo cáo critique: điểm Nielsen, verdict "độ riêng của thiết kế" (sản phẩm khác dùng nguyên được không?), 2–3 điểm mạnh, 3–5 vấn đề ưu tiên (gắn P, kèm fix cụ thể), red flag persona, câu hỏi gợi mở; chốt bằng 2–4 câu hỏi có lựa chọn cụ thể | 3–5 issue | critique.md | khuyên |
| 11-cham-diem | Persona chọn theo loại màn: Dashboard/admin hoặc data-heavy → Alex (power user) + Sam (a11y); Form/wizard → Jordan + Sam + Casey; Landing → Jordan + Riley + Casey; Checkout → Casey + Riley + Jordan; Onboarding → Jordan + Casey | Alex: task chính <60s; Jordan: hành động đầu rõ trong 5s | critique.md | khuyên |
| 11-cham-diem | Hai đánh giá độc lập: (A) review thiết kế bằng mắt, (B) detector máy; A xong rồi mới cho xem kết quả B (tránh mỏ neo) | — | critique.md | khuyên |
| 11-cham-diem | Reviewer phải có 3 hàng bắt buộc khi so với bản duyệt: TYPE (tính cách chữ), MATERIAL (chất liệu giả bằng CSS: bevel, emboss…), GROUND (nhiệt độ màu nền; hay trôi về kem ấm hoặc slate xanh đen) | 3 hàng | agent finish-reviewer | khuyên |
| 11-cham-diem | Lời "đã sửa" của người build không phải bằng chứng; fix chỉ "resolved" khi thấy được trên ảnh chụp mới | resolved / partial / unresolved | agent finish-reviewer | cứng |
| 14-chong-slop | **Cấm kicker/eyebrow**: nhãn nhỏ viết HOA giãn chữ đứng riêng ngay trên heading, kể cả dạng pill chip ở hero | `kicker-above-heading`, `hero-eyebrow-chip` | craft-floor (lệnh cấm duy nhất không brief nào gỡ được) | gu mạnh (nguồn coi là cứng) |
| 14-chong-slop | Cấm viền màu một bên >1px trên card, list item, callout, alert; đặc biệt viền accent dày trên khối bo góc | `side-tab`, `border-accent-on-rounded` | craft-floor, detector | cứng |
| 14-chong-slop | Cấm chữ gradient; nhấn bằng weight hoặc cỡ | `gradient-text` | craft-floor | cứng |
| 14-chong-slop | Cấm glow màu: halo không offset quanh box/text, shadow màu mờ trên nền tối, radial-gradient halo/spotlight sau hero | `dark-glow`, `radial-halo`, `radial-spotlight-glow` | craft-floor, detector | cứng |
| 14-chong-slop | Shadow phải có offset + blur mềm; shadow cứng `4px 4px 0` chỉ dành cho thế giới neobrutalist thật | `hard-offset-shadow` | craft-floor | khuyên |
| 14-chong-slop | Không để cả hàng card vừa viền hairline vừa shadow rộng; chọn một: viền rõ HOẶC elevation mềm | `gpt-thin-border-wide-shadow` | detector | khuyên |
| 14-chong-slop | Không dùng ô icon bo vuông đặt trên heading làm mẫu feature card; không dùng lưới card bằng nhau (icon + heading + text) làm khung trang | `icon-tile-stack` | craft-floor | gu mạnh |
| 14-chong-slop | Không dùng template hero-metric (số to, nhãn nhỏ, stats phụ, accent); không dùng sparkline/progress ring/khối bo mờ để lấp chỗ thiếu nội dung | — | craft-floor | gu mạnh |
| 14-chong-slop | Không đánh số section 01/02/03 trừ khi thứ tự mang thông tin | `numbered-section-labels` | craft-floor | gu |
| 14-chong-slop | Glass/blur chỉ dùng cho hiệu ứng cụ thể, không trang trí | — | craft-floor | khuyên |
| 14-chong-slop | Palette "AI": gradient tím/violet, cyan trên nền tối, neon trên nền đen; nền kem/be ấm | `ai-color-palette`, `cream-palette` | detector | gu (brief thắng) |
| 14-chong-slop | 4 "look AI" phải tránh khi brief để mở: (1) nền kem + serif tương phản cao + accent đất nung/đỏ; (2) gần đen + 1 neon + viền phát sáng; (3) hairline kiểu báo + serif nghiêng + nhãn mono nhỏ giãn chữ; (4) mực bão hòa phẳng + hộp đen + shadow cứng + display condensed. Tự kiểm: nếu đoán được thẩm mỹ chỉ từ ngành thì làm lại | 4 look | new-work §4 | gu |
| 14-chong-slop | Font "đã dừng tìm" (Persuade/Experience): Fraunces, Playfair Display, Cormorant, Lora, Crimson, Newsreader, Syne, Space Grotesk, Space Mono, IBM Plex, Inter làm display, DM Sans/Serif, Outfit, Plus Jakarta Sans, Instrument Sans. Detector `overused-font`: Inter, Roboto, Fraunces, Geist, Plus Jakarta Sans, Space Grotesk | — | new-work §4, detector | gu (chỉ Persuade) |
| 14-chong-slop | Không dùng display serif nghiêng cỡ lớn làm hero headline (trừ editorial thật) | `italic-serif-display` | detector | gu |
| 14-chong-slop | Không dùng font hệ thống (Impact, Arial Black, sans của nền tảng) làm giọng display của trang có thế giới riêng; self-host face phù hợp | — | craft-floor | khuyên (Persuade) |
| 14-chong-slop | Mono chỉ cho code, data, số đo, không làm "trang phục kỹ thuật" | — | craft-floor | khuyên |
| 14-chong-slop | Không mặc trang phục của công cụ cho màn làm việc: thanh phím chức năng terminal, viền đồng hồ đo, giấy kẻ sổ cái thay bảng | — | mode-operate | cứng (Operate) |
| 14-chong-slop | Không dùng mask hình học (circle/polygon/clip-path nhiều đỉnh) giả đường viền hữu cơ; dùng alpha matte thật | `organic-clip-path` | craft-floor | cứng |
| 14-chong-slop | Ảnh không được bị phủ gần kín (wash ≥0.9 alpha hoặc opacity gần 0); không `<img>` src rỗng/placeholder | `buried-raster`, `broken-image` | detector | cứng |
| 14-chong-slop | Không minh họa SVG lớn ghép từ hình cơ bản (clip-art); không nền kẻ ô/sọc trang trí ngoài canvas/bản đồ thật | `shape-assembled-illustration`, `codex-grid-background`, `repeating-stripes-gradient` | detector | khuyên |
| 14-chong-slop | Copy slop: buzzword (streamline, empower, supercharge, world-class, enterprise-grade, next-generation, cutting-edge); nhịp châm ngôn "X. Không Y." ở ≥3 section; chê thứ gì đó là "theater"; em-dash dày | em-dash ≥8 cái, mật độ ~1/500 ký tự | detector | khuyên |
| 14-chong-slop | Tự kiểm độ riêng: che tên sản phẩm đi, màn còn đọc ra là của ngành này không, có sạch bằng chuẩn ngành không, có riêng hơn không | — | mode-operate, critique | khuyên |
| 15-lop-premium | "Browser surfaces" là dấu hiệu rẻ nhất cho thấy trang được *dựng* chứ không *lắp*: theme `::selection`, `caret-color`, scrollbar (màu), focus ring, `text-underline-offset`, tabular numerals theo palette | 6 bề mặt | craft-floor | khuyên |
| 15-lop-premium | Bolder = đưa section phẳng lên **mức biểu cảm mà các section lân cận đã đạt**, bằng từ vựng của chính hệ; không thêm màu/font/radius mới khi chưa hỏi. Làm một nước đi dứt khoát rồi làm dịu xung quanh | — | bolder.md | khuyên |
| 15-lop-premium | Skeleton test: bỏ hết chữ, khung trần còn nói được section là gì và vì sao quan trọng không | — | bolder.md | khuyên |
| 15-lop-premium | Quieter không phải generic: "chữ xám trên nền trắng, một sans một weight, lưới card y hệt" là quiet hỏng | — | quieter.md | khuyên |
| 15-lop-premium | Delight đặt ở khoảnh khắc đáng (lần đầu, hoàn thành, khôi phục, thành thạo); phải còn dễ chịu ở lần thứ 100; không trì hoãn task chính | — | delight.md | khuyên |
| 15-lop-premium | "Wow" của UI chức năng nằm ở cảm giác: dialog morph từ nút (View Transitions), bảng 100k dòng 60fps, lọc 50k mục không giật, lưu optimistic | — | overdrive.md | khuyên |
| 15-lop-premium | Removal test: bỏ hiệu ứng đi, trải nghiệm có kém đi không? Không ai nhận ra thì bỏ | — | overdrive, animate | khuyên |
| nganh/erp-b2b | Persona Alex: phím tắt cho thao tác chính, bulk select/edit, Esc đóng modal, không bắt xác nhận thừa cho hành động rủi ro thấp, onboarding bỏ qua được | task chính <60s | critique personas | khuyên |
| nganh/landing-marketing | Ảnh thật, đã xác minh: tìm vật thể của chủ đề, không tìm theo ngành; 1 ảnh quyết định hơn 5 ảnh xoàng; kiểm URL stock còn sống | — | new-work §6 | khuyên |
| nganh/landing-marketing | Nhịp cuộn kiểu studio: đổi mật độ/cỡ/ảnh/motion trong cùng một ngữ pháp; đoạn dày đi kèm đoạn yên; kết trang bằng phần đóng thật | — | new-work §6 | gu |
| nganh/khac | i18n Arabic/Persian: giữ ZWNJ (U+200C); coi ی/ي và ک/ك tương đương khi tìm; số Đông Ả Rập qua `Intl`; lịch Hijri/Jalali; dùng CSS logical properties (`margin-inline-start`) cho RTL | — | harden.md | cứng (khi có RTL) |
| nganh/khac | Không dùng biểu tượng gắn với quân phiệt/thượng đẳng/thù hận (cờ Mặt trời mọc, cờ Liên minh miền Nam, phù hiệu Quốc xã) làm họa tiết trang trí | — | SKILL.md | cứng |

## Quy trình / cổng / vòng làm việc đáng giữ

1. **Setup**: đọc PRODUCT.md (sự thật sản phẩm) và DESIGN.md (quyết định thị giác) nếu có, đọc code, token và ảnh thật hiện tại. Không chạy được app thì dùng golden/screenshot đã commit, nhưng phải kiểm còn khớp token/CSS hiện hành.
2. **Craft floor ngay trước mọi lần sửa UI** (kể cả sửa nhỏ): nạp danh sách Verify + Refuse. Không nạp khi chỉ lập kế hoạch. Đây là cổng đáng chép thành mục đầu chương 14.
3. **Định tuyến lệnh** (đổi tên sang tiếng Việt khi chuyển vào uiux-web):
   - Đánh giá: `critique` (UX, Nielsen + persona + cognitive load) · `audit` (kỹ thuật /20, không sửa, chỉ lập báo cáo).
   - Tinh chỉnh: `polish` (pass cuối, theo 5 bậc) · `distill` (rút gọn) · `harden` (edge case, i18n, lỗi) · `onboard` (lần đầu, empty).
   - Tăng cường theo một trục: `layout` · `typeset` · `colorize` · `animate` · `bolder` · `quieter` · `delight` · `overdrive` · `clarify` (copy) · `adapt` (thiết bị) · `optimize` (hiệu năng).
   - Hệ thống: `shape` (brief, không code) · `init` (PRODUCT.md) · `document` (DESIGN.md từ code) · `extract` (gom token/component ≥3 lần dùng).
   - Gọi không có đối số thì đưa menu theo ngữ cảnh: 2–3 lệnh nên chạy nhất kèm lý do lấy từ tín hiệu (chưa có DESIGN.md thì `document`; chưa critique lần nào thì `critique`; điểm thấp hoặc còn P0/P1 thì `polish`; file thay đổi gom vào một màn thì `audit`/`polish` đúng file đó). **Không tự chạy lệnh.**
4. **Vòng của mỗi lệnh tinh chỉnh** (layout/typeset/colorize): (a) đánh giá thiết kế bằng mắt, trả lời từng câu hỏi bằng bằng chứng file/selector/giá trị tính toán; (b) quét máy bằng `detect --scope layout|type`; (c) tổng hợp cả hai TRƯỚC khi sửa; (d) nêu "luận điểm" (vai trò, nhịp, mật độ) trước khi code; (e) Verify: mỗi mục trả lời bằng bằng chứng, không chấp nhận "có" trần; (f) chuyển sang `polish`.
5. **Critique**: chọn đích là đường dẫn file (ổn định hơn URL dev server) → A (review) và B (detector + overlay trình duyệt) chạy ở 2 sub-agent độc lập → tổng hợp (chỗ đồng ý, chỗ máy bắt mà mắt sót, false positive) → **viết báo cáo vào chat trước** rồi mới lưu snapshot → hỏi 2–4 câu có lựa chọn ở CUỐI (bỏ qua chỉ khi <3 issue, phải ghi rõ lý do bỏ). Chạy đơn ngữ cảnh thì dòng đầu phải ghi "⚠️ DEGRADED".
6. **Polish nối critique**: đọc snapshot critique mới nhất; nếu file đã đổi kể từ snapshot thì coi backlog đã cũ. Sửa xong hết P0/P1 thì đóng snapshot.
7. **Harden**: thử dữ liệu cực đoan → kịch bản lỗi (offline, chậm, timeout, 400–500, 429, đồng thời) → i18n (dài +30–40%, RTL, CJK, định dạng số/ngày) → kiểm gesture bị gián đoạn → ghi rõ bằng chứng đến từ đâu (viewport giả lập, touch tổng hợp, engine nào, máy thật) và cái gì CHƯA thử.
8. **Shape (brief không code)**: vòng 1 hỏi mục đích, người dùng, kết quả, điều chỉ sản phẩm này đúng; vòng 2 (khi cần) hỏi nội dung thật và khoảng min/typical/max, trạng thái, độ trung thực, cái không được đụng, ràng buộc. Brief 7 mục: job & audience · outcome & proof · hướng đã chọn · phạm vi & anti-goal · trạng thái & dải dữ liệu · tương tác & layout (ý đồ, không CSS) · ràng buộc & quyết định còn mở. Việc đã rõ thì 3–5 gạch đầu dòng.
9. **Đề xuất nhiều hướng** (rút từ new-work, bỏ phần xúc xắc): liệt kê 5–7 cấu trúc khác hẳn nhau từ nội dung/task; tránh "cái trang ngành nào cũng làm" và "cái đối nghịch dễ đoán"; đưa người dùng 3 thẻ ngang hàng nhau; luôn có một "lối thoát chuẩn ngành" (canon) để người dùng tự chọn, không tự đề xuất nó. Mỗi thẻ có cùng giải phẫu: thesis, palette, chất liệu, viewport đầu, rủi ro thật.
10. **Hook detector sau mỗi lần sửa**: tầng tức thì (ảnh vỡ, tràn, contrast, gradient text, glow, drift so với DESIGN.md) chạy theo từng edit; tầng sâu (copy, gu palette/type, nhịp) chạy một lần lúc dừng. Phân loại finding: **lỗi thật thì sửa**; false positive có bằng chứng thì thêm ignore hẹp nhất (`ignore-value <rule> <value> --reason "<ai quyết: bằng chứng>"`); không chắc thì hỏi một lần. Không tự `ignore-file`/`ignore-rule`.
11. **Rà soát cuối bằng ngữ cảnh mới** (agent finish-reviewer, nên viết lại thành prompt reviewer chung): kiểm theo thứ tự 0 Evidence (đủ và hợp lệ ảnh chụp, thiếu thì `recapture`) → 1 Persistence → 2 Fidelity (ma trận phần tử: match / adaptation có trích dẫn / missing / contradicted / added; bắt buộc TYPE, MATERIAL, GROUND) → 3 Ceiling → 4 Contract → 5 Truth → 6 Floor. Kết luận dẫn xuất máy móc: recapture > rebuild > fix > ship. Vòng verdict chỉ chấm các fix đã nêu, tối đa 3 regression, không đi săn lỗi mới. Mỗi fix một dòng, tối đa 8.
12. **Documenter**: sau review mới ghi DESIGN.md từ code đã ship; mở rộng thông thường thì giữ file cũ và chỉ báo drift, không tự sửa.

## Tài sản mang theo

| Đường dẫn tuyệt đối | Làm gì | Phụ thuộc | Khuyên |
|---|---|---|---|
| `C:\Users\My laptop\.claude\skills\impeccable\scripts\bin\windows-x64\impeccable.exe` (20 MB) | Bộ dò 62 luật: `detect [file/dir/url] --json --scope type,layout --viewport 390x844 --list-rules --no-config --cdp 9222`; exit 0 sạch / 2 có lỗi / 1 không quét được. Đã chạy thử offline trên HTML mẫu: bắt đúng side-tab, gradient-text, overused-font, cream, ai-palette, buzzword | Không cần Node. URL scan cần Chromium (puppeteer). Đọc `.impeccable/config.json` (ignore) và DESIGN.md (luật design-system-*) | **Chép nguyên** (Apache 2.0) vào `uiux-web/tools/`, kèm script bọc `detect.ps1`. Chỉ có bản Windows x64; máy khác phải tải theo checksums |
| `C:\Users\My laptop\.claude\skills\impeccable\scripts\engine-checksums.txt`, `...\scripts\VERSION` | SHA-256 của engine 0.1.18 cho từng OS, xác minh file tải về | — | **Chép nguyên** cùng exe |
| `C:\Users\My laptop\.claude\skills\impeccable\scripts\impeccable`, `impeccable.cmd` | Launcher sh/cmd: tìm exe cạnh nó, cache, hoặc tải về rồi kiểm checksum | Dùng cho đủ bộ verb (context, concept-seed…) | Bỏ. Gọi thẳng exe bằng script bọc mỏng của uiux-web |
| Đầu ra `impeccable.exe detect --list-rules --json` | Danh mục 62 luật kèm mô tả (đã rút thành bảng ở trên) | exe | **Dump một lần** thành `uiux-web/tham-chieu/detector-rules.json` để chương 14 tham chiếu id luật |
| `C:\Users\My laptop\.claude\skills\impeccable\reference\critique.md` (mục "Reference Material", dòng 290–820) | Cognitive load 8 mục, thang Nielsen chi tiết từng điểm 0–4, 5 persona + bảng chọn, P0–P3 | — | **Chép gần nguyên** sang 11-cham-diem (dịch); bỏ phần sub-agent/snapshot/lệnh `/impeccable` |
| `C:\Users\My laptop\.claude\skills\impeccable\reference\craft-floor.md` | Verify (9 mục) + Refuse (danh sách slop) | — | **Chép gần nguyên** làm lõi 14-chong-slop + cổng trước khi sửa UI; bổ sung nhãn mode và ngoại lệ ERP |
| `C:\Users\My laptop\.claude\skills\impeccable\reference\audit.md` | Rubric kỹ thuật 5×0–4, mẫu báo cáo P0–P3 | — | **Viết lại ngắn** vào 11-cham-diem |
| `C:\Users\My laptop\.claude\skills\impeccable\reference\harden.md` | Checklist edge case, i18n, mã API, gesture | — | **Viết lại** thành checklist 08 + 05; bỏ ví dụ thừa |
| `C:\Users\My laptop\.claude\skills\impeccable\reference\document.md` | Spec DESIGN.md (frontmatter Stitch, 8 mục, Named Rules, sidecar, luật dịch component) | — | **Chép gần nguyên** làm mẫu 13-goi-thuong-hieu (bỏ phần live panel/seed-mode gắn concept-seed) |
| `C:\Users\My laptop\.claude\agents\impeccable-finish-reviewer.md` | Prompt reviewer ngữ cảnh mới, có kiểm bằng chứng, ma trận fidelity, 4 kết luận | Bản gốc gắn comp/seed/state.json | **Viết lại** thành agent "reviewer-uiux" chung (giữ check 0, 2, 5, 6 và Verdict Pass; bỏ seed/build-phase) |
| `C:\Users\My laptop\.claude\agents\impeccable-documenter.md` | Ghi DESIGN.md từ code đã ship, không canonize lỗi | document.md | **Viết lại** ngắn, gộp vào quy trình 13 |
| `C:\Users\My laptop\.claude\skills\impeccable\reference\live.md` (Phase A–D, dòng 137–173) | Identity lock + 6 trục biến thể + squint test + bảng biến thể theo từng lệnh | — | **Rút** vào 12-quy-trinh (bước đề xuất artifact) |
| `C:\Users\My laptop\.claude\skills\impeccable\reference\mode-operate.md`, `mode-read.md`, `mode-persuade.md`, `operate.md` | Luật theo mode | — | **Viết lại** gộp vào 02/12 + nganh/ |
| `C:\Users\My laptop\.claude\skills\impeccable\reference\init.md` (mẫu PRODUCT.md) | Khung sự thật sản phẩm: Platform, Stack, Users, Purpose, Positioning, Operating Context, Capabilities, Brand Commitments, Evidence on Hand, Principles, A11y | — | **Khuyên giữ mẫu** (viết lại tiếng Việt) cho cổng đọc hiện trạng ở 12 |
| `C:\Users\My laptop\.claude\skills\impeccable\scripts\data\font-index.json` (1,1 MB) | Vân tay font Google Fonts cho `font-match` (nhận diện font từ ảnh) | binary verb font-match | Bỏ (chỉ phục vụ comp-led) |
| `C:\Users\My laptop\.claude\skills\impeccable\scripts\live-browser*.js`, `modern-screenshot.umd.js` | Overlay live mode, chụp DOM | dev server + HMR + verb live | Bỏ |
| `C:\Users\My laptop\.claude\skills\impeccable\scripts\command-metadata.json` | Mô tả/trigger 25 lệnh | — | Bỏ (chỉ tham khảo câu chữ trigger) |

## Mâu thuẫn & nghi ngờ

1. **`overused-font` phạt Inter/Roboto/Geist**, trong khi chính operate.md cho phép "system fonts and familiar sans defaults" ở product UI. Với web nhiều ngành dùng shadcn (mặc định Inter/Geist), luật này chỉ nên áp cho Persuade/Experience. Ở Operate/Read thì `ignore-value overused-font Inter`. Thêm ràng buộc **vi-VN**: nhiều face "riêng" thiếu glyph tiếng Việt có dấu; độ phủ dấu tiếng Việt là cổng bắt buộc trước khi chọn font, đứng trên mọi danh sách đen.
2. **Cấm kicker/eyebrow tuyệt đối** là gu mạnh, không có chuẩn đứng sau. Cần phân biệt với tiêu đề nhóm (section header) trong form, danh sách nhóm hay bảng cài đặt (vd "THÔNG TIN CHUNG" đầu nhóm trường, chuẩn grouped list iOS): đó là nhãn nhóm nội dung, không phải nhãn trang trí đặt trên heading. Detector có thể bắt nhầm, nên ghi điều kiện áp dụng: "nhãn đứng ngay trên một heading lớn hơn".
3. **≤5 mục nav cấp 1, ≤4 lựa chọn mỗi điểm quyết định** đối lập với ERP/LMS/admin có nhiều module và toolbar dày. Cách dung hòa: áp bằng nhóm (sidebar có nhóm, mỗi nhóm ≤5–7 mục; toolbar 1 primary + ≤2 secondary + menu "Thêm"). operate.md tự cho phép mật độ, nên chỉ coi là luật khuyên, không phải cứng.
4. **Body tối thiểu 16px** khác với bảng dữ liệu dày 13–14px. Chính typeset đã ghi ngoại lệ "dense role"; detector chỉ phạt <12px (thân) và <11px (UI chức năng). Đề xuất: văn xuôi/form 16px; ô bảng, meta 13–14px được; không bao giờ dưới 11px.
5. **Bảng thành card trên mobile** (adapt.md) không hợp với bảng so sánh, sổ quỹ hay bảng kế toán, nơi người dùng cần so cột. Điều kiện: bảng tra cứu theo bản ghi thì chuyển card; bảng so sánh/số liệu thì giữ bảng, cuộn ngang, ghim cột đầu và ẩn cột theo ưu tiên.
6. **Scrollbar**: craft-floor đòi theme scrollbar, operate.md lại liệt kê "custom scrollbars" là tái phát minh affordance. Dung hòa: chỉ đổi màu (`scrollbar-color`), không đổi độ rộng hay hành vi.
7. **Modal "thường là lười"** là gu. Xác nhận phá hủy, form ngắn chặn luồng hay chọn bản ghi vẫn cần dialog. Luật nên là "thử inline/drawer trước, dialog khi cần khóa focus hoặc chặn".
8. **Placeholder ≥4.5:1**: đúng theo WCAG (placeholder là text) nhưng chặt hơn thực tế nhiều design system (xám nhạt). Giữ là cứng, vì giải pháp đúng là label luôn hiển thị.
9. **Vùng chạm 44×44**: đây là HIG/WCAG AAA (2.5.5). AA chỉ đòi 24×24 (2.5.8). Desktop con trỏ chính xác (bảng ERP dày) dùng 24–32px là hợp lệ; 44 áp cho `pointer: coarse`.
10. **flat-type-hierarchy (1.25×)** so với Operate tỉ lệ 1.125–1.2: không mâu thuẫn nếu có ít nhất một bước ≥1.25 (thường là title trang so với body).
11. **Danh sách font "AI"** (IBM Plex, DM Sans, Space Grotesk…) và **4 look AI**, cream, tím: quan sát hợp lý về hội tụ của model nhưng là gu, đổi theo thời gian. Brief/thương hiệu ghim luôn thắng (chính nguồn nói vậy).
12. **"Màn xám + 1 accent là mặc định thiếu chau chuốt"** (mode-operate) mâu thuẫn nhẹ với "Operate mặc định Restrained" (operate.md). Hiểu đúng: Restrained vẫn phải cho màu làm việc (shell, state, series); xám thuần không có vai trò thì mới là lỗi.
13. **"Thường 20–32/40"** và **Cowan ≤4** là hiệu chuẩn kinh nghiệm/dẫn chứng tâm lý học áp dụng khá rộng tay; dùng làm hướng dẫn chấm, không phải ngưỡng đạt/trượt.
14. **Comp-led** (dựng ảnh AI trước rồi build đo pixel ≥72%): nguồn tự nhận là việc cho model frontier, model nhỏ dễ kẹt. Operate/Read nguồn cũng bắt code-led. Với uiux-web (HTML artifact trước) thì artifact HTML đã đóng vai comp. Không cần chuỗi ảnh AI.
15. **em-dash-overuse**: ngưỡng tính trên văn tiếng Anh. Văn tiếng Việt ít dùng em-dash, nên luật gần như không kích hoạt; vô hại.

## Bỏ

- **concept-seed / xúc xắc / re-roll register / standing exit / IMPECCABLE'S PICK / QUALITY BAR card / catalog worlds**: cơ chế phụ thuộc API roll và catalog từ xa (có telemetry), quá nặng. Chỉ giữ ý "nhiều hướng ngang hàng + một lối chuẩn ngành" (bước 9 ở trên).
- **serve-question (trang quyết định), comp-spec, plates, font-match, comp-diff, build-phase state machine, component-review, region-map, visualize.md, asset-producer agent**: chuỗi comp-led cần sinh ảnh và model frontier; uiux-web dùng HTML artifact + duyệt nên không cần.
- **live / generate / live-setup / manual-edit-applier agent / live-browser*.js**: overlay chọn phần tử trong trình duyệt qua dev server + HMR, phụ thuộc harness. Chỉ giữ logic Phase A–D.
- **critique-storage, pin/unpin, doctor, hooks plumbing theo từng harness, telemetry, `impeccable context`**: hạ tầng nội bộ của impeccable.
- **ios.md, android.md, audit.native.md, adapt.native.md**: thuộc uiux-app-mobile (44pt / 48dp + 8dp, Dynamic Type, SF Symbols, Body 17pt, floor 11pt). Không đưa vào uiux-web.
- **degraded/***: bản in-thread của 4 agent, trùng nội dung agent.
- Văn phong "award-winning design director", "out-of-distribution craft", banner OVERDRIVE: phong cách, không kiểm được.
- Ví dụ thư viện cụ thể đã cũ (Tippy, Intro.js, Shepherd, react-window): chỉ giữ tên pattern.
