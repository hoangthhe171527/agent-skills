# Nền tảng và framework

Một chuẩn, hai hệ điều hành. Giữ **cùng bố cục, cùng token, cùng nội dung**; chỉ đổi những gì người dùng mỗi nền tảng đã quen tay (cử chỉ, vị trí nút hệ thống, hộp thoại, bàn phím). Không ép Android trông như iPhone hay ngược lại ở các điểm này.

## iOS và Android — khác ở đâu

| Chủ đề | iOS (HIG) | Android (Material 3) | Chuẩn chung |
|---|---|---|---|
| Quay lại | Vuốt mép trái + ‹ trơn trên thanh | Cử chỉ / nút back hệ thống + ←; predictive back mặc định từ Android 16 | Luôn có ‹/← hiển thị ở màn con; không chặn cử chỉ hệ thống; Android chỉ chặn Back khi có thay đổi chưa lưu |
| Up và Back | Một nút ‹ | ← (Up) lên cấp cha; Back hệ thống lùi lịch sử, có thể ra khỏi app | Mở từ thông báo: ← về danh sách cha |
| Tiêu đề màn gốc | Large title trái, thu vào thanh khi cuộn | Top app bar, tiêu đề trái | Tiêu đề lớn trái, thu khi cuộn ở cả hai |
| Thanh trên khi cuộn | iOS 26+: hiệu ứng mép cuộn, không nền / kẻ | Nền đổi sang `surface-container`, không bóng | Không nền khi chưa cuộn |
| Thanh tab | Tab bar đáy, ≤ 5, có nhãn, icon đặc | Navigation bar đáy, 3–5, nhãn bắt buộc | Thanh đáy 3–5 mục; > 5 → bệ phóng; không chứa hành động |
| Tab đang chọn | Icon đặc + nhãn, không ô nền | Chỉ báo viên 56 × 32 sau icon | Đang chọn khác hành động |
| Nút tạo | Thường trên thanh trên hoặc trong nội dung | FAB đáy phải | FAB đáy phải trên thanh tab (đã chuẩn hoá cho cả hai), ngoài thanh tab |
| Sheet | Sheet có grabber, detents medium / large; Huỷ / ✕ trái, Xong phải | Modal bottom sheet, tay nắm 32 × 4 bấm được; mở lần đầu ≤ 50% | Một sheet mỗi lúc; luôn có ✕ / Huỷ; bo trên lớn, kéo đóng |
| Hộp thoại xác nhận | Alert ≤ 3 nút; nút mặc định phải / trên, Huỷ trái / dưới, Huỷ không bao giờ mặc định | Dialog ≤ 2 nút chữ; xác nhận mép cuối, huỷ bên trái nó; xếp dọc thì xác nhận trên | Hộp thoại hệ thống của từng nền tảng; việc phá huỷ không có nút mặc định |
| Danh sách | Dòng nhóm, › khi mở màn khác | Dòng 56 / 72 / 88, ít kẻ, không › | Theo nền tảng khi bọc thành phần |
| Phản hồi chạm | Co / đổi nền | Ripple, lớp trạng thái (nhấn 10%) | Có phản hồi < 0.1 s |
| Sáng / Tối | Theo hệ thống, không cài đặt riêng | Theo hệ thống | Mặc định theo hệ thống. Gói được chọn mặc định khác (vd. Tối) và cài đặt riêng trong app khi đó là quyết định thương hiệu ghi trong gói; luôn có lựa chọn "Theo hệ thống" |
| Menu ngữ cảnh | Context menu (nhấn giữ), pull-down menu | Dropdown menu, long-press | Menu neo vào nút "…"; nhấn giữ là lối tắt, không bắt buộc |
| Công tắc | UISwitch | Switch M3 có thumb icon | Công tắc gốc nền tảng (`Switch.adaptive`), màu bật = `switch-on` xanh lá hệ thống (không dùng `accent` — xanh lá chỉ cho công tắc + thành công) |
| Chọn ngày giờ | Wheel / inline calendar | Material date picker | Sheet chọn ngày của hệ thống thiết kế, giống nhau ở cả hai |
| Vùng chạm tối thiểu | 44 × 44pt | 48 × 48dp | Lấy 48 làm chuẩn khi chung một mã, tối thiểu 44; nút chính / nút + ≥ 56 |
| Rung | UIImpactFeedbackGenerator | HapticFeedbackConstants | Ít, có nghĩa (chọn, tick, lưu, nhấn giữ) |
| Phông hệ thống | SF Pro (Dynamic Type) | Roboto / Google Sans (font scale, `sp`) | Phông thương hiệu nếu có đủ dấu tiếng Việt; phóng theo cỡ chữ hệ thống tới 200% |
| Thông báo trong app | Banner trên, tự ẩn | Snackbar đáy | Toast đáy trên nút + và thanh tab; không nút tự ẩn 4–7 s, có nút ở lại đến khi bấm / đóng / rời màn |
| Vùng an toàn | Safe area API | Edge-to-edge bắt buộc (targetSdk 35+), đọc `WindowInsets` | Nền tràn, chữ / nút lùi theo insets (chương 03) |

