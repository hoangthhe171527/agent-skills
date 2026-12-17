# 08 · Trạng thái

Mỗi vùng dữ liệu và mỗi thao tác phải có đủ trạng thái: tải, trống, lỗi, không quyền, có dữ liệu — kèm thời gian chờ, lạc quan, lưu tự động.
Đọc khi: dựng màn có dữ liệu từ máy chủ; vẽ artifact (công tắc trạng thái); rà "màn trắng", "lỗi im lặng"; xử lý mã lỗi API.

## 1. Năm trạng thái nền của một vùng

Mỗi vùng tự tải (bảng, khối dashboard, panel, biểu đồ, danh sách) vẽ đủ 5 trạng thái; artifact có công tắc cho cả 5 (qđ 33).

| Trạng thái | Hiện gì | Mục |
|---|---|---|
| Đang tải | Khung xương đúng bố cục, nhãn / tiêu đề thật | §3 |
| Có dữ liệu | Nội dung; làm mới thì giữ dữ liệu cũ | §3, §8 |
| Trống | Một trong 5 loại, mỗi loại một hành động | §4 |
| Lỗi | Trong khối, lần cập nhật cuối, Thử lại | §5 |
| Không quyền | Nói rõ thiếu quyền + cách xin | §6 |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mỗi vùng tải dữ liệu có đủ 5 trạng thái trên | 5 | [app] | Chuẩn | ≥ 5 nguồn · D |
| Một vùng hỏng không làm sập trang: mỗi khu bọc ranh giới lỗi riêng | — | [app] | Chuẩn | D |
| Không hiện "trống" khi dữ liệu còn đang tải; không hiện "0" khi chưa biết | — | [chung] | Sàn | NN/g empty states · B (sai số liệu) |
| Số đếm, tổng theo đúng bộ lọc / phạm vi đang áp, tính lại mỗi lần đổi | — | [app] | Sàn | E (sai số liệu) |
| Trạng thái vùng giữ khi chuyển tab trình duyệt / quay lại; bộ lọc, trang, cuộn giữ trong URL | — | [app] | Chuẩn | Baymard · B |
| **Không để sót UI scaffolding / debug**: checkbox thử nghiệm, toggle debug, hàng "test" chỉ đặt sau cờ build hoặc tham số riêng, không xuất hiện trên màn sản phẩm | 0 | [chung] | Chuẩn | XIAS · C |

## 2. Thời gian chờ (qđ 23)

| Chờ | Hiện | Mức | Căn cứ |
|---|---|---|---|
| ≤ 0,1 s | Chỉ kết quả; trạng thái nhấn / chọn xong trong mốc này | Chuẩn | NN/g · B |
| < 1 s | Không chỉ báo; chỉ báo nếu có thì hiện sau ~400 ms (tránh nháy), đã hiện thì giữ ≥ ~300 ms | Chuẩn | NN/g · B · qđ 23 |
| 1–10 s | Thao tác: spinner trong nút / khối + chữ nói đang làm gì ("Đang tải bình luận…"). Tải vùng / trang: khung xương đúng bố cục | Chuẩn | NN/g · B |
| > 10 s | Thanh %, thời gian còn lại (hoặc "12 / 50"), nút Huỷ; cho làm việc khác | Chuẩn | NN/g · B |
| Vài phút | Chạy nền + báo khi xong (thông báo / chuông), có trang theo dõi tiến độ | Chuẩn | Carbon · C |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Không chỉ báo tĩnh; không câu "Vui lòng không bấm lại" — chặn gửi trùng bằng code | 0 | [chung] | Chuẩn | NN/g · B |
| Thanh % không đứng ở 99%; ước lượng dao động nhiều → đếm bước thay thời gian | — | [chung] | Hoàn thiện | NN/g · B |
| Thao tác có giới hạn thời gian (phiên): cảnh báo + gia hạn + giữ dữ liệu → 16 §12 | ≥ 20 s | [chung] | Sàn | WCAG 2.2.1 · A |

