# Gói ngành: Thương mại điện tử / mua sắm

Trạng thái: **Thử** (Appllama 2026-11, ~97 màn / 13 app + Baymard, NN/g). Khung 390. Lõi mở rộng chỉ trỏ tên. Khi ảnh app ngược nghiên cứu đo đạc, nghiên cứu thắng.

## 1. Nhận diện + nhánh

Dùng khi người dùng **chọn hàng rồi trả tiền** trong app (giỏ, biến thể, thanh toán).

| Nhánh | Dấu hiệu | Khác biệt |
|---|---|---|
| **A. Bán lẻ / sàn** | Danh mục lớn, giỏ nhiều món | Đủ khuôn dưới |
| **A'. Tạp hoá** | Mua nhiều cái, đơn giá theo gói | Stepper trên thẻ; đơn giá bắt buộc; thay thế món hết |
| **B. Thương mại xã hội** | Bảng tin video / ảnh gắn sản phẩm | Bỏ thanh tab; ShopThisPostSheet |
| **C. Người bán / đồ cũ** | Đăng tin, giá sàn | Khu riêng, không chung thanh tab người mua |

Giao đồ ăn → `giao-do-dat-cho.md` (gói này cho Giỏ + Thanh toán nền).

## 2. Điều hướng

- **5 tab** 4/4 bán lẻ: Trang chủ · Danh mục · (Yêu thích / Xu hướng) · Giỏ · Tài khoản. Giỏ ở tab đáy **hoặc** góc phải đầu trang (2/4 mỗi bên); giỏ ở đầu trang thì luôn thấy trên PDP.
- **Ô tìm full ngang ở đỉnh Trang chủ** 4/4, viên ~40, có icon quét / tìm bằng ảnh trong ô (3/4) và **nút gửi rõ** cạnh ô. Trên kết quả và PDP: ‹ + ô tìm giữ từ khoá thay tiêu đề (2/3).
- Dưới ô tìm: ScrollTabs ngành hàng hoặc Chip cuộn ngang; có lối "Tất cả danh mục" thấy ngay.
- Việc chính ở **khay dính đáy của PDP và Giỏ** (100%). Không nút +.
- B: bỏ thanh tab, 2 nút tròn nổi (Trang chủ, Tìm). C: khu "Bán" riêng, "+ Tạo tin" toàn ngang trong trang.

## 3. Màn chủ chốt

### Trang chủ mua sắm → **KHUÔN MỚI: Trang chủ mua sắm** (không phải Bệ phóng)
- Ô tìm 40 + quét / ảnh (+ giỏ có số) → (dòng "Giao tới · <địa chỉ> ▾" 40) → tab ngành hàng 15–16 / Chip → (dải lợi ích tĩnh 28) → hero 1 thẻ (390−32)×180–200 bo 12, có nút tạm dừng nếu tự chạy → nhóm "Tiêu đề 20 + Xem tất cả" + băng ProductCard rộng ~150 ló mép → lưới danh mục 4 cột (ảnh 64 + nhãn 2 dòng) → **lưới 2 cột "Dành cho bạn"** vô tận (3/4).
- Băng cuộn ngang ≤ ½ khung nhìn; banner không lấn danh mục. Ưu đãi sắp mở = CountdownTimer mốc thật.
- Chưa đăng nhập vẫn duyệt đủ.

### Danh mục → khuôn 2 hoặc **KHUÔN MỚI: Cây danh mục 2 cột**
- Cây 2 cột: cột trái ~96 nền `fill`, mục chọn nền `card` + vạch `ink` trái; cột phải lưới 3 cột ảnh 64–72 + nhãn 2 dòng 12. Hoặc trang dọc lưới 2 cột ô + "Xem thêm".

