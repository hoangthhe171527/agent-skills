# 06 — Màu, token 3 lớp, nền tối, bo góc, độ cao, z-index

Mục đích: màu mang nghĩa, đạt tương phản ở mọi theme, đi qua token — đổi thương hiệu / theme không phải sửa thành phần.
Đọc khi: dựng bảng màu, tạo / đặt tên token, làm nền tối, chọn màu trạng thái / biểu đồ, đặt bóng, bo, z-index, sửa lỗi "màu lệch giữa các màn", "nháy trắng khi tải".

Giá trị → `token.md`. shadcn / Tailwind → `phu-luc-shadcn-tailwind.md`. Đối chiếu M3 / Ant / Carbon / HIG, thang bậc, dựng từ seed, bẫy thư viện → `phu-luc-he-mau.md`. File token → `phu-luc-token-dtcg.md`. Màu ngành → 13. Icon → 17. Biểu đồ → 04 §Biểu đồ. Trợ năng → 09.

## 1. Màu theo vai trò

Bốn nghĩa (qđ 12): **màu nhấn = bấm được** · **đỏ = cần chú ý / lỗi / giảm xấu** · **xanh lá = thành công / tăng tốt** · **trung tính = mọi thứ khác**. Vàng / xanh dương thông tin là trạng thái phụ, luôn đi kèm chữ / icon.

| Vai | Token | Cặp chữ / dấu trên nó |
|---|---|---|
| Nền trang | `bg` | `ink`, `ink-muted` |
| Lớp nâng: thẻ · menu / popover · modal | `surface-1` · `surface-2` · `surface-3` | `ink`, `ink-muted` |
| Nền xám nhẹ: nút phụ, ô tìm, rãnh | `fill` | `ink` |
| Kẻ trang trí / viền control | `line` / `line-strong` | — |
| Hành động (nút chính, liên kết, ✓ đã chọn trong danh sách) | `action` · `action-hover` | `action-ink` |
| Hành động nhẹ (nút phụ tông nhấn, nhãn "mới") | `action-tint` | `action-tint-ink` |
| Liên kết đã mở ([nd] / [mkt]) | `link-visited` | — |
| Đang chọn (hàng, mục sidebar, tab, chip) | `selected` | `ink` (+ dấu `action` 2–3px hoặc đậm) |
| Vòng focus | `focus` | — |
| Trạng thái | `danger` `success` `warning` `info` | nền `-tint` + chữ `-ink`; nút đặc phá huỷ `danger` + `danger-on` |
| Toast, tooltip (nền đảo) | `inverse-surface` | `inverse-ink`; nút chữ `inverse-action` |
| Lớp phủ sau modal / drawer | `scrim` | — |
| Series biểu đồ | `data-1`…`data-8` | — |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Màu nhấn chỉ cho thứ bấm được / đang chọn; không tô tiêu đề, icon trang trí, khung bằng `action` | — | [chung] | Chuẩn | qđ 12 · NN/g · D |
| "Đang chọn" phân biệt với "hành động": `selected` nền nhạt + `ink`, không dùng nền `action` đặc | — | [app] | Chuẩn | qđ 12 |
| Mỗi nền có cặp chữ quy định; không ghép chữ / nền ngoài cặp | — | [chung] | Chuẩn | M3 color roles · C |
| Không dùng riêng màu để mang nghĩa: kèm chữ, icon, hình, vị trí | — | [chung] | Sàn | WCAG 1.4.1 · A |
| Liên kết trong đoạn văn có gạch chân (hoặc tín hiệu khác màu) — không chỉ khác màu | — | [chung] | Sàn | WCAG 1.4.1 · A |
| Màu logo đỏ / xanh lá / vàng → kiểm đụng nghĩa trạng thái; đụng thì `action` lấy sắc khác hoặc trạng thái đổi sắc | — | [chung] | Chuẩn | qđ 31 |
| `action-tint` (bấm được) không thay `selected` (đang chọn) | — | [app] | Chuẩn | M3 container · C |
| Lam ↔ tím không gánh hai nghĩa khác nhau (mù lục thấy trùng) | ΔE deutan 0.004 | [chung] | Chuẩn | số đo · E |
| Nhãn phân loại (loại, tag) dùng bộ sắc riêng, không mượn màu trạng thái | ≥ 4.5:1 | [chung] | Chuẩn | Atlassian accent · C |
| Một họ xám (ấm hoặc lạnh hoặc trung tính), không trộn | 1 | [chung] | Chuẩn | Refactoring UI · E |
| Không chữ xám trên nền màu: dùng `-ink` cùng sắc với nền | — | [chung] | Chuẩn | Refactoring UI · E |
| Không gradient tím–xanh / cầu vồng / chữ gradient ở [app]; [mkt] chỉ gradient một sắc tông thấp (→ 14) | — | [chung] | Chuẩn | qđ 27 |
| **Token theo ý định (Token by Intent)**: hành động phá huỷ (Xoá, Gỡ, Thu hồi, Huỷ gói) dùng vai `danger` (hoặc trung tính ghost/outline), cấm tô `action` (`primary`) và phải nhất quán cùng vai `danger` từ nút kích tới hộp thoại xác nhận; hành động khẳng định chính cấm tô `danger` | — | [chung] | Chuẩn | XIAS Token by Intent · C |

