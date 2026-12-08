# Chuyển động và phản hồi xúc giác

Chuyển động trả lời ba câu: *cái gì vừa thay đổi, nó đi đâu, mình có bấm trúng không*. Không trả lời câu nào thì bỏ.

## Hai loại, không lẫn

| Loại | Khi nào | Đường cong | Ví dụ |
|---|---|---|---|
| **Theo tay** | Người dùng đang kéo / vuốt | Lò xo nhận vận tốc lúc thả, **ngắt được giữa chừng** giữ nguyên quán tính (interruptible retargeting), không thời lượng cố định | Kéo sheet, vuốt quay lại, vuốt dòng, kéo làm mới |
| **Kể chuyện** | Hệ thống tự chạy | Ra nhanh vào êm (`ease-standard`), 120–380ms; mọc từ **góc / nút kích** (trigger origin) và giữ **trục hướng** tiến / lùi nhất quán | Vào màn, mở menu / popover từ nút, bước tiến–lùi, đổi trạng thái |

Sheet đóng bằng thời lượng cố định sau cú vuốt mạnh = "chết". Nút nảy 800ms khi chạm = "đồ chơi".

## Thang

| Token | Giá trị | Dùng |
|---|---|---|
| `dur-fast` | 120ms | Phản hồi chạm, đổi màu |
| `dur-base` | 200ms | Đổi trạng thái, thanh chọn, lớp phủ |
| `dur-slow` | 320ms | Chuyển cảnh tự viết |
| `dur-sheet` | 380ms | Sheet trượt lên |
| `dur-count` | 600ms | Số đếm sang giá trị mới |
| `dur-fill` | 800ms | Thanh / vòng lấp |
| `ease-standard` | cubic-bezier(.2,.8,.2,1) | Mặc định |
| `ease-sheet` | cubic-bezier(.2,.9,.25,1) | Sheet |
| `ease-pop` | cubic-bezier(.3,1.6,.5,1) | Chỉ huy hiệu bật ra |

Thoát nhanh hơn vào (~0.7×). Lò xo: một bộ duy nhất (vd damping 1.0, 400ms cảm nhận; bản "vui" 0.8 chỉ cho khoảnh khắc ăn mừng).

## Khoảnh khắc chuẩn

| Khoảnh khắc | Hiệu ứng |
|---|---|
| Chạm nút, thẻ, ô | Co 0.97 trong `dur-fast` |
| Chạm dòng danh sách | Đổi nền, không co |
| Vào màn con | Trượt ngang hệ thống + vuốt mép quay lại; không tự viết chuyển cảnh cho màn con |
| Đổi tab | Không trượt; giữ vị trí cuộn |
| Mở sheet / menu | Sheet trượt lên `dur-sheet`; menu nở từ nút 0.95→1 trong 180ms |
| Đổi thanh chọn | Núm trượt; nội dung hiện dần, không trượt ngang |
| Danh sách vào lần đầu | Mờ → rõ + trượt lên 8, 350ms, lệch 30–50ms, tối đa 8 dòng (sau đó vào cả khối); không phát lại khi cuộn về hay kéo làm mới |
| Số đổi | Đếm từ cũ tới mới (`dur-count` `ease-standard`), chỉ khi giá trị đổi — không mỗi lần dựng lại; số tabular nên không nhảy rộng |
| Thanh / vòng tỉ lệ | Lấp từ 0 (lần đầu) hoặc từ giá trị cũ, `dur-fill`, trễ 90ms sau khối |
| Đổi nhãn trạng thái | Nền + chữ đổi màu tại chỗ `dur-base`; không đổi kích thước, không co / nảy |
| Kéo đóng sheet | Theo tay; đóng khi kéo quá nửa **hoặc** vuốt nhanh xuống — dùng ngưỡng của thành phần sheet, không tự viết cử chỉ |
| Mở khu vực từ bệ phóng | Hiện + phóng 0.95 → 1, ~300ms vào / ~260ms ra |
| Lưu xong | Sheet đóng; nơi nhận kết quả (số tổng đếm về số mới, dòng mới hiện đầu nhóm) tự cập nhật; rung medium; không toast nếu kết quả đã đổi trước mắt |
| Tick hoàn tất | Ô đổi màu + dấu ✓ vẽ; chữ gạch; dòng nhạt dần (`dur-fast` → `dur-base`) |
| Liên tục giữa màn | **Chỉ dòng có ô hình / ảnh đầu dòng** (vật, người): ô bay lên đầu màn chi tiết (shared element / Hero) cùng bo góc. Dòng không có ô: để trượt hệ thống lo |
| Cuộn màn gốc | Tiêu đề lớn thu vào thanh 0–52pt; kính thanh trên hiện dần theo độ cuộn |