### Kết quả tìm / lưới → khuôn 6 + khuôn 2 (lưới)
- ‹ + ô tìm có từ khoá → hàng lọc: [icon lọc] + Chip nhanh (Giao nhanh · Giảm giá · Giá ▾) hoặc dải sắp xếp "Đề xuất ▾ · Bán chạy · Giá ⇅ · Lọc" → bộ lọc đang áp hiện thành hàng chip cuộn ngang → "Kết quả cho '…' · Tìm '…'" (sửa chính tả) + "1.000+ kết quả".
- Lưới **2 cột** 3/4, khe 8–12, lề 12–16 (gia dụng: danh sách 1 cột ảnh ~165 trái được). Tỉ lệ ảnh theo ngành hàng: thời trang 3:4 · thủ công 4:5 · gia dụng 1:1.
- FilterSheet: chọn nhiều trong một nhóm; Giá = 2 ô Tối thiểu / Tối đa (+ biểu đồ phân bố trên thanh 2 đầu); Màu = chấm tròn 40, 6 cột; chân "Xoá hết" + "Xem 1.248 sản phẩm". Lọc tối thiểu: giá · đánh giá · màu · cỡ · hãng; sắp xếp: giá · đánh giá · bán chạy · mới nhất.
- "Được tài trợ" ghi rõ trên thẻ.

### Chi tiết sản phẩm (PDP) → **KHUÔN MỚI: Chi tiết sản phẩm** (nền khuôn 3, ảnh lên đầu)
- Đầu: ‹ + ô tìm + giỏ có số + "…" **hoặc** ảnh tràn vùng trạng thái + nút tròn nổi 40 (qđ 14).
- MediaGallery: tràn ngang; cao ≈ 390 (1:1) hàng hoá, ≈ 520 (3:4) thời trang; chỉ báo "n/N" hoặc dải ảnh nhỏ; chụm phóng to được; nút nổi tối đa 4 (‹ · chia sẻ · giỏ · "…"); trên ảnh đã đủ → ♡ cạnh tên sản phẩm (thẻ MediaGallery).
- Nhãn ưu đãi ("Giảm đến 27/9", "Bán chạy") → PriceBlock 28–32 + trả góp (4/4) → tên 15–16/600 ≤ 3 dòng (đầu màn chi tiết; nhỏ hơn giá ≥ 4px, 02 §3) + liên kết cửa hàng → điểm + số đánh giá (chạm → cuộn tới đánh giá) → (hàng 3 ô: Giao · Đánh giá · Định dạng).
- VariantPicker → "Bảng cỡ ›".
- Giao hàng: "Giao tới <địa chỉ> ›", **ngày dự kiến dạng ngày / khoảng ngày** ("Giao 24–26/11"), phí giao, đổi trả, "Bán bởi · Giao bởi"; hình thức nhận = OptionCard ngang (Giao · Nhận tại cửa hàng).
- Mô tả gạch đầu dòng 4 dòng + "Xem thêm" mở rộng tại chỗ hoặc màn đẩy (không sheet, chương 01), hoặc Accordion (Thông số → bảng 2 cột).
- RatingSummary → SellerCard → lưới "Có thể bạn thích" 2 cột. (ScrollTabs neo: Sản phẩm · Đánh giá · Gợi ý.)
- Khay đáy: 2 nút — "Mua ngay" viền trái · "Thêm vào giỏ" đặc phải (02 §3) — **hoặc** 1 nút + icon cửa hàng / lưu bên trái. "Mua ngay" đi thẳng Thanh toán với một món, không qua giỏ. Có khay → ẩn thanh tab (chương 01).

### Giỏ hàng → **KHUÔN MỚI: Giỏ hàng**
- "Giỏ (2)": tab Giỏ → `screen-title`; màn đẩy → tiêu đề 17 giữa, hoặc `screen-title` khi gói cho phép tiêu đề lớn ở màn con (chương 01); hoặc modal ✕ → (Banner `warning` "1 món đổi sang nhận tại cửa hàng · Xem") → nhóm theo cửa hàng (logo + tên; ô chọn nhóm khi giỏ đa cửa hàng) → CartLine × n → (gợi ý "Thêm cho đủ" 2 cột) → "Có mã giảm giá?" (dòng chữ mở ô) → PriceBreakdown (phí giao, thuế **lộ trước** bước thanh toán) → SummaryDock: "Tạm tính" + "Thanh toán (2 món)" — "Tạm tính" khi phí giao chưa tính (mặc định ở VN vì phí theo địa chỉ); "Tổng" chỉ ở Thanh toán.
- Giỏ dài: thêm nút thanh toán ở đầu giỏ.
- Trạng thái: món sắp hết (nhãn đè đáy ảnh, chỉ khi thật), thay thế món hết (tạp hoá).
- Giỏ trống (theo chương 07): ô icon 56–64 nền `fill` + "Giỏ chưa có món nào" + nút "Mua sắm tiếp"; không khay đáy.

