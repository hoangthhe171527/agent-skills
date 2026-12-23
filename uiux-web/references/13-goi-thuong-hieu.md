# 13 · Gói thương hiệu, đặc tả `DESIGN.md`, biến thể phong cách

Mục đích: định nghĩa phần mỗi dự án tự quyết (gói), cách lập gói từ logo, cách viết `DESIGN.md`, và các biến thể phong cách cho [mkt].
Đọc khi: dự án mới / chưa có `DESIGN.md`, đổi logo / màu / theme, cần hướng màu theo ngành, viết hoặc cập nhật `DESIGN.md`, người dùng xin một phong cách cụ thể.

## Gói là gì

Lõi (`01…16`, `token.md`) giữ nguyên cho mọi web. **Gói thương hiệu** là bộ quyết định sắc thái của một sản phẩm, gán **giá trị** cho tên token lõi. Đổi gói không đổi bố cục, điều hướng hay hành vi control.

Nguồn sự thật, theo thứ tự thắng: `DESIGN.md` trong repo dự án > `references/goi/<ten>.md` > gói trung tính tham chiếu (giá trị mặc định ở `token.md`).

`DESIGN.md` là **bản gốc toàn sản phẩm**. Khu vực cần khác (vd hộp thư ghim màu bong bóng riêng) ghi thành dòng ngoại lệ có tên trong `## Components`, không tạo file gói thứ hai.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Gói quyết các mục ở §Quyết định, cộng **vỏ và cách xếp quen thuộc của sản phẩm** (sidebar hay menu ngang, thanh lọc trong hay ngoài khung, kiểu tab). Không quyết hành vi control và nghĩa màu. Bố cục từng màn vẫn chọn theo việc của màn đó | — | [app] | Chuẩn | qđ 40 (người dùng 23/12/2026) |
| Gói đổi **sắc**, không đổi **nghĩa** màu (bốn nghĩa → `06`) | — | [chung] | Sàn | qđ 12 · WCAG 1.4.1 |
| Gói không được hạ ngưỡng trợ năng, luật bắt buộc, ngoại lệ có điều kiện của gói ngành | — | [chung] | Sàn | thứ tự áp dụng |
| Phông của gói có subset `vietnamese` | — | [chung] | Sàn | qđ 2 |
| Mọi cặp chữ / nền của gói đạt tương phản lõi ở Sáng **và** Tối trước khi duyệt | 4.5:1 · 3:1 | [chung] | Sàn | qđ 13 · WCAG 1.4.3, 1.4.11 |
| Thương hiệu ghim (phông, màu, thời kỳ) thắng cảnh báo chống slop dạng gu; không thắng luật Sàn | — | [chung] | Chuẩn | E |
| Không ghi đè `DESIGN.md` đã có mà không hỏi: làm mới / ghi đè / gộp | — | [chung] | Chuẩn | E |

## Quyết định của gói

**Mọi bề mặt** (ghi đủ 12 dòng; mục nào giữ mặc định lõi thì ghi "mặc định"):