## Rung

Chỉ khi có nghĩa: đổi lựa chọn (selection), tick / bật tắt (light), lưu xong (medium hoặc success), lỗi chặn (error), nhấn giữ mở menu (light). Không rung mỗi lần chạm, không rung khi cuộn.

## Luật

- Chỉ animate `transform` và `opacity`; **khoanh vùng chuyển tiếp** (không bật `LayoutAnimation` / CSS `transition: all` tràn lan làm giật các phần tử anh em không liên quan); không animate chiều cao dòng trong danh sách dài, không animate độ mờ kính.
- Không chặn thao tác: người dùng bấm được ngay cả khi hiệu ứng chưa xong; thao tác lặp nhanh phải ngắt và đổi đích lò xo mượt từ vị trí hiện tại.
- Không vòng lặp vô cớ (lấp lánh, nhấp nháy, nảy liên tục) trên màn làm việc.
- **Giảm chuyển động** (cài đặt hệ điều hành): mọi chuyển động không gian về hiện ngay hoặc mờ dần (thay trượt x / y / z bằng mờ dần, không animate chiều sâu z, không animate vào / ra blur, lò xo bớt nảy, tắt trượt đổi chỗ khi sắp xếp lại danh sách); số hiện giá trị cuối; không "nhanh hơn" hay mẹo `0.01ms` (trong WebView / artifact) thay cho bản thay thế có chủ đích.
- Chuyển động tự chạy > 5 s song song nội dung (băng chuyền tự trượt, chữ chạy, nền video) có nút tạm dừng (WCAG 2.2.2). Không nhấp nháy > 3 lần / giây. Âm báo luôn kèm rung + dấu hiệu hình.
- Android: phản hồi chạm bằng ripple / lớp trạng thái (nhấn 10%) thay co 0.97; chuyển cảnh giữ kiểu Android (container transform, shared axis, fade through) — không chép trượt iOS. Hiệu ứng xem trước Back tự viết: màn thoát co 100 → 90%, cách mép ≥ 8; thả trước ngưỡng → bật về nguyên trạng. Hỏi qua một điểm duy nhất (thời lượng của hệ trả 0 khi bật), không mỗi màn tự đọc cài đặt. Hoạt ảnh vô hạn (logo, quỹ đạo) vẽ tĩnh khung cuối.
- Chỉ thời lượng / đường cong trong token; không số thời lượng tay, không đường cong nảy / đàn hồi ngoài `ease-pop`.
- Hiệu ứng vào của dòng trong danh sách lười phải tắt được khi dòng dựng lại do cuộn — không thì dòng nhấp nháy khi cuộn về.

## Vẽ chuyển động trong artifact

Đủ để người duyệt cảm được; ghi số vào bảng trên khi code.

```css
@keyframes rise{from{opacity:0;transform:translateY(8px)}}   /* vào: .35s, lệch .05s, tối đa 8 dòng */
@keyframes grow{from{transform:scaleX(0)}}                     /* lấp thanh: .8s, trễ .09s, transform-origin:left */
@keyframes ring{from{stroke-dashoffset:50.27}}                 /* vòng 22: r=8 → chu vi 50.27 */
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
```

Ảnh chụp kiểm là trạng thái cuối (trình duyệt chạy thời gian ảo) → mọi hiệu ứng phải xong ≤ 1s.