### Thanh toán → **KHUÔN MỚI: Thanh toán**
- **Một trang** (3/5) — trang này **là** bước Xem lại khi hiện đủ món, địa chỉ, phương thức, tổng trước nút (`16-mau.md` §1): Địa chỉ (tên + SĐT + địa chỉ ›) → ảnh nhỏ các món "x2" → giao hàng (đủ hình thức nhận trong một chỗ) + ngày dự kiến → phương thức thanh toán (radio; không dùng được: dòng `muted` + lý do "Tối thiểu `500.000đ`") → mã / điểm → PriceBreakdown + Tổng lớn → pháp lý 12 sát nút → SummaryDock bước Xem lại "Đặt hàng · `1.250.000đ`".
- **Nhiều bước** (2/5): modal ✕; mỗi bước tiêu đề câu ("Nhập địa chỉ"); "Bước 2/3" chữ + thanh 3 đoạn trên khay; bước xong thu thành tóm tắt sửa được; luôn có bước Xem lại.
- Ví nhanh của hệ ở **đầu** → "hoặc" → form (thị trường Việt Nam: đặt theo tần suất dùng, §6). Nút đổi nhãn theo phương thức chọn.
- Không bắt tạo tài khoản; "Mua không cần tài khoản" là lựa chọn nổi nhất (thị trường Việt Nam: SĐT + OTP thay, §6); mời tạo tài khoản ở màn xác nhận đơn.
- Form địa chỉ: tra cứu gợi ý theo vị trí, chịu sai chính tả; ô tay theo địa giới hiện hành luôn có (Việt Nam: tỉnh → xã / phường, §6); "Vẫn dùng địa chỉ này" khi kiểm địa chỉ báo lạ; trường hiếm sau "+ Thêm"; tắt tự sửa / tự viết hoa cho tên, địa chỉ, email, mã.

### Yêu thích → khuôn 2 (lưới)
- Tab Món · Bộ sưu tập → chip "Giảm giá · Sắp hết · Có hàng lại" → lưới 2 cột (nhãn % trái, lưu đặc phải, giỏ+ cạnh giá — thêm không mở PDP).

### Tài khoản người mua → khuôn 11 + khối đơn
- Avatar + tên → **hàng đơn**: "Đơn của tôi · Xem tất cả ›" + 5 ô icon 28 + nhãn 12 (Chờ thanh toán · Đang xử lý · Đang giao · Đánh giá · Đổi trả), ô có việc mang số → ví (Mã giảm · Điểm) → cài đặt.

### Cửa hàng → khuôn 12 biến thể
- Bìa → logo 48 + tên → 3 chỉ số (Đã bán · Đánh giá · Trên sàn) → "Theo dõi" + "Nhắn" → tab con → lưới.

### Bảng tin mua sắm (B) → **KHUÔN MỚI: Bảng tin mua sắm**
- Tab chữ trên dạng viên mờ → video / ảnh toàn màn hoặc thẻ 4:5; cột phải: lưu, bình luận, chia sẻ; người tạo + Theo dõi.
- Đáy: viên "Mua đồ trong bài ›" → ShopThisPostSheet. Luôn ghi "Liên kết có trả phí".

### Đăng bán (C) → khuôn 4 + bước ảnh
- Trung tâm bán: "+ Tạo tin" → ô tổng 2 cột (Chat cần trả lời · Tin đang bán · Tin cần gia hạn).
- Form modal ✕ + "Đăng" phải: PhotoSlots → Tiêu đề → Giá + "Giá sàn" ("Không nhận trả giá dưới giá sàn") → Tình trạng = Chip (Mới · Như mới · Tốt · Khá) → Mô tả → "Thêm tuỳ chọn" thu gọn. Kiểu AI: chụp → xử lý (đóng được, báo khi xong) → nháp trông như PDP → sửa từng trường (đẩy).
- Sau đăng: việc chính "Đánh dấu đã bán", Xoá ở cuối sheet thao tác.

