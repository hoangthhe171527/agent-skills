# Gói ngành: Trợ lý AI (chat trợ lý · tác tử · AI trong app nghiệp vụ)

Trạng thái: **Thử** (Appllama 2026-11, ~68 màn / 9 app, chỉ ảnh iOS gói miễn phí; lỗi, hết lượt, đang stream **chưa kiểm**; + qđ 4, 7, 8, 13, 17, WCAG 4.1.3). Khung 390. Lõi mở rộng chỉ trỏ tên.

## 1. Nhận diện + nhánh

Dùng khi việc chính là **hỏi một trợ lý và nhận câu trả lời sinh ra**, hoặc giao cho nó làm việc thay.

| Nhánh | Dấu hiệu | Đơn vị · màn trung tâm | Khác biệt |
|---|---|---|---|
| **A. Chat trợ lý** | Ô hỏi là việc chính; lịch sử, dự án | Hội thoại · Chat mới / Hội thoại | Không thanh tab; trả lời không bong bóng |
| **B. Tác tử có công cụ** | Kết nối email, lịch, tệp; làm thay người dùng | Việc · Hội thoại + thẻ quyền | Xin quyền trong chat; mức duyệt theo công cụ (qđ 4) |
| **C. AI trong app nghiệp vụ** | AI gắn với một đối tượng (ghi chú, khách, đơn) | Đối tượng · tab AI trong chi tiết | Không đổi thanh tab app; chip hành động |

Phiên giọng nói dùng chung cho A, B. App lai: app nghiệp vụ có trợ lý → điều hướng theo gói chính, tab AI theo nhánh C.

## 2. Điều hướng

- **A, B: không thanh tab** (6/6, mục 7). Màn gốc = chat mới. ☰ 44 trái trên mở **ngăn kéo trái** (6/6) chứa mọi điểm đến khác.
- Ngăn kéo ~85% bề ngang: trên = 3–5 điểm đến (Dự án · Sản phẩm · Ảnh…), dòng 44–48, icon 22 + chữ 17 → "Gần đây" (tiêu đề hội thoại 1 dòng) + "Tất cả chat ›" → chân: Avatar (mở Cài đặt) + nút **"Chat mới"** viên đặc có chữ (4/6). Đóng: vuốt, chạm lớp phủ, ✕ — cùng một việc (chương 01).
- Việc chính: **Composer (prompt AI)** nổi đáy (6/6). Chat mới còn có ✎ phải thanh trên (3/6).
- Thanh trên hội thoại: **không tiêu đề** (5/6); nút tròn nổi; ≤ 2 nút phải (✎ · "…"). Tên model ▾ giữa thanh là lựa chọn (1/6).
- Tìm lịch sử: **ô tìm dính đáy** màn lịch sử (4/5; chương 01 "tìm là việc chính → đáy").
- Cài đặt: modal (sheet nấc lớn, ✕ trái — 3/3) → khuôn 11.
- **C:** AI là **tab trong chi tiết đối tượng** hoặc hành động trong "…" của đối tượng — **không** thêm tab AI vào thanh tab app (3/3). Tab AI có Composer dính đáy → ẩn thanh tab (chương 01).
- Sáng / Tối theo hệ thống (qđ 22).

## 3. Màn chủ chốt

### Chat mới → khuôn 9 (biến thể không tin)
- ☰ trái · phải ✎ / chat tạm → khoảng trống ~40% cao → dấu app 32–40 + lời chào `greeting` ("Chào buổi tối, Lan") → (chip gợi ý cuộn ngang **ngay trên ô soạn**, cao 44, 2/6) → Composer (prompt AI).
- Chạm chip gợi ý = gửi câu đó như tin người dùng. Gợi ý là chip, không dòng gạch chân giống liên kết (mục 8).
- **Chat tạm** (biến thể): tiêu đề "Chat tạm" + một câu "Không lưu vào lịch sử, không dùng để huấn luyện." + ✕ thoát về chat thường.
- Nâng cấp: trong ngăn kéo / Cài đặt, hoặc khi chạm chế độ khoá; không thẻ cố định trên ô soạn.

