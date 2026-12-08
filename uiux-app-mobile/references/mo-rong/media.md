# Lõi mở rộng — Media (6 thẻ)

Nhóm ảnh, video, âm thanh, tài liệu, quét: MediaGallery · VideoPlayer · MiniPlayer · MediaShelf · DocViewer · ScanView. Mục lục, luật tầng và vòng đời: `../thanh-phan-mo-rong.md`; "QĐ n" = `nghien-cuu/_quyet-dinh-gop.md`.

## MediaGallery

Băng ảnh (và video ngắn) vuốt ngang ở đầu chi tiết; chạm để xem toàn màn và phóng to.

Trạng thái chuẩn: Thử

### Khi dùng
- Đối tượng có ≥ 2 ảnh và ảnh là lý do quyết định: sản phẩm, chỗ ở, cửa hàng, tin đăng, hiện trạng công trình.
- Không: một ảnh duy nhất → ảnh tĩnh (vẫn chạm để xem toàn màn). Ảnh chứng từ, PDF → DocViewer. Nhiều ảnh người dùng (thư viện, ảnh đánh giá) → lưới 3 cột, không băng chuyền.

### Giải phẫu và số đo
1. Khung: tràn ngang, không lề, không bo khi ở đầu trang; trong thẻ thì bo `radius-control`. Cao theo tỉ lệ nội dung (bảng dưới). Ảnh được tràn dưới thanh trạng thái; nút trên ảnh lùi theo vùng an toàn.
2. Chỉ báo trang, chọn một: chấm 6 trong viên kính giữa đáy, cách đáy 12, tối đa 10 chấm · hoặc viên "3/8" góc phải dưới, `label` chữ số đều · hoặc dải ảnh nhỏ 56 dưới băng (cỡ chưa kiểm — đề xuất).
3. Nút nổi trên ảnh: ô tròn kính 36–40, vùng chạm 44. ‹ trái trên (QĐ 14); phải: chia sẻ · (giỏ) · "…", lưu ♡ khi còn chỗ. Tối đa 4 nút; trên ảnh đã đủ 4 → ♡ đặt cạnh tên sản phẩm.
4. Xem toàn màn: modal nền đen; ✕ tròn trái trên · "3/8" giữa · chia sẻ phải; ảnh vừa khung.

| Nội dung | Tỉ lệ | Cao ở 390 |
|---|---|---|
| Thời trang | 3:4 | 520 |
| Thủ công, mỹ phẩm | 4:5 | 488 |
| Hàng hoá, gia dụng | 1:1 | 390 |
| Chỗ ở | ~9:8 | 340–350 |
| Cửa hàng ăn, thẻ quán | 16:10 | 244 |
| Bìa khoá học, video | 16:9 | 219 |

Ảnh sai tỉ lệ: ảnh sản phẩm để vừa khung trên nền `card`, không cắt mất chi tiết; ảnh không khí (chỗ ở, quán) được cắt lấp khung (chưa kiểm — đề xuất).

### Trạng thái
- Đang tải: khung xương đúng tỉ lệ; ảnh hiện dần `dur-base`.
- Lỗi ảnh: ô `fill` + icon ảnh `muted`, vẫn giữ chỗ trong chỉ báo.
- Có video: ▶ 52 giữa ảnh (khớp VideoPlayer), không tự phát tiếng.
- Đổi biến thể (màu): băng nhảy về ảnh của biến thể đó (chưa kiểm — đề xuất).
- Toàn màn: chụm phóng 1×–4× tại **tâm hai ngón tay** (focal point); chạm đúp 1× ↔ 2,5× (số chưa kiểm — đề xuất). Đang phóng hỗ trợ **kéo tự do 2 chiều** (kéo chéo không khoá trục 1D, giữ quán tính cả 2 trục), chỉ nhường sang ảnh kế khi chạm mép ảnh. Vuốt xuống ở 1× = đóng. Chạm một lần ẩn / hiện thanh.

### Trợ năng
- Mỗi ảnh có nhãn: "Ảnh 2 trên 8, áo khoác đen, mặt sau". Ảnh trang trí ẩn khỏi trình đọc.
- Vuốt ngang có lối một chạm (QĐ 20): chấm bấm được hoặc nút ‹ ›. Với trình đọc: băng là phần tử điều chỉnh, vuốt lên / xuống đổi ảnh.
- Chụm có lối thay: chạm đúp, hoặc nút + − trong toàn màn.
- Không tự trượt. Buộc tự trượt quá 5 s → có nút tạm dừng, dừng khi chạm (WCAG 2.2.2).
- Chấm và nút trên ảnh ≥ 3:1 với ảnh dưới (QĐ 19): viên kính sau chấm lo việc này.

