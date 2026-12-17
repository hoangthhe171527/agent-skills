# 05 — Nội dung: chữ, typography, microcopy, định dạng vi-VN, i18n

Mục đích: chữ đọc được, đúng tiếng Việt, đúng số liệu, nói đúng việc — ở mọi nhánh.
Đọc khi: chọn phông, đặt thang chữ, viết nhãn nút / thông báo lỗi / tiêu đề, hiển thị tiền / ngày / số, xử lý chữ dài, chuẩn bị dịch.

Giá trị token chữ → `token.md` §Chữ. Tải phông, preload, `size-adjust` → 10. Trợ năng chung → 09. Trạng thái trống / lỗi tải → 08.

## 1. Thang chữ theo nhánh

| Token | Cỡ / dòng | [app] (gốc 14) | [nd] | [mkt] |
|---|---|---|---|---|
| `text-xs` | 12/18 | nhãn trạng thái, chú thích, nhãn trục, huy hiệu | chú thích ảnh | nhãn nhỏ |
| `text-sm` | 14/20 | **thân [app]**: ô bảng, form, menu, mô tả | siêu dữ liệu bài | chú thích |
| `text-md` | 16/24 | đoạn đọc trong app, tiêu đề thẻ (600) | — | — |
| `text-body-long` | 16–18 / 1.5–1.65 | mô tả dài ≥ 3 dòng | **thân bài** | **thân** (`clamp`) |
| `text-lg` | 20/28 | tiêu đề panel / bảng / modal | h3 | h3 |
| `text-xl` | 24/32 | tiêu đề trang | h2 | h2 (24–36) |
| `text-2xl` | 28–32 | tiêu đề trang lớn, số KPI (trần [app]) | h1 | — |
| `text-display` | `clamp()` 36→60 | không dùng | không dùng | hero 48–60 |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chữ thân [app] 14; tiêu đề trang ≤ 32 | 14 · ≤ 32 | [app] | Chuẩn | M3 bodyMedium + Carbon + NN/g · C; qđ 15 |
| Thân [nd] / [mkt] 16–18 | 16–18 | [nd] [mkt] | Chuẩn | NN/g + Butterick · C; qđ 15 |
| Hero [mkt] dùng `clamp(min, rem + vw, max)` với **`max ≤ 2.5 × min`** (để phóng 500% vẫn tăng cỡ chữ ≥ 200%); không `vw` thuần | 48–60 · max ≤ 2.5×min | [mkt] | Sàn | WCAG 1.4.4 · A; modern-web-guidance · C |
| Mỗi màn ≤ 3 cỡ chữ chính + `text-xs`; ≤ 2 phần tử lớn (≥ `text-xl`) | 3 · 2 | [chung] | Chuẩn | NN/g visual hierarchy · C |
| Chữ thân < 12px là lỗi; chữ chức năng (nhãn, huy hiệu, trục) < 11px là lỗi | 12 · 11 | [chung] | Chuẩn | qđ 15 |
| Chữ nhỏ đến mức khó đọc → bớt nội dung hoặc tách màn, không thu nhỏ chữ | — | [chung] | Chuẩn | E |
| Cỡ chữ và khoảng viết bằng `rem`; độ dài dòng bằng `ch` | — | [chung] | Chuẩn | web.dev typography · C |
| Cỡ mới → thêm vào thang của hệ; không `text-[13px]` trong màn | — | [chung] | Chuẩn | qđ 32 (kiem-token) |
| Ô nhập ≥ 16px trên khổ < 600 (iOS tự phóng khi focus ô < 16) | 16 | [chung] | Chuẩn | Apple Safari · C |

