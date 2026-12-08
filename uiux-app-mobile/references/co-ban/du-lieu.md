# Thành phần cơ bản — Dữ liệu (11 thẻ)

Tổng, biểu đồ, danh sách, nhãn, người, tiến độ, dòng thời gian, tin: TotalCard · ChartCard · GroupList · SwipeRow · StatusLabel · Badge · Avatar · Progress · Timeline · ChatBubble · ProfileHeader. Mục lục, ánh xạ widget và vòng đời: `../thanh-phan-37.md`; "QĐ n" / "#n" = `nghien-cuu/_quyet-dinh-gop.md`.

## TotalCard

Khối tổng: một số chính + tối đa 3 số phụ trong một thẻ, kèm hình tỉ lệ khi có nghĩa.

### Giải phẫu và số đo
Thẻ `card` bo `radius-group`, đệm 12–14 dọc / 16 ngang, `shadow-card`.
1. Nhãn 13/500 `muted` trái + phụ phải ("4 đơn").
2. Số chính `money-hero` 32/700 khít −0.03em, đơn vị 0.56em `muted`, chữ số đều độ rộng.
3. Hình tỉ lệ: vòng 44 cạnh số (màn có nút nổi — không thêm chiều cao) hoặc thanh 8 dưới số (màn không nút nổi, kể cả màn có khay đáy). Mục tiêu / mốc: thanh + nhãn 13 dưới ("28/35 tới mốc · Thưởng 5.000.000đ"). Màu đoạn = màu nhãn trạng thái tương ứng; màu khớp nhãn thì không chú thích chữ.
4. Số phụ (≤ 3): lưới 1.4fr 1fr 1fr sau kẻ `sep`, cách 12; số `stat` 15/600, nhãn 12 `muted`.

### Trạng thái
Giá trị đổi: đếm sang số mới `dur-count`. Đang tải: khung xương đúng hình.

### Trợ năng
Hình tỉ lệ có nhãn đọc đủ số ("Đã thu 389.500.000 đồng, còn 122.500.000 đồng").

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `Card` + `Text` (`FontFeature.tabularFigures()`) | `GroupBox` / `VStack` + `.monospacedDigit()` | `Card` + `Text(fontFeatureSettings = "tnum")` | `View` + `fontVariant: ["tabular-nums"]` |

### Nên / không nên
- Nên: một khối tổng một màn
- Nên: số đủ, không viết tắt
- Không: dải 4–6 ô KPI rời cùng trọng lượng

### Học từ app thật
Stepz · Dashboard; Bend · Stats (nhãn HOA nhỏ trên, số lớn dưới); Billdu · Overview.

## ChartCard

Thẻ biểu đồ: một số lớn, một kỳ, một điểm nổi.

### Giải phẫu và số đo
Số tổng 28–44 trên cùng + so kỳ trước (▲ 12% `success-ink` / ▼ `danger-ink`, luôn có dấu) → chọn kỳ (Segmented 32) → biểu đồ 180–240: chỉ cột / điểm đang chọn màu `accent` có nhãn giá trị, còn lại `fill-strong` → trục 11 `muted`. Mục tiêu: nét đứt có nhãn.

### Trạng thái
Chạm cột: chuyển điểm nổi + số trên cùng đổi theo. Chưa có số liệu: giữ khung + chọn kỳ, ghi "Chưa có số liệu".

### Trợ năng
Biểu đồ có tóm tắt đọc được ("Doanh thu 7 ngày, cao nhất thứ Sáu 48.200.000đ") và lối xem dạng bảng.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `fl_chart` | Swift Charts (`Chart { BarMark }`) | Vico | `victory-native` / `react-native-gifted-charts` |

### Nên / không nên
- Nên: chú giải ghi cả % và giá trị
- Nên: số trên trục được viết gọn (48tr), số trong thân luôn đủ
- Không: nhiều màu cho một chuỗi
- Không: biểu đồ 3D, bóng, gradient trang trí

### Học từ app thật
Stepz; SnapCal · Nutrition Progress; CryptoRank · Portfolio; CoinGecko.

## GroupList

Danh sách nhóm: đầu nhóm CHỮ HOA nhỏ + tổng phải, các dòng trong một thẻ bo góc trên nền `canvas`. Kiểu dòng phổ biến nhất (~45% app doanh thu cao).

