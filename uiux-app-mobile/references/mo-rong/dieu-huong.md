# Lõi mở rộng — Điều hướng (7 thẻ)

Nhóm tab cuộn, đổi ngữ cảnh, mở gập, thao tác nhanh, chọn nhiều, chuyển chỗ, bản đồ: ScrollTabs · ContextSwitcher · Accordion · QuickActions · BulkActionBar · MoveToSheet · MapSheet. Mục lục, luật tầng và vòng đời: `../thanh-phan-mo-rong.md`; "QĐ n" = `nghien-cuu/_quyet-dinh-gop.md`.

## ScrollTabs

Hàng tab chữ cuộn ngang, gạch chân mục đang chọn; dính dưới thanh trên khi cuộn.

Trạng thái chuẩn: Thử

### Khi dùng
- **Đổi tập dữ liệu, ≥ 5 mục:** ngành hàng dưới ô tìm; loại chứng từ (Hoá đơn · Báo giá · Ghi có · Phiếu giao · Đơn mua); báo cáo theo đối tượng; danh sách thị trường.
- **Neo mục trong trang dài**, kể cả < 5 mục: danh mục thực đơn; chi tiết sản phẩm "Sản phẩm · Đánh giá · Gợi ý". Chạm → cuộn tới mục; cuộn trang → mục chọn tự đổi.
- **2–4 tab nội dung KHÁC nhau** dưới đầu trang / video dính đầu: "Bài học · Bản chữ · Tài liệu", "Bài học · Dự án · Thảo luận". Hàng cao 44–48 như mọi ScrollTabs.
- Khác SegmentedControl: SegmentedControl cho ≤ 4 cách xem **cùng dữ liệu** (hoặc phạm vi của cùng danh sách), đổi tại chỗ. ScrollTabs khi ≥ 5 mục, khi neo mục, hoặc khi mỗi tab là một loại nội dung khác.
- Không: điều hướng giữa khu vực app (TabBar). Lọc chọn nhiều (Chip). Chọn kỳ biểu đồ (hàng kỳ của PriceChart, PeriodPicker).

### Giải phẫu và số đo
1. Hàng cao 44–48. Chữ 15 (13–15 khi nhiều mục). Đệm ngang mỗi mục 12; mỗi mục rộng ≥ 44.
2. Lề trái 16. Cuộn tới mép phải; mục cuối bị cắt để lộ còn nữa.
3. **Đang chọn (QĐ 1):** chữ 600 `ink` + gạch chân 2–3 `ink` dài bằng chữ, sát đáy hàng (gói được chọn `accent`). Mục khác 400 `ink-2`. Không viên nền (dễ nhầm Chip lọc).
4. Đáy hàng: kẻ `sep` toàn ngang.
5. Số đếm (tuỳ chọn): sau chữ, 13 `muted` chữ số đều ("Chưa thu 3"). Số "cần xử lý" theo SegmentedControl (chip `danger-tint`).
6. **Dính:** cuộn qua thì hàng dính ngay dưới thanh trên (thanh trên thu gọn). Nền `canvas` đặc hoặc mép cuộn (QĐ 16); chữ nội dung không lộ dưới tab.
7. Tuỳ chọn: ≡ 44 bên trái mở sheet danh sách mục, khi > 12 mục (số chưa kiểm — đề xuất).

### Trạng thái
- Chạm mục sát mép: hàng tự cuộn để mục chọn hiện đủ.
- Kiểu neo: mục chọn đổi khi đầu nhóm chạm mép dưới hàng tab. Chạm mục → cuộn mượt `dur-base`; Giảm chuyển động → nhảy ngay.
- Kiểu đổi tập: nội dung đổi tại chỗ; Android cho vuốt ngang nội dung giữa tab (M3); mục rỗng → EmptyState của mục đó.
- Quay lại màn: giữ mục đang chọn và vị trí cuộn của hàng.
- Đang tải: hàng tab hiện ngay; chỉ nội dung có khung xương.

### Trợ năng
- Vai trò tab list / tab, trạng thái "đã chọn"; đọc kèm vị trí và số: "Chưa thu, 3, tab, 2 trên 6".
- Mục chọn khác bằng gạch chân + độ đậm, không chỉ màu. Gạch chân ≥ 3:1 (QĐ 19).
- Cỡ chữ trợ năng lớn: hàng cao theo chữ, vẫn cuộn ngang; không thu chữ, không cắt tên mục.
- Vuốt nội dung có lối một chạm: chính hàng tab (QĐ 20).

