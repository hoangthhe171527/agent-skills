# Gói ngành: Xã hội / chat

Trạng thái: **Thử** (Appllama 2026-11, ~94 màn / 20 app, chỉ ảnh iOS, nhiều tài khoản mẫu trống; nhánh C phần lớn **suy luận**). Khung 390. Lõi mở rộng chỉ trỏ tên.

## 1. Nhận diện + nhánh

Dùng khi việc chính là **trao đổi giữa người với người**: nhắn tin, đăng / đọc bài, trả lời khách.

| Nhánh | Dấu hiệu | Đơn vị · màn trung tâm | Khác biệt |
|---|---|---|---|
| **A. Nhắn tin** | Hội thoại 1-1 / nhóm, gọi | Hội thoại · Danh sách + Màn chat | Tab có nhãn; ô soạn; cuộc gọi |
| **B. Bảng tin / cộng đồng** | Bài, theo dõi, bình luận, hồ sơ | Bài · Bảng tin | Nội dung tràn; hành động icon + số; kiểm duyệt trong "…" |
| **C. Hộp thư hỗ trợ đa kênh** | Khách từ nhiều kênh, gán người, đóng hội thoại | Hội thoại khách · Hộp thư đa kênh | Kênh, người xử lý, trạng thái — **Thử** |

Kênh nhóm nội bộ = A (dòng phẳng). C dùng màn chat của A + lớp nghiệp vụ.

## 2. Điều hướng

- **A:** 3–5 tab có nhãn (5/5): Chat · Cuộc gọi · Danh bạ · Cập nhật · Bạn. **Chat là tab 1** (chương 01: tab đầu có việc cần làm).
- **B:** 4–5 tab: Trang chủ · Tìm · Hoạt động · Hồ sơ (+ Tin nhắn). Hoạt động là tab riêng (4/6), không giấu lên góc trên. Mặc định có nhãn; chỉ icon (4/5 app) là lựa chọn của gói thương hiệu, chỉ trên viên thuốc nổi (chương 01).
- **Nút tạo:** A ✎ / + phải thanh trên (5/7) **hoặc** Fab phải dưới (4/7) — gói chọn một. B: ô soạn nhanh đầu bảng tin hoặc nút tạo ngoài thanh. Không + trong thanh tab (qđ 15).
- **Ô tìm:** A ngay dưới tiêu đề danh sách (5/5), cao 40–44; B tìm là một tab.
- **Huy hiệu tab Chat:** chấm (qđ 3); gói chọn oval thì oval (4/5 app có số). Số đầy đủ nằm trong dòng.
- **Màn chat, chi tiết bài có ô trả lời dính đáy:** ô soạn là khay việc chính → **ẩn thanh tab** (chương 01; 3/4 app nhắn tin).
- Đổi tài khoản / không gian: ContextSwitcher (tên ▾ đầu hộp thư, avatar không gian trái trên).

## 3. Màn chủ chốt

### Danh sách hội thoại (A, C) → khuôn 9
- `screen-title` "Chat" + ≤ 2 icon phải (máy ảnh · ✎) → ô tìm 40–44 → lọc: chip Tất cả · Chưa đọc · Nhóm **hoặc** "Tất cả ▾" phải thanh mở menu ("Chưa đọc" 3/3) → ConversationRow × n, ghim lên đầu.
- Người lạ → mục "Tin nhắn chờ" riêng, không vào hộp chính.
- Trống (07): ô icon + "Chưa có cuộc trò chuyện" + "Nhắn tin mới". Lọc ra rỗng: "Không có tin chưa đọc" + "Xem tất cả" (gỡ lọc). Nhấn giữ dòng → ActionMenu ≤ 7 mục: Ghim · Đánh dấu chưa đọc · Tắt thông báo · Lưu trữ · Xoá (đỏ, cuối).

