# 14 · Chống slop

Dấu hiệu UI "AI làm": cách nhận, thay bằng gì, mức; luật nội dung thật; sàn kỹ thuật máy bắt được. Đọc khi: **trước mọi lần sửa UI** (kể cả sửa nhỏ, nạp §1 và §5), khi dựng [mkt], khi chấm H8 (→ 11).

**Thứ tự** (qđ 27): an toàn + trợ năng + nội dung thật **>** brief / gói thương hiệu **>** các dấu hiệu gu dưới đây. Gói hoặc `DESIGN.md` đã ghim phông, màu, phong cách thì thắng mọi cảnh báo mang tính gu; ép brief theo gu là thất bại. Luật có phạm vi: dấu hiệu [mkt] **không** áp vào [app]; dấu hiệu [app] và [chung] áp mọi nơi.

## 1. Sàn kỹ thuật (máy bắt được)

Chạy `scripts/do-tinh.ps1` + `scripts/kiem-token.cjs` (→ 11 §6). Mỗi dòng có một nhà ở chương khác; bảng này chỉ là danh sách bắt. App SPA (React / Vue): `do-tinh` trên mã nguồn chỉ bắt vài mẫu slop dạng class — dòng "dò tương phản", "dò DOM", "dò cỡ tính toán" phải chạy trên trang render (`do-tinh -Path <url> -Phien`, `chup-do`, `ban-phim`) (thử thật 27/11).

