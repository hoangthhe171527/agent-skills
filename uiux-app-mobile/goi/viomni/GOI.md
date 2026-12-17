# Gói thương hiệu Viomni (`omni-flow-app`)

Gói này nằm trong skill `uiux-app-mobile` (trước là skill mobile-designvip), theo lõi **2.4.1**. Đọc `~/.claude/skills/uiux-app-mobile/SKILL.md` (lõi) trước: luật, số đo, khuôn, mẫu, trợ năng đều ở lõi. Gói chỉ ghi phần Viomni khác lõi.

Đường dẫn: lõi luôn ghi đủ `~/.claude/skills/uiux-app-mobile/references/…`; `references/…` không tiền tố = của gói (`~/.claude/skills/uiux-app-mobile/goi/viomni/references/`). Code: theo symbol (class / hàm + file), không số dòng.

Thứ tự khi nói ngược (lõi #33): WCAG + luật store > **quyết định đã duyệt** > gói ngành > lõi > 9 quyết định + lựa chọn "theo gói". Giá trị lấy từ code `origin/main`; gói lệch code → sửa gói.

## Quyết định đã duyệt (tóm — đủ ngày, phạm vi: `references/he-thong.md`)

D1 hội thoại kiểu iMessage · D2 bỏ ghi chú nội bộ Hộp thư · D3 mặc định Tối nền đen · D4 huy hiệu chấm đỏ không số · D5 tab iOS mực navy không viên · D6 nút + 52 trên thanh tab, khe 20 · D7 Phosphor chỉ ở thanh tab · (D8 ô Ứng dụng màu đặc — chưa duyệt) · D9 logo chỉ đăng nhập / khởi động · D10 menu / popover / khay nền đặc · D11 app theo web về nội dung · D12 mực = chọn, xanh = hành động · D13 bong bóng 19 / đuôi 5 · D14 tiền đủ số · D15 nút + kính, dấu + xanh (14/12).

## Cổng: artifact trước, code sau

Như lõi. Viomni: kiểm token `sync-kit-tokens.py --check`, dựng từ `~/.claude/skills/uiux-app-mobile/goi/viomni/kit/` (mẫu `mau-da-duyet` · `mau-premium` · `mau-chat`), chụp `shoot-artifact.ps1` (`references/artifact.md`).

## Luật chỉ Viomni

| Luật | Cụ thể |
|---|---|
| Màu | Nhấn `#1D5FD1`; Tối: chữ `#5E9BFF`, nền nút `#2F6FE0` (`primaryFillOf`); nền Tối `#000`, thẻ `#1C1C1E` |
| Phông · icon | Be Vietnam Pro · Lucide; Phosphor chỉ ở thanh tab |
| Tông | 6 tông `OmniFeatureTones`; ô Ứng dụng màu đặc là ngoại lệ duy nhất của một màu nhấn |
| Logo | `OmniOrbit` chỉ ở khởi động, xác thực. Màn gốc tab: tên màn + chuông |
| Widget | Chỉ `Omni*` + nút theme. Bảng thay Material, 37 thẻ lõi + 32 thẻ mở rộng → widget: `references/thanh-phan.md` |
| Nơi đặt widget | Dùng ở 1 module → `lib/modules/<module>`; dùng ≥ 2 module → `lib/design/components` |
| Chat (#36) | Bo `radius-bubble` 19 / đuôi 5; sàn chữ 11.5 (`OmniChatType.meta`); bong bóng nhận `fill` không bóng |
| Giữ bố cục gốc | Redesign = đổi phong cách, giữ thứ tự khối, dữ liệu, thao tác |
| Màn đặc thù | Ứng dụng, chuông, ô tìm, hội thoại, xác thực: `references/dong-nhat.md` |

## Việc cho app (chưa làm)

Code lệch luật lõi bắt buộc. Không biến thành luật gói; sửa code rồi xoá dòng.

| Luật lõi | Chỗ lệch (`origin/main`) |
|---|---|
| Toast có nút ở lại (#5) | `FinanceLedgerNotifier.showToast`: Hoàn tác tự ẩn 4,5 s. `showOmniToast`, `_MyTasksPageState._tick`: `duration` thừa (Flutter 3.47 tự giữ) |
| iOS: ✕ sheet trái (#8) | `OmniSheetHeader`: ✕ ở `trailing` |
| Dấu không chữ ≥ 3:1 (#19) | `OmniColors.warning` #F59E0B (2,15:1) ở `_StrengthMeter`, `RevenueChart` → thêm token `warning-mark` (giá trị lõi #c27803 Sáng / #f5b544 Tối, `references/he-thong.md` § Màu → code) |
| Vùng chạm nút + 56 (#11) | `OmniLiquidFab.size` 52: giữ hình (D6), nới vùng chạm 56 |
| Nút đáy 50–56 | `_solidPrimaryButtonStyle` 48 → khay đáy (`OmniBottomDock`, `OmniSheetBody` footer) thiếu 2–8 |
| Xin quyền đúng lúc | `PushNotifications.start`: xin ngay khi khởi tạo |
| Chữ ≥ 4.5:1 | C1 `_DaySeparator` Sáng #8A95A8 / trắng 3,02:1 · C2 `_QuotedMessage` trong tin gửi 3,0–3,5:1 |
| Thao tác cử chỉ có lối hiện (#20, #35) | C3 trả lời / cảm xúc / sao chép chỉ qua vuốt, nhấn giữ, chạm đúp (`_ReplySwipe`, `_BubbleDoubleTap`) |
| Một màu nhấn | C4 `OmniColors.chatPrimary` #0068FF: `references/he-thong.md` cuối; `_ReplyPreview` (`message_composer_parts.dart`): vạch trích + tên `chatPrimary` → `accent` |
| Mất dữ liệu đang nhập (#35) | V1 `MessageComposer`: nháp mất khi rời hội thoại |
| Cụm 5 phút, mốc > 60 phút (#36) | `_MessageList`: cụm theo bên gửi, mốc chỉ khi đổi ngày; `_inboundLight` hex trong module |
| MessageCard nền `card` (V11) | `MessageFileAttachments`: trong tin gửi nền trắng 16%, tên 1 dòng, không cỡ tệp, icon `chatPrimary` (kit `.th-file`: `card`, tên ≤ 2 dòng, "PDF · 290 KB") |
| Khối tách nền | `_NoComposerBar` (`thread_page.dart`): nền `card` trên nền hội thoại trắng ở Sáng → mất khối |
| Thanh chọn nhiều (S16) | `InboxBulkBar`: thiếu "Huỷ" trái, ✕ ở phải |

**Cần chốt** C5: gán người + đóng hội thoại chỉ trong ⓘ (≥ 3 chạm); web có ngay đầu khung. D1 (iMessage) va D11 (theo web) → hỏi người dùng.

Nguồn C1–C5, V1: `~/.claude/skills/uiux-app-mobile/nghien-cuu/_chay-thu-1-hoi-thoai.md`.

## Red flags

- Hex cũ: `#0159DB`, `#0F6AE8`; `#0B1422`, `#132033`, `#2E3F5C`; `#CFE9FF`, `#0068FF`.
- `scheme.primary` làm nền nút ở Tối → `primaryFillOf`.
- `OmniGlass(` không `opaque`, `BackdropFilter`, `buttonDecoration`, `selectionOf` ngoài thanh tab / thanh trên khi cuộn / thanh chọn nhiều.
- `OmniCountBadge` ở điều hướng; `OmniBrandMark` ngoài khởi động, xác thực.
- `ListTile`, `AlertDialog`, `showModalBottomSheet`, `FloatingActionButton`, `Positioned(bottom: 16)` cho nút +.
- `Color(0xFF…)`, `fontSize:`, `Duration(milliseconds:`, số khoảng cách tay trong `lib/modules`.

## Đường đọc → file gói

Đường đọc lõi: `~/.claude/skills/uiux-app-mobile/references/00-duong-doc.md`. Sau GOI.md, đọc thêm đúng file gói (`references/`) theo đường:

| Đường | File gói |
|---|---|
| a. Rà soát màn | `ra-soat.md` · `he-thong.md` (quyết định đã duyệt, Màu → code) · `dong-nhat.md` (màn đặc thù) |
| b. Màn mới | `he-thong.md` · `bo-cuc.md` · `thanh-phan.md` · `artifact.md` · `premium.md` |
| c. Form / sheet | `thanh-phan.md` · `bo-cuc.md` · `dong-nhat.md` § Sheet · `artifact.md` |
| d. Chat / hộp thư | `dong-nhat.md` § Hội thoại · `he-thong.md` (D1, D2, D13; giá trị chỉ có trong widget) · `artifact.md` (`mau-chat`) |
| e. Danh sách / chi tiết | `bo-cuc.md` · `thanh-phan.md` · `premium.md` · `he-thong.md` § Màu → code |
| f. Tiền / thanh toán | `he-thong.md` (D14, Màu → code) · `thanh-phan.md` · `bo-cuc.md` |
| g. Làm lại màn | `dong-nhat.md` · `he-thong.md` · `artifact.md` · `premium.md` · `bo-cuc.md` · `ra-soat.md` (chụp bản đang chạy) |

## Đọc thêm (`references/`)

| Việc | File |
|---|---|
| Quyết định đã duyệt, lựa chọn theo gói, 9 quyết định, token → code | `he-thong.md` |
| Widget cho thẻ lõi + thẻ mở rộng, bảng thay Material | `thanh-phan.md` |
| Khuôn bề mặt → widget, đệm đáy | `bo-cuc.md` |
| Màn đặc thù, bẫy code / test | `dong-nhat.md` |
| Premium · chuyển động · hiệu năng | `premium.md` · `chuyen-dong.md` · `hieu-nang.md` |
| Kit, chụp kiểm · rà nhiều màn · giao agent | `artifact.md` · `ra-soat.md` · `brief-agent.md` |
| Lịch sử | `CHANGELOG.md` của gói |

## Xong việc nghĩa là

- Trước artifact: `sync-kit-tokens.py --check` trả 0 (lệch → chạy lại script, không sửa tay khối token).
- Artifact: `shoot-artifact.ps1` (1280 + 390, Tối + Sáng) + `check-touch.mjs`, sửa một lượt, rồi đăng.
- Code: `dart format <file>` + `flutter analyze <thư mục>`; test đúng phạm vi `--concurrency=2`.
- Màn thật: build web, chụp `shoot-screens.mjs` (demo) hoặc `cdp-steps.mjs` (dữ liệu thật); Tối trước, rồi Sáng + chữ 1.3×; chấm lõi ≥ 80. Không chụp được → `code-read` (#34), điểm "tạm", không nghiệm thu.
- Script ở `~/.claude/skills/uiux-app-mobile/goi/viomni/scripts/`; lệnh đầy đủ: `references/artifact.md`, `references/ra-soat.md`.