### Giải phẫu và số đo
| Kiểu dòng | Đầu dòng | Phải | Cao |
|---|---|---|---|
| Tiền / số | không | số canh phải + nhãn | 60–72 (2 dòng) |
| Vật | ô 36–40 (ảnh thật / icon loại) | số / nhãn | 60–72 |
| Người | avatar 32–48 | giờ / vai trò | 60–80 |
| Thuộc tính | icon 20 `muted` | giá trị `muted` + › | 48–52 |
Đệm 10–12 / 16; kẻ `sep` thụt bắt đầu từ chỗ chữ bắt đầu (có ô 36: 16 + 36 + 10 = 62). Tên tối đa 2 dòng; dòng phụ được xuống dòng — không cắt giờ, ngày, trạng thái.
Dòng 2 hàng là lưới 2 × 2: tên (`row-title`, ≤ 2 dòng) · tiền (`row-money`, không xuống dòng, canh phải) / phụ (`row-sub`) · nhãn trạng thái (canh phải). Cột phải co theo nội dung, cột trái nhận phần còn lại.
Đầu nhóm bên phải: tổng tiền nhóm **hoặc** một hành động chữ — không cả hai. Thêm mục: dòng "Thêm …" (icon + chữ `accent`) cuối nhóm. Chọn một mục: ✓ `accent` bên phải, không tô nền.

### Trạng thái
Nhấn: đổi nền `fill`, không co. Danh sách dài: đầu nhóm dính khi cuộn (chuyển trạng thái phẳng → nền đặc + kẻ mảnh theo `03-bo-cuc.md` § Cuộn và mép); theo chữ cái → thanh chữ cái phải.

### Trợ năng
Một dòng là một phần tử đọc: tên → giá trị → trạng thái. › không đọc riêng.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `CupertinoListSection.insetGrouped` / `ListView.builder` + `Card` | `List { Section }` + `.listStyle(.insetGrouped)` | `LazyColumn` + `stickyHeader` + `ListItem` | `SectionList` / `FlashList` + `stickySectionHeadersEnabled` |

### Nên / không nên
- Nên: tổng đầu nhóm cộng đúng
- Nên: › chỉ khi dòng mở màn khác; dòng có công tắc không có ›
- Không: mỗi mục một thẻ có bóng
- Không: ô đầu dòng cho dòng tiền (làm tên xuống dòng)
- Không: nút xoá lặp ở từng dòng (dùng vuốt dòng hoặc chế độ sửa)

### Học từ app thật
Hours Tracker · More Menu; WhatsApp · Chats; Grok · Data Controls; Kraken.

## SwipeRow

Vuốt dòng để làm nhanh việc thường gặp (đã đọc, lưu trữ, xoá) — luôn có lối tương đương bằng nút.

### Giải phẫu và số đo
Vuốt trái lộ tối đa 2 ô 72–76 rộng: ô trong là việc an toàn (`accent`), ô ngoài là phá huỷ (`danger-ink`). Vuốt hết cỡ = làm việc ở ô ngoài. Icon 20 + nhãn 12.

### Trạng thái
Phân tách rõ **vuốt để lộ** (bắt buộc cho thao tác phá huỷ không đảo được: dừng snap lộ đủ nút, **không** cho vuốt hết cỡ thực thi ngay) và **vuốt hết cỡ thực thi** (chỉ cho việc nhẹ đảo được: rung nhẹ ở ngưỡng kích ~20%, chốt khi qua ~80% + thu dòng + toast "Hoàn tác", chuyển focus sang dòng kế). Nghĩa vuốt không đổi theo trạng thái dòng; ô lộ ra không che tên dòng; tránh đặt vuốt từ mép trái đụng cử chỉ Back hệ thống của iOS.

### Trợ năng
Thao tác vuốt có trong menu trợ năng của dòng (custom actions) và trong "…" của dòng / màn chi tiết (WCAG 2.5.1).

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `flutter_slidable` / `Dismissible` | `.swipeActions(edge: .trailing)` | `SwipeToDismissBox` | RNGH `ReanimatedSwipeable` |

### Nên / không nên
- Nên: cùng hướng vuốt cùng việc trên mọi danh sách
- Không: vuốt là lối duy nhất
- Không: hơn 2 ô mỗi bên

## StatusLabel

Nhãn trạng thái có nền, luôn có chữ.

### Giải phẫu và số đo
Cao 22, đệm 8, bo `radius-label` 6, chữ 12/600.
| Tông | Nền / chữ | Nghĩa |
|---|---|---|
| blue | `accent-tint` / `accent-ink` | đang tiến hành |
| amber | `warning-tint` / `warning-ink` | cần chú ý, chưa xong |
| red | `danger-tint` / `danger-ink` | lỗi, quá hạn |
| green | `success-tint` / `success-ink` | hoàn tất |
| gray | `fill` / `ink-2` | trung tính |

### Trạng thái
Đổi trạng thái: đổi màu tại chỗ `dur-base`.

