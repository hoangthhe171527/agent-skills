# Thử thật `uiux-web` trên omni-flow — 27/11/2026

Mục đích: chạy đủ bước 8 nghiệm thu (11 + 12) trên web đang chạy để hiệu chỉnh script, thang điểm, luật. **Không sửa code omni-flow**, không chạy test suite của nó.

- Môi trường: web dev `http://localhost:5173` (Vite), API `:8000`, tài khoản demo, công ty Demo, `app_shell` bật. Chrome headless qua CDP, một Chrome mỗi lúc.
- Ảnh chính (PNG thu nửa): `bang-chung/thu-nghiem/`. Ảnh đủ bộ (8 khổ × theme + tờ cuộn + focus + trạng thái) nằm ở scratchpad phiên, không giữ.
- Chấm: lượt A (người mới) do phiên chính; lượt B (người thạo) và C (bàn phím + trình đọc) do 2 subagent ngữ cảnh mới, chỉ đọc ảnh + mã + `report-ban-phim.json`. **3 lượt của cùng một mô hình, không thay được 3 chuyên gia hay người dùng thật.**

## 1. Trang

| Mã | Trang | Khuôn | URL | Tác vụ chính |
|---|---|---|---|---|
| K1 | Danh sách đơn hàng | K1 | `/crm/orders` (route `/orders` chuyển tới đây) | tìm đơn, xem ai còn nợ, mở đơn, thêm đơn |
| K2 | Chi tiết đơn DH-2026-0143 | K2 | `/crm/orders/01a07202-…` | ghi thu tiền, sửa trường, nhập giá vốn |
| K4 | Bàn làm việc → Trang chủ | K4 | `/dashboard` | doanh thu kỳ, việc cần xử lý, hiệu quả nhóm |

Nhánh [app], gói ngành `crm` + `erp-b2b`; gói thương hiệu `goi/viomni.md`; `detect-context` đọc đúng: React + Vite + TanStack Router, shadcn new-york, Tailwind v4 (323 biến CSS, dark = class), `../DESIGN.md`, logo SVG.

## 2. Kết quả script (lần cuối, sau hiệu chỉnh)