## 3. Đang tải

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Tải vùng / trang dùng khung xương **đúng bố cục cuối** (thanh đúng cỡ giá trị thật); nhãn, tiêu đề, tiêu đề cột hiện ngay | — | [app] | Chuẩn | NN/g skeleton · B · qđ 23 |
| Không spinner toàn trang chặn mọi thứ; dashboard nhiều nguồn tải từng khối (khung trước, dữ liệu sau) | — | [app] | Chuẩn | Carbon · C |
| Thay khung xương bằng dữ liệu không nhảy bố cục; giữ chỗ cho ảnh / số đếm | CLS < 0.1 | [chung] | Chuẩn | CWV · → 10 |
| Làm mới / đổi lọc khi đã có dữ liệu: giữ dữ liệu cũ, làm mờ nhẹ + chỉ báo nhỏ, không nháy từng ô, không nhảy về đầu trang | — | [app] | Chuẩn | NN/g filters · B |
| Vùng đang tải `aria-busy="true"`; báo "Đang tải …" một lần, "Đã tải xong" (hoặc số kết quả) một lần — không đọc từng thanh khung xương | — | [chung] | Chuẩn | WCAG 4.1.3 · A |
| Đang tải giữ focus tại chỗ; không dời focus về đầu trang | — | [chung] | Sàn | WCAG 2.4.3 · A |
| Shimmer tuỳ gói; tắt khi giảm chuyển động (→ 07 §8) | — | [chung] | Hoàn thiện | qđ 23 |

## 4. Trống — 5 loại

Mỗi loại: câu nói cái gì trống + vì sao, **một** hành động. Hình → thanh-phan §Empty state.

| Loại | Nói gì | Một hành động | Ví dụ |
|---|---|---|---|
| Lần đầu (chưa có gì) | Vùng này sẽ chứa gì, vì sao có ích | Tạo mục đầu tiên (+ nhập từ tệp / dùng mẫu là link phụ) | "Chưa có đơn hàng nào. Đơn tạo từ cửa hàng và kênh chat sẽ hiện ở đây." · Tạo đơn |
| Không khớp lọc / tìm | Không có kết quả cho điều kiện đang áp, nêu điều kiện | Xoá bộ lọc (hoặc mở rộng phạm vi tìm) | "Không có đơn nào khớp “Chờ duyệt · Tháng 11”." · Xoá bộ lọc |
| Đã xong hết | Tích cực, ngắn; không ăn mừng việc thường | Về danh sách khác / xem đã xong | "Đã xử lý hết hộp thư." · Xem đã đóng |
| Không có quyền | Không có quyền xem vùng này, ai cấp quyền | Yêu cầu quyền (hoặc nêu người quản trị) | "Bạn chưa có quyền xem Báo cáo lãi lỗ. Quản trị viên: Lan." · Gửi yêu cầu |
| Lỗi tải | Không tải được (khác với trống) | Thử lại | → §5 |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Ba loại trống / không khớp lọc / không quyền luôn phân biệt được bằng chữ — không dùng chung một câu "Không có dữ liệu" | 3 | [app] | Sàn | Carbon · C · NN/g · B (hiểu sai dữ liệu) |
| Mỗi trạng thái trống có đúng một hành động chính; không ngõ cụt | 1 | [chung] | Chuẩn | Carbon, NN/g · D |
| Không khớp lọc: giữ thanh lọc + chip để gỡ; không ẩn công cụ lọc | — | [app] | Chuẩn | NN/g · B |
| Biểu đồ trống vẫn vẽ trục với đường 0 / cột trống cho kỳ không có số, kèm câu ngắn | — | [app] | Chuẩn | E |
| Lần đầu cả màn trống: giữ khung trang, đặt hành động đầu tiên đúng chỗ dữ liệu sẽ hiện; **làm chủ khung nhìn** (căn giữa hoặc lấp nhịp không gian có chủ đích, không để khối nhỏ dính sát header với khoảng trắng lớn bên dưới trông như trang lỗi chưa tải xong); thiết lập nhiều bước ghi tiến độ thật | — | [app] | Hoàn thiện | E; XIAS · C |