### Nền tảng
- iOS: không có sẵn — `UICollectionView` cuộn ngang tự dựng + vạch chọn; neo bằng `scrollToItem(at:at:animated:)`. Segmented hệ thống chỉ ≤ 5 đoạn.
- Android: `TabLayout` (`tabMode="scrollable"`) + `ViewPager2`; neo: `RecyclerView.smoothScrollToPosition`.
- Flutter: `TabBar(isScrollable: true, tabAlignment: TabAlignment.start)`; dính: `SliverPersistentHeader(pinned: true)`; neo: `Scrollable.ensureVisible`.
- SwiftUI: `ScrollView(.horizontal)` + `ScrollViewReader`; dính: `LazyVStack(pinnedViews: [.sectionHeaders])`.
- Compose: `PrimaryScrollableTabRow` + `HorizontalPager`; dính: `stickyHeader` trong `LazyColumn`; neo: `animateScrollToItem`.
- React Native: `react-native-tab-view` (`TabBar scrollEnabled`); neo: `SectionList` + `scrollToLocation`.

### Nên / không nên
- Nên: nhãn 1–2 từ, danh từ.
- Nên: có lối "Tất cả danh mục" hoặc ≡ khi mục dài hơn khung.
- Không: viên nền đặc cho mục chọn.
- Không: hai hàng tab chồng nhau; hàng tab + SegmentedControl cùng lọc một danh sách.
- Không: tab là hành động ("+ Thêm").

### Học từ app thật
Tab danh mục cuộn ngang dính đầu thực đơn 3/3 app giao đồ: gạch chân 2–3 (Wolt, Uber), chữ đậm (Bolt); Uber thêm ≡ mở danh sách mục. Tab ngành hàng dưới ô tìm (SHEIN, TikTok Shop). Tab neo dính "Sản phẩm · Đánh giá · Gợi ý" (SHEIN). Loại chứng từ cuộn ngang gạch chân (Bookipi); báo cáo theo đối tượng gạch chân (app hoá đơn). Danh sách coin: tab chữ lọc cuộn ngang (mẫu fintech). HIG: segmented ≤ 5 đoạn. M3: tab gắn dưới thanh trên, vuốt ngang được, thay segmented trên Android.

## ContextSwitcher

Đổi công ty, tài khoản, không gian làm việc — ngữ cảnh mà dữ liệu cả app phụ thuộc.

Trạng thái chuẩn: Thử

### Khi dùng
- Người dùng thuộc ≥ 2 công ty, chi nhánh, ví, tài khoản tiền tệ, hồ sơ (người mua / người bán).
- Một ngữ cảnh → ẩn ▾, chỉ hiện tên hoặc không hiện.
- Không: lọc dữ liệu trong một màn (kho, kỳ) → Chip / FilterSheet / PeriodPicker. Đăng nhập tài khoản khác hẳn → Cài đặt › Tài khoản (chưa kiểm — đề xuất).

### Giải phẫu và số đo
1. Lối vào: tiêu đề màn gốc tab = tên ngữ cảnh + ▾ (`screen-title`, trái), hoặc dòng phụ 12 dưới tiêu đề ("Chi phí · Công ty A ▾"). Vùng chạm cả cụm ≥ 44. Tên dài xuống 2 dòng, không cắt.
2. Sheet "Chọn công ty": dòng 60 = ô chữ cái / logo vuông 36 bo `radius-control` nền `fill` · tên `row-title` · vai trò `row-sub` ("Chủ sở hữu") · nhãn "Mặc định". Đang dùng: ✓ `accent` phải.
3. ≥ 8 ngữ cảnh: ô tìm đầu sheet (chưa kiểm — đề xuất).
4. Cuối sheet: "Thêm công ty" / "Tham gia bằng mã" chữ `accent`.

### Trạng thái
- Chuyển: sheet đóng, thanh trên đổi tên ngay, thân hiện khung xương tới khi dữ liệu mới về. Tên mới trên thanh là phản hồi; không cần toast.
- Có nháp chưa lưu ở ngữ cảnh cũ: tự lưu nháp theo ngữ cảnh; không tự lưu được → hỏi theo QĐ 6 trước khi đổi.
- Có tin mới ở ngữ cảnh khác: chấm `notify-dot` trên dòng đó trong sheet; chạm thông báo tự chuyển đúng ngữ cảnh (chưa kiểm — đề xuất).
- Lỗi (mất quyền): ở lại ngữ cảnh cũ + câu lý do.