## 4. Luồng chữ ký

| Luồng | Bước | Cửa một chiều |
|---|---|---|
| **Xem → thêm vào giỏ** (4) | Lưới → **đẩy** PDP → biến thể tại chỗ → "Thêm vào giỏ" → phản hồi **không tự ẩn**: mua 1–2 món → sheet "Đã thêm" (ảnh đúng biến thể + giá + SL; Xem giỏ · Thanh toán · Mua tiếp); mua nhiều món → số trên giỏ đổi + banner nhỏ → giỏ **đẩy** / tab | Không |
| **Giỏ → đặt hàng** (3 màn) | Giỏ → "Thanh toán" **đẩy** hoặc **modal** ✕ → 1 trang / 2–3 bước → "Đặt hàng · <tổng>" | Nút Đặt hàng; **không hộp thoại sau nút** (0/5, qđ 4) |
| **Lưu** (1 chạm) | Icon lưu đặc ngay (+ sheet bộ sưu tập); nhấn giữ thẻ → menu ngữ cảnh | Không |
| **Đăng bán** (2–6) | "+ Tạo tin" → **sheet** loại → **modal** form → "Đăng" | Đăng |

Ngoại lệ hộp thoại duy nhất: đặt nhóm, trước khi khoá giỏ của người khác.

## 5. Thành phần riêng ngành

Lõi mở rộng dùng ở đây: **MediaGallery · PriceBlock · RatingSummary · CountdownTimer · ScanView · Accordion · StepTracker · OptionCard · SummaryDock · ScrollTabs · ThresholdProgress**.

