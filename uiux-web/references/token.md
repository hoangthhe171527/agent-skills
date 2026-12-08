# Token — tên vai trò (lõi) + giá trị mặc định

Mục đích: hợp đồng tên dùng cho mọi web; giá trị dưới đây là **mặc định trung tính** để dựng ngay, gói thương hiệu (→ 13, `goi/<ten>.md`, `DESIGN.md`) thay giá trị — **không đổi tên**.
Đọc khi: tạo `:root`, viết `DESIGN.md`, ánh xạ sang thư viện (→ `phu-luc-shadcn-tailwind.md`), soát hex thô.

File token (JSON DTCG 2025.10, cây thư mục, xuất sang CSS / Tailwind / Flutter) → `phu-luc-token-dtcg.md`. Quy ước: màu viết `oklch(L C H)`; số = px (token mật độ ghi giá trị chuẩn; code viết `rem`, 1rem = 16px). "**gói**" = gói quyết, giá trị ghi bên cạnh chỉ là tham chiếu. Tỉ lệ tương phản dưới đây **đã đo** bằng `scripts/do-tuong-phan.mjs` (27/11: OKLCH → sRGB 8 bit, ép gam CSS Color 4, WCAG 2; làm tròn xuống 1 số lẻ; chi tiết `nghien-cuu/do-token-mau.md`) — gói thay giá trị thì **chạy lại script** (exit 1 = có cặp trượt). Cách dùng màu → 06; chữ → 05; khoảng / mật độ → 03.

## Màu

Mặc định trung tính: xám chroma 0, màu nhấn xanh dương tham chiếu (hue 262). Gói thường chỉ cần thay 4 token `action*` + `focus` + `selected` (+ pha hue vào xám nếu muốn).

