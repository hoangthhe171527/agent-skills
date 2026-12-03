# Gói ngành: Mạng xã hội / cộng đồng

Trạng thái: **Thử** cho nhánh A bảng tin + B diễn đàn (từ 27/11: luật chính bậc A / B; bố cục đã chụp đo 5 sản phẩm công khai — `nghien-cuu/do-san-pham-nganh-2711.md`); nhánh A2 masonry, D kiểm duyệt: **Nháp** (chưa đo). Luật có nguồn: W3C APG (feed pattern — C), WCAG 2.2 (2.2.2, 1.4.2, 4.1.3 — A), NN/g (infinite scrolling, push notifications, social proof — B), EU DSA Đ.16 / 17 / 20 / 25 / 27 (C, chỉ bắt buộc ở EU; nhiều điều ghi theo hiểu biết văn bản, chưa đọc lại EUR-Lex), Gestalt Masonry (C; trang trợ năng Gestalt là nội bộ, không đọc được), Garden Avatar (C). Bố cục 1440 đo 27/11 (D); độ sâu luồng bình luận, chuông có số: không có nguồn. Mobile chưa có gói này (chỉ ghi chép thô) — cùng slug để khớp khi lên gói. Khổ 1440.

Đọc khi: sản phẩm có bảng tin, bài + bình luận, theo dõi, thông báo xã hội, cộng đồng / diễn đàn, kiểm duyệt. Nhắn tin 1–1 / nhóm → `inbox-cskh.md` nhánh B.

## 1. Nhận diện + nhánh

| Nhánh | Dấu hiệu | Trang trung tâm | Khác biệt |
|---|---|---|---|
| **A. Bảng tin** | Lướt không nhiệm vụ, tương tác nhanh | Feed | Cuộn vô tận được (§7); `role="feed"` |
| **A2. Lưới ảnh** (masonry) | Ảnh là nội dung chính, thẻ cao khác nhau, lướt + lưu | Lưới masonry | Thay feed một cột; nút đè ảnh ≤ 2 |
| **B. Cộng đồng / diễn đàn** | Chủ đề, nhóm, câu hỏi – trả lời | Danh sách chủ đề + trang chủ đề | Tìm món cụ thể → phân trang / Tải thêm, không cuộn vô tận; trang công khai SEO [mkt] |
| **C. Nhắn tin** | Hội thoại người với người | — | Dùng `inbox-cskh` nhánh B |
| **D. Kiểm duyệt** (quản trị) | Hàng đợi báo cáo, quyết định, khiếu nại | Hàng đợi báo cáo | Bảng [app] + chia khung; lý do gửi người dùng |

## 2. Người dùng & việc chính

1. Lướt bảng tin và tương tác (thích, bình luận, chia sẻ, lưu).
2. Đăng bài / bình luận / trả lời.
3. Xem thông báo về việc liên quan tới mình; chỉnh loại thông báo.
4. Theo dõi người / nhóm / chủ đề; xem hồ sơ.
5. Báo cáo, chặn / ẩn; quản trị viên kiểm duyệt và xử lý khiếu nại.

## 3. Điều hướng

- 1440: sidebar trái (Bảng tin · Khám phá · Nhóm / Cộng đồng · Thông báo · Tin nhắn · Hồ sơ) + feed giữa (bề rộng đọc ~600–680) + cột phải (gợi ý, sự kiện, liên kết footer). Đo 27/11 · D: sidebar trái 4/4; feed 598 / 602 / 732 (2/3 trong khoảng); cột phải 3/4. 768: bỏ cột phải; 390: điều hướng thành thanh đáy hoặc drawer (→ 01).
- Nút "Đăng bài" là nút chính duy nhất của shell; ô soạn thu gọn đầu feed là lối thứ hai cùng việc (không thêm lối thứ ba).
- Thông báo: chuông mở bảng nổi, "Xem tất cả" sang trang. Huy hiệu: chấm hoặc số theo gói (qđ 25); xem §9.
- Bài, bình luận, hồ sơ có URL riêng; Back về đúng chỗ đang lướt.

