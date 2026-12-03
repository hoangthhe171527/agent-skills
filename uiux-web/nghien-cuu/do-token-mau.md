# Đo token màu — 27/11/2026

Mục đích: thay các tỉ lệ "≈" ước lượng trong `references/token.md` bằng số đo, sửa cặp trượt, kiểm bảng màu dữ liệu khi mù màu. Bậc bằng chứng: **B** (số đo trên giá trị thật của skill; công thức WCAG 2 · A).

## Cách đo

- Script: `scripts/do-tuong-phan.mjs` (bản sạch; đọc `token.md` / `DESIGN.md` hoặc file CSS). Lệnh: `& "C:\Program Files\nodejs\node.exe" scripts\do-tuong-phan.mjs` — exit 0 = không cặp nào trượt.
- OKLCH → sRGB tuyến tính (ma trận Ottosson) → ánh xạ gam CSS Color 4 (giảm chroma, ΔEOK JND 0.02) → lượng tử 8 bit → độ chói WCAG 2 → (L1 + 0.05) / (L2 + 0.05).
- Đối chiếu Chrome 158 (canvas sRGB, `fillStyle = oklch(…)`): 172 giá trị của 4 theme, 165 trùng tuyệt đối, 7 lệch 1/255 (làm tròn) — script tin được thay cho đo trên trình duyệt.
- Ngưỡng theo vai = 06 §4: cột **Chuẩn** cho Sáng / Tối, cột **hc** cho Sáng-hc / Tối-hc (M3 `ContrastCurve` mức 0 / 0.5); Sàn WCAG (4.5 chữ, 3 viền / focus / icon / dữ liệu) luôn kèm. `danger-on` không có trong bảng vai → xếp như chữ (4.5 · 7). `*-tint` / `selected` với nền (hc 3) không đo như cặp: theme hc thay bằng viền 1px (token.md §Tăng tương phản).
- Gợi ý sửa: giữ hue + chroma, dò L bước 0.005 tới khi đạt ngưỡng **+ 0.2**.
- Màu dữ liệu: ≥ 3:1 (đích 3.2) với `bg` / `surface-1`; mô phỏng mù màu Machado 2009 mức 1.0 (protan / deutan / tritan, trên sRGB tuyến tính); khoảng cách **ΔE2000**, ngưỡng phân biệt **≥ 10** cho mọi đôi trong N series đầu ở cả 4 cách nhìn (thường + 3 mô phỏng). Ngưỡng 10 là quy ước dataviz cho dấu nhỏ (đường, chấm) · E; JND mảng lớn ≈ 2.3.

## Kết quả

- **312 cặp** (80 cặp × 4 theme, cặp `line` chỉ đo ở hc) · trước sửa: **5 trượt + 2 sát ngưỡng** · sau sửa: **0 trượt, 0 sát** (chạy lại lần cuối bằng bản trong `scripts/`, exit 0). File CSS mẫu trong token.md đo riêng (Sáng + Tối, 152 cặp): 0 trượt — bảng và khối CSS khớp nhau.
- Màu dữ liệu: trước — chỉ **3** series đầu (Sáng) / **2** (Tối) phân biệt từng đôi; cặp tệ nhất `data-2`–`data-7` (cam – ô liu) ΔE00 1.7 khi protan. Sau — **8 / 8** series, ΔE00 nhỏ nhất 11.1 (Sáng, `data-2`–`data-4` deutan) và 11.0 (Tối, `data-3`–`data-8` protan).
- Giá trị ngoài gam sRGB: 39 giá trị hơi ngoài gam, cắt kênh lệch < JND (không cần sửa); 3 giá trị dữ liệu bị trình duyệt ép chroma nhiều → đã ghi lại giá trị trong gam (`data-2` Sáng C 0.16 → 0.14, `data-7` Sáng 0.11 → 0.10, `data-4` Tối 0.15 → 0.07).

## Token đã sửa

