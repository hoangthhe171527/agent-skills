# Thành phần cơ bản — Điều hướng (8 thẻ)

Đầu trang, thanh đáy, tìm, lọc, chọn cách xem và kỳ: TopBar · TabBar · BottomDock · SearchBar · SearchScreen · FilterSheet · SegmentedControl · PeriodPicker. Mục lục, ánh xạ widget và vòng đời: `../thanh-phan-37.md`; "QĐ n" / "#n" = `nghien-cuu/_quyet-dinh-gop.md`.

## TopBar

Đầu trang: tiêu đề lớn canh trái ở màn gốc của tab, ‹ + tiêu đề giữa ở màn con. Trong suốt khi chưa cuộn; có nền (kính hoặc đặc) + kẻ mảnh khi đã cuộn.

### Khi dùng
- **Màn gốc tab:** tiêu đề `screen-title` canh trái; phải tối đa 2 nút icon (chuông, avatar); thêm nữa → "…".
- **Màn con:** ‹ trơn trái (ô tròn 40–44 chỉ khi nổi trên ảnh / bản đồ / video) · tiêu đề 17 đậm vừa giữa, < 15 ký tự (+ dòng phụ 12 như mã đơn) · phải 1 icon hoặc chữ hành động. Gói cho phép tiêu đề lớn ở màn con → `screen-title`, thu về 17 khi cuộn.
- **Modal toàn màn:** ✕ trái · tiêu đề · "Lưu" chữ phải (form ngắn ≤ 5 trường: mờ khi chưa hợp lệ; form dài: không khoá, bấm thì chỉ lỗi đầu tiên).

### Giải phẫu và số đo
Cao 44 (màn con) / 48–52 (màn gốc), lề `space-16`, vùng chạm icon 44, icon 22. Tiêu đề lớn thu về tiêu đề nhỏ khi cuộn qua 1 lần chiều cao của nó. Khối đầu tiên của thân cách thanh ≥ 12.
Màn con: ‹ trơn `accent` nét ~2.4 (không vòng nền khi trên nền phẳng) · tiêu đề giữa · cột phải luôn rộng 44 (trống hoặc 1 icon) để tiêu đề đúng giữa. Màn gốc: chuông icon trơn `ink` 44, chấm `notify-dot` 9 khi có mới.

### Trạng thái
Chưa cuộn: trong suốt, không kẻ. Đã cuộn: iOS 26+ hiệu ứng mép cuộn (không nền, không kẻ); nền tảng cũ / gói chọn: nền `glass` (hoặc `card` khi tắt kính) + kẻ `sep`; Android: nền `surface-container`, không bóng. Tiêu đề dài: thu cỡ một bậc rồi mới cắt "…" (chỉ ở thanh, không ở thân; Android dùng thanh medium / large xuống 2 dòng).

### Trợ năng
Tiêu đề là heading đầu tiên được đọc. Nút icon có nhãn ("Quay lại", "Thêm thao tác"). ‹ / ✕ ≥ 3:1 trên mọi nền.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `SliverAppBar.large` / `AppBar` / `CupertinoSliverNavigationBar` | `.navigationTitle` + `.navigationBarTitleDisplayMode(.large)` + `.toolbar` | `LargeTopAppBar` / `CenterAlignedTopAppBar` + `scrollBehavior` | native-stack `headerLargeTitle` + `headerRight` |

### Nên / không nên
- Nên: tên màn là chữ, không logo
- Nên: thao tác phụ vào "…"
- Không: câu giải thích dưới tiêu đề
- Không: nút chính của màn dữ liệu đặt trên thanh
- Không: lặp tên màn ở thanh và ở thân cùng lúc

### Học từ app thật
Mindvalley · Edit Profile; Picnic · My Life Archive; Perplexity · Artifacts (đầu trang không khung, nút tròn nổi).

## TabBar

Thanh tab đáy: 3–5 nơi người dùng quay lại hằng ngày. Hai kiểu hợp lệ: **viên thuốc nổi** và **thanh phẳng tràn ngang** — chọn một cho cả app.