## 4. Trang chủ chốt

### Bảng tin · [app] → **KHUÔN MỚI: Feed**
- **Composer** thu gọn → **NewPostsPill** (không tự chèn) → feed **PostCard** (`role="feed"`, mỗi bài `article`) → chỉ báo đang tải cuối → lối tắt bỏ qua feed tới cột bên / footer.
- Trống (mới vào): gợi ý người / nhóm để theo dõi, không bài giả.

### Lưới ảnh · [app] → **KHUÔN MỚI: Lưới masonry**
- Cột rộng mục tiêu **236**, **tối thiểu 3 cột** bất kể bề rộng; khe dọc = khe ngang (một gutter). Bố cục: `basic` (cột cố định, canh trái) · `basicCentered` · `flexible` (cột giãn lấp chỗ, co khi dưới số cột tối thiểu) · `uniformRow` (hàng cao đều, không cắt ảnh, thừa chỗ để trắng) (Gestalt masonry · C).
- Thẻ: ảnh (tỉ lệ thật, đặt `width` / `height` hoặc `aspect-ratio`) · tiêu đề · avatar + tên; ≤ 2 nút icon đè ảnh (Lưu, ⋯). Cuộn vô tận + ảo hoá (§5, §7); Back về đúng chỗ.
- Dùng chung lưới ảnh đều của `ecom.md` cho thẻ cùng tỉ lệ; masonry chỉ khi tỉ lệ ảnh khác nhau là nội dung.

### Bài + bình luận · [app] → K2
- Tác giả + thời gian → nội dung / media (phụ đề cho video) → số tương tác (gộp, làm tròn) → **ReactionBar** → **CommentThread** (sắp xếp: phù hợp / mới nhất; luồng trả lời) → ô bình luận.

### Danh sách chủ đề (nhánh B) · [app] / [mkt] → K1
- Tiêu đề cộng đồng + quy tắc (link) + "Tạo chủ đề" → lọc (Mới · Hay · Chưa trả lời) + tìm → dòng: tiêu đề · thẻ · tác giả · số trả lời · hoạt động cuối → phân trang hoặc "Tải thêm".

### Thông báo · [app] → K1 (dạng danh sách)
- Nhóm theo thời gian (Hôm nay · Tuần này · Trước đó); gộp sự kiện giống nhau ("An, Bình và 23 người khác thích bài của bạn"); chưa đọc nổi (đậm + chấm, không chỉ màu nền); "Đánh dấu tất cả đã đọc"; lối "Cài đặt thông báo".

### Cài đặt thông báo · [app] → K5
- **NotificationPreferences**: ma trận loại × kênh (trong sản phẩm · email · đẩy) + "Tắt tất cả tạm thời"; mặc định chấp nhận được.

### Báo cáo · kiểm duyệt · [app] → K7
- Người dùng: "⋯" của bài → Báo cáo → lý do (danh mục) → chi tiết → gửi → biên nhận (mã + bước tiếp).
- Quản trị: hàng đợi (nội dung · lý do · số báo cáo · lịch sử người đăng · tuổi báo cáo) | chi tiết + quyết định (Giữ · Ẩn · Gỡ · Khoá tài khoản) + lý do gửi người dùng → mở mục kế.
- Người bị gỡ: **StatementOfReasons** + lối khiếu nại.

### Trang cộng đồng công khai · [mkt] → K13
- Mô tả, quy tắc, số thành viên (chỉ khi đủ lớn), bài nổi bật đọc được không cần đăng nhập (nếu cho phép); "Tham gia" là CTA chính.

## 5. Luật kiểm được

