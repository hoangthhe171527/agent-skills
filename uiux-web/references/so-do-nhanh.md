# Số đo nhanh

Mục đích: số hay dùng khi vẽ, gom từ các chương. Lệch nhau thì chương gốc đúng.

| Thứ | Số |
|---|---|
| Thang khoảng cách | 0·2·4·8·12·16·20·24·32·40·48·64·80·96·128; trong nhóm < giữa nhóm |
| Chữ [app] | gốc 14: 12/18 · 14/20 · 16/24 · 20/28 · 24/32 · 28–32; ≤ 3 cỡ mỗi màn |
| Chữ [nd] / [mkt] | thân 16–18; dòng 45–75 ký tự (`66ch`); line-height 1.5–1.65; hero 48–60 bằng `clamp()` |
| Tiếng Việt | nhãn một dòng bị cắt dọc line-height ≥ 1.4 (12px: 1.5); đoạn 1.5–1.65; tiêu đề ≥ 20px nhiều dòng ≥ 1.3; CHỮ HOA dấu chồng không cắt dọc — `overflow-x: clip` hoặc `padding-block ≥ 0.25em` (đo render 27/11 · B, 05 §3) |
| Mật độ | compact / chuẩn / thoáng chỉ đổi control, hàng bảng, padding ô, khe thanh công cụ, khoảng ô form — không đổi chữ, lề trang |
| Control | 24 / 32 / 40 / 48; mặc định theo gói {32, 36, 40}; không trộn cỡ trong một nhóm |
| Hàng bảng | compact 32 · chuẩn 40 · thoáng 48 |
| Form | 32 giữa ô (trang) · 16–24 (modal / panel) · 48 ô cuối → nút |
| Modal | S / M / L ≈ 400 / 600 / 800; ≤ 5 trường, nhiều hơn → panel / trang |
| Điểm gãy | theo nội dung; mốc 600 · 840 · 1200 · 1600; reflow 320 |
| Thời lượng | phản hồi ≤ 150 ms (màu) / ≤ 200 ms (transform); thoát ≈ 60–70% vào; so le 30–50 ms |
| Z | dropdown 1000 · sticky 1100 · modal 1200 · popover 1300 · toast 1400 · tooltip 1500 |
| Biểu đồ | line < 4 điểm → KPI; bar ≤ 12 dọc / 13–50 ngang / > 50 bảng; pie ≤ 5 lát |