**ProductCard** — rộng ~171: ảnh bo 8–12 theo tỉ lệ ngành hàng, ≥ 3 ảnh vuốt được + chỉ báo; nút lưu tròn 28–32 phải trên ảnh (4/4); nhãn trái trên cao 20; tên 13–14 1 dòng (lưới) / ≤ 2 dòng (danh sách); điểm 12; "1,6 N+ đã bán"; PriceBlock; ô màu cuộn ngang (một thẻ mọi màu, ô cuối bị cắt, không "+N"); giỏ+ 28 cạnh giá (A': thành Stepper sau lần thêm đầu). Không dùng trong giỏ / đơn.

**VariantPicker** — Màu: "Màu: Đen ›" + ô ảnh ~38×52 (hoặc ô chữ ~60×52 ghi giá nếu khác giá). Cỡ: chip hình 52×36, vùng chạm 44 (vùng chạm luôn ≥ 44), cuộn ngang khi nhiều; **không chọn sẵn**; chọn = viền / nền `ink` đậm; hết hàng vẫn hiện nhưng khác hẳn (gạch chéo + `muted`). Dưới: "Bảng cỡ ›" · khan hiếm thật `danger-ink` 13. Không menu thả.

**CartLine** — ảnh 72–100 bo 8 trái; tên 1–2 dòng; biến thể "Đen / M ›" chạm để sửa tại chỗ; nhãn đổi trả; giá phải đậm (+ giá gạch); **Stepper viên "− 1 +"**, ở 1 thì − thành thùng rác (qđ 18, không menu thả); chữ "Xoá · Để sau" hoặc "…". Ô chọn trái chỉ khi giỏ đa cửa hàng.

**PriceBreakdown** — dòng nhãn trái – giá trị phải 15: Tạm tính (n món) · Giảm `−42.000đ` · Giao hàng "Miễn phí" (± giá gạch) · Thuế (chỉ "Tính lúc thanh toán" khi thật chưa tính được) → kẻ → **Tổng** 20–24/700 → "Tiết kiệm `199.000đ`". Là sheet chi tiết mở từ ⌃ của SummaryDock. Khác TotalCard (KPI).

**SellerCard** — logo 48–56 · tên · "4,7 · 801 đã bán" · 3 dòng tin cậy có icon (thời gian trên sàn, điểm, bán chạy) · 2 nút viền "Nhắn người bán" + "Theo dõi (361)".

**ShopThisPostSheet** — mở từ viên "Mua đồ trong bài ›"; sheet ~85%, tay nắm + ✕; lưới 2 cột ProductCard rút gọn (ảnh, tên 1 dòng, giá, lưu, nhãn "Có hàng lại"); chân "Liên kết có trả phí".

**PhotoSlots** — ô lớn "Thêm ảnh" + "Ảnh 0/10"; hoặc camera chụp liên tiếp với dải thumbnail 40 trên nút chụp + nút → tiếp; ảnh đầu = ảnh bìa; kéo để đổi thứ tự (có lối "Đặt làm ảnh bìa" trong menu).

## 6. Dữ liệu & nội dung

- **Giá:** `189.000đ` đủ số; giá gạch `muted`; % giảm làm tròn nguyên "−46%" (màu nhãn theo gói, qđ 25); "Từ `189.000đ`" khi biến thể khác giá; "`159.000đ` sau mã"; đơn giá "`29.700đ`/100 tờ" (bắt buộc ở A').
- **Ngày giao:** "Giao 24–26/11", "Nhận ngày mai", "Đặt trong 43 phút để nhận thứ Sáu" (chỉ mốc thật); không "2–3 ngày làm việc".
- **Số xã hội:** "1,6 N+ đã bán", "(1.000+) đánh giá" — làm tròn có dấu +.
- **Nhãn sản phẩm:** Giảm giá · Bán chạy · Mới · Hàng xả · Được tài trợ · Có hàng lại · Sắp hết.
- **Nhãn đơn:** Chờ thanh toán · Đang xử lý · Đang giao · Đã giao · Đổi trả / Hoàn tiền.
- **Chữ nút:** Thêm vào giỏ · Mua ngay · Thêm nữa (sau khi thêm — không xám, không "Đã thêm ✓") · Thanh toán (2 món) · Đặt hàng · `1.250.000đ` · Áp mã · Xem 1.248 sản phẩm · Xoá hết · Theo dõi · Đăng · Đánh dấu đã bán. Số món / số tiền nằm trong hoặc trên nút chốt (4/4).

### Thị trường Việt Nam

Kiến thức thị trường, **chưa có ảnh app** — dùng như đề xuất tạm.

- **Địa chỉ:** theo địa giới hiện hành — từ 07/2025 hai cấp tỉnh → xã / phường, bỏ cấp huyện. Không hỏi quận / huyện.
- **Phương thức thanh toán** hay dùng: COD · chuyển khoản QR · ví nội địa · thẻ. Đặt theo tần suất dùng của khách; ví hệ điều hành không bắt buộc đứng đầu.
- **Đăng nhập:** SĐT + OTP thay cho "Mua không cần tài khoản".
- **Giảm giá:** mã giảm giá sàn · mã cửa hàng · xu là ba dòng tách trong PriceBreakdown, mỗi dòng có số trừ riêng.

## 7. Ngoại lệ có điều kiện với luật lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Huy hiệu điều hướng = chấm (qđ 3) | Icon giỏ mang **số** + tạm tính tuỳ chọn | Icon là giỏ hàng | 4/4 app; NN/g (bắt lỗi số lượng) |
| 1 nút chính mỗi màn (qđ 2) | 2 nút nổi bật ở khay PDP: "Thêm vào giỏ" đặc phải, "Mua ngay" viền trái (02 §3); "Mua ngay" đi thẳng Thanh toán với một món, không qua giỏ | Hai việc ngang hàng: Thêm vào giỏ / Mua ngay | 2/4 app; qđ 2 |
| Toast không nút tự ẩn 4–7 s (qđ 5) | Phản hồi "Đã thêm vào giỏ" không tự ẩn | Ngay sau thêm vào giỏ | NN/g cart-feedback |
| Không câu giải thích dưới ô (05, gu ít chữ) | 1 dòng trợ giúp "Để người giao gọi khi tới" | Trường nhạy cảm (SĐT) ở form khách lạ | Baymard: 68% ngại cho SĐT |
| Form nội bộ: chỉ đánh dấu phía thiểu số | Đánh dấu **cả** "bắt buộc" và "tuỳ chọn" | Form thanh toán / địa chỉ cho khách lạ | Baymard: 32% bỏ sót khi chỉ đánh tuỳ chọn |
| Tìm thỉnh thoảng → kính lúp đầu trang (01) | Ô tìm full ngang đỉnh Trang chủ; thay tiêu đề trên kết quả / PDP | App bán lẻ có danh mục lớn | 4/4; 2/3 |

## 8. Mẫu xấu

- Popup giữ chân ở thanh toán có đếm ngược trên nút; khay giỏ chất 4 tầng khẩn; dải lợi ích tự chạy.
- Mẫu lừa: khan hiếm mọi dòng, đếm ngược không mốc thật, "Chỉ còn 2" giả, giá gạch chưa từng bán, chọn sẵn bảo hiểm, nút từ chối mỉa, quảng cáo trá hình kết quả.
- Thanh tab vẫn hiện dưới khay PDP → ba tầng đáy ~150.
- Thẻ bán gói thành viên chen khối giá; bán thêm bảo hành trong sheet "Đã thêm" với nút chính là mua gói.
- Menu thả số lượng; ô mã giảm giá mở sẵn; băng ngang > ½ màn; ảnh PDP không phóng to; ô tìm không nút gửi.

## 9. Chưa kiểm

| Chỗ thiếu | **Đề xuất tạm** |
|---|---|
| Màn sau "Đặt hàng" | Thay màn (cửa một chiều) bằng trạng thái đơn: số đơn + StepTracker + ngày giao + "Xem đơn"; mời tạo tài khoản (chỉ mật khẩu + 3–5 lợi ích) khi mua không tài khoản. Không màn pháo hoa (giao đồ / đặt chỗ 4/4 không có) |
| Theo dõi đơn, đổi trả | Khuôn 3 + StepTracker (Đã đặt · Đang chuẩn bị · Đang giao · Đã giao); đổi trả = khuôn 4 có lý do + ảnh |
| Hết hàng hẳn | Cỡ hết hàng chạm được → nút thành "Báo khi có hàng" |
| Bấm thêm khi chưa chọn cỡ | Qđ 17: chạm → cuộn tới VariantPicker + "Chọn cỡ"; khay 1 nút → sheet chọn biến thể |
| Bảng cỡ; thanh "còn x để miễn phí giao" | Sheet ✕ bảng 2–4 cột; ThresholdProgress "Còn `45.000đ` để miễn phí giao" (bán lẻ mới thấy dạng chữ, chưa thấy thanh) |
| Giá / tồn đổi lúc đặt | Banner `warning` đầu thanh toán nêu món đổi + giá mới |
| Phòng LIVE, trả giá đồ cũ | Chưa có căn cứ |

## 10. Tham chiếu

Mã chỉ mở được tới 2026-12-11; nội dung trên đã đủ để dựng màn không cần mở lại.

- **Trang chủ:** `338137227/oth_7bege` Walmart · Shop Home · `878577184/oth_aegca` SHEIN · Home Feed
- **Danh mục:** `878577184/oth_w30r2` SHEIN · Category Browse · `477128284/oth_67ws8` Etsy · Browse Categories
- **Kết quả + lọc:** `338137227/oth_c07d8` Walmart · Search Results · `6478040418/oth_wna59` SkinSort · Filters Price
- **PDP:** `338137227/oth_fyqno` Walmart · Product Details · `477128284/oth_dedhm` Etsy · Product Detail · `878577184/oth_2a0wb` SHEIN · Product Detail
- **Giỏ:** `338137227/oth_lgxgm` Walmart · Cart · `545599256/oth_xvy57` Instacart · Shopping Cart
- **Thanh toán:** `878577184/oth_u7jc4` SHEIN · Checkout · `477128284/oth_8z9oy` Etsy · Shipping Address · `449141888/oth_cmgtj` Untappd · Review & Pay
- **Yêu thích:** `477128284/oth_wfs46` Etsy · Favorites · `878577184/oth_y3vul` SHEIN · Wishlist
- **Tài khoản / cửa hàng:** `878577184/oth_1vesb` SHEIN · Account Dashboard · `477128284/oth_vb0jd` Etsy · Shop Storefront
- **Bảng tin mua sắm:** `1154027990/oth_znxoa` LTK · Social Commerce video · `1154027990/oth_qsr0f` LTK · For You Shopping Feed
- **Đăng bán:** `284882215/oth_oea9k` Facebook Marketplace · Create Listing Details · `6790490668/oth_jjaar` Offload · AI Generated Listing
