# Token — tên vai trò (lõi) + giá trị gói tham chiếu

Tên là hợp đồng dùng cho mọi app; giá trị dưới đây là **gói tham chiếu** (rút từ Viomni; giá trị Viomni hiện tại và tên trong code: `goi/viomni/references/he-thong.md`). App khác giữ tên, thay giá trị (chương 13; bắt đầu nhanh: thay 4 token `accent*` + thang Tối trung tính ở § Tối dưới bảng màu). Bốn giá trị mỗi màu: light, dark, hc (Sáng tăng tương phản), dark-hc (§ Tối tăng tương phản). Chọn giá trị, ngưỡng theo vai: chương 17.

## Màu

| Token | Sáng | Tối | Tương phản cao | Dùng |
|---|---|---|---|---|
| `canvas` | #f5f7fa | #000000 | #ffffff | Nền mọi màn (scaffold). Flutter: Theme.scaffoldBackgroundColor. |
| `card` | #ffffff | #1c1c1e | #ffffff | Thẻ, nhóm danh sách, khối tổng, ô tìm khi đứng trên ảnh. Luôn đặt trên canvas. |
| `sheet` | #f2f4f7 | #1c1c1e | #f4f4f4 | Nền sheet đáy. Trong sheet, nhóm dùng card để nổi lên. |
| `fill` | rgba(118,128,150,0.14) | #2c2c2e | rgba(0,0,0,0.10) | Rãnh thanh chọn, ô tìm, nút nhẹ, ô đầu dòng chưa có ảnh, nền avatar chữ cái. |
| `fill-strong` | rgba(118,128,150,0.26) | #3a3a3c | rgba(0,0,0,0.30) | Rãnh thanh tiến độ, sao chưa chấm, thanh kéo sheet. |
| `sep` | rgba(11,26,51,0.10) | #38383a | rgba(0,0,0,0.55) | Đường kẻ giữa các dòng trong nhóm (thụt theo nội dung), viền mảnh. |
| `ink` | #0b1a33 | #ffffff | #000000 | Chữ chính: tên màn, tên dòng, số tiền. ≥ 13.9:1 trên canvas, card, sheet ở cả hai giao diện. |
| `ink-2` | #3a4760 | #d1d1d6 | #1a1a1a | Chữ thân phụ (mô tả, nội dung thông báo), icon trong thanh trên. ≥ 8.7:1 trên canvas/card. |
| `muted` | #56637a | #98989f | #3b4250 | Dòng phụ, nhãn khối tổng, đầu nhóm, giờ, ký hiệu đ. ≥ 5.5:1 trên canvas/card/sheet (sáng), ≥ 6.8:1 (tối); 5.1:1 trên fill. |
| `accent` | #1d5fd1 | #5e9bff | #0040a8 | MÀU NHẤN DUY NHẤT = HÀNH ĐỘNG: nút chính, nút +, liên kết chữ, ‹ quay lại, ✓ mục đã chọn trong danh sách / menu, thanh tiến độ. Đang chọn (tab, chip, núm) mặc định lõi là `ink`; gói được chọn `accent` cho đang chọn (mặc định iOS) miễn khác hành động bằng đặc / đậm. |
| `on-accent` | #ffffff | #000000 | #ffffff | Chữ và icon trên nền accent (nút chính, nút +). Tối dùng chữ đậm vì accent tối sáng. 6.1:1 (sáng), 7.5:1 (tối). Gói tách `accent-fill` → chữ trắng trên `accent-fill`. |
| `accent-fill` | {accent} | #2f6fe0 | {accent} | Nền nút đặc khi `accent` (sắc dùng cho chữ) quá sáng để chữ trắng đạt 4.5:1 — thường ở Tối: đậm hơn `accent` tối 2–3 bậc, chữ trắng (kiểu iOS, khuyên dùng). Gói không tách thì = `accent` + `on-accent`. Không dùng `accent` (chữ) làm nền nút ở Tối khi đã tách. |
| `accent-tint` | #e6f0ff | rgba(94,155,255,0.16) | #dbe7ff | Nền nút phụ (cả nút trong thẻ), nhãn trạng thái xanh, avatar mình. Không làm nền cho tab / chip đang chọn. |
| `accent-ink` | #0147b3 | #5e9bff | #002f7a | Chữ trên accent-tint (nút phụ, nhãn xanh). Không dùng cho chip / tab đang chọn — mặc định `ink` đặc (qđ 1). 7.2:1 (sáng), 6.1:1 (tối) trên accent-tint. |
| `warning-tint` | #fff4d6 | rgba(255,196,61,0.14) | #fff0c2 | Nền nhãn cảnh báo / chưa xong (Chưa thu, Chưa kiểm). |
| `warning-ink` | #7a4f00 | #e8a33d | #4d3200 | Chữ trên warning-tint; số cảnh báo (194 ngày, 1 cây tồn lâu). 6.5:1 (sáng), 7.6:1 (tối) trên warning-tint. |
| `warning-mark` | #c27803 | #f5b544 | #8a5a00 | Chấm tồn lâu ở góc ô đầu dòng, đoạn 'Chưa thu' trong vòng tỉ lệ. Chỉ là dấu, không dùng làm chữ. ≥ 3:1 với nền kề (WCAG 1.4.11): 3.5:1 trên card, 3.3:1 trên canvas (Sáng; bản cũ #e9a23b chỉ 2.17:1). |
| `danger-tint` | #fdecea | rgba(240,98,90,0.16) | #ffe1de | Nền nhãn lỗi / quá hạn / ưu tiên cao; nền ô icon loại 'quá hạn'. |
| `danger-ink` | #a32720 | #ff6b60 | #701610 | Chữ trên danger-tint; nút chữ Xoá; dòng nguy hiểm trong menu. 6.4:1 (sáng), 5.9:1 (tối) trên danger-tint; 7.2:1 trên card. |
| `success-tint` | #e3f5ec | rgba(52,211,153,0.14) | #d7f2e3 | Nền nhãn hoàn tất (Đã thu đủ, Đã giao). |
| `success-ink` | #047857 | #34d399 | #03452f | Chữ trên success-tint; 'Đã xong' trong dòng hoạt động; xu hướng tăng (+6 so với tháng 10). 4.8:1 (sáng) / 6.4:1 (tối) trên success-tint, 5.5:1 trên card. |
| `notify-dot` | #e5484d | #ff453a | #b3141b | Huy hiệu điều hướng mặc định (thanh tab, ô ứng dụng, chuông, danh bạ): chấm 9–10 + vòng 2 màu nền, không số. Ngoại lệ số: giỏ hàng, đồng hồ đang chạy; gói chọn oval số (HIG) thì oval nền `notify-dot` chữ trắng. Chip số "cần xử lý" (Quá hạn 10) trong thanh chọn dùng cặp `danger-*`. |
| `badge-bg` | #fff1d6 | rgba(245,194,107,0.18) | #fff0c2 | Viên đếm số — chỉ khi gói cố ý chọn huy hiệu số để khớp web (vd --sidebar-badge). Mặc định lõi: không dùng ở điều hướng (dùng `notify-dot`). |
| `badge-ink` | #8a5a00 | #f5c26b | #4d3200 | Số trên badge-bg. 5.3:1 (sáng), 6.6:1 (tối). |
| `glass` | rgba(255,255,255,0.86) | rgba(28,28,30,0.92) | #ffffff | CHỈ thanh tab, thanh trên khi đã cuộn, thanh chọn nhiều, menu đang mở, khay đáy (menu / khay được phép nền `card` đặc + `shadow-raised` — gói chọn). Mờ 8 + bão hoà 1.15 (đã giảm từ 22 ở bản 25/11); kính phẳng: không vệt sáng, không gradient. |
| `glass-edge` | rgba(11,26,51,0.06) | rgba(255,255,255,0.08) | rgba(0,0,0,0.6) | Viền 1px của mọi bề mặt kính. |
| `scrim` | rgba(11,26,51,0.30) | rgba(0,0,0,0.50) | rgba(0,0,0,0.55) | Lớp phủ sau sheet và hộp thoại. |
| `inverse-surface` | #1f2a3d | #f2f2f7 | #000000 | Nền đảo: toast / snackbar nổi, tooltip, coachmark — tối trên app sáng, sáng trên app tối. Đặc, không kính. *(thêm 2.4.0)* |
| `inverse-ink` | #ffffff | #0b1a33 | #ffffff | Chữ / icon trên inverse-surface. 14.4:1 (sáng), 15.6:1 (tối), 21:1 (hc). *(thêm 2.4.0)* |
| `inverse-accent` | #8fb8ff | #1d5fd1 | #a8c8ff | Nút chữ trong toast (Hoàn tác, Xem). 7.2:1 (sáng), 5.2:1 (tối), 12.4:1 (hc) trên inverse-surface. *(thêm 2.4.0)* |
| `thumb` | #ffffff | #636366 | #ffffff | Núm thanh chọn (segmented): trắng ở Sáng, xám trung tính ở Tối (thang Tối § dưới) — không ánh màu nhấn. Bóng `0 3 8 rgba(0,0,0,.12)`. |
| `switch-on` | #34c759 | #30d158 | #248a3d | Công tắc bật — xanh lá hệ thống, không phải `accent`. Xanh lá chỉ ở đây, cặp `success-*` và số tăng / tiền vào. Sáng chỉ 2.2:1 trên card: công tắc GỐC của hệ điều hành (không đổi màu, không tự vẽ) được miễn theo ngoại lệ WCAG 1.4.11 và đọc được nhờ vị trí núm. Công tắc TỰ VẼ phải đạt ≥ 3:1 (dùng giá trị hc #248a3d cho rãnh) hoặc thêm dấu trong rãnh (I / O). |
| `tone-blue-bg` | #e3eafd | rgba(147,197,253,0.18) | #dbe5fc | Ô Bàn làm việc (màn Ứng dụng, Cần chú ý). |
| `tone-blue-fg` | #1d4ed8 | #93c5fd | #0b3399 | Icon Bàn làm việc trên tone-blue-bg. |
| `tone-red-bg` | #fde8e8 | rgba(252,165,165,0.18) | #fcdcdc | Ô Bán hàng. |
| `tone-red-fg` | #b42318 | #fca5a5 | #7d150d | Icon Bán hàng. |
| `tone-orange-bg` | #fdece3 | rgba(253,186,140,0.18) | #fce1d2 | Ô Kho. |
| `tone-orange-fg` | #9a3412 | #fdba8c | #6b2409 | Icon Kho. |
| `tone-violet-bg` | #efe7fd | rgba(196,181,253,0.18) | #e6dafc | Ô Công việc. |
| `tone-violet-fg` | #5b21b6 | #c4b5fd | #40177f | Icon Công việc. |
| `tone-teal-bg` | #e6f3f2 | rgba(127,227,218,0.18) | #d6ecea | Ô Tài chính. |
| `tone-teal-fg` | #075e59 | #7fe3da | #033f3b | Icon Tài chính. |
| `tone-neutral-bg` | #eef1f5 | rgba(230,234,240,0.14) | #e4e8ee | Ô Hệ thống. |
| `tone-neutral-fg` | #0b1a33 | #e6eaf0 | #000000 | Icon Hệ thống. |
| `chat-out` | {accent} | {accent} | {accent} | Bong bóng tin gửi đi — ngoại lệ có tên duy nhất của luật màu bốn nghĩa (chương 04 luật 4). Chữ: on-accent. |
| `chat-in` | {fill} | {fill} | {fill} | Bong bóng tin nhận, không bóng (#36); gói được chọn {card} + `shadow-card`. Chữ: ink. |
| `field-edge` | #7a8392 | #7c7c82 | #000000 | Viền ô nhập, ô chọn, công tắc tắt — mọi thành phần cần nhận ra được. ≥ 3:1 trên card và canvas (khác sep: sep chỉ trang trí). |
| `focus` | #1d5fd1 | #5e9bff | #000000 | Vòng focus bàn phím / trợ năng: viền 2px đặc, cách 2px. ≥ 3:1 trên mọi nền. |

### Tối: nền đen trung tính (mặc định lõi)

Tối dùng thang xám trung tính của hệ điều hành (cột Tối của bảng trên), không nền xanh đen. Bậc: `canvas` #000 → `card`/`sheet` #1c1c1e → `fill` (ô trong sheet) #2c2c2e → kẻ #38383a; núm thanh chọn #636366.

- Màu nhấn ở Tối tách hai sắc: `accent` (chữ, icon — sáng hơn để đọc trên đen) và `accent-fill` (nền nút, chữ trắng). Một sắc không vừa cả hai việc.
- Chấm đỏ, công tắc, thành công dùng bản Tối của màu hệ thống (sáng hơn bản Sáng một bậc).
- Soát: nền hay viền nào có ánh màu nhấn (xanh xám) → đổi về thang trên.

### Tối tăng tương phản *(thêm 2.4.0)*

Mỗi màu có 4 giá trị: Sáng · Tối · Sáng-hc (cột Tương phản cao ở bảng trên) · **Tối-hc** (bảng dưới) — HIG Increase Contrast cho cả hai giao diện; cách nối nền tảng: chương 17 §4. Token không có trong bảng dưới: Tối-hc = giá trị Tối. Đích: chương 17 §3 cột hc.

| Token | Tối-hc | Tỉ lệ đo |
|---|---|---|
| `canvas` · `card` · `sheet` | #000000 · #1c1c1e · #1c1c1e | — |
| `fill` | #3a3a3c | — |
| `sep` | #8e8e93 | 5.2:1 trên card |
| `ink` · `ink-2` | #ffffff · #ebebf0 | 17.0 · 14.3 trên card |
| `muted` | #d1d1d6 | 11.2 trên card, 7.5 trên fill |
| `accent` · `focus` | #9fc2ff · #ffffff | 9.4 · 17.0 trên card |
| `on-accent` | #000000 | 11.6 trên accent |
| `accent-fill` | #0f4bb8 | chữ trắng 7.7 |
| `accent-tint` · `accent-ink` | #1f2d47 · #b3ceff | 8.7 trên tint |
| `danger-tint` · `danger-ink` | #3d1a17 · #ff9b93 | 7.6 trên tint, 8.4 trên card |
| `success-tint` · `success-ink` | #10301f · #6ee7b7 | 9.4 trên tint |
| `warning-tint` · `warning-ink` | #3a2c10 · #ffd27a | 9.5 trên tint |
| `notify-dot` | #ff6961 | 6.0 trên card |
| `field-edge` | #c7c7cc | 10.1 trên card |
| `inverse-surface` · `inverse-ink` · `inverse-accent` | #ffffff · #000000 · #0040a8 | 21 · 9.1 |
| `glass` | #1c1c1e (đặc) | hc không kính |

## Chữ

| Kiểu | Cỡ / dòng / đậm | Dùng |
|---|---|---|
| `display` | 30px / 36px / 700 | Câu hỏi onboarding, tiêu đề paywall / chào mừng / đăng nhập. Tối đa 2 dòng, một trên màn. |
| `screen-title` | 28px / 34px / 700 | Tên màn gốc tab, trái, cùng hàng chuông. Một trên một màn. Gói chọn 28–34 (iOS Large Title 34; gói tham chiếu 28); dùng cả ở màn con khi gói cho phép. |
| `greeting` | 26px / 32px / 600 | Lời chào màn bệ phóng, căn giữa. |
| `sheet-title` | 20px / 26px / 700 | Đầu sheet và hộp thoại, trái. |
| `nav-title` | 17px / 22px / 700 | Tiêu đề màn con, giữa; dòng phụ dùng micro. |
| `group-label` | 13px / 18px / 600 | Đầu nhóm, CHỮ HOA giãn 0.05em, muted. Bên phải (một trong hai): tổng tiền nhóm 13/600 `ink-2` tabular **hoặc** hành động chữ `accent` 15/600 chữ thường. |
| `money-sheet` | 40px / 48px / 700 | Số tiền giữa sheet (Ghi thu, Ghi chi). Khít −0.03em; ký hiệu đ 0.56em muted. Số tabular. |
| `money-hero` | 32px / 38px / 700 | Số chính khối tổng. Khít −0.03em; đ 0.56em muted. |
| `row-money` | 15px / 21px / 600 | Tiền cuối dòng, không bao giờ cắt hay rút gọn. |
| `stat` | 15px / 21px / 600 | Số phụ trong khối tổng (tối đa 3), nhãn dưới là micro. |
| `row-title` | 15px / 21px / 600 | Tên dòng, tối đa 2 dòng. |
| `body-long` | 17px / 26px / 400 | Đoạn đọc liền ≥ 3 dòng: bài học, bài viết, mô tả dài, điều khoản (HIG Body 17). Bề rộng đọc ≤ ~560. |
| `body` | 15px / 22px / 400 | Mô tả ngắn, bình luận, nội dung thông báo, dòng dữ liệu. |
| `input` | 16px / 22px / 400 | Chữ trong ô nhập. 16 để iOS không tự phóng to. |
| `row-sub` | 13px / 18px / 400 | Dòng phụ dưới tên, muted, cho xuống 2 dòng nếu cần (không cắt chữ quan trọng). |
| `label` | 12px / 16px / 600 | Chữ trong nhãn trạng thái (cao 22, bo 6) và viên đếm. |
| `micro` | 12px / 16px / 500 | Nhãn dưới số phụ, dòng phụ dưới tiêu đề màn con. |
| `tab-label` | 11px / 14px / 500 | Nhãn thanh tab ≤ 9 ký tự; chưa chọn 500 `muted`, đang chọn 600 `ink`. Cao dòng 14 (≥ 1.2). |

Cao dòng ≥ 1.2 mọi kiểu; thân đọc tiếng Việt ≥ 1.4. Hai bậc kề nhau chênh ≥ 2px **hoặc** khác đậm / màu / HOA (`row-sub` 13/400 `muted` vs `micro` 12/500: khác đậm). Không dùng độ đậm < 400 (Light, Thin); 800+ chỉ ở cỡ ≥ 28.

Ánh xạ Dynamic Type (iOS) / thang M3 (Android) để phóng theo cỡ chữ hệ thống: `display` ≈ Title 1 bold / headline small · `screen-title` = Title 1 28/34 (gói chọn 34 → Large Title 34/41) · `sheet-title` ≈ Title 3 20/25 · `nav-title` = Headline 17/22 · `body-long` = Body 17/22 · `input` = Callout 16/21 / body large · `row-title`, `body` ≈ Subhead 15/20 · `row-sub`, `group-label` = Footnote 13/18 · `label`, `micro` = Caption 1 12/16 / label medium · `tab-label` = Caption 2 11/13 / label small. Nhãn thanh tab không bắt buộc phóng; thân thì bắt buộc.

Mọi số (tiền, giờ, đếm, số trong chip / thanh chọn) dùng chữ số tabular. Gói được dịch cả nhóm thân dòng lên một bậc (`row-title` / `row-money` 15 → 16, `row-sub` 13 → 14) — dịch cả nhóm, không dịch lẻ. Cách dùng thang trên màn: chương 05 § Thang chữ.

## Khoảng cách

| Token | Giá trị | Dùng |
|---|---|---|
| `space-2` | 2px | Khe giữa tên và dòng phụ trong một dòng. |
| `space-4` | 4px | Khe icon–chữ trong viên đếm, giữa các ảnh nhỏ. |
| `space-8` | 8px | Khe giữa chip, giữa ô tìm và hàng viên lọc. |
| `space-10` | 10px | Khe ô đầu dòng → chữ; khe giữa khối trong sheet. |
| `space-12` | 12px | Khe giữa các nhóm trên trang; đệm dọc dòng 2 hàng. |
| `space-16` | 16px | Lề ngang trang; đệm ngang dòng và thẻ; đầu nhóm cách nhóm trên. |
| `space-20` | 20px | Nút + cách mép phải; khe hàng lưới ứng dụng. |
| `space-24` | 24px | Đầu nhóm cách nhóm trên khi muốn tách mạnh; đáy sheet trên vùng an toàn. |
| `space-32` | 32px | Khe giữa các phần lớn của màn dài (báo cáo, màn Ứng dụng). |
| `fab-gap` | 20px | Khe nút + phía trên thanh tab. |
| `inset-tabbar` | 112px | Đệm đáy danh sách màn tab = thanh tab + vùng an toàn + 24. |
| `space-page-wide` | 24px | Lề ngang khi cửa sổ ≥ 600 (M3 medium trở lên); khe giữa hai khung 24. |

## Bo góc

| Token | Giá trị | Dùng |
|---|---|---|
| `radius-label` | 6px | Nhãn trạng thái. |
| `radius-control` | 10px | Ô tìm, ô nhập, chip lựa chọn, thanh chọn (rãnh), ô đầu dòng 36, ảnh xem trước. |
| `radius-group` | 16px | Nhóm danh sách, khối tổng, thẻ, menu bật lên. |
| `radius-app-tile` | 20px | Ô icon ứng dụng 64 (màn Ứng dụng) — khớp web 72/22. |
| `radius-sheet` | 32px | Hai góc trên của sheet đáy. |
| `radius-bubble` | 18px | Bong bóng chat (gói chọn 18–20); góc đuôi 4–6 ở tin cuối cụm (#36). |
| `radius-pill` | 999px | Nút chính/phụ, nút +, thanh tab, viên lọc, viên Cần chú ý, avatar. |

## Kích thước

| Token | Giá trị | Dùng |
|---|---|---|
| `size-touch` | 44px | Vùng chạm tối thiểu mọi thứ bấm được (kể cả icon 20 — bọc 44); Android 48. Khe giữa hai vùng ≥ 8. |
| `size-touch-primary` | 56px | Vùng chạm nút chính, nút +, và mọi nút ở app dùng khi di chuyển / đeo găng (kho, giao hàng, hiện trường); khe ≥ 12 (bắt buộc khi một bên là phá huỷ). Hình được nhỏ hơn, vùng chạm mở ra 56. |
| `size-fab` | 56px | Nút + tròn. |
| `size-tabbar` | 66px | Cao thanh tab (viên kính, cách đáy 26–34). |
| `size-search` | 38px | Cao ô tìm. |
| `size-segmented` | 34px | Cao rãnh thanh chọn. |
| `size-button` | 52px | Cao nút chính ở đáy sheet / khay; nút trong thân 44. |
| `size-row` | 52px | Cao tối thiểu dòng 1 hàng; dòng 2 hàng ~60. |
| `size-label` | 22px | Cao nhãn trạng thái. |
| `size-leading-tile` | 36px | Ô đầu dòng (vật). Avatar người 32. |
| `size-app-tile` | 64px | Ô icon ứng dụng. |
| `size-ring` | 44px | Vòng tỉ lệ cạnh số tổng. |
| `size-icon-tab` | 26px | Icon thanh tab (chọn: nét 2.1). |
| `size-icon` | 22px | Icon thanh trên, icon trong dòng 20. |

## Thời lượng

| Token | Giá trị | Dùng |
|---|---|---|
| `dur-fast` | 120ms | Phản hồi chạm (co 0.97), đổi màu. |
| `dur-base` | 200ms | Đổi trạng thái, núm thanh chọn, lớp phủ hiện. |
| `dur-slow` | 320ms | Chuyển màn tự viết (hiếm). |
| `dur-sheet` | 380ms | Sheet trượt lên. |
| `dur-count` | 600ms | Số tổng đếm từ cũ tới mới (chỉ khi giá trị đổi). |
| `dur-fill` | 800ms | Thanh / vòng tỉ lệ lấp, trễ 90ms sau khối. |

## Đường cong

| Token | Giá trị | Dùng |
|---|---|---|
| `ease-standard` | cubic-bezier(0.2, 0.8, 0.2, 1) | Mặc định mọi chuyển động kể chuyện. |
| `ease-sheet` | cubic-bezier(0.2, 0.9, 0.25, 1) | Sheet trượt lên. |
| `ease-pop` | cubic-bezier(0.3, 1.6, 0.5, 1) | Chỉ huy hiệu / chấm bật ra. |

## Bóng

| Token | Dùng |
|---|---|
| `shadow-card` | Nhóm, khối tổng, thẻ (lớp premium). Sáng: 3 lớp rất nhẹ theo màu `ink` — `0 0 0 .5px` α .07 · `0 1px 2px` α .04 · `0 8px 24px -12px` α .10. Tối: chỉ viền `0 0 0 .5px rgba(255,255,255,.07)`. |
| `shadow-raised` | Menu bật lên, popover, thanh tab, ô ứng dụng đang nhấn giữ. |
| `shadow-sheet` | Sheet đáy. |
| `shadow-primary` | Chỉ nút +: bóng XÁM mảnh theo `ink` (`0 4 12` α .16 + `0 1 2` α .10). Không bóng ánh màu nhấn trên nút nào. |
