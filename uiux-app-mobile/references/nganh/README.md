# Gói ngành

Gói ngành là **tầng giữa** của chuẩn: nằm giữa **lõi** (khuôn màn, 37 thành phần, lõi mở rộng, token — đúng cho mọi app) và **gói thương hiệu** (9 quyết định sắc thái của một app, chương 13). Gói ngành nói một ngành **dựng màn thế nào**: tab nào, màn chủ chốt nào, luồng nào là chữ ký, thành phần riêng nào, và chỗ nào ngành được phép lệch lõi — chỉ qua **ngoại lệ có điều kiện**, có căn cứ.

Gói ngành không chứa màu, logo, tên thương hiệu (tên app chỉ ở mục Tham chiếu). Chỉ dùng tên token lõi.

## Chọn gói

| Dấu hiệu nhận ra app | Gói |
|---|---|
| Học một nội dung có tiến độ: khoá, bài, thẻ, đề; chuỗi ngày; trình phát bài | `lms.md` |
| Làm việc cho một tổ chức trên đối tượng có số hiệu: đơn, hoá đơn, phiếu, mặt hàng, ca; tab theo danh từ nghiệp vụ; đổi công ty | `erp-b2b.md` |
| Chọn hàng rồi trả tiền: danh mục, biến thể, giỏ, thanh toán; đăng bán | `ecom.md` |
| Tiền của chính người dùng: số dư, gửi / nhận, mua bán tài sản, ngân sách cá nhân | `fintech.md` |
| Đặt dịch vụ gắn nơi chốn + thời điểm rồi theo dõi: gọi xe, giao đồ ăn, đặt phòng / bàn / suất | `giao-do-dat-cho.md` |
| Ghi cơ thể và hành vi của chính mình theo ngày: buổi tập, ghi set, GPS, calo, thói quen, nước, cân nặng, chu kỳ, thiền / ngủ; tab đầu "Hôm nay" | `suc-khoe.md` |
| Trao đổi giữa người với người: hội thoại, nhóm, gọi; bảng tin, theo dõi, bình luận; hộp thư trả lời khách từ nhiều kênh | `xa-hoi-chat.md` |
| Sắp xếp việc, thời gian, chữ của mình hoặc nhóm nhỏ: việc cần làm, hạn, Hộp vào, bảng Kanban, lịch, ghi chú / trang, quét tài liệu | `nang-suat.md` |
| Xem, nghe, đọc nội dung dài / nhiều tập: kệ ngang, trình phát, trình phát nhỏ, thư viện; dựng video ngắn để đăng | `noi-dung.md` |
| Hỏi một trợ lý và nhận câu trả lời sinh ra; tác tử dùng công cụ thay người dùng; tab AI trong chi tiết đối tượng | `tro-ly-ai.md` |
| Không khớp dòng nào | Chỉ lõi; ghi "chưa có gói ngành" rồi thêm ngành mới theo template (mục Làm gói mới) |

### App lai (nhiều gói)

1. **Điều hướng toàn app** (số tab, tab đầu, chỗ đặt nút tạo, ô tìm) theo **gói chính** — gói của nơi người dùng quay lại hằng ngày (tab đầu).
2. **Mỗi màn** theo gói của **đối tượng chính trên màn đó**. Ví dụ app CRM / ERP có bán hàng: màn đơn hàng, kho, duyệt → `erp-b2b`; màn ghi thu chi, sổ quỹ → nhánh chi tiêu của `fintech`; màn đào tạo nhân viên → `lms`; màn danh mục sản phẩm cho khách tự đặt → `ecom`; màn Công việc (việc, Kanban, lịch hẹn) → `nang-suat`; tab AI trong chi tiết khách / đơn → nhánh C của `tro-ly-ai`.
3. **Ngoại lệ của một gói chỉ sống trong màn thuộc gói đó** — không lan sang màn khác (huy hiệu số của giỏ hàng không biến chuông thành huy hiệu số).
4. Hai gói đặt luật khác nhau trên **cùng một màn**: luật **an toàn hơn** thắng (xác nhận chặt hơn theo qđ 4, số đủ hơn, ít khẩn hơn). Về bố cục: gói của đối tượng chính.
5. Gói có quan hệ nền: `giao-do-dat-cho` dùng Giỏ + Thanh toán của `ecom` rồi thêm điều ngành; sổ quỹ ERP dùng `fintech` cho ghi chép, `erp-b2b` cho chứng từ và duyệt; `suc-khoe` dùng khuôn Kết quả của `lms`; hộp thư khách trong CRM dùng nhánh C của `xa-hoi-chat` (màn chat của nhánh A + lớp gán / trạng thái), còn đơn và báo giá mở từ hội thoại theo `erp-b2b`; trợ lý trong app nghiệp vụ dùng nhánh C của `tro-ly-ai` cho tab AI (điều hướng giữ theo gói chính; việc AI ghi vào hệ thống theo bảng mức duyệt của `tro-ly-ai`, và luật xác nhận chặt hơn của gói đối tượng thắng theo điều 4); nhánh nhóm của `nang-suat` và nhánh C của `xa-hoi-chat` dùng chung Composer (bình luận) + AssigneePicker của lõi mở rộng (`mo-rong/giao-tiep.md`); video bài học theo `lms`, video / âm thanh giải trí theo `noi-dung` (cùng VideoPlayer, MiniPlayer).