### Hội thoại → khuôn 9 (biến thể trợ lý)
- Tin người dùng: ChatBubble phải ≤ 75%, nền `fill`, bo 20, chữ 17 (mục 7).
- Tin trợ lý: **AnswerBlock** — không bong bóng, tràn lề 16 (5/6).
- Trên câu trả lời: **ProcessDisclosure** gập (4/5).
- Nguồn: **SourceChip** cuối câu; cuối câu trả lời "20 nguồn" chồng 3 biểu tượng 16 → sheet nguồn.
- Sản phẩm dài (code, tài liệu, app nhỏ; > ~1 màn hoặc dùng lại được) → **MessageCard** (biến thể sản phẩm AI) trong luồng → chạm mở DocViewer modal. Code ngắn: khối code trong AnswerBlock.
- **ResponseActions** dưới câu trả lời (6/6). **Câu nhắc tin cậy một lần** dưới câu trả lời **cuối**: "<Tên> là AI và có thể sai. Hãy kiểm tra thông tin quan trọng." 13 `muted` ≥ 4.5:1 — không lặp dưới mỗi tin.
- FollowUpList dưới câu trả lời cuối (1/6, lựa chọn). ClarifyCard khi trợ lý cần ≥ 2 thông số (2/6).
- Đang sinh: nút của Composer thành ■ dừng; người dùng cuộn lên → không kéo cuộn, nút ↓ tròn (vùng 44) cách ô soạn 12 (khuôn 9). Trình đọc màn hình: không đọc từng chữ; báo một lần "Đã trả lời xong" (lịch sự, WCAG 4.1.3).
- Dừng giữa chừng: giữ phần đã sinh + "Đã dừng" 13 `muted`.

### Chọn mô hình → khuôn 5 (sheet) · ModelPicker
- Mở từ chip model trong Composer (3/6) hoặc tên ▾ giữa thanh trên. Sheet nấc vừa; popover là lựa chọn (3/6).
- Tham số phụ (mức suy luận) = **trang con đẩy trong cùng sheet** (‹), không sheet thứ hai (qđ 8).
- Chế độ của gói cao hơn: **hiện + 🔒 + nhãn gói**, chạm → khuôn 15 (3/3, qđ 17). Chữ giữ ≥ 4.5:1, không làm mờ cả dòng.

### Lịch sử hội thoại → khuôn 2
- Từ "Tất cả chat ›" trong ngăn kéo. `screen-title` "Chat" + nút lọc phải (Tất cả · Đã ghim) → (chip chế độ) → ConversationRow (biến thể lịch sử trợ lý: không avatar, tiêu đề 1 dòng + thời gian 13 `muted`) → **hàng đáy: ô tìm + nút "Chat mới" viên đặc** (4/5).
- Nhấn giữ / "…": Đổi tên · Ghim · Thêm vào dự án · Chia sẻ · Lưu trữ · Xoá (đỏ, cuối). Xoá một chat: làm ngay + toast "Đã xoá · Hoàn tác" (qđ 4 thấp, qđ 5).
- Trống (07): ô icon + "Chat của bạn sẽ hiện ở đây"; không thêm nút trùng "Chat mới".

### Phiên giọng nói → **KHUÔN MỚI: Phiên giọng nói**
```
▭ [⌄ thu 44 | tên trợ lý + đồng hồ "0:05" 15 chữ số đều | CC 44]
↓ [Giữa: hình trạng thái (sóng / quả cầu) + chữ "Đang nghe…" / "Đang trả lời…"]
↓ (Phụ đề trực tiếp 2–3 dòng, dòng cũ mờ dần)
▭ [Dải nút tròn 56, khe 16: 🎤 tắt tiếng · máy ảnh / chia sẻ màn · loa · Kết thúc]
```
- "Kết thúc" = nút tròn tối đặc (`ink`) có nhãn; đỏ đặc chỉ khi gói dựng phiên như màn cuộc gọi (qđ 32).
- Trạng thái bằng chữ + hình (chờ nói · đang nghe · đang trả lời · tắt tiếng); nền theo hệ thống, vầng màu là lựa chọn (2/4).
- ⌄ thu → thanh nổi cao ~56–64 dưới thanh trên của hội thoại (chấm sóng · 🎤 · Kết thúc) — lựa chọn (1/4).
- Kết thúc → về hội thoại; bản chữ của phiên nằm trong luồng.
- Lần đầu: màn mồi micro khuôn 14, **một nút** mở hộp thoại hệ thống (qđ 7); chọn ngôn ngữ ở Cài đặt › Giọng.