### Trợ năng
Mọi cặp nền/chữ ≥ 4.5:1 ở Sáng, Tối, Tương phản cao (đã đo). Nghĩa nằm ở chữ, không chỉ ở màu; thêm icon / ký hiệu khi trạng thái quan trọng. ≤ 5–6 loại trạng thái một màn; gộp nhiều trạng thái → màu mức chú ý cao nhất. Không cần hành động → chữ thường, không nhãn màu.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `Container` + `Text` | `Text` + `.padding` + `.background(in: .rect(cornerRadius: 6))` | `Surface(shape = RoundedCornerShape(6.dp))` + `Text` | `View` + `Text` |

### Nên / không nên
- Nên: tối đa một nhãn mỗi dòng
- Không: chỉ đổi màu chữ không nền
- Không: màu tự chọn ngoài 5 tông

## Badge

Viên đếm số việc phải xử lý; chấm cho "có mới" không cần số.

### Giải phẫu và số đo
**Điều hướng** (tab, ô ứng dụng, chuông, danh bạ): mặc định chấm `notify-dot` 9–10 + vòng 2 màu nền, thẳng (không nghiêng), không số. Gói chọn oval số (HIG): oval cao 18–20 nền `notify-dot` chữ trắng 12/600, ≤ 4 ký tự ("99+"), chỉ cho việc phải xử lý.
**Ngoại lệ có điều kiện — số trên điều hướng**: icon giỏ hàng mang số món (+ tạm tính tuỳ chọn) vì con số chính xác có nghĩa; đồng hồ đang chạy (đếm giờ, chuyến đang đi).
**Số đếm trong nội dung** (thanh chọn, chip, đầu nhóm): viên cao 20, rộng tối thiểu 20, đệm 6, chữ 11.5–12/600 tabular; "cần xử lý" = `danger-tint` / `danger-ink`, còn lại `muted`; > 99 → "99+". `badge-bg` / `badge-ink` chỉ khi gói cố ý chọn huy hiệu số để khớp web.

### Trạng thái
Lần đầu xuất hiện: bật ra `ease-pop`; số đổi tại chỗ, không nảy.

### Trợ năng
Đọc kèm phần tử chứa nó ("Hộp thư, 22 chưa đọc").

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `Badge(label:)` | `.badge(22)` | `BadgedBox(badge = { Badge { Text("22") } })` | `tabBarBadge` / `View` tuyệt đối |

### Nên / không nên
- Nên: số đếm "cần xử lý" đặt ở chỗ người dùng xử lý (thanh chọn "Quá hạn 10")
- Không: số trên huy hiệu điều hướng khi gói chọn chấm (trừ giỏ hàng, đồng hồ); huy hiệu vàng
- Không: chấm đỏ dưới 3:1 với nền kề
- Không: viên đỏ cho mọi số đếm
- Không: số cho "có gì mới"

## Avatar

Ảnh hoặc chữ cái đầu của người: tròn; 32 trong dòng, 36 trên thanh, 48 trong hộp thư, 72–88 trong hồ sơ.

### Giải phẫu và số đo
Chữ cái: hai chữ đầu tên, 40% đường kính, nền `fill` chữ `ink-2`; chính mình: `accent-tint` / `accent-ink`. Huy hiệu kênh 16 góc dưới phải, viền nền 2. Nhóm: chồng lệch −6, tối đa 3 + "+2".

### Trạng thái
Ảnh đang tải: hiện chữ cái, mờ dần sang ảnh `dur-fast`. Trực tuyến: chấm `success-ink` 10 góc dưới.

### Trợ năng
Avatar trang trí cạnh tên → ẩn khỏi trình đọc; avatar đứng một mình → nhãn là tên người.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `CircleAvatar` | `AsyncImage` + `.clipShape(.circle)` | `AsyncImage` (Coil) + `CircleShape` | `Image` / `expo-image` + `borderRadius` |

### Nên / không nên
- Không: ảnh minh hoạ ngẫu nhiên thay chữ cái

## Progress

Thanh và vòng tiến độ — luôn kèm số.

### Giải phẫu và số đo
Thanh 4–8 bo tròn hẳn: rãnh `fill-strong`, phần đạt `accent`; nhãn dưới ("28/35 · còn 7"). Vòng 22 (trong dòng) hoặc 120–200 (mục tiêu, số % 28–40 giữa). Nhiều đoạn: khe 3, mỗi đoạn một màu trạng thái.

### Trạng thái
Lần đầu: lấp từ 0 `dur-fill`, trễ 90ms. 0%: vẫn hiện rãnh. Không biết trước: thanh chạy vô định + câu trạng thái ("Đang phân tích 3/10 ảnh").

### Trợ năng
Vai trò progressbar, đọc giá trị và tối đa. Phần đạt và mỗi đoạn màu ≥ 3:1 với nền kề (dấu không chữ, WCAG 1.4.11) — đoạn `warning-mark` dùng giá trị đã sửa ở 2.0.0. Tiến độ tính từ điểm xuất phát thật, không bịa tiến độ giả.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `LinearProgressIndicator(value:)` / `CircularProgressIndicator` | `ProgressView(value:)` / `Gauge` | `LinearProgressIndicator(progress = { … })` | `View` + Reanimated / `react-native-progress` |

