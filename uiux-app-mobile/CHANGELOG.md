# Nhật ký thay đổi — `uiux-app-mobile`

Quy ước phiên bản (semver):
- **MAJOR** — đổi luật cứng, đổi / xoá tên token hay thành phần.
- **MINOR** — thêm thành phần, mẫu, khuôn, gói ngành, token.
- **PATCH** — sửa chữ, số, ví dụ.

Nguồn sự thật: `references/*.md`. Trước khi đảo một quyết định: đọc `nghien-cuu/_quyet-dinh-gop.md`. Thành phần ngưng dùng giữ ít nhất một bản MINOR với ghi "Ngưng — dùng X" rồi mới xoá ở bản MAJOR. Mỗi mục ghi rõ việc cho gói / app khi có.

## 2.12.0 — 2026-12-23

MINOR: khung điện thoại cuộn được, dùng chung với `uiux-web`. Người dùng: "Đưa vào skill", sau khi xem hai màn thử Liquid Glass. Chỉ nhận cách làm; bố cục hai màn thử không thành mẫu.

- **Khung artifact**: `../uiux-web/references/so-do-may.md`, ghép bằng `--may=app`. `templates/mobile-frame.html` **ngưng, dùng `so-do-may.md`**; chỉ còn là dự phòng khi không có `uiux-web` cạnh bên. Đường `b` và `g` nhẹ đi khoảng 6 KB.
- **Số của kính (09 § Liquid Glass)**: nền 60–80%, mờ 20–40 → nền 50–60%, mờ 12–20 cho kính tự vẽ; iOS 26 gốc để hệ điều hành lo. Đo lúc cuộn, không đo một ảnh.
- Gói Viomni: kit giữ nguyên; cần xem thanh kính lúc cuộn thì dùng khung mới.

## 2.11.2 — 2026-12-23

PATCH: mẫu Viomni chỉ để tham khảo. Người dùng 23/12/2026: "kể cả viomni cũng không nhất quyết theo màn có sẵn, theo chuẩn rule là được".

- `goi/viomni/GOI.md`, `goi/viomni/references/artifact.md`: mượn khối từ mẫu, bố cục chọn theo khuôn và việc của màn.
- `references/hoc-chon-loc.md`: bố cục một màn được duyệt chỉ ghi vào gói của dự án đó, dạng tham khảo.

## 2.11.1 — 2026-12-23

PATCH: sửa bộ quét tĩnh báo nhầm emoji. Không đổi luật, token, tên thẻ.

- **`scripts/do-tinh-mobile.mjs`**: tách chú thích, chuỗi, nội suy, RegExp trước khi xét luật. Trước đó mẫu chạy xuyên dòng nên trỏ sai dòng. Đo trên `omni-flow-app/lib` (1.036 file): `emoji-icon` 77 → 13 cảnh báo, cả 13 đúng dòng có emoji (đều là cảm xúc chat, bỏ qua được); 5 luật khác có phát hiện giữ nguyên từng dòng. Ký hiệu chữ (✓ ★ →) không còn tính là emoji. Thêm `soCho`: tổng số chỗ trong file khi quá 3.
- **`scripts/tests/do-tinh-mobile.test.mjs`** (6 ca): mỗi luật trong 21 luật bắt đúng dòng; không báo nhầm chú thích, ký hiệu chữ, biểu thức.

## 2.11.0 — 2026-12-23

MINOR: giảm phần phải nạp trước khi bắt đầu việc. Không đổi luật cứng, token, tên thẻ.

- **`SKILL.md`** 14,9 → 11,5 KB: bảng "Tra cứu" dời sang cuối `references/00-duong-doc.md`; thêm bảng 7 đường `a`–`g`; bỏ link bản trực quan 1.0 (đã lệch).
- **`references/00-duong-doc.md`**: chỉ đọc phần đầu + đúng một mục đường, không đọc cả file. Dòng "Tổng" tính lại theo số cộng thật: 98–117 KB (trước 111–130 KB).
- **`scripts/tests/duong-doc.test.mjs`**: kiểm trần dung lượng, dòng "Tổng", đường dẫn, cổng và luật cứng.
- **`goi/viomni/GOI.md`**, **`kit/kit.css`**: nhận bản 21/12 đang nằm ở `D:\_omnicrm\.agents\skills` (mới hơn bản gốc).

Việc cho gói / app: không có.

## 2.10.0 — 2026-12-17