### Trợ năng
- Lối vào đọc: "Công ty A, đổi công ty, nút".
- Sau khi đổi: báo lịch sự "Đã chuyển sang Công ty B".
- Ô chữ cái ẩn khỏi trình đọc (tên đã đọc).

### Nền tảng
- iOS: `UIButton` + `menu` (`showsMenuAsPrimaryAction`) khi ≤ 5 mục; nhiều hơn → `UISheetPresentationController`.
- Android: `BottomSheetDialogFragment` / `PopupMenu`.
- Flutter: `showModalBottomSheet` + `ListTile` (`trailing: Icon(Icons.check)`).
- SwiftUI: `Menu` (≤ 5) hoặc `.sheet` + `List` + `.presentationDetents([.medium, .large])`.
- Compose: `ModalBottomSheet` + `ListItem`; `DropdownMenu` khi ≤ 5.
- React Native: `@gorhom/bottom-sheet` / `@react-native-menu/menu`.

### Nên / không nên
- Nên: ngữ cảnh hiện ở đầu màn gốc mọi tab chịu ảnh hưởng.
- Nên: nhớ ngữ cảnh lần cuối khi mở lại app.
- Không: đổi ngữ cảnh mà thanh trên không đổi tên.
- Không: giấu lối đổi trong Cài đặt khi người dùng đổi hằng ngày.

### Học từ app thật
Đổi công ty ở đầu trang 3/5 app nhiều công ty: tiêu đề ▾ (Billdu), dòng phụ dưới tiêu đề (Dext), tên công ty trái đầu Trang chủ (Wave). Lựa chọn khác: tab riêng (Expensify), dòng "Đổi đăng nhập" trong Thêm (Dext). Sheet công ty có logo chữ vuông + "Mặc định" + vai trò: gói ERP. Ví nhiều tiền tệ: danh sách (Wise); chạm số dư để đổi tiền tệ chưa thấy. Hồ sơ người mua / người bán: chưa kiểm.

## Accordion

Khối thu gọn / mở ra tại chỗ cho nội dung phụ dài: chương học, thông số, câu hỏi thường gặp, trường tuỳ chọn.

Trạng thái chuẩn: Thử

### Khi dùng
- Nhiều phần cùng cấp, người dùng chỉ cần vài phần: giáo trình nhiều chương, thông số / mô tả sản phẩm, chính sách, câu hỏi thường gặp, nhóm trường tuỳ chọn của form ("Thêm chi tiết"), bước đã xong của thanh toán gấp (thu thành tóm tắt sửa được).
- Không: nội dung cần ngay (để mở sẵn). Sửa một dòng dữ liệu (đẩy màn hoặc sheet). Điều hướng nhiều cấp (danh sách đẩy). Accordion lồng accordion. Chỉ 2–3 phần ngắn (mở hết).

### Giải phẫu và số đo
1. Đầu mục cao ≥ 52 (`size-row`), cả dòng bấm được: tên `row-title` trái + tóm tắt `row-sub` ("12 bài · 1 giờ 20 phút", "3/12 xong") + ⌄ 20 `muted` phải, xoay 180° khi mở `dur-base`. Có tiến độ: thanh mini 48 × 4 cạnh tên.
2. Thân: dòng con (LessonRow, dòng thông số 2 cột) theo số đo GroupList.
3. Đầu khối có tóm tắt toàn bộ ("30 chương · 265 bài · 31 giờ 12 phút").
4. Mở sẵn mục đầu (hoặc mục đang học). Hơn 5 mục → hiện 5 + "24 chương nữa".
5. Trong nhóm `card`: kẻ `sep` giữa các đầu mục.

### Trạng thái
Đóng · mở · đang tải (khung xương trong thân) · trống ("Chưa có bài"). Cho mở nhiều mục cùng lúc, không tự đóng mục khác (chưa kiểm — đề xuất). Giữ trạng thái mở khi quay lại màn. Mở mục gần đáy: cuộn để đầu mục còn thấy.

### Trợ năng
- Đầu mục là nút có trạng thái "đã mở / đã thu gọn"; tên mục là heading.
- ⌄ không đọc riêng.
- Giảm chuyển động: mở / đóng tức thì, không trượt.

