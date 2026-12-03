# Thẻ thành phần web — Dữ liệu + Số liệu (thẻ 18–20, 40–43, 60–61)

Mục đích: thẻ thành phần cùng khuôn (Dùng khi / Không dùng khi · Giải phẫu · Số đo · Trạng thái · Phím & ARIA · Lỗi hay gặp); mục lục cả 66 thẻ ở `thanh-phan.md`. Luật chung ở `04-thanh-phan.md`, thang z ở `06-mau-token.md` §9 — thẻ không lặp lại. Dấu **[Sàn]** đánh dấu ý không được miễn.
Đọc khi: dựng / rà bảng, phân trang, lọc, chế độ xem lưu sẵn, biểu đồ, KPI, dòng thời gian, kanban, kéo thả.

---

## Dữ liệu

### 18. DataTable — bảng dữ liệu
**Dùng khi** so sánh nhiều bản ghi theo nhiều thuộc tính (≥ 3 cột), quét, sắp xếp, thao tác hàng loạt. **Không dùng khi** < 3 thuộc tính (→ danh sách), nội dung giàu đọc từng mục (→ danh sách / thẻ), dàn trang.
- **Giải phẫu** (trên → dưới): thanh công cụ (tìm · bộ lọc hay dùng · xem / cột · xuất · nút chính) → chip lọc đang áp + "Xoá bộ lọc" + "Ẩn 3 cột" → tiêu đề cột dính → hàng → [dòng tổng đầu hoặc chân] → phân trang. Khi có hàng đang chọn: BulkActionBar (§46) **thay** Toolbar (§45).
- **Số đo** (qđ 9): hàng compact 32 · chuẩn 40 · thoáng 48 (24 / 64 cho trường hợp đặc biệt: rất dày / hai dòng có ảnh); tiêu đề cột, thanh công cụ, thanh chọn nhiều, phân trang **cao bằng hàng**. Padding ô ngang `cell-px` (16 · 8 khi dày). Chữ ô `text-sm`; dòng phụ (hàng hai dòng) `text-xs` `ink-muted`. Tiêu đề cột `text-xs`–`text-sm` 500 `ink-muted`, viết hoa đầu câu, không dải nền đậm. Kẻ ngang `line`, không viền dọc, không sọc xen kẽ mặc định (gói được bật cho bảng ≥ 8 cột). Avatar / logo trong hàng 24. Mật độ chọn được và nhớ theo người dùng.
- **Căn & định dạng**: số căn phải + `tabular-nums`, số chữ thập phân thống nhất trong cột; đơn vị ở tiêu đề cột ("Doanh thu (₫)"), không lặp mỗi ô; chữ căn trái; tiêu đề căn theo dữ liệu; **không căn giữa** — kể cả trạng thái. Giá trị thiếu "—" `ink-muted`; số 0 thật in "0". **[Sàn]** tiền, ngày, mã, trạng thái không bị cắt "…" (qđ 26); tên dài: ưu tiên xuống dòng, cắt thì có tooltip / mở rộng. Tiền, ngày, mã, trạng thái **không bẻ dòng** (`white-space: nowrap`): cột của chúng rộng theo giá trị dài nhất, cột tên / ghi chú nhường chỗ — "DH-2026-0143" vỡ thành 3 dòng ở 1440 là lỗi (Chuẩn; thử thật 27/11, `chup-do` báo `ma-xuong-dong`).
- **Cột**: cột đầu là định danh đọc được (tên, mã đơn), không phải ID tự sinh; cột định danh rộng nhất, không bao giờ là cột bị cắt; link tới chi tiết đặt trên tên ở cột định danh. Bảng rộng hơn khung: cột định danh cố định trái, bóng mép báo còn cột. Ẩn / sắp xếp lại cột có lối không kéo thả.
- **Sắp xếp**: nút trong `th`; chỉ cột đang sắp hiện mũi tên (cột sắp được hiện mũi tên mờ khi hover / focus); vòng 3 trạng thái: tăng → giảm → mặc định.
- **Chọn nhiều**: checkbox cột đầu, nhãn "Chọn <tên bản ghi>"; ô chọn tất cả 3 trạng thái (chọn trang hiện tại); đã chọn hết trang → link "Chọn tất cả 1.240 kết quả"; (bộ chọn có menu Bỏ chọn · Chọn trang (n) · Chọn tất cả (N) ở đầu thanh công cụ — Hoàn thiện); Shift+bấm chọn dải (Hoàn thiện). **Qua trang (qđ 9a)**: đổi trang / sắp xếp → giữ lựa chọn, nhãn "N đã chọn · trên nhiều trang"; đổi bộ lọc / tìm → xoá lựa chọn + báo một dòng ("Đã bỏ chọn vì kết quả thay đổi"). Đang chọn: tắt hành động từng hàng; hành động phá huỷ hàng loạt → xác nhận nêu số lượng (→ 16); xong → toast kết quả.
- **Hành động hàng**: ≤ 2 → icon button có tên + tooltip; ≥ 3 → menu "⋯" cuối hàng. Hiện sẵn, hoặc hiện khi hover / `:focus-within` — nhưng luôn hiện khi `pointer: coarse` và luôn tới được bằng bàn phím. Nhãn riêng ("Sửa đơn #1023"). Xoá xong focus sang hàng kế.
- **Hàng**: hover nền `surface-2` (cả hàng không bấm được); đang chọn nền `selected` + checkbox (không chỉ màu). Cả hàng bấm được chỉ là lối thêm, không thay link ở cột định danh. Hàng mở rộng chỉ cho thông tin phụ; không bảng lồng bảng.
- **Cuộn & số lượng**: tiêu đề dính (`z-sticky`); **[Sàn]** phần dính không che phần tử đang focus (2.4.11). Một trang 25 / 50 / 100 hàng; > vài trăm hàng trên một trang → ảo hoá (`aria-rowcount` / `aria-rowindex`). Dòng tổng ghi rõ tính trên tập đang lọc.
- **Sửa**: sửa tại chỗ chỉ cho trường đơn giản, ô đang sửa khác biệt rõ, Enter lưu / Esc huỷ; sửa sâu → side panel nonmodal (qđ 20).
- **Trạng thái**: tải lần đầu = khung xương hàng dưới tiêu đề thật; đổi lọc / trang = giữ dữ liệu cũ, làm mờ nhẹ + chỉ báo, không nháy từng ô; trống lần đầu = bỏ tiêu đề / chân, hiện empty state; không kết quả lọc = giữ thanh công cụ + chip, thân là empty "không kết quả" có "Xoá bộ lọc"; lỗi = trong khung bảng + lần cập nhật cuối + Thử lại (→ 08).
- **Màn hẹp**: bảng được miễn reflow 320 nhưng khung quanh bảng thì không (qđ 9). Dưới 600: hoặc cuộn ngang trong khung với cột định danh cố định, hoặc chuyển sang danh sách (cột chính làm tiêu đề, 2–3 cột phụ làm dòng phụ) — không đổi `display` của `tr` / `td` làm mất ngữ nghĩa bảng.
- **Phím & ARIA**: **[Sàn]** `<table>` + `<caption>` (hoặc `aria-labelledby` → heading), `th scope="col"` / `scope="row"`; cấm `div` giả bảng. Cột đang sắp: `aria-sort` trên `th`. Khung cuộn khi tràn: `role="region"` + `aria-labelledby` + `tabindex="0"`. Data grid (`role="grid"`) chỉ khi ô sửa được / tương tác dày: một điểm dừng Tab, mũi tên đi ô, Home / End, Ctrl+Home / End, Enter / F2 vào sửa, Esc thoát.
- **Lỗi hay gặp**: căn giữa; số không tabular; đơn vị lặp mỗi ô; cắt số tiền; ID tự sinh làm cột đầu; checkbox không nhãn; icon hàng < 24 dính nhau; spinner toàn trang khi đổi lọc; Back từ chi tiết mất lọc / trang / vị trí cuộn (giữ trong URL); không báo đang lọc / đang ẩn cột; bảng bọc trong thẻ có bóng.