### Nền tảng
- iOS: `UICollectionView` cuộn trang (`isPagingEnabled`) + `UIPageControl`; toàn màn: `UIScrollView` (`minimumZoomScale`, `maximumZoomScale`) hoặc `QLPreviewController`.
- Android: `ViewPager2` + chỉ báo; phóng: `ScaleGestureDetector`.
- Flutter: `PageView.builder` + chỉ báo tự dựng; toàn màn: `InteractiveViewer(minScale:, maxScale:)`.
- SwiftUI: `TabView` + `.tabViewStyle(.page)`; phóng: `MagnifyGesture` + `.scaleEffect`.
- Compose: `HorizontalPager` + `rememberPagerState`; phóng: `Modifier.transformable`. `HorizontalMultiBrowseCarousel` (M3) chỉ cho kệ ảnh, không cho băng chi tiết.
- React Native: `FlatList pagingEnabled` / `react-native-pager-view`; phóng: RNGH `Gesture.Pinch` + Reanimated.

### Nên / không nên
- Nên: tỉ lệ theo loại nội dung, giữ nguyên trong một danh mục.
- Nên: cho chụm phóng to ảnh sản phẩm.
- Nên: trên 10 ảnh, hoặc có ô màu ngay dưới → "n/N" hoặc dải ảnh nhỏ (chấm dễ bị nhầm là ô màu).
- Không: tô màu nhấn cho chấm trang.
- Không: hai vùng cuộn ngang lồng nhau; thanh cuộn cùng trục với chấm.

### Học từ app thật
Chấm trong viên giữa đáy 3/4 app bán lẻ (Walmart, Etsy, Offload); "n/N" góc phải dưới 1/4 (SHEIN, 8 ảnh) và ở lưu trú (Airbnb "1/24"). Nút tròn nổi trên ảnh: Etsy, Offload. Video sản phẩm cửa sổ nhỏ nổi có ✕: SHEIN. Lưới 2 + 3 ảnh có "+17": Booking. Xem toàn màn + phóng to: chưa thấy trong thư viện; Baymard: 80% app không cho chụm, người mua bỏ sản phẩm vì không soi được.

## VideoPlayer

Trình phát video bài học, sản phẩm, hướng dẫn: vùng 16:9, lớp điều khiển tự ẩn, sheet tuỳ chọn.

Trạng thái chuẩn: Thử

### Khi dùng
- Video là nội dung chính (bài giảng, hướng dẫn thao tác) hoặc phụ trong chi tiết (video sản phẩm, giới thiệu chỗ ở).
- Ưu tiên trình phát hệ thống. Tự dựng chỉ khi cần danh sách bài, mốc chương, tải ngoại tuyến — và phải chép đúng hành vi hệ thống (HIG).
- Không: ảnh động trang trí (dùng ảnh tĩnh). Video nền tự phát trong danh sách. Bảng tin video dọc (khuôn riêng của ngành).

### Giải phẫu và số đo
Hai kiểu mở:
- **Dính đầu trong màn đẩy:** video 390 × 219 dính dưới thanh trạng thái; danh sách bài / tab cuộn bên dưới; ‹ trên video.
- **Modal toàn màn:** nền đen; ✕ trái trên; vuốt xuống để đóng.

Lớp điều khiển đặt trên lớp tối dưới điều khiển (HIG: tối 35% trên media sáng; chưa có token — đề xuất):
1. Trên: ‹ / ✕ ô tròn 40 (QĐ 14) trái · AirPlay / Cast · ⋯ tuỳ chọn phải.
2. Giữa: tua lùi · ▶ / ❚❚ 52 · tua tới. Icon tua 32–36, có số giây trong mũi tên. Mọi nút vùng chạm ≥ 44, nút không khung cách nhau ~24.
3. Đáy: giờ đã xem trái · thanh tua (núm 20, vùng kéo cao 44) · tổng thời lượng phải; giờ 13 chữ số đều. PiP · ⛶ phải.
4. Sheet tuỳ chọn (⋯): Tốc độ · Phụ đề · Chất lượng · Âm thanh nền. Nhãn trái, giá trị phải. Chọn tốc độ: thay nội dung sheet bằng danh sách có ✓, không mở sheet thứ hai (QĐ 8).
Tỉ lệ: 16:9 và ≤ 2:1 vừa khung; 2:1–2,40:1 lấp khung khi toàn màn. Không chèn viền đen vào tệp video.

