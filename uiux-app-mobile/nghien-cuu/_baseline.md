# Bài đo mức nền (2026-11-27, trước gói ngành)

## Đề (chạy lại y nguyên sau khi có gói ngành)
Chỉ dùng skill `uiux-app-mobile`, không Appllama, không web, không viết file. Spec chữ khung 390×844 (thứ tự khối + số đo, thành phần, nút chính, trạng thái đặc thù, luồng đẩy/sheet/modal), sau mỗi đề ghi "Chỗ skill không giúp được".
1. LMS khoá học video: **Chi tiết khoá học** + **Bài học đang học** (video + bài tập cuối bài).
2. Ecom thời trang: **Chi tiết sản phẩm** (chọn màu + cỡ) + **Giỏ hàng → Thanh toán**.
3. ERP: **Phiếu nhập kho** (nhiều dòng hàng, quét mã vạch) + **Duyệt đề nghị chi**.

## Kết quả nền: điều phải tự đoán
**Thiếu nhóm media & thu nhận:** trình phát video (điều khiển, tự ẩn, tua, tốc độ, phụ đề, dính đầu, mini player), băng chuyền ảnh + xem toàn màn + phóng to, camera/quét mã (khung ngắm, quét liên tục, báo trúng/trượt/trùng, flash, gõ tay, máy quét cầm tay), xem chứng từ/PDF.

**LMS:** khuôn "màn học/tiêu thụ nội dung"; câu hỏi trắc nghiệm + phản hồi đúng/sai; điều kiện mở khoá bài; chương thu gọn (accordion); sao đánh giá (màu vàng ngoài luật một màu nhấn); tải về/ngoại tuyến từng bài; tự phát bài tiếp; số chính của đầu khoá (giá hay tiến độ); thoát giữa bài thi; ‹ hay ⌄ cho màn học; tab "Nội dung · Giới thiệu · Đánh giá" vs trang dài.

**Ecom:** ô chọn màu (swatch); mẫu giá (giá gạch, % giảm, giá theo biến thể); bảng cỡ, "Báo khi có hàng", "Chỉ còn N"; dòng giỏ (ảnh, Stepper, đổi biến thể); thanh miễn phí giao, mã giảm giá; thanh toán một trang hay nhiều bước; ô phương thức thanh toán, nút Apple/Google Pay, COD, form địa chỉ VN; món hết hàng trong giỏ, giá đổi khi đặt; hiệu ứng thêm vào giỏ.

**ERP:** dòng chứng từ sửa được (SL + đơn giá + lô + thành tiền); số lượng thập phân, đơn vị, quy đổi; lô/HSD/serial/vị trí; nhận một phần ("40/50"); tự lưu nháp + đóng 3 lựa chọn; ngoại tuyến kho sóng yếu; Fab + khay cùng lúc; găng tay/ngoài trời; khối "so với ngân sách"; luồng duyệt nhiều cấp (Timeline hiện chỉ là dòng hoạt động); từ chối kèm lý do, trả lại sửa, chuyển người duyệt, duyệt hàng loạt; sinh trắc khi duyệt tiền; duyệt xong đi tiếp hay về danh sách.

**Số nền thiếu:** vùng an toàn (trên/dưới), cỡ chữ tên ở đầu đối tượng, tỉ lệ ảnh theo loại nội dung, lề 16 hay 20 cho app lai.

## Luật lõi va với ngành (cần mục ngoại lệ có điều kiện)
- "Một nút đặc mỗi màn" vs ecom "Thêm vào giỏ" + "Mua ngay"; ERP "Duyệt" vs "Từ chối" ngang hàng.
- "Huy hiệu số chỉ cho việc phải xử lý" vs số món trong giỏ.
- "Hoàn tác thay hỏi" vs hành động có hệ quả kế toán / kiểm toán (ghi sổ kho, duyệt chi).
- "Không hoàn tác → hộp thoại xác nhận" vs nút "Đặt hàng · <giá>" (hộp thoại giảm chuyển đổi).
- "Đóng khi có thay đổi → Bỏ thay đổi?" vs phiếu cần "Lưu nháp".
- Stepper 1–99 vs số lượng kho hàng trăm/nghìn.
- Ô đầu dòng 36–40 quá nhỏ cho ảnh sản phẩm thời trang.
- Màu giảm giá/khuyến mãi không thuộc tông nào; ký hiệu "đ" nhỏ nhạt lạ ở giá bán lẻ.
- Nút đặc tông đỏ (từ chối trong sheet) không có trong 5 bậc nút.
- Bước 4 (nghiên cứu Appllama) bắt buộc nhưng không có đường thay thế khi không có Appllama.
