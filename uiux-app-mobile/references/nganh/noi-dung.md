# Gói ngành: Nội dung / media (xem · nghe · đọc · tạo ngắn)

Trạng thái: **Thử** (Appllama 2026-11, ~67 màn / 10 app, chỉ ảnh iOS; app phim, nhạc, sách lớn vắng mặt → nhiều chỗ **chưa kiểm**; + HIG playing-video / going-full-screen, WCAG 2.2.2, 2.3.1). Khung 390. Lõi mở rộng chỉ trỏ tên.

## 1. Nhận diện + nhánh

Dùng khi việc chính là **tiêu thụ nội dung dài hoặc nhiều tập**: xem, nghe, đọc; và dựng nội dung ngắn để đăng.

| Nhánh | Dấu hiệu | Đơn vị · màn trung tâm | Khác biệt |
|---|---|---|---|
| **A. Video / phim** | Video dài, phim bộ, tập ngắn dọc | Video / tập · Màn xem | 16:9 / 2:3 / 9:16; chi tiết là sheet trên trình phát |
| **B. Âm thanh** | Nhạc, podcast, sách nói; phát nền | Bài / tập · Đang phát + MiniPlayer | 1:1; podcast, sách nói: tốc độ, lùi / tới, hẹn giờ ngủ |
| **C. Đọc** | Bài, đọc sau, tin | Bài · Trình đọc | Chữ chảy lại; chế độ đọc "Aa"; sách có trang **chưa kiểm** |
| **D. Tạo ngắn** | Dựng / cắt video để đăng | Dự án · Trình dựng | Dòng thời gian; tỉ lệ theo nơi đăng; bằng chứng 2 app |

App lai: điều hướng theo nhánh của tab đầu. Video bài học → `lms`; video giải trí → gói này.

## 2. Điều hướng

- 3–5 tab có nhãn (5 tab 4/5): **Trang chủ** (5/5) · Khám phá hoặc Tìm · **Thư viện** (5/5, "Thư viện" / "Của tôi").
- **Không tab bán hàng** (Premium, Ưu đãi): 3/5 app có, trái qđ 15 + qđ 3 (mục 8). Nâng cấp đặt ở Thư viện / Hồ sơ hoặc trong màn có nội dung khoá.
- Tìm: tab Tìm khi tìm là lối vào chính (nhạc, podcast — 2/5); kính lúp phải thanh trên Trang chủ cho video (3/5).
- **MiniPlayer** trên thanh tab, sống qua mọi tab (3/3), khi app có phát nền.
- Trình phát toàn màn = **modal**, ẩn thanh tab (3/3), **⌄ thu** trái trên (4/4), không ‹ (HIG modal media).
- Trình đọc ẩn thanh tab, thay bằng thanh công cụ đọc nổi đáy (mục 7). Trình dựng = modal toàn màn.
- Đổi tài khoản, hồ sơ trẻ em: ContextSwitcher ("Tài khoản ▾" đầu Thư viện).
- Sáng / Tối theo hệ thống (qđ 22); trình phát tối theo mục 7. Nền tối cả app (2/7) là quyết định của gói thương hiệu.

## 3. Màn chủ chốt

### Trang chủ → khuôn 1 (biến thể kệ)
- `screen-title` hoặc logo + ≤ 2 icon phải (chuông · tìm) → chip chủ đề cuộn ngang (Tất cả · Video · Live…) **hoặc** ScrollTabs (Khám phá · Mới · Xếp hạng) → MediaShelf × n.
- Tỉ lệ bìa theo loại (5/5) — theo MediaShelf; không trộn tỉ lệ trong một kệ. Băng ngang không cao quá ½ khung nhìn (Baymard).
- Trang chủ video: thẻ toàn ngang 390×219 (16:9) → Avatar 36 + tên 15/600 ≤ 2 dòng + phụ 13 `muted` (kênh · lượt xem · tuổi) + "…".
- Trên bìa: thời lượng góc phải dưới (nền `scrim`, 12, chữ số đều — 3/3); ≤ 1 nhãn góc phải trên (Độc quyền, Lồng tiếng); WatchProgress khi xem dở.
- Trạng thái: kệ rỗng → ẩn kệ; tắt lịch sử → EmptyState "Thử tìm để bắt đầu" + ô tìm; hết → "Đã tải hết" 13 `muted`.

