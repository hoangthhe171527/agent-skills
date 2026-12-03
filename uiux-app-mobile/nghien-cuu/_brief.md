# Brief nghiên cứu gói ngành (Appllama)

Mục tiêu: rút **ngữ pháp giao diện của một ngành** từ app doanh thu cao, ghi thành công thức kiểm được, để skill `uiux-app-mobile` dựng đúng màn cho app ngành đó mà không cần mở lại Appllama (mã màn hết mở được sau 2026-12-11).

## Đọc trước
- `~/.claude/skills/appllama-usage/SKILL.md` + `references/research-methods.md` — cách dùng công cụ, kỷ luật nghiên cứu.
- `~/.claude/skills/uiux-app-mobile/references/02-khuon-man.md` (16 khuôn màn) và danh mục tên thành phần ở `references/thanh-phan-37.md` (chỉ đọc các tiêu đề `## `) — ghi kết quả bằng tên khuôn / thành phần này.

## Luật
- Tiếng Việt, câu ngắn. Số đo quy về khung 390pt.
- **Nhìn ảnh thật**: `list_app_screens` trả URL ảnh (hết hạn ~1 giờ). Tải ngay về thư mục tạm của bạn bằng `curl -sL -o <scratch>/<ngành>/<app>_<screen>.jpg "<url>"` (đường dẫn dùng dấu `/`), rồi Read ảnh. Mỗi lượt `list_app_screens` (1 credit) cho 10 màn — đi trọn hành trình của app quan trọng, không lấy mẫu lẻ.
- **Không** lưu ảnh vào thư mục skill; **không** chép màu, logo, tên thương hiệu vào công thức. Watermark Appllama góc trái trên — bỏ qua.
- Mỗi lượt gọi phải trả lời một câu hỏi của ngành (danh sách câu hỏi bên dưới). Không quét catalog để gom dữ liệu — điều khoản cấm và có phát hiện.
- Ngân sách credit ghi trong lời giao việc. `get_credits` miễn phí: gọi lúc đầu và khi còn ~20% ngân sách. Gặp lỗi giới hạn ngày/phút → dừng gọi, ghi lại chỗ dừng, vẫn viết kết quả đã có.
- Ưu tiên luồng "chữ ký" của ngành (không phải Onboarding/Paywall chung — lõi đã có). Onboarding/Paywall chỉ ghi khi ngành có kiểu riêng.
- Hội tụ ≥ 3/5 app = quy ước. Phân kỳ = lựa chọn, ghi cả hai phía.

## Đầu ra — một file `~/.claude/skills/uiux-app-mobile/nghien-cuu/<slug>.md`, đúng 9 phần theo thứ tự

1. **Phạm vi** — bảng: app · app_id · doanh thu/tháng · luồng đã đi · số màn đã nhìn. Cuối bảng: tổng credit đã dùng.
2. **Điều hướng ngành** — số tab và nhãn tab hay gặp (tỉ lệ), việc chính đặt ở đâu (nút +, thanh đáy, nút dính đáy), ô tìm ở đâu.
3. **Màn chủ chốt** — 6–12 màn đặc trưng ngành. Mỗi màn một khối:
   - `### <Tên màn>` → khuôn lõi số mấy (hoặc **KHUÔN MỚI**).
   - Thứ tự khối từ trên xuống (gạch đầu dòng, kèm số đo chính: cao, cỡ chữ, lưới cột, tỉ lệ ảnh).
   - Thành phần dùng (tên trong thư viện; thiếu thì **THÀNH PHẦN MỚI: tên**).
   - Trạng thái đặc thù (trống, hết hàng, khoá, đang tải, ngoại tuyến…).
   - Tham chiếu: 2–3 mã `app_id/screen_id` kèm tên app + tên màn.
4. **Luồng chữ ký** — 2–4 luồng: các bước, mỗi bước là đẩy / sheet / modal / lớp phủ, chỗ nào cửa một chiều, số bước trung vị.
5. **Thành phần mới** — mỗi cái: giải phẫu, số đo, trạng thái, khi dùng / khi không. Chỉ ghi cái 37 thành phần chưa có.
6. **Dữ liệu & nội dung** — định dạng giá, tiến độ, thời lượng, ngày, số lượng, nhãn trạng thái của ngành; chữ nút hay dùng.
7. **Quy ước vs lựa chọn** — bảng: mẫu · tỉ lệ trong mẫu đã xem · ghi chú.
8. **Mẫu xấu** — mẫu · vì sao · gặp ở đâu.
9. **Câu hỏi còn mở** — điều chưa đủ bằng chứng.

Không viết mở bài, không kể quá trình. Trả lời cuối cùng cho người giao việc: đường dẫn file + 5 dòng phát hiện quan trọng nhất + credit đã dùng.
