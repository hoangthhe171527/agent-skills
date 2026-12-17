# Hệ thống Viomni — quyết định đã duyệt, giá trị gói, tên trong code

Tên token, nghĩa, luật dùng: `~/.claude/skills/uiux-app-mobile/references/token.md`. File này ghi **quyết định đã duyệt**, **giá trị Viomni** và **tên trong code** (theo symbol, không số dòng). Nguồn giá trị: `omni-flow-app` nhánh `origin/main`, `lib/design/tokens/`. Code đổi → sửa file này.

Không hex trong module: dùng `colorScheme`, `OmniColors.*Of(context)`, `OmniType`, `OmniSpacing`, `OmniRadius`.

## Quyết định đã duyệt

Bậc thứ hai trong thứ tự áp dụng (`~/.claude/skills/uiux-app-mobile/nghien-cuu/_quyet-dinh-gop.md` #33): WCAG + luật store > **bảng này** > gói ngành > lõi > 9 quyết định. Chỉ dòng có ngày + người duyệt mới tính. Không đảo được WCAG / store. Chỉ thêm dòng khi người dùng duyệt (ghi ngày, phạm vi).

| # | Quyết định | Phạm vi | Ngày | Ai duyệt | Lệch lõi / gói ngành |
|---|---|---|---|---|---|
| D1 | Hội thoại kiểu iMessage: đầu ‹ · avatar + tên giữa · ⓘ; gửi xanh, nhận xám; giờ gom vào mốc; ô soạn ⊕ · emoji trong ô · mic / ↑ | Hộp thư → Hội thoại | 26/11/2026 (code PR #119, 27/11) | Người dùng | Gói ngành `~/.claude/skills/uiux-app-mobile/references/nganh/xa-hoi-chat.md` nhánh C (gán / đóng ở đầu khung); va D11 → C5 "Cần chốt" |
| D2 | Bỏ ghi chú nội bộ trong hội thoại | Hộp thư (web, app, API) | merge 25/11/2026 (web #137, API #129); người dùng xác nhận 27/11/2026 | Người dùng | Nhánh C coi ghi chú là thường có → Viomni: không |
| D3 | Mặc định Tối, nền đen trung tính `#000` / thẻ `#1C1C1E` / nổi `#2C2C2E` / kẻ `#38383A`; có "Theo hệ thống" | Toàn app (web giữ màu cũ, 27/11) | 26/11/2026 | Người dùng | Lõi #22 (mặc định theo hệ thống) — gói được chọn |
| D4 | Huy hiệu điều hướng = chấm đỏ, không số; số chỉ trong màn | Thanh tab, ô Ứng dụng, chuông | 26/11/2026 | Người dùng | Không (mặc định lõi #3) |
| D5 | Thanh tab iOS: chưa chọn icon nét xám; chọn icon đặc + nhãn mực navy; không viên nền | Thanh tab, cả Android | 26/11/2026 (PR #118) | Người dùng | Lõi #15 phần Android (viên chỉ báo M3) |
| D6 | Nút + tròn 52, ở **trên** thanh tab, khe 20 (kiểu vẽ: D15) | Màn tab có tạo mới | Trên thanh tab: 25/11; khe 20: 25/11 (chọn trên ảnh thật 12 / 20 / 32); 52: 26/11 (bóng xám 26/11 đã thay bằng D15) | Người dùng | Lõi #11 (≥ 56): hình 52 giữ, vùng chạm vẫn phải 56 → Việc cho app |
| D7 | Bộ icon thứ hai: Phosphor (Regular / Fill) chỉ ở thanh tab; còn lại Lucide | Thanh tab | 26/11/2026 (PR #115, rồi #118) | Người dùng | Lõi `~/.claude/skills/uiux-app-mobile/references/18-icon.md` "một bộ cho cả app" |
| ~~D8~~ | Ô Ứng dụng màu đặc theo tông, lưới iOS 4 cột ô 58 bo 16, icon trắng | Màn Ứng dụng | 26/11/2026 (duyệt Quỹ đạo, PR #118); "màu đặc" không ghi riêng trong biên bản — cần người dùng xác nhận | Người dùng | Một màu nhấn (ngoại lệ có tên); AppTile lõi 64 / 20; thay bản "giống web" duyệt 25/11 — **CHƯA DUYỆT** (27/11 người dùng không xác nhận): chỉ là lựa chọn gói hiện có trong code, không phải quyết định đã duyệt; gói ngành / lõi thắng nếu ngược. |
| D9 | Logo chỉ ở đăng nhập / khởi động, logo trần; màn gốc tab = tên màn | Toàn app | 25/11/2026 (logo trần: 26/11) | Người dùng | Không |
| D10 | Menu / popover / khay đáy nền đặc; lớp phủ không nhoè; kính chỉ thanh tab, thanh trên khi cuộn, thanh chọn nhiều | Toàn app | 26/11/2026 (PR #113, #114) | Người dùng | Không |
| D11 | App theo web về **nội dung** màn chung (icon Lucide, tông, tên, mô tả); bố cục theo quyết định từng màn; màu web giữ cũ | Màn có cả web và app | 25/11/2026 (web giữ màu: 27/11) | Người dùng | Không; va D1 ở gán / đóng → C5 |
| D12 | Màu theo nghĩa: mực = đang chọn, xanh = hành động, xám = phụ; chip lọc "viên mực đặc" | Toàn app | 26/11/2026 | Người dùng | Không (mặc định lõi #1) |
| D13 | Bong bóng bo 19, đuôi 5 (cuối cụm) / 6 (giữa cụm) | Hội thoại | 26/11/2026 (chú thích trong `MessageBubble`) | Người dùng | Không (trong `radius-bubble` 18–20 / đuôi 4–6, #36) |
| D14 | Tiền đủ số `12.500.000`; không lặp tên màn; gợi ý ngầm | Màn tài chính / số liệu | 02/11/2026 | Người dùng | Không |
| D15 | Nút + "Kính": nền trắng 72% + nhoè 8 (Sáng và Tối cùng một mặt, theo code), viền sáng mảnh trong, bóng xám mềm; dấu + màu hành động (xanh). Thay "Cobalt 3D" (27/11) — gradient + quầng xanh nổi quá trên nền đen | Nút + (`OmniLiquidFab`) | 14/12/2026 (chọn C trên artifact Đàn cơ app) | Người dùng | Kính trên nút nổi: thuộc "lớp nổi" của lõi; tương phản cao: nền đặc + viền màu chính |
| D16 | Sheet đang nhập mà đóng: sheet dài (nhiều trường, có tệp / tiền) tự lưu nháp + toast "Đã lưu nháp", mở lại "Tiếp tục nháp · giờ" / "Bỏ nháp"; sheet ngắn nảy lại + hỏi trong sheet "Xoá nháp · Lưu nháp · Tiếp tục sửa"; sheet trống đóng ngay | Mọi sheet có ô nhập | 27/11/2026 | Người dùng | — (theo lõi 16-mau §2) |
| D17 | Nháp giữ 7 ngày, một nháp mỗi loại sheet, chỉ lưu trên máy | Nháp sheet | 27/11/2026 | Người dùng | — |
| D18 | Tiêu đề sheet canh giữa; ✕ / Huỷ trái; Xong / Lưu phải khi sheet không có nút đáy | Mọi sheet | 27/11/2026 | Người dùng | Gói cũ: tiêu đề trái, ✕ phải |
| D19 | Ngăn menu ứng dụng MỘT CỘT: mọi trang hiện sẵn, nhóm web thành tiêu đề (luôn mở, không thu gọn); ô "Tìm trong <ứng dụng>" khi trên 12 mục; đầu ngăn "<ứng dụng> ⇅" mở menu neo đổi ứng dụng (+ Tất cả ứng dụng); không "Gần đây" trong ngăn; Nhắn tin ghim đáy. Thay ngăn hai cột 05/12 | Ngăn menu (`AppDrawerPanel`) | 09/12/2026 (artifact `docs/superpowers/specs/menu-mot-cot/`) | Người dùng | Không |
| D20 | Bảng Kanban (kế hoạch): ảnh bìa dự án làm nền (chưa có → màu dự án), cột 300 lướt ngang hé cột kế, giữ thẻ để kéo; giữ-thả tại chỗ = menu nhanh; không hàng lọc đầu màn, thao tác gom vào ⋮; **⋮ không dồn vào header cạnh chuông — đặt dòng riêng ngay dưới header** | Bảng kế hoạch (`PlanBoardPage`, Đàn cơ) | 09/12/2026 (artifact 3aMB3Rhjq6MVEyFx7jGxq7, app PR #232) | Người dùng | Thay "một nhóm mỗi lúc + Chuyển sang" (VIEC-1) và hàng lọc gọn 09/12 trên bảng |
| D21 | **Header sạch**: thanh trên chỉ ‹ + tên (màn gốc thêm chuông + tài khoản). Thao tác của một khối ở đầu khối đó (`OmniTotalCard.more`, `OmniGroupSection.trailingTitle`, `WorkBigHeader.more`); thao tác của cả màn là icon trơn cuối hàng ngay dưới header (`OmniRowActions.trail`, `OmniPillFilter.trailing`, `OmniActionRow`) hoặc cạnh ô tìm (`besideSearch`, cả màn con); Lưu của form = nút đặc full ngang ở đáy (`OmniBottomDock`). Lọc tối đa 2 hàng (lõi 16-mau §6 mục 10). Giữ nguyên: chọn nhiều (Chọn tất cả / Bỏ chọn), đầu hội thoại (ⓘ, gọi), ✕ chi tiết việc, Nhắn tin cạnh chuông ở Ứng dụng. Có bài kiểm `test/architecture/header_sach_test.dart` | Mọi màn (`OmniAppBar` / `OmniTopBar`) | 09/12/2026 (artifact 1zezcFKyQnKTmjWJQf1dL3) | Người dùng | Thay "màn con có ô tìm giữ nút ở hàng trên" và D20 phần "⋮ dòng riêng" thành luật chung |

Không phải quyết định đã duyệt: ô tìm "Biến hình" (agent tự chọn 26/11, người dùng chưa chọn kiểu) — đổi được.

## Lựa chọn "theo gói" (`~/.claude/skills/uiux-app-mobile/references/13-goi-thuong-hieu.md`)

| Lựa chọn | Viomni | Code |
|---|---|---|
| Màu đang chọn | `ink` đặc: tab, chip, núm, nút lọc đang lọc | `scheme.onSurface`; `OmniFilterPill(selected)` |
| Huy hiệu điều hướng | Chấm đỏ 10, vòng 2 màu nền, không số | `OmniUnreadDot` |
| Sáng / Tối | Theo hệ thống · Sáng · Tối; mặc định **Tối** (D3) | `core/theme/theme_mode_controller.dart` |
| Thanh trên khi cuộn | Kính .92 + kẻ 0.5 (chưa dùng mép cuộn iOS 26) | `_TopBarBackdrop` trong `omni_top_bar.dart` |
| Tab chỉ icon | Không: icon 26 + nhãn 11 | `AppShell` |
| Cỡ `screen-title` | 28/700 | vẽ trong `OmniTopBar` |
| Tiêu đề lớn ở màn con | **Không**: màn con 17/600 giữa | `OmniAppBar` (dựng bằng `OmniTopBar`) |
| Màu nhãn giảm giá · sao | Chưa chốt (chưa có nhãn giảm) · chưa dùng (sao chỉ là Yêu thích) | — |
| Lề ngang | 16 | `OmniSpacing.screen` |
| Thân dòng | Giữ lõi: tên 15 (500, chọn 600), tiền 15/600, dòng phụ 13 | `OmniGroupRow`, `OmniType.listTitle` / `.money` / `.caption` |
| Nút + | Tròn 52, khe 20 trên thanh tab (D6) | `OmniLiquidFab.size`, `OmniFabLayer.gap` |
| Giờ trong chat | Chạm tin để hiện giờ + mốc | `_TapToRevealMeta`, `_DaySeparator` |
| Bong bóng nhận | Xám không bóng: Sáng #EDEFF3 (riêng, gần `fill`), Tối `fill` | `MessageBubble` (`_inboundLight`) |
| Tối tăng tương phản | Chưa nối (chỉ `highContrastTheme` Sáng) | `OmniTheme.highContrast()` |
| Dynamic color Android 12+ | Không; `ColorScheme(...)` khai tay (đúng `~/.claude/skills/uiux-app-mobile/references/17-he-mau.md` §2) | `OmniTheme` |

## Lõi 2.1–2.4: Viomni chọn gì (theo code)

| Việc cho gói | Viomni |
|---|---|
| Tiêu đề lớn ở màn con; cỡ `screen-title` | Không; 28 |
| `chat-out` = `accent` (ngoại lệ V10) | Giữ: `primaryFillOf` — đúng ngoại lệ có tên |
| MessageCard nền `card` (V11) | Lệch: `MessageFileAttachments` trong tin gửi lấy nền bong bóng (trắng 16%) → Việc cho app |
| LimitBar trong thân màn (V9) | Chưa có LimitBar; duyệt đơn một tầng (`ApprovalsPage`) |
| Segmented làm phạm vi (V8) | Dùng: "Cần thu · Đang xử lý · Tất cả" (`OrdersPage`), "Chờ duyệt · Đã xử lý" (`ApprovalsPage`) |
| Hộp thoại nhập một trường (V5) | `showOmniPrompt` (vd lý do từ chối đơn) |
| Thanh chọn nhiều "Huỷ · Đã chọn n · Chọn tất cả" (S16) | Lệch: `InboxBulkBar` = "Đã chọn n" trái · "Chọn tất cả" · ✕ phải → Việc cho app |
| Toast nền đảo `inverse-*` | Khớp: `snackBarTheme` nền `onSurface`, chữ màu nền |
| `fromSeed` → Fidelity | Không áp: không dùng `fromSeed` |

## 9 quyết định

| # | Viomni | Code |
|---|---|---|
| 1 Màu nhấn | Xanh sapphire `#1D5FD1`; Tối: chữ `#5E9BFF`, nền nút `#2F6FE0`; hc `#0040A8`. Logo giữ dải màu gốc | `OmniColors.primary`, `darkPrimary`, `primaryFillOf(context)`, `hcPrimary` |
| 2 Nền / mực | Sáng `#F5F7FA` / `#0B1A33`; Tối đen trung tính `#000` / `#FFF` | `background`, `ink`; `darkBackground`, `darkForeground` |
| 3 Phông | Be Vietnam Pro, đóng gói 400–800 | `OmniType.family` |
| 4 Bo | 6 · 10 · 16 · 32 · tròn; bong bóng 19 / đuôi 5 (D13) | `OmniRadius`; bong bóng chưa có token `radius-bubble` |
| 5 Kính | Thanh tab, thanh trên khi cuộn, thanh chọn nhiều: nền .92, mờ 8, viền mảnh, không vệt sáng. Menu / popover / khay đáy: **nền đặc** + `OmniShadows.raised` (D10) | `OmniGlass(opaque: true)`; `OmniPerformance.glassSigma` (8, bậc giảm 4) |
| 6 Icon | Lucide (khớp web). Phosphor **chỉ** thanh tab (D7) | `lucide_icons_flutter`; `app/shell/tab_icons.dart` |
| 7 Tông | Bàn làm việc xanh · Bán hàng đỏ · Kho cam · Công việc tím · Tài chính teal · Hệ thống trung tính (+ sky) | `OmniFeatureTones.light/dark` (nền nhạt), `.solid` (ô Ứng dụng) |
| 8 Giọng | Tiếng Việt, ngắn, không emoji, không câu giải thích; tiền `12.500.000đ` | `Formatters.vnd` |
| 9 Thanh đáy / nút | Viên thuốc kính nổi, 5 tab (icon + nhãn), nút + ở trên thanh; nút viên thuốc cao 48 | `ShellBarInset.pillHeight` 66; `_solidPrimaryButtonStyle` |

## Màu → code

| Token lõi | Sáng | Tối | Code |
|---|---|---|---|
| `canvas` | #F5F7FA | #000000 | `background` / `darkBackground`; `Theme.scaffoldBackgroundColor` |
| `card` | #FFFFFF | #1C1C1E | `card` / `darkCard` |
| `fill` (rãnh, ô / nhóm trong sheet) | #EEF1F5 | #2C2C2E | `muted` / `darkMuted`; `trackOf(context)` |
| `sep` | #E3E8EF (kẻ trong thẻ #EEF1F5) | #38383A | `border`, `divider` / `darkBorder` |
| `ink` · `ink-2` · `muted` | #0B1A33 · #3A4760 · #56637A | #FFFFFF · — · #98989F | `foreground`, `secondaryForeground`, `mutedForeground`; `darkForeground`, `darkMutedForeground` |
| `accent` | #1D5FD1 | #5E9BFF | `primary` / `darkPrimary` |
| `accent-fill` · `chat-out` | = accent | #2F6FE0 | `primaryFillOf(context)` (FilledButton Tối, bong bóng gửi) |
| `accent-tint` · `accent-ink` | #E8EFFB · #164CAB | #16294A · #ADCFFF | `accent`, `primaryPressed`; `darkAccent`, `darkAccentForeground` |
| `warning-tint` · `-ink` | #FFF4D6 · #7A4F00 | — · #E8A33D | `warningSoft`, `warningTextOf(context)` |
| `danger-tint` · `-ink` | #FDECEA · #A32720 | — · #FF6B60 | `dangerSoft`, `dangerTextOf(context)` |
| `success-ink` | #047857 | #34D399 | `successTextOf(context)` |
| `notify-dot` | #FF3B30 | #FF453A | `attentionOf(context)` |
| `warning-mark` | #c27803 (lõi) | #f5b544 (lõi) | Viomni chưa có token riêng; dùng giá trị lõi theo `~/.claude/skills/uiux-app-mobile/references/token.md`. Code đang dùng `OmniColors.warning` #F59E0B (2,15:1) → `GOI.md` § Việc cho app |
| `switch-on` | #34C759 | #30D158 | `switchOn` / `darkSwitchOn` (theme) |
| `field-edge` | #8390A5 | #7C7C82 | `borderInteractive` / `darkBorderInteractive` |
| `thumb` | #FFFFFF | #636366 | trong `OmniSegmented`, `OmniTabStrip` |
| `glass` · viền kính | trắng .92 · mực .06 | #1C1C1E .92 · trắng .08 | `OmniGlass`, `_TopBarBackdrop` |
| `inverse-surface` · `inverse-ink` | mực · nền | trắng · đen | `snackBarTheme` (`onSurface` / `background`) |
| tab chưa chọn (icon · nhãn) | #8A94A6 · #5F6B7E | #8E8E93 · #98989F | `tabInactiveIcon/Label`, `darkTabInactive*` |

### Giá trị chỉ có trong widget (không trong `OmniColors`)

Kit đọc thẳng từ widget; `sync-kit-tokens.py` sinh cùng khối token. Đổi trong widget → chạy lại script.

| Giá trị | Sáng | Tối | Code |
|---|---|---|---|
| Bong bóng nhận | #EDEFF3 | #2C2C2E | `_inboundLight` (`message_bubble.dart`) / `darkMuted` |
| Nền màn hội thoại | #FFFFFF (`card`) | #000000 | `Scaffold.backgroundColor` trong `thread_page.dart` |
| Mốc giờ giữa màn | #8A95A8 (3,02:1 — C1; kit đề xuất `muted`) | #98989F | `_DaySeparator`: `OmniLabelColors.fallback` / `onSurfaceVariant`; kit `--a-day-stamp-now` |
| Núm thanh chọn | #FFFFFF | #636366 | `OmniSegmented._darkThumb`, `OmniTabStrip` |
| Kính · viền kính | .92 · .06 | .92 · .08 | `OmniGlass` |
| Nền nút ⊕ ô soạn | `onSurfaceVariant` .12 | .16 | `message_composer_parts.dart` |

Sheet: nền `card` đặc; nhóm / ô trong sheet nền `fill` (`showOmniSheet`, `OmniSheetBody`).

Bẫy tên: `OmniColors.accent` là **nền nhạt** (`accent-tint` của lõi), không phải màu nhấn. Màu nhấn là `primary`.

Ngoại lệ có tên: Quỹ đạo (`orbit`, `sun`, `ink*` chỉ trên nền mực), hành tinh Zalo (`chat_palette_boundary_test`), `assigneeTones` (ô người phụ trách Hộp thư), ô Ứng dụng màu đặc (D8).

## Chữ, khoảng cách, chuyển động → code

| Token lõi | Code |
|---|---|
| `display` 30 | `OmniType.displayLg` (30/600) |
| `screen-title` 28/700 | vẽ trong `OmniTopBar` |
| `greeting` · `sheet-title` · `nav-title` | `OmniType.greeting` · `OmniSheetHeader` (20/700) · `OmniType.navTitle` / `OmniAppBar` (17) |
| `group-label` | `OmniType.overline` (13/600, HOA) |
| `money-sheet` · `money-hero` · `row-money` | `OmniType.moneySheet` · `.moneyHero` · `.money` |
| `row-title` · `body` · `input` · `row-sub` · `micro` · `tab-label` | `.listTitle` · `.body` · `.input` · `.caption` · `.micro` · `.tabLabel` |
| chat (lõi #36) | `OmniChatType.message` 15.5 · `.peer` 17 · `.meta` **11.5** (giờ, mốc, trạng thái; sàn chat lõi 11) · `.reactionChip` 12 |
| riêng Viomni | `rowBody` 13.5 (dòng thông báo), `chip` 14, `OmniOrbitType` (Quỹ đạo) |
| `space-*` | `OmniSpacing.xxs` 2 · `.xs` 4 · `.sm` 8 · `.md` 12 · `.lg` 16 · `.xl` 20 · `.xxl` 24 · `.section` 32 |
| `radius-*` | `OmniRadius` 6 · 10 · 16 · 32 · pill. `radius-bubble` (19 / đuôi 5) chưa thành token — nằm trong `MessageBubble`, `MessageComposer` |
| icon | `OmniIconSize` 13 · 16 · 18 · 20 · 24 · 44; tab 26 |
| `dur-*` · `ease-*` | `OmniDuration.fast/base/slow/sheet`; `OmniCurves.standard/sheet/pop`; giảm chuyển động: `OmniMotion.of(context)`. Chưa có `count` 600 / `fill` 800 — thêm vào `OmniDuration` khi code lần đầu. `splash` chỉ màn khởi động |
| `shadow-card` · `-raised` · `-sheet` | `OmniShadows.groupOf(context)` · `.raised` · `.sheet` (`card` = [] cho thẻ viền) |
| `fab-gap` · `inset-tabbar` | `OmniFabLayer.gap` (20) · `OmniFabLayer.listBottom(context)` / `ShellBarInset.coveredBottom(context)` |

Cỡ chữ mới → thêm vào `OmniType`. `type_scale_test.dart` chặn `fontSize:` ngoài `lib/design`, giữ sàn 12 cho `OmniType`, cao dòng ≥ 1.4. `OmniChatType` ngoài thang đó, sàn 11.5.

## Khung Viomni

| Phần | Số đo |
|---|---|
| Thanh tab | viên kính cao 66, cách đáy max(vùng an toàn, 12), lề 16; 5 mục; chưa chọn icon nét xám + nhãn 500; chọn icon đặc + nhãn `onSurface` 600; không viên nền; nhấn giữ = sửa thanh tab |
| Nút + | 52, dấu + Lucide 500 (mọi màn chung dấu +), phải 20, khe 20 trên thanh tab; Kính (D15, 14/12): lớp `.p .fab`, biến `--fab-bg/-edge/-ink` sinh từ code; không vẽ nút + xanh đặc |
| Hàng đầu màn gốc | cao 48: tên màn trái · chuông 44 phải (chấm đỏ) |
| Thanh màn con | 44: ‹ xanh trơn · tiêu đề 17 giữa · cột phải 44 |
| Ô tìm · thanh chọn | 38 bo 10 nền `fill` · rãnh 34 bo 10, núm bo 8 |
| Sheet | đặc, bo trên 32; đầu 20/700 + ✕ tròn 32 (vùng chạm 44) |
| Lớp phủ | hộp thoại, `OmniGlassSheet`: mực .28; `showOmniSheet`: mặc định Flutter (đen .54); không nhoè |

## Lệch: code ↔ giá trị gói tham chiếu của lõi

Lõi `~/.claude/skills/uiux-app-mobile/references/token.md` giữ giá trị tham chiếu. Viomni khác ở: `accent-tint` / `accent-ink` (bảng trên), `notify-dot` Sáng (#FF3B30 thay #e5484d), `field-edge` (#8390A5), `size-fab` 52 (D6; lõi 56), `FilledButton` cao 48 (lõi: 44 trong thân, 50–56 ở đáy — lệch ở khay đáy, xem Việc cho app), ô Ứng dụng 58 bo 16 (D8; lõi 64 / 20). Chưa có `warning-mark` riêng (dùng giá trị lõi, bảng trên).

Lệch trong code (kit vẽ theo lõi, code chưa theo):
- Đầu nhóm giãn `letterSpacing: 0.4` px (≈ .03em) trong `OmniGroupHeader` (`omni_group.dart`); lõi `group-label` .05em. Kit vẽ .05em.
- Icon thanh trên màn hội thoại 18: `ThreadHeader` dùng `OmniTopBarAction` (`omni_top_bar.dart`, `OmniIconSize.md`); kit vẽ 22.

Còn lệch một màu nhấn: `OmniColors.chatPrimary` #0068FF (xanh Zalo) tô link, icon tệp, thanh trích, sóng âm trong Hộp thư (`_MessageText`, `_ReplySwipe` trong `message_bubble.dart`; `_ReplyPreview` trong `message_composer_parts.dart`; `MessageFileAttachments` và trình phát tiếng trong `message_attachments.dart`). `chatOutbound` không còn ai dùng.