| Câu hỏi | Quy định |
|---|---|
| Tự ẩn bao lâu | 3 s sau lần chạm cuối khi đang phát (chưa kiểm — đề xuất). Không ẩn khi tạm dừng, đang kéo tua, mở sheet, hay trình đọc màn hình bật. Chạm một lần = hiện / ẩn. |
| Tua ± | Bài hướng dẫn thao tác: ±10 s (xem lại, lướt). Bài giảng: ±10 hoặc ±15 — một số cho cả app. Chạm đúp nửa trái / phải = tua (chưa kiểm — đề xuất). Bài > 6 phút: mốc chương trên thanh tua. |
| Tốc độ | Bắt buộc: 0,75 · 1 · 1,25 · 1,5 · 2×. Nhớ lựa chọn cho bài sau. |
| Phụ đề | Bắt buộc với bài có lời; nút trong sheet tuỳ chọn; theo cài đặt phụ đề hệ thống. Bài học có bản chữ. |
| Dính đầu | Khi video đi cùng danh sách bài / nội dung đọc song song. Video là nội dung duy nhất → modal toàn màn. |
| Mini player / PiP | Rời app: PiP hệ thống. Rời màn trong app: thanh phát nhỏ là phụ kiện của thanh tab (HIG), không nổi đè nội dung (chưa kiểm — đề xuất cho app khoá học). |
| ‹ hay ⌄ | Màn đẩy dính đầu: ‹. Modal toàn màn: ✕. ⌄ chỉ khi đóng là thu về mini player (chưa kiểm — đề xuất). |

### Trạng thái
- Chưa phát: ảnh bìa + ▶ 52 giữa + thời lượng.
- Đang tải: quá 2 s → nền đen + vòng xoay giữa. Android: bấm phát thì trong 1 s phải phát hoặc hiện chỉ báo.
- Đang phát · tạm dừng (điều khiển luôn hiện) · đang tua (giờ đích lớn; khung xem trước chưa kiểm).
- Phát qua AirPlay / Cast: nền tối + "Đang phát trên <thiết bị>".
- Hết bài: "Bài tiếp" + "Xem lại". Tự phát bài tiếp: đếm ngược + "Huỷ", tôn trọng cài đặt tự phát của hệ (thời lượng đếm chưa kiểm).
- Lỗi: câu + "Thử lại". Ngoại tuyến: bài đã tải phát được; bài chưa tải ghi rõ trên dòng.
- Mở lại: tiếp từ điểm dừng, không hỏi.

### Trợ năng
- Có tạm dừng, dừng, âm lượng, phụ đề. Không tự phát có tiếng khi không có nút dừng.
- Nút có nhãn ("Tua lùi 10 giây"). Thanh tua là phần tử điều chỉnh: "3 phút 12 trên 14 phút 41".
- Không nhấp nháy quá 3 lần / giây; tôn trọng "Giảm nhấp nháy".
- Không khoá xoay; xoay ngang không mất chức năng.

### Nền tảng
- iOS: `AVPlayerViewController` (tốc độ, phụ đề, PiP có sẵn); tự dựng: `AVPictureInPictureController`; màn khoá: `MPNowPlayingInfoCenter`.
- Android: Media3 `ExoPlayer` + `PlayerView`; PiP: `enterPictureInPictureMode`; phát nền: `MediaSession`.
- Flutter: `video_player` (+ `chewie` cho lớp điều khiển).
- SwiftUI: `VideoPlayer(player:)` cho việc đơn giản; đủ điều khiển → bọc `AVPlayerViewController` qua `UIViewControllerRepresentable`.
- Compose: Media3 `PlayerView` qua `AndroidView` (hoặc `media3-ui-compose`).
- React Native: `expo-video` (`VideoView`, `allowsPictureInPicture`) / `react-native-video`.

### Nên / không nên
- Nên: thời lượng trên mọi dòng bài; bài ≤ 6 phút.
- Nên: tiếp tục từ điểm dừng.
- Không: lớp điều khiển tự ẩn khi đang tạm dừng.
- Không: chiếm cử chỉ hệ thống (vuốt mép quay lại, vuốt đáy về Home).

