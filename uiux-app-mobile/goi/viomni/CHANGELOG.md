# Nhật ký thay đổi — gói Viomni (`uiux-app-mobile/goi/viomni`, trước là skill `mobile-designvip`)

Quy ước phiên bản theo `~/.claude/skills/uiux-app-mobile/CHANGELOG.md`. Mốc ngày, số PR, lý do lịch sử ghi ở đây, không ghi trong luật.

## 2.2.6 — 2026-12-16

PATCH. Kit vẽ đúng nút + kính của D15: artifact Bản Chính app ra nút Cobalt xanh cũ vì kit chưa dựng lại từ 14/12 (người dùng bắt lỗi).

- `scripts/sync-kit-tokens.py`: `parse_fab` đọc nút kính; sinh `--fab-bg`, `--fab-edge`, `--fab-ink`, `--a-shadow-fab`. Bỏ `--fab-core`, `--fab-rim*`, `--fab-spec*`.
- `kit/kit.css`: `.p .fab` kính trắng, dấu + xanh; dựng lại ba trang mẫu. `he-thong.md`: D15 ghi đúng số trong code.

## 2.2.5 — 2026-12-14

PATCH. D15 đổi: nút + từ "Cobalt 3D" sang "Kính, dấu + xanh" (người dùng chọn phương án C trên artifact Đàn cơ app; Cobalt nổi quá trên nền đen). Kit `--fab-*` chưa dựng lại.

## 2.2.4 — 2026-12-09

PATCH. `references/he-thong.md`: thêm D20 (bảng Kanban kiểu cũ: ảnh nền, cột lướt ngang, kéo-thả, ⋮ ở dòng dưới header — người dùng sửa: không dồn ⋮ vào header).

## 2.2.3 — 2026-11-29

PATCH, theo lõi 2.4.3.

- `kit/kit.css`: `.p .seg2 span` từ chia đều (`flex: 1 1 0`) sang chia theo chữ (`flex: 1 1 auto; padding: 0 12px`); thêm biến thể `.p .seg2.eq` (chia đều) cho nhãn dài gần bằng nhau. Dựng lại `mau-da-duyet.html`, `mau-premium.html`, `mau-chat.html`.

## 2.2.2 — 2026-11-27

