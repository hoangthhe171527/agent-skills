# Thành phần Viomni — widget `Omni*` cho từng thẻ lõi

Luật, số đo, trạng thái từng thành phần: `~/.claude/skills/uiux-app-mobile/references/thanh-phan-37.md` (37 thẻ) và `~/.claude/skills/uiux-app-mobile/references/thanh-phan-mo-rong.md` (32 thẻ mở rộng). File này chỉ ghi widget Viomni dùng cho thẻ đó. Widget chung nằm trong `lib/design/components/components.dart` (một import); widget đã gói khoảng cách, Tối, tương phản cao, bậc hiệu năng — tự vẽ lại là mất hết.

**Nơi đặt widget:** dùng ở 1 module → được ở `lib/modules/<module>/presentation/widgets`; dùng ở ≥ 2 module → chuyển vào `lib/design/components` (không import chéo module). Hai module tự dựng hai widget cùng thẻ → gộp vào `lib/design/components`.

## Bảng thay thế (bắt buộc)

| Đừng dùng | Dùng |
|---|---|
| `ListTile`, `CheckboxListTile`, `RadioListTile` | `OmniGroupRow(title, subtitle, icon / leading, value, trailing, selected, destructive, onTap)` trong `OmniGroupSection` |
| `SwitchListTile` | `OmniGroupRow(trailing: Switch.adaptive(...))` |
| `ChoiceChip`, `FilterChip`, chip tự vẽ | 2–4 lựa chọn ngắn: `OmniSegmented`; nhãn dài: `OmniChoicePill`; lọc: `OmniFilterPill` |
| `DropdownButton(FormField)` | `OmniGroupRow` mở sheet chọn |
| `AlertDialog`, `showDialog` | `showOmniConfirm` · `showOmniPrompt` · `showOmniGlassDialog` + `OmniGlassAlert` |
| `showDatePicker` / `showTimePicker` | `pickOmniDate` / `pickOmniTime` |
| `showModalBottomSheet` | `showOmniSheet` (+ `OmniSheetBody`, `OmniSheetHeader`); nhóm Việc: `showOmniViecSheet` |
| `FloatingActionButton` | `OmniLiquidFab` trong `OmniFabLayer` |
| `PopupMenuButton` | `showOmniAnchoredMenu` |
| `OmniStatTile`, dải ô số rời | `OmniTotalCard`: 1 số chính + ≤ 3 số phụ |
| `OmniCard` viền cho từng mục | Một `OmniGroupSection` |
| `TextButton.icon('Thêm …')` cuối danh sách | `OmniGroupRow.add(title: 'Thêm …', onTap: ...)` |
| `FilledButton.styleFrom(backgroundColor / side)` | `FilledButton` / `OutlinedButton` / `TextButton` thuần — theme lo |
| `TextField` tự viền cho tìm | `OmniSearchField` / `OmniSearchBottom` |
| `BackdropFilter`, `OmniGlass(` không `opaque` | Chỉ thanh tab, thanh trên khi cuộn, thanh chọn nhiều — qua `OmniGlass` / `OmniBackdropBlur` (theo bậc hiệu năng) |
| `OmniGlass.buttonDecoration`, `OmniGlass.selectionOf` | Nút theme; chọn trong danh sách = `OmniGroupRow(selected: true)` (✓ xanh); chip = `OmniChoicePill(selected: true)` |
| `OmniCountBadge` ở điều hướng | `OmniUnreadDot` |
| `OmniBrandMark` / `BrandAnchor` ngoài đăng nhập, khởi động | Tên màn (gốc tab) / tên công ty (màn Ứng dụng) |
| Trạng thái bằng `Text(color: …)` | `OmniStatusLabel` |
| `Color(0xFF…)`, `fontSize:`, `Duration(milliseconds:` trong module | `colorScheme` / `OmniColors.*Of(context)`, `OmniType`, `OmniDuration` / `OmniMotion.of(context)` |

## Theo thẻ lõi

**TopBar** — gốc tab: `OmniTopBar(semanticsTitle:, actions:, bottom:)` (tên màn + chuông; `searchBottom: false` khi `bottom` không phải ô tìm). Màn con trong cùng widget: `onBack:` / `allowBack:`. Màn con: `OmniAppBar(title:, subtitle:)`. Khe dưới thanh: `OmniTopBarOverlap.of(context) + 8`, bọc `OmniTopBarOverlap.wrap`. Nút icon trên thanh: `OmniGlassCircle` (nay vẽ trơn 44, giữ tên).