### Học từ app thật
Tuỳ chọn phát trong sheet 2/2 (Udemy, Skillshare); AirPlay / Cast trên phải 2/2. Modal ✕ (Udemy) vs đẩy ‹ + dính đầu (Skillshare) 1/2 · 1/2. Tua ±15 + ⏮ ⏭ (Udemy) vs ±10 không ⏮ ⏭ (Skillshare). Dòng đang phát trong danh sách đảo nền + ▶: Skillshare. Guo 2014 (6,9 triệu phiên edX): video > 9 phút bị bỏ trước nửa; 24% phiên không xem ở 1×. Thời gian tự ẩn, mini player, đếm tự phát: ảnh tĩnh không trả lời.

## MiniPlayer

Trình phát nhỏ trên thanh tab: đang phát gì, dừng / tiếp; sống qua mọi tab, chạm để mở lại toàn màn.

Trạng thái chuẩn: Thử

### Khi dùng
- App có phát nền: nhạc, podcast, sách nói, bài học âm thanh; video bài học khi rời màn xem trong app.
- Đi đôi với trình phát toàn màn: VideoPlayer (⌄ khi đóng là thu về MiniPlayer, bảng "‹ hay ⌄") và trình phát âm thanh toàn màn của gói nội dung.
- Không: rời app (PiP hệ thống). Không có gì đang phát. Thanh quảng cáo / khuyến mãi nổi.

### Giải phẫu và số đo
1. Vị trí: ngay trên thanh tab — phụ kiện của thanh tab (HIG); có mặt ở mọi tab và mọi màn còn thanh tab.
2. Kiểu, gói chọn một: viên nổi cao 52, lề 8, bo tròn hết · hoặc thanh dính cao 56–64 tràn ngang. iOS 26+: cuộn xuống thì thanh tab thu nhỏ, MiniPlayer vào cùng hàng.
3. Trái: bìa 40 bo `radius-control` (hoặc ⏯). Giữa: tên 15/600 một dòng + phụ 13 `muted` (nghệ sĩ / "Còn 17 phút").
4. Phải: 1–3 nút, vùng chạm 44: ⏯ · ⏭ (nhạc) hoặc ⟲10 · ⏯ · ⟳30 (podcast, bài học).
5. Vạch tiến độ 2px ở mép (chưa kiểm — đề xuất).
6. Video: khung 16:9 nhỏ thay chỗ bìa, trong thanh (chưa kiểm — đề xuất). Không khung nổi góc che nội dung.
7. Danh sách phía sau thêm đệm đáy bằng cao MiniPlayer để dòng cuối không bị che.
8. Thu ↔ mở hai chiều: ⌄ / vuốt xuống ở toàn màn → MiniPlayer; chạm / vuốt lên MiniPlayer → toàn màn. Không cửa một chiều.

### Trạng thái
- Đang phát · tạm dừng (nút đổi ▶).
- Đang tải: vòng nhỏ thay ⏯.
- Lỗi: "Không phát được · Thử lại".
- Phát qua thiết bị khác: phụ đổi thành "Đang phát trên <thiết bị>".
- Màn ẩn thanh tab (chat, form): ẩn MiniPlayer; phát vẫn tiếp (chưa kiểm — đề xuất).
- Tắt hẳn: ✕ trong toàn màn hoặc vuốt xuống MiniPlayer khi đang dừng (chưa kiểm — đề xuất).
- Ngoại tuyến: bài đã tải vẫn phát; bài chưa tải báo lỗi rõ.

### Trợ năng
- Thân thanh là một nút: "Đang phát: <tên>, <nghệ sĩ>. Mở trình phát".
- Mỗi nút điều khiển có nhãn riêng ("Tạm dừng", "Tua tới 30 giây").
- Vuốt để mở / tắt có lối chạm (QĐ 20).
- Giảm chuyển động: không chạy chữ tên.
- Điều khiển màn khoá, tai nghe: qua phiên media hệ thống.

### Nền tảng
- iOS: iOS 26 `UITabBarController.bottomAccessory` (`UITabAccessory`); cũ: view trên `UITabBar`. Màn khoá `MPNowPlayingInfoCenter` + `MPRemoteCommandCenter`.
- Android: view trên `BottomNavigationView` / `NavigationBarView`; Media3 `MediaSessionService` + `MediaController`.
- Flutter: lớp trên `NavigationBar` trong khung tab dùng chung (vd. `StatefulShellRoute`); phát nền `audio_service`.
- SwiftUI: iOS 26 `.tabViewBottomAccessory { }` + `.tabBarMinimizeBehavior(.onScrollDown)`; cũ: `.safeAreaInset(edge: .bottom)`.
- Compose: `Scaffold(bottomBar = { Column { MiniPlayer(); NavigationBar { … } } })` + Media3 `MediaController`.
- React Native: prop `tabBar` của React Navigation bottom tabs; `react-native-track-player`.

