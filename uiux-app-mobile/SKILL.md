---
name: uiux-app-mobile
description: "Chuẩn Mobile UI chung cho MỌI app điện thoại (Flutter, SwiftUI, Jetpack Compose, React Native / Expo; iOS HIG + Material 3 + WCAG 2.2). Use when designing, building, redesigning, auditing or scoring any mobile screen, flow or component — tab bar, top bar, list, detail, form, bottom sheet, search, filter, chart, empty/error state, onboarding, permission prompt, paywall, login/OTP, settings, chat — or when creating a brand pack / design tokens for a new mobile app, or building a 390×844 HTML artifact of a mobile screen. Triggers: 'màn mới', 'làm lại cho đẹp', 'chuẩn UI/UX', 'rà soát app', 'chấm điểm màn', 'onboarding', 'paywall', 'xin quyền', 'thumb zone', 'one-handed', 'mobile design system'. Routed from uiux-web. Includes the Viomni brand pack (goi/viomni/GOI.md) for omni-flow-app — use for any Viomni screen or component and for 'Viomni', 'omni-flow-app', 'OmniGlass', 'BackdropFilter', 'chấm đỏ', 'nền đen', 'chuông', 'màn đăng nhập'."
---

# Chuẩn Mobile UI (`uiux-app-mobile`)

Phiên bản 2.10.0 — xem `CHANGELOG.md`. Nguồn sự thật: `references/*.md`. Ký hiệu qđ n / #n / S# / V#: tra ở `nghien-cuu/_quyet-dinh-gop.md`, `nghien-cuu/_sua-2-1.md`, `CHANGELOG.md` — được đọc để tra ký hiệu.

## Tổng quan

Rút từ ~300 màn app doanh thu cao (Appllama) + HIG + M3 + WCAG 2.2.

**Ba tầng:**
- **Lõi** (skill này): khuôn màn, thành phần, mẫu, số đo, nội dung, chuyển động, trạng thái, trợ năng, hiệu năng — giống nhau ở mọi app.
- **Gói ngành** (`references/nganh/`): khuôn, thành phần, ngoại lệ có điều kiện theo ngành.
- **Gói thương hiệu** (`goi/<tên>/GOI.md`): 9 quyết định riêng mỗi app (màu nhấn, nền, phông, bo, kính, icon, tông, giọng, kiểu thanh đáy) + lựa chọn "theo gói" + bảng quyết định đã duyệt (chương 13). Đổi gói không đổi bố cục. Gói mẫu: Viomni (`goi/viomni/GOI.md`).

**Thứ tự áp dụng** khi các tầng nói ngược: an toàn + trợ năng + luật store **>** quyết định đã duyệt (có ngày + người duyệt + phạm vi; chương 13) **>** gói ngành (chỉ qua "ngoại lệ có điều kiện" ghi rõ điều kiện) **>** lõi **>** gói thương hiệu (chỉ trong 9 quyết định + lựa chọn "theo gói"). Bằng chứng ngược nhau: WCAG / store > nghiên cứu có đo > hướng dẫn chính thức > ≥ 3/5 app thật > một app.

**Bản trực quan** (bản 1.0, có thể lệch; lệch thì `references/` đúng): https://claude.ai/artifact/DvV7D4g3auWYGGSgcZAhUU.

## Quy trình — có cổng, không nhảy bước