| Script | K1 | K2 | K4 |
|---|---|---|---|
| `chup-do` FAIL (Sàn) | `contrast` "Bán hàng" 4.1:1 · `cat-mep` nút Sắp xếp 107px ngoài khung ở 768 | `contrast` · `chu-tran-khung` 3 số tiền tràn thẻ ở 768 | `contrast` |
| `chup-do` WARN đáng giữ | `tien-rut-gon` "5 tr", "18,5 tr" · `ma-xuong-dong` 4 mã 2–3 dòng · `khong-theo-he-thong` · `font-fallback` (Be Vietnam Pro không tải, đang hiện Inter Variable) | `khong-theo-he-thong` · `font-fallback` | `tien-rut-gon` 6 giá trị · `cuon-hai-lop` 112px (≤ 1280) · `icon-chips` · `khong-theo-he-thong` · `font-fallback` |
| `do-tinh` URL (`-Phien`) | `low-contrast` 4.3:1 (#6f7a8e) | `nested-cards` ×9 · `low-contrast` | `tiny-text` 11.5px · `low-contrast` |
| `do-tinh` mã nguồn | 0 | 0 | 0 — engine gần như mù trên `.tsx` (xem §5) |
| `kiem-token` (orders + dashboard + components + styles) | `tw-co-tuy-y` 167 (`text-[12.5px]` 23, `text-[11px]` 24, `text-[13px]`, `text-[13.5px]`, `p-[18px]`, `text-[clamp(…)]`), `tw-mau-tuy-y` 3, `tw-mau-bang` 2 (`hover:text-rose-600`), `transition-all` 4, `outline-none` 1 (`ui/command.tsx` ô cmdk) | | |
| `ban-phim` (Tab ×45) | không lỗi Sàn máy đo được | không lỗi Sàn máy đo được | `khong-ten`: `<svg role="application" tabindex="0">` của Recharts · `vong-bi-cat` tab "Kinh doanh" (+ 4 mục sidebar chưa kiểm bằng mắt) |
| Trạng thái giả lập (`--trang-thai`, `--api "*/api/v1/orders*"`) | lỗi → "Internal Server Error" + Tải lại · không quyền → "Forbidden" + Tải lại · trống → "Chưa có đơn hàng nào" không có hành động · tải → một khối xám liền + số trên tab "0" | — | lỗi (`*/api/v1/dashboard*`) → khung xương mãi không báo lỗi (cần kiểm lại với mẫu API hẹp hơn: sidebar cũng đổi) |

`tests\chay-kiem.ps1 -Chrome`: **36 / 36** ca đạt (kiem-token 11, do-tinh 12, chup-do 13).

## 3. Điểm

Công thức 11 §3 sau hiệu chỉnh (qđ 29b: kẹp dải 60–79 khi còn mức 3, không mức 4).

| Trang | Lượt A (mắt, không trạng thái) | Lượt B (người thạo) | Lượt C (bàn phím) | Gộp ba lượt + trạng thái |
|---|---|---|---|---|
| K1 Đơn hàng | thô 57,5 → 60 · 0×4 · 3×3 | thô 47,5 → 60 · 0×4 · 3×3 · 6×2 · 1×1 | thô 62 → 62 · 0×4 · 3×3 · 2×2 | **60** (thô ≈ 1) · 0×4 · **7×3** · 10×2 · 2×1 |
| K2 Chi tiết | thô 79 → 79 · 0×4 · 1×3 | thô 59 → 60 · 0×4 · 3×3 · 3×2 · 4×1 | thô 72,5 · 0×4 · 2×3 · 2×2 | **60** (thô ≈ 32) · 0×4 · **5×3** · 5×2 · 6×1 |
| K4 Dashboard | thô 55 → 60 · 0×4 · 3×3 | thô 50,5 → 60 · 0×4 · 4×3 · 3×2 · 4×1 | thô 69,5 · 0×4 · 2×3 · 3×2 · 1×1 | **60** (thô ≈ 13) · 0×4 · **6×3** · 10×2 · 4×1 |

Kết luận cả ba: **SỬA** (không trang nào đạt, không có lỗi mức 4). Thang 2 (§6b, qđ 29c): cổng **SỬA** cả ba; Q = K2 78 · K1 65 · K4 63. **GIẢM CẤP**: thiếu ảnh lớp phủ đang mở (dialog Ghi thu tiền, menu ⋯, Bộ lọc, ô sửa tại chỗ đang mở); trạng thái chỉ giả lập cho K1 (đủ 4) và K4 (2).

**Cảm nhận chuyên môn**: K2 là trang tốt nhất (≈ 75–80 nếu bỏ lỗi khung chung), K1 ≈ 70, K4 ≈ 65. Lượt A một mình khớp cảm nhận; khi gộp đủ ba lượt, mọi trang dồn về sàn dải 60 → **dải đúng, điểm thô hết phân biệt** (xem §6).

**Lệch giữa các lượt** (dữ liệu cho tin cậy): B thấy lỗi bố cục 768 / 390 mà A sót (tiền tràn thẻ K2 — cả máy lẫn engine cũng sót, nay `chup-do` bắt); C thấy 9 lỗi tên / vòng focus mà A, B không thấy; trùng nhau chỉ ở tiền viết tắt, tương phản, theme. Điểm thô ba lượt cùng trang chênh tới 31 (K2: 79 / 59 / 72,5).

## 4. Lỗi theo mức (báo cáo rà soát cho omni-flow)

**Khung chung** (gặp ở cả 3 trang — sửa một chỗ):
- [3] Chữ `ink-muted` 4.1–4.3:1 trên nền sáng (breadcrumb "Bán hàng", #6f7a8e) — WCAG 1.4.3. Token `--muted-foreground` (→ đề xuất §8).
- [3] Vòng focus của tab gạch chân (`SegmentedTabs`, `ui/tabs.tsx`) bị khung `overflow-x-auto overflow-y-hidden` cắt — 2.4.7 (lượt C; `ban-phim` nay báo `vong-bi-cat`).
- [2] Không theo `prefers-color-scheme`, theme không lưu (store mặc định `light`, chỉ `toggleTheme` trong phiên) — qđ 14.
- [1] `font-family` đặt "Be Vietnam Pro" đầu danh sách nhưng không tải; đang hiện Inter Variable. Máy có cài Be Vietnam Pro sẽ hiện khác.
- [1] `kiem-token`: 167 cỡ tuỳ tiện (`text-[12.5px]`, `text-[13.5px]`, `p-[18px]`…), 4 `transition-all`, 2 màu bảng.

**K1 Đơn hàng**
- [3] Tiền viết tắt "5 tr", "18,5 tr" ở cột Đã thu (số đủ chỉ ở `title` + sr-only, `order-paid-cell.tsx`) — 05 / qđ 26.
- [3] 768 / 390: nút Sắp xếp bị đẩy 107px ra ngoài `<main>` (main cuộn ngang ẩn 496 → 603px); 390 mất cột tiền — 1.4.10.
- [3] Nút đổi trạng thái trong hàng tên chỉ là "Mới" / "Đang xử lý", hành động nằm trong `title` — 2.4.6 (C).
- [3] Bảng không `caption` / `aria-labelledby`, `th` thao tác rỗng — 1.3.1 (C; lượt C cảm nhận mức 2, luật Sàn đẩy lên 3).
- [3] Trạng thái lỗi / không quyền hiện chữ kỹ thuật tiếng Anh "Internal Server Error" / "Forbidden"; không quyền không nói cách xin quyền — H9, 08.
- [2] Mã đơn bẻ 2–3 dòng ở 1440 dù còn chỗ ("DH-" / "2026-" / "0143").
- [2] Trống: "Chưa có đơn hàng nào" không có hành động. Tải: một khối xám không theo hàng; số trên tab hiện "0" khi đang tải / lỗi (nên "—").
- [2] Không có cột / tab "Còn phải thu"; chọn nhiều chỉ để Gộp đơn; đổi trạng thái không Hoàn tác (B).
- [2] "Gộp đơn" `disabled` nên Tab bỏ qua, không nói lý do (C).
- [1] Tên sale bị cắt "Ad Canvas Ad…" khi còn chỗ.

**K2 Chi tiết đơn**
- [3] 768: ba thẻ tiền tràn khỏi khung ("16.900.000 ₫" đè thẻ bên, 17px) — 05 / qđ 26.
- [3] 768 / 390: ô "Giá vốn / đơn vị", nút ✕ xoá đợt thu, cột Ghi chú bị cắt (B).
- [3] Ô sửa tại chỗ (`div role=button`) tên = giá trị, không có nhãn trường ("Trần Hưng", "16.900.000 ₫") — 2.4.6 / 4.1.2 (C).
- [3] Combobox Khách hàng thiếu `aria-labelledby` (C).
- [2] Bút chì "sửa được" chỉ hiện khi hover, không khi focus; trường sửa được trông như chữ tĩnh, riêng Khách hàng là combobox (A, B, C).
- [2] 390: ba nút đầu trang vỡ 2 hàng, "Xoá đơn hàng" chiếm riêng một hàng.
- [2] "‹ Đơn hàng" là `button` thay vì link (C).
- [1] "Yamaha P-125 + Combo", "Chuyển từ dữ liệu cũ" bẻ 3 dòng khi cột số còn rộng; đoạn giải thích dài dưới bảng thu tiền; thẻ lồng thẻ (engine ×9).

**K4 Dashboard**
- [3] Tiền viết tắt khắp KPI, phễu, thẻ nhóm, "Cần xử lý" ("191 tr", "TB 95 tr/đơn", "1 đơn · 12 tr").
- [3] `<svg role="application" tabindex="0">` của Recharts nhận Tab, không tên (bảng sr-only thay thế thì có, đúng) — 4.1.2; sửa: `accessibilityLayer={false}`.
- [3] 768: thẻ "Hiệu quả theo nhóm" cắt tên "Nh…", "Trưở…" (B).
- [3] Lỗi API dashboard → khung xương mãi, không báo lỗi (giả lập; cần kiểm lại với mẫu API hẹp).
- [2] Tuần / Tháng / Quý / Năm dùng `role=tab` không tabpanel, mỗi nút một điểm Tab; đổi kỳ không thông báo (`role=status`) (C).
- [2] "Cần xử lý" ở màn thứ 2 (màn đầu là năm ô "0 → 0"); link "Công nợ quá 30 ngày" mở danh sách không kèm lọc (B).
- [2] Chú giải "Đã thu" ô đặc, cột vẽ nhạt; thân trang cuộn thêm 112px dưới app shell ở ≤ 1280 (390 lộ 520px trống).
- [1–2] Lưới KPI 3 + 2 trống một ô; vòng "—" ở ô Lợi nhuận; icon trong ô màu; phễu một tầng màu tím không nghĩa.

## 5. Script: báo nhầm / bỏ sót, trước → sau

| Script | Trước | Sau | Sửa |
|---|---|---|---|
| `chup-do` | Không đăng nhập được → chụp **trang đăng nhập** không cảnh báo; chụp khung xương (chỉ chờ `load` + 600 ms); app shell chỉ có ảnh màn đầu; ảnh Tối = Sáng (theme bằng lớp). **Bỏ sót 7**: cắt mép (thanh công cụ làm `<main>` cuộn ngang ẩn, tràn document = 0), tương phản chữ bán trong suốt (bị bỏ qua hẳn → "tương phản 0" ở mọi trang), tiền viết tắt, mã bẻ dòng, cuộn hai lớp, tiền tràn thẻ, ảnh không hợp lệ. **Báo nhầm 8**: FAIL chữ < 11px cho chữ tắt avatar "AC"; skip link 1x1 tính vùng bấm; edge-text "240" (span đo của Recharts ở top −20000); covered-text "202 tr" (thanh tab đáy / khung cuộn cắt); numeric-align 11 ô (bảng sr-only); ragged-row cột chính + cột phụ K2; FAIL `icon-chips` / `edge-text` (luật gu, không phải Sàn); vùng bấm < 24 báo hết dù đủ khoảng cách 2.5.8 | Bỏ sót còn: tên / nhãn (thuộc `ban-phim`), lỗi chỉ thấy khi mở lớp phủ. Báo nhầm còn: `edge-text` trùng `cat-mep` (WARN), `blank-gap` trùng `cuon-hai-lop` | `--phien`, `--cho`, `--cho-het`, chờ mạng rảnh, `--js-toi`, `--trang-thai` + `--api`, cuộn khung chính; `do-uiux`: `cat-mep`, `vung-bam-sat` (2.5.8 có khoảng cách), `tien-rut-gon`, `ma-xuong-dong`, `chu-tran-khung`, bỏ sr-only / avatar; probe: trộn alpha + opacity, miễn `disabled`, bỏ chữ ngoài màn / dưới thanh đáy / ngoài khung cuộn, bảng sr-only, cặp cột chính-phụ; FAIL chỉ cho Sàn |
| `do-tinh` | Mã nguồn `.tsx` ra **0 lỗi** ở cả 3 module (engine chỉ bắt `gradient-text`, `ai-color-palette`… trên TSX — fixture `Slop.tsx`: thẻ lồng thẻ, `text-[10px]`, `outline-none`, nhảy heading đều sót). Không quét được trang đăng nhập. Khi quét URL: tương phản 4.3:1 ra **gợi ý**; dashboard **26 báo nhầm** `text-occlusion` (bảng sr-only nằm dưới SVG); 9 dòng trùng | URL có phiên: K1 1 lỗi, K2 2 (gộp), K4 2 — 0 báo nhầm đã biết; vẫn sót tiền tràn thẻ 768 | `-Phien` + `-Kho` + `-Theme` (qua `mo-trang.mjs` + engine `--cdp`), ẩn sr-only trước khi quét, `low-contrast` / `text-occlusion` luôn là lỗi, gộp dòng trùng `xN` |
| `kiem-token` | **Báo nhầm 11**: 9 màu trong `BrandMark.tsx` (logo), 2 `outline-none` trên khung dialog / popover (`fixed inset-0 z-50`, `animate-in`). **Bỏ sót 1**: `text-[clamp(…)]` | 0 báo nhầm đã biết, `outline-none` còn 1 (ô cmdk — đúng luật) | file logo / brand-mark miễn màu thô; khung lớp phủ miễn `outline-none`; bắt `text-[clamp|calc|min|max(…)]` |
| `ban-phim` (mới) | Bản đầu: Tab trước khi trang dựng xong (thứ tự sai, menu đổi giữa chừng); tên lấy `title` trước nội dung; cờ 2.5.3 nhầm cho combobox (3) và chữ tắt avatar (1); bóng lúc nghỉ tính là vòng focus | chờ mạng rảnh; tên theo thứ tự accname; 2.5.3 bỏ combobox / ô nhập / chữ tắt; so vòng lúc focus với lúc nghỉ; thêm `vong-bi-cat`. Còn sót: tên thiếu nhãn trường khi tên vẫn chứa chữ thấy (K2), `role=tab` sai mẫu | — |

## 6. Thang điểm

- **Lượt đơn** khớp cảm nhận khi trang có ≤ 3 lỗi mức 3: K2 = 79 (trần), K1 / K4 = 55–58 thô. Bỏ lỗi Sàn ra, K1 ≈ 85, K2 ≈ 87 — mức 2 / 1 (−3 / −1) không lệch.
- **Lệch**: ba lỗi Sàn cộng dồn (−8 × 1,5) kéo trang dùng được hằng ngày xuống < 60 = dải "thảm hoạ" dù 0 mức 4. **Sửa (qđ 29b)**: kẹp 60–79 khi còn mức 3. Giữ 25 / 8 / 3 / 1 vì mức 2 / 1 đúng và mức 4 chưa gặp.
- **Gộp ba lượt + trạng thái**: 15–20 phát hiện / trang, thô ≈ 1–32 → cả ba về 60. Bảng phạt giả định ~8 lỗi; với rà soát đầy đủ, **dải là kết luận**, so trang bằng số lỗi mức 3 (11 §3 đã ghi). Chưa đổi bảng phạt thêm: một bộ dữ liệu 3 trang chưa đủ (bậc E).
- **Mơ hồ đã gặp và sửa ở 11**: "đa số" đếm theo gì (khổ hay chỗ) → đếm theo chỗ trong trang, không theo khổ; gộp lượt lấy trung bình cả lượt không thấy (lỗi bàn phím bị chia 3 → rớt khỏi Sàn) → trung bình trên lượt đã thấy, Sàn giữ ≥ 3; `kiem-token` 167 dòng → một vấn đề; lỗi khung chung lặp ở mọi trang → gom mục "Khung chung"; thiếu ảnh lớp phủ → GIẢM CẤP như trạng thái.
- **"Đã sửa không phải bằng chứng"**: áp cho chính script — ba lần "đã sửa" của tôi bị ảnh / chạy lại bác (`tienTat` rỗng vì số gọn nằm trong `aria-hidden`; fixture `chu-tran-khung` trượt vì vòng tìm khung bỏ qua chính phần tử; lần chụp xác minh rơi vào lúc API chậm → `chua-xong-tai`). Chỉ ghi "đã giải" sau khi chạy lại trên trang thật + fixture.
- **Bước 0 kiểm ảnh** bắt được: ảnh `focus-10`, `focus-20` của K1 chụp lúc khung xương (cả hai subagent nêu); lần chụp đầu mỗi lượt hay rơi vào Vite khởi động lạnh (15 s chưa rảnh mạng) → `chua-xong-tai`.

## 6b. Hiệu chỉnh thang 2 (qđ 29c)

Vấn đề §3 / §6: thang 29b kẹp cả ba trang về 60 → mất khả năng so. Thiết kế lại thành **cổng** (ĐẠT / SỬA / CHẶN, quyết bởi mức 4 / mức 3 / Sàn — cả ba trang: **SỬA**, như cũ) + **điểm chất lượng Q** không kẹp. Dữ liệu: danh sách gộp ở §4 (khung chung tính vào từng trang; K2 không có Tabs nên không có lỗi vòng focus bị cắt). Mỗi phát hiện quy về một tiêu chí; "Sàn" = mức 3 vi phạm luật Sàn (mọi mức 3 trừ hai lỗi trạng thái H9).

**Gán tiêu chí** (mức · ĐS = đa số chỗ):

| Tiêu chí | K1 | K2 | K4 |
|---|---|---|---|
| H2 | tiền viết tắt 3 | — | tiền viết tắt 3 ĐS |
| H4 | theme 2 · kiem-token 1 | theme 2 · kiem-token 1 | theme 2 · kiem-token 1 |
| H6 | — | bút chì chỉ khi hover 2 ĐS | — |
| H7 | thiếu Còn phải thu / hàng loạt / hoàn tác 2 | — | — |
| H8 | mã bẻ dòng 2 · phông 1 · tên sale cắt 1 | 390 nút vỡ 2 hàng 2 · phông 1 · bẻ dòng / thẻ lồng 1 | chú giải lệch / cuộn thêm 2 · phông 1 |
| H9 | lỗi chữ kỹ thuật 3 | — | lỗi API → khung xương mãi 3 |
| X1 | — | — | lưới KPI 3+2 / icon / phễu 1 |
| X2 | tương phản 3 ĐS · vòng focus cắt 3 · cắt mép 768 3 · nút trạng thái thiếu tên 3 ĐS · bảng không caption 3 · Gộp đơn disabled 2 | tương phản 3 ĐS · tiền tràn thẻ 768 3 ĐS · ô bị cắt 768 / 390 3 · ô sửa tại chỗ thiếu nhãn 3 ĐS · combobox thiếu nhãn 3 · back là button 2 | tương phản 3 ĐS · vòng focus cắt 3 · svg Recharts không tên 3 · 768 cắt tên nhóm 3 · role=tab sai mẫu 2 |
| X3 | trống / tải / số "0" 2 | — | — |
| X4 | — | — | "Cần xử lý" ở màn 2, link không lọc 2 |
| Đếm | 0×4 · 7×3 (Sàn 6) · 5×2 · 3×1 | 0×4 · 5×3 (Sàn 5) · 4×2 · 3×1 | 0×4 · 6×3 (Sàn 5) · 4×2 · 3×1 |

**Sáu công thức trên cùng danh sách** (cảm nhận: K2 ≈ 77, K1 ≈ 70, K4 ≈ 65; script `thang2.mjs` ở scratchpad phiên):

| # | Công thức | K1 | K2 | K4 | Thứ tự | Lệch lớn nhất |
|---|---|---|---|---|---|---|
| F0 | Thang 29b không kẹp: 100 − Σ 25 / 8 / 3 / 1 (× 1,5 ĐS) | 18 | 32 | 29 | K2 > K4 > K1 ✗ | 52 |
| F0k | F0 + kẹp 60–79 (đang dùng) | 60 | 60 | 60 | ngang ✗ | 17 |
| F1 | Phạt giảm dần trong cùng mức (lỗi thứ k × 0,7^(k−1)) | 58 | 58 | 60 | K4 > K1 > K2 ✗ | 20 |
| F2 | 100 − Σ w·√n theo mức | 70 | 74 | 73 | K2 > K4 > K1 ✗ | 8 |
| F3 | Tiêu chí 0–4 → % (d = 4 − mức nặng nhất − 0,5 / lỗi khác ≥ 2 − 0,5 nếu ĐS), trọng số đều | 68 | 81 | 69 | K2 > K4 > K1 ✗ | 4 |
| F3d | F3, X4 × 2 | 70 | 83 | 68 | ✓ | 5 |
| F4 | F3d − 3√S (S = số lỗi Sàn + mức 4) | 63 | 76 | 61 | ✓ | 7 |
| **F5** | **F3d − 2√S** | **65** | **78** | **63** | **✓** | **5** |

Chọn **F5** (→ 11 §3.2): đúng thứ tự, lệch ≤ 5, Sàn vẫn bị phạt hai lần (mất ¾ tiêu chí + 2√S) và cổng chặn giao. Độ nhạy trên trang sạch: một lỗi mức 4 → 91 · Sàn → 93 · mức 2 → 97 · mức 1 → 98 (cổng mới là chỗ chặn; Q để so). Ba lỗi Sàn ở ba tiêu chí khác nhau → 82, bốn → 76.

**Giới hạn — đọc trước khi tin Q**:
- Thứ tự K1 > K4 chỉ có khi X4 × 2: không trọng số, K4 hơn K1 ≈ 1 (F3). Mọi công thức chỉ đếm theo mức (F0–F2) đều xếp K1 cuối vì K1 có nhiều lỗi mức 3 hơn — cảm nhận "K1 > K4" đến từ chỗ lỗi K4 rơi vào chính việc của trang (số tiền KPI, "Cần xử lý", lỗi tải), còn lỗi K1 phần lớn chỉ người dùng bàn phím / trình đọc gặp. Trọng số tác vụ chính là cách ghi điều đó thành luật.
- K1 − K4 = 2 < ngưỡng "ngang" 5 → về mặt thống kê hai trang ngang nhau; chỉ K2 tách rõ.
- X2 (trợ năng) bão hoà về 0 ở cả ba trang: thêm lỗi trợ năng không hạ Q nữa, chỉ qua 2√S. Đó là chủ ý (mười lỗi nhẹ không đè đáy) nhưng nghĩa là Q không đo "trợ năng tệ đến đâu" — cổng và danh sách lỗi làm việc đó.
- Một người gán tiêu chí; gán khác (vd tiền tràn thẻ vào H8 thay X2) đổi Q 1–3 điểm. Bậc E — hiệu chỉnh lại khi có ≥ 6 trang.

## 7. Luật

| Loại | Luật | Sửa ở |
|---|---|---|
| Mơ hồ (hai mức) | Tiền viết tắt: 05 = Sàn, 02b = Chuẩn, thanh-phan-2 không ghi mức | 02b → Sàn; thanh-phan-2 KpiCard ghi rõ; 14 thêm dòng |
| Mơ hồ | "Chữ bị cắt": 05 = Sàn, 14 = Chuẩn | 14: Sàn khi chữ thiết yếu / control ra khỏi khung, Chuẩn còn lại |
| Mơ hồ | 2.5.3 áp cho giá trị của ô chọn? chữ tắt avatar? | 09: chỉ nhãn, không giá trị; avatar không tính |
| Mơ hồ | Tần suất, gộp lượt, lỗi khung chung, thiếu lớp phủ | 11 §2, §3, §4, §4b |
| Thiếu | Mã / tiền / ngày bẻ dòng trong ô | thanh-phan-2 DataTable + 14 |
| Thiếu | Biểu đồ thư viện tự nhận focus không tên (Recharts `accessibilityLayer`) | thanh-phan-2 ChartCard + 14 |
| Thiếu | Ô sửa tại chỗ / nút lặp theo hàng: tên = việc + đối tượng + giá trị | 09 |
| Thiếu | Lưới KPI 3 + 2 trống ô; chú giải khác màu vẽ | thanh-phan-2 |
| Không kiểm được trước đây | Trạng thái tải / trống / lỗi / không quyền trên app đang chạy (bước 0 luôn ra CHỤP LẠI) | `chup-do --trang-thai`, 11 §4b, 12 |
| Không kiểm được trước đây | "Chỉ một vùng cuộn dọc chính" (03), reflow khung quanh bảng (03 1.4.10), tiền đủ số | nay có `cuon-hai-lop`, `cat-mep`, `tien-rut-gon`, `chu-tran-khung` |
| Vẫn không kiểm được bằng máy | Esc / trả focus của lớp phủ, nghe thật NVDA, thời lượng chuyển động 150–250 ms, trạng thái lọc trong URL | ghi "chưa kiểm" |

## 8. Quy trình (12)

- Bước 8 thiếu đăng nhập, quét URL, `ban-phim`, giả lập trạng thái → thêm; đo ~5 phút / trang (chụp 2–3 phút, quét URL 30 s, Tab 1 phút).
- 11 §6 "máy chạy sau mắt" mâu thuẫn với việc mắt cần ảnh của `chup-do` → sửa: chụp trước, đọc FAIL / WARN sau.
- Subagent chấm: chỉ đọc, không mở Chrome (máy một Chrome); chép ảnh sang thư mục riêng (`chup-do` xoá ảnh cũ khi chạy lại); lượt C nhận `report-ban-phim.json`. Một subagent không mở được `report.json` (bị từ chối quyền đọc) — gói giao nên kèm nội dung cần thiết, không chỉ đường dẫn.
- "Rà soát không code" phải gồm kiểm máy của bước 8 (để có ảnh cho bước 0).

## 9. Đề xuất cho file đang khoá (phiên khác sửa — chưa tự sửa)

**Đã áp (27/11, sau thử thật)**: 06 §4 hai dòng Sàn (`ink-muted` trên mọi nền; không alpha trên chữ), 06 §8 theme `system` + lưu theo người + gắn trước khi vẽ (lớp `.dark` cần `matchMedia`), 05 §4 phông đầu phải tải, 05 §6 / §8 dẫn `chu-tran-khung` / `cat-mep` / `tien-rut-gon` và "số gọn + số đủ ở sr-only vẫn vi phạm"; `token.md` ghi tỉ lệ `ink-muted` trên `*-tint`. Script: `do-tuong-phan` thêm 5 cặp `ink-muted` / `*-tint` (332 cặp, 0 trượt); `kiem-token` thêm `chu-alpha`, `phong-khong-tai` (fixture `Alpha.tsx`, `phong.css`; `chay-kiem` 27/27). Chạy trên `omni-flow/src`: `chu-alpha` 82 chỗ (`text-foreground/80`, `text-muted-foreground/60`…; một số có thể là icon trang trí — xét khi chấm), `phong-khong-tai` 1 (`styles.css:96` Be Vietnam Pro — đúng lỗi §4).

- **`token.md` / `06-mau-token.md`**: omni-flow cho thấy `ink-muted` thật đo 4.1–4.3:1 trên `surface` sáng (#6f7a8e / breadcrumb) — chữ phụ là chỗ trượt AA hay gặp nhất. Đề xuất: ghi rõ `ink-muted` ≥ 4.5:1 **trên mọi nền nó đứng** (`surface`, `surface-2`, `card`), không chỉ trên `bg`; cấm dùng `ink-muted/80` (alpha) cho chữ — `do-tuong-phan.mjs` đo token nhưng không thấy alpha thêm ở component.
- **`06`**: theme không lưu / không theo hệ thống là lỗi thật đầu tiên ở mọi trang → thêm dòng "Theme mặc định `system`, lưu theo người; lớp `.dark` gắn trước khi vẽ (không nháy)" vào bảng luật với mức Chuẩn, nhãn qđ 14, kèm cách kiểm (`chup-do` `khong-theo-he-thong`).
- **`05-noi-dung.md`**: (a) dòng "Tiền rút gọn chỉ nhãn trục" nên nói rõ **KPI, dòng phụ, phễu, thẻ nhóm cũng phải đủ số** và "số gọn nhìn thấy + số đủ ở sr-only / title" vẫn là vi phạm; (b) thêm luật "phông đầu `font-family` phải được tải (không để phông không có `@font-face` đứng đầu)"; (c) "Chữ bị cắt" — 05 Sàn còn 14 Chuẩn đã đồng bộ phía 14, 05 nên dẫn chiếu `chu-tran-khung` / `cat-mep`.