### Màn xem video (A) → khuôn 3 biến thể media · VideoPlayer dính đầu
- VideoPlayer 390×219 dính đầu → tên 17/600 ≤ 3 dòng, không cắt (02 §3) → phụ 13 `muted` + "Thêm" (mở mô tả) → hàng kênh: Avatar 36 + tên + "Đăng ký" (nút đặc nhỏ) → hàng hành động icon + nhãn / số (Thích 27 N · Chia sẻ · Lưu · Tải xuống) → bình luận xem trước 1 dòng → "Tiếp theo" (thẻ 16:9).
- **Mô tả · chương · bản chữ · bình luận = sheet trên trình phát**, video vẫn phát (2/2; mục 7).
- Bản chữ: ô tìm + đoạn có mốc giờ; đoạn đang phát đậm, còn lại `muted`; chạm đoạn = tua tới (HIG: có bản chữ).
- Bổ sung cho VideoPlayer: trên: ⌄ · tự phát tiếp (công tắc) · cast · CC · ⚙; đáy: "0:11 / 1:31:22" + **viên tên chương ›**; vạch tiến độ sát mép dưới video, hiện cả khi ẩn điều khiển. ⚙ → **một** sheet: Chất lượng · Tốc độ · Phụ đề · Âm thanh · Hẹn giờ ngủ (dòng › đẩy trong sheet, qđ 8).
- ⌄ / vuốt xuống → MiniPlayer khung video.

### Tập ngắn dọc (A) → VideoPlayer toàn màn 9:16
- ‹ + "Tập 1" (chữ thường, S6) · "Tốc độ" phải → ray phải: nút 44 + số (Lưu 226,5 N · Tập · Chia sẻ) → tên + tóm tắt 2 dòng đè dưới trên `scrim`.
- "Tập" → sheet EpisodeGrid. Tập khoá → sheet mở khoá: số dư "Bạn có 120 xu" + nút "Mở khoá tập 12 · 60 xu" (qđ 4: tiền đi, an toàn đặt trước, không hộp thoại thêm) hoặc khuôn 15.
- Tự mở khoá tập tiếp: công tắc **mặc định tắt**; bật → ghi rõ "Trừ 60 xu mỗi tập" (mục 8).

### Đang phát (B) → **KHUÔN MỚI: Đang phát**
```
▭ [⌄ 44 | "Đang phát từ <nguồn>" 13 + tên nguồn 15/600 | "…" 44]
↓ [Bìa 1:1: nhạc ~350 (lề 20) · podcast / sách nói 230–260]
↓ [Tên 20/700 ≤ 2 dòng + nghệ sĩ / chương trình 15 | ♡ phải]
↓ [Thanh tua + đã phát trái · "−3:41" còn lại (nhạc) / tổng (podcast) phải, 13 chữ số đều]
↓ [Điều khiển: nhạc ⏮ ⏯ ⏭ · podcast: tốc độ · ⟲15 · ⏯ · ⟳30 · hẹn giờ]
▭ [Thiết bị phát (trái) · lời bài hát / ghi chú tập · hàng đợi (phải)]
```
- Nền rút màu từ bìa / gradient tối (3/3, mục 7); chữ ≥ 4.5:1 trên nền đó, không đạt → phủ `scrim`.
- ⏯ 64–80; ⟲ ⟳ 44–56; nút phụ 44. Vuốt xuống = ⌄ (nút ⌄ luôn có, qđ 20).
- **Podcast / sách nói** (2/2): tốc độ 0,5× … 2× (sách nói tới 3×), nhớ theo chương trình; ⟲10 hoặc ⟲15 · ⟳30; **hẹn giờ ngủ** = menu Tắt · 5 · 10 · 15 · 30 · 45 phút · 1 giờ · **Hết tập / Hết chương** (2/2); đang hẹn → nút hiện thời gian còn.
- Nhạc: lời bài hát, ♡, hàng đợi, sheet thiết bị ra. Podcast: ghi chú tập dưới tên + "Đọc thêm" mở tại chỗ (S3).