### Nên / không nên
- Nên: kèm số đếm hoặc phần còn lại
- Không: thanh không nhãn

### Học từ app thật
InnerNow; FamilyWall · Budget ("còn 415"); MeAgain (vòng mục tiêu).

## Timeline

Dòng hoạt động theo thời gian: avatar, tên, giờ, nội dung, ảnh xem trước; đường nối cho một chuỗi.

### Giải phẫu và số đo
Lưới 32 | nội dung, khe 12; đường nối 2 `sep`; ảnh 72 bo 10, tối đa 3 + "+n". Nhóm theo Hôm nay / Hôm qua / ngày bằng `group-label`.

### Trạng thái
Chưa đọc: chấm 8 đầu dòng + tên đậm. Chấm mốc hiện tại `ink`; mốc khác `muted` (không bấm được → không `accent`). Đã xong: ✓ + chữ `success-ink`.

### Trợ năng
Mỗi mục đọc: ai → làm gì → khi nào.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `ListView` + `CustomPaint` (đường nối) | `List` + `overlay` đường | `LazyColumn` + `drawBehind` | `FlatList` + `View` đường |

### Nên / không nên
- Không: giờ tuyệt đối cho mục hôm nay (dùng 13:34, không 25/11/2026 13:34)

## ChatBubble

Bong bóng hội thoại và khung soạn.

### Giải phẫu và số đo
Bo `radius-bubble` 18–20; góc đuôi 4–6 (dưới phải khi gửi, dưới trái khi nhận). Gửi đi: `chat-out` (= `accent`) chữ `on-accent` — ngoại lệ có tên duy nhất của luật màu bốn nghĩa (nền không bấm được mà màu nhấn; quy ước nhận diện chủ thể toàn ngành, chương 04 luật 4). Thẻ trong tin (MessageCard) không lấy màu này. Nhận: `chat-in` mặc định `fill`, không bóng (`card` + `shadow-card` là lựa chọn gói). Rộng tối đa 75–80%. **Cụm** = tin liên tiếp cùng người gửi, mỗi tin cách tin trước ≤ 5 phút: trong cụm khe 2, giữa cụm 8–12; avatar chỉ ở tin cuối cụm. **Mốc giờ** chèn khi đổi ngày hoặc hai tin cách > 60 phút. Giờ 11 tabular ở tin cuối cụm hoặc chạm để hiện (gói chọn); ✓✓ khi đã nhận. Sàn chữ 11. Khung soạn (Composer, biến thể chat): + trái · ô gõ · phải: ô trống → 🎤 nếu kênh nhận tin thoại, kênh không nhận → gửi khoá; có chữ → gửi tròn `accent-fill`. Chip ngày dính đầu khi cuộn. Luật chat: #36.

### Trạng thái
Đang gửi: đồng hồ nhỏ; lỗi: ! đỏ + chạm để gửi lại. Tin mới khi đang đọc phía trên: nút "↓ 3 tin mới".

### Trợ năng
Đọc: người gửi → nội dung → giờ → trạng thái.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `flutter_chat_ui` / `ListView(reverse: true)` | `ScrollView` + `defaultScrollAnchor(.bottom)` | `LazyColumn(reverseLayout = true)` | `FlatList inverted` / `react-native-gifted-chat` |

### Nên / không nên
- Không: giờ trên mọi tin (gom theo cụm)
- Không: nhảy vị trí cuộn khi tin mới đến

### Học từ app thật
WhatsApp · Thread; Praktika · Tutor Conversation.

## ProfileHeader

Đầu màn hồ sơ người / khách / nhân viên: ai, vai trò, và 3 việc hay làm nhất.

### Giải phẫu và số đo
Avatar 72–88 giữa (hoặc trái khi màn dày dữ liệu) → tên 22–28 (xuống dòng, không cắt) → một dòng vai trò / mã 14 `muted` → hàng 3 ô hành động nhanh cao 60 (icon 20 + nhãn 12 `accent`).

### Trạng thái
Thiếu dữ liệu (không có số điện thoại): ô hành động mờ + chạm thì gợi ý thêm.

### Trợ năng
Tên là heading; ô hành động đọc "Gọi Phạm Minh Đức".

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `Column` + `CircleAvatar` + `Row` nút | `VStack` + `Label` buttons | `Column` + `Row` + `FilledTonalButton` | `View` + `Pressable` row |

### Nên / không nên
- Không: ảnh bìa lớn không thông tin
- Không: hơn 4 ô hành động

### Học từ app thật
Amble · Public Profile; Mindvalley · Profile; Danh bạ iOS.