| # | Quyết định | Lựa chọn | Mặc định lõi | Kiểm |
|---|---|---|---|---|
| 1 | Phông | Một họ cho [app] (+ một mono nếu cần số / mã); có subset `vietnamese`, có số tabular | phông hệ thống | Thử "Ở Ữ Ỳ ộ ễ ẵ" ở 12–14px, line-height ≥ 1.4, không cắt dấu |
| 2 | Bảng màu → token | Giá trị cho `action` `action-ink` `action-hover` `action-tint` `action-tint-ink` `selected` `focus` · `bg` `surface-1…3` `ink` `ink-muted` `line` `line-strong` · `danger` `success` `warning` `info` + `-tint` / `-ink` · `inverse-*` · `data-1…8`; mỗi màu 4 giá trị Sáng / Tối / Sáng-hc / Tối-hc (06 §8b) | gói trung tính | Script tương phản mọi cặp, cả bốn theme; bậc chọn theo số đo (06 §7) |
| 3 | Mật độ mặc định | compact / chuẩn / thoáng (→ `03`) | chuẩn | Một mật độ cho cả sản phẩm; người dùng được đổi |
| 4 | Bo góc | Giá trị `radius-s` `radius-m` `radius-l`; theo tính cách hình học của logo: sắc cạnh → nhỏ · cân bằng → vừa · mềm → lớn | vừa | Ba bậc + `radius-full`, không bậc thứ năm; bo lồng: trong = ngoài − đệm |
| 5 | Kiểu nút | Nút chính: tô đặc `action` hoặc viền `action`; nút phụ: viền trung tính / nền nhạt; vị trí chân modal theo qđ 6 (Fluent ngược — chọn một, nhất quán) | chính tô đặc, phụ viền trung tính | Nút chính phân biệt được nút phụ khi `blur(8px)` |
| 6 | Cỡ control mặc định | ∈ {32, 36, 40} (qđ 7): 36 / 40 → `control-md`; 32 → `control-default` = `control-sm` | — (gói phải chọn) | Không trộn cỡ trong một nhóm; vùng bấm vẫn theo qđ 1 |
| 7 | Vị trí toast | trên-phải · dưới-phải · trên-giữa · dưới-giữa | — (gói phải chọn) | Không che nút chính / thanh chọn nhiều |
| 8 | Huy hiệu chuông | chấm hoặc số | — (gói phải chọn) | Hàng đợi trong sidebar luôn là số (qđ 25) |
| 9 | Sọc bảng | tắt / bật cho bảng ≥ 8 cột | tắt (kẻ ngang mảnh) | — |
| 10 | Nền tối | trung tính / có ánh màu thương hiệu | trung tính (qđ 14) | Lớp cao sáng hơn; `action` Tối nhạt hơn + giảm chroma |
| 11 | Shimmer khung xương | có / không (pulse hoặc tĩnh) | không | Tắt khi `prefers-reduced-motion` |
| 12 | Một dấu ấn | Một chi tiết nhận diện duy nhất (vd màu riêng cho "chưa đọc", hình viên đang chọn, đường kẻ đặc trưng) | không | Chỉ một; không thêm màu nghĩa mới; đạt tương phản |

**Ghi kèm** (thông tin nhận diện, không đổi luật): **bộ icon** (một bộ + phiên bản + bảng khái niệm → tên icon; chọn theo 17 §1, tên có sẵn ở `icon-nghiep-vu.md`), giọng (xưng hô, mức trang trọng, có emoji không — viết 5 câu mẫu: trống, lỗi, xác nhận xoá, nút chính, thông báo), đường dẫn logo.

**Thêm cho [mkt]:**

| # | Quyết định | Lựa chọn | Kiểm |
|---|---|---|---|
| M1 | Chiến lược màu | Kiềm chế (trung tính + một nhấn) · Cam kết (một màu phủ 30–60% bề mặt) · Đủ bảng (3–4 vai trò có tên) · Ngập (bề mặt chính là màu) | Chọn trước khi chọn màu; ghi một câu cảnh dùng (ai, ở đâu, ánh sáng nào) để chọn Sáng / Tối |
| M2 | Phông hiển thị | Một phông hiển thị + phông thân, ghép có chủ đích; cả hai có `vietnamese` | Tiêu đề chồng dấu line-height ≥ 1.15 |
| M3 | Phong cách hình ảnh | ảnh thật · UI sản phẩm thật · minh hoạ một bộ · không ảnh | Không ảnh stock vector, không logo khách bịa |
| M4 | Chuyển động | Mức tĩnh → điện ảnh trong khung lõi [mkt] (→ `07`) | Có bản giảm chuyển động |

**Không thuộc gói:** nghĩa màu, bố cục, khuôn trang, điều hướng, hành vi control, trạng thái, ngưỡng trợ năng, số đo bảng / form.

