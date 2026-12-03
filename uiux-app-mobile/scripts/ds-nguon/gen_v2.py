"""Chuẩn Mobile UI v2: README chung cho mọi app + 12 thành phần mới.
Dùng lại phần hình xem trước của gen_components.py, thay README, thêm thành phần, ghi file."""
import io, os, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
src = io.open(os.path.join(HERE, 'gen_components.py'), encoding='utf-8').read()
exec(src.split('\nfor name, group, height, readme, body in C:')[0])  # P, I, C, comp, ROOT

P.update({
 'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
 'message': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
 'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
 'camera': '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
 'image': '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
 'mic': '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',
 'unlock': '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
 'minus': '<path d="M5 12h14"/>',
 'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
 'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
 'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
 'logout': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
 'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
 'archive': '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',
})

MAP_HEAD = '| Flutter | SwiftUI | Compose | React Native |\n|---|---|---|---|\n'
def doc(name, one, when='', anatomy='', states='', a11y='', maps=None, do='', dont='', brand='', learn=''):
    out = [f'# {name}\n\n{one.strip()}\n']
    for title, body in (('Khi dùng', when), ('Giải phẫu và số đo', anatomy), ('Trạng thái', states), ('Trợ năng', a11y)):
        if body.strip(): out.append(f'## {title}\n{body.strip()}\n')
    if maps:
        out.append('## Nền tảng\n' + MAP_HEAD + '| ' + ' | '.join(maps) + ' |\n')
    if do.strip() or dont.strip():
        out.append('## Nên / không nên\n' + ''.join(f'- Nên: {x.strip()}\n' for x in do.strip().split('\n') if x.strip())
                   + ''.join(f'- Không: {x.strip()}\n' for x in dont.strip().split('\n') if x.strip()))
    if learn.strip(): out.append(f'## Học từ app thật\n{learn.strip()}\n')
    if brand.strip(): out.append(f'## Gói Viomni\n{brand.strip()}\n')
    return '\n'.join(out)

R = {}
R['TopBar'] = doc('TopBar', 'Đầu trang: tiêu đề lớn canh trái ở màn gốc của tab, ‹ + tiêu đề giữa ở màn con. Trong suốt khi chưa cuộn; có nền (kính hoặc đặc) + kẻ mảnh khi đã cuộn.',
 when='''- **Màn gốc tab:** tiêu đề 28–34 đậm canh trái; phải tối đa 2 nút icon (chuông, avatar); thêm nữa → "…".
- **Màn con:** ‹ trái (ô tròn 40–44 khi đè lên ảnh / nền tối) · tiêu đề 17 đậm vừa giữa (+ dòng phụ 12 như mã đơn) · phải 1 icon hoặc chữ hành động.
- **Modal toàn màn:** ✕ trái · tiêu đề · "Lưu" chữ phải (mờ khi chưa hợp lệ).''',
 anatomy='Cao 44 (màn con) / 48–52 (màn gốc), lề `space-16`, vùng chạm icon 44, icon 22. Tiêu đề lớn thu về tiêu đề nhỏ khi cuộn qua 1 lần chiều cao của nó. Khối đầu tiên của thân cách thanh ≥ 12.',
 states='Chưa cuộn: trong suốt, không kẻ. Đã cuộn: nền `glass` (hoặc `card` khi tắt kính) + kẻ `sep`. Tiêu đề dài: thu cỡ một bậc rồi mới cắt "…" (chỉ ở thanh, không ở thân).',
 a11y='Tiêu đề là heading đầu tiên được đọc. Nút icon có nhãn ("Quay lại", "Thêm thao tác"). ‹ / ✕ ≥ 3:1 trên mọi nền.',
 maps=['`SliverAppBar.large` / `AppBar` / `CupertinoSliverNavigationBar`', '`.navigationTitle` + `.navigationBarTitleDisplayMode(.large)` + `.toolbar`', '`LargeTopAppBar` / `CenterAlignedTopAppBar` + `scrollBehavior`', 'native-stack `headerLargeTitle` + `headerRight`'],
 do='tên màn là chữ, không logo\nthao tác phụ vào "…"', dont='câu giải thích dưới tiêu đề\nnút chính của màn dữ liệu đặt trên thanh\nlặp tên màn ở thanh và ở thân cùng lúc',
 learn='Mindvalley · Edit Profile; Picnic · My Life Archive; Perplexity · Artifacts (đầu trang không khung, nút tròn nổi).',
 brand='`OmniTopBar(semanticsTitle:, actions:, searchBottom:)` cho gốc tab; `OmniAppBar(title:, subtitle:)` cho màn con; khe dưới thanh `OmniTopBarOverlap.of(context) + 8`.')

R['TabBar'] = doc('TabBar', 'Thanh tab đáy: 3–5 nơi người dùng quay lại hằng ngày. Hai kiểu hợp lệ: **viên thuốc nổi** và **thanh phẳng tràn ngang** — chọn một cho cả app.',
 anatomy='''| | Viên thuốc nổi | Thanh phẳng |
|---|---|---|
| Cao | 60–66, cách mép 16–20, cách đáy 16 + vùng an toàn | 49 + vùng an toàn |
| Tab chọn | ô viên thuốc `accent-tint` cao ~50 + icon `accent` | icon đặc + chữ `accent` |
| Nhãn | tuỳ chọn (chỉ icon được khi ô chọn rõ) | bắt buộc, 10–11 |
| Nền | `glass` + `glass-edge` + `shadow-raised` | `card` + kẻ trên `sep` |
Icon 24–26; vùng chạm mỗi tab ≥ 44 × 44.''',
 states='Chạm tab đang mở: lần 1 cuộn lên đầu, lần 2 về gốc tab. Huy hiệu số chỉ cho việc phải xử lý. Giảm trong suốt (hệ thống) → nền đặc.',
 a11y='Mỗi tab có nhãn và trạng thái "đã chọn"; thứ tự đọc trái → phải; nhãn ẩn vẫn đọc được.',
 maps=['`NavigationBar` (M3) / `CupertinoTabBar`; viên thuốc: tự dựng trên `Stack`', '`TabView` + `.tabItem` (iOS 26: thanh kính sẵn)', '`NavigationBar` + `NavigationBarItem`', '`@react-navigation/bottom-tabs` / expo-router `Tabs` + `tabBar` tuỳ biến'],
 do='3–5 tab, mỗi tab một ngăn xếp riêng\nnội dung cuộn dưới thanh, mép mờ bằng gradient màu nền', dont='6 tab\nnút + nằm cùng hàng tab (trừ kiểu "2 tab + nút giữa")\nđổi tab có hiệu ứng trượt',
 learn='MobiPDF, Sydney Morning Herald (viên thuốc nổi); LooseLoop (thanh phẳng); Phantom, pump.fun (viên thuốc + nút tròn riêng).',
 brand='Viên thuốc kính, chỉ icon, 5 tab. `AppShell`, `ShellTabRoutes`, đệm đáy `ShellBarInset.of(context)`.')

R['BottomDock'] = doc('BottomDock', 'Khay đáy của màn chi tiết / form: một nút chính cho việc tiếp theo trên đối tượng đang xem.',
 when='Thao tác trên đối tượng đang mở (Ghi thu, Duyệt, Gửi, Lưu form dài). Tạo mục **mới** của danh sách → `Fab`, không phải khay.',
 anatomy='Đệm 10 trên / 16 ngang / vùng an toàn + 12 dưới; nút cao 50–56 full ngang, `radius-pill` hoặc `radius-control`. Nền `glass` hoặc `canvas` + kẻ `sep`. Danh sách phía trên chừa đệm = chiều cao khay + 24.',
 states='Đang gửi: vòng nhỏ trong nút, khoá nút. Có bàn phím: khay đi theo mép trên bàn phím.',
 maps=['`Scaffold(bottomNavigationBar: SafeArea(child: …))`', '`.safeAreaInset(edge: .bottom) { … }`', '`Scaffold(bottomBar = { … })`', '`View` tuyệt đối + `useSafeAreaInsets()`'],
 do='một nút chính; thêm tối đa một nút nhẹ ("Huỷ", "Lưu nháp")', dont='hai nút đặc\nkhay che dòng cuối khi chưa cuộn',
 brand='`OmniDockLayer(dock: OmniBottomDock(action: FilledButton(...)), body:)`; đệm `OmniDockLayer.listBottom(context)`.')

