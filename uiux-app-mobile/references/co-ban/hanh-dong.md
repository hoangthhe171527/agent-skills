# Thành phần cơ bản — Hành động (8 thẻ)

Nút, menu, ô khu vực, sheet, hộp thoại, báo: Button · Fab · ActionMenu · AppTile · Sheet · ConfirmDialog · Toast · Banner. Mục lục, ánh xạ widget và vòng đời: `../thanh-phan-37.md`; "QĐ n" / "#n" = `nghien-cuu/_quyet-dinh-gop.md`.

## Button

Năm bậc nút. Mỗi màn hay sheet có **một** nút chính; tối đa **2 nút nổi bật** khi hai lựa chọn ngang hàng (Thêm vào giỏ / Mua ngay · Duyệt / Từ chối · Huỷ chuyến / Chờ) — phân bậc bằng **kiểu** (đặc vs viền / xám đặc), không bằng cỡ; hai nút cùng cỡ.

### Giải phẫu và số đo
| Bậc | Nền / chữ | Dùng |
|---|---|---|
| Chính | `accent-fill` / `on-accent` (đặc, không bóng màu) | việc chính |
| Phụ | `accent-tint` / `accent-ink` (hoặc viền `field-edge`) | việc thứ hai; lựa chọn ngang hàng với nút chính |
| Nhẹ | `fill` / `ink` | Huỷ, Lưu nháp |
| Chữ | trong / `accent` | Xem tất cả, Chọn |
| Xoá | trong / `danger-ink` (hoặc viền `danger-ink`) | Xoá, Đăng xuất, Từ chối |
Cao 44 trong thân, 50–56 ở đáy (full ngang), vùng chạm nút chính ≥ 56. Bo `radius-pill` hoặc `radius-control` — một kiểu cho cả app.
**Nút phá huỷ không là nút chính** (không đặc), dù là lựa chọn hay gặp nhất. Ngoại lệ duy nhất có nền đỏ đặc (`danger-ink` / chữ trắng): màn huỷ đơn / chuyến đang chạy, nơi huỷ là việc chính của màn. Nút xác nhận trong hộp thoại phá huỷ là chữ đỏ hệ thống, không nền.
Nút nằm trong thẻ / dòng ("Nhắc", "Xem") luôn là bậc phụ hoặc chữ, cao 32–36 (vùng chạm 44); nút chính chỉ ở đáy màn, khay hoặc sheet. Trong hàng ngang, nút chia đều bề rộng — không để nút giãn vô hạn.

### Trạng thái
Nhấn: co 0.97 `dur-fast` (Android: ripple). Khoá: độ đục 40% (vẫn đọc được) + chạm thì chỉ chỗ thiếu — chỉ khoá khi thiếu điều kiện ở form ngắn; chưa đủ điều kiện khác → giữ nút bấm được, đổi nhãn thành việc cần làm ("Nạp tiền", "Chọn cỡ") hoặc khi bấm chỉ ra chỗ thiếu; không có quyền → ẩn nút. Đang chạy: vòng nhỏ trong nút, khoá nút, nhãn được đổi ("Đang gửi…").

### Trợ năng
Nhãn là động từ + đối tượng ("Gửi báo giá"), không "OK". Vùng chạm ≥ 44.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `FilledButton` / `FilledButton.tonal` / `TextButton` | `.buttonStyle(.borderedProminent / .bordered / .borderless)`, `role: .destructive` | `Button` / `FilledTonalButton` / `TextButton` | `Pressable` + style theo bậc |

### Nên / không nên
- Nên: nhãn nói kết quả ("Dùng thử 7 ngày"); nút chốt tiền mang số tiền ("Đặt hàng · 1.250.000đ")
- Không: hai nút đặc cùng kiểu cạnh nhau; hai nút khác cỡ cho hai lựa chọn ngang hàng
- Không: màu nút tự chọn trong màn

### Học từ app thật
Hinge (nút tròn → gọn); ChatGPT (khoá: nền xám chữ nhạt); GoCoCo (nút phụ viền).

## Fab

Nút + tròn tạo mục mới của danh sách, nổi phía trên thanh tab.

### Giải phẫu và số đo
Tròn 52–56 (vùng chạm ≥ 56), `accent-fill`, + 24 nét 2.2 `on-accent` (mọi màn cùng một dấu +, không icon riêng), `shadow-primary` (xám mảnh, không bóng màu). Phải 16–20; cách mép trên thanh tab `fab-gap` 20. Biến thể: nút tròn cùng cao cạnh viên thuốc tab (ngoài thanh). Android M3: 56 (bo 16) / vừa 80 / lớn 96, cách mép 16. Chỉ cho việc tích cực (tạo, gửi, bắt đầu) — không cho xoá, lưu trữ.