### 19. Pagination — phân trang
**Dùng khi** bảng / danh sách làm việc dài, cần mốc để quay lại. **Không dùng khi** < ~40 mục (tải hết); feed lướt (→ cuộn vô hạn / "Tải thêm").
- **Giải phẫu**: "1–50 / 1.240" · chọn số dòng mỗi trang (25 / 50 / 100) · Trước / Sau (+ số trang, ô nhảy trang khi > ~10 trang).
- **Số đo**: dưới bảng, cao bằng hàng; nút ≥ 24 (44 khi coarse); số `tabular-nums`.
- **Trạng thái**: trang đầu / cuối: Trước / Sau `aria-disabled`; đang tải trang mới: giữ thanh, mờ thân bảng.
- **Phím & ARIA**: `<nav aria-label="Phân trang">`; trang hiện tại `aria-current="page"`; Trước / Sau có chữ hoặc `aria-label`. Trang + số dòng trong URL; giữ khi quay lại từ chi tiết. Đổi trang → đưa focus về caption / đầu bảng.
- **Chọn mẫu**: bảng [app] → phân trang (hoặc cuộn ảo + số dòng); danh mục [mkt] / ecom → "Tải thêm" kèm "Đã xem 40 / 333", URL đổi theo lô; feed → cuộn vô hạn có `role="feed"`, không dùng ở trang có footer cần với tới.
- **Lỗi hay gặp**: không có tổng; số trang nhỏ 16px dính nhau; về trang 1 sau mỗi lần sửa một hàng.