R['SearchBar'] = doc('SearchBar', 'Ô tìm trong một danh sách: nền `fill`, không viền, kính lúp trái, nút lọc trong ô, điều kiện đang áp hiện thành viên bỏ được ngay dưới.',
 when='Danh sách > ~10 mục. Vị trí theo tần suất: tìm là việc chính của app → đáy (vùng ngón cái); lọc trong danh sách → đầu nội dung; thỉnh thoảng → icon kính lúp mở `SearchScreen`.',
 anatomy='Cao 40–48, bo `radius-pill` (hoặc `radius-control`), kính lúp 17–18 `muted`, gợi ý "Tìm + danh từ" ("Tìm khách, mã đơn"). Nút lọc 20 `accent`, có chấm khi đang lọc. Viên lọc cao 30, `accent-tint` / `accent-ink`, ✕ từng điều kiện.',
 states='Đang gõ: ✕ xoá chữ hiện phải; kết quả lọc sau 250–350ms ngừng gõ. Quay lại màn: giữ chữ đã gõ và bộ lọc.',
 a11y='Vai trò "ô tìm kiếm"; nút lọc đọc số điều kiện đang áp ("Lọc, 2 điều kiện").',
 maps=['`SearchBar` / `SearchAnchor` / `CupertinoSearchTextField`', '`.searchable(text:placement:)`', '`SearchBar` / `DockedSearchBar`', 'native-stack `headerSearchBarOptions` / `TextInput`'],
 do='tìm cả mã, tên, số điện thoại', dont='ô tìm tự viền trong từng màn\ncó cả ô tìm tại chỗ và màn tìm riêng cho cùng một thứ',
 learn='Phantom · Home (ô tìm đáy); GolfLogix · Course Search; OKX · Asset Picker; Invoice Fly · Clients (ô tìm + lọc một hàng).',
 brand='`OmniSearchBottom(hint:, onChanged:, trailing:)` gắn vào `OmniTopBar`; trong sheet chọn: `OmniSearchField`.')

R['FilterSheet'] = doc('FilterSheet', 'Một sheet lọc dùng chung cho mọi danh sách: nhóm điều kiện bằng chip, nút đáy hiện số kết quả sống.',
 anatomy='''1. Đầu: "Lọc" + "Xoá hết" chữ `accent` phải.
2. Nhóm: đầu nhóm `group-label`; lựa chọn là `Chip` cao 44, chia đều hàng (≤ 4) hoặc xuống hàng.
3. Khoảng ngày / kỳ: dòng mở `PeriodPicker`.
4. Đáy: nút chính "Xem 24 kết quả" — số cập nhật khi đổi lựa chọn.''',
 states='Áp khi bấm nút đáy; kéo xuống = huỷ thay đổi. 0 kết quả: nút khoá, chữ "Không có kết quả".',
 maps=['`showModalBottomSheet(showDragHandle: true, useSafeArea: true)`', '`.sheet` + `.presentationDetents([.medium, .large])`', '`ModalBottomSheet`', '`@gorhom/bottom-sheet` / expo-router `presentation: "formSheet"`'],
 do='sắp xếp là một nhóm trong sheet này\n≤ 4 nhóm; nhiều hơn → dòng có › mở màn lọc chi tiết', dont='mỗi màn một kiểu lọc riêng\nlọc áp ngay từng chạm làm danh sách phía sau nhảy',
 learn='LUDEX · Filters; Invoice Fly · Filters (Xoá hết + nhóm + Áp dụng).',
 brand='`showOmniSheet` + `OmniSheetBody(header: OmniSheetHeader(...), footer:)` + `OmniChoicePill`.')

R['SegmentedControl'] = doc('SegmentedControl', 'Rãnh chọn 2–4 lựa chọn ngang hàng để đổi **cách xem cùng dữ liệu** (trạng thái, phần của đối tượng).',
 anatomy='Rãnh `fill` cao 32–36, đệm 2, bo `radius-control` hoặc `radius-pill`; núm `thumb` + bóng nhẹ; chữ 14 (chọn 600); số đếm 12 cùng hàng. Full ngang trừ lề.',
 states='Đổi: núm trượt `dur-base` `ease-standard`; nội dung đổi tại chỗ, không đẩy màn.',
 a11y='Nhóm "tab" với trạng thái chọn; nhãn đọc kèm số ("Cần thu, 4").',
 maps=['`SegmentedButton` / `CupertinoSlidingSegmentedControl`', '`Picker(...).pickerStyle(.segmented)`', '`SingleChoiceSegmentedButtonRow`', '`@react-native-segmented-control/segmented-control`'],
 do='nhãn ngắn để chữ và số chung một dòng', dont='dùng để sang màn khác\n> 4 lựa chọn (đổi sang tab cuộn ngang)\nchọn kỳ (dùng PeriodPicker) hay chọn giá trị form (dùng Chip)',
 learn='Gym WP · Body Measurements; ElevenLabs · Voice Settings; Guru Maps · Offline Styles.',
 brand='`OmniSegmented(labels:, counts:, index:, onChanged:)`.')

R['PeriodPicker'] = doc('PeriodPicker', 'Bộ chọn kỳ duy nhất cho báo cáo và danh sách theo thời gian: ‹ Tháng 11/2026 ›.',
 anatomy='Tên kỳ 17/600; hai nút tròn 32 `fill` (vùng chạm 44). Chạm tên kỳ mở sheet chọn Ngày · Tuần · Tháng · Quý · Năm · Tuỳ chọn. Kỳ tương lai: › mờ.',
 a11y='Nút đọc "Kỳ trước, tháng 10" / "Kỳ sau"; tên kỳ là nút mở bộ chọn.',
 maps=['`Row` + `IconButton` + `showDatePicker` / sheet', '`HStack` + `Button` + `DatePicker`', '`Row` + `IconButton` + `DatePickerDialog`', '`View` + `Pressable` + `@react-native-community/datetimepicker`'],
 do='một kiểu chọn kỳ cho cả app', dont='bốn kiểu chọn kỳ khác nhau ở bốn màn',
 learn='Buddy · New transaction (ngày ‹ ›); Stepz, CoinGecko (thanh 24h / 7d / 30d trên biểu đồ).',
 brand='Chưa có thành phần — dựng ở `lib/design`.')

R['TotalCard'] = doc('TotalCard', 'Khối tổng: một số chính + tối đa 3 số phụ trong một thẻ, kèm hình tỉ lệ khi có nghĩa.',
 anatomy='''1. Nhãn 13/500 `muted` trái + phụ phải ("4 đơn").
2. Số chính 28–34/700, đơn vị 0.56em `muted`, chữ số đều độ rộng.
3. Hình tỉ lệ: vòng 44 cạnh số (khi màn có nút nổi — không thêm chiều cao) hoặc thanh 8 dưới số.
4. Số phụ: lưới 3 cột sau kẻ `sep`; nhãn 11–12 `muted`.''',
 states='Giá trị đổi: đếm sang số mới `dur-count`. Đang tải: khung xương đúng hình.',
 a11y='Hình tỉ lệ có nhãn đọc đủ số ("Đã thu 389.500.000 đồng, còn 122.500.000 đồng").',
 maps=['`Card` + `Text` (`FontFeature.tabularFigures()`)', '`GroupBox` / `VStack` + `.monospacedDigit()`', '`Card` + `Text(fontFeatureSettings = "tnum")`', '`View` + `fontVariant: ["tabular-nums"]`'],
 do='một khối tổng một màn\nsố đủ, không viết tắt', dont='dải 4–6 ô KPI rời cùng trọng lượng',
 learn='Stepz · Dashboard; Bend · Stats (nhãn HOA nhỏ trên, số lớn dưới); Billdu · Overview.',
 brand='`OmniTotalCard(label:, trailingLabel:, amount:, stats:, child:)`.')

