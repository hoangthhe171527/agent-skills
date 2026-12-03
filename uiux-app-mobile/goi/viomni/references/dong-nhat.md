# Màn đặc thù Viomni + bẫy code

Khuôn chung (khuôn màn, xác thực, onboarding, chat, thông báo): `~/.claude/skills/uiux-app-mobile/references/02-khuon-man.md`, `~/.claude/skills/uiux-app-mobile/references/16-mau.md`; chat: gói ngành `~/.claude/skills/uiux-app-mobile/references/nganh/xa-hoi-chat.md`. Quyết định đã duyệt (D1–D14): `he-thong.md`. Dưới đây chỉ phần riêng Viomni. Spec gốc: `omni-flow-app/docs/superpowers/specs/2026-11-25-phong-cach-ios-design.md` (+ `phong-cach-ios/`).

## Quỹ đạo — khởi động, xác thực

`lib/design/components/omni_orbit.dart`: `OmniOrbit` (chữ V giữa 3 vòng elip nghiêng −16°, sao chổi chạy vòng ngoài, "hành tinh" = kênh Zalo / Facebook / TikTok / Web / điện thoại), `OmniOrbitPainter`, `OmniOrbitColors`, `OmniOrbitType`. Giảm chuyển động: vẽ tĩnh khung cuối. Logo (`OmniOrbit`, `OmniBrandMark`) chỉ ở đây.
- Khởi động ~2,7 s: vòng vẽ vào → logo → chữ → bay vào màn đăng nhập (`flyStartMs` 2100).
- Đăng nhập: quỹ đạo trên, "Chào mừng trở lại" lớn trái, một nhóm ô (`AuthFieldGroup` / `AuthGroupField`, kẻ thụt giữa Email / Mật khẩu), "Quên mật khẩu?" chữ xanh, nút chính, "hoặc", Google viên xám.
- Đăng ký: nhóm có nhãn HOA (BẠN · CÔNG TY · BẢO MẬT), thanh độ mạnh 4 vạch.
- Quên mật khẩu: ô phong thư trong vòng quỹ đạo, căn giữa, một ô + một nút.
- Hành tinh Zalo dùng màu Zalo → ngoại lệ có tên trong `chat_palette_boundary_test`.

## Màn Ứng dụng (bệ phóng)

`lib/app/apps/apps_page.dart`. Gọn trong 390 × 844, không cuộn. Kit: `kit/mau-da-duyet.src.html` (class `.atop`, `.today`, `.apgrid`, `.ap`).
- Đầu: tên công ty (chạm đổi công ty); lời chào trái + ngày; quỹ đạo mờ góc phải trên.
- Thẻ "Hôm nay" chia cột (số đỏ khi > 0).
- Lưới iOS **4 cột, ô 58** bo 16 màu đặc icon trắng, chỉ tên (≤ 2 dòng), chấm đỏ góc; hiện lần lượt khi mở.
- Ô tìm ghim **đáy**.
- Mở một ứng dụng: `_appLaunchPage` (router).
- Web /apps (`omni-flow/src/components/app/AppsPage.tsx`) khác bố cục; icon + tông phải khớp web.

## Đầu màn gốc tab + chuông

- Tên màn trái + chuông icon trơn phải (`OmniTopBar`). Màn con: ‹ xanh trơn + tiêu đề.
- Chuông chạm = popover (`showGeneralDialog`) có mũi tên chỉ chuông, bo lớn: "Thông báo" 20/700 + thanh chọn Tất cả / Chưa đọc + nhóm theo thời gian + "Xem tất cả ›" viên xám. Dòng: ô icon tông + tiêu đề + `OmniType.rowBody`. Chuông lắc nhẹ khi có mới.

## Ô tìm "Biến hình"

`OmniSearchField(hints: [...])` chạy gợi ý. Focus → `OmniSearchFrame` (viền sáng + quầng), tên màn ẩn, thanh tab trượt xuống, nội dung lùi `OmniSearchRecede` (bọc sẵn trong `OmniTopBarOverlap.wrap` → mọi màn có ô tìm đều lùi); gõ chữ thì nội dung trở lại.

## Hội thoại kiểu iMessage (Hộp thư)

- Đầu trang: avatar nhỏ + tên giữa + kênh xám; ‹ và ⓘ xanh.
- Thẻ giới thiệu khách giữa màn.
- Bong bóng gửi xanh đặc, nhận xám; avatar chỉ ở tin cuối cụm (`showAvatar`).
- Ô soạn (`MessageComposer`): ⊕ (menu đính kèm) · ô "Nhắn tin" có emoji bên trong · ô trống = mic khi kênh gửi được tiếng · có chữ = nút ↑ tròn xanh. Kênh không gửi được: `_ChannelCannotSendBar` thay ô soạn.
- Chữ: `OmniChatType` (tin 15.5, meta 11.5 — sàn chat). Bo bong bóng 19 / đuôi 5 (D13).
- Không ghi chú nội bộ (D2). Gán người, đóng hội thoại: hiện chỉ trong ⓘ (`ThreadInfoPage`) — C5 "Cần chốt" (`GOI.md`).
- Luật chat lõi #36 (cụm ≤ 5 phút, mốc khi > 60 phút): code chưa theo — `GOI.md` § Việc cho app.