### Nên / không nên
- Nên: giữ qua mọi tab; ⏯ luôn trong tầm ngón cái.
- Nên: thêm đệm đáy cho danh sách.
- Không: khung video nổi góc che dòng danh sách.
- Không: quá 3 nút.
- Không: dùng ‹ để thu trình phát toàn màn (dùng ⌄).

### Học từ app thật
Nằm trên thanh tab, giữ qua mọi tab, chạm mở toàn màn: 3/3 (Deezer viên nổi 52; Podcast App thanh dính 56 nền màu nhấn có ⟲10 · ▶ · ⟳30; YouTube khung video nổi góc — che nội dung, không lấy). ⌄ thu trình phát toàn màn: 4/4. Vuốt ngang chuyển bài, vuốt xuống tắt: chưa thấy. HIG: mini player là phụ kiện thanh tab. App khoá học: ảnh tĩnh không trả lời.

## MediaShelf

Kệ ngang: tiêu đề + hàng thẻ cuộn ngang, luôn lộ mép thẻ kế (2,4–3,5 thẻ); tỉ lệ bìa theo loại nội dung.

Trạng thái chuẩn: Thử

### Khi dùng
- Trang chủ / khám phá nhiều nhóm nội dung: phim, video, nhạc, podcast, khoá học, sản phẩm gợi ý ("Mua lại", "Tương tự", "Tiếp tục xem").
- Không: danh sách chính cần so sánh / lọc (lưới hoặc danh sách dọc). Kết quả tìm. Ảnh của một đối tượng (MediaGallery). Bước có thứ tự (StepTracker).

### Giải phẫu và số đo
1. Đầu kệ: tiêu đề 18–22/700 + phụ đề 13 `muted` (tuỳ chọn) · "Xem tất cả ›" hoặc › phải, vùng chạm 44.
2. Hàng: lề trái 16, khe 8–12, cuộn ngang, không chấm trang. Chọn bề rộng thẻ để thấy 2,4–3,5 thẻ ở 390.
3. Thẻ: ảnh bo 8–12; dưới ảnh: tên 15/600 ≤ 2 dòng + phụ 13 `muted` 1 dòng. Video ngắn dọc: chữ đè trên ảnh, nền tối dần.
4. Tỉ lệ bìa theo LOẠI, giữ nguyên trong một kệ:

| Loại | Tỉ lệ | Rộng thẻ ở 390 |
|---|---|---|
| Video dài, khoá học | 16:9 | ~240 (LMS 248–295) |
| Phim, series | 2:3 | ~132 |
| Phim ngắn nhiều tập | 3:4 | ~118 |
| Video ngắn dọc | 9:16 | ~150 (chưa kiểm — đề xuất) |
| Nhạc, podcast, sách nói | 1:1 | 140–156 |
| Sản phẩm | theo ngành hàng (bảng MediaGallery) | ~150 |
| Người, kênh, nghệ sĩ | tròn | 64–100 |

5. Nhãn trên ảnh: thời lượng phải dưới (nền đen 60%, chữ 12 số đều); loại phải trên ("MỚI", "Độc quyền"); 🔒 gói. Xem dở: vạch 3px `accent` sát đáy ảnh, không vòng %.
6. Biến thể: thẻ ảnh · cột 3 dòng cuộn theo trang (ảnh 56 + tên + phụ) · tròn · xếp hạng (số hạng 22/700).
7. Cả kệ cao ≤ ½ khung nhìn.

### Trạng thái
- Đang tải: khung xương đúng tỉ lệ, đủ 3 thẻ.
- Kệ rỗng (chưa có lịch sử, chưa đủ dữ liệu gợi ý): ẩn cả kệ.
- Ít thẻ (1–2): giữ bên trái, không giãn thẻ.
- Lỗi một kệ: ẩn kệ đó, không chặn trang (chưa kiểm — đề xuất).
- Ảnh lỗi: ô `fill` + icon `muted`, giữ đúng tỉ lệ.

### Trợ năng
- Mỗi kệ là một nhóm có tiêu đề (heading).
- "Xem tất cả" là lối thay cho cuộn ngang (QĐ 20).
- Thẻ đọc: tên → phụ → thời lượng → "đã xem 40%".
- Không tự trượt. Thẻ ngoài màn tự cuộn vào khi được focus.
- Chữ 200%: thẻ cao theo chữ, kệ vẫn cuộn được.