### Giải phẫu và số đo
| | Viên thuốc nổi | Thanh phẳng |
|---|---|---|
| Cao | 60–66, cách mép 16–20, cách đáy 16 + vùng an toàn | iOS 49 + vùng an toàn; Android 80 (M3E 64) + insets |
| Tab chọn | iOS: icon ĐẶC + nhãn `ink` 600; không ô / viên nền (gói được chọn `accent` thay `ink`) | iOS như viên thuốc; Android: chỉ báo viên 56 × 32 sau icon 24 |
| Tab chưa chọn | icon NÉT `muted` + nhãn `muted` 500 | như viên thuốc |
| Nhãn | `tab-label` 11, ≤ 9 ký tự, không xuống dòng; chỉ icon là lựa chọn gói | bắt buộc, 10–12 (Android 12/16) |
| Nền | `glass` + `glass-edge` + `shadow-raised` | `card` + kẻ trên `sep` |
Icon 24–26; vùng chạm mỗi tab ≥ 44 × 44 (Android 48). Icon chọn / chưa chọn ≥ 3:1 với nền thanh.

### Trạng thái
Chạm tab đang mở: lần 1 cuộn lên đầu, lần 2 về gốc tab. Huy hiệu mặc định = chấm `notify-dot`; ngoại lệ có điều kiện: tab / icon giỏ hàng mang số; gói chọn oval số thì dùng oval. Android: ẩn huy hiệu khi đích đang chọn. Giảm trong suốt (hệ thống) → nền đặc. Thanh tab không ẩn khi trình đọc màn hình bật; không khoá tab khi khu vực trống. Màn con có khay đáy việc chính (mua, ghi danh, thanh toán, lưu chứng từ, duyệt) → ẩn thanh tab; màn con khác giữ (chương 01).

### Trợ năng
Mỗi tab có nhãn và trạng thái "đã chọn"; thứ tự đọc trái → phải; nhãn ẩn vẫn đọc được.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `NavigationBar` (M3) / `CupertinoTabBar`; viên thuốc: tự dựng trên `Stack` | `TabView` + `.tabItem` (iOS 26: thanh kính sẵn) | `NavigationBar` + `NavigationBarItem` | `@react-navigation/bottom-tabs` / expo-router `Tabs` + `tabBar` tuỳ biến |

### Nên / không nên
- Nên: 3–5 tab, mỗi tab một ngăn xếp riêng
- Nên: nội dung cuộn dưới thanh, mép mờ bằng gradient màu nền
- Không: 6 tab
- Không: hành động trong thanh tab — nút + nằm ngoài thanh (Fab phía trên, hoặc nút tròn riêng cạnh viên thuốc); kiểu "2 tab + nút giữa" lệch HIG
- Không: đổi tab có hiệu ứng trượt
- Không: menu nhiều mục (ngăn kéo, danh mục tính năng) dạng **2 tầng** trên điện thoại — cột nhóm hẹp + cột mục cạnh nhau. Bề ngang 390 không đủ cho hai cột, người dùng phải nhớ đang ở nhóm nào → dễ loạn.
  - Sai: cột nhóm 84 bên trái, chạm nhóm mới hiện mục ở cột phải.
  - Đúng: **một cột** — mọi mục hiện sẵn, tên nhóm thành tiêu đề mục (chữ HOA nhỏ), ô tìm khi danh sách dài; đổi ứng dụng / không gian bằng ContextSwitcher ở đầu ngăn.
  - Nguồn: người dùng Viomni chê ngăn 2 cột "khó dùng, dễ loạn" và chọn ngăn một cột (09/12/2026, `hoc-chon-loc.md` cửa "thay cách làm bị chê"). Ngưỡng hiện ô tìm: chưa chốt.

### Học từ app thật
MobiPDF, Sydney Morning Herald (viên thuốc nổi); LooseLoop (thanh phẳng); Phantom, pump.fun (viên thuốc + nút tròn riêng).

## BottomDock

Khay đáy của màn chi tiết / form: một nút chính cho việc tiếp theo trên đối tượng đang xem.

### Khi dùng
Thao tác trên đối tượng đang mở (Ghi thu, Duyệt, Gửi, Lưu form dài). Tạo mục **mới** của danh sách → `Fab`, không phải khay. Có khay việc chính → ẩn thanh tab trên màn đó.