### Màn chat (A, C) → khuôn 9
- Đầu 56: ‹ (+ số chưa đọc nơi khác "‹ 2") · avatar 36 + tên 17/600 + phụ 13 ("Đang hoạt động", "3 thành viên") · ≤ 2 icon phải (gọi thoại · video). Chạm tên → Thông tin hội thoại.
- Hội thoại mới: thẻ hồ sơ giữa (avatar 72–96, tên 22, "Xem hồ sơ"). Chip ngày dính đầu; dòng sự kiện 12 `muted` giữa ("Lan đã thêm Minh").
- ChatBubble (lõi): rộng tối đa 75–80%, **giờ theo cụm** (khuôn 9: cụm ≤ 5 phút, mốc giờ > 60 phút; #36); "Đã xem" 12 `muted` dưới tin gửi cuối hoặc ✓✓. Tin thẻ → MessageCard; phản ứng → ReactionBar. Kênh nội bộ nhiều người: được dùng dòng phẳng không bong bóng (1/1 app).
- Cuộn lên: nút tròn 36 "⌄" phải, cách ô soạn 12 (3/3), mang số "↓ 3". Composer (biến thể chat) dính đáy theo bàn phím.
- Trạng thái: đang gửi (đồng hồ) · lỗi (! `danger-ink` + "Chạm để gửi lại") · quyền ảnh bị từ chối (Banner + "Mở Cài đặt").

### Thông tin hội thoại / nhóm (A) → khuôn 12
- Avatar 96–112 giữa → tên 22–28 → "Nhóm · 3 thành viên" `muted` → QuickActions 4 (Gọi thoại · Video · Chia sẻ · Tìm) → SegmentedControl Thành viên · Ảnh, tệp · Cài đặt → "+ Thêm thành viên" đầu → thành viên avatar 40 + vai trò 13 `muted` phải ("Quản trị") → nhóm cuối chữ đỏ: Rời nhóm · Xoá chat.
- Tệp đã chia sẻ: Ảnh · Liên kết · Tài liệu + "Chọn" (BulkActionBar).

### Cuộc gọi (A) → **KHUÔN MỚI: Cuộc gọi**
```
▭ [↘ thu nhỏ 44 | tên 22/600 + "Đang đổ chuông…" / 01:20 chữ số đều 15 | thêm người 44]
↓ [Avatar 160–172 giữa  | video: hình người kia tràn, hình mình nổi 112×144 góc]
▭ [CallControls]
```
- Nền tối cả khi giao diện sáng (mục 7). "Kết thúc" đỏ đặc là nút chính (qđ 32). Thu nhỏ: viên nổi có đồng hồ trên màn chat (qđ 3). Gọi nhỡ → MessageCard cuộc gọi, icon `danger-ink` + "Gọi lại".

### Bảng tin (B) → **KHUÔN MỚI: Bảng tin** (đơn vị là bài, khác khuôn 8)
```
▭ [Logo / ☰ | (tab bảng tin) | ♡ hoặc +]
↓ (StoryRail)  (Ô soạn nhanh: avatar 36 + "Có gì mới?" 15 `muted` → mở modal soạn)
↓ [ScrollTabs / SegmentedControl "Dành cho bạn · Đang theo dõi"]
↓ [PostCard × n, vạch ngăn tràn ngang]
▭ [Thanh tab]
```
- Video tự phát tắt tiếng, 🔇 32 (vùng 44) góc; theo cài đặt tự phát của hệ thống. Nhấn giữ bài = xem nhanh + menu; cùng việc có trong "…" (qđ 20). Trống "Đang theo dõi": gợi ý + "Theo dõi".

### Chi tiết bài + bình luận (B) → khuôn 3
- ‹ · "Bài" · "…" → avatar 40 + tên + giờ → chữ 17 (`body-long`) → phương tiện → "20:03 · 01/10/2026 · 46 N lượt xem" 13 → EngagementBar → "Liên quan nhất ▾" (sắp xếp) → CommentRow × n.
- Ô trả lời dính đáy 40 "Viết trả lời" (2/2; Composer biến thể bình luận) → ẩn thanh tab. Video ngắn: bình luận trong **sheet** ~60% có tay nắm, hàng 6–8 emoji nhanh trên ô nhập. Danh sách lượt thích: **màn đẩy** (chương 01).

### Soạn bài (B) → khuôn 4 (modal)
- Chữ: "Huỷ" trái · "Bài mới" giữa → avatar + chip quyền xem "Mọi người ▾" → ô "Có gì mới?" focus sẵn → hàng icon (ảnh · GIF · bình chọn · vị trí) → chân trên bàn phím: "Đăng" phải, **khoá khi trống** (qđ 17; 2/2).
- Ảnh: 3 bước đẩy (chọn → sửa → chú thích) + "Chia sẻ" dính đáy; Bài · Tin · Video ngắn = SegmentedControl viên nổi đáy. Đóng khi có nội dung → tự lưu nháp (qđ 6).

### Hồ sơ người (B) → khuôn 12
- ProfileHeader: avatar 72–88 + 3 cột số (17/700 + nhãn 13: bài · người theo dõi · đang theo dõi) → tên 15/600 + tiểu sử → "Nhắn tin" viền trái · **"Theo dõi" đặc phải**, cùng cỡ (02 §3) → tab nội dung → lưới 3 cột khe 2, ô 3:4.
- Đã theo dõi: "Đang theo dõi ▾" xám → sheet (Tắt tiếng · Hạn chế · Bỏ theo dõi). "…" → action sheet: Báo cáo (đỏ) · Chặn · Sao chép liên kết · Huỷ. Hồ sơ mình: "Sửa hồ sơ" viền; trống "Viết bài đầu tiên".

### Hoạt động (A, B) → khuôn 8
- `screen-title` "Hoạt động" + "…" (Đánh dấu tất cả đã đọc) → chip Tất cả · Nhắc tên · Theo dõi · Trả lời → đầu nhóm Hôm nay / Tuần này → ActivityRow.
- Chưa đọc: chấm trái hoặc nền dòng tô nhạt (qđ 31, mục 7). "…" dòng → sheet: Hiện ít hơn · Xoá thông báo · Tắt loại này.

### Kiểm duyệt (B) → sheet từ "…"
- Báo cáo luôn trong "…" (5/5), chữ `danger-ink` (2/3). "Không quan tâm" / Báo cáo → ReasonSheet ("Gửi" khoá tới khi chọn chip, có "Bỏ qua"); thay nội dung trong cùng sheet (qđ 8); không hộp thoại xác nhận.

### Hộp thư đa kênh (C) → **KHUÔN MỚI: Hộp thư đa kênh** — Thử
Đã thấy (1–3 app): ChannelBadge chồng avatar; cài đặt kênh trong sheet; AssigneePicker; mẫu trả lời trong sheet có tìm; trạng thái kiểu Xong · Báo lại · Ghim. Bố cục dưới là **Thử — suy luận, chưa kiểm**:
```
▭ [`screen-title` "Hộp thư" | lọc kênh ▾ | tìm]
↓ [SegmentedControl Của tôi · Chưa gán · Tất cả]
↓ [Chip trạng thái Mở · Chờ khách · Đã đóng]
↓ [ConversationRow biến thể khách × n]
```
- Màn chat: dòng phụ đầu "Zalo · Giao: Lan ▾" (chạm → AssigneePicker); "Đóng" chữ phải thanh → về danh sách; toast "Đã đóng · Hoàn tác" hiện ở màn danh sách, ở lại tới khi rời màn.
- Composer (chat) có thể có phân đoạn Trả lời · Ghi chú; ghi chú = InternalNoteBubble. Ghi chú nội bộ: tuỳ sản phẩm, không mặc định. Mẫu trả lời: "/" hoặc ⚡ trong ô soạn → sheet tìm mẫu. SlaTag thay giờ trên dòng khi gần hạn.

## 4. Luồng chữ ký

| Luồng | Bước | Cửa một chiều |
|---|---|---|
| **A. Nhắn người mới** (3) | ✎ → **sheet** lớn "Tin nhắn mới" (tìm "Tên, số điện thoại" · Nhóm mới · gần đây · danh bạ A–Z + chỉ mục chữ cái) → chạm người → sheet đóng, **đẩy** màn chat → gõ, gửi | Không |
| **B. Gửi ảnh** (4) | + → bảng đính kèm → Ảnh (bộ chọn hệ thống) → **modal** xem trước nền tối (Cắt · Vẽ · Chất lượng, "Thêm chú thích", gửi tròn 48) → bong bóng hiện ngay (đang gửi → ✓✓) | Gửi (thu hồi là việc riêng) |
| **C. Tạo nhóm** (3) | Tin nhắn mới → Nhóm mới (**đẩy trong cùng sheet**) → chọn người (chip có ✕, "Tiếp" phải) → tên nhóm → "Tạo" → **thay** bằng màn chat nhóm, thẻ "Bạn đã tạo nhóm" + "Mời qua liên kết" | Tạo |
| **D. Đăng bài** (1 / 3) | Chữ: ô soạn nhanh → **modal** → "Đăng". Ảnh: **modal** chọn → sửa → chú thích (**đẩy**) → "Chia sẻ" | Đăng |
| **E. Báo cáo** (2) | "…" → **sheet** → ReasonSheet → "Gửi" → toast "Đã gửi báo cáo" | Gửi |
| **F. Gọi** (2) | 📞 đầu chat → Cuộc gọi (**modal** toàn màn) → "Kết thúc" → về chat, thẻ cuộc gọi | Không |

## 5. Thành phần riêng ngành

Lõi mở rộng dùng ở đây (chỉ trỏ tên, `thanh-phan-mo-rong.md`): **MediaGallery · VideoPlayer · DocViewer · ScanView · QuickActions · ContextSwitcher · BulkActionBar · ReasonSheet · ScrollTabs · Composer · ConversationRow · MessageCard · AssigneePicker**. Lõi 37: ChatBubble · ProfileHeader · Avatar · ActionMenu · SwipeRow.

Riêng gói: **ReactionBar · CallControls · PostCard · StoryRail · CommentRow · ActivityRow · ChannelBadge (C) · InternalNoteBubble (C) · SlaTag (C)**.

**ConversationRow** → lõi (biến thể chat; C = biến thể hộp thư CRM). Riêng gói: góc avatar mang chấm trực tuyến (A) hoặc ChannelBadge (C); C: SlaTag thay giờ khi gần hạn. Cỡ dòng: mục 7.

**Composer** → lõi, biến thể chat (A, C); ô trả lời bài, bình luận (B) = biến thể bình luận. Riêng gói: sheet bình luận video ngắn có hàng 6–8 emoji nhanh trên ô (B); C có phân đoạn Trả lời · Ghi chú (InternalNoteBubble) và mẫu trả lời "/" hoặc ⚡ → sheet tìm mẫu.

**MessageCard** → lõi. Riêng gói: thẻ cuộc gọi (gọi nhỡ icon `danger-ink` + "Gọi lại", từ khuôn Cuộc gọi); thẻ "Bạn đã tạo nhóm" + "Mời qua liên kết" (luồng Tạo nhóm).

**ReactionBar** — chip phản ứng 24–28 nền `card` viền `canvas` 2, emoji 16 (+ số 12), chồng mép dưới bong bóng; chạm → ai đã thả. Nhấn giữ tin → hàng 6–8 emoji 40 nổi trên tin; lối một chạm: "…" → "Thả cảm xúc" (qđ 20).

**CallControls** — khay bo 28 trên nền tối; lưới 3×2 nút tròn 64 + nhãn 13, khe 24: Video · Loa · Tắt mic │ Thêm · Chia sẻ màn · **Kết thúc** (đỏ đặc, phải dưới). Bật = nền sáng icon tối **và** nhãn đổi ("Đã tắt mic"). Thu gọn: viên 5 nút 56.

**PostCard** — đầu (avatar 32–40 · tên 15/600 · giờ `muted` · "…") → chữ 15–17, "… thêm" sau 3–4 dòng → phương tiện (tràn 4:5 · băng chuyền lộ mép · bo 16 trong lề) → **EngagementBar**: icon 20–24 + **số 13–15 liền sau** (5/5), lưu tách phải; đã thích = icon đặc + nhãn trợ năng "Bỏ thích".

**StoryRail** — hàng 88–104: avatar 64–80, vòng 3 `accent` (chưa xem) / `sep` (đã xem); ô đầu là mình + "+"; tên 12.

**CommentRow** — avatar 32 · tên 13/600 + "3 ngày · Đã sửa" `muted` · chữ 15 · "Trả lời · Xem bản dịch" 13 · ♡ 16 + số phải (vùng 44). Trả lời con thụt 44, nối bằng vạch 2 `sep`; "Xem 3 trả lời" `accent`.

**ActivityRow** — avatar 48–56 + huy hiệu loại 20–24 (icon trên `tone-*`) góc phải dưới · câu 15 tên đậm · giờ 13 · nút phải khi cần ("Theo dõi lại").

**ChannelBadge** (C) — tròn 16–20, icon kênh trắng trên màu kênh, viền `canvas` 2, góc phải dưới avatar. Lọc: chip có icon kênh. Màu kênh chỉ ở huy hiệu.

**AssigneePicker** (C) → lõi. Riêng gói: mở từ dòng phụ đầu chat "Zalo · Giao: Lan ▾"; dòng gỡ gán ghi "Chưa gán" cho khớp phân đoạn Của tôi · Chưa gán · Tất cả.

**InternalNoteBubble + chế độ Ghi chú** (C — **Thử, suy luận**; tuỳ sản phẩm, không mặc định) — phân đoạn "Trả lời · Ghi chú" trên ô soạn; Ghi chú: ô nền `warning-tint` + nhãn "Chỉ nội bộ" + icon gửi khác. Bong bóng: tràn ngang trừ lề 16, nền `warning-tint`, viền nét đứt `field-edge`, nhãn 12 "🔒 Ghi chú · Lan", không đuôi, không ✓✓. Không dùng `warning-tint` cho tin gửi khách.

**SlaTag** (C — **Thử, suy luận**) — 13 chữ số đều "còn 12 phút" `muted` → `warning-ink` khi còn < 25% → `danger-ink` + "Quá hạn 5 phút"; ở chỗ giờ của ConversationRow và dòng phụ đầu chat.

## 6. Dữ liệu & nội dung

- **Giờ danh sách** (theo chương 05 § Ngày giờ): hôm nay "14:05"; trong tuần "Thứ Bảy"; cùng năm "16/09"; khác năm "16/09/2025".
- **Giờ bảng tin:** "vừa xong", "10 phút", "3 giờ", "3 ngày"; quá 7 ngày "16/09"; chi tiết đủ "20:03 · 01/10/2026". Chip ngày trong chat: "Hôm nay", "Hôm qua", "Thứ Hai, 16/09".
- **Số đếm xã hội rút gọn** (không phải tiền): "6,1 N", "1,2 Tr"; dưới 1.000 đủ số; trợ năng đọc đủ "6.100 lượt thích". Chưa đọc đủ tới 99, sau đó "99+".
- **Thời lượng:** ghi âm "0:09"; cuộc gọi "3 phút"; đồng hồ gọi "01:20".
- **Nhãn** (chữ thường): Đang hoạt động · Đang soạn… · Đã xem · Đã sửa · Đang đổ chuông… · Gọi nhỡ · Quản trị. C (Thử): Mở · Chờ khách · Đã đóng · Chưa gán · Quá hạn.
- **Chữ nút:** Nhắn tin · Theo dõi · Đang theo dõi ▾ · Tham gia · Đăng · Chia sẻ · Gửi · Tạo · Gọi lại · Xem phiếu · Thêm vào lịch · Xem tất cả. Gợi ý ô: "Nhắn tin", "Có gì mới?", "Viết bình luận".

## 7. Ngoại lệ có điều kiện với luật lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Chưa đọc = chấm trái (khuôn 8) | Nền dòng tô nhạt `accent-tint` | Thông báo / hoạt động; kèm chấm, hoặc nền ≥ 3:1 với dòng thường (qđ 19) | 2/2 app; qđ 31 |
| Hộp thư: avatar 48, xem trước 1 dòng (khuôn 9) | Avatar 52–56, xem trước 1–2 dòng, dòng 76–88 | Danh sách hội thoại người / nhóm (A, C) | 3/3 app nhắn tin đo trên 390 |
| Nút phá huỷ không là nút chính (qđ 2) | "Kết thúc" đỏ đặc | Chỉ màn cuộc gọi đang diễn ra | qđ 32 |
| Sáng / Tối theo hệ thống (qđ 22) | Màn cuộc gọi luôn nền tối | Cuộc gọi đang đổ chuông / diễn ra | Màn gọi hệ thống iOS + Android; 1/1 app |

Không nhận: tab chỉ icon làm mặc định (4/5 app bảng tin — chương 01 đã cho gói thương hiệu chọn); + trong thanh tab (1/5, qđ 15); giờ trên mọi bong bóng (1/2 — khuôn 9 theo cụm); Chat không ở tab 1 (chương 01).

## 8. Mẫu xấu

- Menu nhấn giữ dòng 15+ mục, phải cuộn. Thanh tab 6 icon không nhãn.
- Thông báo dời lên ♡ góc trên + bong bóng nổi chồng nội dung.
- Hộp thư trống đổ "Người bạn có thể biết", không lối bắt đầu chat.
- Quảng cáo cùng khuôn bài, nhãn 13 xám chỗ giờ.
- Banner gói trả phí chen đầu kênh trống; dải "Chia sẻ bài này" chen giữa bài và ô trả lời.
- Chữ 13 xám trên sheet tối.

## 9. Chưa kiểm

Mọi dòng là **đề xuất**.

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Vuốt dòng hội thoại | SwipeRow: trái → Lưu trữ, phải → Đã đọc; cùng việc trong menu nhấn giữ (qđ 20) |
| Nhấn giữ tin | ReactionBar trên + ActionMenu: Trả lời · Sao chép · Chuyển tiếp · Sửa · Thu hồi (đỏ, cuối) → action sheet "Thu hồi với mọi người · Xoá ở phía bạn · Huỷ" |
| Trả lời trích dẫn, sửa tin | Thanh trích trên ô soạn (tên + 1 dòng + ✕); "Đã sửa" 11 cạnh giờ |
| Đang soạn, đã xem trong nhóm | "Đang soạn…" ở dòng phụ đầu chat; avatar 16 dưới tin cuối, chạm → danh sách |
| @nhắc tên, luồng trong kênh | Gõ "@" → gợi ý trên ô soạn; luồng = màn đẩy |
| Quảng cáo trong bảng tin | Nhãn "Được tài trợ" ở đầu bài, ≥ 4.5:1 |
| C: ghi chú nội bộ, SLA, Mở / Chờ / Đóng, chuyển giao | Như mục 3, 5 — **Thử**; kiểm bằng ảnh app hỗ trợ khách thật trước khi lên Ổn định |
| Android, giao diện tối | Chưa có ảnh; theo lõi |

## 10. Tham chiếu

Mã chỉ mở được tới 2026-12-11; nội dung trên đã đủ để dựng màn không cần mở lại.

- **Danh sách hội thoại:** `310633997/oth_u6wal` WhatsApp · `389801252/oth_5a0f1` Instagram · `618783545/oth_h3cat` Slack (lọc rỗng)
- **Màn chat:** `310633997/oth_w0rsb` WhatsApp · `389801252/oth_0gix8` Instagram · `618783545/oth_o11df` Slack (kênh)
- **Đính kèm, xem trước:** `310633997/oth_0jziy` · `310633997/oth_52sq9` WhatsApp
- **Thông tin nhóm:** `310633997/oth_sq20v` WhatsApp · **Cuộc gọi:** `310633997/oth_dro36` · `310633997/oth_dzxhf` WhatsApp
- **Bảng tin:** `6446901002/oth_ybr6l` Threads · `389801252/oth_phltc` Instagram · `1064216828/oth_nsf5b` Reddit
- **Chi tiết bài:** `333903271/oth_as2p5` X · `389801252/oth_mrout` Instagram (bình luận reel)
- **Soạn bài:** `6446901002/oth_y9nwk` Threads · `389801252/oth_zoleg` Instagram
- **Hồ sơ:** `389801252/oth_fdnma` · `389801252/oth_j8lcy` Instagram · **Hoạt động:** `284882215/oth_cebs5` Facebook · `6446901002/oth_4viwi` Threads
- **Kiểm duyệt:** `389801252/oth_bd2dv` Instagram · `333903271/oth_3lxpw` X
- **Hộp thư đa kênh:** `535811906/oth_4mh1h` GoDaddy · `997102246/oth_9oav6` Spark (mẫu) · `6747097475/oth_9oay9` HiNoter (gán)

## Áp cho hộp thư đa kênh của app CRM tiếng Việt

Chỉ điều có căn cứ (lõi hoặc quan sát); phần suy luận đã ghi **Thử** ở trên.

1. Danh sách = ConversationRow + ChannelBadge chồng avatar; màu kênh chỉ ở huy hiệu, không tô cả dòng (1/1 app đa kênh).
2. Gán người = AssigneePicker, "Giao cho tôi" dòng đầu (2/3 app việc); chọn xong đóng sheet.
3. Đóng hội thoại: làm ngay + toast "Đã đóng · Hoàn tác" ở lại tới khi rời màn (qđ 4 thấp, qđ 5).
4. Huy hiệu tab Hộp thư = chấm (qđ 3) trừ khi gói chọn oval; số cần xử lý đặt trong phân đoạn "Của tôi 12".
5. Trạng thái bằng StatusLabel chữ thường (S6); lọc ra rỗng luôn có nút gỡ lọc.
6. Màn chat ẩn thanh tab; giờ theo cụm (khuôn 9) — giờ từng tin cho SLA là **Thử**.
7. Mẫu trả lời: sheet có ô tìm mở từ ô soạn (1 app); phím "/" là suy luận.
