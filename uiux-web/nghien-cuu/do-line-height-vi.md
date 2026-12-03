# Đo line-height tiếng Việt bằng render thật — 27/11/2026

Mục đích: đưa luật line-height tiếng Việt (qđ 15 / 15a, 05 §3) từ bậc E ("phải chụp kiểm") lên **bậc B** bằng số đo trên trình duyệt thật. Kết luận đã chép vào 05 §3, `token.md` (ghi chú `text-xs`, `text-body-long`), SKILL.md "Số đo nhanh", qđ 15 / 15a.

## Thiết lập

- Chrome 158 headless trên Windows 11 (qua `scripts/chup-do/lib/cdp.mjs`, một Chrome, đóng sau khi đo), dsf 1, `--force-color-profile=srgb`.
- Phông: Inter, Be Vietnam Pro, Roboto, Noto Sans, IBM Plex Sans, Manrope từ Google Fonts (`css2`, wght 400 / 600, subset `vietnamese` tải theo `unicode-range`; `document.fonts.check` xác nhận đủ cả 6 × 2) + `system-ui` (Chrome / Windows → Segoe UI).
- Cỡ 12 · 14 · 16 · 20 · 24 · 32; trọng lượng 400 · 600; line-height 1.00 → 1.70 bước 0.05. 84 tổ hợp phông × trọng lượng × cỡ, 15 mức line-height mỗi tổ hợp.
- Chuỗi: **HOA dấu chồng** `ẶẪỖỮỸẬỂ QUỲNH ẤN ĐỘ` · **tên** `Nguyễn Thị Huỳnh Hương` · **thường** `ặẫỗữỹậể gặp quỵ ngậy` · **Latin** `Hxgy Ag` (đối chứng).
- Hai bài:
  - **(a) Ô một dòng cắt dọc**: `div` cao cứng = line-height × cỡ, `overflow: hidden`, `white-space: nowrap` (như ô bảng / nhãn có ellipsis). Đường cơ sở lấy bằng `getBoundingClientRect` của một `inline-block` 0×0 đặt `vertical-align: baseline`; vết mực = quét điểm ảnh chuỗi đó vẽ trên canvas cùng phông (alpha > 32/255), đối chiếu `measureText().actualBoundingBoxAscent / Descent` (lệch ≤ 1px ở mọi tổ hợp). Không cắt khi mực nằm trong hộp (dung sai 0.3px).
  - **(b) Đoạn nhiều dòng**: dòng 1 `gặp quỵ ngậy ỵ ỹ` (móc dưới + dấu nặng), dòng 2 là chuỗi HOA dấu chồng (xấu nhất) hoặc `ẫỗữỹ ễ Huỳnh Nguyễn` (chữ thường). Khe = (đỉnh mực dòng 2) − (đáy mực dòng 1) theo đường cơ sở đo trong DOM; bước dòng đo được = line-height × cỡ (lệch ≤ 0.01px). Không chạm khi khe ≥ 0.
- Lặp lại lần hai: JSON kết quả trùng từng byte.

## Kết luận

| Ngữ cảnh | Tối thiểu đo được (xấu nhất 7 phông) | Luật |
|---|---|---|
| Ô một dòng cắt dọc — chữ thường / HOA đầu | 1.30 (cỡ ≥ 14) · 1.45 (12px, Be Vietnam Pro) | **≥ 1.4**, **≥ 1.5 ở 12px** — token `text-xs` 12/18, `text-sm` 14/20 đạt (không đổi `leading-*`) |
| Ô một dòng cắt dọc — CHỮ HOA dấu chồng | 1.40 (Segoe UI) → > 1.70 (Be Vietnam Pro 12–14) | line-height không cứu được → **không cắt dọc**: `overflow-x: clip` (Chrome vẫn vẽ `…`, dấu tràn lên vẫn hiện — ảnh `bang-chung/lh-vi-overflow-clip.png`) hoặc `padding-block ≥ 0.25em` trong vùng cắt (thiếu nhiều nhất ở 1.4 = 0.25em, Be Vietnam Pro) |
| Đoạn nhiều dòng — chữ thường | ≤ 1.35 | đọc: **1.5–1.65** (không đổi) |
| Đoạn — HOA dấu chồng dưới dòng có móc + dấu nặng | 1.35 (Segoe UI) → 1.60 (Be Vietnam Pro 12px); ≤ 1.5 từ 14px | 1.5 không chạm từ 14px ở mọi phông; chữ 12px nhiều dòng với Be Vietnam Pro → 12/20 |
| Tiêu đề ≥ 20 nhiều dòng | chữ thường ≤ 1.25; HOA dấu chồng đầu dòng 1.30–1.50 | **≥ 1.3**; mở dòng bằng HOA dấu chồng → 1.4 (Be Vietnam Pro 1.5). Một dòng, không cao cứng: không ràng buộc |

