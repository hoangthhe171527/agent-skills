# Gói ngành: Thương mại điện tử (cửa hàng + checkout)

Trạng thái: **Thử** — Baymard, NN/g (B); WCAG 2.2 (A); eBay Playbook, Polaris admin bản React lưu trữ (C). Chụp đo 27/11: 5 cửa hàng công khai (PLP 4, PDP 3 — `nghien-cuu/do-san-pham-nganh-2711.md`) → căn cứ D; Ổn định cần dựng ≥ 3 trang đạt ≥ 80. Số Baymard có bài cũ (2016). Khổ 1440.

Đọc khi: khách tự chọn hàng và trả tiền; admin của người bán → §Admin người bán (chứng từ / sổ → `erp-b2b`, tồn → `kho-pos`). Đặt chỗ có giờ → `giao-do-dat-cho.md` (dùng giỏ + thanh toán của gói này).

## 1. Nhận diện + nhánh

Bề mặt: trang chủ, danh sách, chi tiết = **[mkt]** (công khai, SEO); giỏ, thanh toán, tài khoản = **[app]**.

| Nhánh | Dấu hiệu | Trang trung tâm | Khác biệt |
|---|---|---|---|
| **A. Cửa hàng một thương hiệu** | Vài chục – vài trăm SKU | Trang sản phẩm (PDP) | Lối vào danh mục quan trọng hơn ô tìm |
| **B. Danh mục lớn / chợ nhiều người bán** | ≥ vài trăm SKU, nhiều hãng | Kết quả tìm / danh sách (PLP) | Ô tìm hiện sẵn, lọc đặc thù, người bán + đánh giá người bán |
| **C. Admin người bán** | Sản phẩm, đơn, khách, khuyến mãi | Danh sách + chi tiết tài nguyên | §Admin người bán (Polaris); chứng từ → `erp-b2b` |

## 2. Người dùng & việc chính

1. Tìm món bằng ô tìm. 2. Duyệt danh mục → lọc / sắp → so sánh. 3. Đánh giá món trên PDP (ảnh, giá đủ, biến thể, tồn, giao, đánh giá xấu). 4. Giỏ → thanh toán không cần tài khoản, thấy tổng thật. 5. Theo dõi đơn, đổi trả, mua lại.

Bỏ giỏ ~70%; lý do đầu: phí phát sinh 40% · giao chậm 20% · không tin site 19% · bắt tạo tài khoản 18% · checkout dài 17% (Baymard).

## 3. Điều hướng

- Header [mkt]: logo · **ô tìm hiện sẵn** (nhánh B bắt buộc, §7) · tài khoản · giỏ có số + tạm tính → hàng danh mục (mega menu theo qđ 19).
- Checkout [app]: header rút gọn (logo + "Thanh toán an toàn" + lối liên hệ), bỏ menu danh mục để giữ người dùng trong luồng; vẫn có lối về giỏ.
- Breadcrumb trên PLP / PDP; Back từ PDP giữ cuộn + lọc (16 §5).

## 4. Trang chủ chốt

### Trang chủ cửa hàng · [mkt] → K13
- Header → hero **một** thông điệp (băng chuyền tự chạy có nút dừng) → lối vào danh mục → khối sản phẩm gợi ý → khối tin cậy (giao, đổi trả, thanh toán) → footer (liên hệ, đổi trả, chính sách).

### Danh sách / kết quả tìm (PLP) · [mkt] → K1 (biến thể lưới thẻ)
- Breadcrumb → tiêu đề + số kết quả ("Kết quả cho 'giày chạy' · 248"; gợi ý sửa chính tả) → dải chip đã áp (**FilterChip**) → 1440, **một trong hai** (§5): cột lọc trái ~240–280 **hoặc** hàng lọc ngang (nhóm hay dùng: hãng, giá, nhu cầu) + "Tất cả bộ lọc (3)" mở ngăn đủ nhóm; sắp xếp phải trên lưới. 768 / 390: "Lọc (3)" mở ngăn, chip đã áp dính khi cuộn → lưới **ProductCard** (lưới khép, qđ 16) → **LoadMoreHybrid** → footer với tới được.
- Lưới đều: 2 thẻ (320–511, khe 8) · 3 (768, khe 16) · 4 (1024) · 5 (1280 / 1440, khe 16); có cột lọc trái → bớt 1 thẻ từ 1024 (eBay · C; đo 27/11 · D: 3/4 — 5 × 226 khi lọc ngang, 4 × 264 cạnh cột lọc 288).
- 0 kết quả: nói từ khoá + gợi ý bỏ bớt lọc (nút bỏ từng lọc) + danh mục gần; điều khiển lọc vẫn hiện, luôn có "Đặt lại".

