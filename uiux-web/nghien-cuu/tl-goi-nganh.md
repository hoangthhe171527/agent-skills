# Tài liệu gói ngành web (nghiên cứu thô)

Người làm: nhánh nghiên cứu "gói ngành" · 2026-11-27 · ~38 trang đọc (Baymard, NN/g, W3C WAI/WCAG 2.2, Moodle Docs, 1EdTech, FTC, EUR-Lex).
Mục đích: nguồn thô để làm sạch thành `references/nganh/<slug>.md` của `uiux-web`, cùng template 10 mục với bộ mobile (`uiux-app-mobile/references/nganh/README.md`).

**Bậc bằng chứng:** A = W3C/WCAG (bắt buộc AA) · B = nghiên cứu có đo (Baymard, NN/g) · C = hướng dẫn / quy định chính thức (Moodle, 1EdTech, FTC, DSA, APG) · D = quy ước ≥ 3 nguồn · E = ý kiến / suy luận.
**Nhánh:** `APP` = Web application (đăng nhập, thao tác) · `MKT` = Marketing site (công khai, SEO, chuyển đổi) · `cả hai`.
Với ecom và đặt chỗ: trang duyệt công khai (trang chủ, danh sách, chi tiết) thuộc `MKT`; giỏ, thanh toán, tài khoản, quản trị thuộc `APP`.