### Nền tảng
- iOS: `UICollectionLayoutListConfiguration` + `UICellAccessory.outlineDisclosure()`.
- Android: tự dựng (Material không có accordion riêng).
- Flutter: `ExpansionTile` / `ExpansionPanelList`.
- SwiftUI: `DisclosureGroup` / `Section(isExpanded:)`.
- Compose: tự dựng `Column` + `AnimatedVisibility` + `Modifier.semantics { stateDescription = … }`.
- React Native: tự dựng `Pressable` + `accessibilityState={{ expanded }}` + Reanimated layout.

### Nên / không nên
- Nên: tóm tắt trong đầu mục, không phải mở mới biết.
- Nên: mục đầu mở sẵn.
- Không: giấu thông tin quyết định mua (giá, phí, chính sách huỷ) trong mục thu gọn.
- Không: accordion để sửa dữ liệu dòng.

### Học từ app thật
Chương accordion, mở sẵn chương 1, "N chương nữa" sau 5: 2/2 app LMS có chương (Udemy; Babbel có thanh tiến độ mini). Mô tả / thông số sản phẩm gập: Walmart (Etsy dùng sheet toàn màn thay). "Thêm tuỳ chọn" thu gọn trong form đăng bán: Facebook Marketplace. Baymard: thanh toán gấp phải thu bước xong thành tóm tắt sửa được (72% site sai). NN/g: không mở rộng tại chỗ để sửa dòng.

## QuickActions

Hàng 3–4 việc hay làm — nút tròn icon + nhãn — ngay dưới đầu đối tượng.

Trạng thái chuẩn: Thử

### Khi dùng
- Dưới số dư ví (Gửi · Nhận · Đổi · Thêm); dưới đầu chứng từ (Gửi · In · Chuyển hoá đơn · Thêm); trong sheet theo dõi (Gọi · Nhắn · Chia sẻ); dưới đầu hồ sơ khách (Gọi · Nhắn · Ghi chú).
- Không: chỉ một việc chính (nút chính ở khay / trong đầu). Điều hướng giữa khu vực (TabBar). Lưới ứng dụng (AppTile). Tạo mới chung (Fab). Hơn 4 việc ngang hàng → mục 4 là "Thêm", mở ActionMenu.

### Giải phẫu và số đo
- 3–4 mục chia đều bề ngang (lề 16), khe ≥ 8.
- Mỗi mục: nút tròn 48–56, icon 22; nhãn `micro` `ink-2` dưới, cách 8, 1–2 từ, không cắt.
- Màu: nền `accent-tint`, icon `accent-ink` (bậc phụ — không thêm nút đặc cạnh nút chính, QĐ 2). Việc phá huỷ (Huỷ chuyến): nền `fill`, icon `danger-ink`, nhãn ghi rõ.
- Biến thể viên: cao 36, icon 16 + chữ 14, cuộn ngang; chỉ khi ≥ 5 việc ngang hàng (chưa kiểm — đề xuất).
- App dùng khi di chuyển (giao hàng, hiện trường): nút 56, khe ≥ 12 (QĐ 11).

### Trạng thái
- Chưa đủ điều kiện (chưa xác minh, chưa có tài khoản): vẫn hiện; chạm mở lời giải thích + việc cần làm (QĐ 17). Không có quyền: ẩn.
- Nhấn: co 0.97 `dur-fast`.
- Đang chạy (đang gọi): icon + nhãn đổi "Đang gọi" (chưa kiểm — đề xuất).

### Trợ năng
- Nhãn đọc = nhãn hiển thị ("Gửi tiền"); icon không đọc riêng.
- Cỡ chữ trợ năng lớn: xếp 2 × 2, không thu nhãn.
- Vùng chạm ≥ 44 / 48.

### Nền tảng
- iOS: `UIButton.Configuration.tinted()` + `imagePlacement = .top`.
- Android: `MaterialButton` kiểu tonal + `iconGravity = top`.
- Flutter: `IconButton.filledTonal` + `Text` trong `Column`.
- SwiftUI: `Button` + `Label` + kiểu nhãn dọc tự dựng + `.buttonStyle(.bordered)`.
- Compose: `FilledTonalIconButton` + `Text` trong `Column`.
- React Native: `Pressable` + `accessibilityRole="button"`.

### Nên / không nên
- Nên: thứ tự cố định theo tần suất, giống nhau ở các màn cùng loại.
- Nên: mục cuối "Thêm" khi nhiều hơn 4 việc.
- Không: nút đặc màu nhấn trong hàng (tranh với nút chính).
- Không: chỉ icon không nhãn.