## 2. Quy tắc chữ

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Line-height không đơn vị | — | [chung] | Chuẩn | web.dev + Butterick · C |
| Chịu được ghi đè: line-height 1.5×, sau đoạn 2×, chữ +0.12em, từ +0.16em mà không mất / chồng chữ (không chiều cao cứng cho khối chữ) | 1.5 · 2 · 0.12 · 0.16 | [chung] | Sàn | WCAG 1.4.12 · A |
| Độ dài dòng đoạn đọc → 03 §6 | 66ch · 80ch | [nd] [mkt] | Chuẩn | → 03 §6 |
| Không căn đều hai bên; không căn giữa đoạn > 2 dòng | — | [chung] | Chuẩn | WCAG 1.4.8 · A (AAA) |
| Tiêu đề `text-wrap: balance`; đoạn `text-wrap: pretty`; không `<br>` cứng; **cấm** đặt lên `*` (tốn layout) và tránh `balance` trên hộp có viền / nền (để khoảng trống lệch bên phải) | — | [chung] | Hoàn thiện | CSS Text 4 · C; modern-web-guidance · C |
| Bậc đậm: thân 400 · nhãn 500 · tiêu đề 600–700; không < 400 cho chữ thân | 400–700 | [chung] | Chuẩn | M3 + Carbon · D |
| Nhấn bằng đậm, không nghiêng; không cả hai; không gạch chân trừ liên kết | — | [chung] | Chuẩn | Butterick · E |
| Hai bậc chữ kề nhau chênh ≥ 2px **hoặc** khác đậm / màu | 2px | [chung] | Chuẩn | E |
| CHỮ HOA chỉ cho nhãn ngắn < 1 dòng (đầu nhóm, nhãn cột); giãn +0.05em; không cho nút, tiêu đề, đoạn | 0.05em | [chung] | Chuẩn | Butterick + Refactoring UI · D |
| Chữ display ≥ 36 khít −0.02em; không chỉnh tracking chữ thân | −0.02em | [chung] | Hoàn thiện | E |
| Viết hoa đầu câu cho tiêu đề, nút, mục menu — không Viết Hoa Mọi Chữ | — | [chung] | Chuẩn | Carbon + Polaris + Atlassian · D |
| Thứ bậc tiêu đề `h1`→`h6` theo cấu trúc, không theo cỡ; một `h1` mỗi trang | 1 `h1` | [chung] | Sàn | WCAG 1.3.1 · A |
| Chữ trên ảnh có lớp đỡ (scrim / mờ dần) và đạt tương phản (→ 06 §4) | 4.5:1 | [chung] | Sàn | WCAG 1.4.3 · A |
| Không đặt chữ vào ảnh (trừ logo) | — | [chung] | Sàn | WCAG 1.4.5 · A |

## 3. Line-height tiếng Việt

Dấu chồng (Ẫ, Ỗ, Ể, Ỹ) vượt đỉnh chữ HOA ~0.1–0.25em; dấu nặng dưới `ỵ ặ` thấp hơn móc g / y. Tăng line-height không làm tách dấu khỏi chữ. Số dưới **đo bằng render thật 27/11 · B** (Chrome 158 / Windows, 7 phông × cỡ 12–32 × 400 / 600, line-height 1.0–1.7 bước 0.05; vết mực quét điểm ảnh so với hộp dòng — `nghien-cuu/do-line-height-vi.md`).

| Ngữ cảnh | Latin | Tiếng Việt (lõi) | Mức |
|---|---|---|---|
| Đoạn văn thân | 1.4–1.5 | **1.5–1.65** (đọc; dòng không chạm nhau ở mọi phông từ 14px) | Chuẩn |
| Chữ thân ngắn, nhãn, ô bảng, nút, chip — một dòng bị cắt dọc (chiều cao cứng + `overflow: hidden` / ellipsis / `line-clamp`) | 1.25–1.43 | **≥ 1.4** cỡ ≥ 14, **≥ 1.5** cỡ 12 — đủ cho chữ thường + HOA đầu ở cả 7 phông | Sàn |
| CHỮ HOA có dấu chồng trong ô cắt dọc (nhãn HOA, mã, tên viết hoa) | — | line-height **không đủ** (cần 1.4 → > 1.7 tuỳ phông): **không cắt dọc** — `overflow-x: clip` (vẫn có `…`) hoặc `padding-block ≥ 0.25em` trong vùng cắt | Sàn |
| Tiêu đề ≥ 20 nhiều dòng (không chiều cao cứng) | 1.1–1.25 | **≥ 1.3** (chữ thường không chạm từ 1.25 ở mọi phông); dòng mở bằng HOA dấu chồng (Ổn, Ấn) → **1.4** (Inter, Manrope, Be Vietnam Pro 1.5) | Chuẩn |