Đã ở lõi, không chép: âm thanh tự phát > 3 s có nút dừng (→ 09, 1.4.2) · "Đã đăng / Đã lưu / Đã báo cáo" qua `role="status"`, không dời focus (→ 09 §7).

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Không tự chèn / tự cập nhật nội dung đang đọc; bài mới qua viên "↑ n bài mới" bấm để nạp | > 5 s | [app] | Sàn | WCAG 2.2.2 · A |
| Ảnh đăng có ô mô tả (alt) gợi ý ngay trong Composer; ảnh không mô tả đọc là "Ảnh của <tác giả>" | — | [app] | Chuẩn | WCAG 1.1.1 · A (cách làm: E) |
| Feed: `role="feed"`; mỗi bài `role="article"` + `aria-labelledby`; `aria-posinset` / `aria-setsize` (−1 nếu chưa biết tổng); `aria-busy="true"` khi đang thêm | — | [app] | Chuẩn | APG feed · C |
| Phím trong feed: PageDown / PageUp giữa bài; Ctrl+End / Ctrl+Home ra sau / trước feed; ghi trong bảng phím tắt (→ 16) | — | [app] | Chuẩn | APG feed · C |
| Cuộn vô tận chỉ cho feed lướt đồng nhất; tìm kiếm, danh sách chủ đề, hồ sơ cần tìm món → phân trang / Tải thêm | — | [app] | Chuẩn | NN/g infinite scrolling · B |
| Feed vô tận: liên kết footer có trong cột bên hoặc có "Tải thêm"; chỉ báo đang tải cuối danh sách | — | [app] | Chuẩn | NN/g · B |
| Back từ bài / hồ sơ trả về đúng chỗ đang lướt; lưới masonry giữ bộ đo vị trí (không đo lại, không nhảy) | — | [app] | Chuẩn | NN/g · B; Gestalt masonry · C |
| Thẻ lưới / feed **không đổi chiều cao sau lần vẽ đầu**: placeholder cùng cỡ nội dung thật, không lazy-load phần làm đổi cao, không đổi cỡ khi tương tác | 0 dịch | [app] | Chuẩn | Gestalt masonry · C; CLS → 10 |
| Lưới / feed dài: ảo hoá (chỉ vẽ gần khung nhìn, đệm ~0,7 chiều cao khung) + tải thêm khi cuộn qua ngưỡng; vùng cuộn xác định | ~0,7 khung | [app] | Chuẩn | Gestalt masonry · C |
| Thứ tự DOM / Tab của lưới masonry khớp thứ tự thị giác người dùng quét (hàng trước, trái → phải) | — | [app] | Sàn | WCAG 1.3.2, 2.4.3 · A (cách làm: E) |
| Thẻ ảnh: ≤ 2 nút icon đè ảnh (Lưu trên-phải, ⋯ dưới-phải), không nút ở 4 góc | ≤ 2 | [app] | Chuẩn | eBay item tile · C (áp chéo: E) |
| Gộp thông báo: sự kiện giống nhau → 1 dòng (2 tên liên quan nhất + số); nhiều thông báo cùng lúc → gộp | > 5 → 1 | [app] | Chuẩn | NN/g notifications · B |
| Chỉ báo sự kiện dính tới người dùng | — | [app] | Chuẩn | NN/g · B |
| Cài đặt thông báo theo loại, tắt nhanh, không giấu sâu; mặc định chấp nhận được vì đa số không chỉnh | — | [app] | Chuẩn | NN/g · B |
| Xin quyền đẩy của trình duyệt sau khi người dùng thấy giá trị, nói trước sẽ nhận gì; không hỏi lúc vào lần đầu | — | [app] | Chuẩn | NN/g · B |
| Số xã hội nhỏ (thành viên, chia sẻ) không nhấn mạnh trên trang công khai | — | [chung] | Hoàn thiện | NN/g social proof · B |
| Mọi nội dung có lối báo cáo; form điện tử, ít bước | — | [app] | Chuẩn | DSA Đ.16 · C |
| Gỡ / hạn chế nội dung: gửi lý do cụ thể (căn cứ, do báo cáo hay không, có dùng tự động không) + cách khiếu nại | — | [app] | Chuẩn | DSA Đ.17 · C (bắt buộc ở EU) |
| Có lối khiếu nại quyết định kiểm duyệt | — | [app] | Chuẩn | DSA Đ.20 · C |
| Không giao diện lừa / thao túng lựa chọn (huỷ theo dõi, xoá tài khoản, tắt cá nhân hoá) | — | [chung] | Sàn | DSA Đ.25 · C; NN/g · B |
| Nêu tham số chính của bảng tin đề xuất; có tuỳ chọn khác nếu sản phẩm cho đổi (vd "Mới nhất") | — | [app] | Chuẩn | DSA Đ.27 · C |
| Thời gian bài: tương đối ("3 giờ") trong `<time datetime>` + tuyệt đối khi hover / focus | — | [app] | Chuẩn | quy ước · D; đo 27/11 · D (3/3) |