Ngưỡng chung an toàn: **1.4 cho nhãn (1.5 ở 12px), 1.5 cho đoạn, 1.3 cho tiêu đề nhiều dòng; chuỗi CHỮ HOA có dấu chồng không bao giờ nằm trong vùng cắt dọc.** Cắt mất dấu đổi nghĩa (`ĐỘ` → `ĐÔ`, `ẤN` → `ÂN` — ảnh `bang-chung/lh-vi-nhan-cat-dau.png`: Inter, Be Vietnam Pro 14px ở 1.00–1.25) nên luật ô cắt dọc lên **Sàn** (mất nội dung, qđ 0a); chạm giữa hai dòng chỉ là Chuẩn.

Vì sao chữ HOA khó: dấu chồng (`Ẫ Ỗ Ể Ỹ`) vượt đỉnh hộp phông — mực trên 1.00–1.25em so với đường cơ sở, trong khi `ascent` của phông 0.94–1.06em (đo ở 16px); hộp dòng đặt nội dung vào giữa nên phần dấu vượt ascent chỉ có nửa leading để ở. Phông có hộp cao (Segoe UI 1.31em, Noto Sans / Manrope 1.38em) chịu dấu tốt hơn nhưng chính Latin cũng cần 1.25–1.3 trong ô cắt dọc. Ở 12–14px, làm tròn điểm ảnh làm Be Vietnam Pro tệ nhất (mực 1.25em).

## Theo phông (lớn nhất qua cỡ 12–32 và 400 / 600)

| Phông | Ô: thường | Ô: HOA dấu chồng | Đoạn: thường | Đoạn: HOA | Tiêu đề ≥ 20: HOA | Latin |
|---|---|---|---|---|---|---|
| Inter | 1.20 | 1.60 | 1.20 | 1.40 | 1.40 | 1.20 |
| Be Vietnam Pro | 1.45 (≥ 14: 1.30) | > 1.70 (≥ 16: 1.65) | 1.35 | 1.60 | 1.50 | 1.15 |
| Roboto | 1.35 | 1.70 | 1.25 | 1.45 | 1.30 | 1.10 |
| Noto Sans | 1.25 | 1.45 | 1.25 | 1.40 | 1.35 | 1.25 |
| IBM Plex Sans | 1.30 | 1.65 | 1.25 | 1.45 | 1.35 | 1.15 |
| Manrope | 1.25 | 1.60 | 1.25 | 1.45 | 1.40 | 1.25 |
| Segoe UI (`system-ui`) | 1.30 | 1.40 | 1.25 | 1.35 | 1.30 | 1.30 |

Giới hạn: một trình duyệt (Chrome / Windows, DirectWrite); macOS / iOS (CoreText) và Android có thể lệch ± 1px ở cỡ nhỏ — gói đổi phông hoặc nhắm Safari thì chạy lại bài đo. "Không chạm" là hình học (khe ≥ 0), không phải ngưỡng dễ đọc; khoảng 1.5–1.65 cho đoạn vẫn theo nguồn đọc (NN/g, WCAG 1.4.8).

## Ảnh

- `bang-chung/lh-vi-nhan-cat-dau.png` — Inter / Be Vietnam Pro / Segoe UI 14px, ô cao cứng 1.00 · 1.15 · 1.25 · 1.40: dấu sắc của `Ấ` mất ở 1.00–1.25 (Inter, Be Vietnam Pro) và 1.00 (Segoe UI).
- `bang-chung/lh-vi-overflow-clip.png` — Be Vietnam Pro 14/1.4: `overflow: hidden` cắt `Ẫ Ỗ Ể` thành `Â Ô Ê`; `overflow-x: clip` và `padding-block: .25em` giữ dấu và vẫn có `…`.
- `bang-chung/lh-vi-doan.png` — Be Vietnam Pro 16px, đoạn 1.15 · 1.3 · 1.5: dấu `Ẫ` chạm móc dòng trên ở 1.15.