### Học từ app thật
Hàng hành động nhanh dưới số dư 10/12 app ví / ngân hàng trong mẫu fintech: nút tròn có nhãn 6, viên cuộn ngang 4. Thứ tự quen: Gửi · Nhận · Đổi · Thêm. Mục chưa xác minh vẫn hiện, chạm giải thích: mẫu fintech. Hàng 4 ô icon + nhãn dưới đầu chứng từ: Joist. Liên hệ người giao: hàng tròn 56 + nhãn (Yango); "Sửa điểm đón · Huỷ chuyến" tròn 56 xám (Bolt). HIG: menu kiểu vừa 3 icon + nhãn cho việc hay dùng.

## BulkActionBar

Chế độ chọn nhiều + thanh hành động hàng loạt thay chỗ thanh tab.

Trạng thái chuẩn: Thử

### Khi dùng
- Danh sách ≥ 5 mục cùng loại, việc lặp trên nhiều mục: duyệt / từ chối phiếu, chuyển kho, xuất, đánh dấu đã đọc, lưu trữ, gán người, xoá.
- Không: danh sách < 5 mục. Việc cần giá trị riêng từng mục (mở từng phiếu). Chọn món trong giỏ nhiều shop để thanh toán (CartLine của ecom).

### Giải phẫu và số đo
1. Vào: nút chữ "Chọn" trên thanh trên, mục "Chọn mục" trong ⋯, hoặc nhấn giữ một dòng (Android; iOS: nhấn giữ mở menu ngữ cảnh có "Chọn").
2. Thanh trên đổi: trái "Huỷ" · giữa "Đã chọn 3" (+ "· 12.500.000đ" khi mục có tiền) · phải "Chọn tất cả" (đã chọn hết → "Bỏ chọn hết"). Android: ✕ thay "Huỷ", cùng thứ tự.
3. Dòng: ô tròn 24 bên trái, vùng chạm cả dòng. Chưa chọn: viền `field-edge`; đã chọn: nền `accent` + ✓ `on-accent`. Vuốt dòng và nút trong dòng tắt.
4. Thanh đáy thay chỗ thanh tab: nền `glass` (token cho phép thanh chọn nhiều), cao như thanh tab + vùng an toàn. 2–4 việc icon + nhãn 12; tối đa một việc chính; việc phá huỷ chữ `danger-ink`; thêm → ⋯. Ẩn Fab khi đang chọn.
5. Đệm đáy danh sách = cao thanh đáy + vùng an toàn + 24 (lớp nổi không che dòng cuối).

### Trạng thái
- 0 mục: thanh đáy vẫn hiện, các việc khoá (độ đục 40%).
- Có mục không áp được việc (đã duyệt rồi): vẫn bấm được; kết quả nói "Đã duyệt 3 · Bỏ qua 2 phiếu đã duyệt" (chưa kiểm — đề xuất).
- Xác nhận theo mức hệ quả (QĐ 4): thấp (đánh dấu, lưu trữ) → làm ngay + toast "Đã lưu trữ 5 · Hoàn tác", ở lại tới khi bấm (QĐ 5); vừa (nhiều mục có tiền, duyệt) → hộp thoại một lần nêu số mục + tổng tiền "Duyệt 3 đề nghị · 12.500.000đ", duyệt cấp trung gian thêm toast Hoàn tác sau đó (`16-mau.md` §1); cao (xoá vĩnh viễn) → gõ để xác nhận.
- Xong: thoát chế độ chọn, thanh tab trở lại. Android Back thoát chế độ chọn trước.

### Trợ năng
- Dòng đọc "Đã chọn" / "Chưa chọn"; vào / ra chế độ chọn và số mục báo lịch sự ("3 mục đã chọn").
- Nhấn giữ không là lối duy nhất: luôn có "Chọn" trên thanh trên hoặc trong ⋯.
- Ô chọn ≥ 3:1 cả khi chưa chọn.

### Nền tảng
- iOS: `UITableView` / `UICollectionView` `allowsMultipleSelectionDuringEditing` + `isEditing` + `UIToolbar`.
- Android: `ActionMode` (thanh ngữ cảnh) + `androidx.recyclerview.selection`.
- Flutter: trạng thái chọn tự dựng + ô tròn / `Checkbox` + `BottomAppBar`.
- SwiftUI: `List(selection:)` + `EditButton` + `.toolbar { ToolbarItemGroup(placement: .bottomBar) }`.
- Compose: trạng thái chọn tự dựng + `Modifier.combinedClickable(onLongClick:)` + `BottomAppBar`.
- React Native: trạng thái chọn trong `FlatList` + thanh đáy tự dựng.