### Xem sản phẩm → DocViewer (modal toàn màn)
- ✕ trái · tên giữa · phải: chia sẻ + "…" (Sao chép · Lưu tệp · Lưu PDF · Xuất bản).
- Code: đơn cách 13, tô cú pháp, **xuống dòng mềm**, không cuộn ngang. App nhỏ chạy tương tác trong khung.

### Kết nối + quyền tác tử (B) → thẻ trong luồng + sheet
- **ConnectorCard** trong hội thoại khi việc cần dịch vụ chưa nối → "Kết nối Gmail" → hộp thoại đăng nhập hệ thống (modal) → sheet "Đang kết nối…" → "Đã kết nối" + danh sách **ToolPermissionRow** → về hội thoại: thẻ "Đã kết nối ✓".
- Mức duyệt mặc định theo hệ quả (qđ 4):

| Nhóm công cụ | Mặc định | Khi chạy |
|---|---|---|
| Đọc (xem thư, xem lịch, tìm tệp) | Tự làm | Dòng sự kiện trong luồng |
| Ghi đảo được (tạo nháp, gắn nhãn, thêm việc) | Tự làm | Dòng sự kiện + "Hoàn tác" |
| Gửi ra ngoài, xoá, chia sẻ, mời người | **Hỏi trước** | Thẻ xem lại (mục 9) |
| Tiền rời hệ thống, ký, ghi sổ | **Hỏi trước**; không cho "Tự làm" | Thẻ xem lại + nút "<Việc> · <số tiền>" |

- Người dùng đổi mức từng công cụ: Tự làm · Hỏi trước · Chặn. Tên công cụ bằng chữ thường ngày ("Gửi email thay bạn"), không tên kỹ thuật.

### Cài đặt trợ lý → khuôn 11 (modal)
- Nhóm: Tài khoản · Cá nhân hoá (Bộ nhớ · Hướng dẫn riêng) · Kết nối · Giọng · **Kiểm soát dữ liệu** · Liên kết đã chia sẻ · Trợ giúp.
- Kiểm soát dữ liệu: "Dùng chat của tôi để cải thiện mô hình" **mặc định tắt** hoặc hỏi một lần lúc bắt đầu (mục 8) + "Tìm hiểu thêm"; "Xoá toàn bộ chat"; chat tạm.
- Bộ nhớ: công tắc (cả trong sheet đính kèm, 1/3) + "Quản lý bộ nhớ" (mục 9). Công tắc bật = `switch-on` (qđ 13).

### AI trong chi tiết đối tượng (C) → khuôn 3 + khuôn 9
- SegmentedControl trong chi tiết: "Tóm tắt · Bản ghi · AI" hoặc "Chi tiết · Hoạt động · AI" (1/3).
- Tab AI = Hội thoại với ngữ cảnh khoá vào đối tượng: tin chào nêu đối tượng ("Hỏi về đơn DH-0012") → **chip hành động** ngay trên Composer (Tóm tắt · Soạn email tiếp · Liệt kê việc cần làm) — chạm = gửi.
- Kết quả có cấu trúc theo đối tượng (Việc · Người phụ trách · Hạn). Ghi vào hệ thống (tạo việc, sửa trường) theo bảng mức duyệt ở trên.
- Lối khác (2/3): "…" của đối tượng có hành động AI (Tóm tắt · Soạn email · Dịch). Nút trợ lý nổi (nếu có) tắt / dời được trong Cài đặt (1/3).

## 4. Luồng chữ ký