### Trạng thái
Cuộn xuống: giữ nguyên (không ẩn) trừ khi che nội dung đọc. Nhiều loại tạo → mở sheet nhỏ liệt kê loại. Toast hiện: toast nằm trên Fab, Fab không chạy theo.

### Trợ năng
Nhãn "Tạo đơn", không "Thêm".

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `FloatingActionButton` (định kiểu theo token) trong `Stack` | `.overlay(alignment: .bottomTrailing)` + `Button` | `FloatingActionButton` trong `Scaffold` | `Pressable` tuyệt đối |

### Nên / không nên
- Nên: một nút + mỗi màn
- Không: che số / nhãn dòng cuối khi chưa cuộn
- Không: đặt ngang hàng thanh tab hay trong thanh tab (trừ biến thể nút tròn riêng cạnh viên thuốc)

### Học từ app thật
Calendly · Links List; Aura · Home (cạnh viên thuốc); Cronometer · Diary (giữa đáy).

## ActionMenu

Menu "…" neo vào nút: nơi duy nhất cho thao tác phụ của một màn hay một dòng.

### Giải phẫu và số đo
Nền `glass` hoặc `card` đặc + viền mảnh + `shadow-raised` (gói chọn), bo `radius-group`, rộng 220–240, mục cao 44: icon 20 + nhãn; mục đang chọn ✓ `accent`; nhóm cách bằng dải 6 `fill`; mục nguy hiểm `danger-ink` ở nhóm cuối. Lớp phủ sau menu chỉ tối nhẹ hoặc trong suốt, không nhoè.
≥ 6 thao tác → **sheet thao tác của đối tượng**: đầu = ô hình + tên + số chính của đối tượng, ✕ tròn 32 (trái trên iOS); (✚) 2 ô thao tác lớn cho hai việc hay dùng nhất; còn lại dòng có icon; "Xoá" chữ `danger-ink` cuối.
Mặc định số mục: ≤ 7; > 4 chia nhóm ≤ 4; hay dùng đầu, phá huỷ cuối; > 7 → danh sách có tìm. Menu con 1 cấp. Context menu (nhấn giữ) ẩn mục không áp dụng, menu thường làm mờ; mọi mục nhấn giữ phải có ở giao diện chính.
**Kiểu action sheet** — lựa chọn gắn với việc người dùng vừa làm (đóng phiếu có thay đổi: Xoá nháp · Lưu nháp · Tiếp tục sửa): tiêu đề 1 dòng, mục đỏ ở **trên cùng**, Huỷ / "Tiếp tục sửa" ở **dưới cùng**, không cuộn. iOS `.confirmationDialog`; Android: sheet đáy cùng thứ tự.

### Trạng thái
Mở: nở từ góc nút 0.95→1 trong 180ms; đóng khi chạm ngoài.

### Trợ năng
Focus vào mục đầu khi mở; đóng thì về nút "…".

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `MenuAnchor` / `PopupMenuButton` / `CupertinoContextMenu` | `Menu { … } label: { … }` / `.contextMenu` | `DropdownMenu` + `DropdownMenuItem` | `@react-native-menu/menu` / zeego |

### Nên / không nên
- Không: icon rời trên thanh cho mọi thao tác
- Không: mỗi thao tác một sheet riêng

## AppTile

Ô khu vực trên màn bệ phóng (app nhiều khu vực) và viên "Cần chú ý".

### Giải phẫu và số đo
Ô icon 52–64 bo 16–20, nền `tone-*-bg`, icon 28–30 `tone-*-fg` (hoặc ô tông đặc + icon trắng — gói chọn một kiểu); dưới: tên 15/600 + mô tả 12 `muted` ≤ 2 dòng; chấm `notify-dot` góc trên phải. Lưới 3 cột (390), 4 cột (≥ 600; hoặc ở 390 khi ô ≤ 58 và chỉ có tên). Viên Cần chú ý: cao 40, ô tông 28 + tên + số đếm.

### Trạng thái
Chạm: co 0.97. Nhấn giữ: lối tắt (menu).

### Trợ năng
Đọc: tên → mô tả → số việc.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `GridView.count(crossAxisCount: 3)` | `LazyVGrid(columns: 3)` | `LazyVerticalGrid(GridCells.Fixed(3))` | `FlatList numColumns={3}` |

### Nên / không nên
- Nên: mỗi khu vực một tông cố định, khớp web
- Không: lưới 4 cột với nhãn bị cắt
- Không: màu nhấn cho mọi ô

## Sheet

Sheet đáy cho một việc ngắn trên đối tượng: ghi, chọn, lọc, sửa một giá trị.

