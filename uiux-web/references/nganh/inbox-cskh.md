# Gói ngành: Hộp thư CSKH đa kênh / chat / trợ lý AI

Trạng thái: **Nháp** — WCAG 2.2 (2.2.2, 4.1.3, 1.4.1), WAI-ARIA (`role="log"`), NN/g (complex apps, infinite scrolling), Zendesk Garden (Save, Rich-text editor, Filters, Avatar, Tags, Timeline — C), Zendesk Help (custom layouts — C, một phần gián tiếp); số đo 3 khung vẫn từ khuôn cũ (E), chưa chụp đo. Chụp đo 27/11: phần lõi chưa đo được vì cần đăng nhập — giữ trạng thái (`nghien-cuu/do-san-pham-nganh-2711.md` §7). Khổ 1440.

Đọc khi: trang chính là danh sách hội thoại + luồng tin, hoặc ô hỏi trợ lý AI là việc chính. Bản ghi CRM gắn với hội thoại: `crm.md`.

## 1. Nhận diện + nhánh

| Nhánh | Dấu hiệu | Trang trung tâm | Khác biệt |
|---|---|---|---|
| **A. CSKH đa kênh** (B2B, nhân viên) | Nhiều kênh vào một hộp; phân công; SLA; ghi chú nội bộ | Hộp thư 3 khung | Dòng nguồn kênh; cột ngữ cảnh khách; trạng thái hội thoại Mở / Chờ / Xong |
| **A2. Phiếu (ticket)** | Phiếu có trường (loại, ưu tiên, nhóm), lịch sử | Trang phiếu: thuộc tính **trái** · luồng **giữa** · ngữ cảnh **phải** | Danh sách phiếu là view riêng (K1), không phải khung đầu của 3 khung |
| **B. Chat người dùng** (nhắn tin trong sản phẩm, messenger) | Người với người, không phân công | 2 khung: danh sách \| luồng | Không SLA, không ghi chú nội bộ; đã xem / đang gõ |
| **C. Trợ lý AI** | Ô hỏi là việc chính; người hỏi máy | 1 khung hội thoại + lịch sử bên trái | Câu trả lời dài dạng tài liệu; nguồn trích; dừng / thử lại |

## 2. Người dùng & việc chính

- **Nhân viên CSKH** (ca 8 giờ, nhiều hội thoại song song): nhận ra nguồn → trả lời nhanh bằng mẫu / gợi ý → tra hồ sơ khách → tạo đơn / cơ hội tại chỗ → đóng hoặc chuyển.
- **Trưởng nhóm**: phân công, theo dõi SLA quá hạn, xem hội thoại của người khác, báo cáo (→ K4).
- **Người dùng chat (B)**: đọc tin mới, trả lời, gửi tệp.
- **Người dùng trợ lý (C)**: hỏi, đọc câu trả lời, chép, hỏi tiếp, quay lại hội thoại cũ.

## 3. Điều hướng

- Hộp thư là một mục sidebar có **số** hội thoại chưa xử lý của tôi (qđ 25); vào trang → sidebar thu thành rail để nhường chỗ (tuỳ chọn, qđ 18).
- Cột danh sách có chế độ xem: Của tôi · Chưa phân công · Tất cả · Đã xong + lọc kênh / thẻ / người phụ trách; ô tìm đầu cột (phím `/` là lối phụ). Lọc đã áp = tag "Nhóm: giá trị" trên danh sách, số kết quả ngay dưới tag (16 §4).
- URL theo hội thoại (`/inbox/<id>`): mở link sâu, Back trình duyệt về hội thoại trước.
- Nhánh C: cột trái = lịch sử hội thoại theo ngày + "Cuộc trò chuyện mới" (nút chính duy nhất của cột).

## 4. Trang chủ chốt