### Giải phẫu và số đo
Đệm 10 trên / 16 ngang / vùng an toàn + 12 dưới; nút cao 50–56 full ngang, `radius-pill` hoặc `radius-control`. Nền `glass` hoặc `canvas` + kẻ `sep`. Danh sách phía trên chừa đệm = chiều cao khay + 24.

### Trạng thái
Đang gửi: vòng nhỏ trong nút, khoá nút. Có bàn phím: khay đi theo mép trên bàn phím.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `Scaffold(bottomNavigationBar: SafeArea(child: …))` | `.safeAreaInset(edge: .bottom) { … }` | `Scaffold(bottomBar = { … })` | `View` tuyệt đối + `useSafeAreaInsets()` |

### Nên / không nên
- Nên: một nút chính; thêm tối đa một nút nhẹ ("Huỷ", "Lưu nháp")
- Nên: hai lựa chọn ngang hàng (Duyệt / Từ chối, Thêm vào giỏ / Mua ngay) → hai nút cùng cỡ, chia đều, khác kiểu: nút đi tiếp luồng chính đặc bên phải, nút kia viền / xám bên trái; việc khác vào "…"
- Không: hai nút đặc cùng kiểu; nút phá huỷ (Từ chối, Huỷ đơn) đặc — dùng viền / chữ `danger-ink`
- Không: khay che dòng cuối khi chưa cuộn

## SearchBar

Ô tìm trong một danh sách: nền `fill`, không viền, kính lúp trái, nút lọc trong ô, điều kiện đang áp hiện thành viên bỏ được ngay dưới.

### Khi dùng
Danh sách > ~10 mục. Vị trí theo tần suất: tìm là việc chính của app → đáy (vùng ngón cái); lọc trong danh sách → đầu nội dung; thỉnh thoảng → icon kính lúp mở `SearchScreen`.

### Giải phẫu và số đo
Cao 38–48, bo `radius-pill` (hoặc `radius-control`), kính lúp 17–18 `muted`, gợi ý "Tìm + danh từ" ("Tìm khách, mã đơn"). Khung ô không màu nhấn (kể cả khi focus — dùng vòng `focus`). Nút lọc một thành phần chung trong ô: chưa lọc = icon `muted`; đang lọc = viên `ink` đặc + số điều kiện. Viên điều kiện dưới ô cao 30, `fill` / `ink`, ✕ từng điều kiện.

