# Hệ màu — vai, chọn bậc, tương phản theo vai, màu hệ thống

Màu đi qua token theo vai (`token.md`); chương này nói **chọn giá trị thế nào** cho đúng nền tảng: màu hệ thống iOS, dynamic color Android, bậc theo số đo, bốn giá trị mỗi màu, mù màu. Nghĩa màu (bốn nghĩa) ở SKILL.md § Luật cứng; quy trình lập gói ở chương 13.

Đọc khi: lập gói thương hiệu, dựng `ColorScheme` / asset catalog / theme Compose, bật dynamic color, làm giao diện tương phản cao, màu trạng thái khó phân biệt, app dùng `ColorScheme.fromSeed` mà màu thương hiệu bị nhạt.

Bản web cùng nội dung (đầy đủ số đo, bảng đối chiếu Ant / Carbon / shadcn): `uiux-web/references/06-mau-token.md` + `phu-luc-he-mau.md`.

## 1. Vai màu ↔ nền tảng

| Token | iOS (UIKit / SwiftUI) | Android M3 / Compose | Flutter `ColorScheme` |
|---|---|---|---|
| `canvas` | `systemGroupedBackground` / `systemBackground` | `surface` / `background` | `surface` (+ `scaffoldBackgroundColor`) |
| `card` · `sheet` | `secondarySystemGroupedBackground`; Tối: nền *elevated* tự đổi | `surfaceContainerLow` · `surfaceContainerHigh` | `surfaceContainerLow` · `surfaceContainerHigh` |
| `fill` · `fill-strong` | `tertiarySystemFill` · `systemFill` | `surfaceContainerHighest` | `surfaceContainerHighest` |
| `ink` · `ink-2` | `label` | `onSurface` | `onSurface` |
| `muted` | `secondaryLabel` ⚠ (đo trước — xem §3) | `onSurfaceVariant` | `onSurfaceVariant` |
| `sep` · `field-edge` | `separator` · — | `outlineVariant` · `outline` | `outlineVariant` · `outline` |
| `accent` · `on-accent` (`accent-fill`) | `tint` / `.accentColor` | `primary` · `onPrimary` | `primary` · `onPrimary` |
| `accent-tint` · `accent-ink` | — | `primaryContainer` · `onPrimaryContainer` | `primaryContainer` · `onPrimaryContainer` |
| `danger-tint` · `danger-ink` | `systemRed` (chỉ icon) | `errorContainer` · `onErrorContainer` | `errorContainer` · `onErrorContainer` |
| `inverse-surface` · `inverse-ink` · `inverse-accent` | — | `inverseSurface` · `inverseOnSurface` · `inversePrimary` | `inverseSurface` · `onInverseSurface` · `inversePrimary` |
| `scrim` | — | `scrim` | `scrim` |
| `success-*`, `warning-*`, `tone-*`, `notify-dot`, `switch-on`, `glass*` | `systemGreen` / `systemOrange` (chỉ icon) | không có vai M3 | `ThemeExtension<AppColors>` |

| Luật | Cụ thể | Căn cứ |
|---|---|---|
| Màn chỉ đọc vai (`Theme.of(context).colorScheme`, extension, `Color("ink")` asset, `MaterialTheme.colorScheme`) | Không hex trong màn (chương 10 đã cấm `styleFrom(backgroundColor:)` trong màn) | M3 + HIG · D |
| Không đổi nghĩa màu hệ thống | Không dùng `separator` làm chữ, không dùng `systemRed` cho thứ không phải lỗi / xoá | HIG Color · C |
| Màu hệ thống iOS chỉ làm tint / icon | Chữ nhỏ trên trắng **không đạt** 4.5:1: systemBlue ≈ 4.02, systemRed ≈ 3.55, systemGreen ≈ 2.22 (giá trị bảng HIG bản trước) → chữ dùng token gói | HIG + số đo · E |

## 2. Chọn bậc theo số đo, dựng từ màu thương hiệu

| Luật | Cụ thể | Căn cứ |
|---|---|---|
| Gán bậc cho vai theo **tỉ lệ đo được**, không theo chỉ số bậc | "600", "bậc 6", "tone 40" không bảo đảm gì với thang không cân độ sáng: lục / vàng / cam / lam trời thường phải lên 700 mới chở chữ trắng 4.5:1 | WCAG 1.4.3 · A; số đo (web phụ lục §2) |
| Giữ đúng màu logo khi sinh scheme | **Không** dùng `ColorScheme.fromSeed` mặc định (TonalSpot hạ chroma về 36: `#2563EB` → `primary #4B5C92`). Dùng `dynamicSchemeVariant: DynamicSchemeVariant.fidelity` (hoặc `.content`) — `primaryContainer` = đúng màu logo, `primary` đậm hơn để làm chữ | material-color-utilities (chạy thật) · C |
| Hoặc khai token tay | Viết đủ `ColorScheme(...)` từ `token.md` thay cho `fromSeed` — cách lõi khuyên khi đã có gói | chương 10 |
| Tối tách hai sắc | `accent` (chữ / icon, sáng hơn) và `accent-fill` (nền nút, chữ trắng) — `token.md` § Tối | HIG · C |
| Đụng màu ngữ nghĩa | Logo đỏ / lục / vàng → kiểm đụng `danger-*` / `success-*` / `warning-*` (chương 13 bước 1) | uiux-web qđ 31 |