Ghi chú nguồn: nhiều trang Baymard nghiên cứu (research/*) chỉ có số tổng; số chi tiết lấy từ bài blog công khai. Hai bài NN/g gốc trong đề bài (`/articles/ecommerce-ux/`, `/articles/travel-ux/`) trả 404 → thay bằng bài tương đương có ghi URL.

---

## Ecom (cửa hàng + checkout)

### Người dùng & việc chính
1. Tìm món cụ thể bằng ô tìm (gõ, chọn gợi ý, sửa chính tả).
2. Duyệt danh mục rồi thu hẹp bằng bộ lọc / sắp xếp; so sánh vài món.
3. Đánh giá một món trên trang chi tiết (ảnh, giá đủ, biến thể, tồn kho, giao hàng, đánh giá — kể cả đánh giá xấu).
4. Thêm vào giỏ, xem tổng chi phí thật, thanh toán không cần tài khoản.
5. (Người quay lại) theo dõi đơn, đổi trả, mua lại.

Bối cảnh số: tỉ lệ bỏ giỏ trung bình **70,22%** (50 nghiên cứu, 2006–2025); sửa UX checkout có thể tăng chuyển đổi **35,26%** ở site lớn. Lý do bỏ (đã trừ 42% "chỉ xem"): phí phát sinh cao 40% · giao chậm 20% · không tin site với thẻ 19% · bắt tạo tài khoản 18% · checkout dài/phức tạp 17% · lỗi site 17% · chính sách đổi trả 13% · không thấy tổng chi phí trước 12% · thẻ bị từ chối 10% · thiếu phương thức 9%. — https://baymard.com/lists/cart-abandonment-rate

### Trang chủ chốt
**Trang chủ cửa hàng (MKT):** header [logo · **ô tìm hiện sẵn (không chỉ icon)** · tài khoản · giỏ có số + tạm tính] → điều hướng danh mục → hero 1 thông điệp (có nút dừng nếu tự chạy) → lối vào danh mục → khối sản phẩm gợi ý → khối tin cậy (giao, đổi trả, thanh toán) → footer (liên hệ, đổi trả, chính sách).
**Danh sách / kết quả tìm (PLP, MKT):** breadcrumb → tiêu đề + số kết quả ("Kết quả cho '…'" + gợi ý sửa chính tả) → **thanh bộ lọc đã áp (chip xoá từng cái + "Xoá hết")** → bộ lọc (cột trái desktop / sheet trên mobile) + sắp xếp → lưới thẻ → tải thêm (mô hình lai, xem bảng) → footer với tới được.
**Chi tiết sản phẩm (PDP, MKT):** breadcrumb → thư viện ảnh (phóng to, nhiều góc, ảnh dùng thực tế) → tên → điểm + số đánh giá (chạm cuộn tới đánh giá) → **giá đủ** (gồm phí riêng của sản phẩm) → biến thể (không chọn sẵn) → tồn kho / hết hàng **trước** nút → khối mua [Thêm vào giỏ (+ Mua ngay)] → giao hàng (ngày dự kiến, phí, đổi trả) → mô tả (ý chính trước) → thông số → đánh giá (phân bố sao bấm được, lọc, đánh giá xấu dễ tìm) → gợi ý liên quan (ít, thật liên quan). **Không dùng tab ngang cho các khối chính** — xếp dọc.
**Giỏ (APP):** dòng hàng (ảnh, biến thể sửa được, SL, giá) → mã giảm giá **ẩn sau liên kết** → phân tích giá (phí giao, thuế lộ trước) → tổng → nút Thanh toán (thêm nút ở đầu khi giỏ dài).
**Chọn tài khoản (APP):** **"Thanh toán không cần tài khoản" là nút trên cùng, nổi nhất** → Đăng nhập. Tạo tài khoản dời xuống màn xác nhận đơn.
**Thanh toán (APP):** địa chỉ giao (1 ô họ tên; dòng địa chỉ 2 ẩn sau liên kết; tra địa chỉ) → giao hàng + ngày → thanh toán (địa chỉ hoá đơn = địa chỉ giao, mặc định ẩn) → **Xem lại đơn** (món, SL, địa chỉ, phương thức, tổng) → Đặt hàng · <tổng>.
**Xác nhận đơn (APP):** số đơn + trạng thái + ngày giao → mời tạo tài khoản (chỉ mật khẩu).

### Luật kiểm được
| Luật | Số đo / ngưỡng | Nhánh | Bậc | URL |
|---|---|---|---|---|
| Số trường form checkout tối thiểu | Mục tiêu **≤ 8 trường** (TB 2024: 11,3); phần tử form lý tưởng 12–14 (TB 23,48) | APP | B | https://baymard.com/blog/checkout-flow-average-form-fields · https://baymard.com/lists/cart-abandonment-rate |
| Số bước checkout | Đo từ giỏ tới xem lại; TB 5,1 bước. Số trường ảnh hưởng hơn số bước | APP | B | https://baymard.com/blog/checkout-flow-average-form-fields |
| Một ô họ tên | 1 ô "Họ tên"; 89% site tách ô; 42% người thử gõ cả tên vào ô đầu | APP | B | như trên |
| Ẩn "Địa chỉ dòng 2" sau liên kết | 30% người thử dừng lại ở ô này; 75% site không ẩn | APP | B | như trên |
| Ẩn ô mã giảm giá sau liên kết | Không mở sẵn; 35% site mở sẵn → người dùng rời đi tìm mã | APP | B | như trên |
| Địa chỉ hoá đơn = giao, ẩn mặc định | Ẩn hẳn (không tự điền ra form); trừ B2B / quà tặng | APP | B | như trên |
| Tạo tài khoản ở màn xác nhận | Chỉ 1–2 ô mật khẩu; 84% site không làm | APP | B | như trên |
| Guest checkout nổi nhất | Nút (không phải liên kết chữ) có chữ "khách"/"không cần tài khoản", trên cùng bước chọn tài khoản; 47% site sai; 24% người mua Mỹ bỏ giỏ chỉ vì bị bắt tạo tài khoản | APP | B | https://baymard.com/blog/make-guest-checkout-prominent |
| Không lặng lẽ mặc định khách sau tra email | Cho chọn rõ; khách được đi tiếp dù email trùng tài khoản | APP | B | như trên |
| Tổng chi phí lộ trước | Phí giao, thuế, phí khác hiện ở giỏ / PDP; phí phát sinh là lý do bỏ số 1 (40%), không thấy tổng 12% | cả hai | B | https://baymard.com/lists/cart-abandonment-rate |
| Kiểm lỗi tại chỗ đúng lúc | Kiểm khi rời ô (blur) hoặc khi đủ độ dài cố định (mã bưu chính, SĐT, CVV); **không** báo lỗi khi đang gõ; xoá lỗi ngay khi sửa đúng (kiểm mỗi phím); dấu ✓ cho ô đúng. 31% site thiếu kiểm tại chỗ | APP | B | https://baymard.com/blog/inline-form-validation |
| Kiểm tại chỗ không thay trang lỗi khi gửi | Vẫn phải có tổng hợp lỗi khi submit | APP | B/A | như trên · WCAG 3.3.1 |
| Giải thích vì sao cần SĐT | 1 dòng cạnh ô; 39% site không giải thích | APP | B | https://baymard.com/research/checkout-usability |
| Bước xem lại trước khi đặt | Hiện món, SL, địa chỉ, phương thức → xác nhận hoặc sửa (hoặc đơn hủy được trong khung giờ nêu rõ — G164) | APP | **A (3.3.4 AA)** | https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html |
| Gợi ý tìm (autocomplete) số mục | Desktop **≤ 10**, mobile **4–8**; không thanh cuộn trong danh sách (desktop) | MKT | B | https://baymard.com/blog/autocomplete-design |
| Autocomplete: in đậm phần gợi ý thêm | Đậm phần dự đoán, không đậm phần đã gõ (khi gợi ý chỉ nối thêm ký tự); gợi ý phạm vi (danh mục) khác kiểu + thụt lề | MKT | B | như trên · https://www.nngroup.com/articles/site-search-suggestions/ |
| Autocomplete bàn phím | ↑/↓ di chuyển (vòng lặp), Enter gửi, chép mục đang chọn vào ô; tô nền mục active; làm tối nền trang khi mở (desktop) | MKT | B | https://baymard.com/blog/autocomplete-design |
| Mỗi gợi ý phải có kết quả tốt | Không gợi ý từ khoá ra 0 kết quả; chỉ 23% lần người dùng chọn gợi ý nhưng vẫn dùng để soát chính tả | MKT | B | https://www.nngroup.com/articles/site-search-suggestions/ |
| Mobile: gợi ý chỉ là chữ | Không chèn thẻ sản phẩm; bớt nút dính / chat / banner app che danh sách | MKT | B | như trên · Baymard autocomplete |
| Thanh tổng hợp bộ lọc đã áp | Chip từng lọc + xoá; 28% site thiếu (bài khác ghi 32%); 20% không giữ lọc đã áp hiện trong khi duyệt | MKT | B | https://baymard.com/research-articles/how-to-design-applied-filters |
| 5 bộ lọc thiết yếu | Giá (12% thiếu) · Điểm đánh giá (53% thiếu) · Màu (10%) · Cỡ (15%) · Hãng (27%) | MKT | B | https://baymard.com/blog/5-essential-filters |
| Tải danh sách kiểu lai | Tải đầu 10–30 món → tự tải thêm tới 50–100 → nút "Tải thêm" (footer với tới được); không phân trang thuần, không cuộn vô tận thuần | MKT | B | https://baymard.com/blog/external-load-more-vs-pagination-vs-infinite-scrolling (bản đầy đủ: smashingmagazine.com/2016/03/pagination-infinite-scrolling-load-more-buttons) |
| Không cuộn vô tận khi tìm món cụ thể / so sánh | Cuộn vô tận chỉ cho nội dung đồng nhất, không nhiệm vụ; nút Tải thêm hiện "Đã xem 48/1.248" | MKT | B | https://www.nngroup.com/articles/infinite-scrolling-tips/ |
| Về lại danh sách giữ vị trí | Back từ PDP khôi phục chỗ cuộn + lọc | MKT | B | như trên |
| Phân bố sao bấm được để lọc | Thanh phân bố mở sẵn, bấm = lọc; ẩn mặc định chỉ 7% người lọc; 43% site thiếu phân bố | MKT | B | https://baymard.com/blog/user-ratings-distribution-summary |
| Đánh giá xấu dễ tìm | 53% người dùng chủ động tìm đánh giá xấu; 87% site không phản hồi đánh giá xấu | MKT | B | https://baymard.com/blog/respond-to-negative-user-reviews |
| Ẩn điểm TB khi quá ít đánh giá | ≤ 5 đánh giá → không hiện trung bình như số lớn; luôn kèm số lượng đánh giá | MKT | B | https://baymard.com/blog/user-perception-of-product-ratings |
| Đánh giá đã xác thực + thông tin người viết | Nhãn "Đã mua"; tóm tắt đánh giá; sắp xếp/lọc | MKT | B | https://www.nngroup.com/articles/ecommerce-product-pages/ |
| Không tab ngang cho khối chính PDP | Xếp dọc mô tả / thông số / đánh giá (29% site vẫn dùng tab ngang) | MKT | B | https://baymard.com/research/product-page |
| Thông tin như nhau cho mọi biến thể | Cùng trường dữ liệu mọi biến thể; giải thích thuật ngữ / tuỳ chọn | MKT | B | https://www.nngroup.com/articles/ecommerce-product-pages/ |
| Hết hàng / đặt trước báo trước nút | Không để tới giỏ mới biết | MKT | B | như trên |
| Phản hồi thêm vào giỏ không tự ẩn | Huy hiệu số tương phản trên giỏ (+ tạm tính) **và** xác nhận thứ hai không tự biến mất, không modal chặn: ảnh đúng biến thể, tên, giá, SL, tuỳ chọn; không chèn bán thêm | MKT | B | https://www.nngroup.com/articles/cart-feedback/ |
| Kiểu xác nhận theo hành vi | Mua ít món/phiên → trang trung gian (có "Tiếp tục mua"); mua nhiều / so sánh → overlay / banner | MKT | B | như trên |
| Nút thêm sau khi đã thêm | Đổi thành "Thêm nữa" + thông điệp nổi cạnh nút; **không** làm xám, không "Đã thêm ✓" | MKT | B | như trên |
| Không mẫu lừa | Không phí ẩn tới bước cuối (sneaking), không chọn sẵn bảo hiểm, không khan hiếm/đếm ngược giả | cả hai | B/C | https://www.nngroup.com/articles/sneaking/ |

### Thành phần đặc thù
- **SearchAutocomplete** (header): ô hiện sẵn + nút gửi; danh sách ≤ 10 (desktop), gợi ý phạm vi thụt lề, phần dự đoán in đậm, `role="combobox"` + listbox, nền trang tối khi mở.
- **AppliedFilterBar**: chip "Màu: Đen ✕" … + "Xoá hết"; đặt trên lưới (hoặc trên cột lọc); dính khi cuộn trên mobile.
- **FacetSidebar / FilterSheet**: nhóm thu gọn được; chọn nhiều trong nhóm; số lượng mỗi giá trị; giá = 2 ô min/max (+ thanh trượt); desktop áp ngay, mobile áp theo lô với nút "Xem n sản phẩm" (đề xuất — chưa đọc bài batch vs interactive của Baymard).
- **ProductCard (web)**: ảnh (hover đổi ảnh thứ hai), tên, giá đủ, điểm + số đánh giá, ô màu, nhãn "Được tài trợ" khi có.
- **LoadMoreHybrid**: "Đã xem 48 / 1.248" + nút "Tải thêm 48".
- **RatingDistribution**: 5 thanh sao bấm được; "Lọc: 2★ ✕".
- **AddToCartConfirmation**: overlay không modal / banner dính / trang trung gian; không tự ẩn.
- **CartLine, PriceBreakdown, CheckoutReview** (dùng chung với mobile ecom — trỏ tên).
- **GuestCheckoutChooser**: 2 khối; khối "Khách" trên / trái, nút đặc.

### Ngoại lệ có điều kiện so với lõi
| Luật lõi (dự kiến) | Ngoại lệ | Điều kiện | Căn cứ |
|---|---|---|---|
| Huy hiệu điều hướng = chấm, không số | Icon giỏ mang **số** + tạm tính | Icon là giỏ hàng | NN/g cart-feedback (B) |
| 1 nút chính mỗi vùng | Khối mua PDP có 2 nút phân bậc kiểu (đặc vs viền) | Thêm vào giỏ / Mua ngay ngang hàng | quy ước (D) |
| Toast tự ẩn 4–7 s | Xác nhận thêm vào giỏ **không tự ẩn** | Ngay sau thêm vào giỏ | NN/g (B) |
| Tìm kiếm = icon mở ô (MKT) | Ô tìm **hiện sẵn** trong header, mọi trang duyệt | Danh mục lớn (≥ vài trăm SKU) | Baymard search (B) + quy ước (D) |
| Form: chỉ đánh dấu phía thiểu số | Đánh dấu cả bắt buộc và tuỳ chọn | Form khách lạ (checkout) | gói mobile ecom dẫn Baymard (B, chưa đọc lại bài gốc) |
| Gu ít chữ, không câu giải thích dưới ô | 1 dòng giải thích ở ô SĐT / ô nhạy cảm | Checkout khách lạ | Baymard 39% (B) |
| Danh sách dài: phân trang (lõi web-app) | Lai tự tải + "Tải thêm" | PLP công khai, không phải bảng dữ liệu nghiệp vụ | Baymard (B) |
| Xác nhận bằng hộp thoại cho việc tốn tiền | Thay bằng **bước Xem lại** trong luồng; không hộp thoại sau "Đặt hàng" | Đặt hàng | WCAG 3.3.4 cho phép "confirmed" (A) |

### Lỗi hay gặp
- Bắt tạo tài khoản; guest checkout là liên kết chữ nhỏ dưới form đăng nhập.
- Ô mã giảm giá mở sẵn ở giỏ → người dùng rời đi tìm mã.
- Phí giao / thuế chỉ hiện ở bước cuối.
- Tách họ / tên; hiện sẵn dòng địa chỉ 2; form hoá đơn bày sẵn.
- Báo lỗi khi đang gõ; lỗi cũ không biến mất sau khi sửa.
- Autocomplete > 10 mục, có thanh cuộn, chèn thẻ sản phẩm trên mobile.
- Không có thanh lọc đã áp; Back từ PDP về đầu danh sách, mất lọc.
- Cuộn vô tận làm footer (đổi trả, liên hệ) không với tới.
- Tab ngang giấu đánh giá; điểm 5,0 từ 1 đánh giá hiển thị to.
- Nút "Thêm vào giỏ" thành "Đã thêm ✓" xám; popover "Đã thêm" tự biến mất sau 2 s.

---

## LMS / giáo dục

### Người dùng & việc chính
**Học viên:** 1) xem việc sắp tới hạn / quá hạn trên bảng điều khiển; 2) vào khoá → học tiếp bài đang dở; 3) nộp bài tập (nháp → nộp chính thức) và làm bài kiểm tra có giờ; 4) xem điểm + phản hồi; 5) theo dõi tiến độ hoàn thành khoá.
**Giảng viên:** 1) dựng khoá (phần, hoạt động, điều kiện hoàn thành, hạn); 2) chấm bài (xem bài, chú thích, điểm, phản hồi, sang người tiếp); 3) sổ điểm (lưới học viên × mục điểm, nhập/ghi đè hàng loạt); 4) theo dõi hoàn thành, ghi đè hoàn thành; 5) gắn công cụ ngoài (LTI).

### Trang chủ chốt
**Bảng điều khiển học viên (APP):** Timeline việc theo hạn (quá hạn tối đa 2 tuần trước; mỗi khoá 5 mục + "Xem thêm hoạt động"; nút làm ngay trên mục, vd "Làm bài kiểm tra") → Khoá đang học (thẻ + % tiến độ + "Học tiếp") → Lịch / sự kiện. — https://docs.moodle.org/en/Timeline_block
**Trang khoá (APP):** đầu khoá (tên, % hoàn thành, nút "Học tiếp") → mục lục phần (thu gọn được) → mỗi hoạt động: icon loại + tên + **điều kiện hoàn thành ("Cần làm": xem / đạt điểm / tự đánh dấu)** + trạng thái + hạn → khoá/mở theo điều kiện truy cập (mục bị khoá nói rõ điều kiện). — https://docs.moodle.org/en/Activity_completion
**Trình học bài (APP):** breadcrumb khoá › phần › bài → nội dung (video có phụ đề + bản ghi tương tác) → "Đánh dấu hoàn thành" (khi thủ công) → bài trước / bài sau → mục lục khoá ở cột bên (thu gọn).
**Bài tập — học viên (APP):** đề + tệp kèm → **hạn nộp + thời gian còn lại** → trạng thái nộp / trạng thái chấm → "Thêm bài nộp" (văn bản / tệp) → lưu nháp → "Nộp bài" (xác nhận: sau khi nộp không sửa được) → khối phản hồi (điểm, nhận xét, tệp phản hồi). — https://docs.moodle.org/en/Assignment_activity
**Làm bài kiểm tra (APP):** đầu [tên · đồng hồ đếm ngược ẩn được] → câu hỏi (n câu/trang) → bảng điều hướng câu (đã làm / chưa / gắn cờ; tự do hoặc tuần tự) → "Kết thúc lượt làm" → **trang tóm tắt lượt (câu chưa trả lời)** → "Nộp tất cả và kết thúc" (xác nhận). — https://docs.moodle.org/en/Quiz_settings
**Xem lại kết quả (APP):** điểm / tối đa → đúng-sai từng câu, đáp án, phản hồi — theo mốc cho phép (trong lượt · ngay sau ≤ 2 phút · sau đó khi bài còn mở · sau khi đóng).
**Chấm bài — giảng viên (APP):** khung chia đôi kéo được [bài nộp + công cụ chú thích | điểm (hoặc rubric) + phản hồi] → "Lưu" · "Lưu và sang người tiếp".
**Sổ điểm (APP):** lưới hàng = học viên, cột = mục điểm nhóm theo hạng mục; bật sửa → nhập trực tiếp → "Lưu thay đổi"; ô bị ghi đè có icon; cột thu gọn được ("+"); tìm theo tên/email/mã/nhóm; lọc nhóm; mỗi trang 20 / 100 / Tất cả. — https://docs.moodle.org/en/Grader_report

### Luật kiểm được
| Luật | Số đo / ngưỡng | Nhánh | Bậc | URL |
|---|---|---|---|---|
| Phụ đề video ghi sẵn | Mọi video có tiếng: phụ đề (lời + âm thanh phi lời) — SC 1.2.2 (A) | cả hai | A | https://www.w3.org/WAI/media/av/ · https://www.w3.org/TR/WCAG22/ |
| Phụ đề trực tiếp | Lớp học trực tuyến / livestream: phụ đề live — SC 1.2.4 (AA) | APP | A | như trên |
| Mô tả âm thanh | Video có thông tin chỉ thấy bằng mắt (slide, biểu đồ, chữ trên màn): mô tả âm thanh — SC 1.2.5 (AA); bản ghi mô tả (descriptive transcript) là phương án cho người vừa điếc vừa mù | cả hai | A | https://www.w3.org/WAI/media/av/ |
| Bản ghi cho audio/video-only | Podcast bài giảng: bản ghi văn bản — SC 1.2.1 (A) | cả hai | A | như trên |
| Trình phát hỗ trợ trợ năng | Điều khiển bằng bàn phím, bật/tắt phụ đề, bản ghi tương tác; âm thanh tự phát > 3 s phải dừng được (1.4.2 A) | cả hai | A/C | như trên |
| Giới hạn thời gian bài kiểm tra | Cho phép giảng viên (bên thứ ba) gia hạn theo người / nhóm (vd gấp đôi giờ) — đáp ứng 2.2.1 qua ngoại lệ "essential"; nếu không phải essential: tắt / chỉnh ×10 / gia hạn có cảnh báo ≥ 20 s | APP | A | https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html |
| Đồng hồ đếm ngược | Ẩn được; tự hiện lại khi còn < 100 s | APP | C | https://docs.moodle.org/en/Quiz_settings |
| Hết giờ: hành vi nói trước | Một trong: tự nộp (mặc định) · thời gian ân hạn chỉ cho nộp · không nộp kịp không tính — nêu rõ trên trang bắt đầu | APP | C | như trên |
| Nộp bài kiểm tra / bài tập = xem lại + xác nhận | Trang tóm tắt câu chưa làm trước khi nộp; xác nhận nộp chính thức (G98, G168) | APP | **A (3.3.4 AA — gồm "submit user test responses")** | https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html |
| Nháp vs nộp chính thức tách bạch | Hai trạng thái nhìn thấy được; nói rõ "sau khi nộp không sửa được" khi đúng vậy | APP | C | https://docs.moodle.org/en/Assignment_activity |
| Điều hướng câu hỏi theo chế độ | Tự do: bảng điều hướng nhảy câu; Tuần tự: ẩn quay lại, báo trước "không quay lại được" | APP | C | https://docs.moodle.org/en/Quiz_settings |
| Mốc xem lại kết quả | Hiển thị theo 4 mốc (trong lượt / ≤ 2 phút sau / khi còn mở / sau đóng); nói cho học viên biết khi nào xem được đáp án | APP | C | như trên |
| Điều kiện hoàn thành hiện cho học viên | Mỗi hoạt động hiện "Cần làm" (xem / đạt điểm / tự đánh dấu) + trạng thái | APP | C | https://docs.moodle.org/en/Activity_completion |
| Mục bị khoá nói điều kiện | Không ẩn im lặng nếu học viên cần biết lối mở; Timeline chỉ hiện việc học viên đang truy cập được | APP | C/E | https://docs.moodle.org/en/Timeline_block |
| Sổ điểm: sửa tại chỗ có lưu tường minh | Chế độ sửa → "Lưu thay đổi"; ô ghi đè có dấu; Ctrl+mũi tên đi giữa ô ở chế độ nhập hàng loạt | APP | C | https://docs.moodle.org/en/Grader_report |
| Sổ điểm: mỗi trang 20 / 100 / Tất cả, nhớ lựa chọn | "Tất cả" tối đa 5.000 rồi phân trang | APP | C | như trên |
| Điểm từ công cụ ngoài ghi rõ nguồn | Cột tạo qua LTI AGS gắn với hoạt động — hiện nhãn công cụ nguồn | APP | C/E | https://www.1edtech.org/standards/lti |
| Chọn nội dung từ công cụ ngoài | Deep Linking: giảng viên mở công cụ → chọn nội dung → quay về khoá với liên kết đã tạo (không dán URL tay) | APP | C | như trên |
| Phản hồi nhóm theo ngưỡng điểm | Phản hồi tổng theo khoảng % (biên 0% và 100% tự đặt) | APP | C | https://docs.moodle.org/en/Quiz_settings |
| Hết phiên khi đang làm bài | Cảnh báo trước khi hết phiên + gia hạn 1 thao tác (≥ 20 s); không mất câu trả lời | APP | A | https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html |

### Thành phần đặc thù
- **DeadlineTimeline**: nhóm theo hạn (Quá hạn · 7 ngày tới · 30 ngày · Sau đó — nhóm là đề xuất, trang Moodle không mô tả), mỗi mục: icon loại · tên · khoá · hạn · nút làm ngay.
- **CourseOutline**: phần thu gọn; hoạt động có CompletionBadge + điều kiện + hạn.
- **CompletionBadge**: Chưa xong / Xong / Xong nhưng chưa đạt / Đã ghi đè; nút "Đánh dấu hoàn thành" khi thủ công.
- **CourseProgress**: thanh % + "x/y hoạt động"; nút "Học tiếp" về đúng bài dở.
- **LessonPlayer**: video + phụ đề + bản ghi tương tác (chạy theo, bấm câu để tua) + nút bài trước/sau.
- **QuizTimer**: đếm ngược ẩn được, hiện lại < 100 s, thông báo cho trình đọc màn hình ở mốc (vd 5 phút, 1 phút) qua `aria-live` lịch sự (đề xuất E — chống đọc mỗi giây).
- **QuestionNavigator**: lưới ô số câu (đã trả lời / chưa / gắn cờ / đang xem); khoá ở chế độ tuần tự.
- **AttemptSummary**: bảng câu + trạng thái trước khi nộp.
- **SubmissionStatusCard**: trạng thái nộp · trạng thái chấm · hạn · thời gian còn lại · lần sửa cuối.
- **GraderSplitView**: bài nộp + chú thích | điểm/rubric + phản hồi; "Lưu và sang người tiếp".
- **Gradebook grid**: dùng DataGrid lõi ERP (cột dính tên học viên, cột thu gọn, ô ghi đè) — trỏ tên.
- **RubricGrid**: tiêu chí × mức, bấm chọn ô, tổng tự cộng.

### Ngoại lệ có điều kiện so với lõi
| Luật lõi | Ngoại lệ | Điều kiện | Căn cứ |
|---|---|---|---|
| Không đếm ngược gây áp lực | Có đồng hồ đếm ngược | Bài kiểm tra có giới hạn giờ; ẩn được; giảng viên gia hạn được theo người | Moodle (C) + 2.2.1 essential (A) |
| Back luôn quay lại được | Chế độ tuần tự **khoá** quay lại câu trước | Giảng viên chọn "Tuần tự"; báo trước khi bắt đầu | Moodle (C) |
| Tự lưu, không nút Lưu (lõi web-app nhiều nơi) | Bài tập có **Nộp** tường minh tách nháp | Bài có hạn + chấm điểm | 3.3.4 (A) |
| Ẩn thông tin chưa dùng được | Hiện đáp án / điểm **theo mốc** cấu hình, không theo quyền xem | Bài kiểm tra | Moodle (C) |
| Bảng dữ liệu: lưu từng ô | Sổ điểm: chế độ sửa + lưu theo lô | Nhập điểm hàng loạt | Moodle (C) |

### Lỗi hay gặp
- Video bài giảng không phụ đề / phụ đề tự động không soát; slide chỉ có trong hình.
- Đồng hồ không ẩn được, hoặc hết giờ mất bài không báo trước hành vi.
- Không có trang tóm tắt câu chưa làm trước khi nộp.
- Nút "Lưu nháp" và "Nộp" giống nhau; không nói rõ nộp là cuối cùng.
- Hoạt động không ghi điều kiện hoàn thành → học viên không biết vì sao chưa "xong".
- Nội dung LTI mở trong iframe mất ngữ cảnh khoá (không breadcrumb / không lối về).
- Sổ điểm mất cột tên khi cuộn ngang; sửa ô lưu ngầm không biết đã lưu chưa.

---

## Đặt chỗ / du lịch (lưu trú, tour, vé)

### Người dùng & việc chính
1. Nhập nơi đến + ngày + số khách vào ô đặt chỗ ngay trang chủ.
2. Lọc / so sánh kết quả theo giá tổng, vị trí (bản đồ), đánh giá, tiện ích ngành.
3. Xem chi tiết: ảnh, vị trí trong bối cảnh, giá tổng, chính sách huỷ, thông tin bắt buộc (giờ, điểm hẹn, giới hạn).
4. Chọn hạng phòng / suất / ghế (thường có giữ chỗ có giờ).
5. Đặt + thanh toán, nhận xác nhận; sửa / huỷ trong thời hạn.

### Trang chủ chốt
**Trang chủ (MKT):** **ô đặt chỗ là nội dung chính, trên màn đầu** [nơi đến (gợi ý) · ngày nhận–trả (lịch 2 tháng) · khách/phòng · nút Tìm nổi] → ưu đãi / điểm đến → tin cậy → footer. 99% người thử tìm ô này ngay khi vào; 30% site không đặt nó làm nội dung chính; 78% người thử một site thấy ô nằm dưới màn đầu.
**Kết quả (MKT):** ô tìm thu gọn sửa được → hàng lọc / sắp xếp + bật bản đồ → danh sách thẻ (ảnh, tên, vị trí, điểm + số đánh giá, **giá tổng gồm phí bắt buộc**, huỷ miễn phí tới …) ↔ bản đồ đồng bộ.
**Chi tiết lưu trú / tour (MKT):** ảnh → tên, điểm (liên kết tới đánh giá bên thứ ba nếu có) → vị trí trên bản đồ + khoảng cách tới điểm quan tâm → chọn ngày / khách (giữ từ tìm kiếm) → bảng hạng phòng / suất (giá tổng mỗi lựa chọn, chính sách huỷ, giường) → tiện ích → chính sách (nhận/trả phòng, huỷ) → đánh giá.
Tour: thời lượng + giờ bắt đầu → điểm hẹn (bản đồ) → yêu cầu / giới hạn (tuổi, cân nặng, thể lực) → mô tả đầy đủ → chính sách huỷ.
**Đặt chỗ / thanh toán (APP):** tóm tắt chuyến dính bên (ngày, khách, phòng, giá tổng chia dòng) → thông tin khách → thanh toán → **xem lại + điều khoản huỷ** → Đặt · <tổng>. Có giữ chỗ: đồng hồ giữ + gia hạn.
**Xác nhận / quản lý đặt chỗ (APP):** mã đặt chỗ → ngày giờ (múi giờ địa phương nơi đến, ghi rõ) → địa chỉ + bản đồ → huỷ / sửa (hạn huỷ miễn phí nêu bằng ngày giờ cụ thể).

### Luật kiểm được
| Luật | Số đo / ngưỡng | Nhánh | Bậc | URL |
|---|---|---|---|---|
| Ô đặt chỗ là nội dung chính trang chủ | Trên màn đầu, rộng, tương phản, nút Tìm nổi; 30% site sai (benchmark 2026: 25%) | MKT | B | https://baymard.com/research-articles/travel-site-ux-best-practices · https://baymard.com/blog/travel-accommodations-ux-benchmark-2026 |
| Lọc đặc thù ngành | ≥ 5–10 loại lọc; khách sạn: hạng sao, cỡ giường, loại phòng, tiện ích (hồ bơi, nhà hàng, đỗ xe miễn phí); nhà thuê: số phòng ngủ/tắm, đỗ xe, điều hoà; tour: thời lượng, hợp gia đình, gồm bữa trưa, độ khó, tuổi. 40% site thiếu | MKT | B | https://baymard.com/research-articles/travel-site-ux-best-practices |
| Giá + ảnh ngay trên danh sách | Không bắt mở chi tiết để biết giá | MKT | B | như trên |
| Bản đồ trên trang chi tiết | Luôn có điểm hẹn / vị trí + khoảng cách tới nơi ở / điểm quan tâm; 57% site không luôn có | MKT | B | như trên |
| Thông tin tour bắt buộc | Thời lượng, giờ bắt đầu, điểm hẹn, giới hạn, mô tả đủ, **chính sách huỷ**; tới 83% site thiếu | MKT | B | như trên |
| Liên kết đánh giá bên thứ ba | Điểm tổng hợp (Google, Tripadvisor…) bấm được tới đánh giá gốc; 85% site không | MKT | B | như trên |
| Lịch chọn khoảng ngày | 2 tháng cạnh nhau; tô khoảng đã chọn; ngày đi / về khác màu; vị trí lưới **không nhảy** khi chọn; vô hiệu ngày quá khứ và cặp phi lý (về trước đi); đánh dấu "Hôm nay" | cả hai | B | https://www.nngroup.com/articles/date-input/ |
| Luôn cho gõ ngày | Chấp nhận dấu - / . khoảng trắng, có/không số 0 đầu; ngày sai rõ → báo + gợi ý, không đoán; tên tháng viết chữ cho khách quốc tế | cả hai | B | như trên |
| Ít ngày khả dụng → danh sách | Liệt kê ngày còn chỗ thay lịch khi ≤ 10 ngày | cả hai | B | như trên |
| So sánh giá theo ngày trên 1 màn | Lưới / lịch giá cho nhiều ngày + hạng phòng trên cùng màn để thử "nếu thì" | MKT | B (định tính) | https://www.nngroup.com/articles/progressive-disclosure/ |
| Giá tổng gồm phí bắt buộc, nổi hơn giá khác | Mọi nơi hiện giá: tổng gồm phí bắt buộc (trừ thuế nhà nước, tuỳ chọn thêm); không nhãn mơ hồ "phí dịch vụ"; áp dụng lưu trú ngắn hạn + vé sự kiện ở Mỹ từ 12/05/2025 | cả hai | C (quy định FTC) | https://www.ftc.gov/business-guidance/resources/rule-unfair-or-deceptive-fees-frequently-asked-questions |
| Không phí ẩn tới bước cuối | Hidden costs là mẫu lừa phổ biến nhất ở đặt chỗ du lịch | cả hai | B | https://www.nngroup.com/articles/sneaking/ |
| Đồng hồ giữ chỗ | Giữ chỗ ngắn (vd 2 phút) được coi "essential"; nhưng nên đưa mọi bước có thể ra ngoài giai đoạn có giờ, hoặc cảnh báo + nút "Gia hạn" dùng nhiều lần | APP | A | https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html |
| Xem lại trước khi đặt, hoặc huỷ được trong khung giờ | 3.3.4: xem lại/sửa trước khi chốt (G98) **hoặc** nêu khung thời gian huỷ/sửa (G164) | APP | A | https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html |
| Múi giờ ghi theo thành phố | "Hà Nội (GMT+7)", không chỉ "GMT+7"; tự phát hiện + cho đổi; sắp theo tên thành phố; ô tìm trong danh sách; offset cập nhật theo giờ mùa hè | APP | B | https://www.nngroup.com/articles/time-zone-selectors/ |
| Không bắt nhập lại thông tin đã cho | Thông tin khách / hành khách đã nhập trong phiên tự điền hoặc chọn lại — 3.3.7 (A) | APP | A | https://www.w3.org/TR/WCAG22/#redundant-entry |

### Thành phần đặc thù
- **BookingSearchBar**: nơi đến (combobox gợi ý) · DateRangePicker · GuestRoomPicker (stepper người lớn / trẻ em + tuổi trẻ / phòng) · nút Tìm; bản thu gọn dính trên trang kết quả.
- **DateRangePicker (web)**: 2 tháng cạnh nhau (desktop), 1 tháng cuộn dọc (mobile); ô gõ tay song song; giá theo ngày tuỳ chọn; ngày hết chỗ gạch + `aria-disabled`; nhãn "Hôm nay".
- **ResultsMapSplit**: danh sách ↔ bản đồ đồng bộ (hover thẻ = nổi ghim); "Tìm trong vùng này".
- **PriceTotalLine**: "Tổng 3 đêm `4.350.000đ` · gồm phí" + mở chi tiết (giá phòng × đêm, phí, thuế).
- **RoomRateTable**: hàng = hạng phòng / gói giá; cột: giường, sức chứa, chính sách huỷ, giá tổng, chọn SL.
- **CancellationPolicyBadge**: "Huỷ miễn phí đến 18:00 12/12 (giờ Hà Nội)" — mốc tuyệt đối.
- **HoldTimer**: còn mm:ss + "Gia hạn"; cảnh báo trước khi hết.
- **TripSummaryAside**: dính cột phải ở checkout.

### Ngoại lệ có điều kiện so với lõi
| Luật lõi | Ngoại lệ | Điều kiện | Căn cứ |
|---|---|---|---|
| Hero marketing chiếm màn đầu (MKT) | Ô đặt chỗ thay hero làm khối chính | Site đặt chỗ / OTA / chuỗi khách sạn | Baymard 99% (B) |
| Không đồng hồ đếm ngược | Đồng hồ giữ chỗ | Chỗ thật bị khoá cho người khác; có gia hạn hoặc tối thiểu bước trong giai đoạn giữ | 2.2.1 (A) |
| Giá hiển thị gọn 1 số | Giá phải là **tổng** + có lối mở chi tiết; tổng nổi hơn giá/đêm | Lưu trú, vé | FTC (C) |
| Date picker 1 tháng | 2 tháng cạnh nhau | Chọn khoảng ngày trên desktop | NN/g (B) |

### Lỗi hay gặp
- Ô tìm đặt chỗ dưới hero / băng chuyền, phải cuộn mới thấy.
- Giá/đêm trên danh sách, tới bước cuối mới cộng phí dọn dẹp, phí dịch vụ.
- Lịch nhảy vị trí sau khi chọn ngày đi → bấm nhầm ngày về.
- Không có lọc cỡ giường / tiện ích; chỉ lọc giá + sao.
- Chi tiết tour không có điểm hẹn trên bản đồ, không chính sách huỷ.
- Giờ hiển thị không ghi múi giờ; "huỷ miễn phí 24 giờ trước" không có mốc cụ thể.
- Đồng hồ giữ chỗ hết giờ giữa lúc nhập thẻ, mất dữ liệu đã nhập.

---

## Fintech / ngân hàng (tiền của chính người dùng)

### Người dùng & việc chính
1. Xem nhanh số dư / giá trị tổng (việc phổ biến nhất ở app đầu tư, nghiên cứu Vanguard).
2. Chuyển tiền / thanh toán / nạp – góp tiền.
3. Xem, lọc, tìm giao dịch; tải sao kê / chứng từ thuế.
4. Mua bán tài sản (đầu tư), đặt lệnh.
5. Quản lý bảo mật: đăng nhập, xác thực, thiết bị, hạn mức.

### Trang chủ chốt
**Tổng quan (APP):** số dư tổng + từng tài khoản (ngay khi mở) → hiệu suất tổng (đầu tư) → việc nhanh (Chuyển · Nạp · Thanh toán) → giao dịch gần đây → thông báo cần xử lý. Bấm tài khoản → danh mục nắm giữ (số dư, lãi/lỗ chưa thực hiện) → bật "Chi tiết" mở bảng sắp xếp được, cuộn ngang. — https://www.nngroup.com/articles/vanguard-mobile-app/
**Chuyển tiền (APP):** người nhận (chọn đã lưu / nhập mới) → số tiền (**số dư khả dụng / hạn mức hiện cạnh ô**) → nội dung → phí + thời gian đến → **Xem lại** (người nhận, số TK, ngân hàng, số tiền bằng số, phí, tổng trừ) → xác thực → kết quả (mã giao dịch, trạng thái, huỷ được tới … nếu có).
**Giao dịch (APP):** lọc (khoảng ngày, loại, số tiền, tài khoản) + tìm → bảng (ngày · mô tả · số tiền căn phải, ± có dấu và chữ, không chỉ màu) → chi tiết giao dịch.
**Đặt lệnh (APP):** loại lệnh → khối lượng / giá → ước tính tổng + phí → cảnh báo bối cảnh (vd ngoài giờ giao dịch) → xem lại → xác nhận.
**Trang công khai (MKT):** mô hình kinh doanh / phí rõ ràng, thông tin pháp lý, bảo hiểm tiền gửi / giấy phép, thông tin công ty minh bạch.

### Luật kiểm được
| Luật | Số đo / ngưỡng | Nhánh | Bậc | URL |
|---|---|---|---|---|
| Giao dịch tài chính: đảo ngược được / kiểm lỗi / xem lại | Ít nhất một trong ba; thực tế ngân hàng: **xem lại + xác nhận** (G98) và/hoặc khung huỷ (G164) và/hoặc ô tick cạnh nút gửi (G155) | APP | **A (3.3.4 AA)** | https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html |
| Không bắt xác nhận mọi lần lưu | 3.3.4 không yêu cầu xác nhận cho mọi thao tác lưu → chỉ việc tốn tiền / không đảo ngược | APP | A + B | như trên · https://www.nngroup.com/articles/confirmation-dialog/ |
| Cảnh báo bối cảnh rủi ro trước khi chốt | Vd lệnh ngoài giờ: cảnh báo rủi ro + cho huỷ hoặc xác nhận | APP | A (ví dụ của 3.3.4) | như trên |
| Hộp xác nhận nói rõ hậu quả | Nhắc lại yêu cầu kèm chi tiết (người nhận, số tiền); nút mang động từ kết quả ("Chuyển 5.000.000đ" / "Quay lại sửa"), **không Yes/No/OK**; không đặt mặc định vào nút đồng ý | APP | B | https://www.nngroup.com/articles/confirmation-dialog/ |
| Ma sát mạnh chỉ cho việc hiếm, nguy hiểm | Gõ lại chữ / người thứ hai duyệt — chỉ cho thao tác hiếm (đóng tài khoản, xoá người thụ hưởng hàng loạt) | APP | B | như trên |
| Ưu tiên hoàn tác | Có "Hoàn tác" thì dùng thay hộp xác nhận (vd xoá người nhận đã lưu); G99 khôi phục dữ liệu đã xoá | APP | B + A | như trên · 3.3.4 Situation B |
| Chặn số tiền không hợp lệ từ đầu | Hiện số dư / hạn mức **trước** khi nhập; giới hạn tối đa = khả dụng; báo lỗi cạnh ô khi rời ô, nêu cách sửa | APP | B | https://www.nngroup.com/articles/4-principles-reduce-cognitive-load/ |
| Phí lộ trước khi xác nhận | Phí, tỉ giá, tổng trừ hiện trước bước xác thực; phí ẩn = mẫu lừa | cả hai | B | https://www.nngroup.com/articles/sneaking/ |
| Số dư thấy ngay ở tổng quan | Số dư tổng + từng tài khoản ở màn đầu; chi tiết theo lớp (progressive disclosure) | APP | B (case study) | https://www.nngroup.com/articles/vanguard-mobile-app/ |
| Hết phiên có cảnh báo | Cảnh báo trước hết phiên, ≥ 20 s để gia hạn bằng 1 thao tác (hoặc tắt / chỉnh ×10); không mất dữ liệu form đang nhập | APP | A (2.2.1) | https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html |
| Xác thực không thử thách nhận thức | Cho dán mật khẩu / OTP, cho trình quản lý mật khẩu; không bắt nhớ / chép tay chuỗi — 3.3.8 (AA) | APP | A | https://www.w3.org/TR/WCAG22/#accessible-authentication-minimum |
| Không bắt nhập lại | Người thụ hưởng, thông tin đã nhập trong luồng tự điền / chọn — 3.3.7 (A) | APP | A | https://www.w3.org/TR/WCAG22/#redundant-entry |
| Số tiền căn phải + chữ số đều | Cột tiền căn phải, `font-variant-numeric: tabular-nums`, tiêu đề cột theo căn của dữ liệu | APP | D (Primer, Spectrum, EUI) | https://primer.style/product/components/data-table/guidelines · https://spectrum.adobe.com/page/table |
| Âm/dương không chỉ bằng màu | Dấu "−" / "+" hoặc chữ "Chi/Thu" kèm màu — 1.4.1 (A) | APP | A | https://www.w3.org/TR/WCAG22/#use-of-color |
| Minh bạch mô hình kinh doanh (trang công khai) | Nói rõ kiếm tiền thế nào, phí gì; giấu → mất tin | MKT | B | https://www.nngroup.com/articles/113-design-guidelines-homepage-usability/ |
| Thông tin tài chính tóm tắt, thừa nhận rủi ro | Tóm tắt ngắn đơn giản; nêu cả khó khăn tăng tin cậy | MKT | B | https://media.nngroup.com/media/reports/free/Investor_Relations_on_Corporate_Websites_3rd_Edition.pdf |

### Thành phần đặc thù
- **BalanceHeader**: số dư khả dụng + số dư sổ sách; nút ẩn/hiện số (che `••••`), giữ trạng thái theo phiên.
- **AmountInput**: đơn vị tiền cố định, phân cách nghìn khi rời ô, "Khả dụng: `12.500.000đ`" + nút "Tối đa"; lỗi vượt hạn mức cạnh ô.
- **RecipientPicker**: đã lưu / gần đây / nhập mới; tra tên chủ tài khoản trả về để người dùng đối chiếu trước khi chuyển.
- **TransferReview**: bảng đối chiếu nhãn–giá trị; số tiền bằng số + (tuỳ chọn) bằng chữ; phí; tổng trừ; nút động từ + số tiền.
- **StepUpAuth**: OTP 1 ô dán được (`autocomplete="one-time-code"`), passkey; đếm ngược gửi lại.
- **TransactionTable**: lọc + tìm; tiền căn phải, tabular; trạng thái (Đang xử lý · Thành công · Thất bại · Đã hoàn) bằng chữ + icon.
- **ReceiptView**: mã giao dịch, thời điểm, trạng thái, tải PDF / chia sẻ.
- **RiskNotice**: cảnh báo bối cảnh (ngoài giờ, người nhận mới, số tiền lớn bất thường) — xem `Chỗ chưa chắc` về ngưỡng.

### Ngoại lệ có điều kiện so với lõi
| Luật lõi | Ngoại lệ | Điều kiện | Căn cứ |
|---|---|---|---|
| Hạn chế hộp xác nhận / bước thừa | **Bắt buộc** bước xem lại (hoặc huỷ trong khung giờ) | Chuyển tiền, thanh toán, đặt lệnh, ký cam kết | 3.3.4 (A) |
| Toast tự ẩn báo thành công | Màn / khối kết quả cố định có mã giao dịch | Giao dịch tiền | 3.3.4 G199 (khuyến nghị) + quy ước (D) |
| Rút gọn số lớn (12,5tr) | Số tiền **đầy đủ** mọi nơi trong luồng giao dịch | Số tiền giao dịch / số dư | gói mobile fintech + memory người dùng (E) — hợp 3.3.4 "checked" |
| Gõ lại để xác nhận = quá nặng | Cho phép | Việc hiếm + nghiêm trọng (đóng TK, xoá hàng loạt) | NN/g (B) |

### Lỗi hay gặp
- Chỉ báo lỗi "không đủ số dư" sau khi bấm Chuyển.
- Hộp "Bạn có chắc?" với Có / Không; nút xác nhận đặt sẵn focus.
- Xác nhận mọi thao tác nhỏ → người dùng bấm qua theo thói quen.
- Phí / tỉ giá chỉ hiện ở biên lai.
- Hết phiên không cảnh báo, mất form chuyển tiền đang nhập.
- Ô OTP chia 6 ô không dán được; chặn dán mật khẩu.
- Tiền âm chỉ khác màu đỏ; cột tiền căn trái, chữ số không đều.

---

## Mạng xã hội / cộng đồng

### Người dùng & việc chính
1. Lướt bảng tin (không nhiệm vụ cụ thể) và tương tác (thích, bình luận, chia sẻ, lưu).
2. Đăng bài / bình luận / trả lời.
3. Xem thông báo về việc liên quan tới mình; chỉnh loại thông báo.
4. Theo dõi người / nhóm / chủ đề; xem hồ sơ.
5. Báo cáo nội dung, chặn / ẩn; (quản trị viên) kiểm duyệt và xử lý khiếu nại.

### Trang chủ chốt
**Bảng tin (APP):** ô soạn bài (thu gọn) → viên "Có n bài mới" (không chèn tự động) → feed bài (`role="feed"`, mỗi bài `article`) → chỉ báo đang tải → lối tắt qua feed tới cột bên / footer.
**Bài + bình luận (APP):** tác giả + thời gian → nội dung / media (phụ đề cho video) → số tương tác (gộp, làm tròn) → hành động → bình luận (sắp xếp: phù hợp / mới nhất; luồng trả lời) → ô bình luận.
**Thông báo (APP):** nhóm theo thời gian; gộp sự kiện giống nhau ("An, Bình và 23 người khác thích bài của bạn"); chưa đọc nổi; lối "Cài đặt thông báo".
**Cài đặt thông báo (APP):** bật/tắt theo loại × kênh (trong app · email · đẩy); tắt nhanh; mặc định hợp lý.
**Báo cáo / kiểm duyệt (APP):** từ menu "…" của bài: Báo cáo → lý do → chi tiết → gửi → biên nhận; người bị gỡ nhận **lý do cụ thể** + lối khiếu nại. Quản trị: hàng đợi báo cáo (nội dung · lý do · số báo cáo · lịch sử người đăng) → quyết định → lý do gửi người dùng.
**Trang cộng đồng công khai (MKT):** mô tả cộng đồng, quy tắc, số thành viên (chỉ khi đủ lớn), bài nổi bật đọc được không cần đăng nhập (nếu cho phép).

### Luật kiểm được
| Luật | Số đo / ngưỡng | Nhánh | Bậc | URL |
|---|---|---|---|---|
| Cuộn vô tận chỉ cho feed đồng nhất | Feed lướt: được; tìm kiếm / danh sách cần tìm món: không | APP | B | https://www.nngroup.com/articles/infinite-scrolling-tips/ |
| Feed có ngữ nghĩa ARIA | `role="feed"` + mỗi bài `role="article"` có `aria-labelledby`; `aria-posinset` / `aria-setsize` (−1 nếu chưa biết tổng); `aria-busy="true"` khi đang thêm bài | APP | C (APG) | https://www.w3.org/WAI/ARIA/apg/patterns/feed/ |
| Phím đi qua feed | PageDown/PageUp giữa bài; Ctrl+End / Ctrl+Home ra sau / trước feed; ghi tài liệu phím vì chưa có quy ước | APP | C | như trên |
| Footer / cột bên với tới được | Có "Tải thêm" hoặc đưa liên kết footer vào cột bên khi feed vô tận | APP | B | https://www.nngroup.com/articles/infinite-scrolling-tips/ |
| Giữ vị trí khi quay lại | Back từ bài / hồ sơ trả về đúng chỗ đang lướt | APP | B | như trên |
| Chỉ báo đang tải cuối danh sách | Có spinner / khung xương ở cuối, tránh "ảo giác hết" | APP | B | như trên |
| Không tự chèn / tự cập nhật nội dung đang đọc | Nội dung tự cập nhật > 5 s phải dừng/ẩn/điều khiển được → dùng viên "Có n bài mới" bấm để nạp | APP | A (2.2.2 A) | https://www.w3.org/TR/WCAG22/#pause-stop-hide |
| Âm thanh tự phát | Video tự phát mặc định tắt tiếng; tiếng > 3 s phải dừng / chỉnh được (1.4.2 A) | APP | A | https://www.w3.org/TR/WCAG22/#audio-control |
| Thông báo trạng thái không chuyển focus | "Đã đăng", "Đã lưu" đọc qua live region — 4.1.3 (AA) | APP | A | https://www.w3.org/TR/WCAG22/#status-messages |
| Gộp thông báo | > 5 thông báo cùng lúc → gộp 1; gộp sự kiện giống nhau (2 tên liên quan nhất + số) | APP | B | https://www.nngroup.com/articles/push-notification/ |
| Chỉ báo việc liên quan tới người dùng | Không báo sự kiện không dính tới họ (vd giao dịch của người khác) | APP | B | như trên |
| Cài đặt thông báo trong sản phẩm | Theo từng loại; tắt nhanh, không giấu; mặc định phải chấp nhận được vì đa số không chỉnh | APP | B | như trên |
| Xin quyền thông báo đẩy sau khi thấy giá trị | Không hỏi lúc vào lần đầu; nói trước sẽ nhận gì | APP | B | như trên |
| Số xã hội nhỏ phản tác dụng | Ẩn / không nhấn số lượt chia sẻ, thành viên khi còn nhỏ | cả hai | B (định tính) | https://www.nngroup.com/articles/social-proof-ux/ |
| Cơ chế báo cáo dễ tiếp cận, gửi điện tử | Mỗi nội dung có lối báo cáo; form điện tử, dễ dùng (DSA Đ.16) | APP | C (luật EU) | https://eur-lex.europa.eu/eli/reg/2022/2065/oj |
| Nêu lý do khi gỡ / hạn chế nội dung | Lý do cụ thể: căn cứ, có phải do báo cáo không, có dùng tự động không, cách khiếu nại (DSA Đ.17) | APP | C | như trên · https://transparency.dsa.ec.europa.eu/page/documentation |
| Khiếu nại nội bộ | Lối khiếu nại quyết định kiểm duyệt (DSA Đ.20 — hạn khiếu nại ≥ 6 tháng, theo trí nhớ, cần soát lại) | APP | C | https://eur-lex.europa.eu/eli/reg/2022/2065/oj |
| Không mẫu lừa giao diện | Nền tảng không thiết kế giao diện lừa / thao túng lựa chọn (DSA Đ.25) | cả hai | C | như trên |
| Minh bạch đề xuất bảng tin | Nêu tham số chính của hệ đề xuất; cho đổi tuỳ chọn nếu có (Đ.27); nền tảng rất lớn: có lựa chọn không dựa hồ sơ (Đ.38) | APP | C | như trên |

### Thành phần đặc thù
- **Feed** (`role="feed"`) + **PostCard** (`article`): tác giả, thời gian tương đối có `<time datetime>` + tooltip tuyệt đối, nội dung, media, ReactionBar.
- **NewPostsPill**: "↑ 12 bài mới" dính đỉnh feed; bấm = nạp + cuộn lên.
- **Composer**: thu gọn → mở rộng; đính media (alt text gợi ý / bắt buộc nhập cho ảnh — đề xuất E theo 1.1.1), nháp tự lưu.
- **CommentThread**: sắp xếp; trả lời lồng tối đa vài cấp rồi làm phẳng (E); "Xem thêm n trả lời"; ô trả lời gắn tên người được trả lời.
- **ReactionBar**: nút có `aria-pressed`; số làm tròn "1,2 N".
- **NotificationList** + **NotificationPreferences** (ma trận loại × kênh).
- **ReportFlow**: lý do (danh mục) → chi tiết → biên nhận; **ModerationQueue** (quản trị) + **StatementOfReasons** (gửi người dùng) + **AppealForm**.
- **Block / Mute / Hide** trong menu "…" của bài và hồ sơ.

### Ngoại lệ có điều kiện so với lõi
| Luật lõi | Ngoại lệ | Điều kiện | Căn cứ |
|---|---|---|---|
| Danh sách dài: phân trang / Tải thêm | Cuộn vô tận | Feed lướt, nội dung đồng nhất; có `role=feed`, lối tắt qua feed, giữ vị trí | NN/g (B) + APG (C) |
| Huy hiệu = chấm không số | Chuông có **số** chưa đọc (đề xuất, chưa có nguồn đo) | Thông báo là kênh chính của sản phẩm xã hội | E — ghi "Chỗ chưa chắc" |
| Thời gian tuyệt đối trong web-app | Thời gian tương đối ("3 giờ") + tuyệt đối khi hover / `datetime` | Bài, bình luận | D (quy ước) |

### Lỗi hay gặp
- Feed tự chèn bài mới đẩy nội dung đang đọc xuống.
- Bàn phím phải Tab qua hàng trăm liên kết mới tới cột bên; footer không với tới.
- Back từ bài về đầu feed.
- Chuông báo mọi thứ, không gộp; tắt thông báo bị giấu sâu.
- Hỏi quyền đẩy ngay khi vào trang.
- Gỡ bài không nêu lý do, không lối khiếu nại.
- Hiện "3 thành viên", "1 lượt chia sẻ" to trên trang công khai.

---

## Bổ sung đặc thù cho ngành của người khác (gặp nguồn mạnh khi đọc)

| Ngành | Luật | Số đo / ngưỡng | Nhánh | Bậc | URL |
|---|---|---|---|---|---|
| ERP / B2B / WMS | Xoá dữ liệu người dùng kiểm soát: khôi phục được (G99) hoặc xác nhận (G168) hoặc ô tick (G155) | Mọi thao tác xoá chứng từ / bản ghi | APP | A (3.3.4 Situation B) | https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html |
| ERP / B2B | Lưới nhập liệu hàng loạt kiểu sổ điểm: chế độ sửa + "Lưu thay đổi", ô ghi đè có dấu, cột thu gọn, Ctrl+mũi tên | Bảng nhập hàng loạt | APP | C | https://docs.moodle.org/en/Grader_report |
| ERP / CRM | Cột số căn phải + `tabular-nums`; Carbon v9 lại nói căn trái mọi cột → lõi chọn theo đa số | Bảng có tiền / số lượng | APP | D | https://primer.style/product/components/data-table/guidelines · https://v9.carbondesignsystem.com/components/data-table/usage |
| ERP / B2B | Form đặt hàng B2B: hiện ô địa chỉ hoá đơn riêng (ngoại lệ của luật ẩn hoá đơn) | Khách B2B thường khác địa chỉ | APP | B | https://baymard.com/blog/checkout-flow-average-form-fields |
| Mọi APP có phiên | Hết phiên: cảnh báo + gia hạn; (AAA 2.2.6) báo trước thời gian không hoạt động gây mất dữ liệu | Phiên < 20 giờ | APP | A | https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html |
| Inbox / chat | Danh sách hội thoại tự cập nhật: không nhảy thứ tự khi người dùng đang thao tác; có cách tạm dừng (2.2.2) | Hộp thư thời gian thực | APP | A | https://www.w3.org/TR/WCAG22/#pause-stop-hide |
| Landing / marketing | Không phí ẩn / bán gói kiểu "sneaking"; nêu mô hình giá rõ | Trang giá | MKT | B | https://www.nngroup.com/articles/sneaking/ |

---

## Đề xuất danh sách gói ngành web (thống nhất tên với mobile)

Nguyên tắc: **cùng slug với mobile** để một sản phẩm đa nền tảng nạp cặp gói cùng tên; nội dung web khác ở khuôn trang, nhánh `APP`/`MKT`, bàn phím, hover, bảng rộng.

| Slug web | Trùng mobile | Dấu hiệu | Nhánh lõi chính | Ghi chú |
|---|---|---|---|---|
| `ecom.md` | `ecom.md` | Danh mục, biến thể, giỏ, thanh toán | MKT (duyệt) + APP (giỏ, checkout, tài khoản) | Có đủ nguồn B; sẵn sàng làm bản **Thử** |
| `lms.md` | `lms.md` | Khoá, bài, bài tập, kiểm tra, sổ điểm, tiến độ | APP | Web nặng phía giảng viên (sổ điểm, chấm) hơn mobile; nguồn chính là Moodle (C) + WCAG media (A) → **Nháp** |
| `giao-do-dat-cho.md` | `giao-do-dat-cho.md` | Đặt dịch vụ gắn nơi chốn + thời điểm | MKT (tìm, chi tiết) + APP (đặt, quản lý) | Web thiên về nhánh **đặt chỗ / du lịch**; nhánh giao đồ ăn trên web ít — giữ tên chung, ghi nhánh |
| `fintech.md` | `fintech.md` | Tiền của chính người dùng | APP (+ MKT trang công khai) | Lõi luật là 3.3.4 (A) + NN/g xác nhận (B) |
| `erp-b2b.md` | `erp-b2b.md` | Đối tượng có số hiệu, tổ chức, duyệt | APP | Nhánh con: WMS, CRM, sổ quỹ (dùng `fintech` cho ghi chép như mobile) — người khác lo |
| `xa-hoi-chat.md` | (mobile: ghi chép thô `nghien-cuu/xa-hoi-chat.md`, chưa thành gói) | Bảng tin, hồ sơ, theo dõi, bình luận, nhắn tin, kiểm duyệt | APP | Đề xuất dùng **cùng slug** `xa-hoi-chat` để hai bên khớp khi mobile lên gói; nhánh: Bảng tin / Cộng đồng-diễn đàn / Nhắn tin |
| `inbox-cskh.md` (đề xuất) | chưa có | Hộp thư đa kênh của nhân viên CSKH | APP | Có thể là nhánh của `erp-b2b` (đối tượng = hội thoại có số hiệu) — để người lo inbox quyết |

Không làm gói ngành: **landing / marketing** — đã là nhánh `MKT` của lõi; chỉ thêm gói nếu có ngữ pháp riêng (vd SaaS pricing) — để người lo marketing quyết.

Thứ tự áp dụng giữ như mobile: **An toàn + trợ năng (WCAG 2.2 AA) + luật bắt buộc (FTC, DSA…)** > gói ngành (chỉ qua ngoại lệ có điều kiện) > lõi > gói thương hiệu.

---

## Chỗ chưa chắc

1. **Baymard số dao động giữa bài:** thanh lọc đã áp 28% vs 32%; ô đặt chỗ trang chủ 30% vs 25%; bỏ giỏ 70,22% vs 70,19%. Đã ghi cả hai; khi làm gói chọn bài mới nhất.
2. **"Đánh dấu cả bắt buộc và tuỳ chọn"** — lấy từ gói mobile ecom (dẫn Baymard 32%), chưa đọc lại bài gốc trong đợt này.
3. **Lọc áp ngay vs áp theo lô** (batch vs interactive) — chưa đọc bài Baymard tương ứng; đề xuất desktop áp ngay, mobile áp theo lô là **E**.
4. **Mô hình tải lai 10–30 → 50–100 → "Tải thêm"** — lấy từ tóm tắt tìm kiếm của bài Baymard/Smashing 2016, trang Baymard gốc bị paywall; số có thể cũ.
5. **FTC Junk Fees Rule** chỉ áp dụng Mỹ, lưu trú ngắn hạn + vé sự kiện; chưa xác minh tình trạng hiệu lực / kiện tụng sau 05/2025. Với Việt Nam: chưa tra quy định tương đương — coi giá tổng là luật B (Baymard 40% bỏ vì phí) + C (FTC tham khảo).
6. **DSA** — nội dung Đ.16, 20, 25, 27, 38 ghi theo hiểu biết văn bản, trang EUR-Lex chưa đọc trực tiếp đợt này (chỉ có tóm tắt Đ.17). Chỉ bắt buộc với dịch vụ cung cấp ở EU; với dự án nội địa coi là C tham khảo.
7. **LMS:** không tìm được nghiên cứu đo đạc (bậc B) về giao diện LMS từ NN/g; instructionaldesign.org trả 404 trang Gagné; LearningGuild chưa đọc. Gói `lms` web chủ yếu bậc C (Moodle) + A (WCAG) → trạng thái **Nháp**. Nhóm Timeline (Quá hạn / 7 ngày / 30 ngày) là **đề xuất**, trang Moodle không mô tả.
8. **1EdTech:** trang chuẩn không nói iframe hay cửa sổ mới khi launch LTI; luật "giữ breadcrumb / lối về khi nhúng LTI" là **E**. QTI, Caliper, Open Badges chưa đọc — ảnh hưởng UI dự kiến nhỏ (trình bày câu hỏi chuẩn hoá, huy hiệu).
9. **Fintech:** NN/g không có bài nghiên cứu ngân hàng chuyên biệt; luật xác nhận / số tiền lấy từ bài chung (confirmation-dialog, 4 nguyên tắc form) + case study Vanguard. Ngưỡng "số tiền lớn bất thường" để hiện RiskNotice: chưa có nguồn.
10. **Carbon** v9 nói căn trái mọi cột, trái với Primer / Spectrum / EUI (căn phải số) — chưa đọc Carbon bản hiện tại; Spectrum Number field trả 404.
11. **Xã hội:** chuông có số chưa đọc (vs chấm của lõi) chưa có nguồn đo — để trống ngoại lệ cho tới khi có bằng chứng. Độ sâu luồng bình luận: không có nguồn (E).
12. **Đặt chỗ:** Baymard travel benchmark chi tiết (giá tổng, so sánh phòng, chính sách huỷ) nằm sau paywall; chỉ có số từ bài tour/lưu trú công khai. NN/g không có bài "travel UX" riêng (404) — dùng date-input, time-zone, progressive-disclosure, sneaking.