### Nền tảng
- iOS: `UICollectionViewCompositionalLayout`, section `orthogonalScrollingBehavior = .continuous` (cột 3 dòng: `.groupPaging`).
- Android: `RecyclerView` ngang lồng (`LinearLayoutManager.HORIZONTAL`); kệ ảnh: `CarouselLayoutManager`.
- Flutter: `ListView.builder(scrollDirection: Axis.horizontal)` trong `SliverToBoxAdapter`; kệ ảnh: `CarouselView`.
- SwiftUI: `ScrollView(.horizontal)` + `LazyHStack`; cột theo trang: `.scrollTargetBehavior(.viewAligned)`.
- Compose: `LazyRow(contentPadding = PaddingValues(start = 16.dp))`; kệ ảnh: `HorizontalMultiBrowseCarousel`.
- React Native: `FlatList horizontal` + `showsHorizontalScrollIndicator={false}`; cột theo trang: `snapToInterval`.

### Nên / không nên
- Nên: tỉ lệ đúng loại; luôn lộ mép thẻ kế.
- Nên: "Xem tất cả" khi kệ > 10 thẻ.
- Không: chấm trang, tự trượt.
- Không: trộn tỉ lệ trong một kệ (bìa nhạc 16:9).
- Không: nút trên ảnh ngoài ⋯ 32 ở góc.
- Không: thẻ quảng cáo cùng khuôn mà không nhãn.

### Học từ app thật
Kệ lộ mép, không chấm trang: 5/5 app nội dung (YouTube, NetShort, Deezer, Audible, Podcast App); tỉ lệ bìa theo loại 5/5. LMS: kệ "Xem tất cả" 5/5 app, ảnh 16:9 4/5, rộng 110 / 248 / 295. Bán lẻ: băng thẻ sản phẩm ~150 lộ mép dưới "Tiêu đề 20/700 + Xem tất cả". Baymard: băng ngang cao quá ½ khung nhìn ở 53% app, chiếm cử chỉ cuộn dọc. Mẫu xấu: quảng cáo gốc chen giữa kệ học (Quizlet).

## DocViewer

Xem tài liệu và ảnh chứng từ: PDF hoá đơn, báo giá, biên nhận, chứng chỉ, hợp đồng.

Trạng thái chuẩn: Thử

### Khi dùng
- Xem trước trong chi tiết đối tượng (ảnh chứng từ, trang 1 của PDF), chạm để xem toàn màn.
- Xem tài liệu app sinh ra trước khi gửi (báo giá, hoá đơn) hoặc nhận về (biên nhận, chứng chỉ).
- Không: ảnh sản phẩm, ảnh không khí → MediaGallery. Soạn, ký, chú thích tài liệu → khuôn riêng (chưa kiểm).

### Giải phẫu và số đo
1. **Xem trước trong trang:** ảnh chứng từ bo `radius-control`; cao ~45% màn ở màn xác nhận sau chụp, ~200 trong chi tiết (chưa kiểm — đề xuất); ⤢ ô tròn 36 góc phải trên, vùng chạm 44. Trong dòng: ô đầu dòng 56 hình trang 1 + tên tệp + "PDF · 2 trang · 240 KB" `row-sub`.
2. **Toàn màn (modal):** thanh trên: ✕ trái · tên tệp giữa, dài thì cắt "…" ở giữa, giữ đuôi ("Hoa-don-…-0925.pdf") · chia sẻ phải (+ ⋯: Tải về · In · Mở bằng app khác).
3. Thân: trang cuộn dọc liên tục, khe 8, nền `canvas`; trang trên `card` + `shadow-card`; mở ra vừa bề ngang.
4. Viên "Trang 2/5" giữa đáy, `label` chữ số đều, trên vùng an toàn.
5. Có việc trên tài liệu ("Gửi", "Duyệt") → khay đáy một nút chính. DocViewer tự nó không có nút chính.

### Trạng thái
- Đang tải: khung trang xương + % khi biết dung lượng.
- Lỗi / tệp hỏng: "Không mở được tệp" + "Mở bằng app khác".
- Tệp lớn qua dữ liệu di động: hỏi trước khi tải (ngưỡng chưa kiểm — đề xuất lấy theo LMS: ≥ 2 MB di động, ≥ 20 MB Wi-Fi).
- Đã tải về: xem ngoại tuyến; dòng ghi "Đã tải".
- Có mật khẩu: ô mật khẩu ngay trong trang (chưa kiểm — đề xuất).
- Phóng: chụm và chạm đúp như MediaGallery.

