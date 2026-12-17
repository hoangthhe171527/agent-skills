# Phụ lục — đối chiếu vai màu, thang bậc, dựng bảng màu từ một màu seed

Mục đích: tra cứu cho 06 §1, §4, §7 — tên vai ở các hệ lớn, thang bậc của từng hệ, quy trình dựng bảng màu từ màu thương hiệu, bẫy của thư viện.
Đọc khi: ánh xạ token lõi sang M3 / Ant / Carbon / HIG / shadcn, dựng gói từ logo, dự án đang dùng antd hoặc `ColorScheme.fromSeed`, kiểm vì sao "bậc 600" không đạt.

Mọi tỉ lệ trong file là **số đo** trên `#FFFFFF` (hoặc nền ghi rõ) bằng công thức WCAG 2; hex chỉ là **ví dụ** đo, không phải giá trị lõi. Luật nằm ở 06; file này không đặt luật mới.

## 1. Đối chiếu vai màu

| Lõi web | Mobile | M3 | Ant (map token) | Carbon | HIG iOS | shadcn |
|---|---|---|---|---|---|---|
| `bg` | `canvas` | `surface` / `background` | `colorBgLayout` | `$background` | `systemBackground` / `systemGroupedBackground` | `--background` |
| `surface-1` | `card` | `surface-container-low…` | `colorBgContainer` | `$layer-01` | `secondarySystem(Grouped)Background` | `--card` |
| `surface-2` / `-3` | `sheet` | `surface-container-high` / `-highest` | `colorBgElevated` | `$layer-02` / `03` | `tertiary…`; Tối: bộ *elevated* | `--popover` |
| `fill` | `fill` | `surface-container-highest` / `surface-variant` | `colorFill*` | `$field-01` | `systemFill` | `--muted`, `--secondary` |
| `ink` | `ink` | `on-surface` (đích 7:1) | `colorText` | `$text-primary` | `label` | `--foreground` |
| `ink-muted` | `muted` | `on-surface-variant` (đích 4.5:1) | `colorTextSecondary` | `$text-secondary` | `secondaryLabel` | `--muted-foreground` |
| *(cố ý không có)* | — | — | `colorTextTertiary` (3.36:1) | `$text-helper`, `$text-placeholder` | `tertiaryLabel` | — |
| `ink-disabled` | — | `on-surface` 38% | `colorTextQuaternary` | `$text-disabled` | `quaternaryLabel` | — |
| `line` | `sep` | `outline-variant` (đích 1:1) | `colorBorderSecondary` | `$border-subtle-*` | `separator` | `--border` |
| `line-strong` | `field-edge` | `outline` (đích 3:1) | `colorBorder` (1.41:1 — §5) | `$border-strong-*` | — | `--input` |
| `action` | `accent` | `primary` | `colorPrimary` (bậc 6) | `$interactive`, `$button-primary`, `$link-primary` | `tint` / `accentColor` | `--primary` |
| `action-hover` | — | state layer 8% | `colorPrimaryHover` (bậc 5 — **sáng hơn**) | nửa bậc **đậm hơn** | hệ thống | — |
| `action-ink` | `on-accent` | `on-primary` (đích 7:1) | `colorTextLightSolid` | `$text-on-color` | — | `--primary-foreground` |
| `action-tint` / `action-tint-ink` | `accent-tint` / `accent-ink` | `primary-container` / `on-primary-container` | `colorPrimaryBg` / `colorPrimaryText` | `$highlight` | — | — |
| `selected` | `ink` (gói: `accent`) | `secondary-container` | `controlItemBgActive` | `$layer-selected-*` | lựa chọn hệ thống | `--accent` ⚠ (shadcn dùng cho hover) |
| `focus` | `focus` | (thành phần tự vẽ) | `controlOutline` | `$focus` + `$focus-inset` | `keyboardFocusIndicatorColor` (macOS) | `--ring` |
| `danger` · `-tint` · `-ink` | `danger-tint` / `-ink` | `error` · `error-container` · `on-error-container` | `colorError` · `colorErrorBg` · `colorErrorText` | `$support-error` · — · `$text-error` | `systemRed` | `--destructive` |
| `success` / `warning` / `info` (+ `-tint` / `-ink`) | `success-*`, `warning-*` | **không có** (chỉ error; tự thêm "custom color") | `colorSuccess/Warning/Info` + `Bg` / `Text` | `$support-*` (+ `-inverse`) | `systemGreen` / `Orange` / `Blue` | không có |
| `inverse-surface` / `inverse-ink` / `inverse-action` | `inverse-*` | `inverse-surface` / `inverse-on-surface` / `inverse-primary` | `colorBgSpotlight` | `$background-inverse` / `$text-inverse` / `$link-inverse` | — | — |
| `link-visited` | — | — | — | `$link-visited` | — | — |
| `data-1…8` | — | — | AntV | 14 màu phân loại | — | `--chart-1…5` |
| `scrim` | `scrim` | `scrim` | `colorBgMask` | `$overlay` | — | — |
| *(cố ý không có)* `secondary`, `tertiary` | — | `secondary`, `tertiary` | — | — | — | `--secondary` (= nền xám) |