R['GroupList'] = doc('GroupList', 'Danh sách nhóm: đầu nhóm CHỮ HOA nhỏ + tổng phải, các dòng trong một thẻ bo góc trên nền `canvas`. Kiểu dòng phổ biến nhất (~45% app doanh thu cao).',
 anatomy='''| Kiểu dòng | Đầu dòng | Phải | Cao |
|---|---|---|---|
| Tiền / số | không | số canh phải + nhãn | 60–72 (2 dòng) |
| Vật | ô 36–40 (ảnh thật / icon loại) | số / nhãn | 60–72 |
| Người | avatar 32–48 | giờ / vai trò | 60–80 |
| Thuộc tính | icon 20 `muted` | giá trị `muted` + › | 48–52 |
Đệm 11–12 / 16; kẻ `sep` thụt bắt đầu từ chỗ chữ bắt đầu. Tên tối đa 2 dòng; dòng phụ được xuống dòng — không cắt giờ, ngày, trạng thái.''',
 states='Nhấn: đổi nền `fill`, không co. Danh sách dài: đầu nhóm dính khi cuộn; theo chữ cái → thanh chữ cái phải.',
 a11y='Một dòng là một phần tử đọc: tên → giá trị → trạng thái. › không đọc riêng.',
 maps=['`CupertinoListSection.insetGrouped` / `ListView.builder` + `Card`', '`List { Section }` + `.listStyle(.insetGrouped)`', '`LazyColumn` + `stickyHeader` + `ListItem`', '`SectionList` / `FlashList` + `stickySectionHeadersEnabled`'],
 do='tổng đầu nhóm cộng đúng\n› chỉ khi dòng mở màn khác; dòng có công tắc không có ›', dont='mỗi mục một thẻ có bóng\nô đầu dòng cho dòng tiền (làm tên xuống dòng)',
 learn='Hours Tracker · More Menu; WhatsApp · Chats; Grok · Data Controls; Kraken.',
 brand='`OmniGroupSection(title:, trailingTitle:, children:)` + `OmniMoneyRow` / `OmniGroupRow`.')

R['StatusLabel'] = doc('StatusLabel', 'Nhãn trạng thái có nền, luôn có chữ.',
 anatomy='''Cao 22, đệm 8, bo `radius-label` 6, chữ 12/600.
| Tông | Nền / chữ | Nghĩa |
|---|---|---|
| blue | `accent-tint` / `accent-ink` | đang tiến hành |
| amber | `warning-tint` / `warning-ink` | cần chú ý, chưa xong |
| red | `danger-tint` / `danger-ink` | lỗi, quá hạn |
| green | `success-tint` / `success-ink` | hoàn tất |
| gray | `fill` / `ink-2` | trung tính |''',
 states='Đổi trạng thái: đổi màu tại chỗ `dur-base`.',
 a11y='Mọi cặp nền/chữ ≥ 4.5:1 ở Sáng, Tối, Tương phản cao (đã đo). Nghĩa nằm ở chữ, không chỉ ở màu.',
 maps=['`Container` + `Text`', '`Text` + `.padding` + `.background(in: .rect(cornerRadius: 6))`', '`Surface(shape = RoundedCornerShape(6.dp))` + `Text`', '`View` + `Text`'],
 do='tối đa một nhãn mỗi dòng', dont='chỉ đổi màu chữ không nền\nmàu tự chọn ngoài 5 tông',
 brand='`OmniStatusLabel(label:, tone: OmniTone.*)`.')

R['Badge'] = doc('Badge', 'Viên đếm số việc phải xử lý; chấm cho "có mới" không cần số.',
 anatomy='Viên cao 20, rộng tối thiểu 20, đệm 6, chữ 11.5/600 tabular, viền màu nền 2–3 khi đè lên ô; > 99 → "99+". Chấm 8–9 viền nền 2. Màu: `badge-bg` / `badge-ink` (số), `notify-dot` (chấm).',
 states='Lần đầu xuất hiện: bật ra `ease-pop`; số đổi tại chỗ, không nảy.',
 a11y='Đọc kèm phần tử chứa nó ("Hộp thư, 22 chưa đọc").',
 maps=['`Badge(label:)`', '`.badge(22)`', '`BadgedBox(badge = { Badge { Text("22") } })`', '`tabBarBadge` / `View` tuyệt đối'],
 do='số chỉ cho việc người dùng phải làm', dont='viên đỏ cho mọi số đếm\nsố cho "có gì mới"',
 brand='Viên vàng nhạt khớp web (`--sidebar-badge`); chấm đỏ chỉ trên chuông.')

R['Avatar'] = doc('Avatar', 'Ảnh hoặc chữ cái đầu của người: tròn; 32 trong dòng, 36 trên thanh, 48 trong hộp thư, 72–88 trong hồ sơ.',
 anatomy='Chữ cái: hai chữ đầu tên, 40% đường kính, nền `fill` chữ `ink-2`; chính mình: `accent-tint` / `accent-ink`. Huy hiệu kênh 16 góc dưới phải, viền nền 2. Nhóm: chồng lệch −6, tối đa 3 + "+2".',
 states='Ảnh đang tải: hiện chữ cái, mờ dần sang ảnh `dur-fast`. Trực tuyến: chấm `success-ink` 10 góc dưới.',
 a11y='Avatar trang trí cạnh tên → ẩn khỏi trình đọc; avatar đứng một mình → nhãn là tên người.',
 maps=['`CircleAvatar`', '`AsyncImage` + `.clipShape(.circle)`', '`AsyncImage` (Coil) + `CircleShape`', '`Image` / `expo-image` + `borderRadius`'],
 dont='ảnh minh hoạ ngẫu nhiên thay chữ cái',
 brand='`OmniAvatar(name:, imageUrl:, size:)`.')

R['Progress'] = doc('Progress', 'Thanh và vòng tiến độ — luôn kèm số.',
 anatomy='Thanh 4–8 bo tròn hẳn: rãnh `fill-strong`, phần đạt `accent`; nhãn dưới ("28/35 · còn 7"). Vòng 22 (trong dòng) hoặc 120–200 (mục tiêu, số % 28–40 giữa). Nhiều đoạn: khe 3, mỗi đoạn một màu trạng thái.',
 states='Lần đầu: lấp từ 0 `dur-fill`, trễ 90ms. 0%: vẫn hiện rãnh. Không biết trước: thanh chạy vô định + câu trạng thái ("Đang phân tích 3/10 ảnh").',
 a11y='Vai trò progressbar, đọc giá trị và tối đa.',
 maps=['`LinearProgressIndicator(value:)` / `CircularProgressIndicator`', '`ProgressView(value:)` / `Gauge`', '`LinearProgressIndicator(progress = { … })`', '`View` + Reanimated / `react-native-progress`'],
 do='kèm số đếm hoặc phần còn lại', dont='thanh không nhãn',
 learn='InnerNow; FamilyWall · Budget ("còn 415"); MeAgain (vòng mục tiêu).',
 brand='`OmniProgressBar(value:)`, `OmniProgressRing(percent:, color:, size:)`.')

R['Timeline'] = doc('Timeline', 'Dòng hoạt động theo thời gian: avatar, tên, giờ, nội dung, ảnh xem trước; đường nối cho một chuỗi.',
 anatomy='Lưới 32 | nội dung, khe 12; đường nối 2 `sep`; ảnh 72 bo 10, tối đa 3 + "+n". Nhóm theo Hôm nay / Hôm qua / ngày bằng `group-label`.',
 states='Chưa đọc: chấm `accent` 8 đầu dòng, tên đậm. Đã xong: ✓ + chữ `success-ink`.',
 a11y='Mỗi mục đọc: ai → làm gì → khi nào.',
 maps=['`ListView` + `CustomPaint` (đường nối)', '`List` + `overlay` đường', '`LazyColumn` + `drawBehind`', '`FlatList` + `View` đường'],
 dont='giờ tuyệt đối cho mục hôm nay (dùng 13:34, không 25/11/2026 13:34)',
 brand='Dòng hoạt động trong Dòng việc / Bàn làm việc.')

R['ChatBubble'] = doc('ChatBubble', 'Bong bóng hội thoại và khung soạn.',
 anatomy='Gửi đi: `chat-out` (= `accent`) chữ `on-accent`, góc dưới phải 6. Nhận: `chat-in` (= `card`) + `shadow-card`, góc dưới trái 6. Rộng tối đa 75%. Tin liên tiếp cùng người khe 2, khác người 8–12. Giờ 11 tabular trong góc, ✓✓ khi đã nhận. Chip ngày dính đầu khi cuộn.',
 states='Đang gửi: đồng hồ nhỏ; lỗi: ! đỏ + chạm để gửi lại. Tin mới khi đang đọc phía trên: nút "↓ 3 tin mới".',
 a11y='Đọc: người gửi → nội dung → giờ → trạng thái.',
 maps=['`flutter_chat_ui` / `ListView(reverse: true)`', '`ScrollView` + `defaultScrollAnchor(.bottom)`', '`LazyColumn(reverseLayout = true)`', '`FlatList inverted` / `react-native-gifted-chat`'],
 dont='giờ trên mọi tin (gom theo cụm)\nnhảy vị trí cuộn khi tin mới đến',
 learn='WhatsApp · Thread; Praktika · Tutor Conversation.',
 brand='Lệch code: `OmniColors.chatOutbound` #cfe9ff ≠ `accent`.')