## Lập gói nhanh từ logo (≈ 1 giờ)

1. **Lấy màu**: `detect-context.mjs` trả `svgColors`; hoặc đọc ảnh logo. Logo nhiều màu → chọn màu nhận diện mạnh nhất còn làm được chữ.
2. **Dựng thang OKLCH 50–950** (11 bậc) giữ hue logo: L từ ~0.97 (50) xuống ~0.20 (950), **giảm chroma ở hai đầu** (gần trắng / gần đen), chroma cao nhất ở 500–600. (Ví dụ cách gán, E.)
   - Sáng: `action` = bậc đầu tiên **đo** đạt 4.5:1 với `action-ink` (lam / tím thường 600, lục / vàng / cam / lam trời 700 — 06 §7); `action-hover` = bậc kế đậm hơn; `-tint` = 50–100. Dựng từ seed giữ đúng màu logo: OKLCH / Ant / M3 Fidelity, không M3 TonalSpot (`phu-luc-he-mau.md` §3).
   - Tối: `action` = bậc 300–400, giảm chroma; chữ trên nút là mực tối nếu trắng không đạt.
   - Nền + mực: trung tính có ánh hue logo rất nhẹ ở Sáng; Tối theo quyết định #10.
3. **Kiểm đụng màu ngữ nghĩa**: hue logo rơi vùng đỏ (~15–40°), xanh lá (~130–165°) hoặc vàng / cam (~60–95°) → hoặc đẩy hue của `danger` / `success` / `warning` cách hue logo ≥ 30°, hoặc dùng mực trung tính đậm làm `action` và giữ màu logo cho logo + dấu ấn. Không để nút chính trông như nút xoá / trạng thái. (Ngưỡng độ: E.)
4. **Chạy tương phản** mọi cặp chữ / nền, viền control, vòng focus, `data-*` cạnh nhau — Sáng và Tối (→ `06`, `09`).
5. **Điền 12 quyết định** (+ M1–M4 nếu có [mkt]).
6. **Ghép 3 màn thật của dự án** với màu mới (một màn dày dữ liệu, một form, một màn mở đầu hoặc trang chủ [mkt]) bằng `dung-artifact.mjs`. Ba màn ổn → gói ổn.
7. **Duyệt** (cổng bước 2, `12`) → ghi token vào file theme của dự án + viết `DESIGN.md`.

## Hướng màu theo ngành (quy ước, không bắt buộc)

Dùng làm **điểm xuất phát khi dự án chưa có logo** (cổng thương hiệu vẫn dừng hỏi — qđ 31, 31a) hoặc khi người dùng đưa bảng ngành. Logo / `DESIGN.md` luôn thắng bảng này.

**Không có nghiên cứu có đo nào gắn một mã màu với một ngành phần mềm** (LMS, ERP, CRM…). Bằng chứng chỉ ở mức liên tưởng chung: màu logo ↔ tính cách thương hiệu (lam ↔ năng lực, đỏ ↔ hứng khởi; đo trên logo / bao bì, không đo UI hay chuyển đổi — Labrecque & Milne 2012 · B), liên tưởng màu–cảm xúc gần phổ quát nhưng khác theo vùng (Jonauskaite 2020, 30 nước · B). Bảng dưới là **quy ước thị trường** (D / E).

Số đo: tỉ lệ với `#FFFFFF`. "Nền nút" = làm được nền nút chữ trắng (≥ 4.5:1). Hex là màu người dùng đưa — **ví dụ**, không phải giá trị lõi.