## Số đo Android (Material 3)

Dùng khi bọc thành phần cho Android hoặc vẽ artifact Android (khung 412, kiểm 360). Số trong ngoặc là M3 Expressive (khuyên dùng).

| Thành phần | Số |
|---|---|
| Thanh điều hướng (nav bar) | Cao 80 (64); chỉ báo 64 × 32 (viên 56 × 32), icon 24, nhãn 12/16 bắt buộc 1–2 chữ; ẩn huy hiệu khi đích đang chọn; từ 600 mục ngang (icon trước nhãn, viên cao 40) |
| Rail | Thu gọn 96 (hẹp 80); mở rộng 220–360; từ 840 thay thanh đáy |
| Thanh trên | Small 64 (tiêu đề 22) · medium flexible 112 (28; 136 có dòng phụ) · large flexible 120 (36; 152); tiêu đề dài → medium / large, xuống 2 dòng, không cắt |
| FAB | 56 (bo 16, icon 24) · vừa 80 (bo 20) · lớn 96 (bo 28); cách mép 16; độ cao mức 3; FAB mở rộng thu khi cuộn xuống |
| Sheet đáy | Mở lần đầu ≤ 50% cao; rộng tối đa 640; bo trên 28; tay nắm 32 × 4 (vùng chạm 48), bấm được để đổi nấc; lề trên compact 72; hiệu ứng 300ms |
| Side sheet | Từ 600 thay sheet đáy cho việc phụ; mép phải, có nút đóng |
| Hộp thoại | Rộng 280–560, bo 28, đệm 24, tiêu đề 24; ≤ 2 nút; nội dung dài: ghim tiêu đề + nút, chỉ thân cuộn |
| Hộp thoại toàn màn | Chỉ compact; thanh trên ✕ + động từ ("Lưu", "Tạo"); không khoá nút xác nhận — bấm thì hiện mọi lỗi tại chỗ |
| Snackbar | Cao 48 (2 dòng 68), rộng tối đa 600, ≤ 1 nút chữ, không icon; nằm trên FAB |
| Ô nhập | Cao ≥ 56, chữ 16; filled hoặc outlined, không trộn trong một form; lỗi thay chỗ chữ phụ |
| Dòng danh sách | 56 / 72 / 88 (1 / 2 / 3 dòng); avatar 40; ảnh đầu dòng 56 |
| Công tắc | Rãnh 52 × 32, núm 16 → 24 (bật) → 28 (nhấn); màu bật theo lõi `switch-on` |
| Chip | Cao 32, bo 8, nhãn 14; ≤ 20 ký tự; chip có ✕ rộng ≥ 88 |
| Lớp phủ | Độ đục 32% |

## Ánh xạ framework