| Luồng | Bước | Cửa một chiều |
|---|---|---|
| **A. Hỏi → trả lời** (1) | Gõ / chạm chip → ↑ → tin hiện ngay + ProcessDisclosure "Đang suy nghĩ…" → chữ hiện dần, nút ■ → xong: ResponseActions + câu nhắc. **Cùng màn** | Không ("Tạo lại" giữ bản cũ) |
| **B. Đính kèm** (2–3) | + → **popover** hoặc **sheet** (Máy ảnh · Ảnh · Tệp \| Kết nối) → bộ chọn hệ thống (**modal**) → ảnh nhỏ 56 vào Composer (✕ gỡ) → ↑. Giới hạn hiện trong sheet ("Còn 1 lượt tải lên hôm nay") | Không |
| **C. Đổi mô hình** (1–2) | Chip model → **sheet** → chọn (đóng ngay) hoặc **đẩy trong sheet** "Mức suy luận" → ✓. Khoá → khuôn 15 | Không |
| **D. Tác tử có quyền** (4) | ConnectorCard → "Kết nối Gmail" → **modal** đăng nhập hệ thống → **sheet** quyền → hội thoại; việc "Hỏi trước" → thẻ xem lại → "<Việc>" | Việc gửi ra ngoài / tiền: an toàn đặt **trước** (qđ 4) |
| **E. Giọng nói** (2) | Nút giọng (ô soạn trống) → (lần đầu: màn mồi micro) → **modal** phiên → "Kết thúc" → hội thoại có bản chữ; ⌄ thu thành thanh nổi | Không |
| **F. Hỏi lại có cấu trúc** (1–3) | ClarifyCard → chọn / tự nhập → "Câu tiếp" → "Xong"; ✕ = trả lời bằng chat | Không |

## 5. Thành phần riêng ngành

Lõi mở rộng dùng ở đây: **Composer (prompt AI) · ConversationRow · MessageCard · DocViewer · ReasonSheet (lý do 👎) · ContextSwitcher (dự án / không gian)**. Lõi 37: ChatBubble · Sheet · Chip · Badge · ActionMenu · SettingsRow · PermissionPrimer · Paywall · Toast · EmptyState · SegmentedControl.

**AssistantDrawer** — bố cục ở mục 2; nền `sheet`, lớp phủ `scrim` phần còn lại; chân cố định. Đẩy màn sang phải hoặc phủ (lựa chọn); Android: modal navigation drawer M3. Chỉ cho app không thanh tab.

**AnswerBlock** — `body-long` 17 / cao dòng 1.5, tràn lề 16; tiêu đề markdown 20/600; danh sách số / chấm; code trong dòng đơn cách 15 nền `fill` bo 4; khối code đơn cách 13 nền `card` + "Sao chép" phải trên; khoảng đoạn 16. Không dùng cho tác tử "nhân vật" nhắn ngắn (dùng ChatBubble trái).

**ResponseActions** — icon 20 `muted`, vùng 44, khe 8: Sao chép · 👍 · 👎 · Tạo lại · "…" (Đọc to · Chia sẻ · Báo lỗi — chữ). Icon nào cũng có nhãn trợ năng; việc ít quen vào "…" có chữ (mục 8). Sao chép → toast "Đã sao chép". 👎 → ReasonSheet, không bắt buộc.

**ProcessDisclosure** — một dòng 15 `muted`: icon + "Đang suy nghĩ…" / "Đã xong 2 bước" + ›; chạm mở danh sách bước (tìm, đọc nguồn, chạy công cụ). Đang chạy: chữ nhấp nháy nhẹ; Giảm chuyển động → tĩnh.

**SourceChip** — hình cao 22 bo 6 nền `fill`, chữ 13 "vnexpress.net +3", vùng chạm 44 (S11); chạm → sheet nguồn. Không chú thích số [1].

**FollowUpList** — 3 dòng "↳ câu hỏi" 15/600 cao ≥ 52, kẻ `sep`; chạm = gửi; chỉ dưới câu trả lời cuối.

**ModelPicker** — dòng: tên 17 + Badge gói + mô tả 13 một dòng ("Nhanh nhất", "Cho việc phức tạp") + ✓ phải; dòng khoá: 🔒 + nhãn gói; dòng "Mức suy luận · Vừa ›" đẩy trang con, mỗi mức có câu đánh đổi 13 ("Chậm hơn, kỹ hơn").