| Ngành | Chính · phụ · nhấn | /trắng | Nền nút | Sửa cùng sắc khi không đạt (đo) | Đụng nghĩa |
|---|---|---|---|---|---|
| LMS | #2563EB · #0F766E · #16A34A | 5.17 · 5.47 · 3.30 | ✓ · ✓ · ✗ | nhấn → #15803D (5.02) | — |
| ERP | #1D4ED8 · #334155 · #0F766E | 6.70 · 10.35 · 5.47 | ✓ · ✓ · ✓ | — | — |
| Ecom | #EA580C · #2563EB · #16A34A | **3.56** · 5.17 · 3.30 | ✗ · ✓ · ✗ | chính → **#C2410C** (5.18; 4.88 trên #FFF7ED) · nhấn → #15803D | cam chính sát `warning` (tỉ lệ độ chói với #D97706 chỉ 1.12) |
| CRM | #4F46E5 · #0F766E · #D97706 | 6.29 · 5.47 · 3.19 | ✓ · ✓ · ✗ | nhấn → **#B45309** (5.02) | — |
| Fintech | #0F766E · #1D4ED8 · #D97706 | 5.47 · 6.70 · 3.19 | ✓ · ✓ · ✗ | nhấn → #B45309 | — |
| Đặt chỗ | #0284C7 · #7C3AED · #16A34A | **4.10** · 5.70 · 3.30 | ✗ · ✓ · ✗ | chính → **#0369A1** (5.93) · nhấn → #15803D | lam trời + tím: hai sắc lạnh kề, phải khác độ sáng |
| Y tế | #0F766E · #2563EB · #DC2626 | 5.47 · 5.17 · 4.83 | ✓ · ✓ · ✓ | chữ lỗi nhỏ → #B91C1C (6.47) | đỏ chỉ cho `danger` (khẩn), không làm thương hiệu / nút thường |
| Mạng xã hội | #7C3AED · #EC4899 · #16A34A | 5.70 · **3.53** · 3.30 | ✓ · ✗ · ✗ | phụ → **#BE185D** (6.04) hoặc #DB2777 (4.60, chỉ nền nút) · nhấn → #15803D | tím gần lam với mù lục |
| Nhân sự | #2563EB · #0F766E · #D97706 | 5.17 · 5.47 · 3.19 | ✓ · ✓ · ✗ | nhấn → #B45309 | — |
| Kho / POS | #1D4ED8 · #475569 · #16A34A | 6.70 · 7.58 · 3.30 | ✓ · ✓ · ✗ | nhấn → #15803D | — |

