# Phụ lục — shadcn/ui + Tailwind v4 (và nguyên tắc cho nền khác)

Mục đích: nối token lõi (`token.md`) vào shadcn/ui + Tailwind v4 mà không đổi tên lõi, tránh các bẫy đã biết.
Đọc khi: dự án dùng shadcn/ui / Tailwind; dựng `globals.css`; thêm thành phần mới; soát code có `hsl(var(--x))`, `z-50`, `tailwindcss-animate`, `useToast`.

Trước khi đụng config: kiểm Tailwind v3 hay v4 (`package.json`, có `tailwind.config.*` hay `@import "tailwindcss"` + `@theme`). Phụ lục viết cho v4 + shadcn hiện tại (biến màu lưu `oklch(...)` đầy đủ).

## 1. Ánh xạ token lõi → biến shadcn

Lõi giữ tên của mình; biến shadcn trỏ vào token lõi. Màn và thành phần mới gọi utility theo tên shadcn (`bg-primary`) hoặc tên lõi đã nối (`bg-danger-tint`) — không gọi palette thô (`bg-blue-600`, `bg-white`).

| Token lõi | Biến shadcn | Ghi chú |
|---|---|---|
| `bg` | `--background` | |
| `ink` | `--foreground` | cũng là `--card-foreground`, `--popover-foreground`, `--accent-foreground`, `--secondary-foreground` |
| `surface-1` | `--card` | |
| `surface-2` | `--popover` | |
| `surface-3` | *(thêm)* `--surface-3` | Dialog / Sheet của shadcn dùng `bg-background` → sửa trong `components/ui/dialog.tsx`, `sheet.tsx` thành `bg-surface-3` |
| `action` | `--primary` | **Màu nhấn = `primary`**, không phải `accent` |
| `action-ink` | `--primary-foreground` | |
| `action-hover` | *(thêm)* `--primary-hover` | thay `hover:bg-primary/90` trong `button.tsx` bằng `hover:bg-primary-hover` (hoặc giữ `/90` nếu gói chấp nhận — chọn một) |
| `selected` | `--accent` | ⚠ shadcn `accent` = **nền hover / đang chọn** của ghost, outline, mục menu, mục sidebar — không phải màu nhấn |
| `surface-1-hover` | *(dùng chung)* `--accent` | shadcn dùng một biến cho cả hover và chọn; muốn tách → thêm `--hover` và sửa class `hover:bg-accent` trong thành phần |
| `fill` | `--secondary`, `--muted` | nút phụ, nền ô tìm, nền khối nhạt |
| `ink-muted` | `--muted-foreground` | ≥ 4.5:1 — kiểm lại vì `muted-foreground` mặc định của shadcn đặt trên `muted` |
| `line` | `--border` | |
| `line-strong` | `--input` | ⚠ shadcn mặc định `--input` = `--border` (nhạt, < 3:1) → phải đặt `line-strong` (WCAG 1.4.11) |
| `focus` | `--ring` | |
| `danger` | `--destructive` | |
| `danger-on` | *(thêm)* `--destructive-foreground` | bản shadcn mới có thể không còn biến này (dùng `text-white`) → thêm lại, sửa `button.tsx` |
| `success` / `warning` / `info` + `-tint` / `-ink`, `danger-tint` / `danger-ink` | *(thêm)* cùng tên lõi | shadcn chỉ có `destructive` |
| `data-1`…`data-5` | `--chart-1`…`--chart-5` | |
| `data-6`…`data-8` | *(thêm)* `--chart-6`…`--chart-8` | |
| `scrim` | *(thêm)* `--scrim` | thay `bg-black/50` cứng trong overlay của dialog / sheet / drawer |
| sidebar | `--sidebar` → `surface-1` (hoặc `bg`) · `--sidebar-foreground` → `ink` · `--sidebar-primary` / `-foreground` → `action` / `action-ink` · `--sidebar-accent` / `-foreground` → `selected` / `ink` · `--sidebar-border` → `line` · `--sidebar-ring` → `focus` | |
| `radius-s` · `radius-m` · `radius-l` | `--radius-sm` · `--radius-md` · `--radius-lg` | shadcn sinh từ `--radius` (sm = r−4, md = r−2, lg = r, xl = r+4) → nối thẳng từng bậc lõi; kiểm class `rounded-*` trong `components/ui` |