## 2. Ngân sách màu [app] · chiến lược màu [mkt]

**[app]** — màu đặt trên **dữ liệu và hành động**, không trên khung.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Pixel có màu (không phải xám) trên một màn [app] | khuyên ≤ 10% (trung vị đo ~3%) | [app] | Chuẩn | qđ 12 · số đo 23 màn |
| Mỗi màn ≤ 1 màu nhấn + màu trạng thái + series dữ liệu | 1 | [app] | Chuẩn | NN/g · B |
| Shell (sidebar, header) trung tính; gói được tô shell bằng một sắc đậm như "dấu ấn" (→ 13) | — | [app] | Chuẩn | qđ 12 · 13 |
| Màu ở [app] phải làm việc: trạng thái, lựa chọn, series, hành động — xám thuần không có điểm màu nào cũng là lỗi đọc | — | [app] | Hoàn thiện | E |
| Bỏ quy tắc "primary 60–70% diện tích" (sai cho UI sản phẩm) | — | [app] | Chuẩn | qđ 12 |

**[mkt]** — chọn **chiến lược** trước khi chọn màu, ghi vào `DESIGN.md`:

| Chiến lược | Màu chiếm | Khi hợp |
|---|---|---|
| Kiềm chế | trung tính pha sắc + 1 nhấn | B2B, tài chính, công cụ |
| Cam kết | 1 màu bão hoà phủ 30–60% bề mặt | thương hiệu có màu nhận diện mạnh |
| Đủ bảng | 3–4 vai trò có tên | sản phẩm tiêu dùng, giáo dục |
| Ngập | bề mặt chính là màu | trang chiến dịch, sự kiện |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Ghi chiến lược màu trước khi chọn sắc; giữ một bảng cho cả trang | 1 chiến lược | [mkt] | Chuẩn | qđ 12 · E |
| Không chèn section tối đột ngột giữa trang sáng (và ngược lại) trừ khi là nhịp có chủ đích lặp lại | — | [mkt] | Hoàn thiện | E |
| CTA chính luôn là `action` dù chiến lược nào; nền "Ngập" phải chọn `action` đạt 3:1 với nền đó | 3:1 | [mkt] | Sàn | WCAG 1.4.11 · A |

## 3. Màu trạng thái: tint / ink