### Chi tiết chương trình / bộ / nghệ sĩ → khuôn 3 biến thể media
- Podcast: bìa 100–120 + tên 22–24 ≤ 3 dòng + "bởi …" + "Theo dõi" (đặc) + "…" → SegmentedControl Tập · Giới thiệu · Liên quan → chip Sắp xếp · Chưa nghe → EpisodeRow × n.
- Bộ sách: bìa + tên + "14 tựa" → đầu nhóm "QUYỂN 1" → dòng: bìa 64 + tên ≤ 2 dòng + tác giả + RatingSummary gọn + nút viên "Nghe" / "Nhận" + "…".
- Nghệ sĩ: ảnh tràn + tên đè trên `scrim` + ‹ ô tròn (qđ 14) → "Phát ngẫu nhiên" tròn `accent-fill` + ♡ → kệ Đĩa nhạc → tiểu sử 4 dòng + "Xem thêm" (S3) → nghệ sĩ tương tự (tròn).

### Thư viện → khuôn 2
- `screen-title` "Thư viện" → phân đoạn loại đầu trang (3/3: Danh sách · Lịch sử · Tải về / Nghe · Sách nói · Danh sách) → chip trạng thái Chưa bắt đầu · Đang nghe · Đã xong → dòng "12 tựa" + Sắp xếp + "Chọn" (BulkActionBar) → dòng có tiến độ (EpisodeRow / WatchProgress).
- Lịch sử: ô tìm + đầu nhóm HOA "HÔM NAY · HÔM QUA" + "…": Tạm dừng lịch sử · Xoá toàn bộ lịch sử → hộp thoại nêu số mục "Xoá 312 video khỏi lịch sử?" (qđ 4 vừa) · Quản lý.
- Lưu vào danh sách: sheet "Lưu vào" → "Tạo danh sách mới" → dòng có ✓ + 🔒 riêng tư → "Xong".
- Trống (07): ô icon + "Thư viện còn trống" + nút "Tìm sách nghe".

### Đọc bài (C) → **KHUÔN MỚI: Trình đọc**
```
▭ [‹ | (▶ nghe bài) | "…"]          — ẩn khi cuộn xuống, hiện khi cuộn lên / chạm
↓ [Tiêu đề screen-title ≤ 4 dòng + phụ đề 17 muted]
↓ [Avatar 32 + tác giả + "Theo dõi" viền · "11 phút đọc · 27/5/2026" 13]
↓ [Ảnh bìa tỉ lệ gốc]
↓ [Thân body-long 17–19, cao dòng 1.5–1.6, cột ≤ 560 (qđ 12)]
▭ [Thanh công cụ đọc nổi đáy: ♡ · Lưu · Aa · Chia sẻ · "…"]
```
- Chữ có chân 19 / cao dòng 1.6 mặc định cho đọc sau (1/1), cỡ theo Dynamic Type. "Aa" → ReaderSettingsSheet. Nút ít quen (lưu trữ) có nhãn chữ; "Aa" được để icon.
- "…": Mục lục · Cài đặt hiển thị · Theo dõi tác giả · Ẩn tác giả · Báo cáo (đỏ, cuối).
- Bài xã hội: thanh tương tác dính đáy (1/2) thay thanh công cụ đọc.

### Dựng video ngắn (D) → **KHUÔN MỚI: Trình dựng**
```
▭ [✕ | ↶ | "Thêm nhạc" | "Xuất" viên đặc phải]
↓ [Xem trước theo tỉ lệ dự án]
↓ [▶ · "0:02,4 / 0:04" chữ số đều · ⛶]
↓ [TimelineEditor — đầu phát cố định giữa màn]
▭ [ToolDock 5–7 công cụ có nhãn]
```
- Trang dự án: QuickActions (Cắt · Phụ đề · Bộ lọc) → lưới dự án 16:9 → Fab "Dự án mới". Tạo dự án: tên điền sẵn "Dự án 20/6/2026" + OptionCard tỉ lệ theo nơi đăng (9:16 · 1:1 · 4:5 · 16:9).
- **Tự lưu dự án** → ✕ đóng không hỏi (qđ 6). Xuất: sheet chất lượng → tiến độ % → bảng chia sẻ hệ thống.