R['Button'] = doc('Button', 'Năm bậc nút. Mỗi màn hay sheet có **một** nút chính.',
 anatomy='''| Bậc | Nền / chữ | Dùng |
|---|---|---|
| Chính | `accent` / `on-accent` (+ `shadow-primary` khi ở đáy) | việc chính |
| Phụ | `accent-tint` / `accent-ink` (hoặc viền `field-edge`) | việc thứ hai |
| Nhẹ | `fill` / `ink` | Huỷ, Lưu nháp |
| Chữ | trong / `accent` | Xem tất cả, Chọn |
| Xoá | trong / `danger-ink` | Xoá, Đăng xuất |
Cao 44 trong thân, 50–56 ở đáy (full ngang). Bo `radius-pill` hoặc `radius-control` — một kiểu cho cả app.''',
 states='Nhấn: co 0.97 `dur-fast`. Khoá: độ đục 40% (vẫn đọc được) + chạm thì chỉ chỗ thiếu. Đang chạy: vòng nhỏ trong nút, nhãn giữ nguyên.',
 a11y='Nhãn là động từ + đối tượng ("Gửi báo giá"), không "OK". Vùng chạm ≥ 44.',
 maps=['`FilledButton` / `FilledButton.tonal` / `TextButton`', '`.buttonStyle(.borderedProminent / .bordered / .borderless)`, `role: .destructive`', '`Button` / `FilledTonalButton` / `TextButton`', '`Pressable` + style theo bậc'],
 do='nhãn nói kết quả ("Dùng thử 7 ngày")', dont='hai nút đặc cạnh nhau\nmàu nút tự chọn trong màn',
 learn='Hinge (nút tròn → gọn); ChatGPT (khoá: nền xám chữ nhạt); GoCoCo (nút phụ viền).',
 brand='`FilledButton`, `OutlinedButton` (theme vẽ thành nền nhạt), `TextButton`; không `styleFrom(backgroundColor:)`.')

R['Fab'] = doc('Fab', 'Nút + tròn tạo mục mới của danh sách, nổi phía trên thanh tab.',
 anatomy='Tròn 56, `accent`, + 24 nét 2.2 `on-accent`, `shadow-primary`. Phải 16–20; cách mép trên thanh tab `fab-gap` 20. Biến thể: nút tròn cùng cao cạnh viên thuốc tab; nút giữa trong kiểu "2 tab + nút giữa".',
 states='Cuộn xuống: giữ nguyên (không ẩn) trừ khi che nội dung đọc. Nhiều loại tạo → mở sheet nhỏ liệt kê loại.',
 a11y='Nhãn "Tạo đơn", không "Thêm".',
 maps=['`FloatingActionButton` (định kiểu theo token) trong `Stack`', '`.overlay(alignment: .bottomTrailing)` + `Button`', '`FloatingActionButton` trong `Scaffold`', '`Pressable` tuyệt đối'],
 do='một nút + mỗi màn', dont='che số / nhãn dòng cuối khi chưa cuộn\nđặt ngang hàng thanh tab (trừ biến thể đã chọn cho cả app)',
 learn='Calendly · Links List; Aura · Home (cạnh viên thuốc); Cronometer · Diary (giữa đáy).',
 brand='`OmniFabLayer(fab: OmniLiquidFab(...), body:)`; đệm `OmniFabLayer.listBottom(context)`; khe 20.')

R['ActionMenu'] = doc('ActionMenu', 'Menu "…" neo vào nút: nơi duy nhất cho thao tác phụ của một màn hay một dòng.',
 anatomy='Nền `glass` hoặc `card`, bo `radius-group`, rộng ~240, mục cao 44: icon 20 + nhãn; nhóm cách bằng dải 6 `fill`; mục nguy hiểm `danger-ink` ở nhóm cuối. ≥ 6 thao tác → sheet thao tác có đầu là chính đối tượng.',
 states='Mở: nở từ góc nút 0.95→1 trong 180ms; đóng khi chạm ngoài.',
 a11y='Focus vào mục đầu khi mở; đóng thì về nút "…".',
 maps=['`MenuAnchor` / `PopupMenuButton` / `CupertinoContextMenu`', '`Menu { … } label: { … }` / `.contextMenu`', '`DropdownMenu` + `DropdownMenuItem`', '`@react-native-menu/menu` / zeego'],
 dont='icon rời trên thanh cho mọi thao tác\nmỗi thao tác một sheet riêng',
 brand='`showOmniAnchoredMenu(context:, anchor:, builder:)` + `OmniAnchoredMenuItem`.')

R['AppTile'] = doc('AppTile', 'Ô khu vực trên màn bệ phóng (app nhiều khu vực) và viên "Cần chú ý".',
 anatomy='Ô icon 52–64 bo 16–20, nền `tone-*-bg`, icon 28–30 `tone-*-fg`; dưới: tên 15/600 + mô tả 12 `muted` ≤ 2 dòng; huy hiệu góc trên phải. Lưới 3 cột (390), 4 cột (≥ 600). Viên Cần chú ý: cao 40, ô tông 28 + tên + `Badge`.',
 states='Chạm: co 0.97. Nhấn giữ: lối tắt (menu).',
 a11y='Đọc: tên → mô tả → số việc.',
 maps=['`GridView.count(crossAxisCount: 3)`', '`LazyVGrid(columns: 3)`', '`LazyVerticalGrid(GridCells.Fixed(3))`', '`FlatList numColumns={3}`'],
 do='mỗi khu vực một tông cố định, khớp web', dont='lưới 4 cột với nhãn bị cắt\nmàu nhấn cho mọi ô',
 brand='Tông + icon khớp web /apps: Bàn làm việc (blue, Monitor), Bán hàng (red, ShoppingBag), Kho (orange, Package), Công việc (violet, SquareKanban), Tài chính (teal, Wallet), Hệ thống (neutral, Settings); `OmniFeatureTones`.')

R['Sheet'] = doc('Sheet', 'Sheet đáy cho một việc ngắn trên đối tượng: ghi, chọn, lọc, sửa một giá trị.',
 anatomy='''1. Tay nắm 36 × 5 `fill-strong` (hoặc chỉ ✕ — không bỏ cả hai).
2. Đầu: tiêu đề `sheet-title` trái (+ dòng phụ 14 `muted`); ✕ tròn 32 nền `fill` phải.
3. Thân: khối cách 12–16; nhóm `card` trên nền `sheet`.
4. Đáy: một nút chính 50–56 full ngang, trên vùng an toàn.
Bo trên `radius-sheet` 28–32, `shadow-sheet`, lớp phủ `scrim`. Cao theo nội dung, tối đa 90%.''',
 states='Kéo xuống / chạm lớp phủ = huỷ; có thay đổi → "Bỏ thay đổi?". Bàn phím mở: nút chính đi theo bàn phím.',
 a11y='Focus vào sheet khi mở, về nút gốc khi đóng; ✕ có nhãn "Đóng".',
 maps=['`showModalBottomSheet(showDragHandle:, useSafeArea:, isScrollControlled:)`', '`.sheet` + `.presentationDetents` + `.presentationDragIndicator`', '`ModalBottomSheet(sheetState:)`', '`@gorhom/bottom-sheet` / `presentation: "formSheet"`'],
 do='một việc một sheet', dont='sheet trong sheet quá một tầng\ncuộn dài trong sheet (dùng form toàn màn)',
 learn='CalDiet · Hydration Entry; Popl, PDF Editor (sheet thao tác); ChatGPT, Dropbox (cài đặt dạng sheet lớn).',
 brand='`showOmniSheet` + `OmniSheetBody(header: OmniSheetHeader(title:, subtitle:), children:, footer:)`; không `showModalBottomSheet` thô.')