| Token | Sáng | Tối | Dùng · tương phản |
|---|---|---|---|
| `bg` | `oklch(0.975 0 0)` | `oklch(0.18 0 0)` | Nền trang, nền shell [app]. |
| `surface-1` | `oklch(1 0 0)` | `oklch(0.21 0 0)` | Thẻ, panel, bảng, sidebar (gói có thể dùng `bg`). |
| `surface-2` | `oklch(1 0 0)` | `oklch(0.24 0 0)` | Menu, popover, dropdown, toast — đi cặp `elev-2`. |
| `surface-3` | `oklch(1 0 0)` | `oklch(0.27 0 0)` | Modal, drawer — đi cặp `elev-3`. Sáng: ba lớp cùng trắng, phân biệt bằng bóng; Tối: +0.03 L mỗi bậc (qđ 14). |
| `surface-1-hover` | `oklch(0.965 0 0)` | `oklch(0.24 0 0)` | Nền hover hàng bảng, mục danh sách, mục menu. Không mang nghĩa "đang chọn". *(thêm)* |
| `fill` | `oklch(0.955 0 0)` | `oklch(0.30 0 0)` | Nền nút phụ / nút nhẹ, ô tìm, rãnh thanh tiến độ, nền avatar chữ cái. *(thêm)* |
| `ink` | `oklch(0.21 0 0)` | `oklch(0.93 0 0)` | Chữ chính, số tiền, icon chính. Sáng 17.7:1 / `surface-1`, 16.5:1 / `bg`; Tối 15.2:1 / `bg`, 12.3:1 / `surface-3`. |
| `ink-muted` | `oklch(0.50 0 0)` | `oklch(0.72 0 0)` | Chữ phụ, nhãn cột, placeholder, giờ. Sáng 6.0 / `surface-1..3`, 5.6 / `bg`, 5.2 / `fill`, 5.1 / `selected`, 5.1–5.4 / mọi `*-tint`; Tối 7.5 / `bg`, 6.0 / `surface-3`, 5.4 / `fill`, 5.0 / `selected`, 5.3–5.6 / `*-tint`. Không bao giờ < 4.5:1 trên **bất kỳ** nền nào nó đứng; không thêm alpha (`/80`, `opacity`) — 06 §4. |
| `ink-disabled` | `oklch(0.70 0 0)` | `oklch(0.48 0 0)` | Chữ control vô hiệu (miễn tương phản, WCAG 1.4.3). Lý do kề bên dùng `ink-muted`. *(thêm)* |
| `line` | `oklch(0.915 0 0)` | `oklch(0.32 0 0)` | Kẻ trang trí: kẻ hàng bảng, chia khối, viền thẻ. Không làm ranh giới duy nhất của control. |
| `line-strong` | `oklch(0.60 0 0)` | `oklch(0.60 0 0)` | Viền ô nhập, checkbox, radio, công tắc tắt, nút viền. Sáng 3.9 / `surface-1`, 3.6 / `bg`, 3.4 / `fill`; Tối 4.7 / `bg`, 3.8 / `surface-3`, 3.4 / `fill`. ≥ 3:1. |
| `action` | `oklch(0.46 0.19 262)` **gói** | `oklch(0.72 0.14 262)` **gói** | Nút chính, liên kết, ✓ đã chọn, thanh tiến độ, mục bấm được. Sáng 6.9 / `bg`, 7.4 / `surface-1`, 6.5 / `fill` (đọc được làm chữ liên kết); Tối 7.4 / `bg`, 6.0 / `surface-3`, 5.4 / `fill`. |
| `action-hover` | `oklch(0.41 0.19 262)` **gói** | `oklch(0.77 0.13 262)` **gói** | Hover / nhấn của nút chính, liên kết. |
| `action-ink` | `oklch(1 0 0)` | `oklch(0.18 0.02 262)` | Chữ / icon trên `action`. Sáng 7.4 (9.2 trên hover); Tối 7.4 (8.9 trên hover) — nút sáng chữ tối. Gói muốn nút Tối chữ trắng → tách `action` (chữ) và nền nút đậm hơn (→ 06 §8). |
| `action-tint` | `oklch(0.95 0.035 262)` **gói** | `oklch(0.30 0.06 262)` **gói** | Nền nút phụ tông nhấn, nhãn "mới" / gợi ý, chip gợi ý bấm được. Không thay `selected` (06 §1). Với nền: không đòi (1.16:1). *(thêm)* |
| `action-tint-ink` | `oklch(0.42 0.17 262)` **gói** | `oklch(0.85 0.08 262)` **gói** | Chữ / icon trên `action-tint`. Sáng 7.5:1, Tối 8.6:1 trên tint. *(thêm)* |
| `selected` | `oklch(0.95 0.03 262)` **gói** | `oklch(0.32 0.05 262)` **gói** | Nền đang chọn: hàng đã chọn, mục sidebar hiện tại, tab / chip chọn. Chữ trên nó `ink` (Sáng 15.3; Tối 10.3), `ink-muted` 5.1 · 5.0, vạch `action` 6.4 · 5.0. Kèm tín hiệu thứ hai (vạch `action`, đậm) — qđ 18. |
| `focus` | `oklch(0.46 0.19 262)` | `oklch(0.72 0.14 262)` | Vòng focus: `outline: 2px solid; outline-offset: 2px`. ≥ 3:1 trên mọi nền đặt nó: Sáng 6.5–7.4, Tối 5.4–7.4. |
| `danger` | `oklch(0.53 0.20 27)` | `oklch(0.70 0.17 25)` | Icon, viền ô lỗi, chấm, nền nút phá huỷ đặc. Sáng 5.8 / `surface-1`, 5.4 / `bg`; Tối 6.5 / `bg`, 6.1 / `surface-1`. |
| `danger-on` | `oklch(1 0 0)` | `oklch(0.18 0 0)` | Chữ trên nền `danger` (nút "Xoá 3 đơn"). 5.8 · 6.5. *(thêm)* |
| `danger-tint` | `oklch(0.96 0.025 27)` | `oklch(0.30 0.06 27)` | Nền nhãn lỗi / quá hạn, banner lỗi, nền ô có lỗi (tuỳ gói). |
| `danger-ink` | `oklch(0.45 0.17 27)` | `oklch(0.82 0.10 27)` | Chữ trên `danger-tint`; chữ lỗi dưới ô; số giảm xấu. 7.1 · 7.6 trên tint; ≥ 7.5 trên `bg` / `surface-1`. |
| `success` | `oklch(0.55 0.14 150)` | `oklch(0.72 0.15 150)` | Icon ✓, chấm hoàn tất, đoạn biểu đồ "đạt". Sáng 4.5 / `surface-1`, 4.2 / `bg`; Tối 7.5. Không làm nền chữ trắng. |
| `success-tint` | `oklch(0.96 0.03 150)` | `oklch(0.30 0.05 150)` | Nền nhãn hoàn tất, banner thành công. |
| `success-ink` | `oklch(0.42 0.11 150)` | `oklch(0.82 0.12 150)` | Chữ trên `success-tint`; số tăng tốt. 7.2 · 7.9 trên tint. |
| `warning` | `oklch(0.62 0.14 65)` | `oklch(0.78 0.14 75)` | Icon cảnh báo, chấm "sắp hạn". Sáng 3.7 / `surface-1`, 3.5 / `bg` — chỉ icon / dấu, không làm chữ. |
| `warning-tint` | `oklch(0.96 0.04 85)` | `oklch(0.30 0.05 75)` | Nền nhãn chờ / chưa xong, banner cảnh báo. |
| `warning-ink` | `oklch(0.45 0.10 60)` | `oklch(0.85 0.12 80)` | Chữ trên `warning-tint`. 6.7 · 8.6. Nền vàng luôn chữ tối. |
| `info` | `oklch(0.52 0.15 245)` | `oklch(0.74 0.12 240)` | Icon thông tin. Sáng 5.3 / `surface-1`, 5.0 / `bg`; Tối 7.8. |
| `info-tint` | `oklch(0.96 0.025 245)` | `oklch(0.30 0.05 245)` | Nền banner / nhãn thông tin. |
| `info-ink` | `oklch(0.44 0.13 245)` | `oklch(0.84 0.08 240)` | Chữ trên `info-tint`. 6.7 · 8.4. |
| `scrim` | `oklch(0.15 0 0 / 0.45)` | `oklch(0 0 0 / 0.60)` | Lớp phủ sau modal / drawer. Đo trên nền thật (06 §4). |
| `inverse-surface` | `oklch(0.25 0 0)` | `oklch(0.93 0 0)` | Nền đảo: toast, tooltip, snackbar, coachmark. Đi cặp `elev-2`. *(thêm)* |
| `inverse-ink` | `oklch(0.96 0 0)` | `oklch(0.21 0 0)` | Chữ / icon trên `inverse-surface`. 14.2:1 / 14.4:1. *(thêm)* |
| `inverse-action` | `oklch(0.80 0.10 262)` **gói** | `oklch(0.46 0.19 262)` **gói** | Nút chữ "Hoàn tác" / "Xem", link trong toast. 8.4 · 6.0 trên `inverse-surface`. *(thêm)* |
| `link-visited` | `oklch(0.48 0.20 300)` **gói** | `oklch(0.75 0.13 300)` **gói** | Liên kết đã mở ở [nd] / [mkt] nhiều liên kết ngoài; [app] được bỏ. Sáng 7.2 / `surface-1`, 6.7 / `bg`; Tối 8.0 / `bg`, 6.5 / `surface-3`; hc 7.2 · 7.7. Vẫn gạch chân như link thường. *(thêm)* |

