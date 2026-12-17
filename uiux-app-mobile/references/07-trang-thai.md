# Trạng thái, phản hồi và ngoại tuyến

Màn đẹp ở trạng thái "có dữ liệu" mới chỉ là một phần năm công việc.

## Năm trạng thái bắt buộc của màn dữ liệu

| Trạng thái | Vẽ gì | Không |
|---|---|---|
| Đang tải lần đầu | Khung xương đúng hình khối thật (khối tổng + 4–6 dòng) | Vòng quay giữa màn trắng |
| Có dữ liệu | Khuôn màn | — |
| Trống thật | Ô icon 56–64 nền `fill` + icon `muted` + 1 câu + nút tạo (làm chủ khung nhìn, không dính đỉnh) | Đoạn giải thích, hình lớn, hướng dẫn cử chỉ, ô icon màu nhấn, UI debug sót |
| Trống do lọc / tìm | 1 câu + nút chữ "Bỏ lọc" | Icon lớn (người dùng không cần được an ủi) |
| Lỗi | Câu nói chuyện gì + cách sửa + "Thử lại"; giữ dữ liệu cũ nếu có | Màn trắng, mã lỗi thô |

Thêm khi có: **làm mới** (kéo xuống, giữ dữ liệu cũ), **không quyền** (nói cần quyền gì), **tải thêm** (dòng khung xương cuối danh sách, không nút "Tải thêm"), **hết dữ liệu** (bảng tin dạo xem: không vẽ gì, không "Đã hết"; danh sách có mục tiêu — đơn, tìm, so sánh: hiện tổng "124 đơn" ở đầu hoặc "Đã xem 40/124").

Việc dở dang: mở lại app hiện lối "Tiếp tục …" (bài đang học, phiếu nháp, giỏ chưa trả); mở lại khôi phục màn + vị trí cuộn. Không bật hộp thoại / popup lúc mở màn hay theo đồng hồ; lời mời đánh giá store (`SKStoreReviewController` / Play In-App Review) chỉ gọi **sau mốc hoàn thành tích cực**, không cắt ngang lúc khởi động hay giữa tác vụ; banner cập nhật không khẩn luôn hoãn tới lúc rảnh.

## Phản hồi thao tác

| Thao tác | Phản hồi |
|---|---|
| Đang gửi | Vòng nhỏ trong nút giữ nguyên độ đậm (không mờ kiểu khoá), khoá nút chống gửi trùng, nhãn đổi ("Đang gửi…"); không khoá màn |
| Thành công, kết quả trước mắt | Không toast; chính kết quả là phản hồi |
| Thành công, kết quả ở chỗ khác | Toast "Đã gửi báo giá cho Phạm Minh Đức" + "Xem" |
| Hệ quả thấp: xoá / lưu trữ / ẩn một mục | Làm ngay + toast "Đã xoá" + "Hoàn tác" (ở lại đến khi bấm / đóng / rời màn) — không hỏi trước |
| Hệ quả vừa: nhiều mục, có đối tượng tiền | Hộp thoại nêu đối tượng + số tiền |
| Hệ quả cao: xoá tài khoản, xoá dữ liệu lớn | Gõ để xác nhận |
| Tiền rời hệ thống / chứng từ đã ghi sổ | Không hoàn tác: an toàn đặt **trước** (phí hiện sớm, màn Xem lại hoặc SlideToConfirm); đảo bằng hành động riêng có lý do. Nút Xem lại "<Việc> · <số tiền>" thì không thêm hộp thoại |
| Lỗi nhập liệu | Ngay dưới ô, khi rời ô (không trước khi người dùng chạm ô); nói cách sửa |
| Lỗi máy chủ | Banner đầu form + lỗi từng ô, hoặc toast có "Thử lại" (không tự ẩn); giữ dữ liệu người dùng đã nhập |

Chi tiết theo mức hệ quả: `16-mau.md` §1. Căn cứ: WCAG 3.3.4 — giao dịch tiền / pháp lý, sửa / xoá dữ liệu cần ít nhất một trong ba: đảo được · kiểm lỗi + cho sửa · bước xem lại trước khi chốt.

## Mốc thời gian phản hồi

| Thời gian | Hiện |
|---|---|
| < 0.1 s | Không cần chỉ báo; cảm giác tức thời (mọi chạm phải phản hồi trong mốc này) |
| 0.1–1 s | Nút đổi trạng thái nhấn; chưa cần vòng quay |
| > 1 s | "Đang chạy" tại chỗ (vòng trong nút, khung xương sau 150ms) |
| 2–10 s | Chỉ báo vô định + chữ tiến triển cụ thể ("Đang tải 3 ảnh"), không "Đang tải" |
| > 10 s | Thanh % + "Huỷ" + cho rời màn làm việc khác; báo khi xong |

Nhịp tương tác mục tiêu < 400ms. Biết thời lượng → chỉ báo xác định. Khởi động > 2 s có chỉ báo; nhấn phát media → trong 1 s phát hoặc hiện đang chuẩn bị.

## Ngoại tuyến và đồng bộ

- Mất mạng: banner mảnh đầu màn "Đang ngoại tuyến · hiện dữ liệu lúc 09:42"; vẫn xem được dữ liệu đã tải.
- Ghi khi ngoại tuyến (nếu app hỗ trợ): dòng mới hiện ngay với nhãn "Chưa đồng bộ"; tự gửi khi có mạng; lỗi đồng bộ hiện ở chính dòng đó.
- Chữ người dùng đã gõ không bao giờ mất vì lỗi mạng (giữ nháp). Phiên mobile trung bình ~72 giây → lưu trạng thái liên tục.
- Hết phiên / giới hạn giờ: báo trước + gia hạn một chạm (≥ 20 s để phản ứng), không mất nháp (WCAG 2.2.1). Mẫu đầy đủ: `16-mau.md` §10.
- Dữ liệu realtime (chat, đơn mới): chèn có hiệu ứng nhẹ, không nhảy vị trí cuộn của người đang đọc; có nút "↓ 3 tin mới".

## Quyền hệ điều hành

- Không xin quyền lúc mở app. Xin **ngay trước khi cần** (bấm "Chụp ảnh" mới xin camera).
- Màn mồi trước hộp thoại hệ thống khi quyền khó xin lại (thông báo, vị trí, theo dõi): một câu lợi ích + **một nút** mở hộp thoại hệ thống. Không "Để sau", không ✕ trước khi thấy hộp thoại (HIG; vi phạm bị từ chối duyệt). Màn mồi ATT: cấm ưu đãi, cấm hình giả hộp thoại.
- Bị từ chối: tính năng vẫn có lối khác (chọn ảnh thay vì chụp) hoặc nút "Mở Cài đặt" — không hỏi lại liên tục.