R['ConfirmDialog'] = doc('ConfirmDialog', 'Hộp thoại hỏi lại trước việc **không** hoàn tác được.',
 anatomy='Tiêu đề là câu hỏi ("Xoá vĩnh viễn khoản này?"); thân nói hệ quả cụ thể ("Khoản 3.200.000đ trong thùng rác sẽ mất hẳn, không khôi phục được."); hai nút: hành động (`danger-ink` nếu phá huỷ) + "Huỷ".',
 states='Phá huỷ dữ liệu lớn (xoá tài khoản): thêm bước gõ chữ xác nhận.',
 a11y='Focus mặc định vào "Huỷ" cho hành động phá huỷ.',
 maps=['`showAdaptiveDialog` + `AlertDialog.adaptive`', '`.alert` / `.confirmationDialog`', '`AlertDialog`', '`Alert.alert`'],
 do='nhãn nút là động từ ("Xoá", "Rời nhóm")', dont='hỏi trước việc hoàn tác được (dùng toast "Hoàn tác")\n"OK / Cancel"\nhộp thoại trong hộp thoại',
 learn='Hinge · Delete Account (hệ quả rõ); BookCast (gõ chữ xác nhận).',
 brand='`showOmniConfirm(context:, title:, message:, confirmLabel:, destructive: true)`; nhập một dòng: `showOmniPrompt`.')

R['EmptyState'] = doc('EmptyState', 'Trống: đúng chỗ nội dung sẽ hiện, một câu, một nút.',
 anatomy='''- **Trống thật:** ô icon 56–64 bo 16 `accent-tint` + tiêu đề 17/600 một câu + (mô tả ≤ 2 dòng) + một nút động từ ("Thêm khoản chi").
- **Trống trong khối** (biểu đồ, thẻ): giữ khung, ghi "Chưa có số liệu" đúng chỗ.
- **Trống do lọc / tìm:** một câu + nút chữ "Bỏ lọc", không icon lớn.''',
 a11y='Câu trống đọc được ngay khi màn mở (không ẩn sau hình).',
 maps=['tự dựng `Column`', '`ContentUnavailableView`', 'tự dựng `Column`', '`ListEmptyComponent`'],
 do='nút nói đúng việc tạo', dont='đoạn giải thích tính năng\nhình minh hoạ chiếm nửa màn\nmột dòng chữ trơn không nút',
 learn='SnapLo · Contacts Empty; Feenko · Empty Home; Expensify (trống tại khu vực).',
 brand='`OmniEmptyState(title:, icon:, actionLabel:, onAction:)`.')

R['StateViews'] = doc('StateViews', 'Đang tải, làm mới và lỗi — trạng thái mọi màn dữ liệu phải có.',
 anatomy='''- **Tải lần đầu:** khung xương đúng hình khối thật (khối tổng + 4–6 dòng), xuất hiện sau 150ms.
- **Làm mới:** kéo xuống, giữ dữ liệu cũ.
- **Tải thêm:** dòng khung xương cuối danh sách.
- **Lỗi:** icon 28–30 `muted` + câu chuyện gì + cách sửa + "Thử lại"; có dữ liệu cũ → giữ, báo bằng `Banner`.''',
 a11y='Khung xương ẩn khỏi trình đọc; đọc "Đang tải đơn hàng" một lần.',
 maps=['`RefreshIndicator.adaptive` + skeleton tự dựng', '`.refreshable` + `.redacted(reason: .placeholder)`', '`PullToRefreshBox` + placeholder', '`RefreshControl` + skeleton'],
 dont='vòng quay giữa màn trắng\nmã lỗi thô\nnút "Tải thêm"',
 brand='`OmniAsyncView(value:, data:, loading:, empty:, onRetry:)`, `OmniSkeletonList`, `OmniErrorView`.')

R['FormField'] = doc('FormField', 'Ô nhập: nhãn rõ, chữ 16+, lỗi ngay dưới ô khi rời ô.',
 anatomy='''Hai kiểu — một kiểu cho cả app:
- **Trong nhóm thẻ** (kiểu iOS): ô ≥ 52, nhãn 12/500 `muted` trên giá trị; kẻ thụt 16.
- **Ô rời** (kiểu Material / web): cao 48–56, bo 12, viền `field-edge` (≥ 3:1), nhãn trên ô.
Đang nhập: vòng `focus` 2. Lỗi: nhãn + viền `danger-ink`, câu 13 dưới ô nói cách sửa. Quy tắc mật khẩu: liệt kê dưới ô, đạt thì ✓.
Chọn giá trị (người, ngày, loại): dòng có › mở sheet / bộ chọn bánh xe.''',
 states='Bàn phím đúng loại; "Tiếp" nhảy ô kế; Lưu khoá đến khi hợp lệ; dữ liệu khó sửa (ngày sinh) → hỏi lại xác nhận.',
 a11y='Nhãn gắn với ô (không chỉ placeholder); lỗi được đọc khi xuất hiện.',
 maps=['`TextFormField` + `AutofillHints` + `textInputAction`', '`TextField` trong `Form` + `.textContentType` + `.keyboardType`', '`OutlinedTextField` / `TextField` + `KeyboardOptions`', '`TextInput` + `autoComplete` + `keyboardType`'],
 do='mặc định thông minh (hôm nay, mình, lần trước)\n"+ Thêm số điện thoại" thay ô trống để sẵn', dont='chỉ placeholder không nhãn\nlỗi chung "Request failed"\nsnackbar đỏ tràn đáy cho lỗi một ô',
 learn='ChatGPT · Password (quy tắc ✓); LooseLoop, Studley (lỗi dưới ô); Tangem (lỗi số tiền trên số); Hinge · Age confirm.',
 brand='Thiếu thành phần chung — ~100 `TextField` tự dựng.')

R['Chip'] = doc('Chip', 'Lựa chọn một / nhiều giá trị trong sheet, form và hàng lọc nhanh.',
 anatomy='Hai cỡ: **chip lọc** cao 32–36 bo tròn hẳn, chữ 14–15 (hàng cuộn ngang trên danh sách, chip cuối bị cắt ở mép); **chip chọn** cao 44 bo `radius-control` (sheet, onboarding). Chọn: `accent-tint` + `accent-ink` + viền trong 1.5 `accent` (hoặc tô đặc `accent`). Chưa chọn: nền `fill` / `card`, không viền.',
 states='Chọn / bỏ: đổi màu `dur-fast`; nhiều lựa chọn → thêm ✓ trái.',
 a11y='Vai trò nút bật/tắt với trạng thái; trạng thái chọn không chỉ bằng màu (viền, ✓, độ đậm).',
 maps=['`ChoiceChip` / `FilterChip` (định kiểu theo token)', '`Toggle` + `.toggleStyle(.button)`', '`FilterChip`', '`Pressable` + `accessibilityState={{selected}}`'],
 dont='dùng chip thay SegmentedControl để chia trạng thái danh sách',
 learn='Abide · Sleep; Runway · Models (hàng chip ngang); LUDEX · Filters.',
 brand='`OmniChoicePill(label:, selected:, onTap:)`.')

# ---------------- THÀNH PHẦN MỚI ----------------
NEW = []
def add(name, group, height, readme, body): NEW.append((name, group, height, readme, body))

add('Toast', 'Phản hồi', 200, doc('Toast', 'Báo kết quả ở chỗ khác hoặc cho hoàn tác; tự ẩn, không chặn.',
 when='Kết quả không thấy trước mắt ("Đã gửi báo giá"), hoặc sau xoá / lưu trữ để "Hoàn tác". Kết quả đã hiện trên màn → không toast.',
 anatomy='Nền `ink` chữ `canvas` (đảo màu theo giao diện), bo 14, cao ≥ 48, cách thanh tab / khay 8, lề 16. Tối đa một nút chữ ("Hoàn tác", "Xem"). Một câu ≤ 60 ký tự.',
 states='Vào: trượt lên + mờ dần `dur-base`; tự ẩn sau 4–5 giây (lâu hơn khi có trình đọc màn hình; không tự ẩn khi đang chạm). Toast mới thay toast cũ.',
 a11y='Thông báo lịch sự (polite live region); nút hoàn tác đến được bằng bàn phím / trình đọc.',
 maps=['`ScaffoldMessenger.showSnackBar(SnackBar(behavior: floating))`', 'overlay tự dựng + `.transition(.move(edge: .bottom))`', '`SnackbarHost` + `showSnackbar(actionLabel=)`', '`burnt` / `sonner-native` / overlay tự dựng'],
 do='câu có đối tượng ("Đã xoá khoản 3.200.000đ")', dont='toast cho lỗi nhập của một ô\nhai toast chồng nhau\ntoast đỏ tràn đáy',
 learn='Kilo Code, OtterLife (toast tối nổi); Baby Connect (mẫu xấu: snackbar đỏ tràn đáy).'),
 f'''
<div class="vx vx-stage">
 <div class="vx-toast" role="status"><span>Đã xoá khoản 3.200.000đ</span><span class="a">Hoàn tác</span></div>
 <div class="vx-toast" role="status"><span>Đã gửi báo giá cho Phạm Minh Đức</span><span class="a">Xem</span></div>
</div>''')