Ghi chú: lõi không có `secondary` / `tertiary` (qđ 12: một màu nhấn) — việc của chúng do `selected` / `fill` / `action-tint` gánh; gói [mkt] "Đủ bảng" mới thêm `accent-2`. Nhãn phân loại không nghĩa (tag, loại) dùng bộ sắc riêng như mobile `tone-*` (Atlassian "accent"), không dùng màu trạng thái.

## 2. Thang bậc của các hệ

| Hệ | Bậc | Cách sinh | Cân độ sáng theo bậc? |
|---|---|---|---|
| Ant | 1–10, **6 = seed** | HSV: 5 bậc sáng (V +0.05, S −0.16, hue ±2°/bậc), 4 bậc tối (V −0.15, S +0.05) | **Không** — phụ thuộc seed |
| Tailwind | 50–950 | vẽ tay; v4 viết OKLCH | **Không**: blue-600 5.17, green-600 3.30 |
| M3 | tone 0–100 | HCT: giữ hue + chroma, tone = L* | **Có**: T40 6.44 ✓, T50 4.46 ✗ |
| Carbon | 10–100 (+ nửa bậc hover) | vẽ tay, đồng bộ độ sáng giữa các sắc | **Có**: bậc 60 ≈ 5.0:1 mọi sắc, bậc 50 ≈ 3.3:1 |
| Spectrum | 100–1600 | đặt tỉ lệ tương phản đích cho từng bậc | **Có** (sinh từ tương phản) |

Bậc đạt 4.5:1 với trắng, đo trên một sắc: **thang cân độ sáng** → theo số bậc (M3 ≤ T40, Carbon ≥ 60). **Thang không cân** → đo từng sắc:

| Sắc (Tailwind) | 600 trên trắng | 700 trên trắng | Bậc dùng làm nền nút chữ trắng / chữ |
|---|---|---|---|
| blue · indigo · violet · teal | ≥ 4.5 ✓ | ✓ | 600 |
| red | 4.83 ✓ (vừa sát) | 6.47 | 600 nút; chữ lỗi nhỏ 700 |
| green | 3.30 ✗ | 5.02 ✓ | **700** |
| amber / orange | 3.19 / 3.56 ✗ | 5.02 / 5.18 ✓ | **700** |
| sky | 4.10 ✗ | 5.93 ✓ | **700** |
| pink | 4.60 ✓ (sát; 500 chỉ 3.53) | 6.04 | 600 nút; chữ 700 |

Bậc theo vai (Sáng):

| Vai | Ant | Tailwind | M3 tone | Carbon |
|---|---|---|---|---|
| `-tint` | 1 | 50 | 90–95 | 10 |
| viền nhạt | 3 | 200 | outline-variant ≈ 80 | 20–30 |
| viền control 3:1 | (không đạt) | 400–500 (đo) | outline 50 | 50–60 |
| `action` | 6 (đo!) | 600 (đo!) | 40 | 60 |
| `action-hover` | 5 (sáng hơn) | 700 | state layer | 70 (đậm hơn) |
| `-ink` / `action-tint-ink` | 9 | 700–800 | 10–30 | 70–80 |

Cặp tint / ink đã đo: green-700 / green-50 4.79 · green-800 / green-100 6.49 · amber-700 / amber-50 4.84 · amber-800 / amber-100 6.37 · red-700 / red-50 5.91 · blue-700 / blue-50 6.16 · teal-700 / teal-50 5.25 · violet-700 / violet-50 6.48. **Trượt**: green-600 / green-50 3.15 · amber-600 / amber-50 3.07 · red-600 / red-50 4.41.

**Thang thử cho seed `#2563EB`** (tỉ lệ với trắng):

