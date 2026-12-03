# Hiệu năng Viomni — API + script đo

Ngân sách làm mờ, bậc máy, nền và pin, cách đo: `~/.claude/skills/uiux-app-mobile/references/09-hieu-nang.md`. File này chỉ ghi chỗ trong code và lệnh đo.

Số đo gốc ở Viomni: CPU chậm ×4, tắt làm mờ đưa màn Tất cả 13,8 → 58 khung/s; một đợt rà soát đưa các màn từ 10–15 lên 65–89 khung/s.

## API

| Việc | Code |
|---|---|
| Bậc máy | `OmniPerformance` (`lib/design/platform/omni_performance.dart`): `full` mờ 8 · `reduced` ~4, không bão hoà, lớp phủ không mờ · `minimal` nền đặc. Tự chọn ở `app/perf/performance_controller.dart`; `JankDetector` tự hạ và nhớ |
| Hỏi bậc | `OmniPerformance.tierOf / solidGlass / glassSigma / riseOnScroll` — không gọi thẳng `MediaQuery.highContrastOf` để quyết làm mờ |
| Kính tự vẽ (chỉ thanh tab, thanh trên khi cuộn, thanh chọn nhiều) | `OmniGlass` / `OmniBackdropBlur(sigma, child)` |
| Realtime ở nền | `core/lifecycle/background_policy.dart` (ngắt sau 60 s) |
| Danh sách dài | `OmniSliverGroup`; dòng `ref.watch(p.select(...))`; provider ít dùng `autoDispose` |
| Ảnh | `memCacheWidth` / `ResizeImage`; cache 60MB |

## Đo

- `node "$HOME/.claude/skills/uiux-app-mobile/goi/viomni/scripts/measure-frames.mjs" <web-audit> <out.json>` — cuộn 13 màn, CPU ×1 và ×4: fps, p95, % khung > 33ms.
- `node "$HOME/.claude/skills/uiux-app-mobile/goi/viomni/scripts/measure-blur-ab.mjs"` — cùng màn, làm mờ bật / tắt.
- `node "$HOME/.claude/skills/uiux-app-mobile/goi/viomni/scripts/measure-tiers.mjs"` — so ba bậc qua `localStorage['flutter.omni.perf_preference']`.

Số đo web chỉ đúng tương đối; ghi rõ khi chưa đo máy thật.

## Lỗi hay gặp

- `BackdropFilter` thẳng trong màn → không theo bậc, máy yếu giật.
- `Timer.periodic` không dừng khi nền / tab ẩn.
- Test đếm `find.byType(BackdropFilter)`: bớt kính thì sửa con số, không xoá test.