| Thành phần chuẩn | Flutter | SwiftUI | Jetpack Compose | React Native / Expo |
|---|---|---|---|---|
| Thanh trên + tiêu đề lớn | `SliverAppBar.large` / thanh riêng | `.navigationTitle` + `.large` | `LargeTopAppBar` | `@react-navigation` header `largeTitle` |
| Thanh tab | `NavigationBar` / shell riêng | `TabView` | `NavigationBar` | `@react-navigation/bottom-tabs` |
| Ô tìm | `SearchAnchor` / `SearchBar` | `.searchable` | `SearchBar` | `headerSearchBarOptions` |
| Sheet | `showModalBottomSheet` (bọc) | `.sheet` + `.presentationDetents` | `ModalBottomSheet` | `@gorhom/bottom-sheet` |
| Danh sách nhóm | `ListView` + section thẻ | `List(.insetGrouped)` | `LazyColumn` + `Card` | `SectionList` |
| Thanh chọn | `SegmentedButton` / riêng | `Picker(.segmented)` | `SingleChoiceSegmentedButtonRow` | `@react-native-segmented-control` |
| Kéo để làm mới | `RefreshIndicator` | `.refreshable` | `PullToRefreshBox` | `RefreshControl` |
| Vuốt dòng | `Dismissible` / `flutter_slidable` | `.swipeActions` | `SwipeToDismissBox` | `react-native-gesture-handler` Swipeable |
| Chuyển động | `AnimationController`, implicit | `withAnimation`, `.spring` | `animate*AsState`, `spring()` | Reanimated `withSpring` / `withTiming` |
| Giảm chuyển động | `MediaQuery.disableAnimationsOf` | `@Environment(\.accessibilityReduceMotion)` | `Settings.Global.ANIMATOR_DURATION_SCALE` | `AccessibilityInfo.isReduceMotionEnabled` |
| Cỡ chữ hệ thống | `MediaQuery.textScalerOf` | Dynamic Type | `fontScale` | `PixelRatio.getFontScale` |
| Rung | `HapticFeedback.*` | `.sensoryFeedback` | `LocalHapticFeedback` | `expo-haptics` |
| Passkey / đăng nhập nhanh | `passkeys` / `credential_manager` | `ASAuthorizationController` | `CredentialManager` | `react-native-passkey` / Expo |
| Tự điền & SMS OTP | `AutofillGroup` + `AutofillHints.oneTimeCode` | `.textContentType(.oneTimeCode)` | `ContentType.SmsOtpCode` + SMS Retriever / User Consent | `textContentType="oneTimeCode"` + `autoComplete="sms-otp"` + `importantForAutofill` |
| An toàn bộ gõ IME (Telex/VNI) | `value.composing.isValid` | `markedTextRange != nil` | `TextFieldValue.composition != null` | kiểm cờ IME, không gửi khi đang ghép dấu |
| Giảm trong suốt / Khác biệt màu | `MediaQuery.highContrastOf` / kênh OS | `accessibilityReduceTransparency` / `accessibilityDifferentiateWithoutColor` | `UiModeManager.getContrast()` | `AccessibilityInfo.isReduceTransparencyEnabled` |
| Kéo tự do 2D (ảnh / bản đồ) | `InteractiveViewer(constrained: false)` | `UIScrollView` / `MagnifyGesture` + `DragGesture` | `Modifier.transformable` | RNGH `Gesture.Simultaneous(Pan, Pinch)` |
| Vật liệu kính (Liquid Glass) | `BackdropFilter` trong `ClipRRect` + fallback `highContrastOf` (kiểm Cupertino mới trước khi tự vẽ) | `.glassEffect(_:in:)` + `GlassEffectContainer` (`UIGlassEffect` / `UIGlassContainerEffect`) | Nền đặc / M3 surface (không giả kính iOS) | `BlurView` + `isReduceTransparencyEnabled` (Android dùng nền đặc) |
| Nút Apple Pay (bắt buộc) | `ApplePayButton` (gói `pay` / Stripe native qua `UiKitView`) | `PayWithApplePayButton` / `PKPaymentButton` | — (dùng Google Pay API) | `PlatformPayButton` (Stripe RN native, không tự vẽ JS) |