MINOR: Chắt lọc tinh hoa từ `plugin87/ux-ui-agent-skills` (XIAS v3.1.1) vào bản gốc `~/.claude/skills/uiux-app-mobile` (#41).

### Thêm & Sửa
- **`references/04-thanh-phan.md`**: bổ sung **Đang chạy ≠ khoá** (giữ đậm nút + vòng quay, không mờ kiểu `khoá`) và **Màu theo ý định** (nút phá huỷ dùng `danger`/trung tính, cấm `accent`, đồng nhất tới hộp thoại xác nhận).
- **`references/07-trang-thai.md`**: trạng thái trống thật làm chủ khung nhìn + cấm sót UI debug/test; dòng `Đang gửi` giữ nguyên độ đậm nút.
- **`references/09-hieu-nang.md`**: thêm `## Tiết kiệm màn hình & pin OLED (Screen Economy)` (màn đầu hiện nội dung thật + hành động chính, hạn chế mảng sáng lớn trên Tối OLED).
- **`references/11-cham-diem.md`**: thêm vào `Lỗi chức năng` dòng control bấm không đổi / đổi ARIA mà hình không đổi / nút tải mờ như khoá; bổ sung kỷ luật hết hạn kết quả đo sau sửa file và công cụ exit `2` không tính đạt.
- **`references/14-tham-chieu.md`**: thêm 3 mẫu xấu (nút phá huỷ tô `accent`/lệch hộp thoại xác nhận, nút đang tải mượn độ mờ `disabled`, control trạng thái bấm không đổi).
- **`scripts/do-tinh-mobile.mjs`** (20 → 21 luật kỹ thuật, 0 luật gu): thêm `destructive-primary-intent` (bắt `<Button variant="primary">Xoá…</Button>`).
- **`SKILL.md`**, **`references/00-duong-doc.md`** (giữ đường đọc `a–f ≤ 125 KB` và `g ≤ 130 KB`), **`nghien-cuu/_quyet-dinh-gop.md`** (#41).

### Bỏ (không nhập)
- Cấm native `<select>`, ép display ≥ 2.5× body, thư viện 2.144 design system & luật gu `slop_tells`, và luật chữ tiếng Thái.

Việc cho gói / app: chạy `node scripts/do-tinh-mobile.mjs <thư_mục>` kiểm thêm lỗi `destructive-primary-intent`; soát lại các nút đang gửi/đang tải không mượn độ mờ `disabled`.

## 2.9.0 — 2026-12-16

MINOR: Chắt lọc tinh hoa từ `dickwu/apple-design-skill` vào bản gốc `~/.claude/skills/uiux-app-mobile` (#40), giữ nguyên quyết định bỏ luật gu thẩm mỹ (#39).

### Thêm & Sửa
- **`references/09-hieu-nang.md`**: thêm `### Kỷ luật Liquid Glass (2 lớp & 2 biến thể)` (lớp Nội dung vs Chức năng nổi, `Regular` vs `Clear` + lớp dimming 35%, cấm kính chồng kính, `GlassEffectContainer`, fallback `Reduce Transparency` / `Increase Contrast` / `Reduce Motion` cho Flutter & RN/Android).
- **`references/10-nen-tang.md`**: thêm 2 hàng ánh xạ framework (`Vật liệu kính (Liquid Glass)`, `Nút Apple Pay (bắt buộc)`) và mục `## Kiểm tra code App Store & Sẵn sàng màn gập (iPhone Duo / Foldable)` (App Store Guideline 4.9 cho native + WebView checkout, cấm glyph `` & icon bên thứ 3, cấm `UIScreen.main.bounds` / `Dimensions.get('screen')`, nút toolbar cần cả icon + nhãn `Label`, gỡ cờ `UIDesignRequiresCompatibility` trước SDK 27+).
- **`references/11-cham-diem.md`**: thêm 2 dòng bắt buộc trong báo cáo (`Luận điểm màn hình`, `Điểm tốt cần giữ`), kỷ luật review studio (số đo thay tính từ, hạng nguồn, nêu đánh đổi, không chấm thừa & không làm phẳng cá tính) và mục `## Nguyên lý lọc gốc & 4 phép thử di sản HIG`.
- **`references/05-noi-dung.md`**: thêm nhất quán động từ xuyên luồng, không trộn kiểu viết hoa trong cùng một màn, và thông báo lỗi nói thẳng không xin lỗi sáo.
- **`references/14-tham-chieu.md`**: thêm 3 mẫu xấu (tự vẽ Apple Pay / glyph ``, ẩn/làm xám tab điều hướng, kính chồng kính hoặc `Clear` trên chữ/danh sách).
- **`references/17-he-mau.md` §3**: thêm tách 3 vai accent kiểu iOS (`#007AFF` cho focus/icon, `accent-fill` ≥ 4.5:1, `accent-text` ≥ 4.5:1) và quy tắc trộn alpha từng lớp trước khi tính độ chói WCAG.
- **`references/12-quy-trinh.md` §6**: cập nhật bước Đo phản ánh 20 luật của `do-tinh-mobile.mjs` và nhắc quét WebView checkout/đăng nhập mở từ app.
- **`scripts/do-tinh-mobile.mjs`** (17 → 20 luật kỹ thuật, 0 luật gu): thêm `apple-pay-custom` (Sàn), `liquid-glass-api` (Chuẩn), `fixed-screen-bounds` (Chuẩn).
- **`SKILL.md`**, **`references/00-duong-doc.md`** (đo lại cỡ các đường đọc a–g: a 111 · b 124 · c 115 · d 116 · e 124 · f 119 · g 129.5 KB, giữ a–f ≤ 125 KB và g ≤ 130 KB), **`nghien-cuu/_quyet-dinh-gop.md`** (#40).

### Bỏ (không nhập)
- 123 trang HIG thô, `pt-br-copy.md`, ép Title Case tiếng Anh đè viết hoa đầu câu tiếng Việt, và luật gu "3 look AI" (giữ #39).

Việc cho gói / app: chạy `node scripts/do-tinh-mobile.mjs <thư_mục>` để kiểm tra nút Apple Pay, `UIScreen.main.bounds` / `Dimensions.get('screen')` và Liquid Glass.

## 2.8.1 — 2026-12-10

PATCH: kit Viomni `kit.css` thêm `.scr[hidden]{display:none!important}`. Lý do: `.scr{display:flex}` đè thuộc tính `hidden`, nên mọi màn ẩn vẫn hiện, chồng lên nhau. Lỗi lặp 2 lần trong artifact (Sunrise, KPI/hoa hồng); từ nay artifact không phải tự thêm.

## 2.8.0 — 2026-12-09

MINOR: **Gộp bản Gemini 02/12 + 08/12** vào bản gốc `~/.claude/skills/uiux-app-mobile` (người dùng duyệt gộp 09/12), rồi đồng bộ 4 nơi. Giữ nguyên 2.5.0–2.7.0 (Học có chọn lọc, TabBar một cột, Lọc mục 7–10, D21 "Header sạch"). Hồ sơ: `nghien-cuu/_quyet-dinh-gop.md` #38 (Gemini) + #39 (gộp).

### Lấy từ Gemini 08/12 — `GoogleChrome/modern-web-guidance` (#38), lấy đủ

- **Form, bộ gõ IME & xác thực (`03-bo-cuc.md`, `02-khuon-man.md` §16, `08-tro-nang.md`, `16-mau.md` §5, `co-ban/form-trang-thai.md`)**: đặt gợi ý định dạng **trên ô** tránh bàn phím / thanh tự điền che; xoá lỗi sớm ngay khi sửa đúng; đồng bộ lỗi trình đọc chỉ sau tương tác + phát một tóm tắt duy nhất khi gửi; an toàn bộ gõ IME tiếng Việt Telex/VNI (không gửi / báo lỗi khi vùng ghép dấu đang mở); ô nhiều dòng tự giãn 3 → 5–6 dòng; họ tên 1 ô chấp nhận Unicode tiếng Việt; Passkey / đăng nhập nhanh ngữ cảnh kèm fallback chuẩn (không dùng prompt 1 chạm đơn độc trên màn đăng nhập chính); bổ sung `AutofillGroup`, Compose `ContentType`, Android `SMS User Consent API`, `importantForAutofill`.
- **Cuộn, cử chỉ & chuyển động (`03-bo-cuc.md`, `06-chuyen-dong.md`, `15-lop-premium.md`, `16-mau.md` §3 & §7, `co-ban/du-lieu.md`, `co-ban/dieu-huong.md`, `co-ban/hanh-dong.md`, `co-ban/luong.md`, `mo-rong/media.md`, `mo-rong/dieu-huong.md`)**: khung dính < 12% màn / thông báo pháp lý < 15%; gợi ý còn cuộn tiếp (mờ mép ngang vs bóng dọc chỉ hiện phía còn nội dung); định vị trước khi vẽ (`scroll-target-on-load`); đầu mục dính chuyển phẳng → nền đặc + 1 kẻ; chặn rò cuộn nền dưới sheet + bàn giao kéo đóng ở `scrollOffset == 0`; phân tách rõ **vuốt để lộ** (bắt buộc cho phá huỷ không đảo được) vs **vuốt hết cỡ thực thi** (chỉ việc nhẹ đảo được + tránh đụng mép Back iOS); kéo-để-lộ ô tìm tách ngưỡng kéo-làm-mới; kéo tự do 2D (không khoá trục 1D) + phóng theo tâm chụm ở `MediaGallery` / `MapSheet`; lò xo ngắt được giữ quán tính, mọc từ nút kích, khoanh vùng chuyển tiếp; thông báo vị trí mới + giữ focus khi sắp xếp lại (`MoveToSheet`); không bắn toast phía sau sheet/hộp thoại đang mở; teaser mờ dần bằng gradient (không `BackdropFilter` sống khi cuộn, ẩn chữ khoá khỏi trình đọc); lời mời đánh giá store chỉ sau mốc hoàn thành (`07-trang-thai.md`).
- **Nền tảng, màu cố định tối & căn quang học icon (`10-nen-tang.md`, `17-he-mau.md`, `18-icon.md`, `08-tro-nang.md`)**: bổ sung 5 hàng ánh xạ 4 framework (Passkey, Autofill/OTP, IME, Giảm trong suốt / Khác biệt không màu, Kéo 2D), tư thế màn gập (`FoldingFeature` / `displayFeaturesOf` — Book & Tabletop) và bàn phím ngoài / con trỏ (`Esc`, `Enter`/`Cmd+Enter`, `Tab`, hover); thêm `17-he-mau.md` §8 **Bề mặt cố định tối** (theme Tối khoanh vùng thay hex rời); thêm căn quang học icon theo cap-height dòng đầu và dịch +1–2px cho icon bất đối xứng ở `18-icon.md` §4; hỗ trợ `Differentiate Without Color`, `Reduce Transparency`, thanh cuộn ≥ 3:1 và `@media (forced-colors: active)`.
- `templates/mobile-frame.html`: đồng bộ tên token theo `token.md` và **sửa nền Tối ám xanh** (`#0B1422`/`#132033` → `#000000`/`#1C1C1E`/`#2C2C2E`); thêm công tắc **390 / 360 / 320px** (reflow), **Chữ 1× / 1.3× / 2×**, **Tương phản cao (HC)**, **Nheo mắt 8px / 20px**, **Giảm chuyển động**; sửa số đo nút đáy 52px, bo sheet 32px, tay nắm 36×5; thêm chặn rò cuộn nền khi mở sheet, `role="dialog" aria-modal="true"`, phím `Esc` đóng + trả focus, `:focus-visible` và `@media (forced-colors: active)`.
- `16-mau.md` (§3, §5, §7) và `co-ban/dieu-huong.md` (SearchBar): ghép tay phần Gemini vào bản gốc, giữ mục 7–10 của §6 và luật TabBar một cột.

### Lấy từ Gemini 02/12 (`unslop-anything`) — chỉ phần chức năng / trung thực dữ liệu

- `references/14-tham-chieu.md`: mục **Luật trung thực dữ liệu (Sàn)** — lỗi tải không hiện như màn trống; tổng không tính từ 1 trang phân trang; không bịa số liệu / nhãn "Trực tiếp" cho cache; không báo "Thành công" khi không có request thật.
- `references/11-cham-diem.md`: 2 dòng lỗi chức năng mức Cao (sai sự thật dữ liệu; AI / popup chen ngang tác vụ chính không tắt được); mục **Mục bắt buộc trong báo cáo** — dòng "Hiệu năng cảm nhận" + "Chưa kiểm".
- `references/12-quy-trinh.md`: **Phân mức can thiệp** (Nặng / Nhẹ / Đạt sẵn — màn đã tốt không sửa chỉ để khác đi), **Thang chi phí sửa**, bước Đo của Rà soát nhiều màn chạy `scripts/do-tinh-mobile.mjs`.
- `scripts/do-tinh-mobile.mjs` (mới, Node 0-dependency, Flutter / SwiftUI / Compose / RN): **17 luật kỹ thuật** — `template-theme`, `fitted-number`, `fixed-text-size`, `blocked-paste`, `keyboard-cover`, `glass-on-content`, `drawer-nav`, `unvirtualized-list`, `oops-error`, `vague-button`, `invented-stat`, `emoji-icon`, `raw-hex`, `fromseed-tonalspot`, `deprecated-willpop`, `orientation-lock`, `premature-autovalidate`.
- `SKILL.md`: dòng luật cứng "Trung thực dữ liệu" (gồm mức can thiệp, thang sửa, 2 dòng báo cáo) + dòng tra cứu `scripts/do-tinh-mobile.mjs`.

### Bỏ (không gộp)

- `14` mục **Mẫu mặc định mới (New Default Slop)** (thẻ trắng viền xám 1px, icon ô vuông tint, 3 KPI, tiêu đề chung chung…); `11` **Che logo**, **Kiểm đối thủ**, **Đếm khung & màu**; `12` 5 dòng định hướng của mức Nặng (có "Điểm sáng"); `SKILL.md` vế "Tránh mẫu mặc định mới… Che logo & Kiểm đối thủ".
- `scripts/do-tinh-mobile.mjs`: 4 luật gu `sparkle-icon`, `slop-gradient`, `buzzword-copy`, `welcome-back` (21 → 17 luật).
- Lý do: luật thẩm mỹ ép bớt màu / bớt khung, cùng hướng unslop người dùng đã từ chối 01/12 ("bỏ unslop đi tôi thấy bản cũ đẹp hơn").
- Không lấy phần Gemini thiếu: `nghien-cuu/<ngành>.md` + `hoc-*.md` (15 file) không có ghi chép xoá → giữ; `goi/viomni/*` Gemini là bản cũ hơn (kit.css 30/11, không có D21) → giữ bản gốc.

### Cỡ đường đọc (`00-duong-doc.md`)

Đo lại theo mục: a 109 · b 124 · c 115 · d 116 · e 124 · f 119 · g 130 KB (trần ~125, g ~130). Để giữ trần: e đọc `15-lop-premium.md` chỉ "Đề xuất theo loại màn" (Công thức từng phần +2.7 khi đề xuất premium); g đọc `11-cham-diem.md` trừ "Mười câu hỏi nhanh" + "Mức lỗi khi rà nhiều màn" (rà nhiều màn: +3.1).

Việc cho gói / app: không (gói Viomni không đổi). Quét nhanh app: `node scripts/do-tinh-mobile.mjs <thư mục>`.

## 2.7.0 — 2026-12-09

MINOR (học có chọn lọc, 2 luật): mẫu Lọc (`16-mau.md` §6) thêm mục 10 — tối đa 2 hàng lọc, tầng thêm thành chip "Tên ⌄" hoặc đầu nhóm "Theo … ⌄", thao tác của màn là icon trơn cuối hàng điều khiển (một = icon, từ hai = ⋮). Gói Viomni thêm D21 "Header sạch" (thanh trên chỉ ‹ + tên; thao tác của khối ở đầu khối; Lưu của form ở đáy). Nguồn: artifact "Header sạch" Viomni, người dùng duyệt 09/12/2026 sau khi chê bản lọc nhiều tầng + nút ⋮ trong ô xám.

Việc cho gói / app: Viomni áp ở nhánh `feat/header-sach` (52 chỗ) + bài kiểm kiến trúc chặn nút trên thanh trên.

## 2.6.0 — 2026-12-09

MINOR (học có chọn lọc, 3 luật): mẫu Lọc (`16-mau.md` §6) thêm mục 7–9: một hàng điều khiển dưới ô tìm (mặt lọc phụ vào nút Lọc, kiểu xem là viên "Bảng ⌄"), số không lặp giữa ô số và chip (dải một hàng thay lưới 2 × 2), kỳ ở đầu thẻ tổng thay hàng chip tháng. Nguồn: artifact "Lọc gọn" Viomni, duyệt 09/12/2026.

Việc cho gói / app: Viomni đã áp ở app PR #228 (Đàn cơ, Việc lẻ, Phiếu dịch vụ, Giao hàng, Vật tư xưởng, Nhập kho, Chuyển kho; nút Lọc icon có chấm ở mọi màn Kho).

## 2.5.1 — 2026-12-09

PATCH (luật học đầu tiên theo `hoc-chon-loc.md`): thẻ TabBar › Nên / không nên thêm "menu nhiều mục trên điện thoại: một cột, nhóm thành tiêu đề; không 2 tầng cột nhóm + cột mục". Nguồn: người dùng Viomni chê ngăn 2 cột, chọn ngăn một cột (09/12).

Việc cho gói / app: Viomni đang sửa `AppDrawerPanel` theo artifact ngăn một cột (chờ chốt 3 câu).

## 2.5.0 — 2026-12-09

MINOR: thêm quy trình **Học có chọn lọc** (`references/hoc-chon-loc.md`) và bước 10 trong `SKILL.md`. Sau mỗi lần người dùng duyệt / từ chối / sửa artifact, hoặc khi bắt được lỗi lặp lại, skill tự cập nhật luật nhưng chỉ khi qua được cửa vào (đã duyệt, lặp ≥ 2 lần, có chuẩn / số đo, thay cách làm bị chê) và không dính cửa loại (sở thích một lần, trùng luật cũ, mâu thuẫn luật cứng, dữ liệu dự án, chưa duyệt). Tối đa 3 luật mỗi lượt, ghi đúng tầng, ghi CHANGELOG, đồng bộ bằng `dong-bo-skill-mobile.ps1`, báo người dùng một dòng. Không đổi luật cứng, không đổi tên token.

Việc cho gói / app: không.

## 2.4.3 — 2026-11-29

PATCH: SegmentedControl mặc định chia theo chữ + luật số đếm đồng đều. Không đổi luật cứng, không đổi tên token.

### Sửa
- `references/co-ban/dieu-huong.md` § SegmentedControl › Chia bề rộng ô: chia theo chữ là **mặc định** của thành phần dùng chung, kit, template; chia đều là biến thể (`.eq`) chỉ bật khi nhãn ≤ 1.5×. Thêm luật "Số đếm đồng đều": số `muted` có ở mọi ô cùng loại (trừ "Tất cả", chip cần xử lý). Nguồn: artifact Tân trang đàn điện 29/11/2026 — "Cần làm 23 · Chờ duyệt 4 · Lỗi 2 · Xong" chia đều: núm "Cần làm 23" sát chữ, "Xong" thừa trống, thiếu số (Hoàng yêu cầu bổ sung vào skill). Luật 2.4.2 đã có nhưng kit vẫn `flex: 1 1 0` nên lỗi lặp lại.
- `references/12-quy-trinh.md` § Soát ảnh chụp: thêm dòng kiểm ô thiếu số đếm.
- `SKILL.md` § Số đo nhanh: dòng Segmented ghi mặc định theo chữ + số đếm.

### Việc cho gói / app
- Gói Viomni: kit `.seg2` đổi sang theo chữ (CHANGELOG gói 2.2.3).
- App có thanh chọn dùng `Expanded` đều → đổi thành phần chung theo công thức, chụp lại.

## 2.4.2 — 2026-11-28

PATCH: thêm số đo chia bề rộng ô cho SegmentedControl. Không đổi luật cứng, không đổi tên token.

### Thêm
- `references/co-ban/dieu-huong.md` § SegmentedControl › Chia bề rộng ô: đều nhau khi nhãn dài nhất ≤ 1.5× nhãn ngắn nhất; lệch hơn → ô rộng theo chữ (chữ + 2 × đệm ≥ 12 + phần dư chia đều), đo theo chữ đậm 600; cách làm cho CSS, Flutter, UIKit, SwiftUI; cách kiểm. Nguồn: rà soát app EVN LMS 28/11/2026 — "Khóa học · Thi · Luyện tập · Chứng chỉ" chia đều làm "Thi" thừa trống, núm "Chứng chỉ" sát chữ (Hoàng yêu cầu bổ sung vào skill).
- `references/12-quy-trinh.md` § Soát ảnh chụp: dòng kiểm thanh chọn nhãn lệch dài.
- `SKILL.md` § Số đo nhanh: dòng Segmented thêm luật chia theo chữ.

### Việc cho gói / app
- App có thanh chọn nhãn lệch (EVN LMS: tab Học tập 4 phân đoạn) → đổi thành phần thanh chọn chung theo công thức, chụp lại.

## 2.4.1 — 2026-11-27

PATCH: sửa chữ, số, đường dẫn trước khi chạy thử trên app Viomni. Không đổi luật cứng, không đổi tên token.

### Sửa
- `references/15-lop-premium.md` § Đề xuất theo loại màn: "Hộp thư — khung chat" theo luật chat #36 (mốc khi đổi ngày / cách > 60 phút; giờ từng tin ở tin cuối cụm hoặc chạm để hiện — gói chọn), bỏ "giờ trong góc bong bóng". "Hộp thư — danh sách" theo ConversationRow: giờ `muted`, CRM xem trước 1 dòng (bỏ "giờ đậm", "xem trước 2 dòng").
- `references/00-duong-doc.md`: thêm đường **g. Làm lại / redesign màn đang có** (≈ 126 KB); mỗi đường thêm dòng "Gói thương hiệu: đọc `goi/<tên>/GOI.md` + file gói mà GOI.md chỉ cho đường này"; tổng KB tính lại (file dài thêm ~3 KB), trần ≤ ~125 KB (g ≤ ~130 KB). SKILL.md: "7 đường", bước 1 trỏ bảng đường đọc của gói.
- `references/12-quy-trinh.md` §5: golden không phải màn thật (khớp §1).
- Ô tìm cao 38–48 ở `01-dieu-huong.md` (khớp SKILL.md, SearchBar).
- Bong bóng "rộng tối đa 75–80%" ở `02-khuon-man.md` §9, ChatBubble (`co-ban/du-lieu.md`), `nganh/xa-hoi-chat.md`.
- Ngày khác năm theo chương 05 (`16/09/2025`, cùng năm `16/09`) ở ConversationRow (`mo-rong/giao-tiep.md`) và `nganh/xa-hoi-chat.md` (bỏ "16/09/26").
- `scripts/ds-nguon/gen_tokens.py`: `warning-mark` Sáng `#e9a23b` → `#c27803` (khớp `token.md`).

### Việc cho gói
- Gói Viomni 2.2.1: kit mốc giờ theo luật (C1), bảng đường đọc → file gói, `warning-mark` dùng giá trị lõi.

## 2.4.0 — 2026-11-27

MINOR: thêm bậc "quyết định đã duyệt", đường đọc theo việc, chế độ chấm `code-read`, luật chat, tách thẻ cơ bản; thêm hai chương (hệ màu, icon) và token; gộp gói Viomni vào skill. Không đổi luật cứng, không đổi tên token. **#33 thêm một bậc vào thứ tự áp dụng, không đảo luật cũ**: các bậc cũ giữ nguyên thứ tự. Nguồn quyết định: `nghien-cuu/_quyet-dinh-gop.md` #33–#37 (từ `nghien-cuu/_chay-thu-1-hoi-thoai.md`). Nguồn hệ màu / icon: `uiux-web/nghien-cuu/tl-he-mau-icon.md` (M3 `ContrastCurve`, HIG Color / SF Symbols, Material Symbols, Lucide 1.82, DTCG 2025.10; số đo tương phản bằng script).

### Thêm
- `references/17-he-mau.md`: vai token ↔ iOS (màu hệ thống, dynamic system colors) / M3 / Flutter `ColorScheme`; **chọn bậc theo số đo**, không theo chỉ số; `ColorScheme.fromSeed` phải dùng `DynamicSchemeVariant.fidelity` khi giữ màu thương hiệu (TonalSpot làm nhạt `#2563EB` → `#4B5C92`); ngưỡng theo vai (`ink` 7, `muted` 4.5, `on-accent` khuyên 7, `field-edge` 3; cột hc); 4 giá trị mỗi màu + nối Tăng tương phản iOS / Contrast Android 14 / `highContrastTheme` Flutter; dynamic color Android 12+ là quyết định gói; mù màu (lục ↔ đỏ, lam ↔ tím đo được); màu theo ngành trỏ `uiux-web` 13.
- `references/18-icon.md`: chọn bộ theo nền tảng (SF Symbols chỉ Apple, cấm icon app / logo; Material Symbols; Phosphor / Lucide cho Flutter / RN), SF Symbols (weight, scale, 4 rendering mode, biến thể), Material Symbols (FILL / wght / GRAD / opsz), cỡ 20 / 22–24 / 24–28 + vùng chạm ≥ 44 / 48, tab outline / filled, trợ năng; bảng icon nghiệp vụ trỏ `uiux-web/references/icon-nghiep-vu.md` + cột SF Symbols cho nhóm Chung / Giao tiếp († = có trong bảng Standard icons của HIG).
- Token *(thêm)*: `inverse-surface`, `inverse-ink`, `inverse-accent` (toast / snackbar / tooltip nền đảo); § **Tối tăng tương phản** (giá trị thứ tư mỗi màu, đã đo).

### Thêm (chạy thử 1 → #33–#37)
- **#33 Thứ tự áp dụng:** WCAG + luật store > **quyết định đã duyệt** > gói ngành > lõi > gói thương hiệu. Chương 13 thêm § Bảng quyết định đã duyệt (quyết định · phạm vi · ngày · ai duyệt · lệch luật nào; thiếu ngày / người duyệt → không hợp lệ; không đảo WCAG / store). Sửa SKILL.md, `nganh/README.md`, `_quyet-dinh-gop.md`.
- **Đường đọc:** `references/00-duong-doc.md` — 6 đường (rà soát màn, màn mới, form / sheet, chat / hộp thư, danh sách / chi tiết nghiệp vụ, tiền / thanh toán), mỗi đường ≤ ~120KB, có "không cần đọc". SKILL.md bước 1 trỏ tới; bảng Tra cứu thêm dòng; dòng Gói ngành kể đủ 10 gói.
- **#34 `code-read`:** chương 11 (chấm được 1, 3–8; 2, 9, 10 ghi "tạm"; nhãn "code-read — tạm", không nghiệm thu; trỏ symbol, không số dòng) + chương 12 § Nghiệm thu (khi không chụp được) + bảng lệch cột "file · symbol".
- **#35 Lỗi chức năng** (chương 11): mất dữ liệu đang nhập, thiếu lối thoát, việc chỉ bằng cử chỉ đường đi (Cao); việc chính > 3 chạm, việc chỉ qua nhấn giữ (Vừa).
- **#36 Luật chat:** cụm ≤ 5 phút, mốc giờ khi đổi ngày / cách > 60 phút, nút gửi 🎤 / khoá theo kênh, bong bóng nhận `fill` không bóng, sàn chữ 11. Ở 02 §9, ChatBubble, Composer, `nganh/xa-hoi-chat.md`. Token *(thêm)* `radius-bubble` 18 (gói 18–20, đuôi 4–6). Token *(đổi giá trị)* `chat-in` `{card}` → `{fill}`.
- **#37 Thử → Ổn định:** ≥ 2 màn đạt ≥ 80 trên ảnh thật ở ≥ 1 app + Giải phẫu không còn "(chưa kiểm)" (`04-thanh-phan.md`, mục lục mo-rong). Template gói ngành ≤ ~20KB.

### Bảo trì
- `thanh-phan-37.md` thành mục lục (giữ đường dẫn; bảng thẻ · dùng khi · file). 37 thẻ chuyển nguyên văn sang `references/co-ban/`: `dieu-huong.md` (8), `du-lieu.md` (11), `hanh-dong.md` (8), `form-trang-thai.md` (7), `luong.md` (3). Script so khớp: đủ 37, không trùng / mất.
- Gói thương hiệu là thư mục `goi/<tên>/` trong skill (`GOI.md` + `references/` + tuỳ chọn `kit/`, `scripts/`). Gói Viomni (trước là skill `mobile-designvip`) → `goi/viomni/`. Mọi chỗ trỏ gói đổi sang `goi/viomni/...`; description nhận từ khoá Viomni.
- SKILL.md: dòng tra ký hiệu qđ n / #n / S# / V#.

### Sửa lệch
- Timeline: chấm mốc hiện tại `ink`, mốc khác `muted` (bỏ chấm `accent`). ConversationRow chưa đọc: chấm + chữ đậm, giờ `muted` (bỏ giờ `accent`).
- `token.md` `accent-ink`: bỏ "chip đang chọn" (khớp qđ 1 — đang chọn mặc định `ink` đặc).
- `04-thanh-phan.md` § Đặt tên: bảng ánh xạ widget nằm trong gói (`goi/<tên>/references/thanh-phan.md`).
- SKILL.md luật "Số đủ": ngoại lệ ô đang nhập AmountEntry giảm theo bậc (#28).
- `nganh/xa-hoi-chat.md`: toast "Đã đóng · Hoàn tác" hiện ở màn danh sách, ở lại tới khi rời màn; ghi chú nội bộ nhánh C "tuỳ sản phẩm, không mặc định".
- `nganh/erp-b2b.md` §7: ảnh 48–72 cho dòng hàng nhận diện bằng hình (kho, catalog), còn lại ô 36; sheet chọn mặt hàng: Stepper ở văn phòng, màn kho dùng ô gõ số ≥ 56.
- Chương 13: gói được đặt mặc định Sáng / Tối khác hệ thống (#22), luôn còn "Theo hệ thống".

### Việc cho gói / app
- Gói thương hiệu thêm bảng "Quyết định đã duyệt" vào `GOI.md`. Gói Viomni: ghi quyết định bỏ ghi chú nội bộ trong Hộp thư (ngày + người duyệt).
- Gói / app: bong bóng nhận đang `card` + bóng → về `fill` không bóng, hoặc ghi lựa chọn gói. Nút gửi chat ẩn khi trống → 🎤 / khoá theo kênh.
- `scripts/ds-nguon/` chưa theo bản này (`chat-in`, tách `co-ban/`) — không chạy `build_refs.py`.
- App Flutter đang `ColorScheme.fromSeed` mặc định → đổi sang Fidelity hoặc khai token tay (chương 17 §2).
- Gói tự chọn thêm cột Tối-hc nếu app nối Tăng tương phản; toast / snackbar chuyển sang `inverse-*`.
- `scripts/do-tuong-phan.py` chưa đọc cột Tối-hc — cập nhật khi cần đo tự động.

## 2.3.1 — 2026-11-27

PATCH: sửa 12 chỗ hai file nói ngược nhau; không đổi luật cứng. Riêng V5, V8, V10 là **nới luật có điều kiện** (ghi rõ dưới). Câu lõi là gốc; gói ngành / thẻ trỏ về.

### Sửa mâu thuẫn
- **V1** ScrollTabs "Khi dùng" thêm: 2–4 tab nội dung KHÁC nhau dưới đầu trang / video ("Bài học · Bản chữ · Tài liệu"). Gói LMS dùng ScrollTabs, cao theo thẻ 44–48 (bỏ "cao 54"). SegmentedControl giữ cho cùng dữ liệu.
- **V2** Chi tiết khoá có giá: BottomDock "Mua · <giá>" (giá trong nhãn); bỏ "chi tiết khoá có giá" khỏi Khi dùng của SummaryDock; sửa LMS.
- **V3** Giỏ: "Tạm tính" khi phí giao chưa tính (mặc định ở VN vì phí theo địa chỉ); "Tổng" chỉ ở Thanh toán. Sửa ecom + SummaryDock.
- **V4** Chương 01: ví dụ luồng nhiều bước đổi thành "đăng ký / onboarding nhiều bước"; thanh toán theo gói ngành (ecom mặc định một trang).
- **V6** Ngày trong form (hạn, ngày chứng từ): dòng 52 "Ngày · 27/11 ›" mở sheet có chip Hôm nay · Hôm qua (· Ngày mai khi là hạn) + lịch. DateTimePicker và `16-mau.md` §9 cùng câu; giao đồ / đặt chỗ trỏ theo.
- **V7** ERP LineItemRow: chỉ "›" mở màn dòng; không Stepper trong dòng hàng chứng từ (qđ 18).
- **V9** Khay duyệt tối đa 2 tầng: một dòng hệ quả ("Cấp cuối · chi 12.500.000đ từ Quỹ tiền mặt") + ApprovalBar. LimitBar dạng khối nằm trong thân màn (dưới DocHeader). Sửa erp §5 §9, thẻ LimitBar, `16-mau.md` §1.
- **V11** MessageCard: thẻ luôn nền `card` đặc, không lấy màu bong bóng; tin đi có thẻ thì thẻ nằm ngay dưới bong bóng (hoặc thay bong bóng); nút chữ `accent` trên nền `card`.
- **V12** ERP "Áp cho app đa ứng dụng" → hộp thư đa kênh trỏ `xa-hoi-chat.md` nhánh C, dùng đúng mức bằng chứng ở đó (nhãn kênh 1/1, gán người 2/3; bố cục Thử).

### Nới luật có điều kiện
- **V5** Hộp thoại dùng cho hai việc: xác nhận hệ quả vừa / cao, **hoặc nhập MỘT trường ngắn** (mã, tên, số) — một ô + Huỷ / Xong; ≥ 2 trường → sheet. Sửa chương 01 (bảng chọn bề mặt), `16-mau.md` §3, ConfirmDialog. ScanView giữ "Nhập mã" → hộp thoại.
- **V8** SegmentedControl được chia **phạm vi loại trừ nhau** của cùng danh sách (≤ 4: "Chờ tôi · Đã duyệt · Tất cả", "Của tôi · Chưa gán · Tất cả"); lọc nhiều chiều → chip / FilterSheet. Sửa `16-mau.md` §6 + thẻ SegmentedControl.
- **V10** Luật màu bốn nghĩa có **ngoại lệ có tên duy nhất** cho nền không bấm được: bong bóng tin của mình (`chat-out` = `accent`) — quy ước nhận diện chủ thể toàn ngành. Ghi ở chương 04 luật 4, SKILL (luật cứng), ChatBubble, `token.md`, câu soát chương 11.

### Việc cho gói / app
- Gói thương hiệu giữ `chat-out` = `accent` không cần đổi. App có thẻ trong tin đi đang lấy màu bong bóng → đổi thẻ về nền `card`.
- App có khay duyệt 3 tầng (LimitBar trên ApprovalBar) → dời LimitBar vào thân màn.
- `scripts/ds-nguon/` (dựng artifact trực quan) chưa cập nhật theo bản này — sửa md trước, script theo sau.

## 2.3.0 — 2026-11-27

MINOR: thêm thành phần lõi mở rộng, ba gói ngành, tách file; không đổi luật cứng.

### Thêm
- 7 thẻ lõi mở rộng (Thử): Composer (4 biến thể: chat, prompt AI, bình luận, tạo nhanh), ConversationRow, MessageCard (gộp sản phẩm AI), AssigneePicker, MoveToSheet (lối một chạm bắt buộc cho mọi kéo thả, #20), MiniPlayer, MediaShelf. Tổng 32 thẻ.
- Gói ngành `nganh/nang-suat.md` (khuôn mới Trình soạn; ngoại lệ chi tiết việc cá nhân mở sheet lớn), `nganh/noi-dung.md` (khuôn mới Đang phát, Trình đọc, Trình dựng), `nganh/tro-ly-ai.md` (khuôn mới Phiên giọng nói; không thanh tab khi app một việc chính; mức duyệt công cụ của tác tử theo #4). Tổng 10 gói ngành; README không còn gói thiếu.

### Bảo trì
- `thanh-phan-mo-rong.md` thành mục lục (giữ đường dẫn); thẻ nằm ở `references/mo-rong/` 6 file nhóm, mỗi file ≤ 30KB.
- Gói xã hội / chat chỉ trỏ tên 4 thẻ giao tiếp đã lên lõi.

### Ứng viên cho bản sau
- AssistantDrawer (ngăn kéo điều hướng: trợ lý AI 6/6, năng suất 1/12) — chờ ngành thứ hai.
- Gộp WeekStrip (năng suất) vào biến thể dải tuần của DateTimePicker / StreakCalendar.
- PropertyList (chi tiết việc; chi tiết khách / đơn CRM-ERP), WatchProgress + ChapterList (nội dung + LMS khoá dài), ProcessDisclosure (AI; tiến trình đồng bộ ERP — chưa có bằng chứng).
- VideoPlayer: gộp phần bổ sung trong `nganh/noi-dung.md` (⌄ thu, viên tên chương, sheet ⚙ một tầng) vào thẻ lõi.

## 2.2.0 — 2026-11-27

MINOR: thêm thành phần lõi mở rộng và hai gói ngành; không đổi luật cứng.

### Thêm
- `thanh-phan-mo-rong.md` lên 25 thẻ: StreakCalendar (từ gói LMS, dùng ở LMS + sức khoẻ) và 7 thẻ dùng ≥ 2 ngành — OptionCard, SummaryDock (biến thể BottomDock: tổng + ⌃ + nút), ScrollTabs, SetupChecklist, ReasonSheet, LimitBar, ThresholdProgress. Tất cả ở trạng thái Thử; ThresholdProgress bằng chứng mỏng nhất.
- Gói ngành `nganh/suc-khoe.md` (khuôn mới "Phiên đang chạy" 3 biến thể; ngoại lệ vùng chạm ≥ 60 khi đang vận động) và `nganh/xa-hoi-chat.md` (3 nhánh: nhắn tin, bảng tin, hộp thư hỗ trợ đa kênh — nhánh này Thử; khuôn mới Cuộc gọi, Bảng tin, Hộp thư đa kênh).
- README gói ngành: hai dòng chọn gói mới; quan hệ nền (sức khoẻ dùng khuôn Kết quả của LMS; hộp thư CRM dùng nhánh C của xã hội / chat).

### Đổi tên / chuyển tầng
- AmountDueBar (erp) → SummaryDock (lõi), giữ nhãn riêng ngành "Phải thu / Phải trả / Tổng tiền hàng". BudgetLine (fintech) → LimitBar (lõi). StreakCalendar (lms) → lõi. Gói ngành chỉ trỏ tên.

### Ứng viên lõi cho bản sau
- MessageComposer, ConversationRow, MessageCard (chat + trợ lý AI + hộp thư CRM), AssigneePicker (CRM + năng suất + ERP). Chờ ghi chép Đợt 4 (năng suất, trợ lý AI) xác nhận.

### Bảo trì
- `thanh-phan-mo-rong.md` đã 108KB → bản 2.3.0 tách theo nhóm (media, nhập liệu, tiền / thanh toán, điều hướng, tiến độ), giữ mục lục ở file cũ.

## 2.1.0 — 2026-11-27

MINOR: thêm luật có điều kiện, sửa 27 chỗ hai file nói ngược (đo lại sau gói ngành). Không đổi luật cứng. Phán quyết: `nghien-cuu/_sua-2-1.md` (S#).

### Thêm luật có điều kiện
- **Tên ở đầu màn chi tiết ≤ 3 dòng** (khuôn 3, PDP, chi tiết khoá); thân, thẻ trong lưới, dòng vẫn 2 (S1).
- **Một thứ lớn nhất**: có số chính → tên tối đa 20–22 (trần), số lớn hơn tên ≥ 4px; không có → tên 22–24 (S2).
- **Thanh tab ở màn con**: có khay đáy việc chính (mua, ghi danh, thanh toán, lưu chứng từ, duyệt) → ẩn; màn con khác → giữ (S8, chương 01).
- **Tiêu đề lớn ở màn con** khi gói cho phép: `screen-title`, thu về 17 khi cuộn (S9).
- **Cặp nút ngang hàng**: nút đi tiếp luồng chính đặc bên phải, nút kia viền / xám bên trái; "Mua ngay" đi thẳng Thanh toán một món (S25, 02 §3).
- **Thanh toán một trang là bước Xem lại** khi hiện đủ món, địa chỉ, phương thức, tổng trước nút (S12, 16-mau §1).
- **Duyệt**: cấp trung gian → làm ngay + toast Hoàn tác; cấp cuối / sinh bút toán / chi tiền → Xem lại, đảo bằng "Huỷ duyệt" có lý do; khay ghi "Cấp cuối · sẽ chi tiền" (S14). Duyệt hàng loạt: hộp thoại một lần + toast Hoàn tác cho cấp trung gian (S15).
- **StepTracker**: ngang khi ≤ 5 mốc chỉ có tên; dọc khi > 5 mốc hoặc mốc có người / giờ / ý kiến (S20).
- **"Tiếp tục"** chỉ ở onboarding nhiều bước giống nhau, màn mồi xin quyền và màn chen giữa chỉ có một lối đi tiếp; còn lại nói việc cụ thể (S7, chương 05).

### Sửa mâu thuẫn
- Mô tả dài: 4 dòng + "Xem thêm" tại chỗ hoặc màn đẩy, không sheet — lms, cả ecom (S3).
- Cỡ tiêu đề lớn: mọi chương và gói ngành gọi `screen-title`, không số; gói chọn 28–34 (S21).
- Khoảng "6–8" (không có trong thang) → 8: chương 03, QuickActions (S22).
- Nút chính khi bàn phím mở: luôn theo mép trên bàn phím, cả form dài (S18, chương 03).
- Form chứng từ dài: Lưu dính đáy, thanh trên chỉ ✕ (S17). Ghi sổ → màn Xem lại (S19).
- Thanh trên khi chọn nhiều: "Huỷ" trái · "Đã chọn 3" giữa · "Chọn tất cả" phải — BulkActionBar, 16-mau §7 (S16).
- MediaGallery tối đa 4 nút nổi, ♡ cạnh tên khi đủ (S10). Chip cỡ: hình 52×36, vùng chạm 44 (S11).

### Gói ngành
- **lms**: video 390×219, ▶ 52, FeedbackSheet bo 28–32 (S4); trống theo chương 07 (S5); bỏ HOA ở "Câu 3/10", "Chương 1 · Bài 1", "Đang học" (S6); "Câu tiếp" / "Học bài tiếp" / "Xem kết quả" thay "Tiếp tục" (S7); nhánh khoá dài: bài tập luyện tập / kiểm tra, lớp phủ "Làm bài tập · n câu" khi hết video, Kết quả gọn, "Chờ chấm", tab "Bài học · Bản chữ · Tài liệu" (S27).
- **ecom**: "Giỏ (2)" theo luật tiêu đề (S9); thêm giỏ trống, bỏ "(xem mục 9)" gãy (S13); mục **Thị trường Việt Nam** — địa giới 2 cấp từ 07/2025, COD / QR / ví nội địa / thẻ, SĐT + OTP, ba dòng giảm giá (S26).
- **erp**: bỏ "Giữ" trong ApprovalBar; Từ chối / Yêu cầu sửa bắt buộc lý do (S23); AmountDueBar (nay là SummaryDock) nhãn theo loại chứng từ (S24); nhãn trạng thái chữ thường, SKU 11 (S6); tiêu đề `screen-title`, tên mặt hàng 22–24.
- **fintech, giao-do-dat-cho**: tiêu đề lớn gọi `screen-title` (S21).

### Lượt dọn cuối
- **token**: `screen-title` ghi "gói chọn 28–34 (iOS Large Title 34; gói tham chiếu 28)", dùng cả ở màn con khi gói cho phép; ánh xạ Dynamic Type thêm "gói chọn 34 → Large Title 34/41" (S9, S21).
- **13-goi-thuong-hieu**: bảng lựa chọn "theo gói" thêm cỡ `screen-title` (28–34) và tiêu đề lớn ở màn con (thu về 17 khi cuộn) (S9, S21).
- **thanh-phan-37**: TopBar gọi `screen-title`, màn con theo gói (S9, S21); TabBar + BottomDock: khay việc chính → ẩn thanh tab (S8); cặp ngang hàng: nút đi tiếp luồng chính đặc bên phải, nút kia viền / xám bên trái (S25).
- **"Tiếp tục"** (chương 05): thêm ngoại lệ màn chen giữa chỉ có một lối đi tiếp (ăn mừng, chúc mừng mốc); dời đoạn luật ra sau bảng Nút. AmountEntry chỉ "Xem lại"; StreakCalendar giữ "Tiếp tục" (thuộc ngoại lệ); fintech sheet người nhận lạ "Quay lại · Vẫn gửi" (cả bảng ngoại lệ); giao-do-dat-cho màn và luồng Hẹn giờ → "Xác nhận <giờ>" (vd. "Xác nhận 18:30").
- **Chữ HOA** (chương 05): đầu cột của bảng số = đầu nhóm (được HOA; erp giữ đầu cột HOA 12). giao-do-dat-cho "Đề xuất", "Phổ biến" thành StatusLabel chữ thường; ecom vạch chia "hoặc" chữ thường.
- **MediaGallery**: ▶ 52 giữa ảnh, khớp VideoPlayer (thay 44).
- **Chương 02 §3**: cỡ tên khi có số chính là TRẦN — tên tối đa 20–22, nhỏ hơn số chính ≥ 4px; tên 15–16 như PDP hợp lệ (S2).
- Giữ: "duyệt" trong danh sách khay đáy ẩn thanh tab (chương 01); hai bộ tab của lms (Chi tiết khoá vs Trình phát) là hai màn khác nhau, không sửa.

### Việc cho gói / app
- Gói thương hiệu: ghi rõ có cho tiêu đề lớn ở màn con không; ghi cỡ `screen-title` trong khoảng 28–34.
- App đang dùng FeedbackSheet "Tiếp tục", thanh chọn nhiều "Chọn tất cả" bên trái, hoặc hiện thanh tab dưới khay PDP / ghi danh: sửa theo bản này.

## 2.0.0 — 2026-11-27

Gộp 5 nghiên cứu ngành (Appllama) + 5 nghiên cứu tài liệu (HIG, Material 3 / Android, WCAG 2.2, NN/g + HCI, design system) vào lõi. Số quyết định (#) theo `_quyet-dinh-gop.md`.

### Đổi luật
- **Một nút chính** thay "Một nút đặc": tối đa 2 nút nổi bật khi hai lựa chọn ngang hàng, cùng cỡ khác kiểu; nút phá huỷ không là nút chính, trừ màn huỷ đơn / chuyến đang chạy (#2).
- **Đang chọn khác hành động**: mặc định `ink`, gói được chọn `accent` (#1).
- **Huy hiệu**: mặc định chấm; ngoại lệ số cho giỏ hàng, đồng hồ đang chạy; gói được chọn oval số (#3).
- **Xác nhận theo mức hệ quả** thay "Hoàn tác thay hỏi": thấp / vừa / cao; tiền đã đi, chứng từ đã ghi sổ → màn Xem lại + nút "<Việc> · <số tiền>", không thêm hộp thoại (#4).
- **Toast**: không nút 4–7 s (nhân theo trợ năng); có nút ở lại đến khi bấm / đóng / rời màn; lỗi và trình đọc màn hình bật → không tự ẩn (#5). Bỏ "4–5 s" và "Hoàn tác 5 giây".
- **Đóng khi có thay đổi**: tự lưu nháp; không được thì action sheet Xoá nháp · Lưu nháp · Tiếp tục sửa; Android chỉ chặn Back khi có thay đổi (#6). Bỏ hộp thoại "Bỏ thay đổi?".
- **Màn mồi xin quyền**: một nút, không "Để sau", không ✕ trước hộp thoại hệ thống; ATT cấm ưu đãi / hình giả (#7). Lõi cũ ghi sai, trái HIG.
- **Sheet**: một sheet mỗi lúc; iOS Huỷ / ✕ trái, Xong phải; luôn có ✕ / Huỷ; nấc ~50% / lớn; Android mở ≤ 50% (#8).
- **Alert**: ≤ 3 nút; Huỷ không bao giờ là mặc định; việc phá huỷ không có nút mặc định (#9). Bỏ "focus mặc định vào Huỷ".
- **Chữ**: `body-long` 17 cho đoạn đọc dài; ≤ 2 phần tử ≥ 28 mỗi màn; bậc kề chênh ≥ 2px hoặc khác đậm / màu / HOA; HOA giãn 0.05em; `tab-label` 11/14; kiểm 200% (#10).
- **Vùng chạm**: thêm bậc 56 / khe 12 cho nút chính, nút +, app di chuyển / đeo găng (#11).
- **Màn lớn**: lề 24 từ 600; hai khung từ 840 (không còn từ 600); không khoá xoay khi ≥ 600 (#12).
- **Tab đang chọn**: iOS không ô nền; Android chỉ báo viên 56 × 32; thanh tab không chứa hành động — bỏ kiểu "2 tab + nút giữa" (#15).
- **Thanh trên khi cuộn**: iOS 26+ hiệu ứng mép cuộn; nền đặc + kẻ là phương án cũ / theo gói (#16).
- **Khoá nút**: không quyền → ẩn; chưa đủ điều kiện → hiện, đổi nhãn hoặc chỉ chỗ thiếu; chỉ form ≤ 5 trường được khoá (#17).
- **Số lượng**: số lớn / thập phân / có đơn vị → ô gõ số + đơn vị; giỏ hàng luôn Stepper (#18).
- **Sáng / Tối**: mặc định theo hệ thống; cài đặt riêng là lựa chọn gói (#22).
- **Màu tăng / giảm**: xanh lá thêm nghĩa tăng / tiền vào; sổ giao dịch tiền ra màu chữ thường (#23).

### Thêm
- `references/16-mau.md`: 10 mẫu cấp trên thành phần (#26).
- `CHANGELOG.md`, dòng phiên bản trong SKILL.md, vòng đời thành phần Nháp → Thử → Ổn định → Ngưng dùng (#27).
- SKILL.md: tầng gói ngành, mục "Thứ tự áp dụng", bước đọc gói ngành, đường thay khi không có Appllama, 3 dòng tra cứu (16-mau, thanh-phan-mo-rong, nganh).
- Chương 03: edge-to-edge Android, số vùng an toàn để vẽ artifact, kiểm 320 + màn ngang + 200%, WCAG 2.4.11 / 2.5.8.
- Chương 01 + 10: predictive back, Up ≠ Back; bảng **Số đo Android (M3)** (thanh điều hướng, rail, thanh trên, FAB, sheet, hộp thoại, snackbar, ô nhập, dòng, công tắc, chip); mốc cửa sổ M3.
- Chương 07: mốc phản hồi 0.1 / 1 / 10 s; 3 mức hệ quả; danh sách có mục tiêu hiện tổng; việc dở dang "Tiếp tục…"; hết phiên.
- Chương 08: luật WCAG 2.2 mobile (1.4.10, 1.4.11, 2.4.11, 2.5.1–2.5.8, 3.2.6, 3.3.4, 3.3.7, 3.3.8, 2.2.1), lối thay cho cử chỉ (#20), cỡ chữ trợ năng / Dynamic Type, nhãn và thông báo, dấu không chữ ≥ 3:1 (#19).
- Chương 04: giới hạn lựa chọn (mặc định, không phải luật cứng).
- Chương 05: sao đánh giá (#24), giá giảm (#25), thứ bậc chữ đo được, số tabular có phạm vi.
- Chương 11: duyệt heuristic 2 lượt, bảng kiểm 10 mục, thang mức lỗi 0–4 đổi ra điểm, kiểm nheo mắt (#21).
- Chương 12: kiểm nheo mắt + chữ 200% trong soát ảnh chụp; đường thay Appllama.
- Chương 13: bảng lựa chọn "theo gói".
- Chương 14: mẫu lừa (dark pattern), màn mồi có "Để sau".
- token.md: `body-long`, `size-touch-primary`, `space-page-wide`; ánh xạ Dynamic Type / thang M3.
- `scripts/do-tuong-phan.py`: đọc thẳng `token.md`; nhóm cặp **dấu không chữ** (3:1).
- Thẻ thành phần: ActionMenu kiểu action sheet + giới hạn mục; số đo Android trong TabBar, Fab, ConfirmDialog; FormField (không placeholder làm nhãn, nhập không bắt nhớ / gõ lại, chỉ đọc ≠ khoá); Chip (luật bộ chip); Progress, StatusLabel (trợ năng).

### Sửa mâu thuẫn
- ‹ trơn (01 ghi ô tròn, TopBar ghi trơn) → ‹ trơn, ô tròn chỉ trên ảnh / bản đồ / video (#14). Sửa cả bảng "phổ biến" ở chương 14.
- Ô nền tab đang chọn (01 ghi có, TabBar ghi không) → không ô nền ở iOS (#15).
- Lồng sheet (01 cho một tầng, 02 cấm) → một sheet mỗi lúc (#8).
- Màu công tắc (#13): chương 10, token, SettingsRow đã thống nhất `switch-on` xanh lá; `switch-on` Sáng chỉ 2.2:1 → công tắc gốc hệ điều hành được miễn (ngoại lệ WCAG 1.4.11), công tắc tự vẽ phải ≥ 3:1 hoặc có dấu I / O trong rãnh.
- `warning-mark` Sáng #e9a23b (2.17:1) → #c27803 (3.5:1 trên card, 3.3:1 trên canvas) (#19).
- FilterSheet "kéo xuống = huỷ thay đổi" ngược luật chạm ngoài không xoá dữ liệu → đóng không áp nhưng giữ lựa chọn dở.
- Chương 10 "Alert, nút huỷ đậm" ngược HIG → Huỷ không mặc định.
- Chương 10 "khoá dọc" ngược Android 16 → chỉ khoá được khi cửa sổ < 600.

### Việc cho gói / app
- Gói thương hiệu: điền bảng lựa chọn "theo gói" (chương 13). Gói Viomni (`mobile-designvip`) ghi lựa chọn của mình.
- Đổi `warning-mark` Sáng trong code (#c27803) và chạy lại `scripts/do-tuong-phan.py`.
- Rà màn mồi xin quyền (bỏ "Để sau"), toast có "Hoàn tác" (bỏ hẹn giờ), ConfirmDialog (bỏ focus Huỷ), sheet (✕ sang trái trên iOS).

## 1.0.0 — 2026-11-25

Bản đầu: lõi 15 chương, 37 thẻ thành phần, token 3 giao diện (gói tham chiếu Viomni), quy trình artifact → duyệt → code → nghiệm thu, chấm điểm 100, script đo tương phản. Rút từ ~300 màn app doanh thu cao (Appllama) + HIG + Material 3 + WCAG 2.2.