### Hộp thư 3 khung · [app] → K7
- Mốc theo 02 K7 (qđ 18a). ≥ 1200: danh sách 320–360 cố định · luồng co giãn (`min-width:0`) · cột ngữ cảnh 300–340 thu / mở được. 840–1199: danh sách + luồng; ngữ cảnh mở thành ngăn phải. < 840: một cột xếp chồng Danh sách → Luồng → ngăn ngữ cảnh, Back về danh sách.
- Vỏ tràn toàn khung (§7); mỗi khung cuộn riêng, đầu khung dính. Khung thuộc tính / ngữ cảnh **kéo đổi bề rộng** được, nhớ theo người dùng; layout theo nhóm nhân viên, thứ ít dùng ẩn trong cột ngữ cảnh (Zendesk layouts · C).
- Trạng thái: chưa chọn hội thoại → khung luồng trống có một câu + phím tắt; danh sách trống theo chế độ xem ("Không còn hội thoại chưa phân công").

### Danh sách hội thoại (khung trái)
- **ConversationRow** ~64–72: avatar 40 · tên · **dòng nguồn** `<Kênh> · <Nguồn>` · xem trước 1 dòng · giờ hoạt động cuối · người phụ trách (avatar nhỏ) · SLA nếu sắp / đã quá.
- Sắp theo hoạt động cuối; tải thêm khi cuộn xuống (§7). Hội thoại mới khi đang thao tác → viên "↑ 3 hội thoại mới", không chèn đẩy dòng dưới con trỏ (§5).

### Luồng tin (khung giữa)
- **ThreadHeader** 52–56 dính: avatar · tên · dòng nguồn · trạng thái (Mở / Chờ khách / Xong) · người phụ trách (chọn được) · nút "Đóng hội thoại" · nút mở cột ngữ cảnh.
- Luồng: tin nhóm theo người gửi; tách ngày bằng viên giữa; **InternalNote** khác hẳn tin khách; tin hệ thống (đã chuyển cho An, đã đóng) là dòng chữ nhỏ giữa luồng.
- Cuối: dải gợi ý (chip) → **Composer**. Tải tin cũ khi cuộn lên, giữ vị trí đang đọc.
- Thứ tự mặc định: tin mới nhất **dưới cùng**, ô soạn ngay dưới. Nhóm làm email là chính được chọn "mới nhất trên cùng" — khi đó ô soạn mặc định thu gọn (Zendesk · C).
- Phiếu (A2): lịch sử phiếu dùng Timeline lõi, không dùng cho bước tuần tự (→ Stepper).

### Cột ngữ cảnh khách (khung phải)
- Liên hệ (giá trị + icon + nút chép, không "Nhãn: Giá trị") → thẻ / phân khúc → người phụ trách → tóm tắt cơ hội / đơn (tiền đủ, tabular) → hội thoại trước → tạo nhanh (`+ Tạo đơn`, `+ Tạo cơ hội`, `+ Ghi chú`) trong nhóm thu gọn. Mở bản ghi → `crm`. Tín hiệu AI (ý định, cảm xúc, gợi ý) đặt **cạnh** hội thoại, không chiếm đầu cột.
- Khách chưa định danh: "Chưa gắn khách · Tìm hoặc tạo khách" — không đoán ghép tự động.

### Trợ lý AI · [app] + [nd] → **khuôn riêng gói: Hội thoại một cột**
- Cột đọc giữa, bề rộng chữ 45–75 ký tự (qđ 15) → câu hỏi người dùng (bong bóng / khối phải) → câu trả lời (khối toàn bề rộng cột, định dạng tài liệu: đoạn, danh sách, bảng, mã) → hàng hành động dưới câu trả lời (Chép · Thử lại · Đánh giá) → ô hỏi dính đáy.
- Trống: lời mời ngắn + 3–4 câu hỏi mẫu bấm được (không bịa năng lực). Đang sinh: nút **Dừng** thay nút gửi.

## 5. Luật kiểm được