### Trợ năng
- PDF do app sinh có lớp chữ thật, không chỉ ảnh, để trình đọc đọc được. Ảnh chụp chứng từ: trường đã đọc hiện thành chữ dưới ảnh.
- Viên trang đọc "Trang 2 trên 5"; ⤢ có nhãn "Xem toàn màn".
- Chụm có lối thay: chạm đúp, nút + −.
- Chia sẻ bằng bảng chia sẻ hệ thống.

### Nền tảng
- iOS: `QLPreviewController` (xem, chia sẻ, chú thích có sẵn); tự dựng: PDFKit `PDFView`; chia sẻ: `UIActivityViewController`.
- Android: Jetpack `androidx.pdf` `PdfViewerFragment`; tự dựng: `PdfRenderer`; mở app ngoài: `Intent.ACTION_VIEW`; chia sẻ: Sharesheet (`Intent.createChooser`).
- Flutter: `pdfx` / `pdfrx`; chia sẻ: `share_plus`.
- SwiftUI: `.quickLookPreview($url)`; PDFKit qua `UIViewRepresentable`; `ShareLink`.
- Compose: `PdfRenderer` → ảnh trang trong `LazyColumn`; hoặc `PdfViewerFragment` qua `AndroidFragment`.
- React Native: `react-native-pdf`; chia sẻ: `expo-sharing`.

### Nên / không nên
- Nên: dùng trình xem hệ thống trước khi tự dựng.
- Nên: tên tệp cắt ở giữa, giữ đuôi.
- Không: mở trình duyệt ngoài chỉ để xem PDF.
- Không: ảnh chứng từ không phóng to được.

### Học từ app thật
Ảnh chứng từ + ⤢ trong chi tiết: Expensify, Dext. Xem trước báo giá có phân đoạn "Máy tính | Điện thoại" + số trang: Joist. Ảnh thu nhỏ có ↗: Bookipi. Màn xem toàn màn có thao tác (xoay, chia sẻ, chú thích), chứng chỉ PDF (LMS), biên nhận PDF (fintech): chưa thấy trong thư viện — thẻ này phần lớn là đề xuất.

## ScanView

Màn camera quét mã vạch, QR, chụp chứng từ: khung ngắm, báo kết quả, lối gõ tay.

Trạng thái chuẩn: Thử

### Khi dùng
- Tìm hàng, nhận hàng, kiểm kê, xuất kho; chụp hoá đơn chi, danh thiếp; quét QR thanh toán / đăng nhập; giải bài từ ảnh.
- Không: nhập 1–2 mã hiếm (ô gõ trong FormField là đủ). Chụp nhiều ảnh tin đăng → máy ảnh chụp liên tiếp của ngành (PhotoSlots).

### Giải phẫu và số đo
Modal toàn màn, camera tràn màn.
1. Đầu: ✕ tròn 44 trái (QĐ 14) · phân đoạn chế độ ("Mã · Chứng từ") hoặc tiêu đề "Quét" · ? phải.
2. Băng gợi ý 1–2 dòng trên nền kính tối: "Hướng vào mã vạch". Câu đổi theo tình huống ("Lại gần hơn", "Thêm ánh sáng").
3. Khung ngắm theo loại: QR vuông bốn góc bo · mã vạch dẹt ~230 × 56 · chứng từ / danh thiếp chữ nhật ~300 × 230 viền 2. Ngoài khung tối dần. Góc khung ≥ 3:1 với ảnh camera (QĐ 19). Cỡ khung QR chưa đo (chưa kiểm — đề xuất 240 × 240).
4. Chip zoom 0,5 · 1× · 2 cao 28, vùng chạm 44.
5. Đáy: thư viện ảnh 44 trái · nút chụp 64–72 giữa (chỉ chế độ chứng từ; quét mã tự bắt) · đèn flash 44 phải. App kho / ngoài trời / đeo găng: nút ≥ 56, khe ≥ 12 (QĐ 11).
6. Quét liên tục: ô đếm ~60 × 56 trái đáy ("12 mã") mở khay đã quét; viên "Nhập mã" ở đáy.

