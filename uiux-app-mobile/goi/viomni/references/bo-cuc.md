# Bố cục Viomni — khuôn bề mặt → widget

Số đo, khoảng cách theo quan hệ, kiểm dòng cuối: `~/.claude/skills/uiux-app-mobile/references/03-bo-cuc.md`; khung từng loại màn: `~/.claude/skills/uiux-app-mobile/references/02-khuon-man.md`. Ở Viomni khoảng cách đã gói trong widget — `Padding` / số đo tay là nguồn của mọi lỗi "dính", "bị che", "lệch". Còn phải đặt khoảng cách thì dùng `OmniSpacing` (`lib/design/tokens/omni_spacing.dart`): `xxs` 2 · `xs` 4 · `sm` 8 · `md` 12 · `lg` 16 · `xl` 20 · `xxl` 24 · `section` 32; lề màn `OmniSpacing.screen`.

## Số đo → API

| Chỗ | API |
|---|---|
| Thanh trên ↔ nội dung | `OmniTopBarOverlap.of(context) + OmniSpacing.sm` |
| Đáy danh sách màn tab | `OmniFabLayer.listBottom(context, hasFab:)`; có khay: `OmniDockLayer.listBottom(context)`; chỉ thanh tab: `ShellBarInset.coveredBottom(context) + OmniSpacing.xxl` |
| Nhóm ↔ nhóm | `OmniGroupSection` tự lo (12; đầu nhóm đệm trên 16–20) |
| Khối trong sheet | `OmniSheetBody` tự lo |
| Nút + | `OmniFabLayer(body:, fab:)` — khe 20 ghim bởi `fab_clearance_test.dart` |

## Khuôn bề mặt

| Bề mặt | Widget |
|---|---|
| Màn gốc tab | `Scaffold(extendBodyBehindAppBar: true, backgroundColor: scaffoldBackgroundColor)` + `OmniTopBar` (tên màn + chuông); thân: ô tìm → thanh chọn → `OmniTotalCard` → nhóm; `OmniFabLayer` nếu có tạo mới |
| Màn con / chi tiết | `OmniAppBar(title:, subtitle:)` (tiêu đề 17 giữa, không tiêu đề lớn); khối đầu chứa số chính; không thanh tab nếu luồng đang tập trung |
| Màn Ứng dụng | `dong-nhat.md` § Màn Ứng dụng |
| Form toàn màn | ✕ + tiêu đề; nhóm ô (`OmniGroupField`); đáy một nút chính |
| Sheet thao tác | `showOmniSheet` + `OmniSheetBody(header: OmniSheetHeader(...), footer: FilledButton(...))` |
| Menu "…" / "+" | `showOmniAnchoredMenu` neo vào nút |
| Hỏi có / không · nhập một trường | `showOmniConfirm` · `showOmniPrompt` |

## Màn tab: danh sách + ô tìm + nút +

```dart
Scaffold(
  extendBodyBehindAppBar: true,
  backgroundColor: Theme.of(context).scaffoldBackgroundColor,
  appBar: OmniTopBar(semanticsTitle: 'Đơn hàng', bottom: OmniSearchBottom(hint: 'Tìm khách, mã đơn', onChanged: _onQuery)),
  body: OmniFabLayer(
    fab: OmniLiquidFab(tooltip: 'Tạo đơn', onPressed: (anchor) => _create()),
    body: OmniTopBarOverlap.wrap(child: Builder(builder: (context) {
      final top = OmniTopBarOverlap.of(context);
      return ListView(
        padding: EdgeInsets.fromLTRB(
          OmniSpacing.lg,
          top + OmniSpacing.sm,
          OmniSpacing.lg,
          OmniFabLayer.listBottom(context),
        ),
        children: [
          OmniSegmented(/* Cần thu 4 · Đang xử lý · Tất cả */),
          const SizedBox(height: OmniSpacing.md),
          OmniTotalCard(label: 'Còn phải thu', amount: Formatters.vnd(total)),
          OmniGroupSection(title: 'Tuần này', children: [for (final o in week) _OrderRow(o)]),
        ],
      );
    })),
  ),
)
```
Kiểm tham số thật trong `OmniFabLayer` / `OmniTopBarOverlap` (`omni_page_layers.dart`, `omni_top_bar.dart`), `OmniTotalCard` (`omni_summary.dart`) trước khi chép. `_OrderRow` là tên minh hoạ.

## Lỗi hay gặp ở Viomni

| Sai | Đúng |
|---|---|
| Nút + `Positioned(bottom: 16)` / `FloatingActionButton` của Scaffold | Nằm dưới thanh tab, không bấm được → `OmniFabLayer` |
| Nút + cùng hàng thanh tab | Người dùng đã từ chối (D6); nút ở trên thanh tab |
| Đệm đáy hằng 48 / 100 / `OmniSpacing.bottomSafe`, hoặc `ShellBarInset.of + viewPadding` | Dòng cuối bị che / tính hai lần → API ở bảng trên |
| `EdgeInsets.all(16)`, `SizedBox(height: 12)` số tay | `OmniSpacing.lg`, `OmniSpacing.md` |
| Logo ở đầu màn tab | Tên màn (D9) |