### Giải phẫu và số đo
1. Tay nắm 36 × 5 `fill-strong` khi sheet đổi cỡ được (Android 32 × 4, vùng chạm 48); tay nắm bấm được để đổi nấc. Không hai tay nắm chồng nhau (tay nắm hệ + tự vẽ). Tay nắm không bao giờ là cách đóng duy nhất.
2. Đầu (iOS): Huỷ / ✕ tròn 32 nền `fill` icon 16 `ink-2` **trái** (vùng chạm 44) · tiêu đề `sheet-title` (+ dòng phụ 14 `muted`) · Xong / Lưu chữ **phải** khi sheet không có nút đáy. Luôn có ✕ hoặc Huỷ (lối một chạm, WCAG 2.5.7). Có Xong thì phải có Huỷ; không cả Huỷ + Xong + ‹.
3. Thân: khối cách 12–16; nhóm `card` trên nền `sheet`; số tiền `money-sheet` giữa. Dòng mục cao 52: nhãn trái 16, giá trị phải `muted` + ›.
4. Đáy: một nút chính 50–56 full ngang, trên vùng an toàn.
Đệm 8 trên / 16 ngang / vùng an toàn + 12 dưới. Sát mép dưới, nền `sheet` đặc (không kính, không nổi cách mép), bo trên `radius-sheet` 28–32, `shadow-sheet`, lớp phủ `scrim` không nhoè. Nấc: vừa (~50%) / lớn (soạn thảo chỉ lớn); cao theo nội dung tối đa 90%; Android mở lần đầu ≤ 50%. Nền sheet do thành phần lo — màn không tự đặt màu nền.

### Trạng thái
Kéo xuống / chạm lớp phủ / ✕ / Back Android = cùng một việc: đóng sheet này. Chặn cuộn nền phía sau khi sheet mở; khi thân sheet cuộn chạm `scrollOffset == 0`, chuyển mượt sang cử chỉ kéo đóng sheet. Có thay đổi: ưu tiên tự lưu nháp rồi đóng không hỏi; không tự lưu được → action sheet Xoá nháp (đỏ, trên) · Lưu nháp · Tiếp tục sửa (dưới). Chạm ngoài sheet có dữ liệu không được xoá dữ liệu. Bàn phím mở: nút chính đi theo bàn phím. **Một sheet mỗi lúc** — cần sheet khác thì đóng sheet này trước.

### Trợ năng
Focus vào sheet khi mở, về nút gốc khi đóng; ✕ có nhãn "Đóng"; sheet có tiêu đề cửa sổ riêng; tay nắm đọc được và bấm được với VoiceOver / TalkBack.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `showModalBottomSheet(showDragHandle:, useSafeArea:, isScrollControlled:)` | `.sheet` + `.presentationDetents` + `.presentationDragIndicator` | `ModalBottomSheet(sheetState:)` | `@gorhom/bottom-sheet` / `presentation: "formSheet"` |

### Nên / không nên
- Nên: một việc một sheet
- Không: sheet trong sheet (không một tầng nào)
- Không: cuộn dài trong sheet, nội dung cần xem lâu (đánh giá, mô tả đầy đủ) — dùng màn riêng / form toàn màn

### Học từ app thật
CalDiet · Hydration Entry; Popl, PDF Editor (sheet thao tác); ChatGPT, Dropbox (cài đặt dạng sheet lớn).

## ConfirmDialog

Hộp thoại hỏi lại trước việc **hệ quả vừa** (nhiều mục, có đối tượng tiền) hoặc **cao** (thêm gõ để xác nhận). Hệ quả thấp → làm ngay + toast Hoàn tác, không hộp thoại. Mức hệ quả: `16-mau.md` §1. Hộp thoại còn dùng cho một việc khác: **nhập MỘT trường ngắn** (mã, tên, số) — một ô + Huỷ / Xong; ≥ 2 trường → Sheet (chương 01).

### Giải phẫu và số đo
Tiêu đề là câu hỏi nêu đối tượng, ≤ 2 dòng ("Xoá vĩnh viễn khoản này?"); thân chỉ khi thêm giá trị: hệ quả cụ thể + số tiền + có đảo được không ("Khoản 3.200.000đ trong thùng rác sẽ mất hẳn, không khôi phục được."); ≤ 3 nút (Android ≤ 2), nhãn 1–2 từ: hành động (chữ `danger-ink` nếu phá huỷ, không nền đỏ) + "Huỷ". Hộp thoại một nút → "Xong", không "Huỷ".
Thứ tự: nút mặc định ở **phải** (hàng ngang) hoặc **trên** (xếp dọc); Huỷ ở **trái** / **dưới**. Android: rộng 280–560, bo 28, xác nhận mép cuối.