### Màu dữ liệu

Thứ tự lam · cam · lam trời · đỏ son · tím hồng · ô liu · lục lam · xám, độ sáng **xen đậm / nhạt** (Sáng L 0.42–0.63, Tối 0.62–0.90) — đo 27/11: ≥ 3.2:1 với `bg` / `surface-1` ở cả 4 theme; 8 series từng đôi ΔE2000 ≥ 11 khi nhìn thường, protan, deutan, tritan (Machado 2009). Vẫn kèm nét / ký hiệu / nhãn trực tiếp (Sàn, 06 §5); thêm series thứ 9 → gộp "Khác". **Gói thay được; bắt buộc chạy mô phỏng mù màu + đo 3:1 trước khi dùng** (06 §5).

| Token | Sáng | Tối |
|---|---|---|
| `data-1` | `oklch(0.49 0.15 255)` | `oklch(0.73 0.12 250)` |
| `data-2` | `oklch(0.53 0.14 60)` | `oklch(0.62 0.14 70)` |
| `data-3` | `oklch(0.61 0.10 230)` | `oklch(0.87 0.08 225)` |
| `data-4` | `oklch(0.42 0.18 35)` | `oklch(0.90 0.07 35)` |
| `data-5` | `oklch(0.43 0.14 330)` | `oklch(0.64 0.12 330)` |
| `data-6` | `oklch(0.63 0.11 110)` | `oklch(0.73 0.11 110)` |
| `data-7` | `oklch(0.42 0.10 175)` | `oklch(0.62 0.11 175)` |
| `data-8` | `oklch(0.63 0.01 260)` | `oklch(0.82 0.01 260)` |

Thang tuần tự / phân kỳ: dựng từ primitive một sắc (`--blue-100…900`), không dùng `data-*` (06 §5).

### Tăng tương phản (hc) *(thêm)*

Theme thứ ba (06 §8b): bật khi `prefers-contrast: more` hoặc người dùng chọn `data-contrast="more"`. Chỉ đè các token dưới; token không có trong bảng giữ giá trị Sáng / Tối. Đích: cột hc của 06 §4.