**TabBar** — `AppShell` + `ShellTabRoutes`; icon `tabIcons` / `tabIconsLine` (`app/shell/tab_icons.dart`); nhãn ngắn ≤ 9 ký tự; đáy bị che: `ShellBarInset.coveredBottom(context)` (đừng tự cộng `viewPadding`).

**BottomDock** — `OmniDockLayer(dock: OmniBottomDock(action: FilledButton(...)), body:)`; đệm `OmniDockLayer.listBottom(context)`. Nút trong khay là nút chính đặc.

**SearchBar** — `OmniSearchBottom(hint:, onChanged:, trailing:)` truyền vào `OmniTopBar(bottom:)`; trong sheet: `OmniSearchField`. Nút lọc: `OmniSearchFilterButton` (chưa lọc icon xám; đang lọc viên mực + số; `countKey` cho test). Focus: "Biến hình" (`dong-nhat.md`).

**FilterSheet** — `showOmniSheet` + `OmniSheetBody(header: OmniFilterHeader(...), footer:)` + `OmniFilterGroupLabel` + `OmniFilterPill`. Popover lọc nền đặc.

**SegmentedControl** — `OmniSegmented(labels:, counts:, index:, onChanged:)`; dải tab: `OmniTabStrip`.

**PeriodPicker** — `OmniPeriodPicker`, `OmniPeriodBar` (`omni_period.dart`).

**TotalCard** — `OmniTotalCard(label:, amount: Formatters.vnd(…), trailingLabel:, stats: [OmniTotalStat…], child:)`; hình tỉ lệ đặt vào `child`. "đ" nhỏ làm sẵn trong thành phần.

**GroupList** — `OmniGroupSection(title:, trailingTitle:, children:)` + `OmniGroupRow` / `OmniMoneyRow(leading:)`. Danh sách dài: `OmniSliverGroup`.

**StatusLabel** — `OmniStatusLabel(label:, tone: OmniTone.*)`; `OmniTone.success` = xanh lá.

**Badge** — `OmniUnreadDot` ở thanh tab, ô Ứng dụng, danh bạ, chuông. Số "cần xử lý" chỉ trong thanh chọn (chip đỏ).

**Avatar** — `OmniAvatar(name:, imageUrl:, size:)`; chữ tắt nền xám, không tô theo tên. Ngoại lệ: ô người phụ trách Hộp thư (`assigneeTones`).

**Progress** — `OmniProgressBar(value:)`, `OmniProgressRing(percent:, color:, size:)`.

**Timeline** — dòng hoạt động trong Dòng việc / Bàn làm việc.