Tối thiểu đo được (lớn nhất qua cỡ 12–32, 400 / 600; "thường" = chữ thường + HOA đầu như `Nguyễn Thị Huỳnh Hương`, `ặẫỗữỹ gặp quỵ`):

| Phông | Ô cắt dọc: thường | Ô cắt dọc: HOA dấu chồng | Đoạn: thường | Đoạn: HOA dưới dòng có móc | Latin (đối chứng) |
|---|---|---|---|---|---|
| Inter | 1.2 | 1.6 | 1.2 | 1.4 | 1.2 |
| Be Vietnam Pro | 1.45 (12px; ≥ 14: 1.3) | > 1.7 (≥ 16: 1.65) | 1.35 | 1.6 | 1.15 |
| Roboto | 1.35 | 1.7 | 1.25 | 1.45 | 1.1 |
| Noto Sans | 1.25 | 1.45 | 1.25 | 1.4 | 1.25 |
| IBM Plex Sans | 1.3 | 1.65 | 1.25 | 1.45 | 1.15 |
| Manrope | 1.25 | 1.6 | 1.25 | 1.45 | 1.25 |
| Segoe UI (`system-ui`) | 1.3 | 1.4 | 1.25 | 1.35 | 1.3 |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Không cắt dọc chữ tiếng Việt: ô một dòng cần cắt (ellipsis) dùng `overflow-x: clip` thay `overflow: hidden`, hoặc vùng cắt có `padding-block ≥ 0.25em`; mất dấu đổi nghĩa (`ĐỘ` → `ĐÔ`) = mất nội dung | 0.25em | [chung] | Sàn | số đo render 27/11 · B; qđ 0a |
| `-webkit-line-clamp` / `max-height: Nlh` chỉ trên chữ có line-height ≥ 1.5 và không dùng cho chuỗi CHỮ HOA | 1.5 | [chung] | Chuẩn | số đo render 27/11 · B |
| Căn quang học bằng `text-box: trim-both cap alphabetic` (nhãn số, nút, KPI): **cấm** ghép với `overflow: hidden` hoặc `padding-block < 0.25em` trên văn bản tiếng Việt (dấu chồng chữ HOA bị cắt mất nội dung); dùng với `overflow-x: clip` + đệm thoáng hoặc số / Latin | 0.25em | [chung] | Sàn (cắt dấu) · Hoàn thiện (`text-box`) | số đo render 27/11 · B; CSS Inline 3 · C |
| Gói đổi phông → chạy lại bài đo (chuỗi `ẶẪỖỮỸẬỂ QUỲNH ẤN ĐỘ` · `Nguyễn Thị Huỳnh Hương` · `ặẫỗữỹậể gặp quỵ ngậy`) ở mọi trọng lượng đang dùng, chụp ảnh thật | — | [chung] | Chuẩn | số đo render 27/11 · B; Google Fonts diacritics · E |

## 4. Phông

**Cổng (Sàn, đứng trên mọi danh sách ưu / cấm):** phông dùng cho sản phẩm có tiếng Việt phải có subset `vietnamese` — kiểm trên Google Fonts (mục Language support) hoặc trong file phông (glyph `Ấ Ợ ữ ặ` đủ, dấu hoa có bộ `.case`). Thiếu → không dùng, kể cả khi đẹp.

| Đã kiểm — có `vietnamese` | Đã kiểm — **không** có |
|---|---|
| Inter, Be Vietnam Pro, Manrope, Plus Jakarta Sans, Public Sans, IBM Plex Sans, Lexend, Geist, Roboto, Noto Sans, JetBrains Mono, Geist Mono | Poppins, DM Sans, Outfit, Sora, Figtree, Onest, Instrument Sans, Rubik, Lato, Albert Sans, Urbanist, Satoshi, Cabinet Grotesk, Clash |