| Token | Sáng-hc | Tối-hc | Tỉ lệ đo (Sáng-hc · Tối-hc) |
|---|---|---|---|
| `bg` · `surface-1…3` | `oklch(1 0 0)` | `oklch(0.10 0 0)` · `oklch(0.14 0 0)` · `oklch(0.17 0 0)` · `oklch(0.20 0 0)` | — |
| `fill` | `oklch(0.93 0 0)` | `oklch(0.26 0 0)` | — |
| `ink` | `oklch(0.15 0 0)` | `oklch(1 0 0)` | 19.6 · 20.6 (16.0 · 15.5 / `fill`) |
| `ink-muted` | `oklch(0.38 0 0)` | `oklch(0.87 0 0)` | 10.0 (8.2 / `fill`, 7.4 / `selected`) · 12.2 / `surface-3` (7.6 / `selected`) |
| `line` | `oklch(0.55 0 0)` | `oklch(0.62 0 0)` | 4.8 / `bg` · 4.9 / `surface-3` |
| `line-strong` | `oklch(0.45 0 0)` | `oklch(0.75 0 0)` | 7.4 (6.0 / `fill`) · 7.0 / `fill` |
| `action` · `focus` | `oklch(0.36 0.17 262)` | `oklch(0.82 0.10 262)` | 11.3 (9.2 / `fill`) · 11.7 (8.8 / `fill`) |
| `action-hover` | `oklch(0.30 0.15 262)` | `oklch(0.88 0.07 262)` | chữ trắng 14.0 · chữ tối 14.2 |
| `action-ink` | `oklch(1 0 0)` | `oklch(0.10 0 0)` | 11.3 · 11.7 |
| `action-tint-ink` | `oklch(0.36 0.15 262)` | `oklch(0.90 0.05 262)` | 9.6 · 10.1 trên tint |
| `selected` | `oklch(0.90 0.05 262)` | `oklch(0.35 0.06 262)` | `ink` 14.5 · 11.3 |
| `danger` | `oklch(0.45 0.18 27)` | `oklch(0.78 0.14 25)` | 8.1 · 9.1 (`danger-on` 8.1 · 8.6) |
| `success` · `warning` | `oklch(0.52 0.14 150)` · `oklch(0.56 0.14 65)` | `oklch(0.72 0.15 150)` · `oklch(0.78 0.14 75)` | icon `success` · `warning`: 5.1 · 4.8 (Sáng-hc) · 8.5 · 9.7 (Tối-hc) |
| `danger-ink` · `success-ink` · `warning-ink` · `info-ink` | `oklch(0.40 0.16 27)` · `oklch(0.36 0.10 150)` · `oklch(0.38 0.09 60)` · `oklch(0.38 0.12 245)` | `oklch(0.88 0.07 27)` · `oklch(0.88 0.09 150)` · `oklch(0.90 0.09 80)` · `oklch(0.88 0.06 240)` | 8.7–9.3 · 9.4–10.1 trên tint |
| `inverse-surface` · `inverse-ink` · `inverse-action` | `oklch(0.15 0 0)` · `oklch(1 0 0)` · `oklch(0.85 0.08 262)` | `oklch(0.97 0 0)` · `oklch(0.10 0 0)` · `oklch(0.42 0.17 262)` | 19.6 / 12.4 · 18.9 / 8.0 |

Kèm trong `hc`: viền 1px cho thẻ / nút phụ / mục đang chọn (thay bóng), `elev-*` chỉ còn viền, không kính / mờ, gạch chân mọi link.

## Chữ

| Token | Cỡ / dòng | Dùng |
|---|---|---|
| `text-xs` | 12 / 18 | Nhãn trạng thái, chú thích, nhãn trục, huy hiệu (1.5 — đo 27/11: ô cắt dọc 12px cần ≥ 1.5 ở 7 phông; CHỮ HOA dấu chồng không cắt dọc, 05 §3). |
| `text-sm` | 14 / 20 | Thân [app]: ô bảng, form, menu, mô tả ngắn. |
| `text-md` | 16 / 24 | Đoạn trong app, tiêu đề thẻ (600), ô nhập trên khổ < 600. |
| `text-lg` | 20 / 28 | Tiêu đề panel, modal, bảng. |
| `text-xl` | 24 / 32 | Tiêu đề trang [app]. |
| `text-2xl` | 28 / 36 (gói: 32 / 40) | Tiêu đề trang lớn, số KPI — trần [app]. |
| `text-body-long` | `clamp(1rem, 0.95rem + 0.25vw, 1.125rem)` / 1.6 | Thân [nd] / [mkt], mô tả dài ≥ 3 dòng. Tiếng Việt 1.5–1.65 (đo 27/11: dòng không chạm ở mọi phông từ 14px). |
| `text-display` | `clamp(2.25rem, 1.5rem + 3vw, 3.75rem)` / 1.2 | Hero [mkt] (36 → 60). Không dùng ở [app]. |
| `font-sans` | **gói** (system stack nếu gói chưa chọn) | Phông thân + tiêu đề. Phải qua cổng subset `vietnamese` (05 §4). |
| `font-mono` | **gói** | Mã, ID kỹ thuật. Cũng qua cổng. |
| `weight-regular` · `weight-medium` · `weight-semibold` · `weight-bold` | 400 · 500 · 600 · 700 | Thân · nhãn · tiêu đề nhỏ · tiêu đề. |
| `tracking-caps` · `tracking-display` | 0.05em · −0.02em | CHỮ HOA nhỏ · chữ ≥ 36. |
| `measure-read` · `measure-max` | 66ch · 80ch | Bề rộng đoạn đọc mặc định · trần. |

