# Lõi mở rộng — Giao tiếp (4 thẻ)

Nhóm soạn, hội thoại, thẻ trong luồng tin, gán người: Composer · ConversationRow · MessageCard · AssigneePicker. Mục lục, luật tầng và vòng đời: `../thanh-phan-mo-rong.md`; "QĐ n" = `nghien-cuu/_quyet-dinh-gop.md`.

## Composer

Ô soạn dính đáy: gõ chữ, đính kèm, gửi. Một thẻ, bốn biến thể: chat · prompt AI · bình luận · tạo nhanh.

Trạng thái chuẩn: Thử

### Khi dùng
- Người dùng gõ một khối chữ rồi gửi ngay, không qua form: tin nhắn, câu hỏi cho trợ lý, bình luận, tạo nhanh một đối tượng.
- Chọn biến thể theo việc:

| Biến thể | Dùng ở | Khác biệt |
|---|---|---|
| Chat | Màn chat người–người, hộp thư CRM | + trái · ô viên 40 · 🎤 ↔ gửi phải |
| Prompt AI | Màn chat trợ lý | Thẻ nổi đáy bo ≥ 24 · chip model · nút phải đổi vai: giọng → gửi → ■ dừng |
| Bình luận | Chi tiết việc, bài, tài liệu, đơn | Viên 48 dính đáy · 📎 trái · @ gợi người |
| Tạo nhanh | Nút + ở danh sách việc, thẻ, sự kiện, mục mua | Sheet dính bàn phím · hàng chip thuộc tính · đích ▾ |

- Không: đối tượng có ≥ 2 trường bắt buộc khác tên → form (khuôn 4). Văn bản dài có định dạng → trình soạn + thanh công cụ trên bàn phím. Ô tìm → SearchBar.

### Giải phẫu và số đo
Chung mọi biến thể:
1. Dính mép trên bàn phím; bàn phím đóng thì dính đáy, trên vùng an toàn. Lề 16.
2. Ô chữ tự cao từ 1 dòng tới 5–6 dòng, rồi cuộn trong ô. Chữ 17; gợi ý `muted`.
3. Nút gửi tròn 36–40, vùng chạm 44. Ô trống: gửi ẩn hoặc khoá (QĐ 17, form ngắn). Có chữ / tệp: `accent-fill` đặc.
4. Tệp đã chọn: hàng ảnh thu nhỏ 56 hoặc chip có ✕, nằm trên dòng chữ.
5. Thanh trích (trả lời, sửa tin): trên ô, tên + 1 dòng + ✕ (chưa kiểm — đề xuất).
6. Ô soạn dính đáy là khay việc chính → ẩn thanh tab.