Đã ở lõi, không chép: lọc — Esc đóng, focus về nút mở, số kết quả qua `role="status"`, đổi lọc bỏ chọn (→ 16 §4, §6; 09 §7).

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Danh sách tự cập nhật không đổi thứ tự / không đẩy dòng dưới con trỏ khi người dùng đang thao tác; mục mới qua viên "n mới" bấm để nạp, hoặc có nút tạm dừng | — | [app] | Sàn | WCAG 2.2.2 · A |
| Vùng luồng là `role="log"` (live polite): tin đến được đọc, focus không bị dời; "Đã gửi" / lỗi gửi qua `role="status"` | — | [app] | Sàn | WCAG 4.1.3 · A; WAI-ARIA |
| Ghi chú nội bộ khác tin gửi khách bằng ≥ 2 tín hiệu (nền `warning-tint` + icon khoá + nhãn "Ghi chú nội bộ · khách không thấy"); ô soạn ở chế độ ghi chú đổi viền, nút đổi chữ thành "Lưu ghi chú" | 2 tín hiệu | [app] | Sàn | WCAG 1.4.1 · A; an toàn dữ liệu |
| Tin gửi có trạng thái Đang gửi · Đã gửi · (Đã xem) · **Lỗi + Gửi lại**; tin lỗi giữ nguyên nội dung | — | [chung] | Sàn | an toàn dữ liệu · qđ 23 |
| Bản nháp từng hội thoại giữ nguyên khi chuyển sang hội thoại khác / tải lại trang | — | [app] | Sàn | an toàn dữ liệu · E |
| Gợi ý AI / trả lời mẫu chỉ **chèn vào ô soạn** để người sửa; không tự gửi cho khách | — | [app] | Sàn | không bịa nội dung · qđ 27 |
| **Bộ lọc hộp thư dạng tab gạch chân tối giản (`Tất cả` \| `Chưa đọc`) & in đậm hội thoại chưa đọc**: cột danh sách ưu tiên 2 tab gạch chân căn trái (`Tất cả` \| `Chưa đọc`, mục chọn in đậm + gạch chân `2px`, không bọc hộp xám segmented, không dùng pill "N hội thoại mới"). Hội thoại chưa đọc đánh dấu bằng **chữ in đậm** (tên + xem trước + giờ) + chấm tròn nhỏ; đã đọc dùng nét thường. *(Sai: hộp xám 4 tab + pill "2 hội thoại mới"; Đúng: 2 tab gạch chân + in đậm dòng chưa đọc)*. | 2 tab · đậm chưa đọc | [app] | Chuẩn | Evo Helpdesk v2.8.0 (2026-12-22), góp ý người dùng · E |
| **Dòng hội thoại 2 dòng gọn + logo/icon kênh nhỏ** *(thay quy ước cũ "hiện kênh bằng chữ trên dòng danh sách" — Ngưng dùng chữ kênh dài ở dòng danh sách)*: `ConversationRow` gọn **2 dòng** (~56px), thay chữ `ZALO OA` / `EMAIL` / `WEB WIDGET` bằng **logo/icon kênh gọn (`28×28`, có `title`/`aria-label`)** bên trái; dòng 1 gồm tên + SLA rút gọn (`-5p`, `12p`) + giờ; dòng 2 là xem trước 1 dòng; bỏ mã phiếu thừa khi đã có ở đầu luồng. *(Sai: thẻ 3 dòng lặp chữ kênh & mã phiếu; Đúng: 2 dòng thoáng có logo kênh 28×28 + tên + SLA gọn)*. | 2 dòng · icon 28px | [app] | Chuẩn | Evo Helpdesk v2.8.0 (2026-12-22), góp ý người dùng · E |
| Enter gửi, Shift+Enter xuống dòng; nút gửi có tooltip ghi phím; cho đổi sang Ctrl+Enter trong cài đặt | — | [chung] | Chuẩn | quy ước app chat · D |
| Ô soạn tự giãn rồi cuộn trong ô; nút đính kèm / mẫu / emoji có `aria-label` + tooltip, vùng bấm ≥ 32; định dạng không áp được cho vùng chọn → vô hiệu | 40–160 | [chung] | Chuẩn | Garden rich-text editor · C; qđ 1 |
| Thanh công cụ soạn: Tab vào thanh; nếu Tab dùng để thụt lề → **Alt+F10** (Option+F10) vào thanh; ←/→ đi trong thanh; Esc đóng menu thanh, trả focus về chỗ cũ | — | [chung] | Sàn | WCAG 2.1.1, 2.1.2 · A; Garden · C |
| Lưu thuộc tính phiếu (lưu tường minh): nút Lưu **luôn bật**; đang lưu → loader trong nút, bỏ qua bấm lại; lỗi → tại ô + tóm tắt đầu trang; "Huỷ" trả giá trị đã lưu, không xoá trắng form, không tải lại trang; rời khi chưa lưu → 16 §2 với nhãn **Quay lại** · **Rời không lưu** | — | [app] | Chuẩn | Garden save · C |
| Bong bóng tin ≤ 72% bề rộng luồng; chữ xuống dòng giữ khoảng trắng, URL dài `overflow-wrap:anywhere` (qđ 26) | ≤ 72% | [chung] | Chuẩn | khuôn cũ · E |
| Người phụ trách hiện trên dòng + đầu luồng; người khác đang soạn trong cùng hội thoại → báo "An đang trả lời" trên ô soạn | — | [app] | Chuẩn | E |
| SLA ghi bằng chữ ("còn 12 phút", "quá 5 phút" `danger-ink`); không đếm từng giây | — | [app] | Chuẩn | E; WCAG 2.2.2 |
| Trợ lý AI: có nút Dừng khi đang sinh; câu trả lời đang sinh không đọc từng mẩu cho trình đọc màn hình — báo một lần khi xong | — | [app] | Chuẩn | WCAG 4.1.3 · A (cách làm: E) |
| Trợ lý AI: nội dung do AI soạn có nhãn; trả lời dựa trên tài liệu thì dẫn nguồn bấm được | — | [app] | Chuẩn | E |