### Chi tiết sản phẩm (PDP) · [mkt] → K18
- 1440: hai cột (đo 27/11 · D: 3/3) — trái thư viện ảnh (phóng to, nhiều góc, ảnh dùng thực tế); phải: tên → điểm + số đánh giá (bấm cuộn tới đánh giá) → **giá đủ** → biến thể (không chọn sẵn) → tồn kho / hết hàng → khối mua → giao hàng (ngày dự kiến, phí, đổi trả).
- Dưới, **xếp dọc** (không tab ngang): mô tả (ý chính trước) → thông số → đánh giá (**RatingDistribution**, lọc, đánh giá xấu dễ tìm) → gợi ý liên quan (ít, thật liên quan).
- 390: một cột; khối mua có thể dính đáy khi đã cuộn qua nút gốc.

### Giỏ · [app] → K3
- Dòng hàng (ảnh, biến thể sửa được, SL, giá) → mã giảm giá **sau liên kết** → **PriceBreakdown** (phí giao, thuế lộ trước) → tổng → "Thanh toán" (giỏ dài: thêm nút ở đầu). Xoá dòng → làm ngay + Hoàn tác.

### Chọn tài khoản → Thanh toán → Xem lại · [app] → K6
- **GuestCheckoutChooser**: "Thanh toán không cần tài khoản" là nút trên cùng, nổi nhất → Đăng nhập.
- Thông tin giao (1 ô Họ tên; dòng địa chỉ 2 sau liên kết; tra địa chỉ) → giao hàng + ngày → thanh toán (địa chỉ hoá đơn = giao, ẩn) → **CheckoutReview** → "Đặt hàng · `1.250.000 ₫`".
- 1440: tóm tắt đơn dính cột phải mọi bước; 390: tóm tắt thu gọn đầu trang "Đơn hàng · `1.250.000 ₫` ▾".

### Xác nhận đơn · [app] → K6 (màn xong)
- Mã đơn + trạng thái + ngày giao dự kiến → mời tạo tài khoản (chỉ ô mật khẩu, email đã có).

## 5. Luật kiểm được