System stack mặc định: `system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Helvetica Neue", Arial, sans-serif` (Arial chỉ ở cuối — 05 §4).

## Khoảng cách

| Token | Px (chuẩn) | Vùng (03 §1) |
|---|---|---|
| `space-0` | 0 | — |
| `space-2` | 2 | tinh chỉnh |
| `space-4` | 4 | trong thành phần |
| `space-8` | 8 | trong thành phần; khe giữa control |
| `space-12` | 12 | thẻ |
| `space-16` | 16 | thẻ; lề cửa sổ < 600 |
| `space-20` | 20 | tinh chỉnh |
| `space-24` | 24 | thẻ; gutter; lề ≥ 600 |
| `space-32` | 32 | trang; giữa ô form trên trang |
| `space-40` | 40 | trang |
| `space-48` | 48 | trang; ô cuối → nút gửi |
| `space-64` | 64 | trang / section |
| `space-80` | 80 | section |
| `space-96` | 96 | section [mkt] |
| `space-128` | 128 | section [mkt] |

## Mật độ

`[data-density]` trên `<html>` hoặc một vùng. Mật độ chỉ đổi **bên trong thành phần và vùng dữ liệu** bằng các token riêng dưới đây — **không** đổi chữ, **không** đổi `space-*` (lề trang, khoảng section, đệm thẻ ≥ 16 giữ nguyên) (qđ 8).

| Token | Thoáng `comfortable` | Chuẩn (mặc định) | Dày `compact` | Dùng |
|---|---|---|---|---|
| `control-default` | 40 (gói: 48) | `control-md` | `control-sm` 32 | cao nút, ô nhập, select mặc định |
| `row-h` | 48 | 40 | 32 | hàng bảng + tiêu đề cột, thanh công cụ bảng, thanh chọn nhiều, phân trang |
| `cell-px` | 16 | 16 | 8 | đệm ngang ô bảng |
| `gap-control` | 12 | 8 | 8 | khe giữa control liền nhau — sàn 8 (qđ 1) |
| `toolbar-group-gap` | 24 | 16 | 12 | khe giữa nhóm control trong thanh công cụ / bộ lọc *(thêm)* |
| `form-gap` | 40 | 32 | 24 | giữa ô form trên trang (qđ 22) *(thêm)* |
| `form-gap-inset` | 24 | 16 | 12 | giữa ô form trong modal / panel (qđ 22) *(thêm)* |

Popup chọn ngày và hộp thoại xác nhận giữ mật độ chuẩn. `pointer: coarse`: vùng bấm vẫn ≥ `target-touch` ở mọi mật độ.

## Control và kích thước

| Token | Giá trị | Dùng |
|---|---|---|
| `control-xs` | 24 | Nút icon trong ô bảng, nút xoá chip. Sàn vùng bấm 2.5.8. |
| `control-sm` | 32 | Toolbar, bộ lọc, bảng dày; mặc định mật độ dày. |
| `control-md` | **gói**: 36 hoặc 40 | Cỡ mặc định của nút, ô nhập, select (qđ 7). 36 = shadcn `h-9`. |
| `control-lg` | 48 | CTA [mkt], form hướng khách, `pointer: coarse`. |
| `control-default` | theo mật độ (bảng trên) | Thành phần dùng token này, không gọi thẳng `control-md`. |
| `row-h` | theo mật độ: 32 / 40 / 48 | Hàng bảng; tiêu đề cột, thanh công cụ bảng, thanh chọn nhiều, phân trang cao bằng (qđ 9). |
| `target-min` | 24 | Vùng bấm sàn (chuột) — hoặc khoảng cách tương đương (WCAG 2.5.8). |
| `target-touch` | 44 | Nút chính, CTA [mkt], nút đóng lớp phủ, mọi thứ khi `pointer: coarse` (qđ 1). |
| `gap-control` | theo mật độ: 8 / 8 / 12 | Khe giữa hai control liền nhau; sàn 8 ở mọi mật độ (qđ 1). |
| `icon-sm` · `icon-md` · `icon-lg` | 16 · 20 · 24 | Icon trong chữ 14 · icon nút / menu · icon tiêu đề / trạng thái trống. |
| `border-width` | 1 | Viền control, kẻ. |
| `focus-width` · `focus-offset` | 2 · 2 | Vòng focus. |
| `form-max` · `detail-max` | 720 · 1200 | Max-width khối form · trang chi tiết (03 §4). |
| `container-mkt` | **gói**: 1200–1440 | Container [mkt] (03 §5). |
| `modal-s` · `modal-m` · `modal-l` | 400 · 600 · 800 | Ba bề rộng modal (qđ 20). |