Danh sách theo snapshot qđ 2; phông mới vẫn phải qua cổng. Chọn phông cụ thể là quyết định gói (→ 13).

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Phông có subset `vietnamese` (kể cả phông phụ, phông số, phông mã) | — | [chung] | Sàn | qđ 2 |
| Không đặt Arial làm phông đầu (dấu hoa méo); phông dự phòng cuối stack được | — | [chung] | Chuẩn | vietnamesetypography · E; qđ 2 |
| [app] được dùng system stack (`system-ui, "Segoe UI", Roboto, …`) — trừ Arial đứng đầu | — | [app] | Chuẩn | qđ 2 |
| ≤ 2 họ phông mỗi sản phẩm (+ 1 mono nếu có mã / số kỹ thuật) | ≤ 2 + 1 | [chung] | Chuẩn | quy ước Carbon / Polaris / Atlassian · D |
| Kiểm cả trọng lượng đậm nhất đang dùng (dấu lệch hay xuất hiện ở Black / ExtraBold) | — | [chung] | Chuẩn | vietnamesetypography · E |
| "Phông quá phổ biến" chỉ là gu [mkt], không phải lỗi | — | [mkt] | Hoàn thiện | qđ 2 |
| `font-display: swap`, subset qua `unicode-range`, preload woff2 phông thân (→ 10 §3); dùng `font-size-adjust: from-font` (Baseline Newly Available) để giữ chiều cao chữ ổn định khi đổi phông dự phòng hoặc trộn 2 phông | — | [chung] | Chuẩn (`swap`) · Hoàn thiện (`font-size-adjust`) | web.dev · C; CSS Fonts 5 · C |
| Không nhúng file phông hệ thống của Apple (SF Pro / New York) lên web — dùng system font stack hoặc phông có giấy phép web + subset `vietnamese` | — | [chung] | Chuẩn | HIG Typography · C |
| **Phông đầu `font-family` phải được tải**: có `@font-face` / `<link>` thật, không để máy tự thay (trang khác nhau giữa máy có cài và máy không cài — đo dấu, line-height, độ rộng trên phông khác phông đang hiện). Phông không tải → bỏ khỏi stack. Kiểm: `chup-do` cờ `font-fallback`; `kiem-token` cờ `phong-khong-tai` (CSS khai báo họ phông không có `@font-face` / `@import` / `<link>` nào) | — | [chung] | Chuẩn (Sàn khi phông đang hiện thiếu subset `vietnamese`) | thử thật 27/11: omni-flow khai báo Be Vietnam Pro, hiện Inter Variable |

## 5. Chữ số

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Số trong bảng, cột, KPI, tiền, giờ, đồng hồ đếm dùng `font-variant-numeric: tabular-nums` | — | [chung] | Chuẩn | Carbon + Polaris · D; qđ 9 |
| Số trong câu văn thân để số tỉ lệ mặc định | — | [nd] [mkt] | Hoàn thiện | Butterick · E |
| Cột số căn phải, đơn vị ở tiêu đề cột (→ `thanh-phan.md` §DataTable) | — | [app] | Chuẩn | qđ 9 |
| Kiểm phông có `tnum`: dòng "000" dài bằng "111" | — | [chung] | Chuẩn | E |

## 6. Chữ dài và cắt chữ

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chữ thiết yếu không bị cắt mất; ưu tiên xuống dòng. Kiểm ở 768 / 390: `chup-do` cờ `chu-tran-khung` (chữ tràn thẻ / ô) và `cat-mep` (control bị đẩy ra ngoài khung cuộn) — cả hai là Sàn; chữ trang trí bị cắt là Chuẩn (→ 14) | — | [chung] | Sàn | qđ 26; WCAG 1.4.10 |
| "…" chỉ khi có lối xem đủ (hiện khi `:hover` **và** `:focus-visible`, không chỉ hover / `title`; cảm ứng cần trang chi tiết hoặc mở rộng). **Không** cắt chuỗi bằng JS (giữ chữ đủ trong DOM cho trình đọc, Ctrl+F, sao chép); tên file / mã dài giữ phần đuôi (`.pdf`, số cuối) bằng flex + `<span>` cắt ở giữa | — | [chung] | Sàn | mất nội dung · WCAG 1.3.1 / 1.4.10; modern-web-guidance · C |
| Mờ dần đoạn trích / paywall (teaser): dùng CSS `mask-image: linear-gradient(to top, transparent, black 3lh)` tính theo `lh` (không theo `%`, không phủ lớp bán trong suốt); không đặt link focus được trong vùng mờ; CTA nằm ngoài vùng mask | 3lh | [mkt] [nd] | Hoàn thiện | modern-web-guidance · C |
| Không bao giờ "…" cho tiền, ngày, trạng thái, mã; không thu nhỏ số để vừa | — | [chung] | Sàn | qđ 26 (sai số liệu) |
| URL / ID / email / nội dung người dùng: `overflow-wrap: anywhere` + `min-width: 0` ở con flex / grid | — | [chung] | Chuẩn | qđ 26 |
| Cấm `word-break: break-all` cho văn xuôi | — | [chung] | Chuẩn | qđ 26 |
| Chip / thẻ tag xuống dòng trước khi cắt; "+n" là nút mở danh sách đủ | — | [chung] | Chuẩn | qđ 26 |
| `line-clamp` cho mô tả trong thẻ ≤ 2–3 dòng, có lối mở đủ | 2–3 | [chung] | Chuẩn | E |
| Tên trong ô bảng: cắt 1 dòng + tooltip **hoặc** xuống 2 dòng — chọn một kiểu cho cả bảng | — | [app] | Chuẩn | Carbon ↔ Polaris · C |