Mỗi app nên bọc các widget gốc này **một lần** trong thư viện thành phần của mình (vd `Omni*` ở Viomni) để token, trạng thái, trợ năng và hiệu năng nằm một chỗ.

### Widget thô → thành phần hệ (ví dụ Flutter)

Màn không gọi widget thô; thay bằng thành phần đã bọc. Có thể gắn test chặn các tên này (và hex, cỡ chữ tay) ngoài thư mục thiết kế.

| Đừng dùng trong màn | Dùng |
|---|---|
| `ListTile`, `CheckboxListTile`, `RadioListTile`, `SwitchListTile` | Dòng của GroupList (công tắc ở phần phải) |
| `ChoiceChip`, `FilterChip`, chip tự vẽ | SegmentedControl (2–4, loại trừ) · Chip của hệ |
| `DropdownButton(FormField)` | Dòng › mở sheet chọn |
| `AlertDialog`, `showDialog` | ConfirmDialog / hộp nhập một dòng của hệ |
| `showDatePicker`, `showTimePicker` | Sheet chọn ngày / giờ của hệ |
| `showModalBottomSheet` thô | Sheet của hệ (đầu + thân + đáy) |
| `FloatingActionButton` của Scaffold | Fab trong lớp nút nổi (tự tính khe trên thanh tab) |
| Dải ô số rời | TotalCard |
| `Card` viền cho từng mục | Một GroupList |
| `TextButton.icon('Thêm …')` cuối danh sách | Dòng "Thêm …" trong nhóm |
| `styleFrom(backgroundColor:, side:)` trong màn | Nút theo bậc, theme lo màu |
| `TextField` tự viền làm ô tìm | SearchBar của hệ |
| `BackdropFilter` / `ImageFilter.blur` trong màn | Không — kính chỉ ở lớp nổi, qua lớp bọc theo bậc |
| `Color(0xFF…)`, `fontSize:`, `Duration(milliseconds:)` | Token |

### Bẫy Flutter hay gặp

- Danh sách cuộn bên trong thân sheet đã tự cuộn → lỗi chiều cao; thân sheet dùng `Column`.
- Nút trong `Row` không `Expanded` → theme nút rộng vô hạn.
- Huỷ `TextEditingController` ngay sau `pop` → vỡ khi hoạt ảnh đóng chạy; để `State` giữ và `dispose`.
- `LayoutBuilder` trong chỗ đo intrinsic (`IntrinsicHeight`, `SliverFillRemaining(hasScrollBody: false)`) → lỗi; bọc `SizedBox` chiều cao cố định.
- Test widget: `MaterialApp` đổi theme có hiệu ứng (pump ~1s rồi đọc màu); hoạt ảnh vô hạn làm `pumpAndSettle` treo (dùng `pump(Duration)`); con trỏ ô đang focus là ticker.
- Popup (menu neo, popover) nằm trên navigator gốc: đổi route không đóng nó.

## Kích thước màn

Theo bề rộng **cửa sổ** app (M3 window class), không theo loại máy hay hướng.

| Lớp | Bề rộng cửa sổ | Bố cục |
|---|---|---|
| Compact — điện thoại nhỏ | 320–374 | Một cột; lưới 3 cột giữ nguyên, chữ phụ xuống dòng; thanh chọn ≤ 3 mục; lề 16 |
| Compact — điện thoại chuẩn | 375–599 | Thiết kế gốc ở 390 × 844; lề 16 |
| Medium — gập / mini tablet | 600–839 | Lề 24; vẫn **một khung** (hai khung chỉ khi nội dung thưa, vd cài đặt); thanh đáy hoặc rail |
| Expanded — tablet | 840–1199 | Hai khung danh sách–chi tiết, khe 24; rail trái; sheet đáy → side sheet / hộp thoại |
| Large / extra-large | ≥ 1200 | Hai khung (≥ 1600: tới ba); rail mở rộng |