Đã ở lõi, không chép: không bắt gõ lại địa chỉ / người nhận đã nhập (→ 09, 3.3.7) · Xem lại trước khi đặt hàng (→ 16 §1) · lọc áp ngay / bằng nút, chip "Nhóm: giá trị" (→ 16 §4).

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Phí giao, thuế, phí khác lộ ở PDP / giỏ; không phí mới xuất hiện ở bước cuối | — | [chung] | Sàn | Baymard 40% bỏ giỏ · B; NN/g sneaking · B |
| Không mẫu lừa: không chọn sẵn bảo hiểm / dịch vụ thêm, không khan hiếm / đếm ngược giả | — | [chung] | Sàn | NN/g sneaking · B; không bịa nội dung |
| Checkout ít trường | ≤ 8 trường (TB 11,3) | [app] | Chuẩn | Baymard checkout · B |
| Một ô "Họ tên"; ẩn "Địa chỉ dòng 2" sau liên kết; ẩn địa chỉ hoá đơn khi trùng địa chỉ giao (trừ B2B / quà tặng) | 1 ô | [app] | Chuẩn | Baymard · B |
| Ô mã giảm giá ẩn sau liên kết, không mở sẵn | — | [app] | Chuẩn | Baymard · B |
| "Thanh toán không cần tài khoản" là **nút** trên cùng bước chọn tài khoản; email trùng tài khoản vẫn cho đi tiếp | — | [app] | Chuẩn | Baymard guest checkout · B |
| Tạo tài khoản dời xuống trang xác nhận, chỉ hỏi mật khẩu | 1–2 ô | [app] | Chuẩn | Baymard · B |
| Ô SĐT / ô nhạy cảm có 1 dòng giải thích vì sao cần | 1 dòng | [app] | Chuẩn | Baymard 39% site thiếu · B |
| Ô theo độ dài cố định (SĐT, mã bưu chính, CVV) kiểm khi đủ độ dài; lỗi xoá ngay khi sửa đúng; ô đúng có ✓ | — | [app] | Chuẩn | Baymard inline validation · B |
| Gợi ý tìm: số mục, không thanh cuộn trong danh sách; phần dự đoán in đậm; gợi ý phạm vi (danh mục) thụt lề khác kiểu; không gợi ý ra 0 kết quả | ≤ 10 (desktop), 4–8 (390) | [mkt] | Chuẩn | Baymard autocomplete · B; NN/g · B |
| Có đủ bộ lọc thiết yếu theo ngành hàng: giá (2 ô min / max), điểm đánh giá, màu, cỡ, hãng; mỗi giá trị kèm số lượng | 5 nhóm | [mkt] | Chuẩn | Baymard filters · B |
| Bố cục lọc PLP 1440 — lựa chọn hợp lệ: cột lọc trái **hoặc** hàng lọc ngang + "Tất cả bộ lọc" mở đủ nhóm (không nhóm nào chỉ có ở hàng ngang). Cả hai: dải chip đã áp ("Nhóm: giá trị" ✕ + "Xoá tất cả") và số kết quả cập nhật sau mỗi lần áp | ≤ ~8 nhóm ở hàng ngang | [mkt] | Chuẩn | Baymard applied filters · B; 16 §4; đo 27/11 · D (3/4 hàng ngang) |
| Tải danh sách kiểu lai: tải đầu → tự tải thêm → nút "Tải thêm" kèm "Đã xem 48 / 1.248"; không cuộn vô tận thuần, footer với tới được | 10–30 → 50–100 | [mkt] | Chuẩn | Baymard / NN/g · B; đo 27/11 · D (4/4 không cuộn vô tận thuần) |
| PDP: mô tả / thông số / đánh giá xếp dọc, không tab ngang | — | [mkt] | Chuẩn | Baymard product page · B |
| Mọi biến thể có cùng trường dữ liệu; hết hàng / đặt trước báo **trước** nút mua | — | [mkt] | Chuẩn | NN/g product pages · B |
| Phân bố sao mở sẵn, bấm thanh = lọc; ít đánh giá → không hiện trung bình như số lớn, luôn kèm số lượng | ≤ 5 đánh giá | [mkt] | Chuẩn | Baymard ratings · B |
| Đánh giá có nhãn "Đã mua"; sắp / lọc được; đánh giá xấu tìm được | — | [mkt] | Chuẩn | NN/g; Baymard 53% tìm đánh giá xấu · B |
| Sau "Thêm vào giỏ": số trên giỏ + tạm tính **và** xác nhận không tự ẩn, không modal chặn (ảnh đúng biến thể, tên, giá, SL); không chèn bán thêm; nút thành "Thêm nữa", không xám "Đã thêm ✓" | — | [mkt] | Chuẩn | NN/g cart feedback · B |
| Signal (khan hiếm / mới / phổ biến) do **hệ thống tính** từ dữ liệu thật, không viết tay; 1–3 từ; viền, không tô đặc; cố định **trên tên**; không bấm được, không tooltip | ~1 / 5 thẻ | [mkt] | Chuẩn | eBay signal · C; NN/g sneaking · B |
| Tên / giá / thuộc tính **thẳng hàng giữa các thẻ** trong lưới (thẻ không signal vẫn giữ khoảng bù) | — | [mkt] | Chuẩn | eBay item tile · C |

## 6. Thành phần riêng

Lõi dùng ở đây: Combobox · Checkbox · Breadcrumb · Stepper (SL) · Toast · SidePanel (ngăn lọc 390) · FilterChip (`thanh-phan.md`).

**SearchAutocomplete** — ô hiện sẵn + nút gửi; phím theo `thanh-phan §Combobox`, ↑/↓ chép mục đang chọn vào ô; `scrim` nhẹ khi mở ở desktop; 390: gợi ý chỉ là chữ.