### 20. FilterChip — thanh lọc + chip
**Dùng khi** thu hẹp danh sách / bảng theo thuộc tính. **Không dùng khi** đổi cách xem cùng dữ liệu (→ Tabs / phân đoạn).
- **Giải phẫu**: thanh lọc (tìm + 2–4 bộ lọc hay dùng hiện sẵn dạng nút mở popover + "Bộ lọc" mở panel cho phần còn lại) → dải chip điều kiện đang áp ("Trạng thái: Chờ duyệt ✕") + "Xoá tất cả". Chip lọc nhanh (bật / tắt) là nút bật tắt.
- **Số đo**: chip cao `control-xs`–`control-sm` (24–32), padding ngang `space-8`–`space-12`, bo `radius-full` (gói); khe `space-8`; giá trị lọc kèm số kết quả (`ink-muted`).
- **Trạng thái**: chip lọc nhanh: thường / đang bật (nền `selected` + ✓ hoặc đậm — ≥ 2 tín hiệu); bộ lọc có giá trị: nút hiện giá trị + chấm / số đếm. Lọc tương tác (áp ngay) khi phản hồi < 1 s; chậm hơn hoặc trên di động → theo lô có "Áp dụng"; áp ngay hay bằng nút theo kiểu control và nhãn chip "Nhóm: giá trị" → `16-mau.md` §4. Khi đang lọc: chỉ báo ngay, làm mờ kết quả, không nhảy về đầu trang.
- **Phím & ARIA**: chip lọc nhanh `<button aria-pressed>`; chip điều kiện: chữ + nút gỡ riêng `aria-label="Gỡ lọc Trạng thái"`; badge / tag trạng thái là `<span>` tĩnh, không phải chip. Số kết quả mới qua `role="status"`. Bộ lọc giữ trong URL.
- **Lỗi hay gặp**: lọc ẩn, không thấy đang lọc; chip cắt chữ thay vì xuống dòng; "+3" không bấm được; tổ hợp lọc ra 0 không gợi ý gỡ.