| Câu hỏi | Quy định |
|---|---|
| Khung ngắm | Theo loại mã (trên). Vùng nhận dạng rộng hơn khung vẽ một chút, không bắt căn chính xác (chưa kiểm — đề xuất). |
| Quét liên tục | Chế độ riêng cho kiểm kê / nhận hàng: không đóng camera sau mỗi mã; ô đếm tăng; "Xong" mở khay để soát. Quét một lần (tìm hàng, QR): trúng là đóng và mở kết quả. |
| Báo trúng | Viền khung `success-ink` + rung *notification* + âm (theo cài đặt) + thẻ kết quả nổi đáy: tên + số lượng (thẻ nổi chưa kiểm — đề xuất). |
| Báo trượt | Mã không có trong danh mục: khung `danger-ink` + "Không có trong danh mục" + "Tạo mặt hàng" (chưa kiểm — đề xuất). Chưa đọc được: chỉ đổi câu gợi ý, không báo lỗi. |
| Báo trùng | Kiểm kê: cộng số lượng + toast "Đã cộng 1 · Hoàn tác" (ở lại tới khi bấm, QĐ 5); bỏ qua cùng mã lặp trong 1,5 s (chưa kiểm — đề xuất). |
| Flash | Nút 44 phải đáy; bật = icon đặc. Gợi ý bật khi tối (chưa kiểm — đề xuất). |
| Gõ tay | Viên "Nhập mã" luôn có → hộp thoại: ô số + Huỷ / Xong. Là lối thay cho camera (trợ năng, mã hỏng). |
| Máy quét cầm tay / bluetooth | Nhận như bàn phím ngoài: ô nhận ẩn luôn focus, Enter = một mã; bật trong cài đặt quét (chưa kiểm — đề xuất). |
| Quyền camera | Xin ngay lúc bấm quét, không cần màn mồi. Có màn mồi thì một nút (QĐ 7). Bị từ chối: màn thay "Cần máy ảnh để quét" + "Mở Cài đặt" + "Nhập mã". Android: trình quét mã của Google Play không cần quyền camera. |

### Trạng thái
Chưa có quyền · đang tìm (câu gợi ý, không vòng quay) · trúng · trượt · trùng · liên tục (đếm tăng) · nhập tay. Chứng từ: đã chụp → Xem lại (cắt, xoay, "Chụp lại") → đang đọc ("Đang đọc số tiền…") → trường máy tự đọc ghi "Tự động".

### Trợ năng
- Mỗi kết quả = âm + rung + dấu hiệu hình + chữ. Không chỉ âm, không chỉ màu.
- Kết quả đọc bằng thông báo lịch sự, không cướp focus; lỗi chặn mới ngắt lời.
- Gõ tay luôn có. Nút đèn, chụp, thư viện có nhãn.
- Rung có thể làm nhoè camera (HIG): kiểm trên máy thật; nhoè thì rung sau khi đã khoá kết quả (chưa kiểm).
- Không khoá xoay trừ khi thiết yếu.

### Nền tảng
- iOS: `DataScannerViewController` (VisionKit: mã + chữ, bắt liên tục); chứng từ: `VNDocumentCameraViewController`; tự dựng: `AVCaptureMetadataOutput`.
- Android: CameraX `ImageAnalysis` + ML Kit Barcode Scanning; quét nhanh không quyền: `GmsBarcodeScanning`; chứng từ: ML Kit Document Scanner (`GmsDocumentScanning`).
- Flutter: `mobile_scanner`; chứng từ: plugin gọi máy quét tài liệu hệ thống.
- SwiftUI: bọc `DataScannerViewController` qua `UIViewControllerRepresentable`.
- Compose: CameraX `PreviewView` (qua `AndroidView`) + ML Kit `BarcodeScanner`.
- React Native: `react-native-vision-camera` (`useCodeScanner`) / `expo-camera` (`CameraView`, `onBarcodeScanned`).

### Nên / không nên
- Nên: quét mã tự bắt, không bắt bấm chụp.
- Nên: chế độ liên tục cho việc nhiều mã.
- Không: báo trúng chỉ bằng tiếng bíp.
- Không: chặn luồng khi bị từ chối quyền — luôn còn "Nhập mã".
- Không: hỏi xác nhận sau mỗi mã khi kiểm kê.

### Học từ app thật
Camera toàn màn tối + ✕ tròn + băng gợi ý: QR Reader, Popl, Sortly, Under My Roof. Khung theo loại mã (QR / vạch / chứng từ): QR Reader, Popl. Gõ mã qua hộp thoại Huỷ | Xong: QR Reader. Ô đếm khay quét liên tục: Under My Roof. Cài đặt rung / tiếng khi trúng: Sortly. Chụp chứng từ → xem lại → trường "Tự động" 3/3 (Expensify, Dext, Popl). Chưa thấy: thẻ kết quả nổi, cảnh báo trùng, mã không có trong danh mục.