**FacetSidebar / FilterSheet** — nhóm thu gọn, số lượng mỗi giá trị, giá = 2 ô + thanh trượt tuỳ chọn. Áp ngay / bằng nút theo kiểu control (16 §4): checkbox cột lọc, chip → ngay; ô giá, sheet nhiều nhóm (390) → "Xem 124 sản phẩm" / "Xong". Nhóm nhiều giá trị (hãng) có **ô gõ tìm**; thứ tự nhóm: toàn cục + sắp → theo ngữ cảnh → ít dùng (eBay · C).

**ProductCard** — ảnh **1:1** · (signal) · tên kẹp 2 dòng (3 dòng ≤ 511), trạng thái đã xem · tình trạng (mới / cũ) · **giá đủ dòng riêng, đậm** (giá gạch tuỳ chọn) · 1–2 thuộc tính nối "·" · sao 16 + số đánh giá · ≤ 5 ô màu · "Được tài trợ" ở **đáy thẻ**. ≤ **2 nút icon** đè ảnh (Lưu trên-phải, ⋯ dưới-phải, vùng 32); ≤ 1 huy hiệu chương trình. Cả thẻ bấm được qua link ở tên (eBay item tile · C).

**LoadMoreHybrid** · **RatingDistribution** (5 thanh sao là nút; "Lọc: 2★ ✕") · **AddToCartConfirmation** (khối nổi không chặn hoặc trang trung gian "Tiếp tục mua" khi khách mua ít món; không tự ẩn).

**PriceBreakdown** — Tạm tính · Giảm giá (−) · Phí giao · Thuế · **Tổng** đậm tabular; phí chưa tính được ghi "Tính ở bước giao hàng", không bỏ trống.

**GuestCheckoutChooser** — 2 khối; "Khách" trên / trái, nút chính; đăng nhập là nút phụ.

**CheckoutReview** — bảng nhãn–giá trị mỗi nhóm (Hàng · Giao tới · Thanh toán) có "Sửa" quay đúng bước, giữ dữ liệu; nút chính ghi số tiền.

**Icon nghiệp vụ** (Lucide; quy tắc dùng → 17): giỏ `shopping-cart` · túi `shopping-bag` · giá `tag` · giảm giá `ticket-percent` · yêu thích `heart` · đánh giá `star` · trả hàng `undo-2` · giao hàng `truck` · thẻ `credit-card` · đơn hàng `clipboard-list` · lọc `list-filter` · cửa hàng `store`.

## 7. Ngoại lệ có điều kiện với lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Huy hiệu: số chỉ cho hàng đợi cần xử lý (qđ 25) | Icon giỏ mang số + tạm tính | Icon là giỏ hàng | NN/g cart feedback · B |
| Toast không nút tự ẩn 5–8 s (qđ 3) | Xác nhận thêm vào giỏ không tự ẩn | Ngay sau thêm vào giỏ | NN/g · B |
| Một nút chính mỗi vùng (qđ 5) | Khối mua có 2 nút ngang hàng khác kiểu (Thêm vào giỏ / Mua ngay) | PDP có mua ngay | qđ 5 cho phép 2 khi ngang hàng · D; đo 27/11 · D (2/2) |
| [mkt]: tìm có thể là icon mở ô | Ô tìm hiện sẵn trong header mọi trang duyệt | Danh mục ≥ vài trăm SKU | Baymard search · B; đo 27/11 · D (5/5) |
| Danh sách dài: phân trang | Tải lai tự tải + "Tải thêm" | PLP công khai, không phải bảng nghiệp vụ | Baymard · B |
| Đánh dấu một phía bắt buộc / không bắt buộc (qđ 22) | Đánh dấu cả hai | Form khách lạ (checkout) | gói mobile dẫn Baymard · B (chưa đọc bài gốc — kiểm trước Ổn định) |

## 8. Lỗi hay gặp

- Bắt tạo tài khoản; "mua không cần tài khoản" là link chữ nhỏ dưới form đăng nhập.
- Autocomplete > 10 mục, có thanh cuộn, chèn thẻ sản phẩm trên điện thoại.
- Thẻ có signal cao hơn thẻ khác → tên / giá lệch hàng; 4 nút đè 4 góc ảnh.
- Tab ngang giấu đánh giá; điểm 5,0 từ 1 đánh giá hiển thị to.
- Đồng hồ "Chỉ còn 2 phút" / "Còn 1 sản phẩm" không gắn dữ liệu thật.

