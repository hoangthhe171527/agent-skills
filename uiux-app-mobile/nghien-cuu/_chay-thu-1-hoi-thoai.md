# Chạy thử 1 — màn Hội thoại (Hộp thư) Viomni, 2026-11-27, skill 2.3.1

Chỉ đọc code `omni-flow-app` origin/main 29af736. Không chụp màn thật → điểm là `code-read`.

## Kết quả
- Đọc ~120KB (16 file). Điểm 68/100, KHÔNG ĐẠT (tiêu chí 8 = 0 do lỗi chặn).
- Cao: C1 mốc ngày Sáng #8A95A8 trên trắng 3,02:1 (`thread_page.dart` mốc ngày); C2 trích dẫn trong bong bóng gửi 3,53 / 3,03:1 (`message_bubble.dart` khối trích); C3 thao tác tin chỉ qua nhấn giữ / vuốt / chạm đúp; C4 `chatPrimary` #0068FF ở 5 chỗ; C5 gán người + đóng chỉ trong ⓘ (≥ 3 chạm), web có ngay đầu khung.
- Vừa: mất nháp khi rời màn; không có "↓ tin mới"; giờ chỉ theo ngày; ô tệp lệch MessageCard; TextField / SnackBar / Duration tay; AssignSheet thiếu "Giao cho tôi" + Hoàn tác; "Gửi lại" cao 40; câu giải thích thừa.

## Bằng chứng từ code Viomni (nâng mức Thử ở `nganh/xa-hoi-chat.md` nhánh C, `mo-rong/giao-tiep.md`)
Trỏ theo symbol, không theo số dòng.
- Trả lời trích dẫn: thanh trích trên ô soạn có ✕ "Huỷ trả lời" (`message_composer_parts.dart`), vuốt để trả lời ngưỡng 64 + rung (`message_bubble.dart`).
- Nhấn giữ tin: hàng cảm xúc + menu nền đặc (`message_actions_overlay.dart`); CRM: Trả lời · Sao chép · Ghim · Tạo việc · Tạo cơ hội.
- Cảm xúc nội bộ tách cảm xúc của khách (ReactionBar mẫu mới).
- Lỗi gửi: giữ chữ khi lỗi; gửi lại giữ khoá idempotency; quá hạn hỏi "Gửi thành tin mới?"; nút "Bỏ".
- Kênh không gửi được: thanh lý do thay ô soạn.
- Mẫu trả lời: ⚡ trong menu ⊕ → sheet → chèn vào ô, không gửi; có bộ mẫu mặc định.
- Trạng thái gửi: chỉ tin gửi cuối mang "Đã xem"; Đang gửi / Đã gửi / Đã nhận / Đã xem / Gửi lỗi; đồng hồ khi nằm hàng chờ ngoại tuyến.
- Media hết hạn: tự xin URL mới một lần + "Tải lại ảnh".
- Tìm trong hội thoại: n/N + ▲▼.
- Tin khách thu hồi: "Tin nhắn đã được thu hồi".
- Dòng nguồn "loại + tài khoản" (nhiều OA) thay "Zalo".
- Viomni ĐÃ BỎ ghi chú nội bộ (web #137, API #129) — ghi chú là tuỳ sản phẩm, không mặc định.

## Vướng của skill (đầu vào cho bản sau)
Chặn: (1) không có bậc "quyết định người dùng đã duyệt" trong thứ tự áp dụng — mẫu iMessage của gói vs nhánh C gói ngành vs "app theo web"; (2) gói Viomni không ghi quyết định bỏ ghi chú; (3) không có chế độ chấm từ code.
Nên: số dòng trong gói trôi (dùng symbol); gói chưa ánh xạ thẻ mở rộng → widget (Composer → MessageComposer, MessageCard → MessageFileAttachments, AssigneePicker → AssignSheet); lõi tự ngược ở chat (giờ theo cụm chưa định nghĩa; nút gửi ẩn / khoá / 🎤; bong bóng nhận `card` + bóng vs xám không bóng; bo 6 vs 19/5; sàn chữ 11 / 11,5 / 12); chương 11 thiếu lỗi chức năng + "nhấn giữ có tính là cử chỉ"; không có đường đọc theo việc; kit không có khối chat + thiếu icon.
