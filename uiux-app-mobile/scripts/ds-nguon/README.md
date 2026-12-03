> **Nguồn sự thật = `references/*.md` của skill** (từ 2026-11-27). Các script dưới đây chỉ để dựng lại artifact trực quan; `build_refs.py` đã khoá (`--force`) vì chạy sẽ ghi đè các sửa tay ở `token.md`, `thanh-phan-37.md` và các chương. Muốn đồng bộ artifact: sửa md trước, rồi cập nhật `gen_tokens.py` / README thành phần theo md. Từ 2.4.0 `thanh-phan-37.md` chỉ là mục lục, thẻ nằm ở `references/co-ban/*.md` — `build_refs.py` vẫn ghi kiểu một file, không chạy trước khi sửa.

# Nguồn sinh artifact Design System

Script sinh các file của artifact https://claude.ai/artifact/DvV7D4g3auWYGGSgcZAhUU. Đặt cả thư mục cạnh một thư mục `project/` (lấy về bằng Artifact read từng file):

1. `python -I gen_tokens.py` ghi `project/tokens.json` (43 màu × 3 giao diện).
2. `python -I gen_v2.py` ghi 37 thành phần (README + preview.html). Script này dùng lại phần hình xem trước của `gen_components.py`.
3. `css_v2.css` là phần CSS thêm cho bản v2. Phần này đã gộp vào `project/components/bundle.css`.
4. `python -I qa.py [Tên1,Tên2]` dựng `qa.html` 3 cột (Sáng / Tối / Tương phản cao) để chụp kiểm.

Đăng lại: Artifact publish với `root` = thư mục này, `file_path` = `project/design-system.json`, `files` = mọi file trong `project/`. Đọc index trên máy chủ ngay trước khi đăng.

5. `build_refs.py`: đặt cạnh các thư mục `std/` (chương), `ds/project/`, `skill/uiux-app-mobile/`. Script chép chương vào `project/` và `references/`, gộp `thanh-phan-37.md` và `token.md`, rồi soát các mẫu sai (tiền có dấu cách trước đ, ví dụ xoá cũ).