## 9. Chưa kiểm

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Số tải lai 10–30 → 50–100 | Số từ bài 2016; giữ làm mặc định, đo lại khi có dữ liệu sản phẩm |
| Quy định giá / phí tại Việt Nam | Coi giá tổng là luật B (Baymard) + C tham khảo (FTC); chưa tra luật nội địa |
| So sánh, yêu thích, theo dõi đơn | So sánh: cột = sản phẩm, hàng = thuộc tính, "chỉ hiện khác nhau"; theo dõi đơn = StepTracker ngang (E) |
| Đồng hồ đấu giá (chợ) | eBay: ngày → giờ → phút → giây (< 5 phút), đỏ ≤ 59 phút kèm chữ; không đọc từng giây (→ 09) |
| Chợ nhiều người bán (giỏ tách theo người bán, phí giao từng người bán) | Nhóm dòng giỏ theo người bán, mỗi nhóm có phí giao riêng + tổng chung |
| Hàng lọc ngang vs cột trái: chưa có số đo hiệu quả so sánh (chỉ đếm 4 cửa hàng) | Cả hai hợp lệ (§5); danh mục > ~8 nhóm thuộc tính nghiêng về cột trái (E) |
| Số lượng mỗi giá trị lọc (đo 27/11: 1/4) | Giữ luật Baymard (B); thực tế ít làm |
| PDP xếp dọc, không tab ngang (đo 27/11: 1/3 — 1 cửa hàng tab "Mô tả · Thông số", 1 tablist mở ngăn bên) | Giữ luật Baymard (B); tab chỉ chấp nhận khi đánh giá vẫn xếp dọc và tới được bằng neo từ điểm sao |
| "Được tài trợ" ở đáy thẻ (đo 27/11: 1 cửa hàng đặt "AD" góc trên ảnh) | Giữ eBay (C); một quan sát, chưa đủ bác |

## 10. Tham chiếu

- Tài liệu: eBay Playbook · Polaris (resource index / details, index filters, index table) · Baymard (bỏ giỏ, checkout, guest, inline validation, autocomplete, bộ lọc, tải thêm, đánh giá, PDP) · NN/g (cart feedback, product pages, infinite scrolling, search suggestions, sneaking) · WCAG 2.2. URL: `nghien-cuu/tl-goi-nganh.md` §Ecom, `tl-ds-nganh-khach-hang.md` §3.
- Đã chụp đo 27/11 (1440, công khai — `nghien-cuu/do-san-pham-nganh-2711.md`): Thế Giới Di Động (chủ, PLP, PDP 1440 + 390), CellphoneS (PLP, PDP), Tiki (tìm kiếm), IKEA US (chủ, tìm kiếm, PDP), Amazon (chủ). Bị chặn: Shopee, Uniqlo VN, Tiki chủ / PDP, Amazon tìm kiếm.
- Sản phẩm để xem mẫu (chưa chụp đo): cửa hàng mẫu Shopify (Dawn).

## Mục phụ: Admin người bán

Khu quản trị của chính cửa hàng (sản phẩm, đơn, khách, khuyến mãi). Căn cứ: Polaris resource index / details, index filters, index table (bản React lưu trữ) · C — chưa đối chiếu Polaris web components.

- **Danh sách tài nguyên · K1**: header (tiêu đề = tên loại tài nguyên) → view dạng **tab** ("Tất cả" khoá; sửa lọc → "Lưu" / "Lưu thành view mới") · tìm có nhãn cụ thể ("Lọc đơn hàng") · ≤ 2–3 bộ lọc ghim → bảng. Nút tạo góc trên-phải (không có chức năng tạo → bỏ nút); Xuất / Nhập là nút phụ.
- **Bảng** → `thanh-phan §DataTable` + §BulkActionBar; riêng Polaris: phân trang khi > 50 mục, hành động hàng loạt "động từ + danh từ" ("Lưu trữ sản phẩm"), dòng nhóm có checkbox chọn cả nhóm (`th scope="colgroup"`).
- **Chi tiết tài nguyên · K2** (2/3 – 1/3 lõi): trái thông tin định nghĩa đối tượng, phải trạng thái / metadata / tóm tắt; header Back · tiêu đề · Trước / Sau; menu phụ: hành động riêng trang trên, chung dưới.