### Khối chat trong kit (`kit/mau-chat.src.html`, class `.th-*`)

Vẽ theo luật; chỗ code chưa theo ghi ở "Lệch" bên dưới.
- `.th-head`: ‹ · avatar 32 + tên 14/600 + kênh · ⓘ; icon 22.
- `.th-day`: mốc giữa màn 12/500 chữ thường, cách cụm trước 24; màu `--a-day-stamp` = `muted` (#56637A, 6,07:1 trên trắng). Cột "đang chạy": `.th-day.now` (`--a-day-stamp-now` = màu code).
- `.th-b`: bo 19, đuôi 5 (cuối cụm) / 6 (giữa cụm), rộng tối đa 76%, không bóng. Gửi `chat-out` đặc chữ trắng; nhận xám.
- `.th-q`: trích trong bong bóng, vạch trái 3 theo màu chữ bong bóng (không xanh), bo 10.
- `.th-file`: thẻ tệp nền `card` đặc, ô icon 40 nền `accent-tint`, tên ≤ 2 dòng, dòng phụ "PDF · 290 KB".
- `.th-comp` + `.th-reply`: ô soạn nền đặc, kẻ 0.5 trên; trả lời đang soạn có vạch trái `accent`.
- `.th-nosend`: thay ô soạn khi kênh không gửi được — khối bo 32, icon 16 + chữ 13 xám. Khối phải khác nền hội thoại (Sáng nền trắng → không dùng `card`).

Lệch code ↔ luật (sửa code; mục cũng ở `GOI.md` § Việc cho app):
- C1 `_DaySeparator` (`thread_page.dart`): mốc giờ Sáng `OmniLabelColors.fallback` #8A95A8 trên nền trắng = 3,02:1 (< 4.5:1). Kit đề xuất `muted`; `sync-kit-tokens.py` sinh `--a-day-stamp` (đề xuất) + `--a-day-stamp-now` (code). Tối #98989F / đen 7,33:1 — đạt.
- `_NoComposerBar` (`thread_page.dart`): nền `scheme.surface` (= `card`) trên nền hội thoại trắng ở Sáng → khối mất viền, không thấy.
- `MessageFileAttachments` (`message_attachments.dart`): trong tin gửi nền trắng 16% (không `card`), tên 1 dòng, không cỡ tệp, icon `chatPrimary`.
- `_ReplyPreview` (`message_composer_parts.dart`): vạch trích + tên dùng `chatPrimary` #0068FF (không `accent`).

## Sheet

Nền `card` đặc (`showOmniSheet`); nhóm / ô trong sheet nền `fill`, không bóng (kit `.p .sheet .grp`).

## Nút "Chấm vào" (Nhân sự)

`FilledButton` chính — một nút chính trên màn.

## Bẫy code

- `LayoutBuilder` trong chỗ đo intrinsic (`SliverFillRemaining(hasScrollBody: false)`, `IntrinsicHeight`) → lỗi; bọc `SizedBox(height:)` cố định.
- Cỡ chữ mới → thêm vào `OmniType` (test chặn `fontSize:` ngoài `lib/design`).
- Đổi màu mặc định (chip, huy hiệu, nền) làm đỏ hàng chục test ghim màu cũ: grep `primary.withValues`, `OmniCountBadge`, `ThemeMode.system` trong `test/` trước khi sửa, sửa test cùng lượt.
- Test widget: `MaterialApp` đổi theme có hiệu ứng (pump 1 s rồi mới đọc màu); con trỏ nhấp nháy của ô focus là ticker (bỏ focus trước `hasRunningAnimations`); hoạt ảnh vô hạn làm `pumpAndSettle` treo — dùng `pump(Duration)`.
- Popup (menu neo, bảng chuông) nằm trên navigator gốc: đổi route bằng hash KHÔNG đóng nó → khi chụp kịch bản, đóng popup trước khi sang màn khác.
- `showOmniSheet` mở ở navigator gốc (để thanh tab không đè); chỉ truyền `useRootNavigator: false` khi sheet phải nằm dưới thanh tab.
- `SnackBar` có nút: Flutter 3.47 tự giữ (`persist`) — `duration` không còn tác dụng.
- Nhiều agent cùng làm: chia theo nhóm file, không chạy test song song.