## 6. Thành phần riêng

Lõi dùng ở đây: Avatar (tròn = người; vuông bo = trang / nhóm / thương hiệu / hệ thống — phân biệt tài khoản người với tổ chức) · Menu "⋯" · Tabs · Toast · Dialog · Popover (bảng thông báo) (`thanh-phan.md`).

**PostCard** (`article`) — avatar · tên (link hồ sơ) · thời gian (`<time>`) · "⋯" (Lưu · Ẩn · Chặn · Báo cáo) → nội dung (dài → "Xem thêm" mở tại chỗ) → media (lưới ảnh, video có phụ đề) → số tương tác → ReactionBar. Toàn thẻ không phải một link lớn — các link bên trong vẫn tab tới được.

**NewPostsPill** — "↑ 12 bài mới" dính đỉnh feed; bấm = nạp + cuộn lên + focus bài đầu mới.

**Composer** — thu gọn ("Bạn đang nghĩ gì?") → mở rộng tại chỗ hoặc dialog; đính media + mô tả ảnh; chọn đối tượng xem; nháp tự lưu; nút "Đăng" (chính).

**CommentThread** — sắp xếp; trả lời lồng tối đa vài cấp rồi làm phẳng (E); "Xem thêm 8 trả lời"; ô trả lời ghi người được trả lời; bình luận bị gỡ hiện "Bình luận đã bị gỡ" giữ cấu trúc luồng.

**ReactionBar** — nút `aria-pressed` (Thích · Bình luận · Chia sẻ · Lưu) có nhãn chữ hoặc `aria-label`; số làm tròn "1,2 N" có `aria-label` số đủ.

**NotificationList** · **NotificationPreferences** (ma trận loại × kênh, mỗi ô là switch có nhãn "Bình luận — Email").

**ReportFlow** · **ModerationQueue** · **StatementOfReasons** · **AppealForm** — §4; biên nhận báo cáo có mã để tra.

**Block / Mute / Hide** — trong "⋯" bài và hồ sơ; làm ngay + Hoàn tác (mức thấp, qđ 21); chặn có dòng hệ quả ("An sẽ không thấy bài của bạn").

**Icon nghiệp vụ** (Lucide; quy tắc dùng → 17): bảng tin `house` · khám phá `compass` · nhóm `users` · thông báo `bell` · tin nhắn `message-circle` · bình luận `messages-square` · thích `heart` · chia sẻ `share-2` · lưu `bookmark` · báo cáo `flag` · chặn `ban` · ẩn `eye-off` · ảnh `image`.

## 7. Ngoại lệ có điều kiện với lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Danh sách dài: phân trang / Tải thêm | Cuộn vô tận | Feed hoặc lưới masonry lướt, nội dung đồng nhất; có `role="feed"` (feed), lối tắt qua feed / lưới, giữ vị trí khi Back | NN/g · B; APG · C; Gestalt · C |
| Thời gian tuyệt đối trong [app] (→ 05) | Thời gian tương đối + tuyệt đối khi hover / `datetime` | Bài, bình luận, thông báo | quy ước · D; đo 27/11 · D (3/3: `datetime` + `title` tuyệt đối) |