add('Banner', 'Phản hồi', 230, doc('Banner', 'Thông tin hệ thống còn hiệu lực đến khi hết lý do: ngoại tuyến, sắp hết hạn, thiếu quyền, dữ liệu cũ.',
 anatomy='Trong luồng nội dung, đầu màn, lề 16; bo `radius-control`; icon 20 trái + một câu (đậm phần chính) + nút chữ phải. Tông: `info` (accent-tint), `warn` (warning-tint), `err` (danger-tint). Cao 56–80.',
 states='Có ✕ chỉ khi bỏ qua được; biến mất khi lý do hết (có mạng lại).',
 a11y='Đọc khi xuất hiện (polite); màu kèm icon.',
 maps=['`MaterialBanner` / `Container` trong danh sách', '`VStack` đầu `List` / `.safeAreaInset(edge: .top)`', 'tự dựng `Surface` đầu `LazyColumn`', '`View` đầu `FlatList` (`ListHeaderComponent`)'],
 do='nói cách sửa ("Mở Cài đặt")', dont='hơn một banner mỗi màn\nbanner quảng bá đè lên nút chính',
 learn='Dashlane · Vault; Moovit; Facetune (dải thiếu quyền trên trang chủ).'),
 f'''
<div class="vx vx-stage">
 <div class="vx-banner warn">{I('wifi-off')}<span><b>Đang ngoại tuyến</b>Hiện dữ liệu lúc 09:42</span></div>
 <div class="vx-banner info">{I('camera')}<span>Cần quyền camera để quét mã</span><span class="a">Mở Cài đặt</span></div>
 <div class="vx-banner err">{I('alert')}<span>Không đồng bộ được 2 khoản</span><span class="a">Thử lại</span></div>
</div>''')

add('SwipeRow', 'Dữ liệu', 290, doc('SwipeRow', 'Vuốt dòng để làm nhanh việc thường gặp (đã đọc, lưu trữ, xoá) — luôn có lối tương đương bằng nút.',
 anatomy='Vuốt trái lộ tối đa 2 ô 72–76 rộng: ô trong là việc an toàn (`accent`), ô ngoài là phá huỷ (`danger-ink`). Vuốt hết cỡ = làm việc ở ô ngoài. Icon 20 + nhãn 12.',
 states='Qua ngưỡng: rung nhẹ một lần. Xoá: dòng thu lại + toast "Hoàn tác".',
 a11y='Thao tác vuốt có trong menu trợ năng của dòng (custom actions).',
 maps=['`flutter_slidable` / `Dismissible`', '`.swipeActions(edge: .trailing)`', '`SwipeToDismissBox`', 'RNGH `ReanimatedSwipeable`'],
 do='cùng hướng vuốt cùng việc trên mọi danh sách', dont='vuốt là lối duy nhất\nhơn 2 ô mỗi bên'),
 f'''
<div class="vx vx-stage">
 <span class="vx-cap">Thường</span>
 <div class="vx-card"><div class="vx-r nolead"><span class="n">Trường Mầm non Hoa Sen</span><span class="a m">186.000.000<i>đ</i></span><span class="s">DH-2611-010 · 3 cây</span></div></div>
 <span class="vx-cap">Đã vuốt trái</span>
 <div class="vx-swipe"><div class="acts"><span class="rd">{I('archive')}Lưu trữ</span><span class="del">{I('trash')}Xoá</span></div>
  <div class="vx-r nolead"><span class="n">Phạm Minh Đức</span><span class="a m">203.500.000<i>đ</i></span><span class="s">DH-2611-014 · 5 cây</span></div></div>
</div>''')

add('SearchScreen', 'Tìm & lọc', 330, doc('SearchScreen', 'Màn tìm toàn app: ô tìm focus sẵn, tìm gần đây, kết quả nhóm theo loại.',
 anatomy='''- Ô tìm cao 44 viên thuốc, vòng `focus`, "Huỷ" chữ phải.
- Chưa gõ: "GẦN ĐÂY" — dòng 48 (đồng hồ + chữ + ✕ xoá từng mục) + "Xoá hết".
- Đang gõ: kết quả nhóm theo loại (Khách · Đơn · Sản phẩm), tối đa 3 mỗi nhóm + "Xem tất cả"; tô phần khớp.
- Không thấy: một câu + gợi ý sửa.''',
 states='Kết quả sau 250–300ms ngừng gõ; giữ bàn phím khi cuộn nhẹ.',
 a11y='Đọc số kết quả khi đổi ("12 kết quả").',
 maps=['`SearchAnchor` / màn riêng + `TextField(autofocus: true)`', '`.searchable` + `.searchSuggestions`', '`SearchBar(expanded = true)`', 'màn riêng + `TextInput autoFocus`'],
 dont='màn tìm trống trơn khi chưa gõ',
 learn='GolfLogix · Course Search; OKX · Asset Picker.'),
 f'''
<div class="vx vx-stage">
 <div class="vx-sfield"><div class="vx-search">{I('search')}<span>minh đ</span></div><span class="vx-btn text">Huỷ</span></div>
 <div class="vx-gl" style="padding:0"><span>Gần đây</span><span class="s" style="color:var(--accent)">Xoá hết</span></div>
 <div class="vx-recent">{I('clock')}<span>Hoa Sen</span>{I('x')}</div>
 <div class="vx-gl" style="padding:0"><span>Khách · 2</span></div>
 <div class="vx-card"><div class="vx-r nolead vx-hit"><span class="n">Phạm <b>Minh Đ</b>ức</span><span class="a"></span><span class="s">0912 345 678</span></div></div>
</div>''')

add('SettingsRow', 'Nhập liệu', 330, doc('SettingsRow', 'Dòng cài đặt: ô icon màu + nhãn + giá trị / › / công tắc. Nhóm trong thẻ bo góc trên nền xám.',
 anatomy='Cao ≥ 48; ô icon 28–30 bo 8 nền tông; nhãn 16 (+ phụ 13 `muted`); phải: giá trị `muted` + › hoặc công tắc 51 × 31 (bật: `accent`, tắt: `fill-strong` + viền `field-edge`). Kẻ thụt từ chữ.',
 states='Hai giá trị → công tắc; ≥ 3 giá trị (Giao diện: Sáng / Tối / Theo hệ thống) → giá trị + › mở danh sách chọn. Công tắc có hiệu lực ngay, không nút Lưu. Nhóm thông báo: công tắc tổng ở đầu, tắt tổng làm mờ các dòng con. Mục nguy hiểm: thẻ riêng cuối, chữ `danger-ink`.',
 a11y='Công tắc đọc nhãn + trạng thái; dòng › là một nút.',
 maps=['`Switch.adaptive` / `CupertinoListTile` + `CupertinoSwitch`', '`Form { Section { Toggle; NavigationLink } }`', '`ListItem(trailingContent = { Switch(...) })`', '`Switch` + `Pressable` row'],
 do='giá trị hiện tại bên phải ("Theo hệ thống")', dont='› trên dòng có công tắc\nnút Lưu cho trang công tắc',
 learn='Hinge · Notifications (công tắc tổng); Dropbox · Settings (mục nguy hiểm thẻ riêng); Grok · Data Controls.'),
 f'''
<div class="vx vx-stage">
 <div class="vx-card">
  <div class="vx-set"><span class="ic tb">{I('bell')}</span><span class="t">Thông báo<small>Đơn mới, tin nhắn</small></span><span class="vx-sw"></span></div>
  <div class="vx-set"><span class="ic tv">{I('moon')}</span><span class="t">Giao diện</span><span class="v">Theo hệ thống{I('chev-r')}</span></div>
  <div class="vx-set"><span class="ic tt">{I('globe')}</span><span class="t">Ngôn ngữ</span><span class="v">Tiếng Việt{I('chev-r')}</span></div>
  <div class="vx-set"><span class="ic tn">{I('shield')}</span><span class="t">Khoá bằng Face ID</span><span class="vx-sw off"></span></div>
 </div>
 <div class="vx-card"><div class="vx-set danger"><span class="ic tr">{I('logout')}</span><span class="t">Đăng xuất</span></div></div>
</div>''')