## 5. Lỗi

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Lỗi tải nằm **trong khối bị lỗi**: "Không tải được <vùng>", lần cập nhật cuối ("Cập nhật 09:14"), nút Thử lại; khối khác vẫn chạy | — | [app] | Chuẩn | qđ 23 |
| Dữ liệu cũ còn có thì giữ hiện kèm dấu lạc hậu, lỗi báo ở đầu khối — không xoá dữ liệu cũ vì lỗi làm mới | — | [app] | Chuẩn | E |
| Lỗi nói chuyện gì xảy ra + làm gì tiếp, lời thường; mã kỹ thuật chỉ là mã tham chiếu nhỏ để báo hỗ trợ | — | [chung] | Chuẩn | NN/g errors · B · → 05 |
| Lỗi không bao giờ im lặng: request thất bại phải hiện ở giao diện (không chỉ `console`) | — | [chung] | Sàn | E (mất dữ liệu) |
| Giữ nguyên dữ liệu người dùng đã nhập khi lỗi, kể cả giá trị sai | 0 ô bị xoá | [chung] | Sàn | NN/g · B |
| Cùng lỗi lặp ~3 lần → đưa trợ giúp sâu hơn (link, liên hệ) | ~3 | [chung] | Hoàn thiện | NN/g · B |

**Xử lý theo mã** (mỗi mã một cách, không gộp "Đã có lỗi xảy ra"):

| Mã / tình huống | Hiện ở đâu | Làm gì |
|---|---|---|
| 400 / 422 lỗi dữ liệu | Tại từng ô (FormField) + ErrorSummary khi gửi | Ánh xạ lỗi máy chủ về đúng ô; lỗi không thuộc ô → inline alert trên nút gửi |
| 401 hết phiên | Hộp đăng nhập lại / chuyển trang đăng nhập | Giữ dữ liệu đang nhập (nháp cục bộ); đăng nhập xong quay về đúng chỗ và gửi lại được |
| 403 không quyền | Trạng thái không quyền của vùng (§6) | Không phải "lỗi hệ thống"; nêu cách xin quyền |
| 404 không tìm thấy | Thay nội dung vùng / trang | "Không tìm thấy đơn #1023 — có thể đã bị xoá." + về danh sách / tìm |
| 409 xung đột | Inline alert trên form / bản ghi | Nói ai đổi, lúc nào; lựa chọn: Tải bản mới · Giữ bản của tôi (ghi đè) · So sánh; không mất bản đang nhập |
| 429 quá tần suất | Tại chỗ thao tác | "Thử lại sau 30 giây" theo `Retry-After`; nút tự mở lại khi hết giờ; không tự dội request |
| 5xx / timeout | Trong khối / inline alert | Thử lại (thao tác an toàn thì tự thử lại có giãn cách, tối đa vài lần); mã tham chiếu để báo hỗ trợ |
| Mất mạng | Banner toàn ứng dụng (§9) | Không hiện như lỗi máy chủ; xếp hàng thao tác ghi |

**Bề mặt thông báo theo độ khẩn** (thấp → cao; chi tiết hình → thanh-phan §Toast, §Inline alert, §Alert dialog):

| Bậc | Bề mặt | Dùng cho | Tự ẩn |
|---|---|---|---|
| 1 | Toast | Kết quả thao tác, Hoàn tác; điều không thấy tại chỗ | Không nút: 5–8 s; có nút / lỗi: không (qđ 3) |
| 2 | Tại chỗ (lỗi ô, inline alert trong khối) | Lỗi nhập, lỗi tải khối, cảnh báo gắn một vùng | Không — mất khi đã xử lý |
| 3 | Banner trang / ứng dụng | Điều ảnh hưởng cả trang, còn hiệu lực (mất mạng, hết hạn gói, chỉ đọc, bảo trì) | Không — đóng được trừ khi phải xử lý |
| 4 | Hộp thoại | Phải quyết định ngay, hệ quả cao / không đảo được | Không — chặn tới khi chọn |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chọn bậc thấp nhất đủ để người dùng không bỏ lỡ; lỗi form không bao giờ chỉ ở toast | — | [chung] | Chuẩn | Atlassian, Fluent, Carbon · D · qđ 3 |
| Mức độ báo bằng icon + chữ, không chỉ màu; lỗi khẩn `role="alert"`, còn lại `role="status"` | — | [chung] | Sàn | WCAG 1.4.1, 4.1.3 · A |

