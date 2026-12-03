# Tài liệu: hệ màu chuẩn & hệ icon

> Người nghiên cứu: phạm vi "Hệ màu chuẩn + hệ icon + định dạng token + icon theo nghiệp vụ + hướng màu theo ngành" cho `uiux-web` và `uiux-app-mobile` — đọc ngày 27/11/2026.
> Bậc bằng chứng theo `_quyet-dinh-gop.md`: **A** WCAG / W3C · **B** nghiên cứu có đo · **C** hướng dẫn chính thức một design system · **D** quy ước ≥ 3 hệ · **E** một nguồn / ý kiến / số tự đo.
> Đã đọc để không lặp: `uiux-web/references/06-mau-token.md`, `token.md`, `phu-luc-shadcn-tailwind.md`, `04-thanh-phan.md` §1 (dòng icon); `uiux-app-mobile/references/token.md`, `08-tro-nang.md`, `10-nen-tang.md`; `nghien-cuu/_quyet-dinh-gop.md` (qđ 12–14); `nghien-cuu/tl-tro-nang.md`.
> Nguồn đọc trực tiếp: mã nguồn `@ant-design/colors` 7.2.0 + antd `components/theme/themes/*` (GitHub master), `@material/material-color-utilities` 0.3.0 (chạy thật), Apple HIG qua JSON DocC (`developer.apple.com/tutorials/data/design/human-interface-guidelines/<trang>.json` — trang HTML render JS), Carbon (color overview, tokens, data-viz palettes, icons usage), Atlassian color, Fluent 2 color, Spectrum color system, developer.android.com (Compose M3), Google Fonts Material Symbols, lucide.dev + `lucide-static` 1.82.0 (unpkg), Material Symbols codepoints (repo `google/material-design-icons`), designtokens.org (2025.10), MDN, Tailwind v4, Style Dictionary.
> Không đọc được: m3.material.io (mọi trang render JS, kể cả blog "science of color") → thay bằng mã nguồn material-color-utilities + developer.android.com. Script tính: `scratchpad/scripts/mau.mjs`, `nganh.cjs`, `icon.cjs` (không lưu trong skill).

## Tóm tắt (cái gì mới so với chương hiện có)

Chương 06 / `token.md` đã có: 4 nghĩa màu, cặp tint / ink, tương phản 4.5 / 3, token 3 lớp, OKLCH 11 bậc, nền tối suy ra, `data-1…8`, `color-scheme`. Mobile `token.md` đã có `accent` / `accent-fill` / `accent-tint` / `accent-ink`, `tone-*`, giao diện hc. **Mới trong tài liệu này:**

1. **Đích tương phản theo vai trò của M3 lấy từ mã nguồn** (`ContrastCurve`): ở mức chuẩn `on-surface` 7:1, `on-surface-variant` 4.5:1, `primary` trên nền 4.5:1, `outline` 3:1, `outline-variant` 1:1 (trang trí), `*-container` so với nền 1:1 (không đòi), `on-*-container` 4.5:1. Khớp thẳng `ink` / `ink-muted` / `line-strong` / `line` của lõi → có căn cứ C cho các ngưỡng lõi đang ghi "E".
2. **Ba mức tương phản M3 (0 / 0.5 / 1)** = chuẩn / vừa / cao, tăng lần lượt lên 7 / 11 / 21 cho chữ chính — mẫu để lõi định nghĩa theme `hc` cho web (web lõi mới chỉ nhắc "(· high-contrast)").
3. **Thuật toán Ant tái hiện được** (HSV: hue ±2°/bậc, S −0.16 / +0.05, V +0.05 / −0.15, bậc 6 = seed) và **Ant không bảo đảm tương phản**: `colorPrimaryText` = bậc 6 = chính seed; `#1677FF` mặc định chỉ 4.10:1 trên trắng; `colorTextTertiary` (α .45) 3.36:1, success `#52C41A` 2.27:1, warning `#FAAD14` 1.90:1. → luật mới: **chọn bậc theo số đo, không theo chỉ số bậc**.
4. **Carbon chuẩn hoá độ sáng theo bậc**: mọi sắc ở bậc 60 ≈ 5.0:1 trên trắng (blue / gray / green / red 60 đều 5.00–5.02), bậc 50 ≈ 3.3:1. Tailwind thì không (blue-600 5.17 nhưng green-600 3.30) → luật "bậc 600 đạt 4.5:1" của lõi (06 §7) **chỉ đúng với sắc lam / tím / lục lam đậm**, sai với lục / vàng / cam.
5. **M3 TonalSpot làm nhạt màu thương hiệu**: seed `#2563EB` → `primary` `#4B5C92` (chroma 36). Muốn giữ đúng màu thương hiệu phải dùng biến thể **Fidelity / Content** (`primaryContainer` = đúng `#2563EB`). Ảnh hưởng trực tiếp app Flutter dùng `ColorScheme.fromSeed`.
6. **Vai trò lõi web còn thiếu**: `action-tint` / `action-tint-ink` (M3 primary-container; mobile đã có `accent-tint`), cặp **inverse** (toast / tooltip / snackbar), `link-visited`, `focus-inset` (vòng kép trên nền màu), màu nhấn **không nghĩa** cho nhãn phân loại (Atlassian accent; mobile đã có `tone-*`).
7. **Bảng LMS mẫu**: Success `#16A34A` (3.30) và Warning `#D97706` (3.19) **không** làm được nền nút chữ trắng / chữ thường; **Primary `#2563EB` và Accent `#7C3AED` gần như trùng với người mù màu lục (deuteranopia, ΔE_OK 0.004)** — không được dùng hai màu này cho hai nghĩa khác nhau.
8. **HIG**: tối thiểu 4.5:1, **"strive for 7:1" cho màu tự chọn, nhất là chữ nhỏ**; mỗi màu tự chọn phải có 4 biến thể (Sáng, Tối, Sáng tăng tương phản, Tối tăng tương phản). Màu hệ thống iOS mặc định **không** đạt 4.5:1 làm chữ nhỏ trên trắng (systemBlue 4.02, systemRed 3.55, systemGreen 2.22).
9. **Icon**: chưa có chương icon. Mới: bảng so sánh 7 bộ; Lucide 2px/24/bo 2/khe 2; **Carbon đòi icon 4.5:1** (gắt hơn WCAG 3:1); Material Symbols 4 trục (FILL / wght / GRAD / opsz); SF Symbols 4 rendering mode, 9 weight, 3 scale, **cấm dùng trong logo / icon app**; **Lucide 1.x đổi tên** (`trash-2` → `trash`, `triangle-alert` → `triangle-exclamation-point`… tên cũ còn là alias).
10. **Token file**: DTCG có **bản ổn định đầu tiên 2025.10** (Format + Color + Resolver); màu là object `{colorSpace, components, alpha, hex}`, theme Sáng / Tối đi qua **Resolver** (`modifiers.theme.contexts`). Style Dictionary v4 đọc DTCG nhưng **chưa đủ 2025.10**.
11. **Hướng màu theo ngành** người dùng dán: là **quy ước**, bằng chứng nghiên cứu chỉ ở mức liên tưởng chung (lam ↔ năng lực, đỏ ↔ hứng khởi); 6/10 bộ có ít nhất một màu chính / phụ không làm được nền nút chữ trắng.

---

## A. Hệ màu

### 1. Phân loại vai trò màu — đối chiếu

