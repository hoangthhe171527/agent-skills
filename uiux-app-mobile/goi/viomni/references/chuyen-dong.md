# Chuyển động Viomni — khoảnh khắc → Flutter

Hai loại, thang, khoảnh khắc chuẩn, luật, giảm chuyển động, vẽ trong artifact: `~/.claude/skills/uiux-app-mobile/references/06-chuyen-dong.md`. File này chỉ ghi chỗ đặt trong code.

Nguồn: `lib/design/tokens/omni_motion.dart`, `lib/design/platform/omni_motion_scope.dart`, `lib/design/components/omni_motion_widgets.dart`.

## Vốn từ (dùng, đừng đặt mới)

| Tên | Dùng |
|---|---|
| `OmniDuration.fast` / `.base` / `.slow` / `.sheet` | 120 / 200 / 320 / 380ms |
| `OmniCurves.standard` / `.sheet` / `.pop` | mặc định / sheet / chỉ chấm, huy hiệu bật |
| `OmniMotion.of(context)` | thời lượng đã tính giảm chuyển động (tắt = `Duration.zero`); `OmniMotion.enabled(context)` |
| `OmniRise(delay:, animate:)` | khối / dòng vào lần đầu |
| `OmniPressScale` | co 0.97 khi nhấn |

Chưa có tên: `count` 600ms, `fill` 800ms — thêm vào `OmniDuration` khi code lần đầu. Số 180ms của menu và 300 / 260ms mở ứng dụng nằm sẵn trong `showOmniAnchoredMenu` / `_appLaunchPage` — không chép ra module. `OmniDuration.splash` chỉ màn khởi động.

## Khoảnh khắc → chỗ code

| Khoảnh khắc | Flutter |
|---|---|
| Chạm nút, thẻ | `OmniPressScale` |
| Chạm dòng | `InkWell` highlight (theme đã NoSplash trên iOS) |
| Vào màn con | mặc định Cupertino — không `pageTransitionsTheme`, không `CustomTransitionPage` |
| Mở ứng dụng từ màn Ứng dụng | `_appLaunchPage` (router) |
| Đổi tab | `StatefulShellRoute.indexedStack` (không trượt, giữ cuộn) |
| Sheet mở / kéo đóng | `showOmniSheet` (bọc `showModalBottomSheet`, ngưỡng Flutter) — không tự viết `GestureDetector` kéo |
| Menu "…" / "+" | `showOmniAnchoredMenu` |
| Đổi thanh chọn | `OmniSegmented` + `AnimatedSwitcher`; `HapticFeedback.selectionClick()` |
| Danh sách vào lần đầu | `OmniRise(delay: i * 50ms)`, tối đa 8 dòng; cuộn lại / kéo làm mới: `animate: false` |
| Số tổng đếm | `TweenAnimationBuilder<double>` khoá theo giá trị — chạy khi giá trị đổi, không mỗi lần dựng |
| Thanh / vòng lấp | `TweenAnimationBuilder` quanh `OmniProgressRing` / `OmniProgressBar` |
| Tick việc | `HapticFeedback.lightImpact()` |
| Đổi nhãn trạng thái | `AnimatedContainer` chỉ màu |
| Lưu xong | `HapticFeedback.mediumImpact()` |
| Dòng có ô hình → chi tiết | `Hero(tag: id)` hai đầu |
| Thoát | `reverseTransitionDuration` |
| Thanh tab ẩn khi tìm | `AnimatedSlide` (không `AnimatedOpacity` bọc kính) |

## Red flags

- `Duration(milliseconds:` tay, `Curves.bounceOut` / `elasticOut` trong module.
- `CustomTransitionPage` cho màn con; trượt khi đổi tab.
- `OmniRise` thiếu `animate: false` trong danh sách lười.
- `AnimatedContainer` đổi `height` / `padding` trong dòng danh sách.
- Hiệu ứng không qua `OmniMotion.of(context)`.