```dart
// ví dụ — khi buộc phải sinh từ seed
ColorScheme.fromSeed(
  seedColor: brand,                                   // màu logo
  dynamicSchemeVariant: DynamicSchemeVariant.fidelity, // giữ sắc thương hiệu
  contrastLevel: 0,                                    // 0 chuẩn · 0.5 vừa · 1 cao (dùng cho theme hc)
);
```

## 3. Ngưỡng theo vai

Sàn = WCAG (chương 08). Chuẩn = đích M3 `ContrastCurve` mức 0 + HIG ("strive for 7:1… especially in small text"). hc = M3 mức 0.5.

| Vai (đo với nền nó đặt lên) | Sàn | Chuẩn | hc |
|---|---|---|---|
| `ink` (canvas, card, sheet, fill) | 4.5 | **7** (gói tham chiếu ≥ 13.9) | 11 |
| `ink-2`, `muted` | 4.5 | **4.5** | 7 |
| `accent` làm chữ / link / ‹ | 4.5 | **4.5** (+ ≥ 3 làm viền / icon) | 7 |
| `on-accent` trên `accent-fill` | 4.5 | **7** khuyên (≥ 4.5 bắt buộc) | 11 |
| `accent-ink` / `*-ink` trên tint | 4.5 | **4.5** (khuyên 7) | 7 |
| `inverse-ink`, `inverse-accent` trên `inverse-surface` | 4.5 | **4.5** | 7 |
| `field-edge`, `focus`, icon mang nghĩa, `*-mark`, `notify-dot` | 3 | **3** | 4.5 |
| `sep` | — | không đòi (trang trí) | 3 |
| `*-tint`, `accent-tint` (với nền) | — | không đòi | 3 |

| Luật | Cụ thể | Căn cứ |
|---|---|---|
| Không thêm bậc chữ dưới `muted` | Kiểu `tertiaryLabel`, placeholder nhạt: dưới 4.5:1 → không dùng cho chữ cần đọc. `secondaryLabel` iOS (rgba 60,60,67 / .6 trên trắng ≈ 3.4:1 — giá trị UIKit bản trước, chưa kiểm bản hiện hành): đo trước khi gán cho `muted` | WCAG 1.4.3 · A |
| Chữ nhỏ ≤ 13pt dùng màu tự chọn | Nhắm 7:1 (HIG), sàn 4.5:1 | HIG Dark Mode · C |
| Ghi tỉ lệ đạt cạnh token | Mỗi dòng `token.md` ghi tỉ lệ ở cả Sáng / Tối / hc; `scripts/do-tuong-phan.py` đo lại khi gói đổi | chương 13 |
| Tách 3 vai accent kiểu iOS | `systemBlue` (`#007AFF`) chỉ đạt 4.02:1 với chữ trắng → tách focus/icon (`accent`), nền nút chữ trắng ≥ 4.5:1 (`accent-fill`), chữ nhấn trên nền sáng ≥ 4.5:1 (`accent-text`) | `apple-design-skill` · C |
| Trộn alpha trước khi tính tương phản | Với nhãn bán trong suốt trên nền mờ/nhiều lớp, trộn alpha từng lớp từ trong ra ngoài (`a × fg + (1 − a) × bg`) xuống nền đặc rồi mới tính độ chói WCAG | WCAG 1.4.3 · A |

## 4. Tăng tương phản — bốn giá trị mỗi màu

Mỗi màu tự chọn có **4 giá trị: Sáng · Tối · Sáng-hc · Tối-hc** (HIG: biến thể Increase Contrast cho cả Sáng và Tối). Giá trị → `token.md` (cột Tương phản cao = Sáng-hc; § Tối tăng tương phản).

| Nền tảng | Bật hc khi | Cách nối |
|---|---|---|
| iOS | Cài đặt Tăng tương phản | Asset catalog ô "High Contrast" cho từng màu; SwiftUI `@Environment(\.colorSchemeContrast) == .increased`; UIKit `UIAccessibility.isDarkerSystemColorsEnabled` |
| Android 14+ | Thanh "Contrast" hệ thống | `UiModeManager.getContrast()` (API 34) → chọn scheme medium / high (M3 Theme Builder xuất sẵn) |
| Flutter | iOS: `MediaQuery.highContrastOf(context)` (chỉ iOS báo) | `MaterialApp(highContrastTheme:, highContrastDarkTheme:)`; Android 14 cần đọc qua kênh nền tảng |
| React Native | `AccessibilityInfo` (iOS: `isDarkerSystemColorsEnabled`) | theme hc trong provider |

