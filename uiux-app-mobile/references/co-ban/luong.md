# Thành phần cơ bản — Luồng (3 thẻ)

Giới thiệu đầu, xin quyền, nâng cấp: OnboardingStep · PermissionPrimer · Paywall. Mục lục, ánh xạ widget và vòng đời: `../thanh-phan-37.md`; "QĐ n" / "#n" = `nghien-cuu/_quyet-dinh-gop.md`.

## OnboardingStep

Một bước giới thiệu đầu: một câu hỏi, các lựa chọn ô lớn, nút Tiếp ở đáy.

### Giải phẫu và số đo
Hàng đầu: ‹ + thanh tiến độ phân đoạn (4, bo 2) cùng hàng, "Bỏ qua" chữ phải khi bỏ được → câu hỏi 26–30 đậm ≤ 2 dòng → lựa chọn ô 56–64 (viền `field-edge`; chọn: `accent-tint` + viền 2 `accent` + ✓ tròn) hoặc chip 44 cho chọn nhiều → nút Tiếp full ngang ở đáy, khoá đến khi chọn.

### Trạng thái
Chọn: ✓ bật ra `ease-pop`; một lựa chọn → tự sang bước sau 300ms được. Đếm "1 / 3" khi chuỗi ngắn.

### Trợ năng
Câu hỏi là heading; lựa chọn là nhóm radio / checkbox.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `PageView` hoặc route mỗi bước + `go_router` replace | `NavigationStack` + `path` | `HorizontalPager` / Navigation | expo-router stack + `router.replace` cuối luồng |

### Nên / không nên
- Nên: một quyết định mỗi bước; ≤ 5–7 bước
- Nên: hiện kết quả cá nhân hoá ở cuối
- Không: hỏi rồi không dùng câu trả lời
- Không: quay lại được sau khi hoàn tất (cửa một chiều)

### Học từ app thật
Hinge (một câu mỗi màn, ô focus sẵn); Cal Scanner · Goal Selection; Facetune (1 of 3 + Skip); Jamie · Role Selection.

## PermissionPrimer

Màn mồi trước hộp thoại quyền hệ điều hành: nói vì sao, ngay trước khi cần.

### Giải phẫu và số đo
- **Một quyền:** icon / hình nhỏ + tiêu đề lợi ích ("Biết ngay khi có đơn mới") + **một nút** ("Tiếp tục") nói rõ là mở hộp thoại hệ thống. **Không "Để sau", không ✕** trước khi người dùng thấy hộp thoại (HIG Privacy — vi phạm bị từ chối duyệt). Hộp thoại hệ thống hiện trên chính nền này.
- **Theo dõi (ATT):** cấm ưu đãi đổi lấy đồng ý, cấm hình giả hộp thoại, cấm chú thích chỉ vào nút trên nền sau hộp thoại.
- **Một việc cần nhiều quyền** (quay video = camera + micro): danh sách — mỗi dòng ô icon + tên quyền + lý do 13 + trạng thái (chấm `success-ink` "Đã bật" / `muted` "Chưa"); "Cho phép" hỏi lần lượt.
- Quyền dễ hiểu, xin lại được (camera khi bấm "Chụp"): hộp thoại hệ thống thẳng, không cần màn mồi.

### Trạng thái
Bị từ chối: không hỏi lại mỗi lần; tính năng có lối khác hoặc `Banner` "Mở Cài đặt".

### Trợ năng
Trạng thái quyền đọc bằng chữ, không chỉ chấm màu.

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `permission_handler` | `AVCaptureDevice.requestAccess` / `UNUserNotificationCenter` | `rememberLauncherForActivityResult(RequestPermission())` | `expo-camera` / `expo-notifications` `requestPermissionsAsync` |

### Nên / không nên
- Không: xin mọi quyền lúc mở app
- Không: hộp thoại hệ thống trên màn trắng
- Không: "Để sau" / ✕ / nút thứ hai trên màn mồi

### Học từ app thật
ProCamera (danh sách + trạng thái); Onoff, Findo (danh sách lý do); Hinge (hộp thoại trên nền lợi ích); Cleanup · Go to Settings.

## Paywall

Màn nâng cấp minh bạch: lợi ích, gói, dòng thời gian dùng thử, giá đủ.

### Giải phẫu và số đo
✕ tròn rõ (≥ 3:1) góc trên + "Khôi phục mua" (góc trên hoặc chân trang) → lợi ích 3–4 dòng icon + cụm từ → 2 thẻ gói (gói chọn viền 2 `accent`, nhãn "Tiết kiệm 40%" chỉ khi đúng) → dòng thời gian 3 mốc: Hôm nay (mở khoá) · trước 2 ngày (nhắc) · ngày trừ tiền → nút chính nêu hành động + giá → dòng giá ngay dưới nút → Điều khoản · Quyền riêng tư.

### Trạng thái
Đang mua: khoá nút, vòng trong nút. Mua xong: cửa một chiều — thay màn bằng màn chào mừng gói. Khi dùng teaser mờ dần nội dung bị khoá: phủ gradient về `canvas` / `card` (không `BackdropFilter` sống khi cuộn), CTA đặt ngoài vùng mờ và ẩn chữ khoá khỏi trình đọc.

### Trợ năng
Giá đọc đầy đủ kỳ hạn; ✕ có nhãn "Đóng".

### Nền tảng
| Flutter | SwiftUI | Compose | React Native |
|---|---|---|---|
| `purchases_ui_flutter` (RevenueCat) / `in_app_purchase` | `SubscriptionStoreView` (StoreKit) | Play Billing + màn tự dựng | `react-native-purchases-ui` / `expo-iap` |

### Nên / không nên
- Nên: "Trả hôm nay 0đ"
- Nên: nhắc trước khi hết dùng thử
- Không: ✕ mờ hoặc hiện trễ
- Không: đếm ngược giả
- Không: chọn sẵn gói đắt mà không nói

### Học từ app thật
Facetune, Dropbox, Cleanup (dòng thời gian dùng thử); RISE (nhắc trước khi hết hạn); ChatGPT (so sánh Free / Plus); Repost+ (mẫu xấu: ✕ mờ).
