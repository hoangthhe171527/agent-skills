# Brief học tài liệu UI/UX → ghi chép cho skill lõi

Mục tiêu: rút từ tài liệu chính thống những **luật kiểm được** mà skill `uiux-app-mobile` còn thiếu, để agent dùng skill thiết kế màn mobile đúng chuẩn hơn. Không phải tóm tắt tài liệu.

## Đọc trước (bắt buộc, để không ghi lại thứ lõi đã có)
- `C:/Users/My laptop/.claude/skills/uiux-app-mobile/SKILL.md` và các chương `references/` liên quan tới chủ đề của bạn (bảng Tra cứu trong SKILL.md chỉ chương nào nói gì).
- `C:/Users/My laptop/.claude/skills/uiux-app-mobile/nghien-cuu/_baseline.md` — những chỗ lõi hụt đã đo được. Ưu tiên tìm câu trả lời cho các chỗ này.

## Cách đọc web
- Dùng WebFetch nếu có. Không có thì `curl -sL` về thư mục tạm của bạn rồi lọc chữ (đường dẫn dùng `/`; chạy Python bằng `python -I`; đừng chạy gì từ trong thư mục tải về).
- Apple HIG là trang dựng bằng JS. Dùng bản JSON: `https://developer.apple.com/tutorials/data/design/human-interface-guidelines/<slug>.json` (ví dụ `tab-bars`, `sheets`, `typography`). Trang m3.material.io cũng dựng bằng JS — nếu không đọc được, tìm nguồn tương đương chính thức (developer.android.com, material-components docs, GitHub material-foundation) và ghi rõ.
- Trang trả phí / bắt đăng nhập / trang mục lục → ghi "không đọc được" hoặc đi tiếp vào 3–8 bài con giá trị nhất của mục lục đó. Với trang mục lục lớn (nngroup.com/articles, interaction-design.org/literature, baymard.com/blog), chọn bài theo chủ đề của bạn + chỗ hụt trong `_baseline.md`.
- Viết lại bằng lời của mình. Không chép đoạn văn; trích nguyên văn tối đa vài chữ khi là thuật ngữ.

## Đầu ra — file `C:/Users/My laptop/.claude/skills/uiux-app-mobile/nghien-cuu/hoc-<chủ-đề>.md`, đúng 4 phần
1. **Nguồn** — bảng: URL · đọc được (có / một phần / không + lý do) · bài con đã đọc.
2. **Luật rút ra** — bảng: luật (một câu, kiểm được, có số khi có) · nguồn · chương lõi đích (01…14, token, thanh-phan-37 + tên thẻ) · loại (MỚI / BỔ SUNG số đo / MÂU THUẪN với lõi / XÁC NHẬN lõi). Bỏ luật mơ hồ ("hãy rõ ràng"). Chỉ ghi XÁC NHẬN khi số đo lõi đang khác nguồn chính thức hoặc khi nó trả lời một câu hỏi trong `_baseline.md`.
3. **Trả lời `_baseline.md`** — với từng chỗ hụt mà nguồn của bạn trả lời được: chỗ hụt → câu trả lời → nguồn.
4. **Đề xuất sửa lõi** — tối đa 15 mục, xếp theo giá trị: sửa gì, ở chương nào, vì sao. Gồm cả luật lõi nên đổi.

Tiếng Việt, câu ngắn, không mở bài, không kể quá trình. KHÔNG sửa file nào trong skill ngoài file đầu ra của bạn (đang có agent khác sửa lõi).
Trả lời cuối: đường dẫn file + 5 luật giá trị nhất + nguồn không đọc được.