### 60. VariantSelect — chế độ xem lưu sẵn
**Dùng khi** người dùng lặp lại cùng một tổ hợp lọc + cột + sắp xếp trên danh sách / báo cáo ("Việc của tôi", "Quá hạn", "Công nợ > 90 ngày") — K1, K20, K22. **Không dùng khi** ≤ 3 lựa chọn cố định do sản phẩm đặt (→ chip lọc nhanh / Tabs trạng thái có đếm).
- **Giải phẫu**: nút ở đầu thanh lọc (hoặc cạnh `h1`): tên view [+ "[chưa lưu]"] [+ nhãn "Mặc định"] ▾ → popover: [ô tìm khi > ~7 view] · nhóm "Của tôi" · "Dùng chung" · "Có sẵn" · cuối: Lưu · Lưu thành… · Quản lý view. Một view lưu: bộ lọc, cột hiện + thứ tự, sắp xếp, nhóm (mật độ: theo gói). **Một VariantSelect mỗi trang**.
- **Số đo**: nút cỡ control của thanh công cụ; popover rộng 280–360; "Lưu thành…" là Modal S: tên (bắt buộc, kiểm trùng khi rời ô) · (mô tả) · Đặt làm mặc định · (Dùng chung — theo quyền).
- **Trạng thái**: đã đổi so với view → "[chưa lưu]" + Lưu bật. View có sẵn / dùng chung / của người khác: ẩn Lưu, chỉ còn "Lưu thành…" (qđ 4). View mặc định áp khi vào trang **trừ khi URL có tham số lọc** (link chia sẻ thắng). "Đặt làm mặc định" chỉ khi view đã lưu và không có thay đổi chưa lưu. Cập nhật / xoá view dùng chung → xác nhận nêu số người dùng view (16 §1 mức vừa).
- **Phím & ARIA**: nút `aria-haspopup` + `aria-expanded`; danh sách view là listbox (`aria-selected`), lệnh Lưu / Quản lý là nút riêng ngoài listbox; tên đọc được cả trạng thái ("Quá hạn, chưa lưu"). Đổi view → số kết quả qua `role="status"`; view đang dùng nằm trong URL.
- **Căn cứ**: Cloudscape saved filter sets · C; Fiori variant management (dấu `*` chưa sạch, Lưu thành, Quản lý view, công khai / riêng; cấp trang hoặc cấp control) · C; ẩn Lưu với view người khác · qđ 4 + E.
- **Lỗi hay gặp**: một người sửa view dùng chung làm mất view của cả phòng; không có dấu "[chưa lưu]" nên tưởng đang xem view gốc; view mặc định đè link có lọc; mỗi bảng trong trang một VariantSelect.

---

## Số liệu

### 40. ChartCard — khung biểu đồ
**Dùng khi** xu hướng, so sánh, cơ cấu (qđ 10). **Không dùng khi** < 4 điểm (→ KpiCard), > 50 nhóm (→ bảng).
- **Giải phẫu**: tiêu đề (câu hỏi hoặc kết luận) · kỳ + đơn vị · chú giải (≤ 5, cạnh biểu đồ; một series thì không cần) · vùng vẽ · nguồn / "Cập nhật 09:14" · nút "Xem bảng" / xuất.
- **Số đo**: vùng vẽ cao ~160–280; padding khung `space-16`–`space-24`; tiêu đề `text-md` 600, kỳ / đơn vị `text-sm` `ink-muted`. Chọn dạng, trục, lưới, màu series, ngưỡng SVG / Canvas → 04 §Biểu đồ.
- **Trạng thái**: tải = khung đúng kích thước (không vẽ trục rỗng nhấp nháy); trống = đường 0 / cột trống cho kỳ không có dữ liệu + câu "Chưa có dữ liệu trong kỳ" + hành động; lỗi = trong khung + lần cập nhật cuối + Thử lại.
- **Phím & ARIA**: **[Sàn]** có bảng dữ liệu thay thế (WCAG 1.1.1 → ChartTable §52); không chỉ màu — nét đứt / ký hiệu / nhãn trực tiếp (1.4.1); đường / cột ≥ 3:1 với nền (1.4.11), chữ ≥ 4.5:1. `figure` + `figcaption` hoặc `role="img"` + `aria-label` tóm kết luận. Tooltip giá trị hiện cả khi focus điểm bằng bàn phím (nếu biểu đồ tương tác).
- **Lỗi hay gặp**: pie 9 lát; trục kép; màu đổi giữa hai biểu đồ cùng dataset; nhãn xoay 45°; số định dạng không theo locale; ô màu chú giải khác màu vẽ (ô đặc, cột nhạt); **thư viện tự làm biểu đồ nhận focus** (Recharts 3 `accessibilityLayer`: `<svg role="application" tabindex="0">` không tên — **[Sàn]** 4.1.2): đặt `aria-label` tóm kết luận + mũi tên đọc từng điểm, hoặc tắt lớp đó khi đã có ChartTable (thử thật 27/11, `ban-phim` báo `khong-ten`).