```css
@import "tailwindcss";
@import "tw-animate-css";
@custom-variant dark (&:is([data-theme="dark"] *));   /* hoặc .dark nếu dùng next-themes attribute="class" */

:root {
  /* token lõi: chép từ token.md §CSS mẫu */
  --background: var(--bg);           --foreground: var(--ink);
  --card: var(--surface-1);          --card-foreground: var(--ink);
  --popover: var(--surface-2);       --popover-foreground: var(--ink);
  --primary: var(--action);          --primary-foreground: var(--action-ink);
  --secondary: var(--fill);          --secondary-foreground: var(--ink);
  --muted: var(--fill);              --muted-foreground: var(--ink-muted);
  --accent: var(--selected);         --accent-foreground: var(--ink);
  --destructive: var(--danger);      --destructive-foreground: var(--danger-on);
  --border: var(--line);  --input: var(--line-strong);  --ring: var(--focus);
  --chart-1: var(--data-1); /* … */  --chart-5: var(--data-5);
}

@theme inline {
  --color-background: var(--background);  --color-foreground: var(--foreground);
  --color-card: var(--card);  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);  --color-primary-foreground: var(--primary-foreground);
  --color-primary-hover: var(--action-hover);
  --color-secondary: var(--secondary);  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);  --color-input: var(--input);  --color-ring: var(--ring);
  --color-surface-3: var(--surface-3);  --color-scrim: var(--scrim);
  --color-success: var(--success);  --color-success-tint: var(--success-tint);  --color-success-ink: var(--success-ink);
  --color-warning: var(--warning);  --color-warning-tint: var(--warning-tint);  --color-warning-ink: var(--warning-ink);
  --color-info: var(--info);        --color-info-tint: var(--info-tint);        --color-info-ink: var(--info-ink);
  --color-danger-tint: var(--danger-tint);  --color-danger-ink: var(--danger-ink);
  --color-chart-1: var(--chart-1); /* … */
  --radius-sm: var(--radius-s);  --radius-md: var(--radius-m);  --radius-lg: var(--radius-l);
}
```

Giá trị Tối đặt ở `[data-theme="dark"]` (hoặc `.dark`) — chỉ đè token lõi tầng semantic; các dòng `--primary: var(--action)` giữ nguyên, tự theo.

## 2. Mốc responsive ↔ Tailwind