add('ChartCard', 'Dữ liệu', 330, doc('ChartCard', 'Thẻ biểu đồ: một số lớn, một kỳ, một điểm nổi.',
 anatomy='Số tổng 28–44 trên cùng + so kỳ trước (▲ 12% `success-ink` / ▼ `danger-ink`, luôn có dấu) → chọn kỳ (Segmented 32) → biểu đồ 180–240: chỉ cột / điểm đang chọn màu `accent` có nhãn giá trị, còn lại `fill-strong` → trục 11 `muted`. Mục tiêu: nét đứt có nhãn.',
 states='Chạm cột: chuyển điểm nổi + số trên cùng đổi theo. Chưa có số liệu: giữ khung + chọn kỳ, ghi "Chưa có số liệu".',
 a11y='Biểu đồ có tóm tắt đọc được ("Doanh thu 7 ngày, cao nhất thứ Sáu 48.200.000đ") và lối xem dạng bảng.',
 maps=['`fl_chart`', 'Swift Charts (`Chart { BarMark }`)', 'Vico', '`victory-native` / `react-native-gifted-charts`'],
 do='chú giải ghi cả % và giá trị\nsố trên trục được viết gọn (48tr), số trong thân luôn đủ', dont='nhiều màu cho một chuỗi\nbiểu đồ 3D, bóng, gradient trang trí',
 learn='Stepz; SnapCal · Nutrition Progress; CryptoRank · Portfolio; CoinGecko.'),
 f'''
<div class="vx vx-stage"><div class="vx-card vx-chart">
 <div class="vx-row" style="justify-content:space-between"><span style="font-size:13px;color:var(--muted);font-weight:500">Doanh thu 7 ngày</span><span class="vx-delta">▲ 12% so tuần trước</span></div>
 <span class="big m">186.400.000<i>đ</i></span>
 <div class="vx-bars"><span class="goal" style="bottom:70%"></span><i style="height:38%"></i><i style="height:52%"></i><i style="height:30%"></i><i style="height:61%"></i><i class="on" data-v="48,2tr" style="height:84%"></i><i style="height:45%"></i><i style="height:22%"></i></div>
 <div class="vx-axis"><span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span></div>
</div></div>''')

add('ProfileHeader', 'Dữ liệu', 300, doc('ProfileHeader', 'Đầu màn hồ sơ người / khách / nhân viên: ai, vai trò, và 3 việc hay làm nhất.',
 anatomy='Avatar 72–88 giữa (hoặc trái khi màn dày dữ liệu) → tên 22–28 (xuống dòng, không cắt) → một dòng vai trò / mã 14 `muted` → hàng 3 ô hành động nhanh cao 60 (icon 20 + nhãn 12 `accent`).',
 states='Thiếu dữ liệu (không có số điện thoại): ô hành động mờ + chạm thì gợi ý thêm.',
 a11y='Tên là heading; ô hành động đọc "Gọi Phạm Minh Đức".',
 maps=['`Column` + `CircleAvatar` + `Row` nút', '`VStack` + `Label` buttons', '`Column` + `Row` + `FilledTonalButton`', '`View` + `Pressable` row'],
 dont='ảnh bìa lớn không thông tin\nhơn 4 ô hành động',
 learn='Amble · Public Profile; Mindvalley · Profile; Danh bạ iOS.'),
 f'''
<div class="vx vx-stage"><div class="vx-prof">
 <span class="vx-av">MĐ</span><b>Phạm Minh Đức</b><small>Khách sỉ · KH-00142</small>
 <div class="vx-qa"><span>{I('phone')}Gọi</span><span>{I('message')}Nhắn</span><span>{I('mail')}Email</span></div>
</div></div>''')

add('OnboardingStep', 'Luồng', 400, doc('OnboardingStep', 'Một bước giới thiệu đầu: một câu hỏi, các lựa chọn ô lớn, nút Tiếp ở đáy.',
 anatomy='Hàng đầu: ‹ + thanh tiến độ phân đoạn (4, bo 2) cùng hàng, "Bỏ qua" chữ phải khi bỏ được → câu hỏi 26–30 đậm ≤ 2 dòng → lựa chọn ô 56–64 (viền `field-edge`; chọn: `accent-tint` + viền 2 `accent` + ✓ tròn) hoặc chip 44 cho chọn nhiều → nút Tiếp full ngang ở đáy, khoá đến khi chọn.',
 states='Chọn: ✓ bật ra `ease-pop`; một lựa chọn → tự sang bước sau 300ms được. Đếm "1 / 3" khi chuỗi ngắn.',
 a11y='Câu hỏi là heading; lựa chọn là nhóm radio / checkbox.',
 maps=['`PageView` hoặc route mỗi bước + `go_router` replace', '`NavigationStack` + `path`', '`HorizontalPager` / Navigation', 'expo-router stack + `router.replace` cuối luồng'],
 do='một quyết định mỗi bước; ≤ 5–7 bước\nhiện kết quả cá nhân hoá ở cuối', dont='hỏi rồi không dùng câu trả lời\nquay lại được sau khi hoàn tất (cửa một chiều)',
 learn='Hinge (một câu mỗi màn, ô focus sẵn); Cal Scanner · Goal Selection; Facetune (1 of 3 + Skip); Jamie · Role Selection.'),
 f'''
<div class="vx vx-stage">
 <div class="vx-stephd"><span class="vx-ib" aria-label="Quay lại">{I('chev-l')}</span><span class="vx-steps"><i class="on"></i><i class="on"></i><i></i><i></i></span><span class="vx-btn text">Bỏ qua</span></div>
 <div class="vx-q">Cửa hàng của bạn bán gì?</div>
 <div class="vx-opt on"><span>Nhạc cụ</span><span class="ck">{I('check')}</span></div>
 <div class="vx-opt"><span>Thời trang</span><span class="ck"></span></div>
 <div class="vx-opt"><span>Đồ gia dụng</span><span class="ck"></span></div>
 <button class="vx-btn primary lg">Tiếp</button>
</div>''')

add('PermissionPrimer', 'Luồng', 380, doc('PermissionPrimer', 'Màn mồi trước hộp thoại quyền hệ điều hành: nói vì sao, ngay trước khi cần.',
 anatomy='''- **Một quyền:** icon / hình nhỏ + tiêu đề lợi ích ("Biết ngay khi có đơn mới") + "Bật" chính + "Để sau" chữ. Hộp thoại hệ thống hiện trên chính nền này.
- **Một việc cần nhiều quyền** (quay video = camera + micro): danh sách — mỗi dòng ô icon + tên quyền + lý do 13 + trạng thái (chấm `success-ink` "Đã bật" / `muted` "Chưa"); "Cho phép" hỏi lần lượt.
- Quyền dễ hiểu, xin lại được (camera khi bấm "Chụp"): hộp thoại hệ thống thẳng, không cần màn mồi.''',
 states='Bị từ chối: không hỏi lại mỗi lần; tính năng có lối khác hoặc `Banner` "Mở Cài đặt".',
 a11y='Trạng thái quyền đọc bằng chữ, không chỉ chấm màu.',
 maps=['`permission_handler`', '`AVCaptureDevice.requestAccess` / `UNUserNotificationCenter`', '`rememberLauncherForActivityResult(RequestPermission())`', '`expo-camera` / `expo-notifications` `requestPermissionsAsync`'],
 dont='xin mọi quyền lúc mở app\nhộp thoại hệ thống trên màn trắng',
 learn='ProCamera (danh sách + trạng thái); Onoff, Findo (danh sách lý do); Hinge (hộp thoại trên nền lợi ích); Cleanup · Go to Settings.'),
 f'''
<div class="vx vx-stage">
 <div class="vx-q" style="font-size:22px">Cho phép để quay video sản phẩm</div>
 <div class="vx-card">
  <div class="vx-perm"><span class="ic tb">{I('camera')}</span><span class="t">Camera<small>Quay sản phẩm</small></span><span class="st" style="color:var(--success-ink)">Đã bật</span></div>
  <div class="vx-perm"><span class="ic tv">{I('image')}</span><span class="t">Ảnh<small>Lưu video vào máy</small></span><span class="st" style="color:var(--muted)">Chưa</span></div>
  <div class="vx-perm"><span class="ic tr">{I('mic')}</span><span class="t">Micro<small>Ghi tiếng khi quay</small></span><span class="st" style="color:var(--muted)">Chưa</span></div>
 </div>
 <button class="vx-btn primary lg">Cho phép</button>
 <span class="vx-btn text" style="align-self:center">Để sau</span>
</div>''')