## 7. Microcopy

**Giọng:** ngắn, cụ thể, như người trong nghề nói với nhau. Gọi đồ vật bằng tên người dùng quen ("đơn", "khách", "phiếu chi"), không bằng tên hệ thống ("bản ghi", "entity"). Không "Vui lòng" thừa, không "!", không emoji trừ khi gói chọn giọng vui. Câu chủ động: "Chưa lưu được thay đổi", không "Thay đổi đã không được lưu".

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Nhãn nút = động từ + đối tượng ("Tạo đơn", "Gửi lời mời", "Xoá 3 đơn") | — | [chung] | Chuẩn | NN/g + Polaris + Atlassian · D |
| Nhất quán động từ xuyên luồng: nút và kết quả giữ cùng một động từ ("Xuất bản" → "Đã xuất bản", không bấm "Xuất bản" rồi báo "Đã lưu") | — | [chung] | Chuẩn | HIG Writing · C |
| Không trộn kiểu viết hoa trong cùng một màn: giữ nhất quán viết hoa đầu câu cho tiếng Việt (hoặc một quy ước duy nhất với bản tiếng Anh, không trộn câu với Title Case trên cùng thanh/nhóm) | — | [chung] | Chuẩn | HIG Writing · C |
| Không "OK", "Xác nhận", "Có / Không" khi gọi được việc cụ thể | — | [chung] | Chuẩn | NN/g · B |
| Tiêu đề hộp thoại là cụm động từ khớp nút chính ("Xoá đơn này?" → "Xoá đơn") | — | [chung] | Chuẩn | qđ 20 |
| Nút bộ lọc nói kết quả khi biết trước ("Xem 24 kết quả") | — | [app] | Hoàn thiện | E |
| Liên kết có chữ mang nghĩa khi đứng một mình; cấm "bấm vào đây", "xem thêm" trơn | — | [chung] | Sàn | WCAG 2.4.4 · A |
| Thông báo lỗi đủ 3 phần: **cái gì sai · ở đâu · làm gì để sửa**; nói thẳng, không xin lỗi sáo ("Rất tiếc…", "Xin lỗi…") | 3 phần | [chung] | Chuẩn | NN/g error messages · B; HIG Writing · C; WCAG 3.3.3 |
| Lỗi nhập có gợi ý sửa khi biết cách sửa | — | [chung] | Sàn | WCAG 3.3.3 · A |
| Không mã kỹ thuật làm nội dung chính ("ERR_500", "null", "Invalid input"); mã hỗ trợ (nếu cần) để dòng phụ nhỏ | — | [chung] | Chuẩn | NN/g · B |
| Không đổ lỗi, không đùa, không "Oops"; không "không hợp lệ" trơn | — | [chung] | Chuẩn | NN/g · B |
| Thành công nói đã xảy ra gì ("Đã gửi 12 hoá đơn"), không "Thành công!" | — | [chung] | Chuẩn | Polaris + Carbon · D |
| Không câu giải thích dưới tiêu đề trang nếu giao diện tự rõ; cần giải thích → sửa giao diện | — | [app] | Hoàn thiện | E |
| Không bịa số liệu xã hội, lời chứng thực, "còn X chỗ" (→ 14) | — | [chung] | Sàn | qđ 27 |
| Mock / artifact dùng dữ liệu mẫu thật, số không tròn; cấm lorem, "Nguyễn Văn A" lặp, "Acme" | — | [chung] | Chuẩn | E |
| Nội dung do AI sinh có nhãn rõ | — | [chung] | Chuẩn | E |