### Tài khoản & hồ sơ trẻ em → khuôn 11 + chuỗi màn khuôn 13 (Thử, 1/1)
- ContextSwitcher: tài khoản ✓ · tài khoản khác · Thêm tài khoản · Thêm tài khoản trẻ em · Ẩn danh.
- Thêm trẻ: tuổi → tên → mức nội dung = OptionCard (Mẫu giáo ≤ 4 · Nhỏ 5–8 · Lớn 9+), nút khoá đến khi chọn (qđ 17) → "Tạo tài khoản trẻ em" → màn xong.

## 4. Luồng chữ ký

| Luồng | Bước | Cửa một chiều |
|---|---|---|
| **A. Khám phá → phát** (2) | Thẻ trên kệ → video: **modal** màn xem, phát ngay · âm thanh: phát ngay + MiniPlayer, **không rời màn** · podcast: **đẩy** chi tiết tập → "Phát" | Không |
| **B. Thu ↔ mở trình phát** (1, hai chiều) | ⌄ / vuốt xuống → MiniPlayer → chạm → toàn màn | Không |
| **C. Tập tiếp / mở khoá** (2–3) | "Tập" → **sheet** EpisodeGrid → tập khoá → **sheet** mở khoá (số dư + "Mở khoá tập 12 · 60 xu") hoặc khuôn 15 → phát | Mở khoá (xu đã trừ) |
| **D. Chỉnh giao diện đọc** (2) | "Aa" → **sheet** (bài phía sau đổi ngay) → Phông (đẩy trong sheet) → ✕ / vuốt xuống | Không |
| **E. Tạo video ngắn** (4) | Fab → **modal** chọn media (MediaGallery lưới, "Tiếp · 3" khoá đến khi chọn) → tên + tỉ lệ → Trình dựng → "Xuất" | Không (dự án tự lưu) |
| **F. Thêm tài khoản trẻ em** (5) | Mỗi bước một màn **đẩy** → màn xong **thay màn** | Màn xong |

## 5. Thành phần riêng ngành

Lõi mở rộng dùng ở đây: **MiniPlayer · MediaShelf · VideoPlayer · MediaGallery · QuickActions · OptionCard · BulkActionBar · ContextSwitcher · ScrollTabs · RatingSummary**. Không dùng DocViewer cho bài đọc (chữ không chảy lại) — dùng khuôn Trình đọc. Lõi 37: SegmentedControl · Chip · Sheet · ActionMenu · EmptyState · Progress · Avatar.

**EpisodeRow** — bìa 56 · tên 17/600 ≤ 2 dòng · ngày 13 `muted` + mô tả 2–3 dòng 15 · thời lượng hoặc "Còn 18 phút" `accent` + vạch 2 · nút ⊕ Nghe sau tròn 32 (vùng 44) · "…". Trạng thái: chưa nghe (StatusLabel "Mới") · đang nghe · đã nghe (✓ + chữ `muted`) · đã tải (⬇ đặc) · đang tải (vòng %).

**EpisodeGrid** — sheet: ScrollTabs khoảng tập "1–25 · 26–50 · 51–54" → lưới 5 cột ô số ~66×48 bo 8 nền `fill`; đang phát = nền `accent-fill` + sóng; **khoá = 🔒 + chữ đọc được** ("Tập 12, khoá"), dấu ≥ 3:1 (qđ 19). Chỉ cho bộ > 12 tập ngắn; ≤ 12 tập → danh sách có ảnh.

**ChapterList** — dòng: ảnh 16:9 ~120 + tên 15 + mốc giờ 13 `accent` chữ số đều; chương đang phát nền `fill`. Mốc chương hiện trên thanh tua của VideoPlayer.

**WatchProgress** — vạch 3 `accent` sát đáy bìa (video) **hoặc** chữ "Tập 1/54", "Còn 18 phút" (âm thanh) (4/4). Không vòng % trên bìa (0/5). Nhãn trợ năng "Đã xem 40%".

**ReaderSettingsSheet** — nấc vừa ~45%, 2 trang có chấm trang + nút ‹ ›: trang 1 = 4 ô nền 70×40 (Trắng · Giấy ngà · Xám · Đen; đang chọn viền 2 + ✓) · Phân trang Tắt / Bật · Phông › (tên phông viết bằng chính phông đó) · Cỡ chữ − / + theo bậc; trang 2 = Căn đều · Giãn dòng · Độ rộng cột. Áp tức thì, không nút Lưu.