add('Paywall', 'Luồng', 520, doc('Paywall', 'Màn nâng cấp minh bạch: lợi ích, gói, dòng thời gian dùng thử, giá đủ.',
 anatomy='''✕ tròn rõ (≥ 3:1) góc trên + "Khôi phục mua" (góc trên hoặc chân trang) → lợi ích 3–4 dòng icon + cụm từ → 2 thẻ gói (gói chọn viền 2 `accent`, nhãn "Tiết kiệm 40%" chỉ khi đúng) → dòng thời gian 3 mốc: Hôm nay (mở khoá) · trước 2 ngày (nhắc) · ngày trừ tiền → nút chính nêu hành động + giá → dòng giá ngay dưới nút → Điều khoản · Quyền riêng tư.''',
 states='Đang mua: khoá nút, vòng trong nút. Mua xong: cửa một chiều — thay màn bằng màn chào mừng gói.',
 a11y='Giá đọc đầy đủ kỳ hạn; ✕ có nhãn "Đóng".',
 maps=['`purchases_ui_flutter` (RevenueCat) / `in_app_purchase`', '`SubscriptionStoreView` (StoreKit)', 'Play Billing + màn tự dựng', '`react-native-purchases-ui` / `expo-iap`'],
 do='"Trả hôm nay 0đ"\nnhắc trước khi hết dùng thử', dont='✕ mờ hoặc hiện trễ\nđếm ngược giả\nchọn sẵn gói đắt mà không nói',
 learn='Facetune, Dropbox, Cleanup (dòng thời gian dùng thử); RISE (nhắc trước khi hết hạn); ChatGPT (so sánh Free / Plus); Repost+ (mẫu xấu: ✕ mờ).'),
 f'''
<div class="vx vx-stage">
 <div class="vx-row" style="justify-content:space-between"><span class="vx-btn text" style="color:var(--muted)">Khôi phục mua</span><span class="vx-close" aria-label="Đóng">{I('x')}</span></div>
 <div class="vx-q" style="font-size:24px">Mở khoá báo cáo và kho không giới hạn</div>
 <div class="vx-plans"><div class="vx-plan on"><span class="tag">Tiết kiệm 40%</span><small>Năm</small><b class="m">990.000đ</b><small>82.500đ/tháng</small></div><div class="vx-plan"><small>Tháng</small><b class="m">139.000đ</b><small>&nbsp;</small></div></div>
 <div class="vx-tl">
  <div><span class="d tb">{I('unlock')}</span><b>Hôm nay</b><small>Dùng đủ tính năng, trả 0đ</small></div>
  <div><span class="d to">{I('bell')}</span><b>Ngày 5</b><small>Nhắc trước khi hết dùng thử</small></div>
  <div><span class="d tn">{I('cash')}</span><b>Ngày 7</b><small>Trừ 990.000đ, huỷ được trước đó</small></div>
 </div>
 <button class="vx-btn primary lg">Dùng thử 7 ngày</button>
 <span class="vx-fine">7 ngày miễn phí, sau đó 990.000đ/năm · <u>Điều khoản</u> · <u>Quyền riêng tư</u></span>
</div>''')

add('OtpField', 'Nhập liệu', 230, doc('OtpField', 'Ô mã một lần: 6 ô, tự điền từ SMS / email, dán là đủ.',
 anatomy='6 ô 44–48 × 56, khe 8, bo 12, viền `field-edge`; ô hiện tại vòng `focus` 2 + con trỏ. Chữ số 24/700 tabular. Dưới: "Gửi lại mã sau 0:30" → thành nút chữ khi hết giờ.',
 states='Đủ 6 số: tự gửi. Sai: rung nhẹ + viền `danger-ink` + câu "Mã không đúng — còn 2 lần"; giữ số để sửa. Hết hạn: "Mã hết hạn — Gửi lại".',
 a11y='Một ô nhập thật (6 ô chỉ là hình) để trình đọc và tự điền hoạt động.',
 maps=['`pinput` + `AutofillHints.oneTimeCode`', '`TextField` + `.textContentType(.oneTimeCode)`', '`BasicTextField` + `KeyboardType.NumberPassword` + SMS Retriever', '`TextInput textContentType="oneTimeCode" autoComplete="sms-otp"`'],
 dont='6 ô nhập thật riêng (phá tự điền và dán)\nxoá cả mã khi sai',
 learn='Facetune · OTP; ChatGPT · Verify; NYT Cooking (lối thay thế "Gửi mã qua email").'),
 f'''
<div class="vx vx-stage" style="align-items:center">
 <div class="vx-q" style="font-size:20px;text-align:center">Nhập mã gửi tới 0912 •••• 78</div>
 <div class="vx-otp"><span>4</span><span>8</span><span>2</span><span class="cur"></span><span></span><span></span></div>
 <span style="font-size:13px;color:var(--muted)">Gửi lại mã sau 0:24</span>
</div>''')

add('Stepper', 'Nhập liệu', 150, doc('Stepper', 'Tăng / giảm số lượng nhỏ (1–99) mà không cần bàn phím.',
 anatomy='Viên thuốc `fill` cao 36; hai nút 44 rộng (− / +) `accent`; số giữa 16/600 tabular, rộng tối thiểu 32. Chạm số → bàn phím số để gõ nhanh số lớn.',
 states='Ở giới hạn: nút tương ứng `muted` và khoá. Nhấn giữ: tăng nhanh dần. Về 0 trong giỏ: hỏi "Bỏ khỏi đơn?" bằng toast hoàn tác, không hộp thoại.',
 a11y='Vai trò adjustable: vuốt lên / xuống đổi giá trị; đọc "Số lượng, 2".',
 maps=['tự dựng `Row` + `IconButton`', '`Stepper(value:in:)`', 'tự dựng `Row` + `IconButton`', 'tự dựng `Pressable` + `accessibilityActions`'],
 dont='stepper cho số tiền hay số > 99',
 learn='Uber · Toppings; Apple Store · Bag.'),
 f'''
<div class="vx vx-stage"><div class="vx-row" style="justify-content:space-between">
 <span>Ghế đàn KAWAI</span><span class="vx-stepper"><span aria-label="Bớt">{I('minus')}</span><b>2</b><span aria-label="Thêm">{I('plus')}</span></span>
</div><div class="vx-row" style="justify-content:space-between">
 <span>Khăn phủ đàn</span><span class="vx-stepper"><span class="off" aria-label="Bớt, đang ở tối thiểu">{I('minus')}</span><b>1</b><span aria-label="Thêm">{I('plus')}</span></span>
</div></div>''')

# ---------------- GHI ----------------
ALL = [(n, g, h, R.get(n, r), b) for (n, g, h, r, b) in C] + NEW
assert all(n in R for n, *_ in C), [n for n, *_ in C if n not in R]
for name, group, height, readme, body in ALL:
    d = os.path.join(ROOT, name); os.makedirs(d, exist_ok=True)
    io.open(os.path.join(d, 'README.md'), 'w', encoding='utf-8', newline='\n').write(readme)
    html = (f'<!-- @dsCard group="{group}" height={height} -->\n<!doctype html>\n<html>\n<head><meta charset="utf-8"><title>{name}</title>'
            f'<style>html,body{{margin:0;background:var(--canvas)}}</style></head>\n<body>\n{body.strip()}\n</body>\n</html>\n')
    io.open(os.path.join(d, 'preview.html'), 'w', encoding='utf-8', newline='\n').write(html)
print('components', len(ALL), [n for n, *_ in NEW])
