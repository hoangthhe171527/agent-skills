# Học có chọn lọc: cập nhật skill sau mỗi việc giao diện

Skill này phải tốt lên sau mỗi lần dùng, nhưng **không phình ra**. Chỉ học điều đã được kiểm chứng và dùng lại được. Ghi điều đó vào đúng chỗ, gỡ cái cũ mà nó thay, và báo người dùng.

## 1. Khi nào chạy

Chạy **sau** mỗi lần gặp một trong các trường hợp sau, không chạy giữa chừng:
- Người dùng **duyệt, từ chối hoặc sửa** một artifact, hay góp ý một màn thật.
- Nghiệm thu (chấm điểm, soát ảnh) bắt được lỗi **đã gặp ít nhất một lần trước đó**.
- Người dùng **chê một cách làm** và chỉ ra cách thay.

## 2. Lọc: chỉ ghi khi qua được cả hai cửa

**Cửa vào** (cần ít nhất một):
- **Quyết định đã duyệt:** người dùng chốt rõ ràng ("ok", "làm theo đề xuất", "đổi thành…").
- **Lặp lại:** cùng một lỗi hay cùng một lời sửa xuất hiện **≥ 2 lần**, ở hai màn hoặc hai lượt khác nhau.
- **Có chuẩn hoặc số đo:** WCAG, luật của store, HIG/M3, hoặc số đo thật (tương phản, vùng chạm, chiều cao, thời gian).
- **Thay cách làm bị chê:** người dùng nói cách cũ rối hoặc xấu và chỉ ra cách mới.

**Cửa loại** (dính một trong các điều sau thì KHÔNG ghi):
- Sở thích một lần, chỉ đúng cho một màn hay một nội dung cụ thể.
- Trùng với luật đã có. Khi đó **sửa luật cũ**, không thêm luật mới.
- Mâu thuẫn với luật cứng hoặc quyết định đã có, mà chưa so theo thứ tự bằng chứng ở `nghien-cuu/_quyet-dinh-gop.md`.
- Dữ liệu, nội dung, tên riêng của dự án, ngoại trừ gói thương hiệu.
- Điều người dùng chưa duyệt, hoặc chỉ là suy đoán của agent.

## 3. Ghi vào đâu

| Phạm vi của bài học | Nơi ghi |
|---|---|
| Đúng cho mọi app | **Lõi:** đúng chương hay thẻ thành phần liên quan trong `references/` (`thanh-phan*.md`, `01…17`; sửa tại chỗ) |
| Chỉ đúng cho một ngành | Gói ngành `references/nganh/<ngành>.md` |
| Bố cục của một màn được duyệt | Gói của dự án đó, ghi là **tham khảo, không bắt buộc**; không đưa lên lõi, không thành khuôn cho màn sau, kể cả trong chính dự án đó |
| Chỉ đúng cho một thương hiệu hay dự án (Viomni) | Gói thương hiệu `references/goi/<tên>.md` (Viomni: `references/goi/viomni.md`) |

## 4. Cách ghi một luật

- **Một luật là một câu kiểm được**, kèm ví dụ ngắn "Sai / Đúng" và **nguồn**: ngày, artifact hoặc PR, lời người dùng.
- Luật cũ bị thay thì đánh dấu **"Ngưng — dùng X"**, giữ ít nhất một bản MINOR rồi mới xoá ở bản MAJOR. Không để hai luật nói ngược nhau.
- Ghi `CHANGELOG.md` theo semver: PATCH là sửa chữ hoặc số, MINOR là thêm mẫu hay luật Chuẩn, MAJOR là đổi luật cứng hay tên. Kèm mục "Việc cho gói / app" nếu code đang chạy lệch luật mới. Cập nhật dòng "Phiên bản" trong `SKILL.md`.
- Mỗi lượt học **tối đa 3 luật**. Nhiều hơn là dấu hiệu đang nhồi.

## 5. Đồng bộ và báo

- Đồng bộ các bản chép: `powershell -ExecutionPolicy Bypass -File "$HOME\.claude\scripts\dong-bo-skill-web.ps1"` để chạy khô và xem trước, rồi thêm `-Apply` để chép thật. Bản gốc là `~/.claude/skills/uiux-web`; các bản chép nằm ở `~/.agents/skills`, `~/.codex/skills`, `~/.gemini/config/skills`, `D:\_omnicrm\.agents\skills`. Có xung đột thì dừng và báo.
- Báo người dùng **một dòng** trong câu trả lời, ví dụ: "Skill web 2.1.0: thêm luật X (nguồn: artifact …)". Không cập nhật im lặng.

## 6. Ví dụ

| Tình huống | Ghi? | Vì sao |
|---|---|---|
| Người dùng chê bảng dài bị khuất cột và duyệt cách ghim tiêu đề + cột trái | **Có**, ghi vào thẻ Bảng dữ liệu: bảng > 50 dòng hoặc rộng hơn khung thì ghim tiêu đề, ghim cột định danh, giới hạn cao theo khung | Đã duyệt; dùng lại cho mọi trang |
| Nút chính viền rỗng bị yêu cầu đổi sang tô đặc ở 2 artifact | **Có**, sửa thẻ Nút (gói thương hiệu nếu chỉ Viomni) | Lặp ≥ 2 lần |
| Người dùng thích chữ "Gửi" hơn "Gửi góp ý" ở đúng một nút | Không | Sở thích một lần, chỉ một màn |
| Agent thấy "có lẽ nên bo góc 14" nhưng không ai duyệt, không có số đo | Không | Chưa qua cửa vào |