## Bo góc

| Token | Giá trị | Dùng |
|---|---|---|
| `radius-s` | **gói** (tham chiếu 4) | Nhãn trạng thái, chip, checkbox, ô nhập nhỏ. |
| `radius-m` | **gói** (tham chiếu 8) | Nút, ô nhập, select, menu, toast. |
| `radius-l` | **gói** (tham chiếu 12) | Thẻ, panel, modal, drawer (góc trong). |
| `radius-full` | 9999 | Avatar, viên đếm, nút tròn, công tắc. |

## Bóng (độ cao)

Giá trị **gói**; tham chiếu bóng hai lớp, nguồn sáng trên. Tối: bóng gần như tắt, thay bằng `box-shadow: 0 0 0 1px var(--line)` + bậc `surface-*` (06 §8–9).

| Token | Sáng (tham chiếu) | Tối (tham chiếu) | Đi cặp |
|---|---|---|---|
| `elev-1` | `0 1px 2px oklch(0 0 0 / .06), 0 1px 3px oklch(0 0 0 / .10)` | `0 0 0 1px var(--line)` | `surface-1` (thẻ kéo, thanh dính khi cuộn) |
| `elev-2` | `0 2px 4px oklch(0 0 0 / .06), 0 8px 16px oklch(0 0 0 / .10)` | `0 0 0 1px var(--line), 0 8px 16px oklch(0 0 0 / .40)` | `surface-2` |
| `elev-3` | `0 4px 8px oklch(0 0 0 / .08), 0 20px 40px oklch(0 0 0 / .16)` | `0 0 0 1px var(--line), 0 20px 40px oklch(0 0 0 / .50)` | `surface-3` + `scrim` |

## Chuyển động

Cách dùng → 07. Đường cong là tham chiếu; gói được đổi, không thêm token.

| Token | Giá trị |
|---|---|
| `dur-instant` | 100ms — đổi màu hover, nhấn |
| `dur-fast` | 150ms — phản hồi màu, tooltip |
| `dur-base` | 200ms — transform nhỏ, menu, popover |
| `dur-slow` | 300ms — modal, drawer vào |
| `dur-page` | 400ms — chuyển cảnh [mkt] |
| `ease-out` | `cubic-bezier(0.2, 0, 0, 1)` — vào |
| `ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` — di chuyển trong màn |
| `ease-in` | `cubic-bezier(0.4, 0, 1, 1)` — ra |

## Z-index

| Token | Giá trị |
|---|---|
| `z-dropdown` | 1000 |
| `z-sticky` | 1100 |
| `z-modal` | 1200 |
| `z-popover` | 1300 |
| `z-toast` | 1400 |
| `z-tooltip` | 1500 |

Chồng cục bộ trong thành phần: 0–10 + `isolation: isolate` (06 §9).

## Mốc responsive

Không dùng được `var()` trong media query — ghi hằng số (bằng `em`). Tailwind → phụ lục.

| Tên | Từ | em |
|---|---|---|
| `bp-medium` | 600 | 37.5em |
| `bp-expanded` | 840 | 52.5em |
| `bp-large` | 1200 | 75em |
| `bp-xl` | 1600 | 100em |

## CSS mẫu