### Nên / không nên
- Nên: đếm + tổng tiền ở đầu khi mục có tiền.
- Nên: kết quả nói rõ số thành công / bỏ qua.
- Không: thanh hành động và thanh tab cùng hiện.
- Không: hộp thoại cho việc nhẹ đảo được.
- Không: giữ vuốt dòng khi đang chọn.

### Học từ app thật
Thao tác hàng loạt qua "Chọn" 4/11 app ERP (Sortly, Under My Roof, Dext, Hours Tracker); đầu đổi thành "Bỏ chọn hết · n mục · tổng tiền · Huỷ"; thanh đáy xám khi 0 mục. Carbon: thanh hành động thay chỗ thanh tab, tắt hành động từng dòng. NN/g: kết quả hàng loạt có hoàn tác. HIG: chọn nhiều qua chế độ Sửa. SAP: nhiều khách không muốn duyệt hàng loạt → nên là tuỳ chọn cấu hình.

## MoveToSheet

Sheet "Chuyển tới…": chọn đích bằng chạm thay kéo thả. Lối một chạm bắt buộc cho mọi kéo thả (WCAG 2.5.7, QĐ 20).

Trạng thái chuẩn: Thử

### Khi dùng
- **Bắt buộc** ở mọi nơi có kéo thả: thẻ giữa cột Kanban, việc giữa danh sách / dự án, tệp giữa thư mục, hàng giữa vị trí kho, sắp lại thứ tự dòng.
- Cũng dùng khi không có kéo thả mà cần đổi chỗ đối tượng.
- Đích chỉ một cấp và ít (cột trong cùng bảng, ≤ 7) → mục "Chuyển sang <cột>" ngay trong ActionMenu là đủ. MoveToSheet khi đích ≥ 2 cấp hoặc cần chọn vị trí.
- Không: đổi một thuộc tính không phải chỗ (ưu tiên, nhãn) → chip / menu.

### Giải phẫu và số đo
1. Lối vào: ⋯ trên thẻ / dòng / chi tiết → "Chuyển tới…"; BulkActionBar "Chuyển"; menu nhấn giữ có cùng mục.
2. Sheet vừa → lớn. ✕ trái · "Chuyển tới" giữa · "Lưu" phải, xám khi chưa đủ đích (QĐ 8).
3. Dòng nói đối tượng 13 `muted`: "3 việc đã chọn" hoặc tên thẻ.
4. Phân đoạn phạm vi (tuỳ chọn): Hộp vào | Bảng.
5. Dòng chọn phụ thuộc nhau, nhãn trái · giá trị phải ›: Không gian › · Danh sách ("Chọn bảng trước", khoá tới khi chọn dòng trên) · Vị trí. Chạm dòng → thay nội dung sheet bằng danh sách có ✓ (+ ô tìm khi > 15 mục), ‹ để quay lại. Không mở sheet thứ hai.
6. Vị trí: Đầu danh sách · Cuối danh sách (mặc định); chữ phụ 12 nói kết quả: "Thẻ thêm vào cuối danh sách".
7. Đích gần đây: 3 đích dùng gần nhất ở đầu sheet, chạm = chuyển ngay (chưa kiểm — đề xuất).
8. Sắp thứ tự trong cùng danh sách: không cần sheet — menu "Lên đầu · Lên 1 · Xuống 1 · Xuống cuối", hoặc nút ↑ ↓ ở chế độ sắp xếp.

### Trạng thái
- Chưa đủ đích: "Lưu" khoá; dòng còn thiếu ghi rõ.
- Đích không cho: không có quyền → ẩn; chưa đủ điều kiện (cột đầy) → hiện mờ + lý do (QĐ 17).
- Đã chuyển: sheet đóng, mục rời chỗ cũ ngay; toast "Đã chuyển tới <đích> · Hoàn tác" (QĐ 4 mức thấp, QĐ 5).
- Chuyển nhiều: một toast "Đã chuyển 3 việc · Hoàn tác".
- Lỗi: mục về chỗ cũ; toast lỗi không tự ẩn.
- Ngoại tuyến: chuyển tại máy, đồng bộ sau (`16-mau.md`, ngoại tuyến & đồng bộ).