**ClarifyCard** — thẻ `card` bo 20 đệm 16: câu hỏi 17/600 + "‹ 1/3 ›" phải → lựa chọn A–E (ô 52–64 nền `fill`: chữ cái 24 + tiêu đề 15 + giải thích 13; chọn nhiều được) → "Tự nhập…" → "Bỏ qua" viền trái · "Câu tiếp" / "Xong" đặc phải (S25).

**ConnectorCard** — logo 48 · tên 17 + ✓ xác minh · mô tả 15 · kẻ · trạng thái StatusLabel ("Chưa kết nối" / "Đã kết nối") + nút "Kết nối <dịch vụ>" nhỏ đặc. Dưới thẻ câu 13: "<Tên> hỏi trước khi gửi hay xoá. Ngắt kết nối lúc nào cũng được."

**ToolPermissionRow** — nhóm "Đọc · 12" / "Ghi · 25" (đầu nhóm HOA) → dòng: tên việc 15 bằng chữ thường ngày + mô tả 13 + mức ▾ phải (Tự làm · Hỏi trước · Chặn). Mặc định theo bảng ở mục 3.

## 6. Dữ liệu & nội dung

- **Lời chào** theo buổi + tên: "Chào buổi sáng, Lan". **Chữ gợi ý ô soạn:** "Hỏi bất cứ điều gì" · "Hỏi tiếp…" · "Mô tả ảnh bạn muốn" · trong tab AI: "Hỏi về đơn này".
- **Thời gian lịch sử** theo độ gần (05): "Vừa xong", "11:18", "Hôm qua". Tiêu đề chat tự đặt 3–6 chữ, sửa được.
- **Quá trình:** "Đang suy nghĩ…", "Đang tìm 12 nguồn…", "Đã xong 2 bước". **Nguồn:** "vnexpress.net +3", "20 nguồn".
- **Giới hạn:** "Còn 1 lượt tải lên hôm nay"; mức tốn "Tốn gấp 5 lần".
- **Câu nhắc tin cậy:** "<Tên> là AI và có thể sai. Hãy kiểm tra thông tin quan trọng." Một chỗ.
- **Mức duyệt:** Tự làm · Hỏi trước · Chặn. **Chat tạm:** "Không lưu vào lịch sử · không dùng để huấn luyện".
- **Chữ nút:** Gửi (icon, nhãn trợ năng "Gửi") · Dừng · Sao chép · Tạo lại · Chat mới · Kết nối Gmail · Gửi email · Sửa · Bỏ qua · Câu tiếp · Xong · Kết thúc · Nâng cấp.

## 7. Ngoại lệ có điều kiện với luật lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Thanh tab 3–5 tab, hiện ở mọi khu vực (01) | Không thanh tab; AssistantDrawer mở bằng ☰ | App chỉ có **một việc chính** (hỏi trợ lý); mọi điểm đến khác là kho của việc đó (lịch sử, dự án, sản phẩm), ≤ 5. App có ≥ 2 việc chính ngang hàng → thanh tab | 6/6 app chat trợ lý |
| Tin của mình màu nhấn (khuôn 9) | Tin người dùng bong bóng `fill`; trả lời trợ lý không bong bóng, tràn lề | Hội thoại người ↔ trợ lý AI (không phải người ↔ người) | 5/6 app |

Không nhận: công tắc huấn luyện bật sẵn (mục 8); công tắc bật màu xanh dương (qđ 13); dòng khoá làm mờ 40% (chữ dưới 4.5:1); gợi ý dạng dòng gạch chân; thẻ nâng cấp cố định trên ô soạn; thêm tab AI vào thanh tab app nghiệp vụ (0/3).

## 8. Mẫu xấu

- Công tắc "Giúp cải thiện mô hình" **bật sẵn** — chia sẻ dữ liệu mặc định, người dùng ít khi vào Cài đặt.
- Công tắc bật màu xanh dương (qđ 13).
- Câu nhắc, thời gian xám nhạt 13 trên nền kem, dưới 4.5:1.
- Hàng icon hành động không nhãn, sát nhau, vùng chạm hẹp (đoán "Đọc to" vs "Chia sẻ").
- Gợi ý trong tin chào là dòng gạch chân giống liên kết — không rõ là gửi câu hay mở trang.
- Thẻ nâng cấp dính trên ô soạn ở mọi chat trống, chiếm vùng ngón cái.
- Tên công cụ kỹ thuật (`list_send_as`) trong sheet quyền → người dùng duyệt mù.
- Công cụ gửi email mặc định "Tự duyệt" (qđ 4: gửi ra ngoài không hoàn tác được).