```css
:root {
  color-scheme: light dark;
  /* màu — Sáng */
  --bg: oklch(0.975 0 0);
  --surface-1: oklch(1 0 0);  --surface-2: oklch(1 0 0);  --surface-3: oklch(1 0 0);
  --surface-1-hover: oklch(0.965 0 0);
  --fill: oklch(0.955 0 0);
  --ink: oklch(0.21 0 0);  --ink-muted: oklch(0.50 0 0);  --ink-disabled: oklch(0.70 0 0);
  --line: oklch(0.915 0 0);  --line-strong: oklch(0.60 0 0);
  --action: oklch(0.46 0.19 262);  --action-hover: oklch(0.41 0.19 262);  --action-ink: oklch(1 0 0);
  --action-tint: oklch(0.95 0.035 262);  --action-tint-ink: oklch(0.42 0.17 262);
  --selected: oklch(0.95 0.03 262);  --focus: oklch(0.46 0.19 262);
  --danger: oklch(0.53 0.20 27);  --danger-on: oklch(1 0 0);
  --danger-tint: oklch(0.96 0.025 27);  --danger-ink: oklch(0.45 0.17 27);
  --success: oklch(0.55 0.14 150);  --success-tint: oklch(0.96 0.03 150);  --success-ink: oklch(0.42 0.11 150);
  --warning: oklch(0.62 0.14 65);   --warning-tint: oklch(0.96 0.04 85);   --warning-ink: oklch(0.45 0.10 60);
  --info: oklch(0.52 0.15 245);     --info-tint: oklch(0.96 0.025 245);    --info-ink: oklch(0.44 0.13 245);
  --scrim: oklch(0.15 0 0 / 0.45);
  --inverse-surface: oklch(0.25 0 0);  --inverse-ink: oklch(0.96 0 0);  --inverse-action: oklch(0.80 0.10 262);
  --link-visited: oklch(0.48 0.20 300);
  --data-1: oklch(0.49 0.15 255); --data-2: oklch(0.53 0.14 60);  --data-3: oklch(0.61 0.10 230);
  --data-4: oklch(0.42 0.18 35);  --data-5: oklch(0.43 0.14 330); --data-6: oklch(0.63 0.11 110);
  --data-7: oklch(0.42 0.10 175); --data-8: oklch(0.63 0.01 260);

  /* chữ */
  --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", Arial, sans-serif;
  --text-xs: 0.75rem;   --leading-xs: 1.125rem;
  --text-sm: 0.875rem;  --leading-sm: 1.25rem;
  --text-md: 1rem;      --leading-md: 1.5rem;
  --text-lg: 1.25rem;   --leading-lg: 1.75rem;
  --text-xl: 1.5rem;    --leading-xl: 2rem;
  --text-2xl: 1.75rem;  --leading-2xl: 2.25rem;
  --text-body-long: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
  --text-display: clamp(2.25rem, 1.5rem + 3vw, 3.75rem);
  --measure-read: 66ch;

  /* khoảng (chuẩn) */
  --space-0: 0;  --space-2: 0.125rem;  --space-4: 0.25rem;  --space-8: 0.5rem;
  --space-12: 0.75rem;  --space-16: 1rem;  --space-20: 1.25rem;  --space-24: 1.5rem;
  --space-32: 2rem;  --space-40: 2.5rem;  --space-48: 3rem;  --space-64: 4rem;
  --space-80: 5rem;  --space-96: 6rem;  --space-128: 8rem;

  /* control */
  --control-xs: 1.5rem;  --control-sm: 2rem;  --control-md: 2.25rem; /* gói: 2.25 | 2.5 */
  --control-lg: 3rem;    --control-default: var(--control-md);
  --row-h: 2.5rem;  --cell-px: 1rem;  --gap-control: 0.5rem;  --toolbar-group-gap: 1rem;
  --form-gap: 2rem;  --form-gap-inset: 1rem;
  --target-min: 1.5rem;  --target-touch: 2.75rem;

  /* bo, bóng — gói */
  --radius-s: 0.25rem;  --radius-m: 0.5rem;  --radius-l: 0.75rem;  --radius-full: 9999px;
  --elev-1: 0 1px 2px oklch(0 0 0 / .06), 0 1px 3px oklch(0 0 0 / .10);
  --elev-2: 0 2px 4px oklch(0 0 0 / .06), 0 8px 16px oklch(0 0 0 / .10);
  --elev-3: 0 4px 8px oklch(0 0 0 / .08), 0 20px 40px oklch(0 0 0 / .16);

  /* chuyển động, z */
  --dur-instant: 100ms; --dur-fast: 150ms; --dur-base: 200ms; --dur-slow: 300ms; --dur-page: 400ms;
  --ease-out: cubic-bezier(0.2, 0, 0, 1); --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1); --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --z-dropdown: 1000; --z-sticky: 1100; --z-modal: 1200; --z-popover: 1300; --z-toast: 1400; --z-tooltip: 1500;
}

:root[data-theme="light"] { color-scheme: light; }

:root[data-theme="dark"] {
  color-scheme: dark;
  --bg: oklch(0.18 0 0);
  --surface-1: oklch(0.21 0 0);  --surface-2: oklch(0.24 0 0);  --surface-3: oklch(0.27 0 0);
  --surface-1-hover: oklch(0.24 0 0);
  --fill: oklch(0.30 0 0);
  --ink: oklch(0.93 0 0);  --ink-muted: oklch(0.72 0 0);  --ink-disabled: oklch(0.48 0 0);
  --line: oklch(0.32 0 0);  --line-strong: oklch(0.60 0 0);
  --action: oklch(0.72 0.14 262);  --action-hover: oklch(0.77 0.13 262);  --action-ink: oklch(0.18 0.02 262);
  --action-tint: oklch(0.30 0.06 262);  --action-tint-ink: oklch(0.85 0.08 262);
  --selected: oklch(0.32 0.05 262);  --focus: oklch(0.72 0.14 262);
  --danger: oklch(0.70 0.17 25);  --danger-on: oklch(0.18 0 0);
  --danger-tint: oklch(0.30 0.06 27);  --danger-ink: oklch(0.82 0.10 27);
  --success: oklch(0.72 0.15 150);  --success-tint: oklch(0.30 0.05 150);  --success-ink: oklch(0.82 0.12 150);
  --warning: oklch(0.78 0.14 75);   --warning-tint: oklch(0.30 0.05 75);   --warning-ink: oklch(0.85 0.12 80);
  --info: oklch(0.74 0.12 240);     --info-tint: oklch(0.30 0.05 245);     --info-ink: oklch(0.84 0.08 240);
  --scrim: oklch(0 0 0 / 0.60);
  --inverse-surface: oklch(0.93 0 0);  --inverse-ink: oklch(0.21 0 0);  --inverse-action: oklch(0.46 0.19 262);
  --link-visited: oklch(0.75 0.13 300);
  --data-1: oklch(0.73 0.12 250); --data-2: oklch(0.62 0.14 70);  --data-3: oklch(0.87 0.08 225);
  --data-4: oklch(0.90 0.07 35);  --data-5: oklch(0.64 0.12 330); --data-6: oklch(0.73 0.11 110);
  --data-7: oklch(0.62 0.11 175); --data-8: oklch(0.82 0.01 260);
  --elev-1: 0 0 0 1px var(--line);
  --elev-2: 0 0 0 1px var(--line), 0 8px 16px oklch(0 0 0 / .40);
  --elev-3: 0 0 0 1px var(--line), 0 20px 40px oklch(0 0 0 / .50);
}

/* Theo hệ thống: chép nguyên khối [data-theme="dark"] vào đây (hoặc sinh bằng bước build).
   Cách gọn hơn trên trình duyệt hiện đại (Baseline Newly Available 2024 — 06 §8, do-tuong-phan.mjs hỗ trợ):
     :root { color-scheme: light dark; --bg: light-dark(oklch(0.97 0 0), oklch(0.18 0 0)); … }
     :root[data-theme="light"] { color-scheme: light; }
     :root[data-theme="dark"]  { color-scheme: dark; }
   (Bóng --elev-* và khối hc vẫn khai theo selector riêng.) */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { /* …cùng giá trị khối Tối… */ }
}

/* Tăng tương phản: theo hệ thống hoặc người dùng chọn; data-contrast="normal" để tắt */
@media (prefers-contrast: more) {
  :root:not([data-contrast="normal"]) { /* khối Sáng-hc */ }
  :root[data-theme="dark"]:not([data-contrast="normal"]) { /* khối Tối-hc */ }
}
:root[data-contrast="more"] { /* khối Sáng-hc */ }
:root[data-theme="dark"][data-contrast="more"] { /* khối Tối-hc */ }
/* Tối theo hệ thống + hc: lồng prefers-color-scheme: dark trong khối media trên (hoặc sinh bằng build) */

/* Mật độ: chỉ token thành phần / vùng dữ liệu; --space-* không đổi */
[data-density="compact"] {
  --control-default: var(--control-sm);  --row-h: 2rem;  --cell-px: 0.5rem;
  --gap-control: 0.5rem;  --toolbar-group-gap: 0.75rem;
  --form-gap: 1.5rem;  --form-gap-inset: 0.75rem;
}

[data-density="comfortable"] {
  --control-default: 2.5rem;  --row-h: 3rem;  --cell-px: 1rem;
  --gap-control: 0.75rem;  --toolbar-group-gap: 1.5rem;
  --form-gap: 2.5rem;  --form-gap-inset: 1.5rem;
}

@media (pointer: coarse) {
  :root { --target-min: 2.75rem; }   /* vùng bấm 44 ở mọi mật độ (qđ 1) */
}
```

## Soát nhanh

- Tên đúng bảng này; thêm thì ghi *(thêm)* + vào `DESIGN.md`, không đổi tên.
- Thành phần chỉ dùng token semantic; không hex / oklch thô trong thành phần.
- Gói thay giá trị → `scripts/do-tuong-phan.mjs <DESIGN.md | file.css>` đo lại mọi cặp ở cả 4 theme (exit 0 mới giao; ghi tỉ lệ vào mô tả).
- `data-*` qua mô phỏng mù màu (script in ΔE2000 protan / deutan / tritan); ≥ 3:1 với nền biểu đồ.
- Mật độ chỉ đè `control-default`, `row-h`, `cell-px`, `gap-control`, `toolbar-group-gap`, `form-gap`, `form-gap-inset` — chữ và `space-*` giữ nguyên.
- Khối Tối có mặt ở cả `[data-theme="dark"]` và `prefers-color-scheme`; khối hc ở cả `prefers-contrast: more` và `[data-contrast="more"]`.
- Mỗi màu có 4 giá trị (Sáng · Tối · Sáng-hc · Tối-hc); vai *(thêm)*: `action-tint`, `action-tint-ink`, `inverse-*`, `link-visited`.