Chiều cao compact < 480 (điện thoại xoay ngang): thu thanh trên, sheet cuộn được. Bề rộng đọc ≤ ~560.

**Xoay ngang & màn gập**: cửa sổ ≥ 600 không được khoá xoay (Android 16 bỏ qua khoá hướng, khoá tỉ lệ; API 37 hết cách tắt). Điện thoại < 600 được khoá dọc, trừ màn cần (ảnh, bảng, video). Xoay / gập / đổi cỡ: giữ trạng thái, đủ chức năng, không viền đen. Màn gập (Foldable): đọc bản lề qua `FoldingFeature` (Android Jetpack WindowManager) / `MediaQuery.displayFeaturesOf` (Flutter), không bề rộng cố định, lưới cột chẵn, tách 2 vùng né bản lề ở tư thế Book (mở ngang) và Tabletop (nửa gập — nội dung trên, điều khiển dưới).

**Bàn phím ngoài & con trỏ** (iPadOS, tablet Android, Chromebook): mọi sheet / hộp thoại / menu đóng được bằng `Esc` và trả focus; hỗ trợ `Tab` / mũi tên đúng thứ tự đọc, `Enter` / `Cmd+Enter` gửi (kiểm IME đang ghép dấu), và trạng thái hover rõ khi có chuột / trackpad.

## Kiểm tra code App Store & Sẵn sàng màn gập (iPhone Duo / Foldable)

- **Apple Pay & Nhãn hiệu Apple (App Store Guideline 4.9 — Sàn / Chặn phát hành)**:
  - Quét **cả trang web mở trong app** (`SFSafariViewController`, `ASWebAuthenticationSession`, `WKWebView`, `url_launcher`, `webview_flutter`, `react-native-webview`, `expo-web-browser`).
  - Bắt buộc dùng thành phần gốc (bảng trên). Cấm: tự vẽ nút bằng `ElevatedButton`/`Pressable`/`<button>`, glyph `` (`U+F8FF`) thay chữ "Apple", icon bộ thứ 3 (`fa-apple-pay`, `siApplepay`), sửa/đổ bóng/bo góc/animation lên mark (chỉ đổi `height` + khoảng thở ≥ 1/10 chiều cao), viết liền/dịch "Apple Pay", hiện mục chỉ chữ khi ví khác có logo, ẩn/làm xám nút vì chưa chọn size/màu (chỉ ẩn khi thiết bị không hỗ trợ; thiếu tuỳ chọn thì báo sau khi chạm), nút nhỏ hơn `100×30pt` (`140×30pt` với nút có loại như Buy).
- **Sẵn sàng màn gập / iPhone Duo & Liquid Glass trong code**:
  - Cấm khoá bề rộng theo kích thước màn hình vật lý (`UIScreen.main.bounds`, `Dimensions.get('screen')`, `.frame(width: 390)`, nhánh `userInterfaceIdiom == .phone`) → dùng size class / bề rộng cửa sổ (`horizontalSizeClass`, `LayoutBuilder`, `MediaQuery.sizeOf`, `useWindowDimensions`).
  - Nút toolbar phải có **cả icon lẫn nhãn** (`Label` thay `Image(systemName:)` trơn) để khi co giãn/tràn vào menu phụ (overflow) vẫn có chữ rõ nghĩa; không tự vẽ thanh tab/toolbar rời khi hệ thống đã tự thích ứng vị trí cạnh bên trên màn gập.
  - Cờ tạm `UIDesignRequiresCompatibility = YES` trên iOS 26 sẽ bị bỏ qua từ SDK iOS/iPadOS 27+ → đánh dấu cần gỡ khi nâng SDK.