### 41. KpiCard — ô KPI
**Dùng khi** một con số trả lời câu hỏi của màn (qđ 11). **Không dùng khi** cần thấy xu hướng (→ ChartCard).
- **Giải phẫu**: nhãn (trên) · giá trị · delta (± hoặc ▲▼ + % / giá trị + kỳ so sánh bằng chữ "so với tháng trước") · [link "Xem báo cáo"].
- **Số đo**: giá trị 16–40 (thường `text-xl`–`text-2xl`); số trả lời câu hỏi chính lớn hơn số anh em ≥ 1.3×; nhãn `text-sm` `ink-muted`; delta `text-xs`–`text-sm`, không lớn hơn nhãn; `tabular-nums`; tiền đủ không viết tắt (qđ 26). Một khung chia bằng kẻ `line` hoặc thẻ riêng; không icon trong vòng tròn màu, không sparkline trang trí, không tô màu ô.
- **Trạng thái**: delta màu theo **tốt / xấu** (chi phí giảm = `success`), không theo lên / xuống; delta 0 xám; tăng từ 0 ghi "mới"; thiếu dữ liệu "—"; tải = thanh đúng cỡ giá trị; lỗi = trong ô + Thử lại.
- **Phím & ARIA**: nhóm KPI `dl` / `dt` / `dd` (hoặc heading nếu ít); mũi tên `aria-hidden`, delta có chữ sr ("tăng 12% so với tháng trước, tốt"). Cả ô bấm được = một link.
- **Lỗi hay gặp**: delta xanh cho chi phí tăng; KPI 48px+; "12,5tr" cho tiền (kể cả dòng phụ "TB 95 tr/đơn", "Còn thu 12 tr" — **[Sàn]** theo 05 / qđ 26; chỉ nhãn trục biểu đồ được rút gọn); số không ghi kỳ; lưới KPI 3 + 2 để trống một ô (dùng 5 cột, 2 hàng 3 + 3, hoặc gộp ô).

### 42. Timeline — nhật ký hoạt động
**Dùng khi** lịch sử bản ghi (ai · làm gì · lúc nào), tiến trình đơn, nhật ký hệ thống. **Không dùng khi** dữ liệu cần so sánh theo cột (→ Data table).
- **Giải phẫu**: nhóm theo ngày ("Hôm nay" · "Hôm qua" · "12/11/2026") → mục: [avatar 24 / icon loại] · người · động từ + đối tượng (link) · thời điểm · [chi tiết đổi: cũ → mới]. Trục dọc `line`.
- **Số đo**: khe mục `space-12`–`space-16`; chữ `text-sm`, thời điểm `text-xs` `ink-muted`; chi tiết đổi `text-sm` trong khối `surface-2`.
- **Trạng thái**: thứ tự: nhật ký mới nhất trên; tiến trình theo thứ tự thời gian — chọn một cho mỗi loại, nhất quán; "Tải thêm"; lọc theo loại sự kiện; trống / lỗi → 08.
- **Phím & ARIA**: danh sách `ol` / `ul`; thời điểm `<time datetime>` — hiện tương đối ("2 giờ trước"), giá trị tuyệt đối đọc được (tooltip + chữ sr). Cập nhật trực tiếp → `role="log"`.
- **Lỗi hay gặp**: chỉ có thời gian tương đối; "Đã cập nhật bản ghi" không nói đổi gì; mọi sự kiện cùng một icon.

### 43. Kanban card
**Dùng khi** việc / đơn chạy qua các trạng thái, người dùng kéo giữa cột. **Không dùng khi** > ~7 cột hoặc cần so sánh thuộc tính (→ Data table).
- **Giải phẫu**: cột (tên trạng thái + số thẻ [+ giới hạn "5/6"]) → thẻ: tiêu đề (link mở panel) · meta (người phụ trách, hạn, ≤ 3 nhãn) · đếm việc con · nút "⋯".
- **Số đo**: cột rộng ~272–320, khe cột `space-16`; thẻ padding `space-12`, khe thẻ `space-8`; cột dài cuộn trong cột.
- **Trạng thái**: nhấc (`elev-2`, thẻ gốc mờ) · vạch thả `action` · cột nhận sáng nhẹ · vượt giới hạn cột → `warning` + chữ. Thả = cập nhật lạc quan, lỗi thì trả thẻ về chỗ cũ + báo (→ 08 §10).
- **Phím & ARIA**: **[Sàn]** lối một nhấp không kéo (WCAG 2.5.7): "⋯" → "Chuyển tới…" chọn cột / vị trí, hoặc nút ←/→ trên thẻ. Bàn phím (Hoàn thiện): Space nhấc, mũi tên di chuyển, Space thả, Esc huỷ. Kết quả qua `role="status"` ("Đã chuyển Đơn 123 sang Đang giao"). Cột là danh sách có tên; thẻ là `article` / `li`.
- **Lỗi hay gặp**: chỉ kéo được bằng chuột; cả thẻ là vùng kéo nên không chọn được chữ; không báo kết quả thả.