1. **Đường đọc + gói.** Chọn đường đọc theo việc: `references/00-duong-doc.md` — chỉ đọc file + mục ghi ở đó. App Viomni (omni-flow-app) → đọc `goi/viomni/GOI.md` ngay sau SKILL.md, rồi file gói theo đường (`GOI.md` § Đường đọc → file gói). App khác: chưa có logo → cổng Logo của `uiux-web` (chương 12 bước 2, 13) trước. Chưa có gói → lập gói (chương 13, ~1 giờ), chạy `scripts/do-tuong-phan.py`, duyệt. Có rồi → đọc gói.
2. **Đọc hiện trạng thật.** Bản "đang chạy" vẽ từ code trên nhánh chính hoặc ảnh người dùng gửi — không từ golden, kit, bản thiết kế cũ. Có web cùng màn → app theo web về nội dung, icon, tông.
3. **Đọc gói ngành** nếu app thuộc ngành có gói (`references/nganh/README.md`).
4. **Chọn khuôn** (16 khuôn, chương 02), **mẫu** (`16-mau.md`) và **điều hướng** (đẩy / sheet / modal / hộp thoại, cửa một chiều — chương 01).
5. **Nghiên cứu app thật** khi có Appllama: tìm theo ngành + theo họ thành phần, chọn 5–8 màn, rút **công thức kiểm được** (chương 12 §2, `appllama-usage`). Không có Appllama: dùng phần **Màn chủ chốt** của gói ngành + chương 14 thay cho bước này.
6. **Artifact đề xuất**: khung 390 × 844, "đang chạy | đề xuất" (màn mới: chỉ cột đề xuất + ảnh app thật tham chiếu), Sáng / Tối (+ Tương phản cao khi đổi màu), đánh dấu ✚ khối thêm, "Cần chốt" ≤ 3 câu. Chụp kiểm 390 và 1280 + kiểm nheo mắt trước khi gửi.
7. **Chờ duyệt.** Ngoại lệ: lỗi rõ không đổi bố cục (tràn, che, lệch, dính) ≤ 10 dòng → sửa thẳng.
8. **Code**: sửa thành phần dùng chung trước, rồi từng màn; chỉ token; ánh xạ nền tảng ở chương 10 và từng thẻ thành phần.
9. **Nghiệm thu**: chấm điểm ≥ 80/100 trên ảnh thật, không mục nào 0 (chương 11; `code-read` chỉ tạm) + danh sách soát (chương 12 §5) + nhìn màn thật.
10. **Học có chọn lọc** (`references/hoc-chon-loc.md`): sau khi người dùng duyệt, từ chối hoặc sửa, hoặc khi bắt được lỗi lặp lại, chỉ ghi luật qua được cửa vào và không dính cửa loại; ghi đúng tầng (lõi / ngành / gói), ≤ 3 luật mỗi lượt, gỡ luật cũ bị thay, ghi CHANGELOG, đồng bộ bản chép, báo người dùng một dòng.

## Luật cứng