### Trợ năng
- "Chuyển tới…" có trong menu và trong hành động trợ năng của từng mục.
- Dòng khoá đọc lý do: "Danh sách, chọn bảng trước".
- Sau khi chuyển: chuyển sang danh sách khác → focus về mục kế ở chỗ cũ và báo "Đã chuyển tới Đang làm"; đổi thứ tự trong cùng danh sách (↑/↓) → **giữ focus trên mục vừa dời** và báo vị trí mới ("Đã chuyển lên vị trí 2 trên 8"); khi bật Giảm chuyển động → đổi chỗ tức thì, không trượt các mục lân cận.
- Kéo thả (khi có): nhấn giữ + rung nhẹ, kích khi nhấc tay (QĐ 20).

### Nền tảng
- iOS: `UIMenu` mục "Chuyển tới…" + `UISheetPresentationController`; kéo `UICollectionViewDragDelegate` / `DropDelegate`; `UIAccessibilityCustomAction`.
- Android: `PopupMenu` + `BottomSheetDialogFragment`; kéo `ItemTouchHelper`; `AccessibilityActionCompat`.
- Flutter: `MenuAnchor` + `showModalBottomSheet` (`Navigator` lồng trong sheet); kéo `ReorderableListView` / `LongPressDraggable`; `Semantics(customSemanticsActions:)`.
- SwiftUI: `.contextMenu` + `.sheet` chứa `NavigationStack`; kéo `.draggable` / `.dropDestination`, `.onMove`; `.accessibilityAction(named:)`.
- Compose: `DropdownMenu` + `ModalBottomSheet`; kéo `Modifier.dragAndDropSource` / `dragAndDropTarget`; `CustomAccessibilityAction`.
- React Native: menu + `@gorhom/bottom-sheet`; kéo `react-native-draggable-flatlist`; `accessibilityActions`.

### Nên / không nên
- Nên: mọi màn có kéo thả đều có mục "Chuyển tới…".
- Nên: hoàn tác thay hộp thoại xác nhận.
- Không: kéo thả (hay lắc, vuốt) là lối duy nhất.
- Không: mở sheet thứ hai để chọn danh sách.

### Học từ app thật
"Chuyển tới…" có lối không kéo: 5/5 app việc (Trello "Chọn vị trí", Notion "Move to", Evernote, Tasks, TickTick tên danh sách ⌃ đầu chi tiết). Trello: ✕ · "Chọn vị trí" · Lưu; dòng Bảng › · Danh sách: Chọn bảng · Vị trí: thẻ thêm vào cuối. Trung vị 3 chạm. Kéo thẻ giữa cột Kanban: chưa thấy ảnh. Mẫu xấu: "Lắc để xoá việc đã xong" là lối duy nhất (Any.do).

## MapSheet

Bản đồ tràn màn + sheet đáy ba nấc đổi nội dung theo bước + nút nổi + ghim giữa.

Trạng thái chuẩn: Thử

### Khi dùng
- Màn có bản đồ sống: gọi xe, theo dõi đơn / chuyến, chọn điểm đón / địa chỉ giao, tìm chỗ ở theo vùng, giao hàng / hiện trường, chấm công theo vị trí (chưa kiểm).
- Không: bản đồ chỉ minh hoạ địa chỉ → thẻ bản đồ tĩnh cao 124–245 trong trang, chạm mở app bản đồ.

### Giải phẫu và số đo
1. Bản đồ tràn màn, kể cả dưới thanh trạng thái. Ở nấc giữa chừa ≥ 200 bản đồ thấy được.
2. Sheet: bo trên `radius-sheet` (mẫu đo 16–24 — chưa kiểm số nào), nền `sheet` đặc, tay nắm 36 × 5 cách đỉnh 8, lề 16. Khối trong sheet là thẻ `card`.
3. Nấc, đo trên 844:

| Nấc | Phần sheet thấy | Dùng |
|---|---|---|
| Thấp | 180–300 (22–35%) | ô "Đi đâu?", hoặc trạng thái + tiến độ + hàng nút |
| Giữa | 430–610 (50–72%) | 3–4 lựa chọn; thẻ tài xế + liên hệ |
| Cao | đỉnh y 40–150 (82–95%) | danh sách dài, chi tiết chuyến |

