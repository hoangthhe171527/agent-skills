# Phụ lục — file token theo W3C DTCG 2025.10

Mục đích: một file nguồn sự thật cho token (06 §6), đọc được bởi công cụ, xuất ra CSS / Tailwind / Flutter mà không đổi tên lõi.
Đọc khi: dựng hệ token mới, đưa token từ Figma / công cụ sang code, cần Sáng / Tối / hc cho nhiều nền tảng (web + app), viết script sinh theme.

Trạng thái: Design Tokens Community Group công bố **bản ổn định đầu tiên 2025.10** (28/10/2025) gồm ba module **Format**, **Color**, **Resolver**. Bản nháp sống ghi "không triển khai bản này" → **đích là 2025.10**.

## 1. Định dạng

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| File JSON, đuôi `.tokens.json` (hoặc `.tokens`); media type `application/design-tokens+json` | — | [chung] | Hoàn thiện | DTCG Format · C |
| Token = object có `$value` (bắt buộc); thêm `$type`, `$description`, `$deprecated`, `$extensions` (khoá reverse-domain, công cụ phải giữ nguyên) | — | [chung] | Hoàn thiện | DTCG Format · C |
| Group = object không có `$value`; `$type` khai ở group được kế thừa xuống; công cụ **không đoán** `$type` từ giá trị | — | [chung] | Hoàn thiện | DTCG Format · C |
| Tên không bắt đầu `$`, không chứa `{` `}` `.` | — | [chung] | Sàn (file hỏng) | DTCG Format · C |
| Alias `"{color.blue.600}"` trỏ cả giá trị; `$ref` JSON Pointer trỏ một phần; vòng tham chiếu = lỗi | — | [chung] | Hoàn thiện | DTCG Format · C |
| Màu là object `{ colorSpace, components, alpha, hex }`; `colorSpace` ∈ `srgb`, `oklch`, `display-p3`, `oklab`, `lab`, `lch`, `hsl`…; `hex` là dự phòng 6 chữ số | — | [chung] | Hoàn thiện | DTCG Color · C |
| `$type` khác: `dimension` (`{value, unit: "px"\|"rem"}`), `fontFamily`, `fontWeight`, `duration` (`{value, unit: "ms"\|"s"}`), `cubicBezier`, `number`; ghép: `border`, `shadow`, `transition`, `typography`, `gradient`, `strokeStyle` | — | [chung] | Hoàn thiện | DTCG Format · C |
| Mỗi token semantic màu ghi tỉ lệ tương phản đã đo trong `$description` | — | [chung] | Chuẩn | 06 §6 · Carbon · C |
| Tên semantic trùng tên lõi (`action`, `ink-muted`) để chuyển 1–1 sang `--action`; Tối / hc là **ngữ cảnh** của Resolver, không phải token mới (`action-dark` ✗) | — | [chung] | Chuẩn | DTCG Resolver · E |

```json
{
  "color": { "$type": "color",
    "blue": { "600": { "$value": { "colorSpace": "oklch", "components": [0.546, 0.215, 262.9], "hex": "#2563eb" } } } },
  "action": { "$type": "color", "$value": "{color.blue.600}",
    "$description": "Nút chính, liên kết. 5.17:1 với action-ink; 4.94:1 trên bg." }
}
```
(ví dụ — số là của `#2563EB`)

## 2. Theme qua Resolver

File `.resolver.json`: `version: "2025.10"`, `sets` (nhóm file token), `modifiers` (mỗi modifier ≥ 2 `contexts`, có `default`), `resolutionOrder` (sau đè trước). Công cụ nhận đầu vào `{ "theme": "dark", "contrast": "high" }` → gộp → giải alias.

```json
{
  "version": "2025.10",
  "sets": { "base": { "sources": [ { "$ref": "primitive/color.tokens.json" }, { "$ref": "semantic/spacing.tokens.json" } ] } },
  "modifiers": {
    "theme":    { "default": "light", "contexts": { "light": [ { "$ref": "semantic/color.light.tokens.json" } ], "dark": [ { "$ref": "semantic/color.dark.tokens.json" } ] } },
    "contrast": { "default": "normal", "contexts": { "normal": [], "high": [ { "$ref": "theme/hc.{theme}.tokens.json" } ] } }
  },
  "resolutionOrder": [ { "$ref": "#/sets/base" }, { "$ref": "#/modifiers/theme" }, { "$ref": "#/modifiers/contrast" } ]
}
```
(phác — cú pháp `{theme}` trong đường dẫn là minh hoạ; kiểm lại mục `sources` / `$ref` trong đặc tả Resolver trước khi dùng)

## 3. Cây thư mục