**ChatBubble** — `MessageBubble`: gửi `primaryFillOf` chữ trắng (`chat-out`); nhận `fill` không bóng (Sáng `_inboundLight`, Tối `darkMuted` #2C2C2E); bo 19, đuôi 5 cuối cụm / 6 giữa cụm (D13); chữ `OmniChatType`. Khuôn hội thoại: `dong-nhat.md`.

**Button** — `FilledButton` = chính (viên thuốc 48 — đủ cho nút trong thân, thiếu so với 50–56 ở khay đáy; Tối nền `primaryFillOf`). `OutlinedButton` = phụ (theme: nền nhẹ + viền trung tính, chữ mực; trong `OmniTintedButtons`: nền mực 6%, không viền). `TextButton` = chữ xanh. Không `styleFrom` màu / viền / nền.

**Fab** — `OmniFabLayer(fab: OmniLiquidFab(tooltip:, onPressed: (anchor) …), body:)`; đệm `OmniFabLayer.listBottom(context, hasFab:)`. Không tự `Positioned`.

**ActionMenu** — `showOmniAnchoredMenu(context:, anchor:, builder:)` + `OmniAnchoredMenuItem`; nền đặc.

**AppTile** — ô 58 bo 16, màu đặc `OmniFeatureTones.solid`, icon Lucide trắng: Monitor (Bàn làm việc), ShoppingBag (Bán hàng), Package (Kho), SquareKanban (Công việc), Wallet (Tài chính), Settings (Hệ thống) — khớp web /apps.

**Sheet** — `showOmniSheet(builder: (_) => OmniSheetBody(header: OmniSheetHeader(title:, subtitle:), children:, footer: FilledButton(...)))`. `OmniSheetHeader` tự thêm ✕ (`OmniSheetCloseButton`) khi nằm trong sheet thật.

**ConfirmDialog** — `showOmniConfirm(context:, title:, message:, confirmLabel:, destructive: true)` (trả `false` khi gạt bỏ); nhập một dòng: `showOmniPrompt`.

**Toast** — `showOmniToast(context, message, actionLabel:, onAction:)`; không tự dựng `SnackBar`.

**EmptyState** — `OmniEmptyState(title:, icon:, actionLabel:, onAction:)`.

**StateViews** — `OmniAsyncView(value:, data:, loading:, empty:, onRetry:)`, `OmniSkeletonList`, `OmniErrorView`.

**FormField** — `OmniField`, `OmniGroupField` (nhóm ô kẻ thụt, như `AuthFieldGroup` ở xác thực). Còn ~43 `TextField` tự dựng trong `lib/modules`.

**Chip** — `OmniChoicePill(label:, selected:, onTap:)`; lọc: `OmniFilterPill(selected)` (viên mực đặc).

## Thẻ mở rộng → widget (32 thẻ, grep `origin/main` 29af736)

Có 15 · một phần 4 · chưa có 13. "Chưa có" → dựng theo thẻ lõi; dùng ≥ 2 module thì đặt ở `lib/design/components`.

| Thẻ | Widget Viomni (module) | Ghi chú |
|---|---|---|
| MediaGallery | `openOmniImageViewer` / `OmniImageViewer` (design); `MessageImageGallery` (inbox) | |
| VideoPlayer | `MessageVideoAttachments` (inbox) | chỉ trong tin |
| MiniPlayer | chưa có | |
| MediaShelf | chưa có | |
| DocViewer | một phần: `openOmniImageViewer` (ảnh); `showFinanceAttachmentPreviewDialog` (finance) | PDF chưa có trình xem |
| ScanView | chưa có | |
| AmountEntry | `showExpenseKeypadSheet` (finance); `showMoneyKeypad` (inventory) | hai widget một thẻ → gộp vào design |
| DateTimePicker | `pickOmniDate`, `pickOmniTime` (design); `showDueDateSheet`, `showTaskTimeSheet`, `pickReminderTime` (tasks); `showFinanceDateSelector` (finance) | |
| OptionCard | chưa có | |
| ReasonSheet | một phần: `showOmniPrompt` hỏi lý do từ chối (`ApprovalsPage`, hr) | chưa có sheet lý do có lựa chọn |
| SlideToConfirm | chưa có | |
| Composer | `MessageComposer` (inbox, chat); `CommentBar` (tasks, bình luận) | |
| ConversationRow | `ConversationRow` (inbox) | |
| MessageCard | `MessageFileAttachments`, `MessageLinkPreview` (inbox) | lệch V11: thẻ trong tin gửi lấy nền bong bóng |
| AssigneePicker | `AssignSheet` (inbox); `showAssignTaskSheet`, `showSubtaskAssigneeSheet` (tasks) | `AssignSheet` thiếu "Giao cho tôi" |
| PriceBlock | chưa có | |
| SummaryDock | một phần: `OmniBottomDock(title:, subtitle:, action:)` (design) | chưa có ⌃ chi tiết |
| DeltaText | `_Delta` trong `RevenueCard` (dashboard) | |
| LimitBar | chưa có | |
| ThresholdProgress | chưa có | |
| RatingSummary | chưa có | |
| ScrollTabs | chưa có | `OmniTabStrip` không cuộn |
| ContextSwitcher | `_CompanyButton` (`AppsPage`); `WorkspacePage` (auth) | |
| Accordion | `OmniCollapsibleCard` (design) | chưa module nào gọi |
| QuickActions | `_QuickAction` (`ThreadInfoPage`, inbox); `_QuickActions` (`CustomerRow`, customers) | |
| BulkActionBar | `InboxBulkBar` (inbox) | lệch S16 |
| MoveToSheet | `showMoveTaskSheet` (tasks); `showMoveTeamSheet` (plans) | |
| MapSheet | chưa có | |
| StepTracker | `_StageStepper` (`OpportunityDetailPage`), `StageStrip` (opportunities) | |
| CountdownTimer | một phần: đếm ngược gửi lại trong `ForgotPasswordPage`; đếm lên `VoiceRecordBar` (inbox) | chưa thành widget |
| StreakCalendar | chưa có | `HrCalendar` là lịch công, không chuỗi |
| SetupChecklist | chưa có | |

## Bẫy code

- Bọc `ListView` trong `OmniSheetBody` (đã cuộn) → lỗi chiều cao; dùng `Column`.
- Nút trong `Row` không `Expanded` → theme nút rộng vô hạn; `Expanded` hoặc `minimumSize: Size(0, 48)`.
- Huỷ `TextEditingController` ngay sau `pop` → vỡ khi hoạt ảnh đóng; để `State` giữ và `dispose`.
- Sửa widget chung cục bộ trong một màn cho "giống iOS" → lệch mọi màn khác; sửa ở `lib/design`.
- Tiền: `Formatters.vnd` + `OmniType.tabular`.