| Luật | Cụ thể |
|---|---|
| Màu bốn nghĩa | **Đang chọn** khác hành động (mặc định `ink` đặc; gói được chọn `accent`) · `accent` = **hành động** (bấm được) · đỏ = **cần chú ý**, giảm · `muted` = phụ · xanh lá CHỈ công tắc bật, thành công, tăng / tiền vào (luôn kèm ± / ▲▼). Chỗ không bấm được mà màu nhấn → đổi; ngoại lệ duy nhất: bong bóng tin của mình (`chat-out`). Trạng thái dùng cặp `*-tint` / `*-ink` + chữ; `tone-*` chỉ phân biệt khu vực. Tinh tế = ít màu. |
| Huy hiệu điều hướng = chấm | Mặc định chấm đỏ 9–10 viền nền 2, không số; số "cần xử lý" đặt trong màn (chip, phân đoạn). Ngoại lệ: icon giỏ hàng mang số, đồng hồ đang chạy. Gói được chọn oval số (HIG). |
| Một nút chính mỗi màn / sheet | Tối đa 2 nút nổi bật khi hai lựa chọn ngang hàng (Duyệt / Từ chối, Thêm vào giỏ / Mua ngay): cùng cỡ, khác kiểu (đặc vs viền). Nút phá huỷ không là nút chính (trừ màn huỷ đơn / chuyến đang chạy). Việc phụ: nút chữ, "…". |
| Số đủ, không cắt, không thu | `12.500.000đ` (vi-VN; dạng theo gói); không `12,5tr`, không "…", **không `FittedBox`/`adjustsFontSizeToFit` quanh số**. Hẹp → xếp 2 dòng (nhãn trên, số dưới). Ngoại lệ: nhãn trục biểu đồ; ô đang nhập AmountEntry giảm theo bậc 56 → 44 → 36 (#28). |
| Tên dài xuống dòng | Tối đa 2 dòng ở thân (thẻ trong lưới, dòng); ngoại lệ: tên đối tượng ở đầu màn chi tiết ≤ 3 dòng. "…" chỉ ở tiêu đề thanh trên. Không cắt giờ, ngày, trạng thái. |
| Vùng ngón cái | Việc chính ở đáy; ≤ 3 chạm (thường xuyên nhất ≤ 2); vùng chạm ≥ 44 / 48, cách ≥ 8; nút chính, nút +, app di chuyển / đeo găng ≥ 56, cách ≥ 12. Thanh tab không chứa hành động. |
| Kính chỉ lớp nổi | Thanh tab, thanh trên khi đã cuộn, thanh chọn nhiều, menu / popover, khay đáy, nút nổi trên ảnh / bản đồ (2 biến thể Regular / Clear + dimming 35%). Nội dung, thẻ, sheet, nút luôn đặc. ≤ 2 lớp mờ sống khi cuộn, cấm chồng kính; có fallback đặc khi giảm trong suốt; lớp phủ chỉ tối (`scrim`). |
| Không tự dựng | Màn chỉ ghép thành phần của thư viện; thiếu → thêm vào thư viện. Không hex, cỡ chữ, khoảng cách, thời lượng tay. |
| Đủ trạng thái | Tải (khung xương) · trống · lỗi · làm mới · không quyền. |
| Trợ năng | Chữ ≥ 4.5:1 (hc ≥ 7:1); viền thành phần và dấu không chữ (chấm, sao, đoạn vòng) ≥ 3:1 ở mọi giao diện; chữ 1.3× không vỡ, 200% không mất chức năng; mọi vuốt / kéo / chụm có lối một chạm, kích khi nhấc tay; icon đứng một mình có nhãn; giảm chuyển động. |
| Cửa một chiều | Sau thanh toán, gửi, đăng xuất, xong onboarding: thay màn, không ‹. |
| Xin quyền đúng lúc | Ngay trước khi cần. Màn mồi (lợi ích + **một nút** mở hộp thoại hệ thống; không lối rời trước hộp thoại — luật store) cho quyền khó xin lại; bị từ chối có lối khác + "Mở Cài đặt". |
| Xác nhận theo hệ quả | Thấp → làm ngay + toast "Hoàn tác" · vừa (nhiều mục, có tiền) → hộp thoại nêu đối tượng + số tiền · cao → gõ để xác nhận. Tiền đã đi / đã ghi sổ → màn Xem lại + nút "<Việc> · <số tiền>" (`16-mau.md` §1). |
| Sheet, toast, nháp | Một sheet mỗi lúc; iOS Huỷ / ✕ trái, Xong phải. Toast có nút ở lại đến khi bấm / rời màn; không nút 4–7 s. Đóng khi đang sửa: tự lưu nháp, không thì action sheet (`16-mau.md` §2–3). |
| Premium = chiều sâu | Bóng nhẹ, số có hình, ô đầu dòng cho vật / người, tổng đầu nhóm — không thêm màu, chữ, khối; chụp lại dòng cuối (chương 15). |
| Trung thực dữ liệu | Lỗi tải không hiện thành màn trống; tổng không tính từ 1 trang; không bịa số liệu, không gắn nhãn "Trực tiếp" cho dữ liệu cache. Làm lại màn có sẵn: gọi mức Nặng / Nhẹ / Đạt sẵn trước, sửa theo thang chi phí (Xoá → widget gốc → token sẵn → sửa giá trị → mới thêm wrapper). Báo cáo luôn có dòng "Hiệu năng cảm nhận" + "Chưa kiểm" (chương 11, 12, 14). |

## Số đo nhanh (khung 390)

| Thứ | Số |
|---|---|
| Lề ngang | 16 (20 theo gói); cửa sổ ≥ 600: 24; 2 khung từ 840 |
| Thanh tab | viên thuốc 60–66, cách mép 16–20, đáy 16 + vùng an toàn; phẳng iOS 49, Android 64–80 |
| Thanh trên | màn con 44, gốc tab 48–52; tiêu đề lớn `screen-title` (gói chọn 28–34), màn con 17 |
| Dòng | 1 dòng chữ 48–52 · 2 dòng 60–72 · có avatar 72–80 |
| Ô tìm | 38–48, nền `fill`, không viền |
| Nút | 44 trong thân · 50–56 ở đáy full ngang (vùng chạm 56) |
| Nút + | 52–56 (vùng chạm 56), bóng xám, cách thanh tab 20, phải 16–20 |
| Chip | lọc 32–36 · chọn 44 |
| Segmented | 32–36, 2–4 lựa chọn; mặc định ô rộng theo chữ (CSS `flex: 1 1 auto`, đệm ≥ 12 mỗi bên), chia đều chỉ khi nhãn ≤ 1.5×; số đếm có ở mọi ô cùng loại |
| Sheet | bo trên 28–32, tay nắm 36 × 5 khi đổi cỡ được, nấc ~50% / lớn |
| Đệm đáy danh sách | phần thanh che (cao + khe đáy) + vùng an toàn + 24 (+ 56 + 20 nếu có nút +) |
| Chuyển động | nhấn 120ms · đổi trạng thái 200ms · sheet 380ms · đếm số 600ms |

## Lý do hay tự đưa ra

| Ý nghĩ | Thực tế |
|---|---|
| "Gấp, code luôn" | Artifact ~15 phút; code chưa duyệt bị làm lại tốn hơn. |
| "Thêm câu giải thích cho rõ" | Cần giải thích = giao diện chưa rõ. Sửa giao diện. |
| "Kính cho sang" | Kính trên nội dung mất tương phản, giật máy yếu. |
| "Thêm màu cho tinh tế" | Tinh tế = ít màu. Chỗ không bấm được → `ink` / `muted`. |
| "Thêm hộp thoại cho chắc" | Hỏi theo mức hệ quả; sau màn Xem lại là hỏi hai lần. |
| "Một nút nữa cũng màu nhấn" | Hai nút cùng kiểu = không nút nào chính. |
| "App kia làm vậy" (✕ mờ paywall, toast "Request failed") | Có trong danh sách mẫu xấu (chương 14). |
| "Artifact nhìn ổn" | Chưa chụp 390 Sáng + Tối = chưa biết. |

## Tra cứu

| Cần | Đọc |
|---|---|
| Đọc gì cho việc này (7 đường, có làm lại màn) | `references/00-duong-doc.md` |
| Gói Viomni (omni-flow-app): quyết định, ánh xạ widget | `goi/viomni/GOI.md` |
| Tab, đẩy hay sheet, ✕ ở đâu, ô tìm đặt đâu, kiểu thanh đáy | `references/01-dieu-huong.md` |
| Khung từng loại màn (16 khuôn) | `references/02-khuon-man.md` |
| Lưới, vùng ngón cái, khoảng cách theo quan hệ, lớp, bàn phím | `references/03-bo-cuc.md` |
| Luật thành phần + chọn đúng thành phần | `references/04-thanh-phan.md` |
| Thẻ 37 thành phần cơ bản (số đo, trạng thái, 4 nền tảng) | `references/thanh-phan-37.md` (mục lục → `references/co-ban/*.md`) |
| Chữ, nút, số tiền, ngày, câu trống / lỗi | `references/05-noi-dung.md` |
| Chuyển động, rung | `references/06-chuyen-dong.md` |
| 5 trạng thái, phản hồi, ngoại tuyến, quyền | `references/07-trang-thai.md` |
| Trợ năng | `references/08-tro-nang.md` |
| Ngân sách làm mờ, tốc độ cảm nhận | `references/09-hieu-nang.md` |
| iOS vs Android, Flutter / SwiftUI / Compose / RN, Apple Pay 4.9, Liquid Glass, iPhone Duo | `references/10-nen-tang.md` |
| Chấm điểm 100 | `references/11-cham-diem.md` |
| Quy trình, Appllama, artifact, nghiệm thu, rà nhiều màn, giao việc agent | `references/12-quy-trinh.md` |
| Lập gói thương hiệu (9 quyết định, quyết định đã duyệt) | `references/13-goi-thuong-hieu.md` |
| App thật đã học, mẫu xấu, mã màn Appllama | `references/14-tham-chieu.md` |
| Lớp premium: bóng, số có hình, ô đầu dòng, đề xuất theo loại màn | `references/15-lop-premium.md` |
| Mẫu cấp trên thành phần (xác nhận, nháp, lọc, chọn nhiều, nhập tiền…) | `references/16-mau.md` |
| 32 thẻ lõi mở rộng: media, quét, bản đồ, ngày giờ, nhập tiền, chat… | `references/thanh-phan-mo-rong.md` (mục lục → `references/mo-rong/*.md`, 32 thẻ) |
| Gói ngành (10): LMS, ERP/B2B, ecom, fintech, giao đồ / đặt chỗ, sức khoẻ, xã hội / chat, năng suất, nội dung, trợ lý AI | `references/nganh/README.md` |
| Tên + giá trị token (Sáng / Tối / hc / Tối-hc) | `references/token.md` |
| Hệ màu: vai ↔ iOS / M3 / Flutter, `fromSeed` Fidelity, ngưỡng theo vai, tương phản cao, mù màu | `references/17-he-mau.md` |
| Icon: bộ theo nền tảng, cỡ, thanh tab, icon nghiệp vụ | `references/18-icon.md` |
| Khung điện thoại HTML cho artifact | `templates/mobile-frame.html` |
| Quét tĩnh code mobile (Flutter / SwiftUI / Compose / RN) | `scripts/do-tinh-mobile.mjs` (`node scripts/do-tinh-mobile.mjs <path>`) |