| Bậc | Ant `generate` | tỉ lệ | Tailwind blue | tỉ lệ | M3 tone | tỉ lệ |
|---|---|---|---|---|---|---|
| 1 / 50 / T95 | #F0F7FF | 1.08 | #EFF6FF | 1.09 | #EEF0FF | 1.13 |
| 3 / 200 / T80 | #A3C9FF | 1.70 | #BFDBFE | 1.42 | #B4C5FF | 1.70 |
| 5 / 400 / T60 | #4F8AF7 | 3.33 | #60A5FA | 2.54 | #618BFF | 3.16 |
| 6 / 500 / T50 | **#2563EB** | **5.17** ✓ | #3B82F6 | 3.68 | #346EF6 | 4.46 ✗ |
| 7 / 600 / T40 | #1647C4 | 7.69 | **#2563EB** | **5.17** ✓ | **#0053DB** | **6.44** ✓ |
| 8 / 700 / T30 | #092F9E | 10.98 | #1D4ED8 | 6.70 | #003EA8 | 9.31 |
| 9 / 800 / T20 | #011B78 | 14.69 | #1E40AF | 8.72 | #002A78 | 13.11 |

Cùng một màu nằm ở "bậc 6" của Ant nhưng "bậc 600" của Tailwind — tên bậc không mang nghĩa tương phản.

## 3. Dựng bảng màu từ một màu seed

| # | Bước | Ra |
|---|---|---|
| 1 | **Đo seed**: OKLCH (hoặc HCT) + tỉ lệ với trắng và đen | ví dụ `#2563EB`: 5.17 với trắng → làm được nền nút chữ trắng |
| 2 | **Sinh thang một sắc**: OKLCH 11 bậc (06 §7), hoặc Ant `generate`, hoặc M3 TonalPalette. Ghi tỉ lệ cạnh **mỗi** bậc | bảng bậc + tỉ lệ |
| 3 | **Gán vai theo số đo**: `action` = bậc đầu tiên ≥ 4.5:1 với `action-ink` **và** ≥ 3:1 với `bg`; `action-hover` = bậc kế **đậm hơn**; `action-tint` ≈ tone 95; `action-tint-ink` = bậc ≥ 4.5:1 trên tint (khuyên ≥ 7) | 4 token `action*` |
| 4 | **Giữ màu thương hiệu**: dùng OKLCH / Ant (seed nằm nguyên trong thang) hoặc M3 **Fidelity / Content**. **Không** dùng M3 TonalSpot (mặc định Android, `ColorScheme.fromSeed`): hạ chroma về 36 → `#2563EB` thành `primary #4B5C92`. Fidelity: `primaryContainer` = đúng `#2563EB`, `primary` = T40 `#004AC6` (7.13) | sắc logo còn nguyên |
| 5 | **Xám**: chroma 0 (lõi) hoặc pha hue seed ≤ 0.01 (gói; M3 pha chroma 6–8) | thang xám |
| 6 | **Kiểm đụng nghĩa**: seed vùng đỏ (≈ 0–30°), lục (≈ 120–160°), vàng / cam (≈ 40–90°) → đẩy hue trạng thái hoặc dùng mực làm `action` (13 §Lập gói bước 3) | ghi quyết định |
| 7 | **Kiểm mù màu** cặp phải phân biệt (`action` ↔ `danger`, `success` ↔ `danger`, `data-*` kề) bằng mô phỏng deutan; trùng → phân biệt bằng độ sáng + hình (06 §3) | bảng ΔE |
| 8 | **Sinh Tối** (06 §8) và **hc** (06 §8b) từ cùng thang; ghi 4 cột vào `token.md` / `DESIGN.md` | Sáng · Tối · Sáng-hc · Tối-hc |

Flutter ≥ 3.22: `ColorScheme.fromSeed(seedColor: …, dynamicSchemeVariant: DynamicSchemeVariant.fidelity, contrastLevel: 0 | 0.5 | 1)`. Ánh xạ token → `ColorScheme`: `phu-luc-token-dtcg.md` §4.

## 4. Đích tương phản theo vai của M3 (mã `ContrastCurve`)

Mức −1 / **0 (chuẩn)** / 0.5 (vừa) / 1 (cao):