| Token | Theme | Trước | Sau | Lý do (số đo) |
|---|---|---|---|---|
| `action` · `focus` | Sáng | `oklch(0.50 0.19 262)` | `oklch(0.46 0.19 262)` | `action-ink` trên `action` 6.24 < 7 (Chuẩn) → 7.47 |
| `action-hover` | Sáng | `0.45 0.19 262` | `0.41 0.19 262` | giữ "hover đậm hơn" một bậc (9.27) |
| `inverse-action` | Tối | `0.50 0.19 262` | `0.46 0.19 262` | = `action` Sáng (6.10 trên `inverse-surface`) |
| `action` · `focus` | Sáng-hc | `0.40 0.17 262` | `0.36 0.17 262` | `action-ink` 9.57 < 11 (hc) → 11.35 |
| `action-hover` | Sáng-hc | `0.34 0.15 262` | `0.30 0.15 262` | giữ đậm hơn `action` (14.05) |
| `selected` | Tối-hc | `0.36 0.06 262` | `0.35 0.06 262` | `ink` trên `selected` 10.87 < 11 → 11.37 |
| `warning` *(mới ở hc)* | Sáng-hc | (dùng Sáng `0.62 0.14 65`) | `0.56 0.14 65` | icon 3.78 < 4.5 (hc) → 4.81 |
| `success` *(mới ở hc)* | Sáng-hc | (dùng Sáng `0.55 0.14 150`) | `0.52 0.14 150` | 4.57 sát ngưỡng 4.5 → 5.17 |
| `data-1…8` | Sáng · Tối | thứ tự lam · cam · lục lam · đỏ son · tím hồng · lam trời · ô liu · xám, L gần đều | lam · cam · lam trời · đỏ son · tím hồng · ô liu · lục lam · xám, L xen đậm / nhạt (hue + chroma giữ, trừ 3 giá trị ép gam) | mù màu: 3 / 2 series → 8 / 8 |

Thứ tự + L của `data-*` tìm bằng ủ mô phỏng (giữ `data-1` lam, `data-8` xám cuối; chỉ đổi L trong Sáng 0.42–0.66 / Tối 0.62–0.90; ràng buộc ≥ 3.2:1 với mọi nền), hàm mục tiêu = số series đầu phân biệt từng đôi rồi ΔE nhỏ nhất. Hai lần chạy không giữ chroma cho kết quả ΔE cao hơn (≥ 13) nhưng biến cam thành nâu xỉn — bỏ, vì nhiệm vụ là giữ sắc.

Giá trị mới (Sáng · Tối): `data-1` `0.49 0.15 255` · `0.73 0.12 250` · `data-2` `0.53 0.14 60` · `0.62 0.14 70` · `data-3` `0.61 0.10 230` · `0.87 0.08 225` · `data-4` `0.42 0.18 35` · `0.90 0.07 35` · `data-5` `0.43 0.14 330` · `0.64 0.12 330` · `data-6` `0.63 0.11 110` · `0.73 0.11 110` · `data-7` `0.42 0.10 175` · `0.62 0.11 175` · `data-8` `0.63 0.01 260` · `0.82 0.01 260`.

## ΔE2000 cặp kề sau sửa (thường / protan / deutan / tritan)

| Cặp | Sáng | Tối |
|---|---|---|
| `data-1`–`data-2` | 48.1 / 51.7 / 56.3 / 56.8 | 49.5 / 53.3 / 54.2 / 54.3 |
| `data-2`–`data-3` | 47.8 / 45.7 / 47.1 / 54.9 | 49.8 / 49.6 / 49.2 / 57.1 |
| `data-3`–`data-4` | 56.7 / 48.5 / 47.2 / 58.6 | 38.6 / 23.3 / 29.3 / 43.1 |
| `data-4`–`data-5` | 32.5 / 40.8 / 40.1 / 21.3 | 33.3 / 36.7 / 35.3 / 22.4 |
| `data-5`–`data-6` | 63.7 / 53.5 / 46.7 / 31.3 | 56.9 / 45.8 / 39.8 / 21.5 |
| `data-6`–`data-7` | 32.1 / 26.5 / 30.9 / 34.7 | 27.1 / 18.4 / 24.4 / 31.4 |
| `data-7`–`data-8` | 30.9 / 22.6 / 22.9 / 27.3 | 29.6 / 18.9 / 19.2 / 26.4 |
| Đôi gần nhất (mọi cặp) | `data-2`–`data-4` deutan 11.1 | `data-3`–`data-8` protan 11.0 |

Luật giữ nguyên (06 §5, Sàn): series vẫn kèm nét / ký hiệu / nhãn trực tiếp — ΔE00 11 đủ phân biệt chấm / đường đặt cạnh nhau, không đủ để tra chú giải từ xa. > 8 series → gộp "Khác". Gói thay `data-*` → chạy script; nếu "N series đầu phân biệt" < số series đang vẽ, thêm nét / ký hiệu từ series thứ N + 1 (hoặc đổi thứ tự / L).

## Bảng đủ: tỉ lệ trước → sau