**TimelineEditor** — đầu phát cố định giữa màn (vạch 2); dải clip cao 56; tay cắt 12×56 (vùng 44); + thêm clip 56. Dời clip = nhấn giữ kéo **và** "…" → "Di chuyển…" (qđ 20). Cắt: dải khung hình + 2 tay + nhãn "15,0 giây" + "Xong".

**ToolDock** — 5–7 icon 28 + nhãn 11, cuộn ngang khi nhiều; chọn công cụ → dock con thay chỗ, có ⌄ thu. Công cụ thước (tốc độ 0,1×–2×) luôn kèm ô số (qđ 20).

## 6. Dữ liệu & nội dung

- **Thời lượng:** bìa "1:31:22", "26:08", "3:21"; trình phát "0:11 / 1:31:22"; nhạc còn lại "−3:41" (dấu trừ thật); podcast "Còn 17 phút", "40 phút".
- **Tập:** "Tập 1/54", "Quyển 1", "14 tựa" — chữ thường (S6); HOA chỉ đầu nhóm.
- **Lượt xem / thích** được rút gọn: "2,9 Tr lượt xem · 1 năm trước", "27 N lượt thích". **Số đánh giá đủ:** "16.998 đánh giá".
- **Đọc:** "11 phút đọc · 27/5/2026". Lịch sử theo độ gần (05): "Vừa xong", "Hôm qua".
- **Tốc độ** dấu phẩy thập phân: 0,5× · 0,75× · 1× · 1,25× · 1,5× · 2× ("Bình thường" = 1×). **Chất lượng:** "Tự động (720p)" · 480p · 720p · 1080p.
- **Hẹn giờ:** Tắt · 5 · 10 · 15 · 30 · 45 phút · 1 giờ · Hết tập / Hết chương.
- **Nhãn** (StatusLabel chữ thường hoặc viền): Mới · Độc quyền · Lồng tiếng · Phụ đề · Miễn phí có quảng cáo · Riêng tư · nhãn tuổi theo phân loại nơi phát hành.
- **Chữ nút:** Phát · Phát ngẫu nhiên · Nghe sau · Theo dõi · Đăng ký · Lưu · Tải xuống · Tìm sách nghe · Mở khoá tập 12 · 60 xu · Xuất · Tạo tài khoản trẻ em.

## 7. Ngoại lệ có điều kiện với luật lõi

| Luật lõi | Ngoại lệ | Điều kiện quan sát được | Căn cứ |
|---|---|---|---|
| Sáng / Tối theo hệ thống (qđ 22) | Nền tối hoặc màu rút từ bìa | Modal trình phát toàn màn (video, Đang phát, tập dọc); chữ ≥ 4.5:1 trên nền đó | 3/3 app âm thanh + video; HIG going-full-screen; như màn gọi ở `xa-hoi-chat` |
| Nội dung dài không vào sheet (01, S3) | Mô tả · chương · bản chữ · bình luận · danh sách tập mở **sheet trên trình phát** | Video đang phát phía trên; sheet không che khung video; ✕ / vuốt xuống đóng | 2/2 app video |
| Màn con không có khay việc chính giữ thanh tab (01) | Trình đọc ẩn thanh tab, thay bằng thanh công cụ đọc nổi đáy | Màn đọc bài dài; thanh hiện lại khi cuộn lên / chạm | 2/2 app đọc; HIG going-full-screen |

Không nhận: tab bán hàng (3/5, qđ 15); huy hiệu số trên tab (qđ 3); tự mở khoá tập bật sẵn (qđ 4); khung video nổi che nội dung (1/3); tên video 1 dòng cắt (S1); nền tối cả app (2/7 — gói thương hiệu, qđ 22).

## 8. Mẫu xấu