## 8. Lỗi hay gặp

- Feed tự chèn bài mới đẩy nội dung đang đọc xuống.
- Bàn phím phải Tab qua hàng trăm liên kết mới tới cột bên; footer không với tới.
- Back từ bài về đầu feed.
- Chuông báo mọi thứ, không gộp; tắt thông báo bị giấu sâu.
- Hỏi quyền đẩy ngay khi vào trang.
- Gỡ bài không nêu lý do, không lối khiếu nại.
- "3 thành viên", "1 lượt chia sẻ" hiện to trên trang công khai.
- Danh sách chủ đề diễn đàn cuộn vô tận, không tìm lại được chủ đề đã thấy.
- Video tự phát có tiếng.
- Lưới ảnh nhảy khi ảnh tải xong (không đặt tỉ lệ); Tab đi dọc từng cột trong khi mắt đọc theo hàng.

## 9. Chưa kiểm

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Chuông có số chưa đọc vs chấm | Theo gói (qđ 25); chưa có nguồn đo để thành ngoại lệ |
| Độ sâu luồng bình luận | 2–3 cấp rồi làm phẳng kèm "trả lời @tên" (E) |
| Bố cục 3 cột, bề rộng feed | Đã đo 27/11 (§3, D); feed rộng nhất đo được 732 — giữ ~600–680 làm mặc định |
| `role="feed"` + `aria-posinset` / `setsize` — đo 27/11: 1/4 sản phẩm làm | Giữ luật APG (C); thực tế ít làm, kiểm bằng trình đọc màn hình khi dựng |
| Danh sách chủ đề diễn đàn phân trang — đo 27/11: 1/3 (1 nền tảng diễn đàn lớn và 1 mạng cộng đồng tải tiếp khi cuộn) | Giữ luật NN/g (B); cuộn tải tiếp chỉ chấp nhận khi URL giữ vị trí + có liên kết trang cho máy tìm kiếm |
| Masonry (A2), kiểm duyệt (D), Composer, thông báo | Chưa đo (cần đăng nhập / chưa thử); giữ Nháp cho các nhánh này |
| Trợ năng masonry (Gestalt để trống; trang nội bộ) | Lưới là `ul` / `li`, mỗi thẻ `article` có heading; thứ tự đọc theo hàng (E); thử trình đọc màn hình |
| DSA Đ.20 hạn khiếu nại, Đ.38 lựa chọn không dựa hồ sơ | Theo trí nhớ, cần đọc lại EUR-Lex; dự án nội địa coi là C tham khảo |
| Hồ sơ người dùng, theo dõi, khám phá | Khuôn Chi tiết bản ghi + tab Bài · Ảnh · Giới thiệu (đề xuất) |
| Quy định nội địa về nội dung / báo cáo | Chưa tra |

## 10. Tham chiếu

- Tài liệu: W3C APG Feed pattern · WCAG 2.2 (2.2.2, 1.4.2, 4.1.3, 1.1.1) · NN/g (infinite scrolling tips, push notification, social proof UX) · EU Digital Services Act (Đ.16, 17, 20, 25, 27, 38) + DSA Transparency Database docs · Gestalt Masonry · Garden Avatar · eBay item tile. URL: `nghien-cuu/tl-goi-nganh.md` §Mạng xã hội, `tl-ds-nganh-khach-hang.md` §5.
- Đã chụp đo 27/11 (1440, công khai — `nghien-cuu/do-san-pham-nganh-2711.md`): Reddit (cộng đồng, bài + bình luận), Mastodon (khám phá, hồ sơ), Bluesky (hồ sơ), Discourse Meta (danh sách, chủ đề), VOZ (diễn đàn).
- Sản phẩm để xem mẫu (chưa chụp đo — cần đăng nhập): Facebook, LinkedIn, X, Pinterest.