## 6. Thành phần riêng

Lõi dùng ở đây: SegmentedControl · Combobox (người phụ trách) · SidePanel · Avatar · Tooltip · Toast (`thanh-phan.md`).

**ConversationRow** — xem §4. Avatar theo loại (`thanh-phan §Avatar`); trạng thái nhân viên kèm chữ. Không kẻ dưới, không sọc màu trái; tách bằng khoảng + nền khi chọn. Hover hiện hành động nhanh (Gán · Đóng) chỉ khi không ở chế độ chọn nhiều.

**ChannelSourceLine** — biểu tượng kênh 14 + `<Kênh> · <Nguồn>` `text-xs` `ink-muted`, cắt "…" có tooltip đủ. Dùng ở dòng, đầu luồng, cột ngữ cảnh.

**MessageBubble** — tin vào trái / tin ra phải; nhóm theo người gửi (góc bo theo vị trí trong nhóm là quyết định gói). Tệp: thẻ tên + cỡ + tải; ảnh: xem tại chỗ (lightbox Esc đóng, trả focus).

**InternalNote** — khối toàn bề rộng luồng, nền `warning-tint`, chữ `ink`, icon khoá, nhãn + tác giả + giờ; nhắc tên đồng nghiệp bằng `@`.

**Composer** — phân đoạn `Trả lời khách | Ghi chú nội bộ` (chế độ ghi chú: viền `warning`, placeholder đổi) → ô chữ tự giãn → hàng công cụ: đính kèm · mẫu trả lời (gõ `/` mở danh sách) · gửi. Kênh có giới hạn (cửa sổ 24 giờ, độ dài) → báo ngay trên ô, không đợi gửi lỗi.
- Thanh định dạng: ≤ **4 nhóm** theo thứ tự chữ → đoạn → chèn media → khác (HTML, emoji). Cao **48** (nút đệm 8), bản gọn **40** (đệm 4) trong ngăn. Văn bản dài: thanh dính **trên**; chat ngắn: được đặt **dưới**. Hẹp → nhãn thành icon, nút cuối vào menu tràn; ô chữ chừa ≥ 20 (Garden · C).

**SuggestionChips** — một hàng chip cuộn ngang ngay trên Composer (gợi ý AI, mẫu hay dùng); không băng quảng bá "AI" ở đầu hộp thư.

**CustomerContextPanel** — §4; nhóm thu gọn nhớ trạng thái theo người dùng.