| Dấu hiệu | Cách nhận | Thay bằng | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|---|
| `outline: none` / `outline: 0` không có thứ thay | grep CSS | `:focus-visible` + token `focus` (→ 09 §6) | [chung] | Sàn | WCAG 2.4.7 |
| Vùng bấm < 24×24 không đủ khoảng cách | đo hộp | → 04 §6 (qđ 1) | [chung] | Sàn | WCAG 2.5.8 |
| `div` / `span` có `onClick` | grep JSX | `button` / `a href` (→ 09 §4) | [chung] | Sàn | WCAG 2.1.1 |
| Viewport `user-scalable=no` / `maximum-scale=1` | grep HTML | bỏ | [chung] | Sàn | WCAG 1.4.4 |
| Heading nhảy cấp | dò DOM | đúng cấp (→ 09 §3) | [chung] | Chuẩn | WCAG 1.3.1 |
| Chữ phụ xám trên nền màu | dò tương phản | pha từ sắc của nền, đạt 4.5:1 | [chung] | Sàn | WCAG 1.4.3 |
| Chữ làm nhạt bằng alpha (`text-muted-foreground/80`, `opacity-70` trên chữ, `color: … / 0.8`) | `kiem-token` (`chu-alpha`) | token chữ đã đo (→ 06 §4) | [chung] | Sàn | WCAG 1.4.3 |
| Phông đầu `font-family` không được tải, máy tự thay | `kiem-token` (`phong-khong-tai`), `chup-do` (`font-fallback`) | tải hoặc bỏ khỏi stack (→ 05 §4) | [chung] | Chuẩn | thử thật 27/11 |
| `transition: all` | grep CSS | liệt kê thuộc tính: `transform`, `opacity`, `color` (→ 07) | [chung] | Chuẩn | qđ 24 |
| Animate `width` / `height` / `top` / `left` / `margin` / `padding` | grep CSS | `transform` (→ 07) | [chung] | Chuẩn | qđ 24 |
| Hex / rgb / hsl / oklch thô trong component; `bg-[#…]`, `text-[13px]` | `kiem-token` | token (→ 06, `token.md`) | [chung] | Chuẩn | qđ 32 |
| `z-index` ngoài thang (`9999`, `z-[60]`) | `kiem-token` | `z-dropdown` … `z-tooltip` (→ 06) | [chung] | Chuẩn | qđ 32 |
| Chữ thân < 12px, chữ chức năng (nút, nhãn, ô bảng, meta) < 11px, kể cả footer | dò cỡ tính toán | `text-xs` trở lên (→ 05 §1) | [chung] | Chuẩn | qđ 15 |
| Dòng văn xuôi > 80 ký tự | đo `ch` | `max-width: 66ch` (→ 03 §6); bảng / dữ liệu được miễn | [nd] [mkt] | Chuẩn | qđ 15 |
| Giãn chữ thân > 0.05em; display chặt hơn −0.04em | grep CSS | 0 cho thân; giãn chỉ cho nhãn HOA ngắn | [chung] | Chuẩn | E |
| `<img>` không `width` / `height` / `aspect-ratio`; `loading="lazy"` trên ảnh LCP | grep / chụp | → 10 §2 | [chung] | Chuẩn | web.dev · C |
| `<img>` src rỗng / ảnh vỡ / ảnh bị phủ gần kín (lớp phủ ≥ 0.9) | chụp | ảnh thật hoặc bỏ khung | [chung] | Chuẩn | E |
| Chữ bị đè / tràn khỏi khung / cắt mất | chụp 390 + 1440; `chup-do` (`covered-text`, `clipped-text`, `cat-mep`) | → 05, qđ 26 | [chung] | Sàn khi là chữ thiết yếu (tiền, ngày, mã, trạng thái, tên, nhãn nút) hoặc control bị đẩy ra khỏi khung nhìn (1.4.10) · Chuẩn còn lại | qđ 26; 05 |
| Tiền viết tắt ("5 tr", "18,5 tr", "191 tr") ngoài nhãn trục biểu đồ | `chup-do` (`tien-rut-gon`) | đủ số `12.500.000 ₫` (→ 05) | [chung] | Sàn | qđ 26 |
| Mã / tiền / ngày bị bẻ nhiều dòng trong ô | `chup-do` (`ma-xuong-dong`) | `white-space: nowrap`, cột rộng theo giá trị (→ thanh-phan §DataTable) | [app] | Chuẩn | qđ 26 · thử thật 27/11 |
| Phần tử bấm được nhận focus mà không có tên (vd `<svg role="application" tabindex="0">` của thư viện biểu đồ) | `ban-phim` (`khong-ten`) | tên truy cập, hoặc bỏ khỏi thứ tự Tab | [chung] | Sàn | WCAG 4.1.2 |
| `word-break: break-all` cho văn xuôi | grep CSS | `overflow-wrap: anywhere` + `min-width: 0` | [chung] | Chuẩn | qđ 26 |
| Dropdown / popover / tooltip nằm trong cha `overflow: hidden` | dò DOM | `<dialog>`, popover API, portal, `position: fixed` | [chung] | Chuẩn | E |
| Nội dung ẩn sẵn chờ JS hiện ra (reveal không chạy để lại khoảng trắng) | tắt JS / chụp | nội dung hiện mặc định, JS chỉ làm đẹp lối vào | [chung] | Chuẩn | E |
| Emoji / ký tự Unicode làm icon hoặc bullet | grep | một thư viện icon, một nét, một độ đậm | [chung] | Chuẩn | D (7/10 nguồn) |
| Form "gửi giả": hiện "Đã gửi" khi không có request | soi code | nối endpoint thật, hoặc ghi rõ "chưa nối" | [chung] | Sàn | qđ 23 |
| Nút hoặc mark Apple Pay tự vẽ, dùng glyph `` (`U+F8FF`) hoặc icon bên thứ 3 (`fa-apple-pay`, `siApplepay`) trên trang web / WebView thanh toán | grep JSX / SVG / CSS | dùng `<apple-pay-button>` (`apple-pay-sdk.js`) hoặc `-webkit-appearance: -apple-pay-button`, mark gốc Apple giữ nguyên tỉ lệ (`phu-luc-nen-tang-web-hien-dai.md`) | [chung] | Sàn | App Store Guideline 4.9 · A |
| Nút phá huỷ (Xoá, Gỡ, Thu hồi, Huỷ gói) tô màu `action`/`primary`, hoặc lệch vai màu giữa nút mở và hộp thoại xác nhận | `kiem-token` (`intent-pha-huy`) / soi màu render | dùng vai `danger` (hoặc trung tính ghost/outline) nhất quán xuyên luồng (`06 §1`) | [chung] | Chuẩn (Sàn khi dễ bấm nhầm phá huỷ) | XIAS Token by Intent · C |
| Control khai báo `aria-expanded` / `pressed` / `checked` / `selected` / `sort` nhưng bấm không đổi gì (hợp đồng chết) hoặc chỉ lật ARIA mà hình thức thị giác không đổi | bấm thật khi nghiệm thu (`11 §4b`) | cập nhật đồng bộ cả trạng thái ARIA lẫn tín hiệu thị giác | [chung] | Sàn | WCAG 4.1.2, 1.4.1 · A |

## 2. [chung] — áp mọi bề mặt

Căn cứ: quy ước gom từ ≥ 3 nguồn (D), trừ dòng ghi gu (E). Nhánh: chung.