Mặc định Tailwind: `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1536. Lõi: 600 · 840 · 1200 · 1600 (03 §8). Sidebar → drawer và hộp thư 3 khung → 1 khung ở **< 840** (01, 02).

| Cách | Khi | Làm |
|---|---|---|
| A. Đè mặc định | dự án mới | `@theme { --breakpoint-sm: 37.5rem; --breakpoint-md: 52.5rem; --breakpoint-lg: 75rem; --breakpoint-xl: 100rem; --breakpoint-2xl: initial; }` → `md:` = 840 |
| B. Thêm tên, giữ mặc định | dự án có sẵn, nhiều class `md:` / `lg:` đang chạy | `@theme { --breakpoint-expanded: 52.5rem; }` → dùng `expanded:` cho sidebar / hộp thư / master–detail; các mốc khác ánh xạ gần: 600 ≈ `sm`, 1200 ≈ `xl` (1280), 1600 ≈ `2xl` (1536) |

- Không dùng `max-[840px]:` / `min-[...]` rải rác trong màn (kiem-token bắt giá trị tuỳ ý) — đặt tên mốc trong `@theme`.
- Container query có sẵn ở v4: `@container` trên cha, `@md:` / `@lg:` trên con (03 §8: thành phần dùng container query).
- `h-screen` / `min-h-screen` → `min-h-dvh`; thêm `overflow-x: clip` cho `html, body` (03 §10).
- v4 bỏ `container.center / padding` trong config → `@utility container { … }` hoặc `mx-auto max-w-(--container-mkt) px-4`.

## 3. Control và khoảng

| Lõi | Tailwind | Ghi chú |
|---|---|---|
| `control-xs` 24 | `h-6` / `size-6` | nút icon trong ô bảng |
| `control-sm` 32 | `h-8` | shadcn `size="sm"` |
| `control-md` 36 \| 40 (gói) | `h-9` \| `h-10` | shadcn new-york mặc định `h-9`; gói chọn 40 → sửa `default` trong `cva` của `button.tsx`, `input.tsx`, `select.tsx` **cùng lúc** |
| `control-lg` 48 | `h-12` | shadcn `size="lg"` là `h-10` — **không** bằng `control-lg`; thêm size `xl` hoặc sửa `lg` theo gói |
| `space-N` | `N / 4` đơn vị (`space-16` = `p-4`, `space-24` = `gap-6`) | `--spacing: 0.25rem` mặc định v4 |
| `row-h` | `h-(--row-h)` | đặt trong `table.tsx`, không trong màn |

- Một bộ cỡ trong toàn dự án: không để `h-9` (shadcn) và `h-10` (spec cũ) cùng tồn tại (qđ 7).
- Phần tử vuông: `size-*`, không ghép `w-* h-*`.
- Mật độ: đè token mật độ lõi (`--control-default`, `--row-h`, `--cell-px`, `--gap-control`, `--toolbar-group-gap`, `--form-gap`, `--form-gap-inset`) bằng `[data-density]`, dùng qua `h-(--control-default)`, `gap-(--gap-control)`; `--space-*` không đổi theo mật độ; **không** đè `--spacing` của Tailwind — mọi `h-*`, `w-*` cũng nhân theo nó, control co theo (bẫy 7).

## 4. Bẫy đã biết

| # | Bẫy | Sửa |
|---|---|---|
| 1 | Bọc `hsl(var(--x))` quanh biến đang chứa `oklch(...)` → màu vỡ **im lặng** (thường thành đen / trong suốt) | v4: dùng thẳng `var(--x)`. Tìm `hsl(var(` trong `tailwind.config*`, CSS, `style={}` |
| 2 | Lưu kênh HSL trần (`--primary: 222 47% 11%`) theo kiểu v3 trong dự án v4 | đổi sang giá trị màu đầy đủ `oklch(...)`; `bg-primary/50` vẫn chạy ở v4 |
| 3 | `tailwindcss-animate` (plugin v3) | v4: `tw-animate-css` (`@import "tw-animate-css";`) |
| 4 | `useToast` / `<Toaster>` cũ của shadcn | Sonner (`npx shadcn@latest add sonner`); cấu hình theo qđ 3: toast không nút 5–8 s, có nút / lỗi `duration: Infinity`; vị trí theo gói |
| 5 | CLI `npx shadcn-ui@latest` | `npx shadcn@latest` |
| 6 | Đặt tên `--spacing-sm` / `--spacing-md` / `--spacing-lg` trong `@theme` → đè luôn `max-w-sm`, `w-md`… (v4 tra namespace spacing trước `--container-*`) | không dùng tên `--spacing-*` cho token riêng; token lõi để `--space-*` ngoài `@theme` |
| 7 | Đè `--spacing` để làm mật độ dày → `h-9` thành 18px | đè token lõi theo §3, không đè `--spacing` |
| 8 | shadcn dùng `z-50` cho mọi lớp phủ ↔ thang lõi 1000–1500 | khai báo `@utility z-modal { z-index: var(--z-modal); }` (tương tự `z-dropdown`, `z-sticky`, `z-popover`, `z-toast`, `z-tooltip`); thay `z-50` trong `components/ui` theo vai: dialog / sheet → `z-modal`; popover / dropdown / select **trong** modal → `z-popover`; tooltip → `z-tooltip`; Sonner → `z-toast`. Cấm `z-[…]` trong màn |
| 9 | `bg-white dark:bg-gray-900 border-gray-200` trong ví dụ / code cũ | `bg-card`, `border-border` — không palette thô, không `dark:` cho màu đã có token |
| 10 | Class động `bg-${color}-500` bị purge | map tĩnh variant → class đầy đủ |
| 11 | `focus:outline-none` không thay thế | `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2` (vòng 2px, cách 2px) |
| 12 | `disabled` + `pointer-events-none` trên nút cần giải thích lý do | `aria-disabled="true"` + chặn bằng JS, giữ tooltip (qđ 4) |
| 13 | Overlay `bg-black/50` cứng | `bg-scrim` |
| 14 | Dialog thiếu `DialogTitle` / `DialogDescription` | luôn có (ẩn bằng `sr-only` nếu cần) |
| 15 | Trộn Radix và Base UI trong cùng bề mặt | một họ primitive mỗi dự án |
| 16 | Variant "gradient" tím → hồng trong ví dụ `cva` | bỏ (→ 14) |
| 17 | Accordion animate `height` theo `--radix-accordion-content-height` | ngoại lệ được phép của luật "chỉ animate transform / opacity" (phần tử nhỏ, một lần) — ghi chú trong code |
| 18 | next-themes không có `suppressHydrationWarning` / `disableTransitionOnChange` | thêm cả hai; `defaultTheme="system" enableSystem` (06 §8) |

## 5. Thêm thành phần thiếu

Thiếu thành phần → thêm vào **thư viện** (`components/ui/` hoặc thư mục thành phần chung), không dựng tay trong màn.

1. Tìm trước: thành phần sẵn trong dự án → registry shadcn (`npx shadcn@latest add <ten>`) → registry cộng đồng đáng tin. Có thì dùng, chỉnh qua token.
2. Không có → tạo `components/ui/<ten>.tsx`: `cva` cho variants + sizes + `defaultVariants`, `cn()` (clsx + tailwind-merge) cho class, primitive đang dùng (Radix / Base UI) cho hành vi bàn phím / ARIA.
3. Chỉ utility semantic (`bg-card`, `text-muted-foreground`, `border-input`, `h-(--control-default)`), không hex, không palette thô; component token (nếu cần) chỉ dùng trong file đó (06 §6).
4. Đủ trạng thái: mặc định · hover · focus-visible · active · vô hiệu (`aria-disabled`) · tải · lỗi; Sáng + Tối; cỡ theo thang `control-*`.
5. Tuỳ biến lặp lại ≥ 2 lần → thêm variant trong `cva`, không chép `className` dài giữa các màn.
6. Ghi thẻ thành phần (giải phẫu, số đo, phím / ARIA) theo khuôn `thanh-phan.md`; thêm vào trang soi thành phần nếu dự án có.

## 6. Nền khác

Nguyên tắc chung: token lõi là nguồn; theme của thư viện **trỏ vào** token lõi (CSS custom properties) thay vì nhận hex riêng. Đổi theme / mật độ ở token lõi, thư viện tự theo.

| Nền | Ánh xạ chính | Lưu ý |
|---|---|---|
| Vue (shadcn-vue, Radix Vue / Reka) | cùng tên biến như §1 | ánh xạ y hệt; chỉ khác cú pháp thành phần |
| MUI | `palette.primary.main` → `action`, `contrastText` → `action-ink`; `background.default` → `bg`, `background.paper` → `surface-1`; `text.primary` / `text.secondary` → `ink` / `ink-muted`; `divider` → `line`; `error` / `success` / `warning` / `info`: `main` → sắc gốc, `light` → `-tint`, `dark` → `-ink`; `shape.borderRadius` → `radius-m` | bật `cssVariables: true` + `colorSchemes: { light, dark }` để trỏ biến; thang `zIndex` mặc định của MUI (appBar 1100, drawer 1200, modal 1300, snackbar 1400, tooltip 1500) gần thang lõi — đặt lại theo `token.md` để popover trong modal nổi đúng |
| Ant Design | `ConfigProvider theme.token`: `colorPrimary` → `action`, `colorBgBase` / `colorBgContainer` → `bg` / `surface-1`, `colorTextBase` → `ink`, `colorBorder` → `line-strong`, `colorError` / `colorSuccess` / `colorWarning` / `colorInfo`, `borderRadius` → `radius-m`, `controlHeight` → `control-default` | `algorithm: darkAlgorithm` / `compactAlgorithm` = theme Tối / mật độ dày — kiểm lại tương phản vì Ant tự sinh sắc từ màu gốc; bật `cssVar` để dùng biến |

## Soát nhanh

- Màu nhấn nối vào `--primary`; `--accent` = nền hover / đang chọn.
- Không còn `hsl(var(` quanh giá trị oklch; giá trị màu lưu `oklch(...)` đầy đủ.
- `--input` = `line-strong` (≥ 3:1), không bằng `--border`.
- Mốc 840 có tên trong `@theme` (`md` đè hoặc `expanded:`); không `max-[…]` rải rác.
- Một cỡ control mặc định (`h-9` hoặc `h-10`) cho cả nút, ô nhập, select.
- `z-50` đã thay bằng utility từ thang z lõi; không `z-[…]`.
- `tw-animate-css`, Sonner, `npx shadcn@latest`; không `--spacing-*` tự đặt trong `@theme`.
- Thành phần mới nằm trong thư viện, dùng `cva` + token semantic, đủ trạng thái.