**AiAnswerBlock** (nhánh C) — khối câu trả lời: nội dung định dạng → nguồn (chip số → mở tài liệu) → hành động Chép · Thử lại · Hữu ích / Không hữu ích (icon có tên). Mã: khối có nút chép riêng.

**Icon nghiệp vụ** (Lucide; quy tắc dùng → 17): hộp thư `inbox` · hội thoại `messages-square` · tin nhắn `message-circle` · gửi `send` · trả lời `reply` · ghi chú nội bộ `lock` · đính kèm `paperclip` · gán người `user-plus` · phiếu `ticket` · SLA `clock` · đóng hội thoại `circle-check` · trợ lý AI `sparkles`.

## 7. Ngoại lệ có điều kiện với lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Nội dung bọc khung trang có bề rộng tối đa (→ 02) | Vỏ tràn toàn khung, mỗi khung cuộn riêng | Trang chia 2–3 khung hộp thư / chat | quy ước sản phẩm hộp thư · D (chưa chụp đo) |
| Nhãn luôn hiện trên ô (qđ 22) | Ô soạn tin không nhãn hiển thị; placeholder nêu người nhận + kênh, có `aria-label` | Ô soạn tin trong luồng chat | quy ước app chat · D |
| Danh sách dài: phân trang (lõi [app]) | Tải thêm khi cuộn; luồng tin tải tin cũ khi cuộn lên, giữ vị trí | Danh sách hội thoại sắp theo thời gian, có tìm + lọc | NN/g infinite scrolling · B |

## 8. Lỗi hay gặp

- Hội thoại mới nhảy lên đầu đúng lúc nhân viên bấm → mở nhầm khách.
- Ghi chú nội bộ chỉ khác màu nền nhạt → gửi nhầm cho khách.
- Gợi ý AI tự gửi, hoặc băng "✨ Trả lời thông minh" chiếm đầu hộp thư.
- Không biết hội thoại đến từ trang / số nào khi một công ty có nhiều trang.
- Trợ lý AI không có nút Dừng; câu trả lời dài không định dạng.

## 9. Chưa kiểm

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Số đo 3 khung (320–360 / 300–340), cao dòng 64–72 | Lấy từ khuôn cũ; Zendesk cho kéo đổi bề rộng, không công bố số. Chụp đo ≥ 3 sản phẩm hộp thư trước khi lên Thử |
| Toast có hành động (Garden cấm: tự ẩn, khó với tới) | Giữ lõi: toast có Hoàn tác không tự ẩn (qđ 3, qđ 34d); việc cần quyết định → Alert tại chỗ |
| Nhánh B (chat người dùng) | Dùng khuôn 2 khung + luật §5 trừ phần phân công / SLA / ghi chú; trạng thái "đang gõ" là chữ nhỏ trên ô soạn |
| Nhánh C: độ rộng cột, cách hiện nguồn | Cột đọc theo [nd] (`66ch`); nguồn dạng chip số sau đoạn |
| Ghép / tách hội thoại, gộp khách trùng | Luôn Xem lại (hai hồ sơ cạnh nhau, chọn trường giữ) — qđ 21 mức vừa |
| Tìm trong hội thoại | Ô tìm trong ThreadHeader, đánh dấu kết quả, ↑/↓ đi giữa kết quả |
| Phân công tự động, hàng đợi vòng | Chỉ báo "Tự gán cho An theo vòng" là tin hệ thống trong luồng |

## 10. Tham chiếu

- Tài liệu: WCAG 2.2 (2.2.2 Pause Stop Hide, 4.1.3 Status Messages, 1.4.1) · WAI-ARIA `log` role · NN/g (infinite scrolling tips, complex application design) · Zendesk Garden (Save, Rich-text editor, Filters, Avatar, Tags, Timeline, Notifications) · Zendesk Help (custom layouts, conversation order). URL: `nghien-cuu/tl-goi-nganh.md`, `tl-ds-nganh-khach-hang.md` §2, `nguon-uiux-tu-viet.md` §inbox-chat.
- Sản phẩm để xem mẫu (chưa chụp đo): Intercom, Zendesk, Front, Freshdesk, Chatwoot, Gmail, Slack; trợ lý: ChatGPT, Claude.ai.