| Dấu hiệu | Cách nhận | Thay bằng | Mức |
|---|---|---|---|
| Gradient tím → xanh / tím → hồng, cyan trên nền tối, **chữ gradient** | grep `linear-gradient` trên chữ / nền lớn | một sắc neo, mực đặc; nhấn bằng độ đậm / cỡ | Chuẩn |
| Glow, quầng sáng sau hero, blob / aurora / quả cầu mờ, bóng màu trên nền tối | grep `radial-gradient`, `box-shadow` không offset | bề mặt đặc; chiều sâu bằng bậc sáng và bóng có offset | Chuẩn |
| Glass / `backdrop-filter` làm trang trí | grep `backdrop-filter` | tuân kỷ luật 2 lớp `06 §8c` (cấm đặt kính trên lớp nội dung / chữ thân); ngoài lớp nổi chỉ dùng bề mặt đặc | Chuẩn (lớp nội dung) · Hoàn thiện (gu) |
| Tab điều hướng biến mất hoặc bị vô hiệu hoá im lặng theo trạng thái | soi luồng | giữ tab hiển thị, giải thích trạng thái trong màn (HIG Tab bars · C) | Chuẩn |
| Nút đang tải mượn độ mờ của trạng thái `disabled`; hoặc để sót UI debug/scaffolding trên màn sản phẩm | soi code / ảnh | loading giữ nguyên độ đậm + spinner + `aria-busy`; gỡ mọi UI debug (`04 §3`, `08 §1`) | Chuẩn |
| Thẻ lồng thẻ | đếm lớp viền / nền lồng nhau ≥ 2 | một lớp bao; nhóm bằng khoảng cách trước (qđ 16) | Chuẩn |
| Viền 1px + bóng rộng trên cùng một bề mặt; bóng dưới mọi thẻ | dò style | chọn **một**: viền HOẶC bóng; bóng chỉ cho thứ nổi thật | Chuẩn |
| Viền màu một bên > 1px trên thẻ / callout bo góc | dò `border-left` có màu | nền tint + icon, hoặc bỏ | Chuẩn |
| Một bán kính cho mọi thứ bất kể cấp | đếm giá trị bo | `radius-s/m/l` theo cấp, đồng tâm (→ 06) | Hoàn thiện |
| Chữ HOA nhỏ giãn cách rải khắp màn | đếm khối HOA giãn > 2 / màn | viết hoa đầu câu ở cỡ đọc được (site điểm cao 16% so với site yếu 57%, số đo tham khảo) | Chuẩn |
| Một từ trong heading đổi màu / nghiêng / đổi phông | dò heading | heading một kiểu, một màu | Hoàn thiện |
| Biểu đồ cầu vồng, mỗi cột một màu, spline mượt chấm mọi điểm | chụp | một sắc mỗi biểu đồ (qđ 10), đường thẳng 2px | Chuẩn |
| Fade-up giống nhau trên mọi khối; hover nâng / zoom mọi thẻ; nảy; vòng lặp vô nghĩa (chấm nhấp nháy, shimmer, huy hiệu quay) | đếm khối có cùng animation vào | một chuyển động có chủ đích; hover một tín hiệu (→ 07) | Chuẩn |
| Toast ăn mừng cho việc người dùng vừa thấy tận mắt | soi luồng | thành công im lặng; màn thành công chỉ ở khoảnh khắc đỉnh (→ 15 §5) | Chuẩn |
| Mono làm "giọng kỹ thuật" cho nhãn, meta | dò phông | phông thân; mono chỉ cho code / ID; số dùng `tabular-nums` | Hoàn thiện |
| Dấu gạch dài (—) làm thói quen | ≥ 8 cái / trang, hoặc ~1 / 500 ký tự | dấu phẩy, hai chấm, dấu chấm | Hoàn thiện |
| Từ sáo: "liền mạch", "nâng tầm", "đột phá", "giải pháp toàn diện hàng đầu", "tối ưu trải nghiệm"; seamless, empower, next-gen | đếm | nói sản phẩm làm gì bằng danh từ của nó | Chuẩn |
| Tên giữ chỗ: Nguyễn Văn A, Công ty ABC, John Doe, Acme, Lorem ipsum | grep | dữ liệu mẫu tin được, liệt kê để thay; ghi "mẫu" | Chuẩn (Sàn khi giao bản thật) |
| Trang "né tránh": bỏ hết dấu hiệu mà không thêm gì, trống lịch sự | mắt | chất: nội dung đầy đủ, chữ to hơn, hình thật | Chuẩn |

## 3. [app] — áp mọi nơi, viết cho màn thao tác

Căn cứ: số đo 23 màn app thật (B) và qđ ghi trong dòng.