### Trạng thái
Đang gõ: ✕ xoá chữ hiện phải; kết quả lọc sau 250–350ms ngừng gõ. Quay lại màn: giữ chữ đã gõ và bộ lọc. Khi dùng kiểu kéo-để-lộ (pull-to-reveal) ô tìm ở đầu danh sách: tách ngưỡng khỏi kéo-làm-mới mạng và luôn giữ nút kính lúp một chạm thay thế (#20).

### Trợ năng
Vai trò "ô tìm kiếm"; nút lọc đọc số điều kiện đang áp ("Lọc, 2 điều kiện").

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `SearchBar` / `SearchAnchor` / `CupertinoSearchTextField` | `.searchable(text:placement:)` | `SearchBar` / `DockedSearchBar` | native-stack `headerSearchBarOptions` / `TextInput` |

### Nên / không nên
- Nên: tìm cả mã, tên, số điện thoại
- Không: ô tìm tự viền trong từng màn
- Không: có cả ô tìm tại chỗ và màn tìm riêng cho cùng một thứ

### Học từ app thật
Phantom · Home (ô tìm đáy); GolfLogix · Course Search; OKX · Asset Picker; Invoice Fly · Clients (ô tìm + lọc một hàng).

## SearchScreen

Màn tìm toàn app: ô tìm focus sẵn, tìm gần đây, kết quả nhóm theo loại.

### Giải phẫu và số đo
- Ô tìm cao 44 viên thuốc, vòng `focus`, "Huỷ" chữ phải.
- Chưa gõ: "GẦN ĐÂY" — dòng 48 (đồng hồ + chữ + ✕ xoá từng mục) + "Xoá hết".
- Đang gõ: kết quả nhóm theo loại (Khách · Đơn · Sản phẩm), tối đa 3 mỗi nhóm + "Xem tất cả"; tô phần khớp.
- Không thấy: một câu + gợi ý sửa.

### Trạng thái
Kết quả sau 250–300ms ngừng gõ; giữ bàn phím khi cuộn nhẹ.

### Trợ năng
Đọc số kết quả khi đổi ("12 kết quả").

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `SearchAnchor` / màn riêng + `TextField(autofocus: true)` | `.searchable` + `.searchSuggestions` | `SearchBar(expanded = true)` | màn riêng + `TextInput autoFocus` |

### Nên / không nên
- Không: màn tìm trống trơn khi chưa gõ

### Học từ app thật
GolfLogix · Course Search; OKX · Asset Picker.

## FilterSheet

Một sheet lọc dùng chung cho mọi danh sách: nhóm điều kiện bằng chip, nút đáy hiện số kết quả sống.

### Giải phẫu và số đo
1. Đầu: "Lọc" + "Xoá hết" chữ `accent` phải.
2. Nhóm: đầu nhóm `group-label`; lựa chọn là `Chip` cao 44, chia đều hàng (≤ 4) hoặc xuống hàng.
3. Khoảng ngày / kỳ: dòng mở `PeriodPicker`.
4. Đáy: nút chính "Xem 24 kết quả" — số cập nhật khi đổi lựa chọn.

### Trạng thái
Áp khi bấm nút đáy (nhiều nhóm / dữ liệu chậm); một nhóm một lựa chọn được áp tức thì. Kéo xuống / chạm ngoài = đóng không áp, nhưng **giữ lựa chọn dở** khi mở lại trong phiên (không xoá dữ liệu người dùng đã chọn). Đóng xong: viên lọc dưới SearchBar hiện số bộ lọc đang áp, xoá từng cái không cần mở lại. 0 kết quả: nút khoá, chữ "Không có kết quả".

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `showModalBottomSheet(showDragHandle: true, useSafeArea: true)` | `.sheet` + `.presentationDetents([.medium, .large])` | `ModalBottomSheet` | `@gorhom/bottom-sheet` / expo-router `presentation: "formSheet"` |

### Nên / không nên
- Nên: sắp xếp là một nhóm trong sheet này
- Nên: ≤ 4 nhóm; nhiều hơn → dòng có › mở màn lọc chi tiết
- Không: mỗi màn một kiểu lọc riêng
- Không: lọc áp ngay từng chạm làm danh sách phía sau nhảy

### Học từ app thật
LUDEX · Filters; Invoice Fly · Filters (Xoá hết + nhóm + Áp dụng).

## SegmentedControl

Rãnh chọn 2–4 lựa chọn ngang hàng để đổi **cách xem cùng dữ liệu** (trạng thái, phần của đối tượng), hoặc chia **phạm vi loại trừ nhau** của cùng danh sách ("Chờ tôi · Đã duyệt · Tất cả", "Của tôi · Chưa gán · Tất cả"). Lọc nhiều chiều → Chip / FilterSheet (`16-mau.md` §6).

### Giải phẫu và số đo
Rãnh `fill` cao 32–36, đệm 2, bo `radius-control` hoặc `radius-pill`; núm `thumb` bo = bo rãnh − 2, bóng nhẹ; chữ 14 (chọn 600 `ink`); số đếm 12 tabular cùng hàng `muted` (nowrap — chữ và số không tách dòng); số "cần xử lý" (Quá hạn 10) = chip `danger-tint` / `danger-ink`. Full ngang trừ lề. Không màu nhấn ở núm, chữ hay số.

### Chia bề rộng ô *(thêm 2.4.2)*
- **Đều nhau** (mặc định HIG / M3) khi nhãn dài gần bằng nhau: nhãn dài nhất ≤ 1.5× nhãn ngắn nhất (đo bằng bề rộng chữ đã dựng, kể cả số đếm).
- **Theo chữ** khi lệch hơn: mỗi ô = bề rộng chữ + 2 × đệm ngang (≥ 12) + phần rãnh còn dư chia đều cho n ô. Khoảng trống hai bên chữ khi đó bằng nhau ở mọi ô, không còn ô ngắn thừa rộng ("Thi") cạnh ô dài sát núm ("Chứng chỉ").
  - Web / CSS: `flex: 1 1 auto; padding-inline: 12px` (không `flex: 1`).
  - Flutter: đo chữ bằng `TextPainter` ở kiểu chữ đậm (núm chọn), đặt `SizedBox(width:)` theo công thức trên; không `Expanded` đều.
  - UIKit: `apportionsSegmentWidthsByContent = true`. SwiftUI `Picker(.segmented)` không hỗ trợ → tự dựng theo công thức.
- Đo theo chữ **đậm 600** (trạng thái chọn), để núm không chạm chữ khi đổi ô.
- Kiểm: núm cách chữ ≥ 12 mỗi bên ở ô dài nhất; khoảng trống quanh chữ giữa các ô lệch ≤ 2×. Tổng chữ + đệm vượt rãnh → rút nhãn; vẫn không vừa → tab cuộn ngang. Không xuống dòng, không "…".
- **Mặc định là theo chữ** *(thêm 2.4.3)*: thành phần dùng chung, kit, template artifact dựng sẵn chia theo chữ; chia đều chỉ là biến thể bật khi nhãn ≤ 1.5× (CSS: lớp `.eq` → `flex: 1 1 0`). Lý do: mặc định chia đều thì mỗi lần viết tay hay chép kit lại lặp lỗi ("Cần làm 23" sát núm, "Xong" thừa trống — Tân trang đàn điện 29/11).
- **Số đếm đồng đều** *(thêm 2.4.3)*: số trung tính (`muted`) có ở mọi ô cùng loại. Ô thiếu số giữa các ô có số ("Cần làm 23 · Chờ duyệt 4 · Lỗi 2 · Xong") trông như quên và làm hàng lệch → thêm số ("Xong 148") hoặc bỏ số ở cả hàng. Ngoại lệ: ô "Tất cả"; số "cần xử lý" (chip `danger`) chỉ ở ô cần xử lý.

### Trạng thái
Đổi: núm trượt `dur-base` `ease-standard`; nội dung đổi tại chỗ, không đẩy màn.

### Trợ năng
Nhóm "tab" với trạng thái chọn; nhãn đọc kèm số ("Cần thu, 4").

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `SegmentedButton` / `CupertinoSlidingSegmentedControl` | `Picker(...).pickerStyle(.segmented)` | `SingleChoiceSegmentedButtonRow` | `@react-native-segmented-control/segmented-control` |

### Nên / không nên
- Nên: nhãn ngắn để chữ và số chung một dòng
- Không: dùng để sang màn khác
- Không: > 4 lựa chọn (đổi sang tab cuộn ngang)
- Không: chọn kỳ (dùng PeriodPicker) hay chọn giá trị form (dùng Chip)

### Học từ app thật
Gym WP · Body Measurements; ElevenLabs · Voice Settings; Guru Maps · Offline Styles.

## PeriodPicker

Bộ chọn kỳ duy nhất cho báo cáo và danh sách theo thời gian: ‹ Tháng 11/2026 ›.

### Giải phẫu và số đo
Tên kỳ 17/600; hai nút tròn 32 `fill` (vùng chạm 44). Chạm tên kỳ mở sheet chọn Ngày · Tuần · Tháng · Quý · Năm · Tuỳ chọn. Kỳ tương lai: › mờ.

### Trợ năng
Nút đọc "Kỳ trước, tháng 10" / "Kỳ sau"; tên kỳ là nút mở bộ chọn.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `Row` + `IconButton` + `showDatePicker` / sheet | `HStack` + `Button` + `DatePicker` | `Row` + `IconButton` + `DatePickerDialog` | `View` + `Pressable` + `@react-native-community/datetimepicker` |

### Nên / không nên
- Nên: một kiểu chọn kỳ cho cả app
- Không: bốn kiểu chọn kỳ khác nhau ở bốn màn

### Học từ app thật
Buddy · New transaction (ngày ‹ ›); Stepz, CoinGecko (thanh 24h / 7d / 30d trên biểu đồ).