Theo biến thể:
- **Chat:** + tròn trái · ô viên 40 · phải: ô trống → 🎤 nếu kênh nhận tin thoại, kênh không nhận → gửi khoá (không ẩn); có chữ → gửi tròn `accent-fill` (#36). Bong bóng, cụm, mốc giờ: ChatBubble (`co-ban/du-lieu.md`). + mở đính kèm: bảng thay bàn phím cùng cao (lưới 4 cột, ô tròn 56–64 + nhãn 13, ≤ 8 ô; + đổi thành ⌨) — hoặc sheet danh sách. Gói chọn một.
- **Prompt AI:** thẻ nổi đáy, bo 24–28, `shadow-raised`. Một tầng 48 (+ · gợi ý · 🎤 · nút phải) hoặc hai tầng ~96 (chữ trên; dưới: + · chip model viên 32 · 🎤 · nút phải). Nút phải tròn đặc 36–40 đổi vai: giọng nói (trống) → ↑ gửi (có chữ / tệp) → ■ dừng (đang sinh). + mở popover trên ô hoặc sheet (ô vuông Máy ảnh · Ảnh · Tệp + công cụ). Công cụ đã chọn = chip có ✕ trong ô.
- **Bình luận:** viên 48 `radius-pill`, 📎 trái, gợi ý "Thêm bình luận…"; gõ → nở tới 5 dòng + nút gửi. Gõ "@" → danh sách người nổi trên ô (chưa kiểm — đề xuất).
- **Tạo nhanh:** sheet bám bàn phím, không tay nắm, màn sau phủ `scrim`. Ô tên 17 focus sẵn; gợi ý là câu mẫu ("Gọi An lúc 12:30"). (Mô tả 13 `muted`.) Hàng chip thuộc tính cuộn ngang cao 32, khe 8: 📅 Ngày · Ưu tiên · Nhắc · Nhãn; chip đã đặt chữ `accent`. Hàng đáy: đích "Hộp vào ▾" 13 trái · ↑ tròn 36–44 phải. Cao (không tính bàn phím) 150–170. Tuỳ chọn ↗ mở form đầy đủ.

### Trạng thái
- Trống: chat → 🎤 / gửi khoá theo kênh (#36); bình luận, tạo nhanh → gửi ẩn / khoá; Prompt AI → giọng nói.
- Có chữ / tệp: gửi bật.
- Đã gửi: tin hiện ngay trong luồng kèm đồng hồ; ô xoá chữ, giữ focus.
- Lỗi gửi: không mất chữ; tin mang ! `danger-ink` + "Chạm để gửi lại".
- Prompt AI đang sinh: ■ dừng thay gửi; vẫn gõ trước câu tiếp được (chưa kiểm — đề xuất).
- Đọc chính tả: hàng dưới thành ✕ huỷ · sóng · ■ · ↑; chữ nhận dạng chảy vào ô.
- Tạo nhanh: token ngày / giờ nhận ra → tô nền `accent-tint` ngay trong ô và đổ thành chip. Gửi xong giữ sheet mở để gõ việc kế + toast "Đã thêm vào <đích> · Mở" (QĐ 5; chưa kiểm — đề xuất).
- Nháp: rời màn còn chữ → giữ nháp theo hội thoại / đối tượng; dòng danh sách ghi "Nháp:" (QĐ 6).
- Ngoại tuyến: vẫn gửi, tin vào hàng chờ, mang đồng hồ (`16-mau.md`, ngoại tuyến & đồng bộ).
- Không được gửi (kênh chỉ đọc, hết lượt): thay ô bằng một dòng lý do + lối làm tiếp (QĐ 17).

### Trợ năng
- Ô có nhãn thật ("Tin nhắn cho Lan"), không chỉ dựa vào gợi ý mờ.
- Nút đổi vai thì đổi cả nhãn: "Ghi âm" → "Gửi" → "Dừng tạo câu trả lời".
- Giữ để ghi âm phải có lối chạm: chạm 🎤 bắt đầu, chạm lần nữa dừng (QĐ 20).
- Gửi xong / lỗi → báo lịch sự; không cướp focus khỏi ô.
- Chữ 200%: ô cao thêm, nút không bị đẩy khỏi màn; hàng chip cuộn ngang.
- Chip model, đích ▾ đọc cả giá trị: "Mô hình, Nhanh", "Đích, Hộp vào".

### Nền tảng
- iOS: `UITextView` + `keyboardLayoutGuide` (hoặc `inputAccessoryView`); đính kèm `PHPickerViewController`, `UIDocumentPickerViewController`.
- Android: `EditText` + `WindowInsetsCompat.Type.ime()`; `windowSoftInputMode="adjustResize"`; ảnh `PickVisualMedia`.
- Flutter: `TextField(minLines: 1, maxLines: 5)` + `MediaQuery.viewInsetsOf`; tạo nhanh `showModalBottomSheet(isScrollControlled: true)`.
- SwiftUI: `TextField(axis: .vertical)` + `.lineLimit(1...5)` + `.safeAreaInset(edge: .bottom)`; `PhotosPicker`.
- Compose: `TextField(maxLines = 5)` + `Modifier.imePadding()`; tạo nhanh `ModalBottomSheet`.
- React Native: `TextInput multiline` + `KeyboardAvoidingView` / `react-native-keyboard-controller` (`KeyboardStickyView`).

### Nên / không nên
- Nên: một nút phải đổi vai, không đặt 🎤 và gửi cạnh nhau.
- Nên: giữ chữ khi gửi lỗi và khi rời màn.
- Nên: tạo nhanh lấy đích mặc định = danh sách đang xem.
- Không: chip model trong ô nhắn người–người.
- Không: thanh tab còn hiện dưới ô soạn dính đáy.
- Không: mở sheet thứ hai từ tạo nhanh — chạm chip thì thay nội dung sheet hoặc mở popover (QĐ 8).

### Học từ app thật
Chat: + trái 3/3 app nhắn tin; 🎤 ↔ gửi 2/2 (WhatsApp, Instagram); đính kèm thay bàn phím (WhatsApp). Prompt AI: nút phải đổi vai giọng → gửi → dừng 5/6 app trợ lý; hai tầng có chip model 3/6 (Claude, Grok, Perplexity), một tầng 3/6 (ChatGPT, Gemini). Bình luận dính đáy có 📎 (Todoist), "Thêm bình luận…" dưới thuộc tính (Notion); @ gợi người chưa thấy ảnh. Tạo nhanh: sheet dính bàn phím 6/6 app việc, hàng chip thuộc tính 5/6, đích trong ô 3/6, tô token trong ô 1/6 (TickTick); chip giờ gợi ý trên ô (Any.do).

## ConversationRow

Dòng một hội thoại trong danh sách: ai, tin cuối, lúc nào, còn bao nhiêu chưa đọc.

Trạng thái chuẩn: Thử

### Khi dùng
- Danh sách hội thoại: chat 1-1 / nhóm, hộp thư CRM đa kênh, email, lịch sử trợ lý.
- Không: thông báo / hoạt động (khuôn 8). Việc → dòng việc. Bình luận → dòng bình luận của gói.

| Biến thể | Đầu dòng | Dòng 2 | Phải |
|---|---|---|---|
| Chat | Avatar 52–56 (+ chấm trực tuyến) | Xem trước 1–2 dòng, tiền tố "Bạn:", ✓✓ | Giờ · số / chấm · 📌 🔕 |
| Hộp thư CRM | Avatar 52–56 + huy hiệu kênh | Xem trước 1 dòng · người xử lý / trạng thái | Giờ hoặc hạn xử lý |
| Email | Avatar 40 hoặc không | Tiêu đề 15/600 + xem trước 1–2 dòng | Giờ · 📎 |
| Lịch sử trợ lý | Icon 💬 18 hoặc không | Thời gian tương đối 13 `muted` | ⋯ |

### Giải phẫu và số đo
1. Cao: mặc định 64–72 (khuôn 9: avatar 48, xem trước 1 dòng). Danh sách người / nhóm (chat, hộp thư CRM): 76–88, avatar 52–56, xem trước 1–2 dòng. Lịch sử trợ lý: 56–64, tiêu đề 17 một dòng.
2. Avatar trái; chấm trực tuyến 12 viền `canvas` 2 góc phải dưới — hoặc huy hiệu kênh ở cùng chỗ (không dùng cả hai).
3. Dòng 1: tên 16–17/600 · giờ 13–14 `muted` phải. Dòng 2: xem trước 15 `muted`.
4. Phải dưới: số chưa đọc oval `badge-bg` / `badge-ink` hoặc chấm `notify-dot` (QĐ 3, gói chọn một); 📌 / 🔕 14 `muted`.
5. Kẻ ngăn thụt bằng mép chữ.
6. Giờ (theo chương 05 § Ngày giờ): hôm nay "14:05"; trong tuần "Thứ Bảy"; cùng năm "16/09"; khác năm "16/09/2025". Lịch sử trợ lý: "vừa xong", "1 phút trước".
7. Ghim lên đầu danh sách.

### Trạng thái
- Chưa đọc: chấm + chữ đậm (tên + xem trước); giờ giữ `muted`. Không chỉ bằng màu.
- Đang soạn: "Đang soạn…" thay xem trước, chữ nghiêng `muted` (không `accent` — không bấm được, quyết định #1).
- Nháp: "Nháp:" `danger-ink` + chữ nháp.
- Lỗi gửi: ! `danger-ink` trước xem trước.
- Tắt tiếng: 🔕; số chưa đọc chuyển xám (chưa kiểm — đề xuất).
- Chọn nhiều: ô chọn trái, BulkActionBar.
- Vuốt: trái → Lưu trữ, phải → Đã đọc (chưa kiểm — đề xuất). Nhấn giữ → ActionMenu ≤ 7 mục: Ghim · Đánh dấu chưa đọc · Tắt thông báo · Lưu trữ · Xoá (đỏ, cuối).
- Lọc ra rỗng: "Không có tin chưa đọc" + "Xem tất cả" (gỡ lọc).

### Trợ năng
- Một phần tử, đọc: tên → "3 tin chưa đọc" → xem trước → giờ.
- Mọi việc của vuốt có trong menu nhấn giữ và hành động trợ năng (QĐ 20).
- Chấm chưa đọc ≥ 3:1 với nền (QĐ 19), kèm chữ đậm.
- Chữ lớn: giờ xuống dưới tên; tên không bị cắt để giữ giờ.

### Nền tảng
- iOS: `UICollectionViewListCell` / `UITableViewCell`; vuốt `UIContextualAction`; nhấn giữ `UIContextMenuConfiguration`; `accessibilityCustomActions`.
- Android: `RecyclerView` + `ItemTouchHelper`; `ViewCompat.addAccessibilityAction`.
- Flutter: `ListView.builder` + dòng tự dựng (`Row`); vuốt `Dismissible`; `Semantics(customSemanticsActions:)`.
- SwiftUI: `List` + `.swipeActions` + `.contextMenu` + `.accessibilityAction(named:)`.
- Compose: `LazyColumn` + `ListItem`; vuốt `SwipeToDismissBox`; `Modifier.semantics { customActions = … }`.
- React Native: `FlatList` + RNGH `Swipeable`; `accessibilityActions`.

### Nên / không nên
- Nên: giờ ngắn, tương đối; ghim lên đầu.
- Nên: người lạ vào mục "Tin nhắn chờ" riêng.
- Không: tô màu kênh cả dòng (màu kênh chỉ ở huy hiệu).
- Không: số và chấm cùng lúc.
- Không: cắt tên để giữ chỗ cho giờ.

### Học từ app thật
Dòng 76–88, avatar 52–56: 3/3 app nhắn tin (WhatsApp, Instagram, Slack); lọc "Chưa đọc" 3/3. Huy hiệu kênh chồng avatar, màu kênh chỉ ở huy hiệu: 1/1 app đa kênh (GoDaddy). Lịch sử trợ lý: icon + tiêu đề 17 + giờ tương đối, ⋯ phải (Perplexity), lọc Tất cả / Đã ghim (Claude); tiêu đề tự đặt 5–8 chữ. Email: chưa có ảnh trong thư viện — biến thể là đề xuất.

## MessageCard

Thẻ có cấu trúc trong luồng tin: tệp, vị trí, đơn hàng / báo giá, sản phẩm AI. Hành động là nút chữ ngay trong thẻ.

Trạng thái chuẩn: Thử

### Khi dùng
- Tin mang một đối tượng có hành động: tệp, ghi âm, vị trí, danh bạ, bình chọn, sự kiện, cuộc gọi, đơn hàng / báo giá / phiếu, sản phẩm AI (code, tài liệu, app nhỏ).
- Sản phẩm AI: khi đầu ra dài hơn ~1 màn hoặc dùng lại được.
- Không: chữ thường (ChatBubble). Câu trả lời chữ của trợ lý (khối trả lời không bong bóng của gói trợ lý). Ảnh / video trong tin (ảnh trong bong bóng, chạm → MediaGallery toàn màn).

### Giải phẫu và số đo
1. Khung: chat người–người = thẻ cùng phía người gửi, rộng 78–82%, **luôn nền `card` (đặc)**, không lấy màu bong bóng — kể cả tin đi. Tin đi có thẻ: thẻ nằm ngay dưới bong bóng chữ (khe 2, như tin liên tiếp) hoặc thay bong bóng. Sản phẩm AI = thẻ viền 1 `sep`, bo 16, không đuôi.
2. Đầu: icon tròn 40 trên `tone-*-bg`, hoặc ảnh / bản đồ tràn đỉnh (bản đồ 2:1).
3. Thân: tên 17/600 (≤ 2 dòng) + phụ 13 `muted`.
4. Hành động: nút chữ `accent` trên nền `card`, cao 44, ngăn bằng vạch `sep` trong thẻ; ≤ 2 nút. Chỉ một việc → cả thẻ chạm được.
5. Giờ + ✓✓ góc dưới, như bong bóng.

| Loại | Thân | Chạm / nút |
|---|---|---|
| Tệp | Icon loại + tên + "5 trang · 290 KB · PDF" | Mở → DocViewer |
| Ghi âm | ▶ + sóng + "0:09" | Phát tại chỗ |
| Vị trí | Bản đồ 2:1 + địa chỉ | Mở bản đồ (MapSheet) |
| Đơn / báo giá / phiếu | Mã + StatusLabel + tổng tiền đủ số | "Xem phiếu" |
| Sự kiện | Ngày giờ + nơi | "Thêm vào lịch" |
| Bình chọn | Câu hỏi + lựa chọn + số phiếu | Chọn tại chỗ |
| Cuộc gọi | Icon + "Gọi nhỡ" `danger-ink` / "3 phút" | "Gọi lại" |
| Sản phẩm AI | Ô icon 48 nền nhạt + tên 16/500 + loại 13 ("Code · PY"), cao 64 | Mở DocViewer toàn màn |

### Trạng thái
- Đang tải lên: vòng % trên icon + ✕ huỷ.
- Lỗi: ! `danger-ink` + "Thử lại"; không mất tệp.
- Tệp chưa tải về: ⬇ + dung lượng; đã tải: mở ngay, kể cả ngoại tuyến.
- Hết hạn / bị thu hồi: "Tệp không còn" `muted`, không nút.
- Ghi âm đang phát: ❚❚ + sóng đã phát đậm.
- Đối tượng đổi trạng thái (đơn đã giao): thẻ cập nhật tại chỗ, không thêm tin mới (chưa kiểm — đề xuất).

### Trợ năng
- Thẻ là một nhóm, đọc: loại → tên → phụ → giờ. Nút trong thẻ là nút riêng có tên đối tượng ("Xem phiếu đơn DH-1024").
- Sóng ghi âm là phần tử điều chỉnh: "0:04 trên 0:09".
- Bản đồ luôn kèm địa chỉ bằng chữ.
- Màu loại (`tone-*`) không mang nghĩa một mình; loại ghi bằng chữ.

### Nền tảng
- iOS: ô tự dựng trong `UICollectionView`; tệp `QLPreviewController`; bản đồ tĩnh `MKMapSnapshotter`; ghi âm `AVAudioPlayer`.
- Android: kiểu view riêng trong `RecyclerView`; bản đồ `GoogleMapOptions().liteMode(true)`; ghi âm Media3 `ExoPlayer`.
- Flutter: widget theo loại trong `ListView(reverse: true)`; mở tệp / bản đồ qua `url_launcher`.
- SwiftUI: `View` theo loại; `Map` (MapKit); `.quickLookPreview`.
- Compose: composable theo loại trong `LazyColumn(reverseLayout = true)`; bản đồ tĩnh dạng ảnh.
- React Native: component theo loại trong `FlatList inverted`; `react-native-maps` (`liteMode`); `expo-audio`.

### Nên / không nên
- Nên: nút chữ trong thẻ, tối đa 2.
- Nên: tiền đủ số, cùng cách ghi với màn chi tiết.
- Không: nút đặc lớn trong luồng tin (tranh với nút chính của màn).
- Không: thẻ tràn 100% trong chat người–người (mất phía người gửi).
- Không: thẻ mang màu bong bóng tin đi (nút `accent` trên nền `accent` mất nghĩa hành động).
- Không: chỉ còn icon, không tên tệp.

### Học từ app thật
Hành động = nút chữ ngăn vạch trong thẻ (WhatsApp: sự kiện, danh bạ); gọi nhỡ + "Gọi lại" (WhatsApp); tệp "5 trang · 290 KB · PDF" (WhatsApp). Sản phẩm AI: thẻ viền bo 16 cao 64, chạm → xem toàn màn (Claude). Đơn hàng / báo giá trong chat: chưa thấy ảnh — đề xuất cho CRM và giao đồ.

## AssigneePicker

Sheet gán người: "Giao cho tôi" và "Không ai" đứng đầu; chọn xong đóng ngay.

Trạng thái chuẩn: Thử

### Khi dùng
- Gán người xử lý hội thoại (hộp thư CRM), người làm việc (năng suất, ERP), người phụ trách khách / đơn / phiếu.
- Chọn nhiều người (theo dõi, tham gia) → biến thể nhiều.
- Không: chia sẻ có vai trò / quyền (sheet chia sẻ). Chọn người nhận tiền (danh bạ chuyển tiền của gói tài chính).

### Giải phẫu và số đo
1. Sheet vừa (~50%), kéo lên lớn khi tìm (QĐ 8). ✕ trái · "Giao cho" giữa.
2. Ô tìm 40 đầu sheet ("Tên, nhóm").
3. Hai dòng cố định đầu: "Giao cho tôi" (avatar mình) · "Không ai" (ô tròn nét đứt `field-edge`). Rồi kẻ.
4. "Gần đây" (≤ 5 người) → Tất cả A–Z, hoặc nhóm theo đội.
5. Dòng 56: avatar 40 + tên 15 + phụ 13 `muted` (vai trò, "đang xử lý 12") + ✓ phải dòng đang chọn.
6. Chọn một: chạm = chọn + đóng ngay, không nút Lưu.
7. Chọn nhiều: ô chọn trái; chip người đã chọn có ✕ trên đầu; "Xong" phải thanh.
8. Lối vào: dòng phụ đầu chat "Giao: Lan ▾", dòng thuộc tính "Người làm", BulkActionBar "Giao…".

### Trạng thái
- Đang tải: khung xương 5 dòng.
- Tìm không ra: "Không thấy 'Minh'" + gỡ tìm.
- Đã gán: ✓ ở dòng người đó.
- Đổi / gỡ người: làm ngay + toast "Đã giao cho Lan · Hoàn tác" (QĐ 4 mức thấp, QĐ 5).
- Không có quyền gán: dòng "Giao: Lan" chỉ đọc, không ▾ (QĐ 17).
- Người không nhận được việc: không có quyền với kênh / đơn → ẩn; đang nghỉ → hiện kèm "Nghỉ đến 30/11" (chưa kiểm — đề xuất).
- Ngoại tuyến: chọn được, ghi vào hàng chờ (`16-mau.md`, ngoại tuyến & đồng bộ).

### Trợ năng
- Dòng đọc: "Lan Nguyễn, Hỗ trợ, đã chọn". Avatar không thay tên.
- "Giao cho tôi" là phần tử đầu tiên sau ô tìm.
- Đóng sheet → focus về chỗ đã mở; báo "Đã giao cho Lan".
- Sheet luôn có ✕ (lối một chạm, QĐ 8).

### Nền tảng
- iOS: `UISheetPresentationController` (`detents: [.medium(), .large()]`) + `UISearchController`.
- Android: `BottomSheetDialogFragment` + `SearchView`.
- Flutter: `showModalBottomSheet` + `DraggableScrollableSheet` + `SearchBar`.
- SwiftUI: `.sheet` + `.presentationDetents([.medium, .large])` + `.searchable`.
- Compose: `ModalBottomSheet` + `SearchBar`.
- React Native: `@gorhom/bottom-sheet` + `TextInput`.

### Nên / không nên
- Nên: "Giao cho tôi" đầu tiên; mục "Gần đây".
- Nên: gỡ gán bằng một chạm ("Không ai").
- Không: nút Lưu khi chỉ chọn một người.
- Không: danh sách dài không có ô tìm.
- Không: hộp thoại xác nhận khi đổi người (hoàn tác thay).

### Học từ app thật
Gán người trong hộp thư đa kênh (HiNoter, GoDaddy). "Giao cho tôi" đứng đầu, chọn xong đóng ngay: 2/3 app việc. App việc nhóm (Asana, Linear) không có trong thư viện — chọn nhiều và "Gần đây" là đề xuất.