Trạng thái = nền nhạt `-tint` + chữ đậm `-ink` + icon / chữ. Sắc gốc (`danger`, `success`…) chỉ cho icon, viền, chấm, đoạn biểu đồ (≥ 3:1) và nút phá huỷ đặc.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Nhãn trạng thái: `-tint` + `-ink` + chữ (+ icon khi đứng một mình) | `-ink` ≥ 4.5:1 trên `-tint` | [chung] | Sàn | WCAG 1.4.1 + 1.4.3 · A; qđ 12 |
| Không chữ trắng trên xanh lá / vàng sáng (ví dụ #22C55E, #F59E0B: không đạt) | 4.5:1 | [chung] | Sàn | WCAG 1.4.3 · A; qđ 13 |
| Chữ báo lỗi / thành công trơn (không nền) dùng `-ink`, đạt 4.5:1 trên nền đặt nó | 4.5:1 | [chung] | Sàn | WCAG 1.4.3 · A |
| Icon / chấm / viền trạng thái đạt 3:1 với nền kề | 3:1 | [chung] | Sàn | WCAG 1.4.11 · A |
| Cặp `-tint` / `-ink` theo số đo: lục / vàng / cam 600 trên 50 trượt (≈ 3.1) → 700 / 50 | ≥ 4.5:1 | [chung] | Sàn | WCAG 1.4.3 · A |
| Hai trạng thái đối nghĩa (thành công ↔ lỗi, `action` ↔ `danger`) khác **độ sáng** hoặc luôn kèm icon + chữ; kiểm mô phỏng deutan | ≥ 1.5:1 giữa hai màu | [chung] | Chuẩn | WCAG 1.4.1 · A; Machado 2009 · E |
| Chữ trên nền vàng / cam / lục sáng luôn tối | — | [chung] | Chuẩn | Spectrum + Atlassian + Carbon · D |
| Delta KPI màu theo **tốt / xấu**, không theo lên / xuống; luôn kèm ± hoặc ▲▼; delta 0 xám | — | [app] | Sàn | qđ 11 · WCAG 1.4.1 |
| Sổ giao dịch: tiền ra không tô đỏ mặc định; đỏ chỉ khi xấu (vượt mức, lỗi) | — | [app] | Chuẩn | qđ 12 |
| Đỏ không dùng cho trang trí, huy hiệu đếm hàng đợi (→ 01 §3 huy hiệu, `thanh-phan.md` §StatusBadge) | — | [chung] | Chuẩn | qđ 25 |

## 4. Tương phản

WCAG 2 là thước bắt buộc ở **mọi theme**; APCA chỉ kiểm phụ (nền tối, chữ mỏng).

| Thứ cần đo | Ngưỡng | Mức | Căn cứ |
|---|---|---|---|
| Chữ thường (gồm `ink-muted`, placeholder, chữ trên ảnh, chữ trong nút) | 4.5:1 | Sàn | WCAG 1.4.3 · A |
| Chữ lớn (≥ 24px, hoặc ≥ 18.66px đậm) | 3:1 | Sàn | WCAG 1.4.3 · A |
| Viền control (`line-strong`), icon mang nghĩa, vòng focus, đoạn / đường biểu đồ, trạng thái control (bật / tắt / chọn) | 3:1 với nền kề | Sàn | WCAG 1.4.11 · A |
| `line` (kẻ trang trí) | không đòi; không dùng làm ranh giới duy nhất của control | Sàn | WCAG 1.4.11 · A |
| Control bị vô hiệu, logo | miễn — nhưng chữ lý do bên cạnh vẫn 4.5:1 | — | WCAG 1.4.3 · A |
| Hover, chọn, focus phân biệt được ở cả Sáng và Tối | — | Chuẩn | E |
| Scrim: đo trên nền thật, không một opacity cho mọi nơi | — | Chuẩn | E |

**Ngưỡng theo vai** (đo trên mọi nền vai đó được đặt). Sàn = WCAG · A; Chuẩn và hc = M3 `ContrastCurve` mức 0 / 0.5 · C (phụ lục §4).

| Vai | Sàn | Chuẩn | hc |
|---|---|---|---|
| `ink` | 4.5 | **7** | 11 |
| `ink-muted` | 4.5 | **4.5** | 7 |
| `action` làm chữ / link (+ ≥ 3 làm viền / icon) | 4.5 | **4.5** | 7 |
| `action-ink` trên `action` | 4.5 | **7** | 11 |
| `action-tint-ink` / `*-ink` trên tint | 4.5 | **4.5** (khuyên 7) | 7 |
| `inverse-ink`, `inverse-action` trên `inverse-surface` | 4.5 | **4.5** | 7 |
| `line-strong`, `focus`, icon mang nghĩa | 3 | **3** | 4.5 |
| `line` | — | không đòi | 3 |
| `*-tint`, `selected` (với nền) | — | không đòi | 3 |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Không thêm bậc chữ dưới `ink-muted` ("tertiary", "subtle", placeholder nhạt hơn) | ≥ 4.5:1 | [chung] | Sàn | WCAG 1.4.3 · A |
| `ink-muted` ≥ 4.5:1 trên **mọi** nền nó đứng: `bg`, `surface-1..3` (shadcn `card`, `popover`), `fill` (`muted`), `surface-1-hover`, `selected`, mọi `*-tint`. Gói đổi một nền → đo lại mọi cặp bằng `do-tuong-phan.mjs` (thử thật 27/11: omni-flow `--muted-foreground` 4.1–4.3:1 trên nền sáng — chữ phụ là chỗ trượt AA hay gặp nhất) | 4.5:1 | [chung] | Sàn | WCAG 1.4.3 · A |
| **Không alpha trên chữ**: không `text-ink-muted/80`, `text-foreground/60`, `opacity` < 1 trên phần tử chứa chữ, màu chữ `rgba` / `oklch(… / a)`. Cần chữ nhạt hơn → dùng token khác đã đo; nền đổi thì tỉ lệ của chữ alpha đổi theo, không script token nào thấy (`kiem-token` báo `chu-alpha`; `chup-do` đo màu đã trộn). Miễn: `ink-disabled` / control vô hiệu, chữ đang chuyển động mờ dần (07) | 0 | [chung] | Sàn | WCAG 1.4.3 · A |
| Dùng antd: đè `colorBorder` (1.41:1), `colorTextTertiary` (3.36:1), seed `colorPrimary` < 4.5:1 | 3 / 4.5 | [chung] | Sàn | WCAG 1.4.3, 1.4.11 · A; phụ lục §5 |
| **Đo tương phản theo trạng thái (State-Aware WCAG)**: kiểm tương phản không chỉ ở trạng thái nghỉ mà cả **hover** và **focus** ở cả Sáng lẫn Tối (tránh lỗi nút phụ đạt lúc nghỉ nhưng trượt AA khi hover) | 4.5:1 / 3:1 | [chung] | Sàn | WCAG 1.4.3, 1.4.11 · A; XIAS `verify_states` · C |

Kiểm: `scripts/do-tuong-phan.mjs <token.md | DESIGN.md | file.css>` đo mọi cặp theo bảng trên ở cả 4 theme (Sáng · Tối · Sáng-hc · Tối-hc), gợi ý L mới khi trượt, exit 1 nếu còn cặp trượt; `scripts/kiem-token.cjs` bắt hex thô. Cách tính của script khớp màu Chrome vẽ (172 giá trị, lệch ≤ 1/255 — đo 27/11). Mỗi token ghi tỉ lệ đã đạt trong mô tả (`token.md`).

## 5. Màu dữ liệu

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Series phân loại dùng `data-1`…`data-8` theo thứ tự cố định; một dataset giữ một màu toàn dashboard | ≤ 8 | [chung] | Chuẩn | qđ 10 · Carbon dataviz · C |
| Bảng `data-*` qua mô phỏng mù màu (protan / deutan / tritan): mọi đôi trong N series đầu ΔE2000 ≥ 10 — xen độ sáng đậm / nhạt giữa các series kề, đừng chỉ đổi sắc. Bảng mặc định đo 27/11: 8 series, ΔE00 nhỏ nhất 11 | ΔE00 ≥ 10 | [chung] | Chuẩn | Carbon dataviz · C; Machado 2009 · B; ngưỡng 10 · E |
| Series phân biệt thêm bằng nét / ký hiệu / nhãn trực tiếp, không chỉ màu | — | [chung] | Sàn | WCAG 1.4.1 · A; qđ 10 |
| Đoạn, đường, cột đạt 3:1 với nền biểu đồ | 3:1 | [chung] | Sàn | WCAG 1.4.11 · A; qđ 13 |
| Màu phân loại không mã hoá độ lớn; độ lớn dùng thang tuần tự một sắc (đậm dần ở Sáng, sáng dần ở Tối) | — | [chung] | Chuẩn | Carbon dataviz · C; qđ 10 |
| Thang phân kỳ: hai sắc, điểm giữa trung tính, giữ nguyên ở hai theme | — | [chung] | Chuẩn | Carbon dataviz · C |
| Không dùng `danger` / `success` làm series thường; chỉ khi series mang đúng nghĩa xấu / tốt | — | [chung] | Chuẩn | qđ 12 |
| > 8 series → gộp "Khác" hoặc đổi sang bảng | 8 | [chung] | Chuẩn | qđ 10 |

## 6. Token 3 lớp

```
primitive  (giá trị thô, không nghĩa; KHÔNG dùng trong thành phần)
  --gray-50 … --gray-950 · --blue-50 … --blue-950 · --red-… · --green-… · --amber-…
  --size-* · --radius-raw-* · --shadow-raw-*
semantic   (tên theo vai trò — thành phần và màn chỉ dùng tầng này)
  --bg · --surface-1..3 · --ink · --ink-muted · --line · --line-strong
  --action · --action-hover · --action-ink · --selected · --focus
  --danger · --danger-tint · --danger-ink · --data-1..8 · --space-* · --text-* · --radius-s/m/l
component  (tuỳ chọn; chỉ dùng trong chính thành phần đó)
  --button-primary-bg: var(--action) · --table-row-h: var(--row-h) · --input-border: var(--line-strong)
theme = bộ giá trị của tầng semantic: light · dark · hc (light-hc · dark-hc) — đổi theme chỉ đè semantic
```

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Thành phần chỉ tham chiếu semantic / component token; không primitive, không hex / rgb / oklch thô | 0 hex | [chung] | Chuẩn | Carbon + Fluent + Atlassian + M3 · D; qđ 32 |
| Tên semantic theo nghĩa (`danger`, `ink-muted`), không theo màu (`red`, `gray-500`) | — | [chung] | Chuẩn | Atlassian + Carbon + web.dev · D |
| Hover / active / disabled là hậu tố của token vai trò (`action-hover`, `surface-1-hover`), không token rời | — | [chung] | Chuẩn | Carbon + Atlassian · C |
| Component token không dùng ngoài thành phần của nó | — | [chung] | Chuẩn | Carbon · C |
| Theme / mật độ chỉ đè tầng semantic; không đè primitive, không đè component | — | [chung] | Chuẩn | D |
| Mỗi semantic có giá trị Sáng + Tối và tỉ lệ tương phản đã đạt ghi trong mô tả | — | [chung] | Chuẩn | Carbon · C |
| Dùng token có sẵn trước khi tạo token mới; token mới thêm vào `token.md` / `DESIGN.md`, không đặt trong màn | — | [chung] | Chuẩn | E |
| Không `lighten()` / `darken()` / `color-mix` hay `contrast-color()` khi chạy để sinh token hệ thống; sắc định sẵn trong primitive (`contrast-color()` chỉ hợp cho nền bất kỳ do người dùng chọn). Khi cần pha màu với trắng / đen / trung tính / alpha trong hiệu ứng CSS: mặc định **`color-mix(in oklab, …)`**, **cấm** `in oklch` (lỗi Chromium làm dải trung tính bị ánh hồng → `phu-luc-nen-tang-web-hien-dai.md`) | — | [chung] | Chuẩn | Refactoring UI · E; CSS Color 5 / modern-web-guidance · C |
| Nguồn sự thật token: một file (CSS custom properties hoặc JSON DTCG 2025.10) sinh ra mọi nơi; định dạng + cây thư mục → `phu-luc-token-dtcg.md` | 1 | [chung] | Hoàn thiện | DTCG 2025.10 · C |
| Tên semantic trong file token trùng tên lõi; Tối / hc là ngữ cảnh của theme, không phải tên token mới (`action-dark` ✗) | — | [chung] | Chuẩn | DTCG Resolver · E |

## 7. Primitive OKLCH và chọn bậc

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Primitive viết bằng `oklch(L C H)` cho web mới (độ sáng cảm nhận đều, Tailwind v4 / shadcn dùng sẵn) | — | [chung] | Chuẩn | Tailwind v4 + shadcn · D |
| Mỗi sắc một thang 11 bậc `50 100 200 … 900 950`; L giảm đều từ ~0.97 → ~0.20 | 11 bậc | [chung] | Chuẩn | Tailwind + Refactoring UI · D |
| Giảm chroma ở hai đầu L (gần trắng / gần đen) để không chói, không bẩn | — | [chung] | Chuẩn | E |
| Xám có thể pha sắc thương hiệu (chroma ≤ 0.01) — quyết định gói | ≤ 0.01 | [chung] | Hoàn thiện | Refactoring UI · E |
| Với xám, ước tương phản nhanh: độ chói Y ≈ L³; màu có sắc phải đo bằng công cụ | — | [chung] | Hoàn thiện | OKLab · E |
| **Gán bậc cho vai theo số đo tương phản, không theo chỉ số bậc**; ghi tỉ lệ cạnh từng bậc primitive | — | [chung] | Chuẩn | Ant (bậc 6 mặc định 4.10) + Carbon + Spectrum · D |
| Thang không cân độ sáng (Tailwind, Ant, tự vẽ): lục / vàng / cam / lam trời lên **700** mới đạt 4.5:1 với chữ trắng; chỉ thang cân độ sáng (Carbon 60, M3 ≤ T40) chọn theo số bậc | 4.5:1 | [chung] | Sàn | WCAG 1.4.3 · A; phụ lục §2 |
| Hover nút đặc trên nền sáng **đậm hơn** một bậc, không sáng hơn | — | [chung] | Chuẩn | Carbon + Fluent · C |
| Thang từ màu thương hiệu: OKLCH / Ant / M3 **Fidelity**; không TonalSpot khi giữ màu logo | — | [chung] | Chuẩn | material-color-utilities · C; phụ lục §3 |

Thứ tự chọn, mỗi bước **đo**: `action` = bậc đầu tiên ≥ 4.5:1 với `action-ink` và ≥ 3:1 với `bg` → `action-hover` = bậc kế đậm hơn → `-tint` (50–100) rồi `-ink` = bậc đầu tiên ≥ 4.5:1 trên tint → viền control = bậc đầu tiên ≥ 3:1 → còn lại. Không chép số bậc từ dự án khác.

## 8. Nền tối

Suy ra, không đảo màu (qđ 14).

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Nền trung tính tối (~ tông 6), không `#000` thuần cho [app] | L ≈ 0.16–0.18 | [chung] | Chuẩn | M3 surface 6 + web.dev · C |
| Lớp càng cao càng sáng: `bg` → `surface-1` → `surface-2` → `surface-3` | ≈ +0.03 L mỗi bậc | [chung] | Chuẩn | M3 tonal + Atlassian + Carbon · D |
| Chữ chính không trắng tinh | L ≈ 0.92–0.95 | [chung] | Chuẩn | web.dev · C |
| Màu nhấn tông nhạt hơn, giảm chroma; nút đặc dùng chữ tối (`action-ink` Tối) hoặc tách sắc nền nút | — | [chung] | Chuẩn | M3 primary 80 · C |
| Bóng tắt hoặc thay bằng viền `line` + bậc nền sáng hơn | — | [chung] | Chuẩn | Atlassian + M3 · D |
| Tương phản đo lại riêng ở Tối, mọi cặp (§4) | — | [chung] | Sàn | WCAG 1.4.3 / 1.4.11 · A |
| `action` Tối lấy bậc đo ≥ 4.5:1 trên nền tối, không dùng lại bậc Sáng | 4.5:1 | [chung] | Sàn | WCAG 1.4.3 · A |
| Ảnh dịu ở Tối (`filter: brightness(.85)` cho ảnh trang trí) hoặc đổi ảnh bằng `<picture>` + `prefers-color-scheme`; SVG icon dùng `currentColor` | — | [chung] | Hoàn thiện | web.dev theming · C |
| **Theme mặc định `system`** (theo `prefers-color-scheme`); luôn có lựa chọn Sáng / Tối / Theo hệ thống; lựa chọn **lưu theo người dùng** (tài khoản nếu có, không thì `localStorage`), không chỉ trong phiên; lớp / thuộc tính theme (`.dark`, `data-theme`) gắn **trước khi vẽ** bằng script inline (dưới) — không nháy. Kiểm: `chup-do` cờ `khong-theo-he-thong` (thử thật 27/11: lỗi khung chung ở cả 3 trang omni-flow — store mặc định `light`, chỉ đổi trong phiên) | 3 lựa chọn | [chung] | Chuẩn | qđ 14 |
| Nền navy / có màu là quyết định gói, không phải lõi | — | [chung] | Chuẩn | qđ 14 |
| `<meta name="theme-color">` theo từng scheme | — | [chung] | Hoàn thiện | web.dev · C |

**`color-scheme` và chống nháy:**

```html
<html lang="vi" data-theme="system">
<head>
  <meta name="color-scheme" content="light dark">
  <script>/* đặt TRƯỚC CSS, inline, chặn vẽ */
    try{var t=localStorage.getItem('theme');
      if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;}catch(e){}
  </script>
```

```css
:root { color-scheme: light dark; }            /* form, thanh cuộn, nền mặc định đổi theo */
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"]  { color-scheme: dark; }
```

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Khai báo `color-scheme` để control gốc, thanh cuộn, nền mặc định theo theme; CSS màu có thể viết gọn bằng `light-dark(<sáng>, <tối>)` (Baseline Newly Available 2024 — giữ khối riêng cho bóng / `hc` và đồng bộ `do-tuong-phan.mjs`). Vùng cố định tối / sáng cục bộ (media, code, trình phát) đặt `color-scheme: dark \| light` trên vùng con và khai lại thuộc tính màu kế thừa | — | [chung] | Chuẩn (`color-scheme`) · Hoàn thiện (`light-dark`) | web.dev / CSS Color 5 · C; qđ 14 |
| Cách gắn trước khi vẽ (luật ở dòng "Theme mặc định `system`" trên): script inline đặt trong `<head>` trước CSS; đồng bộ giữa các tab qua sự kiện `storage`; **không** xoá lựa chọn người dùng đã ghim chỉ vì OS tự đổi sang trùng theme đó (OS hay đổi theo giờ sáng/tối). Sản phẩm không dành cho dev có thể đặt công tắc theme trong Cài đặt thay vì chiếm chỗ header cố định. App theme bằng **lớp** `.dark` (Tailwind / shadcn): lớp không tự theo media → khi lựa chọn là `system`, script tính `matchMedia('(prefers-color-scheme: dark)')` để gắn lớp và nghe sự kiện `change` | — | [chung] | Chuẩn | qđ 14; modern-web-guidance · C |
| `[data-theme]` thắng `prefers-color-scheme` và thắng gợi ý `<meta name="color-scheme">` (nhớ gán lại `color-scheme: light \| dark` trên `:root[data-theme=…]`); khối media chỉ đổi custom property | — | [chung] | Chuẩn | web.dev theming · C |
| Đổi theme không chạy transition màu toàn trang (tắt transition lúc đổi) | — | [chung] | Hoàn thiện | E |

## 8b. Tăng tương phản

Theme `hc` là bộ giá trị semantic thứ ba, sinh từ cùng thang. Giá trị + CSS → `token.md` §Tăng tương phản.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mỗi màu semantic có 4 giá trị: Sáng · Tối · Sáng-hc · Tối-hc | 4 | [chung] | Chuẩn | HIG Increase Contrast + M3 · C |
| `prefers-contrast: more` → theme `hc`: chữ theo cột hc §4, `line` đậm như `line-strong`, viền đặc thay bóng, không kính / mờ | `ink` 11 · `ink-muted` 7 · `line-strong` 4.5 | [chung] | Chuẩn | MDN prefers-contrast · C |
| `forced-colors: active`: không tắt bằng `forced-color-adjust: none` cho nội dung; chỉnh nhỏ bằng từ khoá hệ thống (`CanvasText`, `ButtonText`, `LinkText`, `Highlight`) | — | [chung] | Sàn | MDN forced-colors · C; WCAG 1.4.11 · A |
| Thành phần nhận diện bằng bóng / nền có `border: 1px solid transparent`; icon `currentColor` (→ 17); focus bằng `outline` (→ 09); không dựa vào `box-shadow` / `background-image` / `border-image` đơn độc cho viền, focus hay vạch tab đang chọn | — | [chung] | Chuẩn | MDN forced-colors · C; modern-web-guidance · C |

## 8c. Vật liệu kính (Liquid Glass) và fallback

Áp dụng khi sản phẩm hoặc gói thương hiệu có dùng kính mờ / `backdrop-filter` (mặc định lõi [app] vẫn ưu tiên bề mặt đặc).

- **Mô hình 2 lớp** (HIG Materials 2025–2026 · C): lớp **Nội dung** (văn bản, danh sách, thẻ, bảng, media) luôn dùng bề mặt đặc hoặc vật liệu tiêu chuẩn; lớp **Chức năng nổi** (thanh điều hướng, toolbar, sidebar nổi, popover, sheet) mới được dùng kính. Ngoại lệ duy nhất ở lớp nội dung: control tương tác thoáng qua chỉ trong lúc đang kéo/chạm (vd núm slider/toggle).
- **2 biến thể**:
  - **Regular** (mờ 12–20px, nền 50–60%, bão hoà 1.8× ở Sáng, 1.4× ở Tối, viền sáng 1px): dùng cho bề mặt có chữ, thanh điều hướng, popover, sidebar hoặc nền phức tạp.
  - **Clear** (gợi ý mờ 8–16px, nền 20–40%): **chỉ** dùng trên ảnh / video / bản đồ giàu hình ảnh; khi nền dưới sáng, cân nhắc thêm lớp làm tối (`dimming layer`) ~35% đen (HIG · C).
- **Số ở trên là số đo của mình (23/12/2026, HIG không cho số)**: nền trên 65% không còn thấy nội dung trôi bên dưới, dưới 45% chữ tụt khỏi 4.5:1. Nền sau chữ đổi theo từng vị trí cuộn nên phải đo cả đường cuộn: `node scripts/chup-do/do-kinh.mjs <trang>` (Sàn: chữ 4.5:1, icon 3:1 ở vị trí xấu nhất). Khung thử có sẵn: `so-do-may.md`.
- **Kỷ luật kính**: cấm xếp kính chồng kính (`backdrop-filter` lồng nhau); không sơn nền đặc che hiệu ứng mép cuộn dưới thanh kính; chữ & icon trên kính mặc định đơn sắc tự đảo theo độ sáng nền (kiểm cả vị trí nghỉ đầu trang); muốn nhấn hành động chính trên kính thì tô **nền nút** (≤ 1–2 nút), không tô màu chữ/icon hàng loạt.
- **Fallback trợ năng & bẫy trình duyệt**: Safari không vẽ `backdrop-filter: url(#…)` (kính bẻ cong), luôn khai `blur()` trước; thanh đổi cỡ thì gỡ bộ lọc `url()` tới khi đứng yên, không thì lộ bóng cỡ cũ; `prefers-contrast: more` → nền đặc + viền rõ; `prefers-reduced-motion` → tắt hiệu ứng biến hình/khúc xạ; **bẫy**: `prefers-reduced-transparency` chỉ có trên Chromium (chạy ở Chrome/Electron và Tauri Windows, **không** chạy trên Safari/WebKit/Tauri macOS–Linux → luôn gắn fallback theo `prefers-contrast: more` hoặc đọc cờ OS native).

## 9. Bo góc · độ cao · z-index

**Bo góc** — giá trị là quyết định gói; lõi chỉ quy cách dùng.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chỉ dùng `radius-s` (chip, ô nhập nhỏ, nhãn) · `radius-m` (nút, ô nhập, menu) · `radius-l` (thẻ, modal, panel) · `radius-full` (avatar, viên) | 4 bậc | [chung] | Chuẩn | M3 shape + Atlassian · D |
| Bo trong lồng bo: `r_trong = r_ngoài − đệm` (không bo đều một số cho mọi lớp) | — | [chung] | Hoàn thiện | E |
| Một sản phẩm một "tính cách bo" (vuông / vừa / tròn) cho mọi thành phần | — | [chung] | Chuẩn | qđ 7 · → 13 |

**Độ cao** — hai cách, gói chọn một và ghi trong `DESIGN.md`:

| Cách | Sáng | Tối | Hợp |
|---|---|---|---|
| Bóng + bậc nền (Atlassian / Refactoring UI) | `surface-*` cùng sáng, phân biệt bằng `elev-*` | bậc nền sáng dần, bóng rất nhẹ / tắt | [app] mặc định, [mkt] |
| Đổi tông (M3 tonal) | bậc nền đổi tông, bóng chỉ cho lớp nổi | bậc nền sáng dần | gói theo Material |

| Token | Dùng | Ghi chú |
|---|---|---|
| `elev-1` | thẻ kéo được, thanh dính khi đã cuộn | một tiêu điểm "nổi" trên trang nghỉ |
| `elev-2` | menu, popover, dropdown, toast | cùng `surface-2` |
| `elev-3` | modal, drawer | cùng `surface-3` + `scrim` |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chỉ 3 bậc bóng; bề mặt và bóng đi theo cặp (`surface-2` + `elev-2`) | 3 | [chung] | Chuẩn | Atlassian elevation + M3 · D |
| Bóng một nguồn sáng trên (y dương, x = 0), hai lớp (gần đậm–nhỏ + xa nhạt–rộng) | — | [chung] | Hoàn thiện | Refactoring UI · E |
| Thẻ nghỉ trên [app] không bóng nặng: phân lớp bằng nền + kẻ | — | [app] | Chuẩn | Atlassian · C |
| Bóng / mờ báo cuộn khuất (mép vùng cuộn — dùng `container-type: scroll-state` hoặc `animation-timeline: scroll()` → 15 §1) được phép, không đếm vào 3 bậc | — | [app] | Hoàn thiện | Atlassian overflow + CSS Conditional 5 · C |

**Z-index** — một thang, không số tuỳ tiện (`9999`, `z-[60]`).

| Token | Giá trị | Lớp |
|---|---|---|
| (nội dung) | 0–10 | chồng cục bộ trong thành phần (`isolation: isolate`) |
| `z-dropdown` | 1000 | menu xổ, listbox của select / combobox, gợi ý tìm gắn với trang |
| `z-sticky` | 1100 | header, thanh công cụ, tiêu đề / cột bảng dính, thanh chọn nhiều, chân form dính, sidebar |
| `z-modal` | 1200 | scrim + modal, drawer / side panel phủ, command palette |
| `z-popover` | 1300 | popover / menu / combobox mở **từ trong** modal |
| `z-toast` | 1400 | toast (trên modal) |
| `z-tooltip` | 1500 | tooltip (trên tất cả) |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mọi z-index lấy từ thang token; thành phần dùng `isolation: isolate` để giữ z cục bộ | — | [chung] | Chuẩn | quy ước design system + MUI · D |
| Ưu tiên lớp phủ top-layer gốc: `<dialog>.showModal()` (modal) và Popover API `popover="auto\|manual"` (Baseline — không lo `z-index` hay cha `overflow`); modal ở top layer thì toast cũng đặt `popover="manual"` (nhưng **không** bắn toast sau modal đang mở → `thanh-phan-3 §30`). Tăng cường dần bằng CSS Anchor Positioning (`anchor-name`, `position-anchor`, `position-try-fallbacks`, `@position-try`) và Invoker Commands (`commandfor`/`command`) — chi tiết fallback ở `phu-luc-nen-tang-web-hien-dai.md` | — | [chung] | Chuẩn (`dialog`/`popover`) · Hoàn thiện (Anchor/Invoker) | HTML spec + CSS Anchor · C |
| Khi dùng portal ở gốc `body` (fallback / widget phức tạp): lật hướng khi cách mép viewport < 16 và giữ đúng thang 6 token z trên | 16 | [chung] | Chuẩn | Radix + MUI + Ant · D |
| Sheet / modal mở: thanh dính, nút nổi của màn dưới nằm dưới `scrim`, không nổi trên modal | — | [chung] | Sàn | WCAG 2.4.11 · A |

## Soát nhanh

- Màu nhấn chỉ ở thứ bấm được / đang chọn; `selected` ≠ `action`.
- Trạng thái = `-tint` + `-ink` + chữ / icon; không chữ trắng trên xanh lá / vàng.
- Mọi cặp chữ ≥ 4.5:1, viền control / icon / focus / đoạn biểu đồ ≥ 3:1 — đo ở cả Sáng và Tối; đích theo vai: `ink` 7, `action-ink` 7.
- Bậc chọn theo số đo (lục / vàng / cam lên 700); không bậc chữ dưới `ink-muted`; lục ↔ đỏ khác độ sáng hoặc kèm icon + chữ.
- 4 giá trị mỗi màu (Sáng / Tối / Sáng-hc / Tối-hc); `prefers-contrast: more` → `hc`; không `forced-color-adjust: none`.
- [app] màu ≤ 10% pixel; [mkt] ghi chiến lược màu trước. `data-1…8` cố định thứ tự, qua mô phỏng mù màu, thêm nét / nhãn.
- Thành phần không hex / primitive; hover là hậu tố; theme chỉ đè semantic.
- Tối: suy ra (nền ~tông 6, lớp cao sáng hơn, chữ không trắng tinh, bóng → viền).
- `color-scheme` + script chống nháy; mặc định theo hệ thống, có lựa chọn. 4 bậc bo, 3 bậc bóng đi cặp với bề mặt, z-index từ thang 1000–1500.
- Kính mờ (nếu gói dùng): chỉ ở lớp chức năng nổi (Regular cho chữ/điều hướng, Clear chỉ trên media); cấm xếp kính chồng kính và luôn có fallback đặc khi `prefers-contrast: more`.