Ô in đậm = đổi; ✗ = trượt ngưỡng (Chuẩn ở Sáng / Tối, hc ở hai theme hc). Sau sửa mọi ô đạt. Lưu ý: các ô Tối-hc có nền `surface-1…3` ở cột "trước" đọc cả ba nền = 0.10 vì bản cũ viết tắt `0.14` · `0.17` · `0.20` (đã viết đủ `oklch()` để script đọc được) — giá trị nền không đổi, chênh ở các ô đó không phải sửa token. Hàng `data-*`: "trước" là màu cũ cùng số thứ tự.
| Cặp | Vai | Cần (Chuẩn · hc) | Sáng | Tối | Sáng-hc | Tối-hc |
|---|---|---|---|---|---|---|
| `ink` / `bg` | chữ | 7 · 11 | 16.57 | 15.29 | 19.68 | 20.62 |
| `ink` / `surface-1` | chữ | 7 · 11 | 17.76 | 14.49 | 19.68 | 20.62 → **19.91** |
| `ink` / `surface-2` | chữ | 7 · 11 | 17.76 | 13.45 | 19.68 | 20.62 → **19.17** |
| `ink` / `surface-3` | chữ | 7 · 11 | 17.76 | 12.35 | 19.68 | 20.62 → **18.10** |
| `ink` / `fill` | chữ | 7 · 11 | 15.58 | 11.08 | 16.06 | 15.52 |
| `ink` / `surface-1-hover` | chữ | 7 · 11 | 16.00 | 13.45 | 17.74 | 16.48 |
| `ink` / `selected` | chữ | 7 · 11 | 15.30 | 10.35 | 14.59 | 10.87 ✗ → **11.37** |
| `ink-muted` / `bg` | chữ | 4.5 · 7 | 5.61 | 7.52 | 10.05 | 13.91 |
| `ink-muted` / `surface-1` | chữ | 4.5 · 7 | 6.01 | 7.12 | 10.05 | 13.91 → **13.43** |
| `ink-muted` / `surface-2` | chữ | 4.5 · 7 | 6.01 | 6.61 | 10.05 | 13.91 → **12.93** |
| `ink-muted` / `surface-3` | chữ | 4.5 · 7 | 6.01 | 6.07 | 10.05 | 13.91 → **12.21** |
| `ink-muted` / `fill` | chữ | 4.5 · 7 | 5.27 | 5.45 | 8.20 | 10.47 |
| `ink-muted` / `surface-1-hover` | chữ | 4.5 · 7 | 5.41 | 6.61 | 9.06 | 11.12 |
| `ink-muted` / `selected` | chữ | 4.5 · 7 | 5.18 | 5.09 | 7.45 | 7.33 → **7.67** |
| `action` / `bg` | link / action làm chữ | 4.5 · 7 | 5.82 → **6.98** | 7.47 | 9.57 → **11.35** | 11.73 |
| `action` / `surface-1` | link / action làm chữ | 4.5 · 7 | 6.24 → **7.47** | 7.08 | 9.57 → **11.35** | 11.73 → **11.33** |
| `action` / `surface-2` | link / action làm chữ | 4.5 · 7 | 6.24 → **7.47** | 6.57 | 9.57 → **11.35** | 11.73 → **10.90** |
| `action` / `surface-3` | link / action làm chữ | 4.5 · 7 | 6.24 → **7.47** | 6.03 | 9.57 → **11.35** | 11.73 → **10.29** |
| `action` / `fill` | link / action làm chữ | 4.5 · 7 | 5.48 → **6.56** | 5.41 | 7.81 → **9.26** | 8.83 |
| `action` / `selected` | vạch / ✓ trên selected | 3 · 4.5 | 5.37 → **6.44** | 5.05 | 7.10 → **8.41** | 6.18 → **6.47** |
| `link-visited` / `bg` | link đã mở | 4.5 · 7 | 6.74 | 8.07 | 7.22 | 8.88 |
| `link-visited` / `surface-1` | link đã mở | 4.5 · 7 | 7.22 | 7.64 | 7.22 | 8.88 → **8.57** |
| `link-visited` / `surface-2` | link đã mở | 4.5 · 7 | 7.22 | 7.10 | 7.22 | 8.88 → **8.25** |
| `link-visited` / `surface-3` | link đã mở | 4.5 · 7 | 7.22 | 6.52 | 7.22 | 8.88 → **7.79** |
| `action-ink` / `action` | chữ trên nút chính | 7 · 11 | 6.24 ✗ → **7.47** | 7.48 | 9.57 ✗ → **11.35** | 11.73 |
| `action-ink` / `action-hover` | chữ trên nút chính | 7 · 11 | 7.78 → **9.27** | 8.92 | 12.15 → **14.05** | 14.22 |
| `action-tint-ink` / `action-tint` | chữ trên tint | 4.5 · 7 | 7.54 | 8.64 | 9.65 | 10.16 |
| `danger-ink` / `danger-tint` | chữ trên tint | 4.5 · 7 | 7.14 | 7.69 | 8.74 | 9.43 |
| `danger-ink` / `bg` | chữ trạng thái trơn | 4.5 · 7 | 7.59 | 10.31 | 9.96 | 13.92 |
| `danger-ink` / `surface-1` | chữ trạng thái trơn | 4.5 · 7 | 8.13 | 9.77 | 9.96 | 13.92 → **13.44** |
| `danger` / `bg` | icon / chấm trạng thái | 3 · 4.5 | 5.47 | 6.51 | 8.16 | 9.49 |
| `danger` / `surface-1` | icon / chấm trạng thái | 3 · 4.5 | 5.86 | 6.17 | 8.16 | 9.49 → **9.16** |
| `success-ink` / `success-tint` | chữ trên tint | 4.5 · 7 | 7.22 | 7.98 | 9.32 | 9.61 |
| `success-ink` / `bg` | chữ trạng thái trơn | 4.5 · 7 | 7.50 | 11.21 | 10.37 | 14.85 |
| `success-ink` / `surface-1` | chữ trạng thái trơn | 4.5 · 7 | 8.04 | 10.62 | 10.37 | 14.85 → **14.34** |
| `success` / `bg` | icon / chấm trạng thái | 3 · 4.5 | 4.27 | 8.00 | 4.57 → **5.17** | 8.81 |
| `success` / `surface-1` | icon / chấm trạng thái | 3 · 4.5 | 4.57 | 7.58 | 4.57 → **5.17** | 8.81 → **8.50** |
| `warning-ink` / `warning-tint` | chữ trên tint | 4.5 · 7 | 6.77 | 8.60 | 9.16 | 10.13 |
| `warning-ink` / `bg` | chữ trạng thái trơn | 4.5 · 7 | 7.12 | 11.74 | 10.33 | 15.22 |
| `warning-ink` / `surface-1` | chữ trạng thái trơn | 4.5 · 7 | 7.63 | 11.13 | 10.33 | 15.22 → **14.69** |
| `warning` / `bg` | icon / chấm trạng thái | 3 · 4.5 | 3.53 | 9.17 | 3.78 ✗ → **4.81** | 10.10 |
| `warning` / `surface-1` | icon / chấm trạng thái | 3 · 4.5 | 3.78 | 8.70 | 3.78 ✗ → **4.81** | 10.10 → **9.75** |
| `info-ink` / `info-tint` | chữ trên tint | 4.5 · 7 | 6.78 | 8.42 | 8.72 | 9.59 |
| `info-ink` / `bg` | chữ trạng thái trơn | 4.5 · 7 | 7.11 | 11.59 | 9.78 | 14.53 |
| `info-ink` / `surface-1` | chữ trạng thái trơn | 4.5 · 7 | 7.61 | 10.99 | 9.78 | 14.53 → **14.03** |
| `info` / `bg` | icon / chấm trạng thái | 3 · 4.5 | 5.00 | 8.23 | 5.35 | 9.06 |
| `info` / `surface-1` | icon / chấm trạng thái | 3 · 4.5 | 5.35 | 7.80 | 5.35 | 9.06 → **8.75** |
| `danger-on` / `danger` | chữ trên nút phá huỷ | 4.5 · 7 | 5.86 | 6.51 | 8.16 | 8.62 |
| `line-strong` / `bg` | viền control | 3 · 4.5 | 3.69 | 4.74 | 7.46 | 9.30 |
| `line-strong` / `surface-1` | viền control | 3 · 4.5 | 3.95 | 4.50 | 7.46 | 9.30 → **8.98** |
| `line-strong` / `surface-2` | viền control | 3 · 4.5 | 3.95 | 4.17 | 7.46 | 9.30 → **8.64** |
| `line-strong` / `surface-3` | viền control | 3 · 4.5 | 3.95 | 3.83 | 7.46 | 9.30 → **8.16** |
| `line-strong` / `fill` | viền control | 3 · 4.5 | 3.47 | 3.44 | 6.08 | 7.00 |
| `focus` / `bg` | vòng focus | 3 · 4.5 | 5.82 → **6.98** | 7.47 | 9.57 → **11.35** | 11.73 |
| `focus` / `surface-1` | vòng focus | 3 · 4.5 | 6.24 → **7.47** | 7.08 | 9.57 → **11.35** | 11.73 → **11.33** |
| `focus` / `surface-2` | vòng focus | 3 · 4.5 | 6.24 → **7.47** | 6.57 | 9.57 → **11.35** | 11.73 → **10.90** |
| `focus` / `surface-3` | vòng focus | 3 · 4.5 | 6.24 → **7.47** | 6.03 | 9.57 → **11.35** | 11.73 → **10.29** |
| `focus` / `fill` | vòng focus | 3 · 4.5 | 5.48 → **6.56** | 5.41 | 7.81 → **9.26** | 8.83 |
| `inverse-ink` / `inverse-surface` | đảo | 4.5 · 7 | 14.21 | 14.49 | 19.68 | 18.92 |
| `inverse-action` / `inverse-surface` | đảo | 4.5 · 7 | 8.49 | 5.09 → **6.10** | 12.41 | 8.06 |
| `data-1` / `bg` | dữ liệu | 3 · 3 | 5.21 → **5.92** | 8.18 → **7.89** | 5.58 → **6.34** | 9.00 → **8.69** |
| `data-1` / `surface-1` | dữ liệu | 3 · 3 | 5.58 → **6.34** | 7.75 → **7.48** | 5.58 → **6.34** | 9.00 → **8.39** |
| `data-2` / `bg` | dữ liệu | 3 · 3 | 3.29 → **5.14** | 9.78 → **5.01** | 3.53 → **5.50** | 10.77 → **5.51** |
| `data-2` / `surface-1` | dữ liệu | 3 · 3 | 3.53 → **5.50** | 9.27 → **4.74** | 3.53 → **5.50** | 10.77 → **5.32** |
| `data-3` / `bg` | dữ liệu | 3 · 3 | 3.77 → **3.45** | 9.78 → **12.88** | 4.04 → **3.70** | 10.77 → **14.18** |
| `data-3` / `surface-1` | dữ liệu | 3 · 3 | 4.04 → **3.70** | 9.27 → **12.21** | 4.04 → **3.70** | 10.77 → **13.69** |
| `data-4` / `bg` | dữ liệu | 3 · 3 | 4.74 → **8.46** | 7.11 → **13.23** | 5.08 → **9.07** | 7.83 → **14.57** |
| `data-4` / `surface-1` | dữ liệu | 3 · 3 | 5.08 → **9.07** | 6.74 → **12.54** | 5.08 → **9.07** | 7.83 → **14.06** |
| `data-5` / `bg` | dữ liệu | 3 · 3 | 4.87 → **8.20** | 8.30 → **5.26** | 5.22 → **8.78** | 9.14 → **5.80** |
| `data-5` / `surface-1` | dữ liệu | 3 · 3 | 5.22 → **8.78** | 7.87 → **4.99** | 5.22 → **8.78** | 9.14 → **5.60** |
| `data-6` / `bg` | dữ liệu | 3 · 3 | 3.32 → **3.20** | 10.97 → **7.98** | 3.55 → **3.43** | 12.08 → **8.79** |
| `data-6` / `surface-1` | dữ liệu | 3 · 3 | 3.55 → **3.43** | 10.40 → **7.56** | 3.55 → **3.43** | 12.08 → **8.48** |
| `data-7` / `bg` | dữ liệu | 3 · 3 | 3.91 → **7.26** | 10.18 → **5.41** | 4.18 → **7.78** | 11.21 → **5.96** |
| `data-7` / `surface-1` | dữ liệu | 3 · 3 | 4.18 → **7.78** | 9.65 → **5.13** | 4.18 → **7.78** | 11.21 → **5.75** |
| `data-8` / `bg` | dữ liệu | 3 · 3 | 5.14 → **3.27** | 7.57 → **10.70** | 5.50 → **3.51** | 8.33 → **11.79** |
| `data-8` / `surface-1` | dữ liệu | 3 · 3 | 5.50 → **3.51** | 7.17 → **10.15** | 5.50 → **3.51** | 8.33 → **11.38** |
| `line` / `bg` | kẻ (chỉ đòi ở hc) | — · 3 | — | — | 4.88 | 5.66 |
| `line` / `surface-1` | kẻ (chỉ đòi ở hc) | — · 3 | — | — | 4.88 | 5.66 → **5.47** |
| `line` / `surface-2` | kẻ (chỉ đòi ở hc) | — · 3 | — | — | 4.88 | 5.66 → **5.26** |
| `line` / `surface-3` | kẻ (chỉ đòi ở hc) | — · 3 | — | — | 4.88 | 5.66 → **4.97** |