PATCH. Nút + "Cobalt 3D" (D15, app PR #125 — người dùng merge 27/11) thay bóng xám mảnh.

- `scripts/sync-kit-tokens.py`: đọc nút + kiểu mới (`parse_fab`): gradient lõi 3 màu, viền sáng (rim) + độ dày, vệt sáng đỉnh, 2 lớp bóng (bóng xanh + bóng tối, màu Tối riêng). Sinh `--fab-core`, `--fab-rim`, `--fab-rim-w`, `--fab-spec`, `--fab-spec-top/-x/-h`; `--a-shadow-fab` theo code. Đã chạy script, `--check` trả 0.
- `kit/kit.css`: lớp `.p .fab` vẽ Cobalt 3D bằng biến mới (+ `::before` vệt sáng, `prefers-contrast:more` = nền đặc viền màu chính); dựng lại `mau-da-duyet.html`, `mau-premium.html`, `mau-chat.html`.
- `references/he-thong.md`: thêm D15; D6 bỏ "bóng xám" (ghi đã thay bằng D15); bảng thành phần nút + trỏ biến `--fab-*`. `GOI.md`: tóm D15.

## 2.2.1 — 2026-11-27

PATCH, theo lõi 2.4.1.

### Kit
- `scripts/sync-kit-tokens.py`: `--a-day-stamp` = `muted` của gói (Sáng #56637A, 6,07:1 trên trắng) — kit dựng ĐỀ XUẤT theo luật chữ ≥ 4.5:1; thêm `--a-day-stamp-now` = màu code `_DaySeparator` (#8A95A8, 3,02:1) cho cột "đang chạy". Đã chạy script, `--check` trả 0.
- `kit/kit.css`: lớp `.th-day.now`. `kit/mau-chat.src.html`: thêm dòng mốc giờ theo code ở "Số đo từ code"; dựng lại `mau-chat.html`.

### Tài liệu
- `references/dong-nhat.md` § Lệch: C1 (`_DaySeparator` Sáng 3,02:1); `.th-day` ghi màu đề xuất. `references/artifact.md`, `references/he-thong.md`: ghi `.th-day.now` / `--a-day-stamp-now`.
- `GOI.md`: bảng **Đường đọc → file gói** (a…g); theo lõi 2.4.1.
- `references/he-thong.md` § Màu → code: dòng `warning-mark` — Viomni chưa có token riêng, dùng giá trị lõi #c27803 (Sáng) / #f5b544 (Tối). `GOI.md` § Việc cho app: thêm token `warning-mark` thay `OmniColors.warning` #F59E0B (2,15:1). `references/premium.md` "Cảnh báo ngầm" trỏ đúng chỗ đó.
- `references/premium.md`: bỏ câu "mẫu vẽ đầu nhóm chữ thường là sai" (kit `.hdr2` đã HOA).
- `references/ra-soat.md`: lệnh viết cho PowerShell (`$env:DARK=1; $env:CDP_PORT=9351; & "C:/Program Files/nodejs/node.exe" …`), đường dẫn tuyệt đối `d:/_omnicrm/omni-flow-app/…`; thêm lệnh `do-tuong-phan.py` của lõi với đường dẫn đủ.

## 2.2.0 — 2026-11-27

Gói gộp vào skill `uiux-app-mobile` thành `goi/viomni/` (SKILL.md → `GOI.md`, không frontmatter). Kit dựng lại theo code `origin/main`.

### Kit
- `scripts/sync-kit-tokens.py`: sinh khối biến Sáng / Tối trong `kit/kit.css` (giữa `token:start` / `token:end`) từ 12 file Dart; `--check` trả 0 khi khớp code. Không sửa tay khối token.
- Bỏ bảng màu cũ (nền ánh xanh, hex trước 26/11).
- Thanh tab: icon đặc + nhãn mực khi chọn, nét xám khi chưa chọn; icon Phosphor `t-*` (7 nét + 7 đặc) chỉ cho thanh tab; thân giữ Lucide `i-*`. Thêm 21 icon vào `kit/icons.svg`.
- Huy hiệu điều hướng = chấm đỏ `.ndot`; số trong nội dung `.chipn`; bỏ `.cnt`.
- Đầu nhóm CHỮ HOA 13/600 giãn .05em.
- Khối chat `.th-*` + mẫu `kit/mau-chat.src.html`.
- Mỗi mẫu có nguồn `kit/*.src.html` (`mau-chat`, `mau-premium`, `mau-da-duyet`), dựng bằng `kit/build.mjs`.
- Cả hai điện thoại trong template dùng `.p`; `.o` chỉ còn cho mẫu lịch sử.

### Tài liệu
- `references/artifact.md`: bước `--check` trước khi dựng; mẫu chat; nguồn `*.src.html` + lệnh build; bảng class.
- `references/he-thong.md`: giá trị chỉ có trong widget (bong bóng nhận Sáng #EDEFF3, mốc giờ #8A95A8, núm Tối #636366, kính .92 / viền .06–.08, nền ⊕ .12 / .16); lệch đầu nhóm .03em (`OmniGroupHeader`), icon thanh trên hội thoại 18 (`OmniTopBarAction`).
- `references/dong-nhat.md`: khối chat trong kit; sheet nền `card`, nhóm trong sheet nền `fill`; màn Ứng dụng trong kit.
- `GOI.md` § Việc cho app: `_NoComposerBar` mất khối ở Sáng; `MessageFileAttachments` (nền, tên, cỡ tệp, icon); `_ReplyPreview` dùng `chatPrimary`. § Xong việc: thêm `--check`.

## 2.1.0 — 2026-11-27

Theo lõi `uiux-app-mobile` 2.4.0. Gói chuẩn bị chuyển vào `~/.claude/skills/uiux-app-mobile/goi/viomni/` (SKILL.md → `GOI.md`); một skill duy nhất.

### Thêm
- Bảng **Quyết định đã duyệt** D1–D14 (`references/he-thong.md`; tóm trong `GOI.md`) theo lõi #33: quyết định · phạm vi · ngày · ai duyệt · lệch lõi / gói ngành. Thiếu ngày gốc: D2 (bỏ ghi chú nội bộ — chỉ có ngày merge 25/11); D8 "màu đặc" cần xác nhận. Ô tìm "Biến hình" ghi rõ không phải quyết định đã duyệt.
- `references/thanh-phan.md`: ánh xạ 32 thẻ mở rộng → widget (15 có · 4 một phần · 13 chưa có); luật nơi đặt widget (1 module → `lib/modules/<module>`; ≥ 2 module → `lib/design/components`).
- `references/he-thong.md`: mục "Lõi 2.1–2.4: Viomni chọn gì" (tiêu đề lớn ở màn con: không; `screen-title` 28; `chat-out` giữ; MessageCard lệch V11; LimitBar chưa có; Segmented làm phạm vi: dùng; `InboxBulkBar` lệch S16; toast nền đảo khớp; không `fromSeed`); thêm lựa chọn giờ chat, bong bóng nhận, Tối-hc (chưa nối), dynamic color (không).
- Luật chat #36 cho Viomni: `radius-bubble` 19 / đuôi 5 (D13), sàn chữ chat 11.5 (`OmniChatType.meta`; sửa chỗ ghi 12), bong bóng nhận `fill` không bóng.
- Việc cho app: C1–C5, V1 từ `~/.claude/skills/uiux-app-mobile/nghien-cuu/_chay-thu-1-hoi-thoai.md` (C5 "Cần chốt": D1 va D11); `FilledButton` 48 < 50–56 ở khay đáy; cụm / mốc chat chưa theo #36; `_inboundLight` hex trong module; MessageCard (V11); thanh chọn nhiều (S16); vùng chạm nút + 56 giữ hình 52 (D6).

### Sửa
- Mọi tham chiếu code theo symbol (class / hàm + file), bỏ số dòng.
- Mọi lệnh `scripts/…`, `kit/…` ghi đủ `"$HOME/.claude/skills/uiux-app-mobile/goi/viomni/…"`; mọi đường dẫn lõi ghi đủ `~/.claude/skills/uiux-app-mobile/references/…`.
- `references/bo-cuc.md`: code mẫu dùng `OmniSpacing.sm / .md / .lg / .xxl` thay số tay.
- `GOI.md`: bỏ câu "nạp skill lõi trước" kiểu hai skill; bỏ bảng lựa chọn theo gói (đã ở `he-thong.md`) cho gọn.

## 2.0.0 — 2026-11-27

Rút gọn thành gói thương hiệu thuần của lõi `uiux-app-mobile` 2.0.0.
- Bỏ mọi luật / số đo lõi đã có (màu bốn nghĩa, một nút chính, kính, tiền đủ số, ít chữ, khoảng cách, chuyển động, premium, hiệu năng, quy trình artifact, rà soát) → trỏ sang chương lõi.
- Thêm bảng lựa chọn "theo gói" (lõi chương 13) với giá trị lấy từ code `origin/main` (`5b6d14c`).
- Nhận về từ lõi: 25 mục `### Gói Viomni` của `~/.claude/skills/uiux-app-mobile/references/thanh-phan-37.md` → `references/thanh-phan.md` § Theo thẻ lõi; ghi chú "Lệch code" / tên `Omni…` của `~/.claude/skills/uiux-app-mobile/references/token.md` → `references/he-thong.md`; bảng "Gói mẫu: Viomni" + "code đang lệch gói" của chương 13 lõi thay bằng dòng trỏ.
- Thêm mục "Việc cho app (chưa làm)" trong SKILL.md: chỗ code lệch luật lõi bắt buộc, có file:dòng.
- Sửa giá trị cũ theo code: thân dòng 15 / 13 (không 16 / 14), tên màn 28/700 (không 800), khe nút + 20 (không 32), mờ kính 8 / bậc giảm 4 (không 22 / 12), `OutlinedButton` = nút phụ trung tính (không xanh nhạt), thanh tab có nhãn (không chỉ icon), bong bóng gửi `primaryFillOf` (không `#CFE9FF`), có `OmniPeriodPicker`, `OmniField` / `OmniGroupField`.
- Bỏ: đoạn "Trạng thái chuyển tiếp" (sai — `OmniTintedButtons`, `OmniGlassSheet`, `OmniGlassCircle` trên main đã kiểu iOS), cột "Hôm nay / Sau Đợt 1/2", bản màn Ứng dụng 25/11 giống web, đề xuất trái lõi (ô trống nền xanh nhạt, giờ / số chưa đọc màu xanh, chấm thông báo xanh).

## 1.x — lịch sử gom

### 1.4 — 2026-11-26 · Đồng nhất iOS tối (PR #119, #120, main `d0a5398`)
- App mặc định Tối, nền đen chuẩn (`#000` / `#1C1C1E` / `#2C2C2E` / `#38383A`), bỏ nền ánh xanh `#0B1422`, núm `#2E3F5C`.
- Xanh tách chữ `#5E9BFF` / nền nút `#2F6FE0` ở Tối.
- Quy tắc màu bốn nghĩa (sau thành luật lõi); huy hiệu = chấm đỏ, bỏ huy hiệu vàng và số.
- Xanh nhấn `#1D5FD1` thay `#0159DB` (logo giữ dải gốc).
- Thanh tab iOS: icon Phosphor nét → đặc + nhãn mực, không viên nền.
- Menu / popover / khay nền đặc; lớp phủ không nhoè ("vẫn nặng liquid kính mờ quá"); mép cuộn chỉ dải màu.
- Chip / bộ lọc "Viên mực đặc"; ô tìm "Biến hình"; bảng chuông popover; hội thoại A kiểu iMessage.
- Quỹ đạo: khởi động, đăng nhập, đăng ký, quên mật khẩu, màn Ứng dụng gọn (lưới iOS 4 cột ô 58, ô tìm ở đáy).
- Artifact: hội thoại A + bộ lọc https://claude.ai/artifact/R22JAYFmLhRupmddmZDdja · rà soát 18 mục https://claude.ai/artifact/JCfj1bVBoJ5nWkgLY6e6ZC · Quỹ đạo https://claude.ai/artifact/JHePhjjMzHi4Eqw9pdrPes.

### 1.3 — 2026-11-25 · Lớp premium
- Bóng nhóm 3 lớp, "đ" nhỏ, số chính 32/700 (thay 30/800), sheet 40/700, vòng 44 / thanh 8, ô đầu dòng 36, tổng đầu nhóm. Mẫu `~/.claude/skills/uiux-app-mobile/goi/viomni/kit/mau-premium.html`.
- Bảng chuyển động (`OmniDuration`, `OmniRise`, `OmniPressScale`), đề xuất màn từ Appllama.

### 1.2 — 2026-11-25 · Phong cách iOS (Đợt 1–4, PR #93, #94, #96, #97)
- Thay hệ "liquid glass" 08/11 (nút kính trắng mờ, chọn trắng mờ, logo trên mọi màn).
- Nút chính xanh đặc, một nút mỗi màn; kính chỉ lớp điều hướng; tên màn thay logo; nút + 52 ở trên thanh tab, khe 20 (người dùng chọn trên ảnh thật 12 / 20 / 32; 12/11 khe 20 từng bị chê "sát" khi nút còn là kính).
- Màn Ứng dụng bản giống web /apps (lưới 3 cột ô 64 nền nhạt, huy hiệu vàng) — thay ngày 26/11.
- Spec: `omni-flow-app/docs/superpowers/specs/2026-11-25-phong-cach-ios-design.md`.

### 1.1 — 2026-11-12 · Rà soát app mobile
- `OmniFabLayer`, `OmniDockLayer`, `ShellBarInset.coveredBottom`, `ShellTabRoutes`, nhãn tab ngắn.

### 1.0 — 2026-11-08 · Liquid glass + hiệu năng
- Hệ kính "liquid glass" (đã thay). Bậc hiệu năng `OmniPerformance`; rà soát đưa các màn 10–15 → 65–89 khung/s.