```
tokens/
  primitive/
    color.tokens.json          # color.gray.50…950, color.blue.50…950 — oklch + hex, tỉ lệ với trắng / đen
    dimension.tokens.json      # size.*, radius-raw.*, shadow-raw.*
    typography.tokens.json     # fontFamily.*, fontWeight.*, fontSize.*
  semantic/
    color.light.tokens.json    # bg, surface-1…3, ink, action = "{color.blue.600}", danger-tint…
    color.dark.tokens.json     # cùng tên, giá trị Tối
    spacing.tokens.json · radius.tokens.json · elevation.tokens.json · motion.tokens.json · z.tokens.json
  theme/
    hc.light.tokens.json       # chỉ các token đổi ở hc (token.md §Tăng tương phản)
    hc.dark.tokens.json
    density.compact.tokens.json · density.comfortable.tokens.json
  component/
    button.tokens.json         # button.primary.bg = "{action}" — tuỳ chọn
  <san-pham>.resolver.json
```

Lớp primitive / semantic / component = 3 lớp của 06 §6. Thành phần chỉ đọc semantic / component.

## 4. Xuất ra nền tảng

| Đích | Cách | Ghi chú |
|---|---|---|
| **CSS custom properties** | `:root { --action: … }` (Sáng), `[data-theme="dark"]`, `@media (prefers-color-scheme: dark)`, `@media (prefers-contrast: more)` / `[data-contrast="more"]` | Chỉ xuất semantic (+ component); primitive có thể không xuất. Khung CSS → `token.md` §CSS mẫu |
| **Tailwind v4** | `@theme inline { --color-action: var(--action); --color-ink-muted: var(--ink-muted); … }` | `inline` vì biến trỏ biến (không `inline` → `var()` giải ở `:root`, sai theme). `--color-*: initial;` trước khối để **xoá bảng mặc định** (chặn `bg-blue-500` lọt vào màn). Ánh xạ shadcn → `phu-luc-shadcn-tailwind.md` |
| **Flutter** | sinh `ColorScheme` (light / dark / highContrastLight / highContrastDark) + `ThemeExtension<AppColors>` | bảng dưới; màn chỉ đọc `Theme.of(context).colorScheme` / extension, không hex |
| **Style Dictionary v4+** | đọc DTCG ("first-class support"), có định dạng CSS, JS, Android, iOS, Flutter | **chưa đủ 2025.10** (object màu, Resolver) → kiểm bản đang dùng; dự kiến v5. Terrazzo là lựa chọn khác — chưa kiểm mức hỗ trợ |

**Flutter — token lõi → `ColorScheme`:**

| `ColorScheme` | Token web | Token mobile |
|---|---|---|
| `primary` / `onPrimary` | `action` / `action-ink` | `accent` (nền nút: `accent-fill`) / `on-accent` |
| `primaryContainer` / `onPrimaryContainer` | `action-tint` / `action-tint-ink` | `accent-tint` / `accent-ink` |
| `surface` · `surfaceContainerLow…Highest` | `bg` · `surface-1…3`, `fill` | `canvas` · `card`, `sheet`, `fill` |
| `onSurface` / `onSurfaceVariant` | `ink` / `ink-muted` | `ink` / `muted` |
| `outline` / `outlineVariant` | `line-strong` / `line` | `field-edge` / `sep` |
| `error` · `errorContainer` · `onErrorContainer` | `danger` · `danger-tint` · `danger-ink` | `notify-dot`* · `danger-tint` · `danger-ink` |
| `inverseSurface` · `onInverseSurface` · `inversePrimary` | `inverse-surface` · `inverse-ink` · `inverse-action` | `inverse-surface` · `inverse-ink` · `inverse-accent` |
| `scrim` | `scrim` | `scrim` |
| **ThemeExtension** | `success*`, `warning*`, `info*`, `selected`, `data-1…8`, `link-visited` | `success-*`, `warning-*`, `tone-*`, `notify-dot`, `switch-on`, `glass*` |

\* mobile không có `danger` đặc riêng; nút phá huỷ đặc dùng theo gói. Không dùng `ColorScheme.fromSeed` mặc định (TonalSpot làm nhạt màu thương hiệu) — sinh từ token, hoặc `dynamicSchemeVariant: fidelity` (phụ lục hệ màu §3).

## Soát nhanh

- Đuôi `.tokens.json`; mọi token có `$value`, `$type` khai ở group; màu là object có `colorSpace` + `hex`.
- Tên semantic = tên lõi; Tối / hc / mật độ là ngữ cảnh Resolver, không hậu tố tên.
- `$description` của semantic màu ghi tỉ lệ tương phản đo được.
- Tailwind v4: `@theme inline` + `--color-*: initial`.
- Flutter: `ColorScheme` + `ThemeExtension`, không `fromSeed` TonalSpot khi giữ thương hiệu.
- Style Dictionary: kiểm hỗ trợ 2025.10 trước khi dựa vào object màu / Resolver.