## Số đo đủ (tối thiểu không cắt / không chạm theo từng tổ hợp)

"Ô" = bài (a) cắt dọc; "Đoạn" = bài (b); `> 1.7` = vẫn cắt / chạm ở 1.70. "Mực trên / dưới" = vết mực xa nhất so với đường cơ sở (em; trên = chuỗi HOA, dưới = max chuỗi thường / HOA). Cột cuối: khoảng dư của chuỗi HOA trong ô cao 1.4 (âm = bị cắt bấy nhiêu px).
| Phông | wght | Cỡ | Ô: HOA dấu chồng | Ô: tên | Ô: thường | Ô: Latin | Đoạn: HOA | Đoạn: thường | Mực trên / dưới (em) | Dư @1.4 trên / dưới (px), HOA |
|---|---|---|---|---|---|---|---|---|---|---|
| Inter | 400 | 12 | 1.45 | 1.15 | 1.15 | 1.15 | 1.35 | 1.20 | 1.08 / 0.25 | -1 / 1.8 |
| Inter | 400 | 14 | 1.50 | 1.15 | 1.15 | 1.15 | 1.40 | 1.15 | 1.14 / 0.21 | -1 / 1.59 |
| Inter | 400 | 16 | 1.50 | 1.20 | 1.20 | 1.20 | 1.40 | 1.20 | 1.13 / 0.25 | -1 / 2.39 |
| Inter | 400 | 20 | 1.60 | 1.15 | 1.20 | 1.15 | 1.40 | 1.15 | 1.15 / 0.25 | -2 / 3 |
| Inter | 400 | 24 | 1.50 | 1.15 | 1.15 | 1.10 | 1.30 | 1.15 | 1.08 / 0.21 | -1 / 3.59 |
| Inter | 400 | 32 | 1.55 | 1.15 | 1.20 | 1.15 | 1.35 | 1.15 | 1.13 / 0.22 | -3 / 4.8 |
| Inter | 600 | 12 | 1.45 | 1.15 | 1.15 | 1.15 | 1.35 | 1.20 | 1.08 / 0.25 | -1 / 1.8 |
| Inter | 600 | 14 | 1.50 | 1.15 | 1.15 | 1.15 | 1.40 | 1.15 | 1.14 / 0.21 | -1 / 1.59 |
| Inter | 600 | 16 | 1.50 | 1.20 | 1.20 | 1.20 | 1.40 | 1.20 | 1.13 / 0.25 | -1 / 2.39 |
| Inter | 600 | 20 | 1.60 | 1.15 | 1.20 | 1.15 | 1.40 | 1.15 | 1.15 / 0.25 | -2 / 2 |
| Inter | 600 | 24 | 1.50 | 1.15 | 1.15 | 1.10 | 1.30 | 1.15 | 1.08 / 0.21 | -1 / 3.59 |
| Inter | 600 | 32 | 1.55 | 1.15 | 1.20 | 1.15 | 1.35 | 1.15 | 1.13 / 0.22 | -3 / 4.8 |
| Be Vietnam Pro | 400 | 12 | > 1.7 | 1.25 | 1.45 | 1.15 | 1.60 | 1.35 | 1.25 / 0.33 | -3 / 2.8 |
| Be Vietnam Pro | 400 | 14 | > 1.7 | 1.30 | 1.30 | 1.10 | 1.45 | 1.25 | 1.21 / 0.21 | -3 / 2.59 |
| Be Vietnam Pro | 400 | 16 | 1.65 | 1.25 | 1.25 | 1.05 | 1.45 | 1.25 | 1.19 / 0.25 | -2 / 1.39 |
| Be Vietnam Pro | 400 | 20 | 1.55 | 1.20 | 1.20 | 1.10 | 1.40 | 1.20 | 1.15 / 0.25 | -2 / 2 |
| Be Vietnam Pro | 400 | 24 | 1.60 | 1.20 | 1.20 | 1.15 | 1.45 | 1.25 | 1.17 / 0.25 | -3 / 3.59 |
| Be Vietnam Pro | 400 | 32 | 1.60 | 1.15 | 1.15 | 1.10 | 1.40 | 1.15 | 1.16 / 0.22 | -3 / 3.8 |
| Be Vietnam Pro | 600 | 12 | > 1.7 | 1.25 | 1.45 | 1.15 | 1.60 | 1.35 | 1.25 / 0.33 | -3 / 1.8 |
| Be Vietnam Pro | 600 | 14 | > 1.7 | 1.30 | 1.30 | 1.10 | 1.50 | 1.30 | 1.21 / 0.29 | -3 / 2.59 |
| Be Vietnam Pro | 600 | 16 | 1.65 | 1.25 | 1.25 | 1.05 | 1.45 | 1.25 | 1.19 / 0.25 | -2 / 1.39 |
| Be Vietnam Pro | 600 | 20 | 1.65 | 1.20 | 1.20 | 1.10 | 1.45 | 1.20 | 1.20 / 0.25 | -3 / 2 |
| Be Vietnam Pro | 600 | 24 | 1.60 | 1.20 | 1.30 | 1.15 | 1.50 | 1.25 | 1.17 / 0.29 | -3 / 2.59 |
| Be Vietnam Pro | 600 | 32 | 1.60 | 1.25 | 1.25 | 1.10 | 1.45 | 1.20 | 1.16 / 0.25 | -3 / 2.8 |
| Roboto | 400 | 12 | 1.70 | 1.35 | 1.35 | 1.00 | 1.45 | 1.25 | 1.17 / 0.25 | -2 / 2.8 |
| Roboto | 400 | 14 | 1.50 | 1.25 | 1.25 | 1.00 | 1.40 | 1.25 | 1.07 / 0.29 | -1 / 2.59 |
| Roboto | 400 | 16 | 1.45 | 1.10 | 1.15 | 1.00 | 1.35 | 1.15 | 1.06 / 0.25 | -1 / 3.39 |
| Roboto | 400 | 20 | 1.30 | 1.05 | 1.15 | 1.05 | 1.25 | 1.10 | 1.00 / 0.25 | 1 / 3 |
| Roboto | 400 | 24 | 1.30 | 1.10 | 1.20 | 1.10 | 1.25 | 1.10 | 1.00 / 0.25 | 1 / 4.59 |
| Roboto | 400 | 32 | 1.40 | 1.10 | 1.15 | 1.10 | 1.30 | 1.10 | 1.03 / 0.25 | 0 / 5.8 |
| Roboto | 600 | 12 | 1.70 | 1.35 | 1.35 | 1.00 | 1.45 | 1.25 | 1.17 / 0.25 | -2 / 1.8 |
| Roboto | 600 | 14 | 1.50 | 1.25 | 1.25 | 1.00 | 1.40 | 1.25 | 1.07 / 0.29 | -1 / 2.59 |
| Roboto | 600 | 16 | 1.45 | 1.10 | 1.15 | 1.00 | 1.35 | 1.15 | 1.06 / 0.25 | -1 / 3.39 |
| Roboto | 600 | 20 | 1.30 | 1.05 | 1.15 | 1.05 | 1.25 | 1.10 | 1.00 / 0.25 | 1 / 3 |
| Roboto | 600 | 24 | 1.30 | 1.10 | 1.20 | 1.10 | 1.25 | 1.10 | 1.00 / 0.25 | 1 / 3.59 |
| Roboto | 600 | 32 | 1.35 | 1.10 | 1.15 | 1.10 | 1.25 | 1.10 | 1.00 / 0.25 | 1 / 5.8 |
| Noto Sans | 400 | 12 | 1.45 | 1.15 | 1.15 | 1.15 | 1.35 | 1.20 | 1.08 / 0.25 | -1 / 2.8 |
| Noto Sans | 400 | 14 | 1.40 | 1.20 | 1.20 | 1.20 | 1.40 | 1.25 | 1.07 / 0.29 | 0 / 1.59 |
| Noto Sans | 400 | 16 | 1.40 | 1.20 | 1.20 | 1.20 | 1.35 | 1.15 | 1.06 / 0.25 | 0 / 2.39 |
| Noto Sans | 400 | 20 | 1.35 | 1.20 | 1.20 | 1.20 | 1.30 | 1.15 | 1.05 / 0.25 | 0 / 3 |
| Noto Sans | 400 | 24 | 1.30 | 1.20 | 1.20 | 1.20 | 1.30 | 1.15 | 1.04 / 0.25 | 1 / 3.59 |
| Noto Sans | 400 | 32 | 1.35 | 1.25 | 1.25 | 1.25 | 1.35 | 1.15 | 1.06 / 0.25 | 0 / 4.8 |
| Noto Sans | 600 | 12 | 1.45 | 1.15 | 1.15 | 1.15 | 1.35 | 1.20 | 1.08 / 0.25 | -1 / 1.8 |
| Noto Sans | 600 | 14 | 1.40 | 1.20 | 1.20 | 1.20 | 1.40 | 1.25 | 1.07 / 0.29 | 0 / 1.59 |
| Noto Sans | 600 | 16 | 1.40 | 1.20 | 1.20 | 1.20 | 1.35 | 1.15 | 1.06 / 0.25 | 0 / 2.39 |
| Noto Sans | 600 | 20 | 1.35 | 1.20 | 1.20 | 1.20 | 1.30 | 1.15 | 1.05 / 0.25 | 0 / 3 |
| Noto Sans | 600 | 24 | 1.30 | 1.20 | 1.20 | 1.20 | 1.30 | 1.15 | 1.04 / 0.25 | 1 / 2.59 |
| Noto Sans | 600 | 32 | 1.35 | 1.25 | 1.25 | 1.25 | 1.35 | 1.20 | 1.06 / 0.25 | 0 / 3.8 |
| IBM Plex Sans | 400 | 12 | 1.45 | 1.10 | 1.10 | 1.00 | 1.25 | 1.10 | 1.08 / 0.17 | -1 / 2.8 |
| IBM Plex Sans | 400 | 14 | 1.60 | 1.10 | 1.15 | 1.10 | 1.40 | 1.10 | 1.14 / 0.21 | -2 / 2.59 |
| IBM Plex Sans | 400 | 16 | 1.50 | 1.05 | 1.15 | 1.05 | 1.35 | 1.10 | 1.13 / 0.19 | -1 / 2.39 |
| IBM Plex Sans | 400 | 20 | 1.45 | 1.10 | 1.10 | 1.10 | 1.30 | 1.05 | 1.10 / 0.20 | -1 / 4 |
| IBM Plex Sans | 400 | 24 | 1.45 | 1.15 | 1.15 | 1.15 | 1.30 | 1.10 | 1.08 / 0.21 | -1 / 3.59 |
| IBM Plex Sans | 400 | 32 | 1.40 | 1.10 | 1.10 | 1.10 | 1.25 | 1.10 | 1.06 / 0.19 | 0 / 5.8 |
| IBM Plex Sans | 600 | 12 | 1.60 | 1.15 | 1.25 | 1.00 | 1.45 | 1.20 | 1.17 / 0.25 | -2 / 1.8 |
| IBM Plex Sans | 600 | 14 | 1.60 | 1.30 | 1.30 | 1.10 | 1.40 | 1.25 | 1.14 / 0.21 | -2 / 2.59 |
| IBM Plex Sans | 600 | 16 | 1.65 | 1.15 | 1.25 | 1.05 | 1.40 | 1.15 | 1.19 / 0.19 | -2 / 2.39 |
| IBM Plex Sans | 600 | 20 | 1.55 | 1.10 | 1.15 | 1.10 | 1.35 | 1.10 | 1.15 / 0.20 | -2 / 3 |
| IBM Plex Sans | 600 | 24 | 1.50 | 1.15 | 1.15 | 1.15 | 1.35 | 1.15 | 1.13 / 0.21 | -2 / 3.59 |
| IBM Plex Sans | 600 | 32 | 1.50 | 1.15 | 1.15 | 1.10 | 1.35 | 1.15 | 1.13 / 0.22 | -2 / 3.8 |
| Manrope | 400 | 12 | 1.45 | 1.15 | 1.15 | 1.15 | 1.35 | 1.20 | 1.08 / 0.25 | -1 / 2.8 |
| Manrope | 400 | 14 | 1.40 | 1.20 | 1.20 | 1.20 | 1.40 | 1.25 | 1.07 / 0.29 | 0 / 1.59 |
| Manrope | 400 | 16 | 1.40 | 1.20 | 1.20 | 1.20 | 1.35 | 1.20 | 1.06 / 0.25 | 0 / 2.39 |
| Manrope | 400 | 20 | 1.45 | 1.20 | 1.20 | 1.20 | 1.35 | 1.15 | 1.10 / 0.25 | -1 / 3 |
| Manrope | 400 | 24 | 1.40 | 1.20 | 1.20 | 1.20 | 1.35 | 1.20 | 1.08 / 0.25 | 0 / 2.59 |
| Manrope | 400 | 32 | 1.45 | 1.25 | 1.25 | 1.25 | 1.35 | 1.20 | 1.09 / 0.25 | -1 / 4.8 |
| Manrope | 600 | 12 | 1.60 | 1.15 | 1.15 | 1.15 | 1.45 | 1.20 | 1.17 / 0.25 | -2 / 1.8 |
| Manrope | 600 | 14 | 1.50 | 1.20 | 1.20 | 1.20 | 1.45 | 1.25 | 1.14 / 0.29 | -1 / 1.59 |
| Manrope | 600 | 16 | 1.50 | 1.20 | 1.20 | 1.20 | 1.40 | 1.20 | 1.13 / 0.25 | -1 / 2.39 |
| Manrope | 600 | 20 | 1.55 | 1.20 | 1.20 | 1.20 | 1.40 | 1.20 | 1.15 / 0.25 | -2 / 3 |
| Manrope | 600 | 24 | 1.50 | 1.20 | 1.20 | 1.20 | 1.40 | 1.25 | 1.13 / 0.25 | -1 / 2.59 |
| Manrope | 600 | 32 | 1.50 | 1.25 | 1.25 | 1.25 | 1.40 | 1.20 | 1.13 / 0.25 | -2 / 4.8 |
| Segoe UI (system-ui) | 400 | 12 | 1.20 | 1.15 | 1.15 | 1.15 | 1.25 | 1.20 | 1.00 / 0.25 | 1 / 1.8 |
| Segoe UI (system-ui) | 400 | 14 | 1.40 | 1.15 | 1.15 | 1.15 | 1.30 | 1.15 | 1.07 / 0.21 | 0 / 2.59 |
| Segoe UI (system-ui) | 400 | 16 | 1.20 | 1.25 | 1.25 | 1.25 | 1.25 | 1.15 | 1.00 / 0.25 | 1 / 2.39 |
| Segoe UI (system-ui) | 400 | 20 | 1.15 | 1.30 | 1.30 | 1.30 | 1.25 | 1.10 | 1.00 / 0.25 | 2 / 3 |
| Segoe UI (system-ui) | 400 | 24 | 1.25 | 1.30 | 1.30 | 1.30 | 1.30 | 1.15 | 1.04 / 0.25 | 1 / 4.59 |
| Segoe UI (system-ui) | 400 | 32 | 1.20 | 1.25 | 1.25 | 1.25 | 1.25 | 1.10 | 1.00 / 0.22 | 3 / 4.8 |
| Segoe UI (system-ui) | 600 | 12 | 1.35 | 1.15 | 1.15 | 1.15 | 1.35 | 1.20 | 1.08 / 0.25 | 0 / 0.8 |
| Segoe UI (system-ui) | 600 | 14 | 1.40 | 1.25 | 1.25 | 1.15 | 1.30 | 1.25 | 1.07 / 0.21 | 0 / 1.59 |
| Segoe UI (system-ui) | 600 | 16 | 1.20 | 1.25 | 1.25 | 1.25 | 1.25 | 1.20 | 1.00 / 0.25 | 1 / 2.39 |
| Segoe UI (system-ui) | 600 | 20 | 1.25 | 1.30 | 1.30 | 1.30 | 1.30 | 1.20 | 1.05 / 0.25 | 1 / 3 |
| Segoe UI (system-ui) | 600 | 24 | 1.25 | 1.30 | 1.30 | 1.30 | 1.30 | 1.20 | 1.04 / 0.25 | 1 / 3.59 |
| Segoe UI (system-ui) | 600 | 32 | 1.20 | 1.25 | 1.25 | 1.25 | 1.25 | 1.10 | 1.00 / 0.22 | 3 / 3.8 |