| Vai M3 | ≈ lõi | −1 | 0 | 0.5 | 1 |
|---|---|---|---|---|---|
| `on-surface` | `ink` | 4.5 | **7** | 11 | 21 |
| `on-surface-variant` | `ink-muted` | 3 | **4.5** | 7 | 11 |
| `primary` / `error` trên nền | `action`, `danger` | 3 | **4.5** | 7 | 7 |
| `on-primary` | `action-ink` | 4.5 | **7** | 11 | 21 |
| `on-*-container` | `action-tint-ink`, `*-ink` | 3 | **4.5** | 7 | 11 |
| `outline` | `line-strong` | 1.5 | **3** | 4.5 | 7 |
| `outline-variant` | `line` | 1 | **1** | 3 | 4.5 |
| `*-container` với nền | `*-tint` | 1 | **1** | 3 | 4.5 |

Lõi lấy cột 0 làm Chuẩn, WCAG làm Sàn, cột 0.5 làm đích theme `hc` (06 §4, §8b).

## 5. Bẫy của thư viện (đo)

| Thư viện | Chỗ | Số đo | Gói phải làm |
|---|---|---|---|
| antd | `colorBorder` mặc định | 1.41:1 | đè ≥ 3:1 (viền ô nhập trượt 1.4.11) |
| antd | `colorTextTertiary` (α .45), placeholder | 3.36:1 | đè ≥ 4.5:1 hoặc dùng `colorTextSecondary` (7.0) |
| antd | `colorPrimary` mặc định `#1677FF`; `colorPrimaryText` = bậc 6 = seed | 4.10:1 | seed đạt 4.5:1, hoặc `action` = bậc 7 (6.16) |
| antd | success `#52C41A` · warning `#FAAD14` · error `#FF4D4F` | 2.27 · 1.90 · 3.27 | chỉ icon / viền; chữ dùng bậc 8–9 |
| antd | hover = bậc 5 (sáng hơn) | sinh từ `#2563EB`: 3.33 | đổi hover sang bậc 7 |
| antd Tối | thang tối trộn với nền `#141414`: bậc 6 | 2.89:1 | `action` Tối = bậc 7–8 (bậc 7: 4.69) |
| M3 / Flutter | `ColorScheme.fromSeed` mặc định TonalSpot | chroma 69.6 → 36 | `dynamicSchemeVariant: fidelity` khi giữ thương hiệu |
| iOS | màu hệ thống làm chữ nhỏ trên trắng: systemBlue (`#007AFF`) · Red · Green | 4.02 · 3.55 · 2.22 | tách **3 vai accent**: focus/icon (`#007AFF`), nền nút chữ trắng ≥ 4.5:1 (`#0071EC`), chữ nhấn trên sáng/tint ≥ 4.5:1 (`#0062CE` — HIG khuyên 7:1) |
| Carbon | vàng 30 `$support-warning` | 1.68:1 | chỉ icon / nền với chữ đen (Carbon cũng quy định vậy) |

> **Đo màu bán trong suốt trên nền mờ / nhiều lớp**: trộn alpha từng lớp từ trong ra ngoài (`a × fg + (1 − a) × bg`) xuống nền đặc trước khi tuyến tính hoá tính độ chói WCAG (lõi web vẫn cấm alpha trên chữ — `06 §4`; công thức này dùng khi kiểm tương phản trên nền kính/lớp phủ).

## 6. Mù màu — số đo mẫu

Mô phỏng Machado 2009 mức 1, khoảng cách OKLab (< ~0.05 coi như trùng — ngưỡng tự ước, E):

| Cặp (ví dụ) | Thường | Deutan | Tỉ lệ độ chói với nhau |
|---|---|---|---|
| lam `#2563EB` ↔ tím `#7C3AED` | 0.124 | **0.004** | ≈ 1.1 |
| lục `#16A34A` ↔ đỏ `#DC2626` | 0.341 | **0.050** | 1.14 |
| lục ↔ cam `#D97706` | — | 0.080 | — |
| lam ↔ lục lam `#0F766E` | — | 0.202 | — |

→ lam + tím không làm hai nghĩa khác nhau; lục + đỏ phải khác độ sáng hoặc luôn kèm icon + chữ (06 §3).

## Soát nhanh

- Dựng thang từ seed giữ thương hiệu (OKLCH / Ant / M3 Fidelity), không TonalSpot (§3).
- Gán bậc cho vai theo tỉ lệ đo được, không theo chỉ số bậc; chạy `scripts/do-tuong-phan.mjs` trên `DESIGN.md` / CSS (06 §4).
- Dùng antd / thư viện có sẵn: đè các token mặc định trượt ngưỡng (§5).
- Lục ↔ đỏ, lam ↔ tím: khác độ sáng hoặc luôn kèm icon + chữ (§6, 06 §3).