| Luật | Cụ thể | Căn cứ |
|---|---|---|
| hc là bộ giá trị, không thiết kế riêng | Cùng bố cục; chữ theo cột hc §3, `sep` và `field-edge` đậm, viền thay bóng, **không kính** (`glass` = nền đặc) | HIG + M3 · C; chương 08 |
| Kiểm 4 tổ hợp | Tối + Tăng tương phản + Giảm trong suốt — riêng và cùng lúc | HIG Color · C |
| API trên | Đọc từ tài liệu API, **chưa chạy thử** trên máy — kiểm trên thiết bị khi làm | E |

## 5. Dynamic color (Android 12+)

| Luật | Cụ thể | Căn cứ |
|---|---|---|
| Bật dynamic color là **quyết định gói** | Bật = scheme lấy từ hình nền máy, **mất màu thương hiệu** ở `primary`. Mặc định lõi: tắt, dùng scheme của gói; app tiện ích cá nhân được bật | developer.android.com M3 · C |
| Bật thì vẫn có scheme dự phòng | Android < 12 và iOS dùng scheme gói Sáng / Tối / hc | M3 · C |
| Màu nghĩa không theo hình nền | `danger-*`, `success-*`, `warning-*`, `notify-dot` giữ cố định (hoặc chỉ "harmonize" nhẹ sắc về phía `primary`), không lấy từ scheme động | M3 custom colors · C |
| Flutter | Gói `dynamic_color` (`DynamicColorBuilder`) → nhận `lightDynamic` / `darkDynamic`, null thì dùng scheme gói | E (chưa chạy thử) |

## 6. Mù màu

| Luật | Cụ thể | Căn cứ |
|---|---|---|
| Hai trạng thái đối nghĩa khác **độ sáng** | Lục ↔ đỏ (vd #16A34A ↔ #DC2626) sau mô phỏng deutan gần trùng (ΔE 0.05, tỉ lệ độ chói 1.14) → khác độ sáng ≥ 1.5:1 với nhau **hoặc** luôn kèm icon + chữ (lõi đã bắt kèm) | WCAG 1.4.1 · A; Machado 2009 (đo) · E |
| Không dùng lam ↔ tím cho hai nghĩa khác nhau | #2563EB ↔ #7C3AED với mù lục: ΔE 0.004 (trùng) | số đo · E |
| `tone-*` phân biệt được bằng độ sáng | Đã có ở chương 13 quyết định #7 | — |

## 7. Màu theo ngành

Bảng "hướng màu theo ngành" (10 ngành, màu gốc + tương phản đo + màu sửa cùng sắc) ở `uiux-web/references/13-goi-thuong-hieu.md` § Hướng màu theo ngành — không chép lại. Tóm luật:

- Là **quy ước**, không có nghiên cứu có đo gắn mã màu với ngành phần mềm; chỉ là điểm xuất phát khi chưa có logo; logo thắng.
- Mỗi màu của bộ ngành xếp loại bằng số đo: nền nút chữ trắng (≥ 4.5) · chữ (≥ 4.5) · chỉ icon / chấm (≥ 3). Không đạt → sửa cùng sắc đậm hơn (cam #EA580C → #C2410C, lam trời #0284C7 → #0369A1, hồng #EC4899 → #BE185D, lục #16A34A → #15803D, cam #D97706 → #B45309).
- Lục / cam sáng làm nhấn (≈ 3.2–3.3:1) chỉ là dấu / icon; nhãn chữ dùng cặp `*-tint` / `*-ink`.

## 8. Bề mặt cố định tối

Các màn / khối luôn tối ngay cả khi app đang ở chế độ Sáng: xem ảnh toàn màn (`MediaGallery`), trình phát video (`VideoPlayer`), máy ảnh / quét mã (`ScanView`), khối mã nguồn, màn cuộc gọi đang diễn ra.

| Luật | Cụ thể | Căn cứ |
|---|---|---|
| Dùng bộ token Tối khoanh vùng, không hex rời | Bọc vùng con bằng theme Tối (`Theme(data: darkTheme)` / `.preferredColorScheme(.dark)` / `MaterialTheme(colorScheme = darkColors)`) thay vì tự ghi `#000` / `#fff` rải rác | HIG Dark Mode + M3 · C |
| Tương phản trên lớp tối / media | Chữ và điều khiển trên nền tối / lớp phủ `scrim` giữ đủ ≥ 4.5:1 (chữ) và ≥ 3:1 (nút, chấm, chỉ báo); kiểm cả chế độ Tương phản cao (`Tối-hc`) | WCAG 1.4.3 / 1.4.11 · A |

## Soát nhanh

- Màn chỉ đọc vai; màu hệ thống iOS không làm chữ nhỏ.
- Bậc chọn theo số đo; `fromSeed` dùng Fidelity (hoặc khai token tay), không TonalSpot.
- Ngưỡng theo vai: `ink` 7, `muted` 4.5, `on-accent` ≥ 4.5 (khuyên 7), `field-edge` 3.
- 4 giá trị mỗi màu; hc nối vào Tăng tương phản iOS / Contrast Android 14; hc không kính.
- Dynamic color là quyết định gói; màu nghĩa không theo hình nền.
- Lục ↔ đỏ khác độ sáng hoặc kèm icon + chữ; lam ↔ tím không gánh hai nghĩa.
- Màu ngành: quy ước, đo trước khi dùng, logo thắng.