### Trạng thái
Hệ quả cao (xoá tài khoản, xoá dữ liệu lớn): thêm ô gõ chữ xác nhận. Huỷ không bao giờ bị khoá. Không dùng sau bước "Xem lại" đã có nút "<Việc> · <số tiền>".

### Trợ năng
**Huỷ không bao giờ là nút mặc định.** Việc phá huỷ: không đặt nút mặc định nào (người đọc phải chọn). Đỏ chỉ cho việc phá huỷ người dùng không chủ ý chọn — vừa bấm "Dọn thùng rác" thì nút xác nhận không cần đỏ.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `showAdaptiveDialog` + `AlertDialog.adaptive` | `.alert` / `.confirmationDialog` | `AlertDialog` | `Alert.alert` |

### Nên / không nên
- Nên: nhãn nút là động từ ("Xoá", "Rời nhóm")
- Không: hỏi trước việc hoàn tác được (dùng toast "Hoàn tác")
- Không: "OK / Cancel", "Bạn chắc chứ?", "Cảnh báo!", nút thứ ba "Tìm hiểu thêm"
- Không: hộp thoại trong hộp thoại; hộp thoại lúc mở app; hộp thoại chỉ để báo tin

### Học từ app thật
Hinge · Delete Account (hệ quả rõ); BookCast (gõ chữ xác nhận).

## Toast

Báo kết quả ở chỗ khác hoặc cho hoàn tác; tự ẩn, không chặn.

### Khi dùng
Kết quả không thấy trước mắt ("Đã gửi báo giá"), hoặc sau xoá / lưu trữ để "Hoàn tác". Kết quả đã hiện trên màn → không toast.

### Giải phẫu và số đo
Nền `ink` chữ `canvas` (đảo màu theo giao diện), bo 14, cao ≥ 48 (2 dòng 68), cách thanh tab / khay / nút + 8 — nằm **trên** nút + và thanh tab, lề 16. Tối đa một nút chữ ("Hoàn tác", "Xem"), không icon. Một câu ≤ 60 ký tự.

### Trạng thái
Vào: trượt lên + mờ dần `dur-base`. **Không nút**: tự ẩn sau 4–7 s, nhân theo cài đặt trợ năng của hệ (không đếm khi đang chạm). **Có nút** (Hoàn tác, Xem): ở lại đến khi bấm / đóng / rời màn. **Lỗi**: không tự ẩn. **Trình đọc màn hình bật**: không tự ẩn. Toast mới thay toast cũ. Android: không dùng `LENGTH_SHORT` / `LENGTH_LONG` của View (1.5 / 2.75 s).

### Trợ năng
Thông báo lịch sự (polite live region); nút hoàn tác đến được bằng bàn phím / trình đọc.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `ScaffoldMessenger.showSnackBar(SnackBar(behavior: floating))` | overlay tự dựng + `.transition(.move(edge: .bottom))` | `SnackbarHost` + `showSnackbar(actionLabel=)` | `burnt` / `sonner-native` / overlay tự dựng |

### Nên / không nên
- Nên: câu có đối tượng ("Đã xoá khoản 3.200.000đ"); nút ghi việc khi đủ chỗ ("Hoàn tác xoá")
- Không: toast là lối duy nhất tới một việc
- Không: toast cho lỗi nhập của một ô
- Không: hai toast chồng nhau
- Không: toast đỏ tràn đáy

### Học từ app thật
Kilo Code, OtterLife (toast tối nổi); Baby Connect (mẫu xấu: snackbar đỏ tràn đáy).

## Banner

Thông tin hệ thống còn hiệu lực đến khi hết lý do: ngoại tuyến, sắp hết hạn, thiếu quyền, dữ liệu cũ.

### Giải phẫu và số đo
Trong luồng nội dung, đầu màn, lề 16; bo `radius-control`; icon 20 trái + một câu (đậm phần chính) + nút chữ phải. Tông: `info` (accent-tint), `warn` (warning-tint), `err` (danger-tint). Cao 56–80.

### Trạng thái
Có ✕ chỉ khi bỏ qua được; biến mất khi lý do hết (có mạng lại).

### Trợ năng
Đọc khi xuất hiện (polite); màu kèm icon.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `MaterialBanner` / `Container` trong danh sách | `VStack` đầu `List` / `.safeAreaInset(edge: .top)` | tự dựng `Surface` đầu `LazyColumn` | `View` đầu `FlatList` (`ListHeaderComponent`) |

### Nên / không nên
- Nên: nói cách sửa ("Mở Cài đặt")
- Không: hơn một banner mỗi màn
- Không: banner quảng bá đè lên nút chính

### Học từ app thật
Dashlane · Vault; Moovit; Facetune (dải thiếu quyền trên trang chủ).