- Công tắc "Tự mở khoá tập tiếp" **bật sẵn** — xu rời ví mỗi tập, không thấy số dư khi xem (qđ 4).
- Mục bán hàng làm tab ("Premium", "Ưu đãi" + số đỏ "200") — thanh tab chứa hành động bán, huy hiệu số cho điều hướng (qđ 3, 15).
- Băng quảng cáo VIP đè lên video và sheet tập; hai lời mời cùng lúc.
- Ô tập khoá chỉ phân biệt bằng icon nhỏ mờ trên ô tối (qđ 19).
- Khung video nổi che dòng nội dung và thanh tab.
- Hai băng bán hàng chồng đầu bài, đẩy tiêu đề xuống > 1/3 màn.
- Chữ phụ xám 12–13 trên nền đen dưới 4.5:1.
- Thanh công cụ đọc chỉ icon cho việc lạ ("lưu trữ").

## 9. Chưa kiểm

Mọi dòng là **đề xuất**.

| Chỗ thiếu | Đề xuất tạm |
|---|---|
| Chọn hồ sơ "Ai đang xem?" | Lưới avatar 96 2–3 cột + tên; hồ sơ trẻ có nhãn "Trẻ em"; khoá bằng OtpField 4 số; "Quản lý hồ sơ" dưới lưới. Dựa ContextSwitcher + khuôn 16 |
| Tải về ngoại tuyến | Mục "Tải về" trong Thư viện; dòng mang ⬇ / % / "Lỗi · Thử lại"; "Đã dùng 2,4 GB · còn 18 GB"; "Chỉ tải qua Wi-Fi" bật sẵn; chưa tải mà mất mạng → "Cần mạng để phát" (16-mau §10) |
| Hàng đợi đầy đủ | "…" mỗi dòng: Phát tiếp theo · Phát sau cùng · Bỏ khỏi hàng đợi (Hoàn tác); sắp xếp = tay nắm ≡ + "Chuyển lên đầu" (qđ 20); bài đã qua `muted`, đang phát có sóng (1/1) |
| Tự phát tập tiếp | Thẻ cuối tập "Tập 2 sau 8 giây" + "Huỷ" + "Phát ngay"; tôn trọng cài đặt tự phát của hệ (WCAG 2.2.2, HIG); "Bỏ qua phần mở đầu" viên góc phải dưới |
| Sách có trang | Phân trang Bật → lật ngang, luôn có chạm mép / nút ‹ › (qđ 20); đáy "Còn 12 phút trong chương · 34%" |
| Tiến độ đọc bài | Vạch 2 dưới thanh trên; chỉ khi bài > 5 phút đọc (0/2 app có) |
| Cử chỉ MiniPlayer | Vuốt ngang chuyển bài, vuốt xuống tắt → luôn có nút ⏭ và ✕ tương đương (qđ 20) |

## 10. Tham chiếu

Mã chỉ mở được tới 2026-12-11; nội dung trên đã đủ để dựng màn không cần mở lại.

- **Trang chủ:** `544007664/oth_cyqoo` YouTube · Home (kệ phim 2:3) · `6504849169/oth_0jsjh` NetShort · Explore · `292738169/oth_bhrew` Deezer · Home
- **Màn xem video:** `544007664/oth_2iocd` YouTube · Watch · `544007664/oth_q484o` YouTube · Transcript · `544007664/oth_qq5nb` YouTube · Player Settings
- **Tập dọc:** `6504849169/oth_nylpt` NetShort · Player · `6504849169/oth_6cw81` NetShort · Synopsis
- **Đang phát:** `292738169/oth_d16x3` Deezer · Now Playing · `1199070742/oth_mjcb5` Podcast App · Full Screen · `1411569831/oth_afifd` SMH · Sleep Timer
- **MiniPlayer, chi tiết:** `292738169/oth_6d442` Deezer · viên nổi · `1199070742/oth_qy3rl` Podcast App · Show + thanh dính · `379693831/oth_dni3q` Audible · Series
- **Thư viện:** `379693831/oth_arhph` Audible · Library trống · `544007664/oth_42sd0` YouTube · History · `6504849169/oth_chp1p` NetShort · My List
- **Trình đọc:** `288545208/oth_5yd09` Instapaper · Reader · `288545208/oth_bssx6` Instapaper · Appearance · `828256236/oth_sb6e2` Medium · Article
- **Trình dựng:** `409838725/oth_2gdu4` Splice · Editor · `544007664/oth_cspxf` YouTube · Shorts Trim
- **Tài khoản, trẻ em:** `544007664/oth_mg09m` YouTube · Account Switcher · `544007664/oth_lqvg1` YouTube · Kids Content Setting