| Dấu hiệu | Cách nhận | Thay bằng | Mức |
|---|---|---|---|
| Icon trong vòng tròn / ô màu trên thẻ KPI | đếm (0/23 màn thật đo được) | nhãn + số (qđ 11) | Chuẩn |
| Sparkline trang trí trên KPI; "+12,5%" xanh trên mọi KPI | đếm (0/23) | xu hướng ở biểu đồ riêng; delta theo tốt / xấu, xám khi 0 (qđ 11) | Chuẩn |
| "Chào mừng trở lại, An 👋" làm tiêu đề dashboard | đọc `h1` | tiêu đề danh từ: tên màn | Chuẩn |
| Bảng sọc + tiêu đề cột HOA giãn + dải nền tiêu đề + checkbox / avatar / chip / "⋯" trên mọi hàng | chụp | kẻ ngang mảnh, tiêu đề viết hoa đầu câu, một dấu trạng thái (qđ 9) | Chuẩn |
| Chip trạng thái màu bão hoà chữ trắng | dò tương phản | cặp `-tint` / `-ink` (qđ 12, 13) | Sàn khi < 4.5:1 · Chuẩn |
| Nhãn giả hệ thống ("00 orchestration layer"), pill / chip vô nghĩa, hàng meta nhỏ vô dụng | đọc | xoá; giữ thứ người dùng dùng để quyết định | Chuẩn |
| Màu trên khung (sidebar, header, nền thẻ) thay vì trên dữ liệu / hành động | đo pixel có màu > 10% | màu trên dữ liệu và hành động (qđ 12); nền sidebar màu là quyết định gói | Chuẩn |
| Mặc "trang phục công cụ": terminal giả, đồng hồ đo, giấy kẻ sổ cái thay bảng | mắt | bảng, form, biểu đồ thật | Chuẩn |

## 4. [mkt] — chỉ áp cho marketing site

Căn cứ: quy ước ≥ 3 nguồn (D) cho dòng mức Chuẩn; còn lại gu (E). Dòng Sàn theo §5.

**Eyebrow không áp cho tiêu đề nhóm form, tiêu đề nhóm danh sách hay đầu nhóm trong [app]** (qđ 27): ở đó nhãn nhóm là cấu trúc, không phải trang trí.

| Dấu hiệu | Cách nhận | Thay bằng | Mức |
|---|---|---|---|
| Eyebrow / kicker: nhãn HOA nhỏ giãn cách ngay trên heading; pill "Mới / Beta" trên tiêu đề hero | dò phần tử ngay trước `h1`/`h2` | mở section bằng chính heading; thông tin đưa vào heading hoặc câu đầu | Chuẩn |
| Ba thẻ bằng nhau, icon trong ô bo tròn trên tiêu đề, làm hàng tính năng | đếm hàng 3 cột đều | bố cục theo nội dung: 2 cột so le, lưới lệch, ảnh sản phẩm thật | Chuẩn |
| Ba cột thống kê giống hệt ("99% hài lòng", "∞") khi không ai đưa số | đếm | số thật người dùng đưa, hoặc bỏ (§5) | Sàn khi số bịa · Chuẩn |
| Cùng một bố cục lặp > 2 section liền nhau | đếm | ≥ 3 kiểu bố cục mỗi trang | Hoàn thiện |
| Hero căn giữa 4 tầng (tiêu đề, phụ đề, 2 nút, ảnh dưới) | chụp | ≤ 2 phần tử căn giữa, hoặc phá một trục | Hoàn thiện |
| Heading cỡ display dài 3–4 dòng | đếm dòng ở 1440 | tiêu đề ~5–8 chữ, phần còn lại xuống câu phụ | Chuẩn |
| Thứ tự section "kho": hero, logo, 3 tính năng, lời chứng thực, giá, CTA | đọc | thứ tự của luận điểm sản phẩm | Hoàn thiện |
| Dashboard giả dựng bằng `div` xám; khung trình duyệt vẽ tay (3 chấm, thanh URL) | soi DOM | ảnh chụp sản phẩm thật trong `<figure>`, không khung giả | Chuẩn |
| Tường logo / marquee logo mờ không đọc được | chụp | logo khách thật có phép, đọc được; hoặc bỏ | Sàn khi logo giả |
| Đánh số section 01 / 02 / 03 khi nội dung không phải trình tự | đọc | thứ tự bằng vị trí / cỡ; `<ol>` khi đúng là các bước | Hoàn thiện |
| Hai CTA cùng ý định khác nhãn; nút phụ sáo ("Tìm hiểu thêm") | đếm nhãn CTA | một nhãn cho mỗi ý định trên cả trang; link chữ tới nơi thật | Chuẩn |
| Minh hoạ SVG ghép hình cơ bản, gói minh hoạ (nhân vật 3D, unDraw) | mắt | ảnh thật, sản phẩm thật, hoặc chữ lớn | Hoàn thiện |
| Chữ trang trí: "Cuộn xuống", chữ xoay dọc, huy hiệu phiên bản trong hero, toạ độ / giờ giả | mắt | xoá; sự thật thì thành chú thích | Hoàn thiện |
| Câu sáo: "Không chỉ là X, mà là Y", tam đoạn "Nhanh. Gọn. An toàn.", tiêu đề "Tên: công cụ cho…" | đếm ≥ 3 section | một khẳng định cụ thể | Hoàn thiện |
| Bốn "look AI" khi brief để mở: (1) nền kem + serif tương phản cao + nhấn đất nung; (2) gần đen + một neon + viền phát sáng; (3) hairline kiểu báo + serif nghiêng + nhãn mono giãn; (4) mực bão hoà phẳng + hộp đen + bóng cứng | tự hỏi: đoán được thẩm mỹ chỉ từ tên ngành? | chọn theo cảnh dùng thật của sản phẩm (→ 13 biến thể phong cách) | Hoàn thiện (gu) |
| Phông "quá phổ biến" làm display (ví dụ Inter, Roboto) | dò phông | phông có mặt riêng — **chỉ là gu [mkt], luôn đứng sau qđ 2**: phông thay thế bắt buộc có subset `vietnamese` | Hoàn thiện (gu) |