Mẫu lỗi:

| Sai | Đúng |
|---|---|
| "Dữ liệu không hợp lệ" | "Số điện thoại thiếu 1 chữ số. Nhập đủ 10 số, vd 0912 345 678." |
| "Lỗi 500" | "Chưa lưu được đơn — máy chủ không phản hồi. Bấm Thử lại; dữ liệu bạn nhập vẫn còn." |
| "Ngày sai" | "Ngày giao trước ngày đặt (12/11/2026). Chọn từ 12/11/2026 trở đi." |

Từ sáo (danh sách cấm) → 14 §2.

## 8. Định dạng vi-VN

Định dạng bằng `Intl` theo locale, không ghép chuỗi tay. Một hàm định dạng dùng chung, không định dạng rải rác trong màn.

| Loại | Đúng (vi-VN) | Sai | Ghi chú |
|---|---|---|---|
| Tiền | `12.500.000 ₫` | `12,5tr` · `12.5M` · `12500000` | luôn đủ số trong thao tác (qđ 26); ký hiệu `₫` hay `đ` / `VND`: gói chọn, nhất quán |
| Tiền rút gọn | `12,5 tr` | — | **chỉ** nhãn trục biểu đồ; giá trị điểm đang chọn vẫn đủ số. KPI, dòng phụ ("TB … / đơn"), phễu, thẻ nhóm, chú giải biểu đồ, ô bảng đều **đủ số** |
| Số nguyên | `1.204` | `1,204` | dấu chấm ngăn nghìn |
| Thập phân | `12,5` | `12.5` | dấu phẩy thập phân |
| Phần trăm | `12,5%` | `12.5 %` | |
| Số âm | `−1.500.000 ₫` | `(1.500.000)` | dấu trừ thật U+2212 hoặc dấu của `Intl`; luôn kèm dấu, không chỉ màu |
| Ngày | `27/11/2026` | `11/27/2026` · `2026-11-27` | DD/MM/YYYY; ngày, tháng 2 chữ số |
| Giờ | `14:05` | `2:05 PM` | 24 giờ |
| Ngày + giờ | `27/11/2026 14:05` | — | một thứ tự cho cả sản phẩm |
| Thứ | `Thứ Năm, 27/11/2026` | `T5 27/11` (trong câu) | viết tắt `T5` chỉ ở ô lịch chật |
| Khoảng | `12/11 – 27/11/2026` | `12/11-27/11` | gạch ngang có cách |
| Tương đối | `2 giờ trước` | `2h ago` | ≤ 7 ngày; giá trị tuyệt đối trong `<time datetime>` + tooltip |
| Số điện thoại | `0912 345 678` | `0912345678` (hiển thị) | lưu chuẩn E.164, hiển thị nhóm 4-3-3 |