Nền các bộ (#F8FAFC, #F1F5F9, #FFF7ED, #F0F9FF, #FAF5FF) chỉ 1.05–1.10 với trắng → chỉ làm `bg`, không làm ranh giới; chữ #0F172A trên mọi nền đó 16.3–17.1:1.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Bảng ngành chỉ là điểm xuất phát khi chưa có logo; logo thắng; ghi rõ "quy ước" trong `DESIGN.md` | — | [chung] | Chuẩn | Labrecque & Milne + Jonauskaite · B (liên tưởng) · E (mã màu) |
| Mỗi màu của bộ ngành được xếp loại bằng số đo trước khi vào `DESIGN.md`: nền nút chữ trắng (≥ 4.5) · chữ / link (≥ 4.5 trên nền) · chỉ icon / viền / chấm (≥ 3) · chỉ trang trí | 4.5 · 3 | [chung] | Sàn | WCAG 1.4.3, 1.4.11 · A |
| Màu không đạt vai cần dùng → sửa **cùng sắc, đậm hơn** (bậc 700) thay vì đổi sắc | — | [chung] | Chuẩn | số đo · E |
| Nhấn lục / cam sáng (≈ 3.2–3.3) chỉ làm icon / viền / chấm; nhãn chữ dùng cặp `-tint` / `-ink` (06 §3) | 3:1 | [chung] | Chuẩn | WCAG 1.4.11 · A |
| Ecom giữ cam thương hiệu → `warning` chuyển sang hổ phách + icon tam giác, hoặc mọi nhãn cảnh báo luôn có chữ | — | [chung] | Chuẩn | số đo (1.12) + qđ 31 · E |

**Bảng LMS mẫu (đã đo)** — người dùng gọi là "đề xuất, không phải tiêu chuẩn":

| Vai | Hex | Chữ trắng trên nó | Trên #F8FAFC | Chữ #0F172A trên nó | Dùng được cho |
|---|---|---|---|---|---|
| Primary | #2563EB | **5.17** | 4.94 | 3.45 | nền nút chữ trắng · chữ / link · viền · icon |
| Secondary | #0F766E | **5.47** | 5.23 | 3.26 | nền nút chữ trắng · chữ · viền |
| Accent | #7C3AED | **5.70** | 5.45 | 3.13 | nền nút · chữ — **trùng Primary với mù lục** (ΔE 0.004) → không gánh nghĩa khác Primary |
| Background | #F8FAFC | 1.05 | — | **17.06** | nền trang |
| Success | #16A34A | 3.30 ✗ | 3.15 | 5.42 | chỉ icon / chấm / viền; nút đặc → #15803D (5.02) hoặc chữ tối |
| Warning | #D97706 | 3.19 ✗ | 3.04 | 5.60 | chỉ icon / viền (sát 3.0 — rủi ro); chữ → #B45309 (5.02) / #92400E (7.09) |
| Error | #DC2626 | **4.83** | 4.62 | 3.70 | nền nút xoá · chữ lỗi (vừa đủ); chữ lỗi nhỏ → #B91C1C (6.47) |
| Neutral | #64748B | 4.76 | **4.55** | 3.75 | chữ phụ (sát ngưỡng — trên `fill` xám sẽ rớt); viền control ✓ |

Success ↔ Error sau mô phỏng deutan chỉ cách 0.050 (tỉ lệ độ chói 1.14) → nhãn trạng thái luôn có icon + chữ (06 §3).

## Đặc tả `DESIGN.md`

**Khi viết**: sau khi trang đầu tiên của hệ đã chạy (hoặc dự án có hệ nhất quán mà chưa có file) — dựng **từ code đã chạy**, không viết luật trước rồi bảo vệ nó. Chưa có code → bản hạt giống ngắn (12 quyết định), viết lại sau khi build.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Frontmatter YAML là chuẩn; phần chữ không lặp giá trị khác frontmatter | — | [chung] | Chuẩn | đặc tả DESIGN.md (Google Stitch) · E |
| Thân có tối đa 8 mục, đúng thứ tự cố định; bỏ mục không dùng, không bịa | 8 | [chung] | Chuẩn | đặc tả DESIGN.md · E |
| Giá trị chỉ thành luật toàn sản phẩm khi xuất hiện ở ≥ 2 bề mặt / template hoặc đã có token đặt tên | ≥ 2 | [chung] | Chuẩn | E |
| Chỉ tách token / thành phần khi dùng ≥ 3 lần cùng ý đồ | ≥ 3 | [chung] | Hoàn thiện | E |
| Không biến lỗi thành luật: lỗi sàn (`14`) thấy trong code ghi vào dòng "Không canonize", không vào Do's | — | [chung] | Chuẩn | E |
| Chỉ ghi "Don't" khi nguồn chi phối cấm rõ; không bịa tính cách thương hiệu | — | [chung] | Chuẩn | E |
| Phần web và phần app tách mục, hoặc phần app trỏ sang gói mobile | — | [chung] | Chuẩn | số đo Viomni |

**Frontmatter**

```yaml
---
name: <tên sản phẩm>
description: <một dòng>
colors:            # khoá = tên vai trò mô tả; một định dạng (hex hoặc oklch theo nguồn)
  action: "..."
typography:        # theo vai: display / headline / title / body / label
  body: { fontFamily: "...", fontSize: "14px", fontWeight: 400, lineHeight: "20px" }
rounded:  { s: "...", m: "...", l: "..." }
spacing:  { ... }  # đúng bậc dự án dùng
components:        # mỗi biến thể một khoá anh em: button-primary, button-primary-hover
  button-primary: { backgroundColor: "{colors.action}", textColor: "{colors.action-ink}", rounded: "{rounded.m}", height: "36px" }
---
```

- Tham chiếu `{colors.x}`, `{rounded.y}`; thành phần được tham chiếu nguyên tố, nguyên tố không tham chiếu nhau.
- Thuộc tính thành phần ≤ 8: `backgroundColor` `textColor` `typography` `rounded` `padding` `size` `height` `width`.
- Không tạo token song song `-light` / `-dark`: giá trị theme phụ để ở bảng `## Themes` (mục phụ cuối file) hoặc file token.
- Bóng, chuyển động, vòng focus, điểm gãy, `backdrop-filter` không vào frontmatter → mô tả ở mục 5 / 7 hoặc file phụ.

**Thân — 8 mục, thứ tự cố định**

| # | Mục | Ghi gì |
|---|---|---|
| 1 | `## Overview` | Một ẩn dụ chủ đạo; 2–3 đoạn tính cách, mật độ; "Đặc điểm chính"; bảng **Quyết định gói** (12 dòng + M1–M4) |
| 2 | `## Colors` | Một câu tính cách bảng màu; nhóm theo vai trò (Chính / Phụ / Trung tính / Trạng thái), tên mô tả + giá trị trong ngoặc + dùng ở đâu |
| 3 | `## Typography` | Phông thân / hiển thị / mono; thang theo vai (cỡ, đậm, line-height, ký tự / dòng) |
| 4 | `## Layout` | Lưới, container, mật độ, điểm gãy, nhịp khoảng — chỉ giá trị quan sát được |
| 5 | `## Elevation & Depth` | Bóng hay lớp tông; bảng bóng theo vai; Tối thay bóng bằng gì |
| 6 | `## Shapes` | Chiến lược bo, viền, hình lặp lại |
| 7 | `## Components` | Mỗi thành phần: một dòng tính cách + hình, màu, trạng thái; ngoại lệ theo khu vực; dấu ấn |
| 8 | `## Do's and Don'ts` | "Do / Don't" cụ thể có giá trị; dòng **Không canonize** cho lỗi đang có |

**Luật có tên** (1–3 mỗi mục 2, 3, 5): `**Luật <Tên>.** <một câu ra lệnh / cấm>` — vd "**Luật Một Giọng.** Màu nhấn ≤ 10% diện tích mỗi màn [app]." (ví dụ).

**Cập nhật**: mở rộng thông thường → giữ file, chỉ báo lệch; đổi hệ → hỏi làm mới / ghi đè / gộp. Lint bằng công cụ ngoài (`@google/design.md`) chỉ là tuỳ chọn — chưa kiểm ổn định.

## Biến thể phong cách

Chỉ cho bề mặt [mkt] / [nd], hoặc khi người dùng xin đích danh. **Không** áp cho [app] (núm mô tả [app] ERP / CRM ≈ biến hoá 2 · chuyển động 2 · mật độ 7–8). Biến thể là gu (bậc E): không thắng luật lõi; mọi giá trị ghi trong gói, không trong lõi.

Ngôn ngữ mô tả (không bốc thăm): **biến hoá** 1 đối xứng → 10 phá lưới · **chuyển động** 1 tĩnh → 10 điện ảnh · **mật độ** 1 phòng tranh → 10 buồng lái.

| Biến thể | Khi nào | Quyết định đặc trưng |
|---|---|---|
| **Tối giản hiện đại** (biến hoá 6–7 / chuyển động 4–6 / mật độ 4) | SaaS, B2B, công cụ dev, API, billing | nhấn = mực hoặc một sắc chỉ trên focus + một control · hero hai cột chữ + ảnh UI thật lớn · viền mảnh thấy được, bo vừa · nền trắng / xám không chroma · nút viên viền + viên mực · cấm chữ nghiêng serif thân, kính, chữ tô gradient |
| **Tối giản tài liệu** | workspace, tri thức, kiểu sổ ghi chép | nền trắng / giấy ấm rất nhạt · mực gần đen, chữ phụ xám ấm · viền 1px thay bóng · thẻ bo vừa, đệm rộng · nút mực không bóng · tag nền pastel + chữ đậm cùng hue · `<kbd>` có viền · thân line-height 1.6 · bỏ: tag chữ hoa giãn, khung cửa sổ macOS giả, khối mờ trôi |
| **Biên tập (editorial)** (6 / 4 / 3) | tạp chí, portfolio, podcast, câu chuyện thương hiệu, blog | bất đối xứng (cột 2:5, 3:7) · kẻ mảnh thay viền thẻ · chữ hoa đầu đoạn, kẻ đôi · chữ nghiêng trong thân được phép · một dải đánh dấu dưới chữ · cấm hero căn giữa toàn bộ, kính |
| **Brutalist in ấn** | portfolio, tạp chí, thương hiệu muốn thô và chính xác | nền giấy, mực đen nặng, **một** nhấn đỏ · góc 0 · chữ hiển thị grotesk nặng chữ hoa rất lớn, tracking âm, chữ hoa xuống dòng line-height ≥ 1.0 · lưới lộ bằng khe 1px trên nền tương phản · kẻ tràn ngang · số khổng lồ |
| **Brutalist kỹ thuật (telemetry)** | trang dev / giám sát mang chất kỹ thuật, không cho ERP dùng hằng ngày | nền gần đen, chữ xám sáng, một nhấn đỏ + một xanh terminal cho đúng một phần tử · mono 10–14px chữ hoa giãn · vạch quét nhẹ · thẻ ngữ nghĩa `<data> <samp> <kbd> <output> <dl>` · không trộn với bản in ấn |
| **Cao cấp (high-end)** (7 / 6 / 3) | tiêu dùng cao cấp, agency, ra mắt sản phẩm | khung viền kép (vỏ ngoài nhạt + lõi trong, bo đồng tâm: trong = ngoài − đệm) · nút viên có icon cuối trong vòng tròn riêng · section rất thoáng · một không khí: kính OLED / editorial sang / khối mềm · bỏ: viên eyebrow, `transition: all`, hiện-khi-cuộn có blur trên mọi phần tử |
| **Không khí (atmospheric)** | công cụ AI, nhạc, video, giọng nói, nền tối | nền là thiết kế · ≤ 2 vầng sáng cố định (mỗi cái 20–30% canvas, không animate) · nhấn tới 30% · hero căn giữa được · chữ trên vầng sáng vẫn đạt 4.5:1 |
| **Vui (playful)** | cộng đồng, trẻ em, game, sản phẩm thân thiện | lò xo trên nút chính + một khoảnh khắc nhân vật · hero căn giữa được · màu Đủ bảng · chuyển động có bản giảm |

Dịch vụ công / quy định / ưu tiên trợ năng: biến hoá 3 · chuyển động 2 · mật độ 5, không dùng biến thể nào ở trên.

## Soát nhanh

- Gói có đủ 12 quyết định (+ M1–M4 cho [mkt]); mục giữ mặc định ghi "mặc định".
- Phông có `vietnamese`; mọi cặp màu đạt tương phản ở Sáng và Tối.
- Màu logo đã kiểm đụng đỏ / xanh lá / vàng; bảng ngành (nếu dùng) ghi "quy ước", mọi màu đã xếp loại bằng số đo; có dòng bộ icon.
- Gói không đụng hành vi control, nghĩa màu; không ghi một màn cụ thể thành khuôn bắt buộc.
- `DESIGN.md`: frontmatter chuẩn, 8 mục đúng thứ tự, luật có tên, dựng từ code đã chạy, có dòng "Không canonize".
- Không ghi đè `DESIGN.md` cũ khi chưa hỏi.
- Biến thể phong cách chỉ ở [mkt] / [nd] hoặc theo yêu cầu.