| Lõi (web) | Mobile lõi | M3 | Ant (map token) | Carbon | Atlassian | HIG iOS | shadcn |
|---|---|---|---|---|---|---|---|
| `bg` | `canvas` | `surface` / `background` (T98 · T6) | `colorBgLayout` | `$background` | `elevation.surface` | `systemBackground` / `systemGroupedBackground` | `--background` |
| `surface-1` | `card` | `surface-container-low…` | `colorBgContainer` | `$layer-01` | `elevation.surface.raised` | `secondarySystem(Grouped)Background` | `--card` |
| `surface-2/3` | `sheet` | `surface-container-high/-highest` | `colorBgElevated` | `$layer-02/03` | `elevation.surface.overlay` | `tertiary…`; Tối: bộ *elevated* | `--popover` |
| `fill` | `fill` | `surface-container-highest` / `surface-variant` | `colorFill*` (α .15/.06/.04) | `$field-01`, `$layer-accent-01` | `color.background.neutral` | `systemFill` | `--muted`, `--secondary` |
| `ink` | `ink` | `on-surface` (đích 7:1) | `colorText` (α .88) | `$text-primary` | `color.text` | `label` | `--foreground` |
| `ink-muted` | `muted` | `on-surface-variant` (đích 4.5:1) | `colorTextSecondary` (α .65 = 7.0:1) | `$text-secondary` | `color.text.subtle` | `secondaryLabel` | `--muted-foreground` |
| *(không có — cố ý)* | — | — | `colorTextTertiary` α .45 = **3.36:1** | `$text-helper`, `$text-placeholder` (α .4) | `color.text.subtlest` | `tertiaryLabel`, `placeholderText` | — |
| `ink-disabled` | — | `on-surface` 38% | `colorTextQuaternary` α .25 | `$text-disabled` | `color.text.disabled` | `quaternaryLabel` | — |
| `line` | `sep` | `outline-variant` (đích 1:1, trang trí) | `colorBorderSecondary` | `$border-subtle-*` | `color.border` | `separator` | `--border` |
| `line-strong` | `field-edge` | `outline` (đích 3:1) | `colorBorder` (#D9D9D9 = 1.41:1!) | `$border-strong-*` (3:1) | `color.border.bold` *(tên theo trang all-tokens)* | — | `--input` |
| `action` | `accent` | `primary` | `colorPrimary` (bậc 6) | `$interactive`, `$button-primary`, `$link-primary` | `color.background.brand.bold`, `color.link` | `tint` / `accentColor`, `link` | `--primary` |
| `action-hover` | — | state layer 8% | `colorPrimaryHover` (bậc 5 — **sáng hơn**) | hover nửa bậc (đậm hơn ở ≥ 60) | `….hovered` | hệ thống | — |
| `action-ink` | `on-accent` | `on-primary` (đích 7:1) | `colorTextLightSolid` | `$text-on-color`, `$icon-on-color` | `color.text.inverse` | — | `--primary-foreground` |
| **thiếu** `action-tint` / `-tint-ink` | `accent-tint` / `accent-ink` | `primary-container` / `on-primary-container` | `colorPrimaryBg` / `colorPrimaryText` | `$highlight` | `color.background.brand.subtlest` *(chưa kiểm)* | — | — |
| `selected` | (ink / accent) | `secondary-container` (chỉ báo thanh điều hướng) | `controlItemBgActive` (= `colorPrimaryBg`) | `$layer-selected-*`, `$background-selected` | `color.background.selected` | lựa chọn hệ thống | `--accent` ⚠ |
| `focus` | `focus` | (thành phần tự vẽ) | `controlOutline` | `$focus` + **`$focus-inset`** | `color.border.focused` | `keyboardFocusIndicatorColor` (macOS) | `--ring` |
| `danger` · `-tint` · `-ink` | `danger-tint/-ink` | `error` · `error-container` · `on-error-container` | `colorError` · `colorErrorBg` · `colorErrorText` | `$support-error` · — · `$text-error` | `color.*.danger(.bold)` | `systemRed` | `--destructive` |
| `success/warning/info` | `*-tint/-ink` | **không có** (chỉ error) | `colorSuccess/Warning/Info` + `Bg/Text` | `$support-success/warning/info` + `-inverse`, `caution-major/minor` | `success`, `warning`, `information`, **`discovery`** | `systemGreen/Orange/Blue` | không có |
| `data-1…8` | — | không có | AntV | 14 màu phân loại | chart tokens | — | `--chart-1…5` |
| `scrim` | `scrim` | `scrim` (T0) | `colorBgMask` | `$overlay` (α .6) | `color.blanket` | — | — |
| **thiếu** inverse | — | `inverse-surface` / `inverse-on-surface` / `inverse-primary` | `colorBgSpotlight` | `$background-inverse`, `$text-inverse`, `$link-inverse`, `$support-*-inverse` | `color.*.inverse` | — | — |
| **thiếu** `link-visited` | — | — | — | `$link-visited` (#8a3ffc) | *(chưa kiểm)* | — | — |
| **thiếu** nhấn không nghĩa | `tone-*-bg/-fg` | `tertiary` (một màu) | 12 preset (`blue-1…10`…) | — | **accent** 10 sắc: "đổi màu này lấy màu kia, trải nghiệm không đổi" | — | — |
| *(cố ý không có)* `secondary`, `tertiary` | — | `secondary`, `tertiary` (+ container, fixed) | — | — | — | — | `--secondary` (= nền xám) |

Nguồn: mã `material_dynamic_colors.js` (material-color-utilities 0.3.0); antd `themes/shared/genColorMapToken.ts`, `themes/default/colors.ts`; https://carbondesignsystem.com/elements/color/tokens/ ; https://atlassian.design/foundations/color ; HIG Color (iOS table) ; shadcn ánh xạ đã có ở `phu-luc-shadcn-tailwind.md`.

Nhận xét:
- Lõi web **đúng khi không có** `secondary` / `tertiary` (qđ 12: một màu nhấn). M3 / developer.android.com cũng nói secondary cho "less prominent components such as filter chips" — lõi đã gánh việc đó bằng `selected` / `fill`. Gói [mkt] "Đủ bảng" mới cần `accent-2`.
- **`action-tint`** là chỗ thiếu thật ở web: nhãn màu nhấn, nút phụ tông màu, nền chip "đã chọn" kiểu M3 đang phải mượn `selected`. Mobile đã có → đồng bộ tên (`action-tint` / `action-tint-ink` ↔ `accent-tint` / `accent-ink`).
- **Inverse**: toast / tooltip / snackbar nền tối trên trang sáng cần `surface-inverse`, `ink-inverse`, `action-inverse` (link trong toast). Carbon có đủ bộ `-inverse` cho cả trạng thái.
- **Tertiary text** (Ant α .45 = 3.36:1, Carbon placeholder α .4 ≈ 2.85:1) **dưới 4.5:1** → lõi đúng khi không có bậc này; ghi rõ "không thêm `ink-subtle` dưới 4.5:1".
- Ant `colorBorder` #D9D9D9 chỉ 1.41:1 → viền ô nhập Ant mặc định **không đạt 1.4.11**; nếu gói dùng antd phải đè `colorBorder`.
- HIG: "Avoid redefining the semantic meanings of dynamic system colors… don't use the separator color as a text color" = luật "mỗi nền có cặp chữ" của lõi, thêm nguồn C.

### 2. Thang bậc màu

| Hệ | Bậc | Cách sinh | Chuẩn hoá tương phản theo bậc? |
|---|---|---|---|
| Ant | 1–10, **6 = seed** | HSV: 5 bậc sáng (V +0.05, S −0.16, hue −2°/bậc với sắc 60–240°, ngược lại +2°; bậc 1 S kẹp 0.06–0.10) + 4 bậc tối (V −0.15, S +0.05, bậc 10 S +0.16) | Không — phụ thuộc seed |
| Tailwind | 50–950 (11) | tay, v4 viết OKLCH | Không (blue-600 5.17, green-600 3.30) |
| M3 | tone 0–100 (13 tông chuẩn + tông phụ cho surface: 4, 6, 12, 17, 22, 24, 87, 92, 94, 96, 98) | HCT: giữ hue + chroma, đổi tone = L* | **Có** (tone = L*): chênh 40 ≈ 3:1, chênh 50 ≈ 4.5:1 |
| Carbon | 10–100 (+ nửa bậc cho hover) | tay, đồng bộ độ sáng giữa các sắc | **Có**: bậc 60 ≈ 5.0:1, 50 ≈ 3.3:1 trên trắng (đo) |
| Spectrum | 100–1600 | Leonardo: đặt **tỉ lệ tương phản đích** cho từng bậc (1.06 → 19.5:1) | **Có** (sinh từ tương phản) |

Bậc theo vai trò (Sáng):

| Vai | Ant | Tailwind | M3 (tone) | Carbon |
|---|---|---|---|---|
| Nền nhạt (`-tint`) | 1 (`colorPrimaryBg`) | 50 | 90–95 (container) | 10 (`$highlight` = blue 20) |
| Hover nền nhạt | 2 | 100 | — (state layer) | nửa bậc |
| Viền nhạt | 3 (`…Border`) | 200 | outline-variant ≈ 80 (neutral) | 20–30 |
| Viền control 3:1 | — (Ant không đạt) | 400–500 | outline 50 | 50–60 |
| Nút đặc / `action` | 6 | 600 | 40 | 60 |
| Hover nút đặc | **5 (sáng hơn)** | 700 | state layer 8% | 70 (đậm hơn) |
| Nhấn / active | 7 | 800 | 12% | 80 |
| Chữ trên nền nhạt | 9 (= **6** trong map default!) | 700–800 | 10 (light, on-container) / 30 | 70–80 |

**Luật "bậc đạt 4.5:1"** (đo trên #FFFFFF):
- Thang theo độ sáng cảm nhận (M3 tone, Carbon grade, Spectrum) → luật theo **số bậc**: M3 tone ≤ 40 (T40 = 6.44, **T50 = 4.46 — trượt**), Carbon ≥ 60.
- Thang theo HSV / tay (Ant, Tailwind) → **bậc phải đo cho từng sắc**: Ant blue preset bậc 6 = 4.10 (trượt), bậc 7 = 6.16; Ant sinh từ `#2563EB` bậc 6 = 5.17; Tailwind lục / vàng / cam phải lên 700.
- Hover: Ant làm **sáng hơn** (bậc 5), Carbon / Fluent làm **đậm hơn** trên nền sáng (Fluent: Windows ngược lại). Lõi nên chọn một chiều và ghi lý do; đậm hơn giữ tương phản chữ trắng, sáng hơn có thể làm rớt dưới 4.5 (Ant gen bậc 5 = 3.33).

Nguồn: https://github.com/ant-design/ant-design-colors/blob/main/src/generate.ts ; https://carbondesignsystem.com/elements/color/overview/ ; https://spectrum.adobe.com/page/color-system/ ; https://github.com/material-foundation/material-color-utilities ; https://fluent2.microsoft.design/color

### 3. Dựng bảng màu từ một màu thương hiệu (seed)

Quy trình đề xuất (gộp M3 dynamic + Ant seed token + OKLCH của lõi):

1. **Đo seed**: HCT (H, C, T) và tương phản với trắng / đen. `#2563EB` = H 272, C 69.6, T 46 → đã ≥ 4.5:1 với trắng (5.17).
2. **Sinh thang** một sắc (OKLCH 11 bậc của lõi, hoặc M3 TonalPalette, hoặc Ant `generate`). Ghi tỉ lệ tương phản cạnh mỗi bậc.
3. **Gán vai theo số đo, không theo chỉ số**: `action` = bậc đầu tiên ≥ 4.5:1 với `action-ink` **và** ≥ 3:1 với `bg` (để làm được viền / icon); `action-hover` = một bậc đậm hơn; `action-tint` = bậc ≈ tone 95; `action-tint-ink` = bậc ≥ 7:1 trên tint (M3 on-container đích 4.5 chuẩn / 7 vừa).
4. **Giữ màu thương hiệu hay giữ hài hoà**: M3 TonalSpot (mặc định Android / `ColorScheme.fromSeed`) **hạ chroma về 36** → `#2563EB` thành `#4B5C92`. Muốn đúng màu logo: **Fidelity / Content** (`primaryContainer` = `#2563EB`, `primary` = T40 `#004AC6`). Flutter ≥ 3.22: `ColorScheme.fromSeed(seedColor:, dynamicSchemeVariant: DynamicSchemeVariant.fidelity, contrastLevel:)`.
5. **Neutral có ánh màu hay xám thuần**: M3 pha hue seed vào neutral (TonalSpot chroma 6, neutral-variant 8; Fidelity chroma/8) → `surface` `#FAF8FF`. Lõi web đang để chroma 0 (gói pha ≤ 0.01). Bằng chứng: chỉ C (M3) + E (Refactoring UI); quyết định gói.
6. **Kiểm đụng nghĩa**: seed thuộc vùng đỏ (≈ 0–30°), lục (≈ 120–160°), vàng / cam (≈ 40–90°) → đụng `danger` / `success` / `warning` (qđ 31). M3 giữ `error` cố định hue 25 bất kể seed (tone 40 / 80).
7. **Kiểm mù màu** cặp phải phân biệt (`action` ↔ `danger`, `success` ↔ `danger`, các `data-*` kề) bằng mô phỏng; nếu ΔE sau mô phỏng nhỏ → phân biệt bằng **độ sáng** + hình (xem §8).
8. **Sinh Tối** (§5) và **tương phản cao** (§7) từ cùng thang; ghi cả ba cột vào `token.md` / `DESIGN.md`.

Nguồn: https://developer.android.com/develop/ui/compose/designsystems/material3 (5 key colors, 13 tones, dynamic Android 12+) ; https://developer.android.com/codelabs/m3-design-theming ("Color match" thay tonal spot khi cần gần màu nhập) ; https://ant.design/docs/react/customize-theme (seed → map → alias) ; mã `scheme_tonal_spot.js`, `scheme_fidelity.js`.

### 4. Màu ngữ nghĩa

| Hệ | Lỗi | Thành công | Cảnh báo | Thông tin | Ghi chú |
|---|---|---|---|---|---|
| M3 | `error` T40 / T80, container T90 / T30 | — | — | — | chỉ có error; còn lại tự thêm "custom color" (harmonize) |
| Ant | `#ff4d4f` (3.27) | `#52c41a` (2.27) | `#faad14` (1.90) | `#1677ff` (4.10) | 10 bậc mỗi màu; `…Bg` = bậc 1, `…Border` = 3, `…Text` = 9 |
| Carbon | red 60 `#da1e28` (5.00) | green 50 `#24a148` (3.35) | yellow 30 `#f1c21b` (1.68) | blue 70 `#0043ce` (7.79) | vàng chỉ làm icon / nền với chữ đen; `caution-major` cam 40 |
| Atlassian | danger | success | warning (**`warning.inverse` cho chữ trên nền vàng đậm**) | information + **discovery** (tím: tính năng mới) | mỗi vai có subtlest → boldest |
| HIG | systemRed (3.55) | systemGreen (2.22) | systemOrange (2.20) | systemBlue (4.02) | dùng cho tint / icon; chữ nhỏ phải đậm hơn |
| Spectrum | negative | positive | notice | informative | vàng, cam, chartreuse, celery **luôn chữ đen** |

Quy ước chung (D): **sắc gốc** cho icon / viền / chấm (≥ 3:1), **nền nhạt bậc 1 / 50 / tone 90–95** + **chữ bậc 9 / 700–800 / tone 10–30** cho nhãn, **chữ đen trên nền vàng / cam / lục sáng**. Lõi đã có cặp tint / ink — mới chỉ là căn cứ thêm (Atlassian `warning.inverse`, Spectrum chữ đen, Carbon caution 2 mức) và **mức cảnh báo thứ hai** (`caution-major` cam vs `caution-minor` vàng) nếu ngành cần (y tế, vận hành kho).

### 5. Nền tối

| Hệ | Nền | Lớp nâng | Màu nhấn | Tương phản |
|---|---|---|---|---|
| M3 | `surface` T6 (`#121318` với seed lam) | `surface-container` T12 · high T17 · highest T22 (mức chuẩn; tăng ở mức vừa / cao) | `primary` T80, `on-primary` T20 | như Sáng (ContrastCurve) |
| Ant | `#141414` trộn; layout `#000` | container +8%, elevated +12% trắng | thang tối = **trộn seed với nền** theo bảng `darkColorMap` (15 → 98%); hover = bậc 7, active = bậc 5 (đảo) | không bảo đảm: thang tối bậc 6 `#2257CB` = 2.89:1 trên `#141414` |
| Carbon | Gray 100 `#161616` / Gray 90 `#262626` | mỗi lớp **sáng hơn 1 bậc** (100 → 90 → 80 → 70) | link-inverse blue 40 | như Sáng |
| HIG | base (tối hơn) / **elevated** (sáng hơn, tự đổi khi là popover / sheet) | hệ thống tự đổi base → elevated | màu hệ thống có biến thể Tối | ≥ 4.5:1, nên 7:1 |
| Atlassian | token tự đổi theo theme | `elevation.surface.*` | — | 4.5 / 3 |

Mới so với 06 §8: (a) **Ant sinh thang tối bằng trộn với nền**, không đảo — bậc 7 của thang tối mới đạt 4.69:1 trên `#141414` → ở Tối `action` phải lấy bậc 7–8; (b) **HIG elevated**: Tối dùng 2 bộ nền base / elevated — mobile lõi đang dùng `card` #1c1c1e cho cả sheet; (c) Compose doc ghi tonal elevation phủ màu `primary`; mã 0.3.0 đã chuyển sang 5 bậc `surface-container-*` (bỏ phủ tint) — chọn surface-container khi viết mới; (d) HIG: "Soften the color of white backgrounds" trong ảnh ở Tối (lõi đã có `brightness(.85)`).

Nguồn: antd `themes/dark/colors.ts`, `themes/dark/index.ts` ; https://ant.design/docs/spec/dark ; https://carbondesignsystem.com/elements/color/overview/ ; HIG Dark Mode ; https://developer.android.com/develop/ui/compose/designsystems/material3#elevation

### 6. Màu dữ liệu / biểu đồ

| Hệ | Phân loại | Tuần tự | Phân kỳ | Cảnh báo |
|---|---|---|---|---|
| Carbon | **14 màu, thứ tự cố định**, "maximize contrast between neighboring colors": Purple 70 `#6929c4` · Cyan 50 `#1192e8` · Teal 70 `#005d5d` · Magenta 70 `#9f1853` · Red 50 `#fa4d56` · Red 90 `#570408` · Green 60 `#198038` · Blue 80 `#002d9c` · Magenta 50 `#ee538b` · Yellow 50 `#b28600` · Teal 50 `#009d9a` · Cyan 90 `#012749` · Orange 70 `#8a3800` · Purple 50 `#a56eff`; biết trước số nhóm → bảng cố định theo số (1 màu: Purple 70 / Blue 80 / Cyan 50 / Teal 70) | 10 bậc (10–100), Blue / Purple / Cyan / Teal; **Sáng: đậm nhất = lớn nhất; Tối: sáng nhất = lớn nhất** | 2 bảng × 8 bậc mỗi phía: đỏ–lục lam (nóng / lạnh), tím–mòng két (hiệu suất, doanh số); **không đổi theo theme** | Red 60 lỗi · Orange 40 nghiêm trọng · Yellow 30 cảnh báo · Green 60 bình thường |
| Ant | dựa trên 12 sắc + neutral, chi tiết ở AntV (không đọc) | — | — | — |
| Spectrum | sinh từ cùng thang Leonardo | — | — | — |

Mới so với 06 §5: **thứ tự Carbon xen sắc + xen độ sáng** (70 → 50 → 70 → 70 → 50 → 90…) — tức series kề nhau khác cả sắc **lẫn độ sáng**, đó là cách bảng an toàn với mù màu mà không cần nét. Lõi `data-1…8` hiện giữ L gần nhau (0.52–0.64) → kề nhau chỉ khác sắc. Đề xuất: xen L (thấp / cao) khi dựng `data-*`; cảnh báo hai mức (cam vs vàng) cho biểu đồ vận hành.
Nguồn: https://carbondesignsystem.com/data-visualization/color-palettes/

### 7. Tương phản & không dùng màu đơn độc — phần chưa có ở `tl-tro-nang.md`

`tl-tro-nang.md` đã có 1.4.1 / 1.4.3 / 1.4.6 / 1.4.11 và APCA. Bổ sung:

- **Đích theo vai (M3 ContrastCurve, mức −1 / 0 / 0.5 / 1)**: `on-surface` 4.5 / **7** / 11 / 21 · `on-surface-variant` 3 / **4.5** / 7 / 11 · `primary`, `secondary`, `error` trên nền 3 / **4.5** / 7 / 7 · `on-primary` 4.5 / **7** / 11 / 21 · `on-*-container` 3 / **4.5** / 7 / 11 · `outline` 1.5 / **3** / 4.5 / 7 · `outline-variant` 1 / **1** / 3 / 4.5 · `*-container` với nền 1 / **1** / 3 / 4.5. Mức 1 (cao) đổi cả nền: surface-container sâu hơn, `outline-variant` thành 4.5:1.
- **HIG**: "make sure the contrast ratio between colors is no lower than 4.5:1. For custom foreground and background colors, strive for a contrast ratio of 7:1, especially in small text." Mỗi màu tự chọn cần biến thể **Increase Contrast** cho cả Sáng và Tối, "significantly higher amount of visual differentiation". Kiểm Tối + Increase Contrast + Reduce Transparency (riêng và cùng lúc).
- **Carbon**: icon đơn sắc **4.5:1** "same as typography" (gắt hơn WCAG 1.4.11); `$border-inverse` 4.5:1; vòng focus 2px + `$focus-inset` trắng bên trong khi đặt trên nền màu.
- **Web — `prefers-contrast`**: `more` / `less` / `custom` / `no-preference`; `custom` khớp khi `forced-colors: active`. Baseline từ 05/2022. Dùng `more` để đổi tầng semantic sang theme `hc` (viền đặc thay viền nét đứt, `line` → `line-strong`, `ink-muted` → `ink`).
- **Web — `forced-colors: active`** (Windows Contrast Themes): trình duyệt đè `color`, `background-color`, `border-color`, `outline-color`, SVG `fill` / `stroke`; `box-shadow` / `text-shadow` = none; `background-image` không phải url = none. Chỉ "small tweaks", **không thiết kế riêng**, không `forced-color-adjust: none` cho nội dung. Dùng từ khoá hệ thống (`CanvasText`, `ButtonText`, `LinkText`, `Highlight`, `GrayText`…) khi cần vẽ viền thay bóng. (Lõi 09 đã có "focus bằng outline vì box-shadow mất" — bổ sung: trạng thái chọn / thẻ / nút dựa vào bóng hoặc nền phải có viền trong suốt `1px solid transparent` để hiện lên khi forced-colors.)
- **Mobile**: iOS `colorSchemeContrast == .increased` (SwiftUI) / `UIAccessibility.isDarkerSystemColorsEnabled`; asset catalog có ô "High Contrast". Flutter `MediaQuery.highContrastOf(context)` (chỉ iOS); Android 14 có thanh "Contrast" hệ thống (`UiModeManager.getContrast()`, API 34) — M3 Theme Builder xuất sẵn scheme medium / high contrast. *(API mobile: E — đọc từ tài liệu API, chưa chạy thử.)*
- **Không dùng màu đơn độc — số đo mới**: mô phỏng Machado 2009 (mức 1): `#16A34A` vs `#DC2626` ΔE_OK 0.341 thường → **0.050 deutan**, tỉ lệ độ chói 1.14; `#2563EB` vs `#7C3AED` 0.124 → **0.004 deutan**. → cặp lỗi / thành công phải khác **độ sáng** (≥ 1.5:1 với nhau) **hoặc** luôn kèm icon / chữ (lõi đã bắt kèm). Mobile 08 đã có câu "phân biệt theo độ sáng" — web chưa có.

Nguồn: mã `contrast_curve.d.ts` + `material_dynamic_colors.js` ; HIG Dark Mode + Color (JSON DocC) ; https://carbondesignsystem.com/elements/icons/usage/ ; https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-contrast ; https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors

### 8. Kết quả tính toán

**Bảng LMS mẫu** (người dùng tự gọi là "đề xuất, không phải tiêu chuẩn"):

| Vai | Hex | Chữ trắng trên nó | Trên `#F8FAFC` | Trên `#FFFFFF` | Chữ `#0F172A` trên nó | Dùng được cho |
|---|---|---|---|---|---|---|
| Primary | #2563EB | **5.17** | 4.94 | 5.17 | 3.45 | nền nút chữ trắng · chữ / link · viền · icon |
| Secondary | #0F766E | **5.47** | 5.23 | 5.47 | 3.26 | nền nút chữ trắng · chữ · viền |
| Accent | #7C3AED | **5.70** | 5.45 | 5.70 | 3.13 | nền nút chữ trắng · chữ — **nhưng trùng Primary với mù lục** |
| Background | #F8FAFC | 1.05 | — | 1.05 | **17.06** | nền trang |
| Success | #16A34A | 3.30 ✗ | 3.15 | 3.30 | 5.42 | **chỉ icon / chấm / viền (≥ 3:1)**; chữ lớn ≥ 24px; nút đặc → chữ đen hoặc đổi `#15803D` (5.02) |
| Warning | #D97706 | 3.19 ✗ | 3.04 | 3.19 | 5.60 | **chỉ icon / viền** (sát 3.0 trên nền — rủi ro); chữ → `#B45309` (5.02) / `#92400E` (7.09) |
| Error | #DC2626 | **4.83** | 4.62 | 4.83 | 3.70 | nền nút xoá chữ trắng · chữ lỗi (vừa đủ); chữ lỗi nhỏ nên `#B91C1C` (6.47) |
| Neutral | #64748B | 4.76 | **4.55** | 4.76 | 3.75 | chữ phụ (sát ngưỡng: trên `fill` xám sẽ rớt); viền control ✓ |

Cặp tint / ink đề xuất (đo): green-700 / green-50 4.79 · green-800 / green-100 6.49 · amber-700 / amber-50 4.84 · amber-800 / amber-100 6.37 · red-700 / red-50 5.91 · blue-700 / blue-50 6.16 · teal-700 / teal-50 5.25 · violet-700 / violet-50 6.48. **Trượt**: green-600 / green-50 3.15, amber-600 / amber-50 3.07, red-600 / red-50 4.41.

**Thang thử cho `#2563EB`** (tương phản với `#FFFFFF`):

| Bậc | Ant `generate` | tỉ lệ | Tailwind blue | tỉ lệ | M3 tone | tỉ lệ |
|---|---|---|---|---|---|---|
| 1 / 50 / T95 | #F0F7FF | 1.08 | #EFF6FF | 1.09 | #EEF0FF | 1.13 |
| 2 / 100 / T90 | #CCE3FF | 1.31 | #DBEAFE | 1.22 | #DBE1FF | 1.29 |
| 3 / 200 / T80 | #A3C9FF | 1.70 | #BFDBFE | 1.42 | #B4C5FF | 1.70 |
| 4 / 300 / T70 | #7AADFF | 2.27 | #93C5FD | 1.80 | #8CA8FF | 2.29 |
| 5 / 400 / T60 | #4F8AF7 | 3.33 (≥3) | #60A5FA | 2.54 | #618BFF | 3.16 (≥3) |
| 6 / 500 / T50 | **#2563EB** | **5.17** ✓ | #3B82F6 | 3.68 (≥3) | #346EF6 | 4.46 ✗ |
| 7 / 600 / T40 | #1647C4 | 7.69 | **#2563EB** | **5.17** ✓ | **#0053DB** | **6.44** ✓ |
| 8 / 700 / T30 | #092F9E | 10.98 | #1D4ED8 | 6.70 | #003EA8 | 9.31 |
| 9 / 800 / T20 | #011B78 | 14.69 | #1E40AF | 8.72 | #002A78 | 13.11 |
| 10 / 900 / T10 | #000F52 | 17.64 | #1E3A8A | 10.36 | #00174B | 17.15 |

Bậc đầu tiên đạt 4.5:1: **Ant bậc 6** (seed) · **Tailwind 600** · **M3 T40**. Đạt 3:1: Ant 5 · Tailwind 500 · M3 T60. Ant thang Tối (nền `#141414`): bậc 7 `#497EE0` 4.69 ✓, bậc 6 `#2257CB` 2.89 ✗. Ant preset blue (seed `#1677FF`): bậc 6 = 4.10 ✗, bậc 7 `#0958D9` = 6.16 ✓.

**Scheme M3 từ `#2563EB`** (Sáng, mức 0): TonalSpot `primary #4B5C92` (6.14 trên surface), `primaryContainer #DBE1FF` / `onPrimaryContainer #324478` (7.26), `outline #757680` (4.28), `outlineVariant #C5C6D0` (1.61), `surface #FAF8FF`. Fidelity: `primary #004AC6` (7.13), `primaryContainer #2563EB` / `onPrimaryContainer #EEEFFF` (4.54), `tertiary #943700`. Mức 1 (cao): `primary #15295C` (13.26), `outlineVariant #474951` (8.52). Tối mức 0: `surface #121318`, `primary #B4C5FF` (10.93), `onPrimary #1A2D60`.

Mù màu (ΔE_OK sau mô phỏng deutan; < ~0.05 coi như trùng): Primary ↔ Accent **0.004** · Success ↔ Error **0.050** · Success ↔ Warning 0.080 · Primary ↔ Secondary 0.202 · Secondary ↔ Success 0.153 (tỉ lệ độ chói 1.66).

### 9. Khác biệt web vs mobile

| Chủ đề | Web | iOS | Android |
|---|---|---|---|
| Màu hệ thống | không có (trừ `AccentColor`, system colors khi forced-colors) | **dynamic system colors** theo vai (`label`, `separator`, `systemBackground`…); HIG: không hard-code giá trị, giá trị đổi theo bản OS | M3 **dynamic color** từ hình nền, Android 12+ (`dynamicLight/DarkColorScheme`), fallback scheme tự định nghĩa |
| Màu thương hiệu | toàn quyền | `tint` / accent; HIG: thương hiệu làm accent hợp khi nội dung đơn sắc; Liquid Glass: tô màu **nền** nút chính, không tô chữ / icon; "Refrain from adding color to the background of multiple controls" | dynamic color có thể **thay** màu thương hiệu → quyết định gói: bật dynamic hay giữ thương hiệu (Fidelity) |
| Sáng / Tối | `prefers-color-scheme` + `color-scheme` + lựa chọn 3 mức (qđ 14) | HIG: "Avoid offering an app-specific appearance setting" (mobile lõi đã theo, qđ 22) | theo hệ thống |
| Tăng tương phản | `prefers-contrast`, `forced-colors` | Increase Contrast (biến thể asset) | Contrast slider Android 14; scheme medium / high |
| Lớp nâng Tối | bậc nền (lõi) | base / elevated tự đổi | surface-container 5 bậc |
| Gam màu | sRGB; `oklch()` / `color(display-p3 …)` | P3, ảnh PNG 16 bit P3 khi cần | — |

Nguồn: HIG Color, Dark Mode ; https://developer.android.com/develop/ui/compose/designsystems/material3 ; https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-contrast

---

## B. Hệ icon

### 1. Chọn một bộ icon

Tiêu chí: (1) **giấy phép** dùng thương mại không ràng buộc; (2) **đủ khái niệm nghiệp vụ** (xem E); (3) có **outline + filled** (đang chọn); (4) lưới / nét **khớp phông chữ** (độ dày nét ≈ độ đậm chữ thân); (5) gói cho nền tảng (React, Flutter, SVG thô); (6) tree-shake / subset (không tải cả bộ).

| Bộ | Phong cách | Lưới | Nét | Cỡ khuyên | Biến thể | Số icon (đếm 27/11/2026) | Giấy phép | Hợp |
|---|---|---|---|---|---|---|---|---|
| **Lucide** 1.82 | nét, bo tròn | 24 | **2px**, đầu / góc tròn | 16 / 20 / 24 | chỉ outline (đổi `stroke-width`; filled tự tô) | 2.124 tên chính (2.437 file kể alias) | **ISC** (phần gốc Feather: MIT) | web shadcn, React, Flutter (`lucide_icons`) |
| **Material Symbols** | Outlined / Rounded / Sharp | 24 (opsz 20–48) | wght 100–700 (mặc định 400) | 20 / 24 / 40 / 48 | **FILL 0–1**, **GRAD −25…200**, opsz | ≈ 4.300 tên (file codepoints) | **Apache 2.0** | Android, Flutter (`Icons` / `material_symbols_icons`), web font subset |
| **SF Symbols** | khớp San Francisco | theo cap height chữ | **9 weight** ultralight → black | 3 scale S / M / L | outline, fill, slash, enclosed; 4 rendering mode; variable color; animation | > 6.000 | **chỉ nền tảng Apple**, cấm dùng trong icon app / logo / thương hiệu | iOS / macOS gốc |
| **Phosphor** 2.1 | nét tròn | 256 (= 16 ở 24px → **1.5px**) | 6 weight: Thin, Light, Regular, Bold, **Fill**, Duotone | 16–32 | 6 weight | 1.512 × 6 | **MIT** | web, React, Flutter, Vue; cần outline + filled cùng bộ |
| **Tabler** 3.53 | nét | 24 | **2px** | 16–24 | outline 5.509 + filled 1.054 | 6.563 | **MIT** | web nhiều khái niệm hiếm |
| **Font Awesome Free** 7.3 | đặc / viền | 512-ish (font) | khối đặc | theo chữ | Solid, Regular (ít), Brands | (bản Free giới hạn) | icon **CC BY 4.0** (phải ghi công), font OFL 1.1, mã MIT | logo thương hiệu (Brands); tránh cho UI sản phẩm |
| **Carbon** 11.92 | hình đặc mảnh, góc vuông | 32 (vẽ ở 16 / 20 / 24 / 32) | ≈ 2 đơn vị / 32 | **16** mặc định, 20, 24, 32 | một kiểu | (bộ IBM) | **Apache 2.0** | [app] dày, cảm giác IBM |

Nguồn: https://lucide.dev/contribute/icons/design-principles ; https://github.com/lucide-icons/lucide/blob/main/LICENSE ; https://developers.google.com/fonts/docs/material_symbols ; HIG SF Symbols ; https://github.com/phosphor-icons/homepage ; https://github.com/tabler/tabler-icons ; https://github.com/FortAwesome/Font-Awesome/blob/7.x/LICENSE.txt ; https://carbondesignsystem.com/elements/icons/usage/ ; số icon đếm từ unpkg (`lucide-static@1.82.0/tags.json`, `@phosphor-icons/core/assets/regular`) và `MaterialSymbolsOutlined[…].codepoints`.

Ghi chú: Lucide **không có filled** → tab / mục đang chọn phải đổi cách khác (đậm nét 2 → 2.5, nền chỉ báo, `fill="currentColor"` cho icon hình kín). Phosphor / Material Symbols / SF Symbols có fill thật. Web Viomni dùng Lucide (`goi/viomni.md`).

### 2. Quy chuẩn kỹ thuật

| Luật | Số | Nguồn |
|---|---|---|
| Lưới vuông 24, vùng an toàn ≥ 1px mỗi mép | 24 / 1 | Lucide · C |
| Nét đều một độ dày cho cả bộ; không trộn nét | Lucide 2 · Phosphor Regular 1.5 · Tabler 2 | Lucide + HIG ("consistent size, level of detail, stroke thickness") · D |
| Bo góc vuông 2px cho hình ≥ 8px, 1px cho hình < 8px; khe giữa phần tử ≥ 2px | 2 / 1 / 2 | Lucide · C |
| Cỡ dùng: 16 (trong nút / ô bảng / chữ 14), 20 (chữ 16, thanh công cụ), 24 (thanh trên, tab, đứng một mình), 32 / 48 (trạng thái rỗng, ô ứng dụng) | 16 · 20 · 24 · 32 · 48 | Carbon (16/20 đi với chữ 14/16) + M3 opsz · D |
| Một sản phẩm giữ một cỡ cho cùng vị trí; không đổi tỉ lệ icon–chữ | — | Carbon · C |
| Căn **giữa theo chiều dọc** với chữ, không căn baseline | — | Carbon ("Don't baseline-align") · C |
| Căn quang học: icon lệch (download, play) chỉnh vào tâm thị giác, đóng padding vào asset | — | HIG + Lucide · D |
| Màu icon = màu chữ cạnh nó (`currentColor`); icon không có trạng thái riêng — nền của nó có | — | Carbon + Atlassian · D |
| Độ đậm icon khớp độ đậm chữ kề bên (SF: weight khớp chữ; Material: wght / GRAD khớp phông) | — | HIG + Material Symbols · D |
| Outline mặc định; **filled = đang chọn** (tab, mục điều hướng, nút bật) | — | HIG SF Symbols ("fill… good choice for iOS tab bars… communicate selection") + Material (FILL "for… selected state") · D |
| opsz bằng cỡ hiển thị (20 / 24 / 40 / 48) để nét tự bù khi phóng | — | Material Symbols · C |
| Tối: Material GRAD −25 cho icon sáng trên nền tối (giảm chói) | −25 | Material Symbols · C |
| Icon tự vẽ là vector (SVG / PDF); không PNG cho icon giao diện | — | HIG · C |
| Web font icon: subset `icon_names` + `display=block` (tránh nháy chữ ligature) | 295 KB → 1.7 KB | Google Fonts · C |
| Không emoji làm icon (lõi 04 đã có) | — | — |

### 3. Trợ năng icon

| Luật | Số | Nguồn |
|---|---|---|
| Icon mang nghĩa ≥ 3:1 với nền kề (lõi có) — **khuyên 4.5:1** như chữ (Carbon) | 3:1 sàn · 4.5:1 chuẩn | WCAG 1.4.11 · A; Carbon · C |
| Nút chỉ có icon phải có tên truy cập mô tả **hành động** (`aria-label="Xoá đơn"`), mobile: `accessibilityLabel` / `Semantics(label:)` | — | WCAG 1.1.1, 4.1.2 · A; HIG ("Provide alternative text labels") · C |
| Icon trang trí cạnh chữ: `aria-hidden="true"`, không tên | — | WCAG 1.1.1 · A |
| Icon đơn độc chỉ cho hành động **quen** (đóng, tìm, thêm, thêm…); hành động hiếm / mơ hồ: icon + chữ hoặc chữ | — | NN/g icon usability · B; HIG ("familiar visual metaphors") · C |
| Nút icon có tooltip (web) hiện cả khi focus bàn phím | — | Carbon · C; WCAG 1.4.13 · A |
| Vùng chạm ≥ 44 (icon 20–24 bọc đệm) — đã có ở lõi | 44 / 48 | Carbon (22 trong 48) · C |
| Hình người trung tính giới, không văn hoá riêng; chữ trong icon phải dịch; icon có hướng lật khi RTL | — | HIG · C |
| `forced-colors`: SVG `fill` / `stroke` bị đè → icon dùng `currentColor`, không dựa màu để mang nghĩa | — | MDN forced-colors · C |

### 4. Mobile

- **SF Symbols** (iOS): 4 rendering mode — **Monochrome** (một màu), **Hierarchical** (một màu, nhiều độ mờ theo lớp — chiều sâu), **Palette** (≥ 2 màu theo lớp), **Multicolor** (màu nội tại: lá xanh, `trash.slash` đỏ). Dùng màu hệ thống để tự theo Tối / tăng tương phản. **9 weight** khớp San Francisco; **3 scale** (small / medium / large) đổi độ nhấn mà không phá khớp weight với chữ cùng cỡ. Biến thể: outline (toolbar, danh sách, cạnh chữ), **fill (tab bar, swipe action, đang chọn)**, slash (không khả dụng), enclosed (đọc rõ khi nhỏ). Tab bar / toolbar **tự chọn** fill / outline — không phải tự làm. Variable color để báo mức (âm lượng, sóng), không để báo chiều sâu. Giấy phép: cấm dùng symbol (hoặc hình "confusingly similar") làm icon app, logo, thương hiệu.
- **Material Symbols** (Android): FILL 0 → 1 cho đang chọn (có thể chuyển động), wght 400 mặc định, GRAD khớp độ đậm phông / Tối, opsz theo cỡ. Vector Drawable qua Vector Asset Studio. Thanh điều hướng M3: icon 24 + chỉ báo viên (mobile 10 đã có kích thước).
- **Tab bar**: chưa chọn = outline + nhãn `muted`; chọn = **filled** + nhãn đậm (HIG + M3, mobile 10 đã có). Bộ không có filled (Lucide) → app Flutter cần bộ có fill (Phosphor / Material Symbols) cho tab, hoặc tự vẽ bản fill khớp nét.
- **Đa nền tảng một mã (Flutter / RN)**: chọn **một** bộ cho cả hai OS (lõi mobile 13 đã có), không trộn SF Symbols (chỉ Apple) với Material.

Nguồn: HIG SF Symbols + Icons (JSON DocC) ; https://developers.google.com/fonts/docs/material_symbols

### 5. Bộ icon theo nghiệp vụ

Bảng đầy đủ 13 nhóm ở **mục E**. Luật: icon cùng cấp (cùng thanh, cùng danh sách, cùng lưới ứng dụng) **cùng bộ, cùng phong cách (outline / filled), cùng nét, cùng cỡ** (HIG: "all interface icons in your app need to use a consistent size, level of detail, stroke thickness (or weight), and perspective"). Gợi ý LMS ghi cho gói ngành `nganh/giao-duc` (E §LMS).

---

## D. Định dạng & cấu trúc file token (W3C DTCG)

**Trạng thái**: Design Tokens Community Group công bố **bản ổn định đầu tiên 2025.10** (28/10/2025) gồm **Format**, **Color**, **Resolver** module; bản nháp sống (09/2026) ghi "Do not attempt to implement this version" → **đích là 2025.10**.

Định dạng (Format 2025.10):
- File JSON, đuôi **`.tokens`** hoặc **`.tokens.json`**; media type `application/design-tokens+json`.
- Token = object có **`$value`** (bắt buộc); `$type`, `$description`, `$extensions` (khoá reverse-domain, công cụ phải giữ nguyên), `$deprecated` (true / false / chuỗi lý do).
- **Group** = object không có `$value`; `$type` khai ở group **kế thừa** xuống; `$root` cho token gốc trong group; `$extends` kế thừa group khác. Tên không bắt đầu `$`, không chứa `{ } .`. Công cụ **không được đoán** `$type` từ giá trị.
- **Alias**: `"{color.blue.600}"` (trỏ tới cả `$value` của token); `$ref` JSON Pointer (`"#/color/blue/600/$value/components/0"`) cho trỏ một phần. Vòng tham chiếu = lỗi.
- `$type`: `color`, `dimension` (`{"value": 16, "unit": "px" | "rem"}`), `fontFamily`, `fontWeight` (1–1000 hoặc alias `bold`), `duration` (`{value, unit: ms|s}`), `cubicBezier` (4 số, x ∈ [0, 1]), `number`; ghép: `strokeStyle`, `border`, `transition`, `shadow`, `gradient`, `typography`.
- **Color** (Color module 2025.10): `{"colorSpace": "oklch", "components": [0.5, 0.19, 262], "alpha": 1, "hex": "#2563eb"}`; `colorSpace` ∈ srgb, srgb-linear, hsl, hwb, lab, lch, oklab, **oklch**, display-p3, a98-rgb, prophoto-rgb, rec2020, xyz-d65, xyz-d50; `hex` là dự phòng 6 chữ số.
- **Resolver** (theme / mode): file `.resolver.json` có `version: "2025.10"`, `sets` (nhóm file token), `modifiers` (mỗi modifier ≥ 2 `contexts`, vd `theme: {light: [...], dark: [...]}`, có `default`), `resolutionOrder` (sau đè trước). Công cụ nhận input `{ "theme": "dark", "contrast": "high" }` → gộp → giải alias.

Ánh xạ với 3 lớp của 06 §6 và cây thư mục đề xuất:

```
tokens/
  primitive/
    color.tokens.json        # lớp primitive: color.gray.50…950, color.blue.50…950 (oklch + hex)
    dimension.tokens.json    # size.*, radius-raw.*, shadow-raw.*
    typography.tokens.json   # fontFamily.*, fontWeight.*, fontSize.*
  semantic/
    color.light.tokens.json  # lớp semantic: bg, surface-1, ink, action = "{color.blue.600}", danger-tint…
    color.dark.tokens.json   # cùng tên, giá trị Tối
    color.hc.tokens.json     # tương phản cao (tuỳ)
    spacing.tokens.json · radius.tokens.json · elevation.tokens.json · motion.tokens.json · z.tokens.json
  component/
    button.tokens.json       # lớp component: button.primary.bg = "{action}"
    table.tokens.json
  viomni.resolver.json       # sets: primitive + semantic chung; modifiers: theme {light, dark}, contrast {normal, high}
```

```json
{
  "color": { "$type": "color",
    "blue": { "600": { "$value": { "colorSpace": "srgb", "components": [0.145, 0.388, 0.922], "hex": "#2563eb" } } } },
  "action": { "$type": "color", "$value": "{color.blue.600}",
    "$description": "Nút chính, liên kết. 5.17:1 với action-ink; 4.94:1 trên bg." }
}
```

Luật: tên semantic trong JSON **trùng tên lõi** (`action`, `ink-muted`) để chuyển 1-1 sang `--action`; mỗi semantic ghi tỉ lệ tương phản trong `$description` (06 §6 đã đòi); Tối / hc là **context của modifier**, không phải tên token mới (`action-dark` ✗).

Đồng bộ ra nền tảng:
- **Style Dictionary v4+**: "first-class support for the DTCG format", nhưng **2025.10 chưa đủ** (dự kiến v5) → kiểm object màu / resolver trước khi dùng. Có định dạng sẵn CSS variables, JS, Android, iOS Swift, Flutter (`flutter/class.dart` — kiểm ở bản đang dùng). Thay thế: Terrazzo (từng là Cobalt UI) — *chưa kiểm mức hỗ trợ 2025.10*.
- **CSS**: `:root[data-theme="light"] { --action: … }` — lớp semantic; primitive có thể không xuất (lõi cấm thành phần dùng primitive).
- **Tailwind v4**: `@theme inline { --color-action: var(--action); … }` — dùng `inline` vì biến tham chiếu biến khác (không `inline` thì `var()` giải ở `:root`, sai theme); `--color-*: initial` để **xoá bảng mặc định** Tailwind, chỉ còn tên lõi (chặn `bg-blue-500` lọt vào màn). `@theme static` nếu cần phát mọi biến. (Ánh xạ shadcn đã có ở `phu-luc-shadcn-tailwind.md`.)
- **Flutter**: sinh `ColorScheme` (light / dark / hc) + `ThemeExtension<AppColors>` cho vai M3 không có: `primary` = `action`, `onPrimary` = `action-ink`, `primaryContainer` = `action-tint`, `onPrimaryContainer` = `action-tint-ink`, `surface` = `surface-1` / `canvas`, `surfaceContainer*` = `surface-*`, `onSurface` = `ink`, `onSurfaceVariant` = `ink-muted`, `outline` = `line-strong`, `outlineVariant` = `line`, `error` / `errorContainer` / `onErrorContainer` = `danger` / `danger-tint` / `danger-ink`, `inverseSurface` = `surface-inverse`, `scrim` = `scrim`; `success*`, `warning*`, `info*`, `data-*`, `notify-dot` → ThemeExtension. Màn chỉ đọc `Theme.of(context).colorScheme` / extension (mobile 10 đã cấm `styleFrom(backgroundColor:)` trong màn).

Nguồn: https://www.designtokens.org/ ; https://www.designtokens.org/TR/2025.10/format/ ; https://www.designtokens.org/TR/2025.10/color/ (https://www.w3.org/community/reports/design-tokens/CG-FINAL-color-20251028/) ; https://www.designtokens.org/TR/2025.10/resolver/ ; https://styledictionary.com/info/dtcg/ ; https://tailwindcss.com/docs/theme

---

## E. Bảng icon theo nghiệp vụ

Kiểm tên ngày 27/11/2026: Lucide theo `lucide-static@1.82.0` (`tags.json` = tên chính; tên cũ còn file alias), Material Symbols theo file codepoints `MaterialSymbolsOutlined[FILL,GRAD,opsz,wght].codepoints` (4.304 tên). **Mọi tên dưới đều tồn tại** (script `icon.cjs`: 160/160). SF Symbols: † = có trong bảng "Standard icons" của HIG; còn lại theo quy ước tên SF Symbols, **chưa kiểm trực tiếp** (cần app SF Symbols).

**Lucide 1.x đổi tên** (tên cũ vẫn chạy như alias, cùng hình — đã so md5): `trash-2` → `trash` · `triangle-alert` → `triangle-exclamation-point` · `circle-alert` → `circle-exclamation-point` · `building-2` → `building-complex` · `history` → `rotate-ccw-clock` · `fingerprint` → `fingerprint-pattern` · `smile` → `face-slightly-smiling`. Dự án đang dùng lucide-react bản cũ (0.x) giữ tên cũ; bản mới viết tên mới.

**Chung**

| Khái niệm | Lucide | Material Symbols | SF Symbols |
|---|---|---|---|
| Trang chủ | `house` | `home` | `house` |
| Tìm | `search` | `search` | `magnifyingglass` † |
| Cài đặt | `settings` | `settings` | `gearshape` |
| Menu | `menu` | `menu` | `line.3.horizontal` |
| Thêm tuỳ chọn (…) | `ellipsis` | `more_horiz` | `ellipsis` † |
| Tạo mới | `plus` | `add` | `plus` † |
| Sửa | `pencil` | `edit` | `pencil` † |
| Xoá | `trash` (cũ `trash-2`) | `delete` | `trash` † |
| Đóng | `x` | `close` | `xmark` † |
| Quay lại | `chevron-left` | `arrow_back` | `chevron.left` |
| Lọc | `funnel` | `filter_list` | `line.3.horizontal.decrease` † |
| Sắp xếp | `arrow-up-down` | `sort` | `arrow.up.arrow.down` |
| Tải xuống / lên | `download` / `upload` | `download` / `upload` | `square.and.arrow.down` / `square.and.arrow.up` † |
| Chia sẻ | `share-2` | `share` | `square.and.arrow.up` † |
| Sao chép | `copy` | `content_copy` | `document.on.document` † |
| Làm mới | `refresh-cw` | `refresh` | `arrow.clockwise` |
| Lịch | `calendar` | `calendar_today` | `calendar` † |
| Thông báo | `bell` | `notifications` | `bell` |
| Thông tin | `info` | `info` | `info.circle` |
| Cảnh báo | `triangle-exclamation-point` | `warning` | `exclamationmark.triangle` |
| Lỗi | `circle-exclamation-point` | `error` | `exclamationmark.circle` |
| Thành công | `circle-check` | `check_circle` | `checkmark.circle` † |
| Trợ giúp | `circle-question-mark` | `help` | `questionmark.circle` |
| Mở ngoài | `external-link` | `open_in_new` | `arrow.up.right.square` |
| Khoá | `lock` | `lock` | `lock` |
| Hiện / ẩn | `eye` / `eye-off` | `visibility` / `visibility_off` | `eye` / `eye.slash` |

**Người dùng**

| Khái niệm | Lucide | Material Symbols |
|---|---|---|
| Người · nhóm | `user` · `users` | `person` · `group` |
| Thêm · bỏ người | `user-plus` · `user-minus` | `person_add` · `person_remove` |
| Hồ sơ / avatar | `circle-user` | `account_circle` (SF † `person.crop.circle`) |
| Vai trò / quyền | `shield-check` | `admin_panel_settings` |
| Đăng nhập · đăng xuất | `log-in` · `log-out` | `login` · `logout` |
| Mật khẩu | `key-round` | `key` |
| Thẻ định danh | `id-card` | `badge` |

**LMS** (gợi ý gói ngành giáo dục)

| Khái niệm | Lucide | Material Symbols |
|---|---|---|
| Khoá học | `book-open` | `menu_book` |
| Bài giảng video | `circle-play` | `play_circle` |
| Bài kiểm tra | `clipboard-check` | `quiz` |
| Bài tập | `notebook-pen` | `assignment` |
| Học viên / tốt nghiệp | `graduation-cap` | `school` |
| Chứng chỉ | `award` | `workspace_premium` |
| Tiến độ / mục tiêu học | `list-checks` | `checklist` |
| Lớp / giảng viên | `presentation` | `co_present` |
| Lịch học | `calendar-clock` | `event` |
| Thảo luận | `messages-square` | `forum` |
| Thư viện | `library` | `local_library` |
| Lưu bài | `bookmark` | `bookmark` |
| Bảng xếp hạng | `trophy` | `emoji_events` |
| Điểm | `star` | `grade` |

**ERP**

| Khái niệm | Lucide | Material Symbols |
|---|---|---|
| Bảng điều khiển | `layout-dashboard` | `dashboard` |
| Báo cáo | `chart-column` | `bar_chart` |
| Hoá đơn | `receipt` | `receipt_long` |
| Chứng từ | `file-text` | `description` |
| Duyệt | `check-check` | `done_all` |
| Quy trình | `workflow` | `account_tree` |
| Công ty / chi nhánh | `building-complex` (cũ `building-2`) | `domain` |
| Sơ đồ tổ chức | `network` | `lan` |
| Nhập Excel | `file-spreadsheet` | `table_view` |
| Nhật ký | `rotate-ccw-clock` (cũ `history`) | `history` |

**Kho / POS**

| Khái niệm | Lucide | Material Symbols |
|---|---|---|
| Kho | `warehouse` | `warehouse` |
| Kiện hàng | `package` | `package_2` |
| Tồn kho | `boxes` | `inventory_2` |
| Mã vạch · quét mã | `barcode` · `scan-line` | `barcode` · `qr_code_scanner` |
| Giao hàng | `truck` | `local_shipping` |
| In phiếu | `printer` | `print` (SF † `printer`) |
| Cửa hàng / quầy | `store` | `storefront` |
| Chuyển kho | `arrow-left-right` | `swap_horiz` |
| Kiểm hàng · nhập hàng | `package-check` · `package-plus` | `inventory` · `add_box` |
| Vị trí kệ | `map-pin` | `location_on` |

**Ecom**

| Khái niệm | Lucide | Material Symbols |
|---|---|---|
| Giỏ hàng · túi | `shopping-cart` · `shopping-bag` | `shopping_cart` · `shopping_bag` |
| Giá / nhãn | `tag` | `sell` |
| Giảm giá | `ticket-percent` | `percent` |
| Yêu thích · đánh giá | `heart` · `star` | `favorite` · `star` |
| Trả hàng | `undo-2` | `assignment_return` |
| Vận chuyển | `truck` | `local_shipping` |
| Thẻ thanh toán | `credit-card` | `credit_card` |
| Đơn hàng | `clipboard-list` | `list_alt` |

**CRM**

| Khái niệm | Lucide | Material Symbols |
|---|---|---|
| Liên hệ | `contact-round` | `contacts` |
| Khách tiềm năng | `target` | `target` |
| Đường ống | `kanban` | `view_kanban` |
| Thương vụ | `handshake` | `handshake` |
| Gọi · email | `phone` · `mail` | `call` · `mail` |
| Cuộc hẹn | `calendar-check` | `event_available` |
| Ghi chú | `sticky-note` | `sticky_note_2` |
| Doanh nghiệp | `building-complex` | `business` |
| Phễu | `funnel` | `filter_alt` |

**Fintech**

| Khái niệm | Lucide | Material Symbols |
|---|---|---|
| Ví | `wallet` | `account_balance_wallet` |
| Ngân hàng | `landmark` | `account_balance` |
| Chuyển tiền | `arrow-right-left` | `sync_alt` |
| Thẻ | `credit-card` | `credit_card` |
| Tiền vào · tiền ra | `arrow-down-left` · `arrow-up-right` | `south_west` · `north_east` |
| Biểu đồ | `chart-line` | `show_chart` |
| Tiền xu · tiền mặt | `coins` · `banknote` | `paid` · `payments` |
| Biên lai | `receipt-text` | `receipt_long` |
| Tiết kiệm | `piggy-bank` | `savings` |
| QR thanh toán | `qr-code` | `qr_code_2` |

**Đặt chỗ / du lịch**

| Khái niệm | Lucide | Material Symbols |
|---|---|---|
| Lịch đặt | `calendar-days` | `calendar_month` |
| Khách sạn | `bed-double` | `hotel` |
| Chuyến bay | `plane` | `flight` |
| Địa điểm · bản đồ | `map-pin` · `map` | `location_on` · `map` |
| Vé | `ticket` | `confirmation_number` |
| Giờ | `clock` | `schedule` |
| Hành lý · xe | `luggage` · `car` | `luggage` · `directions_car` |
| Số khách | `users` | `group` |

**Y tế**

| Khái niệm | Lucide | Material Symbols |
|---|---|---|
| Khám | `stethoscope` | `stethoscope` |
| Thuốc | `pill` | `medication` |
| Nhịp tim | `heart-pulse` | `monitor_heart` |
| Bệnh viện | `hospital` | `local_hospital` |
| Tiêm | `syringe` | `vaccines` |
| Chỉ số sống | `activity` | `ecg_heart` |
| Hồ sơ bệnh án | `clipboard-plus` | `clinical_notes` |
| Lịch hẹn khám | `calendar-plus` | `event` |
| Nhiệt độ | `thermometer` | `thermometer` |
| Cấp cứu | `ambulance` | `emergency` |

**Nhân sự**

| Khái niệm | Lucide | Material Symbols |
|---|---|---|
| Hồ sơ nhân viên | `briefcase` | `work` |
| Thẻ nhân viên | `id-card` | `badge` |
| Chấm công · giờ công | `calendar-check` · `clock` | `event_available` · `schedule` |
| Vân tay | `fingerprint-pattern` (cũ `fingerprint`) | `fingerprint` |
| Đã duyệt người | `user-check` | `how_to_reg` |
| Nghỉ phép | `calendar-x` | `event_busy` |
| Lương | `banknote` | `payments` |
| Sơ đồ tổ chức | `network` | `account_tree` |
| Đào tạo | `graduation-cap` | `school` |

**Dự án / công việc**

| Khái niệm | Lucide | Material Symbols |
|---|---|---|
| Dự án | `folder-kanban` | `folder` (SF † `folder`) |
| Việc xong · danh sách việc | `square-check` · `list-todo` | `check_box` · `checklist` |
| Kanban | `kanban` | `view_kanban` |
| Gantt / dòng thời gian | `chart-gantt` | `view_timeline` |
| Ưu tiên · mốc | `flag` · `milestone` | `flag` · `flag_circle` |
| Đồng hồ bấm | `timer` | `timer` |
| Đính kèm | `paperclip` | `attach_file` |
| Nhắc tên | `at-sign` | `alternate_email` |
| Nhãn | `tag` | `label` |
| Đang làm | `circle-dot` | `pending` |

**Giao tiếp**

| Khái niệm | Lucide | Material Symbols | SF Symbols |
|---|---|---|---|
| Tin nhắn | `message-circle` | `chat_bubble` | `bubble.left` |
| Hội thoại | `messages-square` | `forum` | `bubble.left.and.bubble.right` |
| Thư | `mail` | `mail` | `envelope` |
| Gọi · gọi video | `phone` · `video` | `call` · `videocam` | `phone` · `video` |
| Gửi | `send` | `send` | `paperplane` |
| Đính kèm | `paperclip` | `attach_file` | `paperclip` † |
| Biểu cảm | `face-slightly-smiling` (cũ `smile`) | `mood` | `face.smiling` |
| Ghi âm | `mic` | `mic` | `mic` |
| Hộp thư đến | `inbox` | `inbox` | `tray` |
| Trả lời | `reply` | `reply` | `arrowshape.turn.up.left` |
| Thông báo chung | `megaphone` | `campaign` | `megaphone` |

Luật đi kèm: (1) cùng cấp cùng bộ / phong cách / nét / cỡ (HIG · C; Lucide "consistency with Lucide" · C); (2) **một khái niệm một icon** trong cả sản phẩm (cùng "Nhật ký" không lúc `history` lúc `clock`) và **một icon một khái niệm** (`users` không vừa "nhóm" vừa "số khách" trong cùng màn) — E; (3) icon có **chữ đi kèm** ở điều hướng chính (lõi đã có nhãn tab bắt buộc); (4) ghi bảng icon của sản phẩm vào `DESIGN.md` (tên bộ + phiên bản + ánh xạ khái niệm → tên) — E.

---

## F. "Hướng màu theo ngành" người dùng dán

Định hướng, **không bắt buộc**. Bốn màu mỗi bộ: chính · phụ · nền · nhấn / trạng thái. Tương phản đo với `#FFFFFF` và với nền của chính bộ.

| Bộ | Màu | Hex | /trắng | /nền bộ | Nền nút chữ trắng | Chữ trên nền |
|---|---|---|---|---|---|---|
| LMS | chính · phụ · nhấn | #2563EB · #0F766E · #16A34A | 5.17 · 5.47 · 3.30 | 4.94 · 5.23 · 3.15 | ✓ · ✓ · ✗ | ✓ · ✓ · chỉ icon / viền |
| ERP | chính · phụ · nhấn | #1D4ED8 · #334155 · #0F766E | 6.70 · 10.35 · 5.47 | 6.12 · 9.45 · 5.00 | ✓ · ✓ · ✓ | ✓ · ✓ · ✓ |
| Ecom | chính · phụ · nhấn | #EA580C · #2563EB · #16A34A | **3.56** · 5.17 · 3.30 | 3.35 · 4.87 · 3.10 | **✗** · ✓ · ✗ | chữ lớn / icon · ✓ · icon |
| CRM | chính · phụ · nhấn | #4F46E5 · #0F766E · #D97706 | 6.29 · 5.47 · 3.19 | 6.01 · 5.23 · 3.04 | ✓ · ✓ · ✗ | ✓ · ✓ · icon (sát 3.0) |
| Fintech | chính · phụ · nhấn | #0F766E · #1D4ED8 · #D97706 | 5.47 · 6.70 · 3.19 | 5.23 · 6.41 · 3.04 | ✓ · ✓ · ✗ | ✓ · ✓ · icon (sát 3.0) |
| Booking | chính · phụ · nhấn | #0284C7 · #7C3AED · #16A34A | **4.10** · 5.70 · 3.30 | 3.84 · 5.35 · 3.09 | **✗** · ✓ · ✗ | chữ lớn / icon · ✓ · icon |
| Healthcare | chính · phụ · nhấn | #0F766E · #2563EB · #DC2626 | 5.47 · 5.17 · 4.83 | 5.23 · 4.94 · 4.62 | ✓ · ✓ · ✓ | ✓ · ✓ · ✓ |
| Social | chính · phụ · nhấn | #7C3AED · #EC4899 · #16A34A | 5.70 · **3.53** · 3.30 | 5.31 · 3.29 · 3.07 | ✓ · **✗** · ✗ | ✓ · chữ lớn / icon · icon |
| HRM | chính · phụ · nhấn | #2563EB · #0F766E · #D97706 | 5.17 · 5.47 · 3.19 | 4.94 · 5.23 · 3.04 | ✓ · ✓ · ✗ | ✓ · ✓ · icon (sát 3.0) |
| Warehouse/POS | chính · phụ · nhấn | #1D4ED8 · #475569 · #16A34A | 6.70 · 7.58 · 3.30 | 6.12 · 6.92 · 3.01 | ✓ · ✓ · ✗ | ✓ · ✓ · icon (sát 3.0) |

Nền bộ: `#F8FAFC`, `#F1F5F9`, `#FFF7ED`, `#F0F9FF`, `#FAF5FF` — tất cả 1.05–1.10 với trắng (chỉ làm `bg`, không làm ranh giới); chữ `#0F172A` trên mọi nền 16.3–17.1:1.

Sửa tối thiểu (cùng sắc, đậm hơn — đo): Ecom `#EA580C` → **`#C2410C`** (5.18 trắng / 4.88 trên `#FFF7ED`) · Booking `#0284C7` → **`#0369A1`** (5.93 / 5.57) · Social `#EC4899` → **`#BE185D`** (6.04 / 5.63) hoặc `#DB2777` (4.60 / 4.28 — chỉ nút, không chữ trên nền) · nhấn xanh lá `#16A34A` → `#15803D` (5.02) · cam `#D97706` → `#B45309` (5.02).

Đụng nghĩa: **Ecom** — màu chính cam `#EA580C` gần cam cảnh báo (tỉ lệ độ chói với `#D97706` chỉ 1.12) → nếu giữ cam thương hiệu, `warning` chuyển sang vàng-hổ phách + icon tam giác, hoặc nút chính cam nhưng nhãn cảnh báo luôn có chữ. **Healthcare** — đỏ `#DC2626` là nhấn: chỉ cho `danger` (y tế đỏ = khẩn), không làm màu thương hiệu / nút thường. **Social** — tím + hồng: tím `#7C3AED` gần lam với mù lục (xem §8). **Booking** — lam trời chính + tím phụ: hai sắc lạnh kề, cần khác độ sáng.

Bằng chứng (tìm nhanh):
- Labrecque & Milne (2012, *J. Academy of Marketing Science* 40(5):711–727, DOI 10.1007/s11747-010-0245-y): màu logo gắn với tính cách thương hiệu — **lam ↔ năng lực (competence), đỏ ↔ hứng khởi (excitement)**; độ bão hoà cao ↔ mạnh / hứng khởi; hiệu ứng mạnh hơn khi màu **hợp loại sản phẩm**. Bậc B (thực nghiệm), nhưng đo **logo / bao bì**, không đo UI, không đo hiệu quả chuyển đổi.
- Jonauskaite và cs. (2020, *Psychological Science*, DOI 10.1177/0956797620948810): 4.598 người, 30 nước — liên tưởng màu–cảm xúc **phổ quát** (r = .88) nhưng có khác biệt theo ngôn ngữ / địa lý. Bậc B cho "màu mang cảm xúc", **không** cho "ngành X dùng hex Y".
- Không tìm thấy nghiên cứu có đo nào gắn mã màu cụ thể với ngành phần mềm (LMS, ERP…). → Bảng ngành = **quy ước thị trường (D/E)**: lam cho ERP / tài chính / y tế vì "tin cậy, năng lực"; cam cho ecom vì "khẩn, giá"; tím / hồng cho mạng xã hội vì "trẻ, cảm xúc". Dùng làm **điểm xuất phát khi chưa có logo**, logo thắng bảng ngành (qđ 31, cổng logo của `uiux-architect`).

Nguồn: https://link.springer.com/article/10.1007/s11747-010-0245-y ; https://biopen.bi.no/bi-xmlui/bitstream/11250/2761614/1/Jonauskaite_etal_2020_PsychScience.pdf ; số đo: script `nganh.cjs`.

---

## C. Đề xuất luật cho skill

URL cho cột "Nguồn" (mỗi tên nguồn trong bảng dưới trỏ về đây):

| Tên nguồn | URL |
|---|---|
| WCAG 1.4.1 / 1.4.3 / 1.4.11 / 1.1.1 / 4.1.2 | https://www.w3.org/WAI/WCAG22/Understanding/use-of-color · /contrast-minimum · /non-text-contrast · /non-text-content · /name-role-value |
| material-color-utilities (`ContrastCurve`, scheme) | https://github.com/material-foundation/material-color-utilities (mã `typescript/dynamiccolor/material_dynamic_colors.ts`, `scheme/scheme_tonal_spot.ts`, `scheme_fidelity.ts`) |
| developer.android.com M3 | https://developer.android.com/develop/ui/compose/designsystems/material3 |
| Ant generate.ts · antd map token | https://github.com/ant-design/ant-design-colors/blob/main/src/generate.ts · https://github.com/ant-design/ant-design/tree/master/components/theme/themes · https://ant.design/docs/react/customize-theme |
| Carbon color / tokens / data-viz / icons | https://carbondesignsystem.com/elements/color/overview/ · /elements/color/tokens/ · https://carbondesignsystem.com/data-visualization/color-palettes/ · https://carbondesignsystem.com/elements/icons/usage/ |
| Atlassian | https://atlassian.design/foundations/color |
| Fluent | https://fluent2.microsoft.design/color |
| Spectrum | https://spectrum.adobe.com/page/color-system/ |
| HIG Color · Dark Mode · Icons · SF Symbols | https://developer.apple.com/design/human-interface-guidelines/color · /dark-mode · /icons · /sf-symbols |
| MDN prefers-contrast · forced-colors | https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-contrast · https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors |
| Google Fonts Material Symbols | https://developers.google.com/fonts/docs/material_symbols |
| Lucide | https://lucide.dev/contribute/icons/design-principles · https://github.com/lucide-icons/lucide/blob/main/LICENSE · https://unpkg.com/lucide-static@1.82.0/tags.json |
| LICENSE icon | Tabler https://github.com/tabler/tabler-icons/blob/main/LICENSE · Phosphor https://github.com/phosphor-icons/core · FA https://github.com/FortAwesome/Font-Awesome/blob/7.x/LICENSE.txt · Carbon https://github.com/carbon-design-system/carbon/tree/main/packages/icons |
| designtokens.org (Format / Color / Resolver 2025.10) | https://www.designtokens.org/TR/2025.10/format/ · /color/ · /resolver/ |
| Tailwind v4 theme | https://tailwindcss.com/docs/theme |
| Style Dictionary DTCG | https://styledictionary.com/info/dtcg/ |
| Labrecque & Milne · Jonauskaite | https://link.springer.com/article/10.1007/s11747-010-0245-y · https://biopen.bi.no/bi-xmlui/bitstream/11250/2761614/1/Jonauskaite_etal_2020_PsychScience.pdf |
| Machado 2009 (ma trận mô phỏng) | https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html |
| "đo" / "số đo" | script của người nghiên cứu (`mau.mjs`, `nganh.cjs`, `icon.cjs`) — số ở §A8, mục F |

| # | Luật | Số | Nền tảng | Mức | Bậc | Nguồn | Đặt ở |
|---|---|---|---|---|---|---|---|
| 1 | Gán bậc cho vai theo **số đo tương phản**, không theo chỉ số bậc ("600", "bậc 6"); ghi tỉ lệ cạnh từng bậc primitive | — | chung | Chuẩn | D | Ant generate.ts (bậc 6 #1677FF 4.10) · Carbon · Spectrum | web 06 §7 · mobile token.md |
| 2 | Luật "bậc 600 đạt 4.5:1 với chữ trắng" chỉ áp cho thang chuẩn hoá độ sáng; lục / vàng / cam lên 700 (đo) | 4.5:1 | chung | Sàn | A + E (đo) | WCAG 1.4.3 · số đo Tailwind | web 06 §7 (sửa câu "Thứ tự chọn") |
| 3 | Đích tương phản theo vai: `ink` 7 · `ink-muted` 4.5 · `action` / chữ màu trên nền 4.5 · `action-ink` trên `action` 7 (chuẩn) / 4.5 (sàn) · `line-strong` 3 · `line` không đòi · `*-tint` với nền không đòi · `*-ink` trên tint 4.5 | 7 / 4.5 / 3 | chung | Chuẩn (sàn = WCAG) | C | material-color-utilities `ContrastCurve` | web 06 §4 · mobile token.md |
| 4 | Thêm vai `action-tint` + `action-tint-ink` ở web (đồng tên với mobile `accent-tint` / `accent-ink`) | ≥ 4.5:1 | web | Chuẩn | C | M3 primary-container · Ant colorPrimaryBg | web token.md + 06 §1 |
| 5 | Thêm cặp inverse `surface-inverse` / `ink-inverse` / `action-inverse` cho toast, tooltip, snackbar | 4.5:1 | chung | Chuẩn | D | M3 inverse · Carbon `-inverse` · Atlassian inverse | web token.md · mobile token.md |
| 6 | Thêm `link-visited` cho trang [nd] / [mkt] có nhiều liên kết ngoài; [app] được bỏ | — | web | Hoàn thiện | C | Carbon `$link-visited` | web token.md |
| 7 | Không thêm bậc chữ dưới `ink-muted` (tertiary / placeholder < 4.5:1 như Ant α .45 = 3.36, Carbon α .4) | 4.5:1 | chung | Sàn | A | WCAG 1.4.3 | web 06 §4 |
| 8 | Nhãn phân loại không nghĩa (tag, loại, avatar) dùng bộ `tag-<sắc>-bg/-ink` đổi chéo được; không dùng màu trạng thái | ≥ 4.5:1 ink/bg | chung | Chuẩn | C | Atlassian accent | web token.md (mobile đã có `tone-*`) |
| 9 | Seed → scheme: giữ đúng màu thương hiệu thì dùng biến thể Fidelity / Content (Flutter `DynamicSchemeVariant.fidelity`); TonalSpot hạ chroma về 36 | C 36 | mobile (Flutter / Android) | Chuẩn | C + E (chạy thật) | material-color-utilities | mobile 13 / chương token mới |
| 10 | Android: dynamic color là **quyết định gói** (bật = mất màu thương hiệu); tắt thì có scheme Sáng / Tối tự định nghĩa | Android 12+ | mobile | Chuẩn | C | developer.android.com M3 | mobile 10 / 13 |
| 11 | Mỗi màu tự chọn có 4 giá trị: Sáng, Tối, Sáng-hc, Tối-hc; hc chữ ≥ 7:1 | 4 / 7:1 | chung | Chuẩn | C | HIG Color + Dark Mode · M3 contrast 0.5–1 | web token.md (cột hc) · mobile token.md (đã có 3 cột) |
| 12 | Màu chữ tự chọn nên ≥ 7:1 ở cỡ nhỏ (≤ 13px / pt) | 7:1 | mobile | Chuẩn | C | HIG Dark Mode | mobile 08 |
| 13 | Web: `@media (prefers-contrast: more)` đổi sang theme `hc` (chỉ đè semantic) | — | web | Chuẩn | C | MDN prefers-contrast | web 06 §8 · 09 |
| 14 | Web: `forced-colors: active` — không tắt bằng `forced-color-adjust: none` cho nội dung; thành phần nhận diện bằng bóng / nền có `border: 1px solid transparent`; icon `currentColor` | — | web | Sàn (không tắt) / Chuẩn | C | MDN forced-colors | web 09 |
| 15 | Hai trạng thái đối nghĩa (thành công ↔ lỗi, `action` ↔ `danger`) khác nhau cả **độ sáng**, hoặc luôn kèm icon + chữ; kiểm bằng mô phỏng deutan | ΔE_OK deutan đo | chung | Chuẩn | A (1.4.1) + E (số) | WCAG 1.4.1 · Machado 2009 (đo) | web 06 §3 (mobile 08 đã có) |
| 16 | Không dùng hai màu nhấn chỉ khác sắc lam ↔ tím cho hai nghĩa khác nhau (trùng với mù lục) | ΔE 0.004 | chung | Chuẩn | E (đo) | mô phỏng LMS | web 06 §1 · gói ngành giáo dục |
| 17 | `data-*`: xen độ sáng giữa series kề (thấp / cao), theo mẫu thứ tự Carbon 14 màu | — | chung | Chuẩn | C | Carbon data-viz palettes | web 06 §5 + token.md |
| 18 | Thang tuần tự: Sáng đậm = lớn; Tối sáng = lớn; phân kỳ giữ nguyên hai theme | — | chung | Chuẩn | C | Carbon | web 06 §5 (đã có một phần — thêm câu Tối) |
| 19 | Ở Tối, màu nhấn chữ / icon lấy bậc ≥ 4.5:1 trên nền tối (thang Ant Tối: bậc 7–8), không dùng lại bậc Sáng | 4.5:1 | chung | Sàn | A + E | WCAG · đo Ant dark | web 06 §8 |
| 20 | Hover nút đặc trên nền sáng **đậm hơn** (giữ tương phản chữ trắng), không sáng hơn kiểu Ant | — | chung | Chuẩn | C | Carbon · Fluent | web 06 §6 |
| 21 | Gói dùng antd phải đè `colorBorder` (≥ 3:1), `colorTextTertiary` / placeholder (≥ 4.5:1), seed `colorPrimary` đạt 4.5:1 | 3 / 4.5 | web | Sàn | A | WCAG 1.4.3, 1.4.11 · đo antd | web phụ lục mới / 13 |
| 22 | Một bộ icon cho cả sản phẩm; cùng cấp cùng bộ / phong cách / nét / cỡ; ghi bộ + phiên bản + bảng khái niệm trong `DESIGN.md` | 1 | chung | Chuẩn | C | HIG Icons · Lucide | **chương icon mới** (web 04 §1 rút về đây) · mobile 13 |
| 23 | Chọn bộ theo giấy phép: Lucide ISC, Tabler / Phosphor MIT, Material Apache 2.0, Carbon Apache 2.0; FA Free CC BY (ghi công); **SF Symbols chỉ nền tảng Apple, cấm logo / icon app** | — | chung | Sàn (giấy phép) | A (pháp lý) | LICENSE từng repo · HIG SF Symbols | chương icon mới |
| 24 | Cỡ icon 16 / 20 / 24 (+ 32 / 48 trạng thái rỗng); 16–20 đi chữ 14–16; căn giữa dọc với chữ, không baseline | 16·20·24 | chung | Chuẩn | C | Carbon icons | chương icon mới (web) · mobile token.md (`size-icon`) |
| 25 | Nét icon = độ đậm chữ kề (Lucide 2 với chữ 500–600; Phosphor Regular 1.5 với chữ 400); không trộn độ nét | — | chung | Chuẩn | D | HIG · Lucide · Material wght | chương icon mới |
| 26 | Outline mặc định, **filled = đang chọn**; bộ không có fill (Lucide) không dùng cho tab mobile trừ khi tự vẽ fill | — | chung | Chuẩn | D | HIG SF Symbols · Material FILL | chương icon mới · mobile 01 / 10 |
| 27 | Icon mang nghĩa ≥ 3:1 (sàn), khuyên 4.5:1 như chữ | 3 / 4.5 | chung | Sàn / Chuẩn | A / C | WCAG 1.4.11 · Carbon | chương icon mới |
| 28 | Nút chỉ icon có tên = hành động; icon trang trí ẩn; hành động hiếm có chữ | — | chung | Sàn | A | WCAG 1.1.1 / 4.1.2 · HIG | chương icon mới (web 04 đã có một phần) |
| 29 | Material Symbols: opsz = cỡ hiển thị; GRAD −25 ở Tối; FILL chuyển 0 → 1 khi chọn; web font subset `icon_names` | — | chung (Android / web) | Hoàn thiện | C | Google Fonts Material Symbols | chương icon mới |
| 30 | SF Symbols: weight khớp chữ, scale đổi độ nhấn; rendering mode Hierarchical cho chiều sâu, Multicolor chỉ khi màu mang nghĩa; màu hệ thống | — | mobile (iOS) | Chuẩn | C | HIG SF Symbols | mobile chương icon mới |
| 31 | Lucide ≥ 1.0: dùng tên chính (`trash`, `triangle-exclamation-point`…), tên cũ là alias | — | chung | Hoàn thiện | E | lucide-static 1.82.0 tags.json | chương icon mới · `goi/viomni.md` |
| 32 | Token file theo DTCG 2025.10 (`.tokens.json`, `$value` / `$type` / `$description`, alias `{…}`, màu object `colorSpace`), theme qua Resolver `modifiers` | 2025.10 | chung | Hoàn thiện | C | designtokens.org | web 06 §6 (thay dòng DTCG) · mobile 13 |
| 33 | Tên semantic trong token file trùng tên lõi; Tối / hc là context, không phải tên token mới | — | chung | Chuẩn | E | Resolver module | web 06 §6 |
| 34 | Tailwind v4: `@theme inline` cho biến tham chiếu biến; `--color-*: initial` xoá bảng mặc định | — | web | Chuẩn | C | tailwindcss.com/docs/theme | web phụ lục shadcn-tailwind |
| 35 | Flutter: token → `ColorScheme` (bảng ánh xạ ở D) + `ThemeExtension` cho vai M3 không có; màn không đọc hex | 0 hex | mobile | Chuẩn | D | M3 + mobile 10 | mobile 10 / token.md |
| 36 | Bảng màu theo ngành chỉ là điểm xuất phát khi chưa có logo; mọi màu phải qua bảng đo (nền nút chữ trắng / chữ / chỉ trang trí) trước khi vào `DESIGN.md` | — | chung | Chuẩn | B (liên tưởng) + E | Labrecque & Milne · Jonauskaite | web 13 + gói ngành · mobile 13 |
| 37 | Nhấn ngành ecom cam: cam thương hiệu đụng `warning` → đổi `warning` sang hổ phách + icon, hoặc giữ chữ trên mọi nhãn cảnh báo | — | chung | Chuẩn | E | đo (1.12) + qđ 31 | gói ngành ecom |

## Chỗ chưa chắc

1. **Quy tắc "chênh tone 40 → 3:1, 50 → 4.5:1" của M3**: không đọc được trang m3.material.io; chỉ thấy trong mô tả bên thứ ba (cogentcore HCT). Đo thật: T50 với T100 = **4.46:1** (trượt nhẹ) → ghi "≈", lấy chênh ≥ 52 nếu cần chắc.
2. **Tên token Atlassian** `color.border.bold`, `color.link.visited`, `color.background.brand.subtlest`, chart tokens: trang foundations không liệt kê; cần đọc https://atlassian.design/components/tokens/all-tokens.
3. **Giá trị hex màu hệ thống iOS** (systemBlue #007AFF, systemRed #FF3B30, systemGreen #34C759, systemOrange #FF9500) lấy theo bảng HIG các bản trước — JSON HIG hiện chỉ có ảnh mẫu; HIG dặn không hard-code. Bản tăng tương phản chưa kiểm.
4. **Fluent 2**: trang color không nêu thang brand 10–160 hay số tương phản; chưa đọc trang token Fluent.
5. **AntV palette** (màu biểu đồ Ant): chưa đọc.
6. **Style Dictionary** định dạng `flutter/class.dart` và mức hỗ trợ Resolver; **Terrazzo** hỗ trợ 2025.10 — chưa kiểm.
7. **API tương phản mobile** (`colorSchemeContrast`, `MediaQuery.highContrastOf`, `UiModeManager.getContrast` API 34) — từ hiểu biết tài liệu API, chưa chạy thử.
8. **SF Symbols** ngoài các tên † (bảng HIG) chưa kiểm bằng app SF Symbols; tên có thể đổi theo bản (vd `doc.on.doc` → `document.on.document` ở bản 2025).
9. **Mô phỏng mù màu** dùng ma trận Machado 2009 mức 1 trên sRGB tuyến tính + khoảng cách OKLab; ngưỡng "≈ trùng < 0.05" là ước lượng của tôi (E), chưa đối chiếu công cụ chuẩn (Sim Daltonism, Chrome DevTools).
10. **Fintech VN**: bảng điện chứng khoán VN dùng tím (trần) / xanh lam (sàn) / vàng (tham chiếu) / xanh lá (tăng) / đỏ (giảm) — quy ước thị trường, chưa tìm nguồn chính thức; nếu gói fintech có bảng giá thì cần kiểm.
11. **Số icon**: Lucide 2.124 (tags) vs 2.437 (file, gồm alias); Material Symbols 4.304 tên trong codepoints (có thể gồm alias); Phosphor 1.512 (core 2.1.1). Số thay đổi theo bản.
12. **M3 tonal elevation**: tài liệu Compose còn nói phủ màu `primary` theo độ cao; mã material-color-utilities 0.3.0 dùng `surface-container-*`. Hai cách cùng tồn tại trong Compose (`tonalElevation`) — chọn surface-container cho mã mới là suy luận (E).