## Thứ tự áp dụng

**An toàn + trợ năng + luật store** > **quyết định đã duyệt** (bảng trong gói thương hiệu: ngày + người duyệt + phạm vi màn / tính năng; `13-goi-thuong-hieu.md`) > **gói ngành** (chỉ qua ngoại lệ có điều kiện ghi rõ ở mục 7 của gói) > **lõi** > **gói thương hiệu** (chỉ trong 9 quyết định).

Khi hai nguồn bằng chứng nói ngược: WCAG 2.2 AA + luật bắt buộc nền tảng / store > nghiên cứu có đo đạc (NN/g, Baymard, dữ liệu học tập công bố) > hướng dẫn chính thức không bắt buộc > quy ước hội tụ ≥ 3/5 app > một app đơn lẻ. Chi tiết: `nghien-cuu/_quyet-dinh-gop.md`.

Ngoài mục 7, gói ngành **không** được đổi lõi. Một quan sát app chưa đủ bậc bằng chứng thì ghi ở "Mẫu xấu" hoặc "Chưa kiểm", không thành ngoại lệ.

## Template gói ngành (đúng 10 mục, ≤ ~20KB — #37)

Dòng đầu: `Trạng thái: Nháp | Thử | Ổn định | Ngưng dùng` + nguồn (số màn / số app / tài liệu) + "Khung 390".

1. **Nhận diện + nhánh** — app thế nào dùng gói; bảng nhánh con có ngữ pháp khác (dấu hiệu · đơn vị / màn trung tâm · khác biệt).
2. **Điều hướng** — số tab + nhãn (kèm tỉ lệ), việc chính ở đâu (nút + / khay đáy / ô trong thân), ô tìm ở đâu, ngữ cảnh (công ty, địa chỉ).
3. **Màn chủ chốt** — mỗi màn: `### Tên → khuôn lõi số mấy` (hoặc **KHUÔN MỚI: tên**); thứ tự khối trên → dưới kèm số đo chính; thành phần (tên lõi / lõi mở rộng / riêng ngành); trạng thái đặc thù.
4. **Luồng chữ ký** — bảng: luồng (số bước) · bước kèm **đẩy / sheet / modal** · cửa một chiều.
5. **Thành phần riêng ngành** — dòng đầu liệt kê lõi mở rộng dùng (chỉ tên). Mỗi thành phần riêng: giải phẫu, số đo, trạng thái, khi dùng / không. Thành phần dùng ≥ 2 ngành → đưa lên `thanh-phan-mo-rong.md`, ở đây chỉ trỏ tên.
6. **Dữ liệu & nội dung** — định dạng số / giá / ngày / tiến độ theo tiếng Việt (`12.500.000đ`), nhãn trạng thái, chữ nút.
7. **Ngoại lệ có điều kiện với luật lõi** — bảng: luật lõi · ngoại lệ · điều kiện quan sát được · căn cứ (tỉ lệ app + nguồn).
8. **Mẫu xấu** — mẫu + vì sao (không tên app).
9. **Chưa kiểm** — chỗ thiếu bằng chứng + **đề xuất tạm** (ghi rõ là đề xuất, nêu dựa trên quyết định / tài liệu nào).
10. **Tham chiếu** — `app_id/screen_id` + tên app + tên màn, 2–3 cho mỗi màn chủ chốt (Appllama: kèm câu "mã chỉ mở được tới <ngày>; nội dung trên đã đủ để dựng màn không cần mở lại").

Mục phụ (tuỳ chọn, sau mục 10): áp cho một loại app cụ thể, chỉ điều có căn cứ.

## Làm gói mới

**Có Appllama:**
1. Nghiên cứu theo `nghien-cuu/_brief.md` → ghi thô `nghien-cuu/<slug>.md` (9 phần, có tỉ lệ hội tụ, mã màn, số đo trên 390).
2. Đối chiếu tài liệu ngành (nghiên cứu đo đạc, hướng dẫn chính thức) như `nghien-cuu/hoc-nganh.md`; khi ngược ảnh app, theo thứ tự bằng chứng.
3. Làm sạch thành `references/nganh/<slug>.md` theo template: bỏ tên app khỏi công thức, đổi màu thành token, gộp màn trùng, chuyển thành phần ≥ 2 ngành lên lõi mở rộng.
4. Trạng thái **Thử**; lên **Ổn định** sau khi dựng ít nhất 3 màn thật đạt chấm điểm (chương 11). Ghi `CHANGELOG.md`.

**Không có Appllama:** tài liệu chính thức của nền tảng + nghiên cứu có đo đạc + thư viện ví dụ công khai (vd. thư viện màn app mua sắm công khai của Baymard). Mọi số đo, tỉ lệ không đo từ app thật ghi **"chưa kiểm"**; mục 10 ghi nguồn tài liệu thay mã màn. Trạng thái **Nháp**.

## Gói còn thiếu

Không còn. Ngành mới (vd. bất động sản, du lịch, y tế khám chữa) thêm theo template và mục Làm gói mới ở trên.