### 61. DragHandle + DropIndicator — tay nắm kéo + vạch thả
**Dùng khi** sắp lại / chuyển mục bằng kéo: thẻ kanban, dòng ưu tiên, cột bảng, nút cây, dòng hàng chứng từ. **Không dùng khi** thứ tự do dữ liệu quyết (sắp theo ngày / giá trị); kéo là lối duy nhất (**[Sàn]** luôn có lối thay — WCAG 2.5.7).
- **Giải phẫu**: tay nắm (icon lưới chấm) ở mép trái mục; khi kéo: bản xem trước nổi lệch (16, 8) theo con trỏ, bản gốc mờ; vạch thả nằm giữa khe hai mục, đầu vạch có chấm tròn; vùng nhận (cột / nhóm) đổi nền.
- **Số đo** (Atlassian · C): tay nắm là phần kéo duy nhất → vùng bấm ≥ 24×24 (**[Sàn]** qđ 1); vạch 2px màu `focus` / `action`, chấm đầu 8; xem trước ≤ 280×280, ≤ 3 thông tin, không xoay; bản gốc `opacity: 0.4`; vùng nhận nền `selected`, chuyển ~350 ms (≈ `dur-slow`); mục vừa thả nhấp nháy nền `selected` 700 ms (tắt khi giảm chuyển động); rê lên mục thu gọn 500 ms → mở.
- **Trạng thái**: tay nắm luôn hiện khi kéo là việc chính; kéo là việc phụ → hiện khi hover **và** `:focus-within`. Đang kéo `cursor: grabbing`. Vùng không nhận → không vạch + con trỏ cấm + lý do. Danh sách rỗng → không vẽ vạch, cả vùng đổi nền. Thả = cập nhật lạc quan, lưu nền; lỗi → mục về chỗ cũ + báo tại mục. Sắp trong một vùng thì không đổi nền vùng.
- **Phím & ARIA**: **[Sàn]** cùng kết quả không cần kéo: "Di chuyển…" trong "⋯" (Lên đầu · Lên · Xuống · Xuống cuối · Chuyển sang <cột>), hoặc tay nắm là nút mở menu đó; cây → modal "Di chuyển tới". Tay nắm là `button` có tên ("Di chuyển Việc 123"), không chỉ `div draggable`. Kết quả qua `role="status"` ("Đã chuyển Việc 123 sang Đang làm, vị trí 2"). Nhấc / thả bằng phím (Space, mũi tên, Esc) là Hoàn thiện → §Kanban card.
- **Căn cứ**: Atlassian Pragmatic drag and drop · C; WCAG 2.5.7, 2.5.8 · A.
- **Lỗi hay gặp**: thẻ kéo xoay nghiêng che cột đích; xem trước to bằng thẻ 8 trường; vạch thả dày đẩy bố cục; cả mục là vùng kéo nên không chọn được chữ; tay nắm chỉ hiện khi hover.

---

## Soát nhanh
- Thành phần trong màn có thẻ ở đây? Thiếu → thêm thẻ trước khi dùng.
- Đủ "Không dùng khi" — có đang dùng nhầm (select ≤ 3, switch có Lưu, tab làm lọc, menu cho nav)?
- Số đo lấy từ token; vùng bấm, tương phản viền / chữ đạt?
- Phím & ARIA đúng mẫu APG; focus vào / ra lớp phủ đúng?
- Bảng: căn, đơn vị, dính, chọn nhiều, trạng thái tải / trống / lỗi, giữ URL?
- Mọi ý [Sàn] trong thẻ đã đạt?