## 5. Luật nội dung thật (Sàn)

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Không bịa số liệu, lời chứng thực, logo khách hàng, sao đánh giá, số ca, "10.000+ đội nhóm" | 0 | [chung] | Sàn | qđ 27; luật bảo vệ người tiêu dùng · A |
| Không bịa độ chính xác ("99,99%", "5,8 mm") hay chứng nhận, giải thưởng | 0 | [chung] | Sàn | qđ 27 |
| Kiểm kê chất liệu trước khi dựng: **thật** (người dùng đưa) · **hình** (ảnh / sản phẩm có sẵn) · **vắng**. Thứ vắng thì để ô có ghi chú `[chờ số thật]` hoặc bỏ section, không lấp bằng số đẹp | — | [chung] | Sàn | qđ 27 |
| Dữ liệu mẫu trong artifact ghi rõ "mẫu"; bàn giao bản thật không còn dữ liệu mẫu | — | [chung] | Sàn | qđ 27 |
| JSON-LD không bịa điểm, nhận xét, giá: → 10 §8 | — | [mkt] [nd] | Sàn | qđ 27 |
| Không báo "thành công" khi không có request thật (→ 08, qđ 23) | — | [chung] | Sàn | qđ 23 |
| Lỗi tải / lỗi mạng **không được** hiện như trạng thái trống ("Chưa có đơn nào") | 0 | [chung] | Sàn | trung thực dữ liệu · A |
| Tổng số / KPI **không được** tính từ 1 trang phân trang mà không ghi rõ phạm vi | 0 | [app] | Sàn | trung thực dữ liệu · A |
| Dữ liệu cache / trễ **không được** dán nhãn "Trực tiếp / Live" hay "Gần đây" sai sự thật | 0 | [chung] | Sàn | trung thực dữ liệu · A |

## 6. Tự kiểm độ riêng

1. Che tên sản phẩm: trang còn đọc ra là của sản phẩm này, ngành này không?
2. Có sạch bằng chuẩn ngành (`nganh/`) không, và có một điểm riêng hơn không?
3. [mkt] Đoán được thẩm mỹ chỉ từ tên ngành → làm lại hướng.
4. [app] Độ riêng nằm ở dữ liệu và độ chính xác (số thẳng cột, trạng thái rõ), không ở trang trí.

## Soát nhanh

- Chạy `do-tinh` + `kiem-token` trước khi giao; dọn hết dòng Sàn ở §1.
- Không gradient chữ, glow, thẻ lồng thẻ, viền + bóng cùng lúc, emoji làm icon.
- [app]: không icon tròn trên KPI, không sparkline trang trí, không lời chào làm tiêu đề, chip trạng thái dùng tint / ink.
- [mkt]: không eyebrow, không ba thẻ bằng nhau, không thống kê / logo bịa, không dashboard giả.
- Eyebrow không áp cho tiêu đề nhóm form / danh sách.
- Phông "quá phổ biến" chỉ là gu [mkt], sau qđ 2.
- Không bịa gì; thứ vắng để trống có ghi chú.