Theo dõi giao đồ: 2 nấc (thấp + cao) là đủ. Phủ tối bản đồ ở nấc cao: lựa chọn.
4. Nút nổi tròn 40–48 (kính hoặc `card` + `shadow-raised`; icon 20–24 `ink`): ‹ / ✕ / hồ sơ trái trên, lề 12–16, dưới vùng an toàn 12. Về vị trí tôi: phải, ngay trên mép sheet 8–12, đi theo sheet. Ẩn nút nổi ở nấc cao (chưa kiểm — đề xuất).
5. Ghim giữa (chọn vị trí): cố định giữa vùng bản đồ thấy được (trên sheet, không phải giữa màn). Kéo bản đồ → ghim nhấc lên; thả → địa chỉ trong sheet cập nhật. Nhãn ghim: viên `ink` chữ `canvas`, 2 dòng 11 + 17/700 ("Đón · 12 phút").
6. Khay đáy (nút chính) sống trong sheet, không cuộn theo danh sách. Nút chính không nổi trên bản đồ.
7. Sheet đổi nội dung theo bước trên cùng một bản đồ. Chỉ bước gõ tuyến / địa chỉ là modal toàn màn.

### Trạng thái
- Chưa có quyền vị trí / chưa chính xác: viên nổi "Vị trí chính xác: Tắt ›" hoặc thẻ trong sheet; không chặn việc.
- Đang tìm (tài xế, người giao): mốc nhịp nhẹ + "Đang tìm…"; tắt nhịp khi Giảm chuyển động.
- Bản đồ không tải được: nền `fill`, sheet vẫn dùng được, ô địa chỉ vẫn gõ được (chưa kiểm — đề xuất).
- MapSheet là lớp nền, không đóng được; kéo bản đồ tự do 2 chiều (không khoá trục 1D, phóng theo tâm chụm, chặn rò cuộn để không kéo nhầm Back hệ thống); chồng lên chỉ một sheet modal mỗi lúc (chọn phương thức trả tiền) (chưa kiểm — đề xuất).

### Trợ năng
- Mọi thông tin trên bản đồ (ETA, tuyến, điểm đón) cũng có bằng chữ trong sheet.
- Kéo ghim có lối gõ địa chỉ. Kéo sheet có lối chạm: tay nắm là nút chuyển nấc, nhãn "Mở rộng" / "Thu gọn" (QĐ 20).
- Phóng bản đồ có lối một chạm: chạm đúp hoặc nút + − (chưa kiểm — đề xuất).
- Thứ tự đọc: sheet trước, bản đồ sau.
- Nút nổi và nhãn ghim ≥ 3:1 trên mọi nền bản đồ.

### Nền tảng
- iOS: `MKMapView` + `UISheetPresentationController` (`detents` `.custom`, `largestUndimmedDetentIdentifier` để bản đồ vẫn chạm được).
- Android: Google Maps `MapView` / `SupportMapFragment` + `BottomSheetBehavior` (`STATE_COLLAPSED` · `STATE_HALF_EXPANDED` · `STATE_EXPANDED`).
- Flutter: `google_maps_flutter` / `flutter_map` + `DraggableScrollableSheet(snap: true, snapSizes:)`.
- SwiftUI: `Map` (MapKit) + `.sheet` + `.presentationDetents([.height(…), .medium, .large])` + `.presentationBackgroundInteraction(.enabled(upThrough: .medium))` + `.interactiveDismissDisabled()`.
- Compose: maps-compose `GoogleMap` + `BottomSheetScaffold(sheetPeekHeight:)`; nấc giữa tự dựng bằng `AnchoredDraggableState`.
- React Native: `react-native-maps` + `@gorhom/bottom-sheet` (`snapPoints`).

### Nên / không nên
- Nên: ghim giữa + "Kéo bản đồ để dời" khi chọn vị trí.
- Nên: một luồng trên một bản đồ; sheet đổi nội dung.
- Không: nút hành động chính nổi trên bản đồ.
- Không: sheet che hết bản đồ ở nấc giữa.
- Không: chặn việc khi chưa có vị trí chính xác.

### Học từ app thật
Một bản đồ, sheet đổi theo bước 3/3 (Uber, Bolt, Lyft). Ghim cố định giữa 4/4 (Bolt, Uber, Lyft, foodpanda). ‹ / ✕ tròn trái trên 5/5; về vị trí tôi trên mép sheet bên phải 5/5. Sheet 3 nấc 3/3 app gọi xe. Phủ mờ bản đồ ở nấc cao: Bolt 1/3. Sheet nổi bo 4 góc lề 8: Lyft. Thẻ trạng thái nổi trên bản đồ phía trên sheet: Bolt Food. Ghim giá trên bản đồ lưu trú: Airbnb, Booking. Chưa có app Việt Nam trong mẫu.