## 6. Không quyền

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Không có quyền với **hành động** → ẩn control (qđ 4); không có quyền với **vùng / trang** người dùng mở tới → nói rõ, không ẩn im lặng | — | [app] | Chuẩn | Carbon · C · qđ 4 |
| Ba mức phân biệt: không xem · chỉ xem · sửa; chỉ xem thì bỏ dấu hiệu sửa, có một dòng lý do ("Chỉ đọc — kỳ đã khoá sổ") | 3 | [app] | Chuẩn | E |
| Màn không quyền nêu ai cấp quyền / nút "Yêu cầu quyền"; không mã lỗi trơn | — | [app] | Chuẩn | Carbon · C |
| Chế độ chỉ đọc giữ chữ ≥ 4.5:1, focus và chép được (khác "không dùng được") | 4.5:1 | [chung] | Sàn | WCAG 1.4.3 · A |
| Dữ liệu bị lọc bớt vì quyền → ghi rõ ("Đang xem đơn của chi nhánh bạn") để tổng không bị hiểu sai | — | [app] | Sàn | E (sai số liệu) |

## 7. Thành công

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chỉ báo thành công sau khi máy chủ xác nhận; không có request thật thì không hiện "thành công" | — | [chung] | Sàn | qđ 23 (bịa kết quả) |
| Kết quả thấy ngay tại chỗ (dòng mới, giá trị đổi) → phản hồi tại chỗ ("Đã lưu" cạnh nút ~2 s), không thêm toast | — | [chung] | Chuẩn | E |
| Kết quả không thấy tại chỗ (gửi email, chạy nền) → toast; việc lớn (thanh toán, nộp) → trang kết quả có mã tham chiếu và bước tiếp | — | [chung] | Chuẩn | D |
| Một hành động giữ một tên suốt luồng (nút "Gửi báo giá" → "Đã gửi báo giá") | — | [chung] | Chuẩn | → 05 |
| Không ăn mừng thao tác thường; ăn mừng tỉ lệ với tần suất và hệ quả | — | [chung] | Hoàn thiện | E |

## 8. Đang đồng bộ / lạc hậu / thời gian thực

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Dữ liệu không tự cập nhật có dấu "Cập nhật lúc 09:14" + nút Làm mới | — | [app] | Chuẩn | E |
| Đang đồng bộ: chỉ báo nhỏ cạnh dấu thời gian, không chặn vùng | — | [app] | Chuẩn | E |
| Dữ liệu mới đến không tự chèn làm nhảy chỗ đang đọc → nút "Có 3 mục mới" | — | [app] | Chuẩn | E · WCAG 2.2.2 |
| Không đẩy live region mỗi giây; vùng tự cập nhật liên tục có nút Tạm dừng | — | [chung] | Sàn | WCAG 2.2.2 · A |
| Bản ghi người khác đang sửa: hiện ai đang sửa; lưu đè → xử lý như 409 | — | [app] | Hoàn thiện | E |

## 9. Offline

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mất mạng → banner toàn ứng dụng "Mất kết nối — thay đổi sẽ gửi khi có mạng" (hoặc "… chưa lưu được"); có mạng lại → báo ngắn rồi ẩn | — | [chung] | Chuẩn | D |
| Dữ liệu đọc từ bộ nhớ đệm hiện kèm dấu lạc hậu | — | [app] | Chuẩn | E |
| Thao tác ghi khi mất mạng: hoặc xếp hàng (mỗi mục "Chờ gửi", tự gửi khi có mạng, lỗi thì báo từng mục), hoặc khoá kèm lý do — chọn một mỗi luồng | — | [app] | Chuẩn | E |
| Không mất dữ liệu đang nhập khi mất mạng / đóng tab: lưu nháp cục bộ, khôi phục khi mở lại | — | [chung] | Sàn | E (mất dữ liệu) |
| Thao tác tiền / ghi sổ không xếp hàng ngầm: khoá + nói rõ, tránh gửi trùng khi có mạng lại (khoá idempotency) | — | [app] | Sàn | E (sai số liệu) |