## 9. Chưa kiểm

Mọi dòng là **đề xuất**.

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Thẻ xem lại hành động của tác tử | MessageCard có nút: tóm tắt (người nhận · tiêu đề · 2 dòng thân) + "Sửa" viền trái · "Gửi email" đặc phải (S25); việc có tiền → "<Việc> · <số tiền>". Dựa qđ 4, 16-mau §1 |
| Lỗi giữa chừng, mất mạng | Giữ phần đã sinh + dòng 13 `danger-ink` "Mất kết nối" + "Thử lại" ngay dưới; không toast chung (16-mau §10) |
| Hết lượt | Composer khoá, dòng trên ô "Hết lượt đến 15:00 · Nâng cấp" (qđ 17: nói việc cần làm); chat cũ vẫn đọc được |
| Tạo lại, sửa tin | Bộ chuyển "‹ 2/2 ›" dưới câu trả lời; sửa tin người dùng → nhánh mới, giữ bản cũ |
| Bảng markdown trên 390 | ≤ 3 cột trong dòng; > 3 cột → MessageCard mở DocViewer (cột đầu ghim, khuôn 10) |
| Chia sẻ hội thoại | Sheet xem trước + "Tạo liên kết"; thu hồi ở Cài đặt › Liên kết đã chia sẻ |
| Xoá toàn bộ chat | qđ 4 vừa: hộp thoại "Xoá 128 cuộc trò chuyện?" + "Xoá 128 chat" đỏ + "Huỷ" |
| Quản lý bộ nhớ | Màn "Trợ lý nhớ gì": danh sách mục, xoá từng mục (Hoàn tác), "Xoá hết" (hộp thoại) |

## 10. Tham chiếu

Mã chỉ mở được tới 2026-12-11; nội dung trên đã đủ để dựng màn không cần mở lại.

- **Chat mới:** `6473753684/oth_4xxu2` Claude · Home · `6670324846/oth_bv6z1` Grok · Chat Home · `6477489729/oth_8qlf3` Gemini · chat tạm
- **Hội thoại:** `6448311069/oth_sl4vk` ChatGPT · Response · `6473753684/oth_k1q2c` Claude · Response · `1668000334/oth_t1yt6` Perplexity · Answer + nguồn
- **Ô soạn, đính kèm:** `6448311069/oth_vthob` ChatGPT · Attach · `6473753684/oth_vtujo` Claude · Add to Chat
- **Chọn mô hình:** `6473753684/oth_gi3ea` · `6473753684/oth_9ni8q` Claude · Model / Effort · `6477489729/oth_a84xl` Gemini · Model Selector
- **Lịch sử:** `6473753684/oth_5ca0d` Claude · Chats · `1668000334/oth_onhee` Perplexity · Library · `6448311069/oth_f5gzb` ChatGPT · Actions Menu
- **Giọng nói:** `6473753684/oth_b4n2p` Claude · Voice · `6477489729/oth_zrkjb` Gemini · Live · `6794501026/oth_srzxf` Grok Bot · thanh thu nhỏ
- **Sản phẩm, hỏi lại:** `6473753684/oth_87nea` Claude · Code Artifact · `6670324846/oth_216ll` Grok · Options
- **Kết nối, quyền:** `6794501026/oth_4jbom` Grok Bot · Gmail Prompt · `6794501026/oth_ho1no` Grok Bot · Tool Permissions
- **Cài đặt:** `6473753684/oth_267dv` Claude · Privacy · `6448311069/oth_7mglz` ChatGPT · Settings
- **AI trong đối tượng:** `6745517667/oth_h9vrz` · `6745517667/oth_7as41` Notee · AI Chat · `6747097475/oth_6agb4` HiNoter · Actions Menu