```js
const tien = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });
tien.format(12500000);            // "12.500.000 ₫" (khoảng trắng không ngắt U+00A0)
new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 }).format(12.5);   // "12,5"
new Intl.NumberFormat('vi-VN', { style: 'percent', maximumFractionDigits: 1 }).format(0.125);
new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(d); // "27/11/2026"
new Intl.DateTimeFormat('vi-VN', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(d); // "14:05"
new Intl.RelativeTimeFormat('vi', { numeric: 'auto' }).format(-2, 'hour');   // "2 giờ trước"
```

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Tiền hiển thị đủ số, đúng đơn vị, không làm tròn ngầm — ở **mọi** chỗ hiện tiền: ô bảng, KPI, dòng phụ / delta, phễu, thẻ nhóm, chú giải và tooltip biểu đồ; ngoại lệ duy nhất là nhãn trục. Số gọn **nhìn thấy** + số đủ trong `title` / `.sr-only` / `aria-label` **vẫn là vi phạm** (người nhìn đọc số gọn). Không vừa chỗ → xuống dòng, đổi bố cục, đưa đơn vị lên tiêu đề cột — không rút số. Kiểm: `chup-do` cờ `tien-rut-gon`; tràn khung → `chu-tran-khung` | — | [chung] | Sàn | qđ 26 (sai số liệu); thử thật 27/11 |
| Số và ngày định dạng theo locale qua `Intl` / thư viện locale, không ghép tay | — | [chung] | Chuẩn | quy ước i18n W3C + web.dev · D |
| Khoảng trắng giữa số và `₫` là không ngắt (U+00A0) — số không rơi xuống dòng riêng | — | [chung] | Chuẩn | E |
| Ô nhập tiền tự chèn dấu ngăn nghìn khi gõ, `inputmode="numeric"`, lưu số nguyên (đồng), không lưu chuỗi đã định dạng | — | [chung] | Chuẩn | E |
| Ô nhập ngày chấp nhận DD/MM/YYYY, hiện định dạng mong đợi ở nhãn / gợi ý | — | [chung] | Chuẩn | NN/g forms · B |
| Múi giờ hiển thị theo người xem; ghi múi giờ khi người xem ở múi khác dữ liệu. Ngày lịch thuần ưu tiên `Temporal.PlainDate` (tránh lỗi lệch 1 ngày do UTC của `Date`), mốc đa múi giờ dùng `Temporal.ZonedDateTime` (polyfill / `Intl` khi chưa hỗ trợ) | — | [chung] | Chuẩn (múi giờ) · Hoàn thiện (`Temporal`) | E; TC39 Temporal · C |

## 9. i18n

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| `<html lang="vi">`; phần tử khác ngôn ngữ có `lang` riêng | — | [chung] | Sàn | WCAG 3.1.1 / 3.1.2 · A |
| Dành 30–40% chiều dài cho bản dịch: nút, nhãn, cột không bề rộng cứng theo chữ tiếng Việt | 30–40% | [chung] | Chuẩn | qđ 26 · W3C i18n |
| Chuỗi giao diện ra file dịch; không ghép câu từ mảnh ("Đã xoá " + n + " đơn") — dùng ICU / plural của thư viện | — | [chung] | Chuẩn | W3C i18n · D |
| Dùng thuộc tính logic (`margin-inline-start`, `text-align: start`, `inset-inline-end`) để sẵn RTL (→ 03 §3) | — | [chung] | Chuẩn | web.dev i18n · C |
| RTL (ghi chú): khi có ngôn ngữ RTL, đặt `dir="rtl"` trên `<html>`, lật icon chỉ hướng (‹ › mũi tên), không lật icon mang nghĩa (✓, logo, biểu đồ thời gian theo quy ước locale) | — | [chung] | Hoàn thiện | W3C i18n · C |
| Không chữ trong ảnh; icon không chứa chữ cái | — | [chung] | Chuẩn | web.dev i18n · C |
| Phông đủ dải ký tự cho mọi ngôn ngữ được hỗ trợ (cổng §4 áp cho từng ngôn ngữ) | — | [chung] | Sàn | web.dev i18n · C; qđ 2 |

## Soát nhanh

- Phông có subset `vietnamese`; Arial không đứng đầu; chụp chuỗi kiểm dấu.
- [app] thân 14, tiêu đề trang ≤ 32; [nd] / [mkt] thân 16–18; ≤ 3 cỡ, ≤ 2 phần tử lớn.
- Line-height không đơn vị; đoạn tiếng Việt 1.5–1.65, nhãn cắt dọc ≥ 1.4 (12px: 1.5), tiêu đề ≥ 20 nhiều dòng ≥ 1.3; CHỮ HOA dấu chồng không bao giờ cắt dọc (`overflow-x: clip`) — số đo 27/11.
- Không chữ < 12 (thân) / < 11 (chức năng); chịu được ghi đè 1.4.12.
- Số trong bảng / tiền / KPI là `tabular-nums`.
- Không "…" cho tiền, ngày, trạng thái, mã; "…" luôn có lối xem đủ.
- Nút = động từ + đối tượng; lỗi đủ cái gì sai / ở đâu / làm gì, không mã kỹ thuật.
- Tiền `12.500.000 ₫` đủ số, ngày DD/MM/YYYY, giờ 24h, thập phân dấu phẩy — qua `Intl`.
- `lang="vi"`, chừa 30–40% cho bản dịch, không ghép chuỗi.