## 10. Lạc quan (optimistic) + hoàn tác

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Cập nhật lạc quan chỉ cho thao tác nhỏ, hay thành công, đảo được: tick xong, đổi trạng thái, bật switch, kéo thẻ, sắp xếp, gắn nhãn | — | [app] | Chuẩn | E |
| Không lạc quan cho tiền, ghi sổ, gửi ra ngoài (email, hoá đơn), xoá vĩnh viễn — chờ máy chủ | — | [app] | Sàn | E (sai số liệu) |
| Lạc quan thất bại → trả giao diện về trạng thái cũ ngay tại chỗ + báo lỗi có Thử lại, không tự ẩn | — | [app] | Sàn | E (lỗi im lặng) |
| Thao tác đảo được, hệ quả thấp → làm ngay + Hoàn tác thay cho hộp thoại xác nhận (→ 16 xác nhận theo hệ quả) | — | [chung] | Chuẩn | NN/g · B · qđ 21 |
| Toast Hoàn tác không tự ẩn; Hoàn tác có lối khác (thùng rác giữ N ngày, Ctrl/⌘+Z, lịch sử) | — | [chung] | Sàn | qđ 3 · WCAG 2.2.1 |
| Xoá mềm: mục vào thùng rác, khôi phục được; ghi rõ thời hạn giữ | — | [app] | Chuẩn | NN/g · B |

## 11. Lưu tự động & "Đã lưu"

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chỉ báo lưu đặt cố định cạnh tiêu đề / trong StickyActionBar: "Đang lưu…" → "Đã lưu lúc 10:42" → lỗi "Chưa lưu được · Thử lại" (giữ tới khi xử lý) | 3 trạng thái | [chung] | Chuẩn | NN/g complex apps · B |
| Lưu sau khi ngừng gõ ~1–2 s và khi rời ô; không lưu mỗi phím | 1–2 s | [chung] | Chuẩn | E |
| Không toast mỗi lần lưu tự động; chỉ báo qua `role="status"` khi lưu lỗi (và lần lưu đầu nếu cần) | — | [chung] | Chuẩn | E |
| Một màn chọn một mô hình: lưu tự động **hoặc** nút Lưu; không trộn trong cùng nhóm (→ thanh-phan §SettingRow) | 1 | [chung] | Chuẩn | E |
| Có thay đổi chưa lưu mà rời trang / đóng lớp phủ → hỏi (→ 16); `beforeunload` chỉ khi thật sự còn thay đổi | — | [chung] | Sàn | E (mất dữ liệu) |
| Văn bản / cấu hình quan trọng có lịch sử phiên bản và khôi phục | — | [app] | Hoàn thiện | NN/g · B |

## 12. Trạng thái control
Tám trạng thái control, thứ tự ưu tiên khi chồng, "không dùng được" và chỉ đọc → 04 §3.

## Soát nhanh
- Mỗi vùng có đủ 5 trạng thái; artifact có công tắc cho từng trạng thái?
- Chỉ báo chờ đúng mốc (< 1 s không, 1–10 s khung xương / spinner + chữ, > 10 s % + Huỷ)?
- Trống / không khớp lọc / không quyền phân biệt bằng chữ, mỗi loại một hành động?
- Lỗi trong khối, có lần cập nhật cuối + Thử lại; mỗi mã API xử lý riêng; không lỗi im lặng?
- Thông báo đúng bậc độ khẩn; lỗi form không chỉ ở toast?
- "Thành công" chỉ sau xác nhận máy chủ; lạc quan thất bại có trả về?
- Mất mạng / hết phiên không mất dữ liệu đang nhập; không gửi trùng tiền?
- Lưu tự động có chỉ báo 3 trạng thái?
