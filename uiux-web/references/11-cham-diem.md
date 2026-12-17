# 11 · Chấm điểm

Bộ tiêu chí, thang nghiêm trọng, cách tính điểm, ba lượt rà độc lập, kiểm máy và khung báo cáo phát hiện. Đọc khi: rà trang / màn đang chạy, so hai bản đề xuất, nghiệm thu trước khi merge (bước 8, → 12), hoặc khi người dùng hỏi "chấm điểm", "rà soát", "đã đạt chưa".

**Hai đầu ra tách bạch** (qđ 29c): **Cổng** ĐẠT / SỬA / CHẶN (quyết bởi lỗi mức 4 / mức 3 / Sàn) và **Điểm chất lượng Q 0–100** (không kẹp, dùng để so trang). **Giao khi cổng ĐẠT và Q ≥ 80.** Chấm theo **vấn đề tìm thấy**, quy vào tiêu chí; không chấm cảm tính từng tiêu chí.

## 1. Bộ tiêu chí (10 heuristic Nielsen + 4)

| Mã | Câu hỏi kiểm | Lỗi điển hình [app] | Lỗi điển hình [mkt] / [nd] |
|---|---|---|---|
| H1 Trạng thái hệ thống | Biết đang ở đâu (mục hiện tại, bước n/N)? Phản hồi đúng ngưỡng 0,1 / 1 / 10 s? Hệ quả hiện ra **trước** hành động? | Bấm "Lưu" không có gì đổi, bấm lại thành hai bản ghi; lọc mà không báo đang lọc | Gửi form không có trạng thái; menu không đánh dấu trang hiện tại |
| H2 Khớp đời thực | Nhãn là chữ của người dùng, không mã / ID / tên biến? Điều khiển nằm cạnh đối tượng nó tác động? | "Entity status: 3", "Request failed 422"; nút sắp xếp nằm xa cột | Từ sáo thay cho việc sản phẩm làm |
| H3 Kiểm soát & tự do | Mọi lớp phủ / luồng có lối thoát ≤ 1 thao tác? Có hoàn tác? Đóng có làm mất việc đã nhập? | Esc đóng panel mất hết dữ liệu; xoá không hoàn tác | Popup bản tin không có ✕; cuộn bị chiếm (scroll hijack) |
| H4 Nhất quán & chuẩn | Cùng chức năng cùng nhãn, cùng kiểu, cùng chỗ? Theo quy ước loại sản phẩm? | "Lưu" lúc thì "Cập nhật"; hai trang cùng khuôn đặt nút chính khác chỗ | Logo không về trang chủ; hai CTA cùng ý định khác nhãn |
| H5 Ngăn lỗi | Ràng buộc, mặc định tốt, xác nhận theo hệ quả (qđ 21)? | "Xoá" sát "Lưu"; ô ngày gõ tự do không kiểm | Form đòi trường không dùng tới |
| H6 Nhận ra hơn nhớ | Lựa chọn hiện ra thay vì bắt gõ nhớ? Không bắt nhớ giá trị từ màn trước? | Phải nhớ mã khách để gõ vào ô; sidebar chỉ có icon không nhãn | Bước thanh toán 3 không còn thấy món đã chọn |
| H7 Linh hoạt & hiệu quả | [app] có phím tắt, thao tác hàng loạt, lưu bộ lọc? [mkt] đường ngắn tới CTA? | Sửa 50 dòng phải mở từng dòng; không Ctrl+K | CTA chỉ có ở cuối trang |
| H8 Thẩm mỹ & tối giản | Mỗi phần tử phục vụ một tác vụ? ≤ 3 cỡ chữ, ≤ 2 phần tử lớn? Qua kiểm nheo mắt (§5)? | Thẻ KPI có icon tròn, sparkline trang trí, thẻ lồng thẻ (→ 14) | Eyebrow, ba thẻ bằng nhau, hero 4 tầng (→ 14) |
| H9 Nhận ra & sửa lỗi | Lỗi nói cái gì sai, ở đâu, làm gì, đặt cạnh ô, không mã kỹ thuật? | Lỗi chỉ ở toast; "Something went wrong" toàn trang không có Thử lại | Lỗi form chỉ tô viền đỏ |
| H10 Trợ giúp | Trợ giúp ngay tại chỗ cần, ngắn, theo bước, cùng vị trí trên mọi trang (WCAG 3.2.6)? | Trang trống không có câu, không có nút; trợ giúp lúc ở góc này lúc ở góc khác | FAQ chôn ở footer, chat che nút |
| X1 Phân cấp & nhóm | Một tiêu điểm; trong nhóm gần hơn giữa nhóm; một nút chính mỗi vùng (qđ 5)? | Mọi dòng cùng trọng lượng; hai nút đặc cạnh tranh | Mọi section cùng nhịp, không biết đọc từ đâu |
| X2 Trợ năng nhanh | Qua danh sách soát của 09 §14 (tối thiểu: tương phản, nhãn, bàn phím, focus, đích ≥ 24, không chỉ bằng màu)? | Nút icon không tên; `outline: none`; hàng bảng chỉ hiện hành động khi hover | Chữ xám trên ảnh; carousel tự chạy không dừng được |
| X3 Tốc độ cảm nhận | Chỉ báo chờ đúng ngưỡng (qđ 23)? Khung xương đúng bố cục? CWV đạt (→ 10)? | Spinner toàn trang cho một ô; bảng nháy trắng khi lọc | LCP > 2,5 s vì ảnh hero; bố cục xô khi phông tải |
| X4 Tác vụ chính / chuyển đổi | [app] tác vụ top-3 hoàn thành bằng đường ngắn nhất? [mkt] một CTA chính ở màn đầu, đường hook → bằng chứng → hành động, trường form tối thiểu? | Việc hằng ngày cần 5 bước; nút chính chìm trong menu "⋯" | Không có CTA ở màn đầu; form đăng ký 9 trường |

Bổ sung heuristic riêng ngành: theo `nganh/<slug>.md` (NN/g cho phép thêm).

### 1b. Nguyên lý lọc gốc & Phép thử di sản HIG (phân xử xung đột)

Dùng làm bộ lọc đầu tiên khi màn "thấy sai" hoặc hai luật kéo ngược nhau:

- **8 nguyên lý Apple HIG 2026**: Mục đích (*Purpose*) · Quyền chủ động (*Agency*) · Trách nhiệm (*Responsibility*) · Quen thuộc (*Familiarity*) · Linh hoạt (*Flexibility*) · Đơn giản (*Simplicity*) · Tinh xảo (*Craft*) · Hứng khởi (*Delight* — cảnh báo của Apple: *đừng nhầm Delight với trang trí*).
- **5 phép thử di sản HIG**:
  1. *4 câu hỏi Nhất quán*: chuẩn nền tảng? nhất quán nội bộ (tên, icon, vị trí, hành vi)? nhất quán bản cũ? khớp kỳ vọng người dùng? (lệch câu 4 thường nặng nhất).
  2. *Tính ổn định cảm nhận ("Làm mờ, đừng giấu")*: lệnh tạm không khả dụng (khác với "không có quyền vai trò" → ẩn ở `16 §11`) giữ nguyên vị trí ở menu/toolbar để bố cục không nhảy; riêng **tab điều hướng không bao giờ bị ẩn hoặc xám im lặng** (giữ tab + giải thích trong màn).
  3. *Phi chế độ (Modelessness)*: tránh khoá người dùng vào mode đổi nghĩa cùng một thao tác; chế độ hợp lệ (đang sửa, chọn nhiều, công cụ vẽ) phải có chỉ báo ngay cạnh đối tượng + lối thoát 1 bước.
  4. *Cảnh báo nhiều = lỗi thiết kế, không phải lỗi chữ*: đếm số hộp thoại xác nhận/cảnh báo; hộp thoại chắn thao tác đảo được → thay bằng Hoàn tác / mặc định an toàn.
  5. *Giải pháp 80% & Đổi công lấy ích*: tối ưu mặc định cho 80% nhu cầu chính; mỗi trường bắt nhập phải đổi lại giá trị thấy ngay (ưu tiên chọn hơn gõ, đọc từ hệ thống hơn hỏi lại).

## 2. Thang nghiêm trọng 0–4

Xét **4 yếu tố** (NN/g): tần suất · tác động (vượt qua dễ hay khó) · lặp lại (né được không, hay gặp mãi) · ảnh hưởng niềm tin / thị trường.

| Mức | Nghĩa | Quy đổi nhanh | P |
|---|---|---|---|
| 4 | Thảm hoạ | Chặn hoàn thành tác vụ; mất / sai tiền, dữ liệu; bịa nội dung | P0 |
| 3 | Lớn | Làm dừng hẳn, phải tự xoay xở; **vi phạm bất kỳ luật Sàn nào** (WCAG A/AA…) | P1 |
| 2 | Nhỏ | Khựng, chậm, có đường vòng | P2 |
| 1 | Thẩm mỹ | Chỉ là đánh bóng | P3 |
| 0 | Không phải lỗi | — | — |

Phân vân giữa hai mức thì hỏi: **"Người dùng có phải gọi hỗ trợ không?"** Có → ≥ mức 3. Tần suất ghi theo 5 bậc: ít · vài · đa số · gần hết · tất cả — đếm trên **các chỗ cùng loại trong trang đang chấm** (mọi hàng bảng, mọi ô KPI, mọi nút icon) hoặc **các khổ / theme đã chụp**; "đa số" = ≥ 50% số chỗ đó. Cố ý phá quy ước thì ghi là "cần kiểm với người dùng", không tự hạ mức.

**Quy đổi nhanh** (thử thật 27/11: hai người chấm cùng ảnh ra mức khác nhau ở đúng các dòng này):

| Phát hiện | Mức |
|---|---|
| Vi phạm Sàn bất kỳ: tương phản < AA, đích < 24 sát nhau, không tên, focus không thấy, control bị đẩy khỏi khung nhìn ở 768 / 390, tiền viết tắt, chữ thiết yếu bị cắt | 3 (4 khi chặn tác vụ hoặc sai tiền / dữ liệu thật) |
| Sai sự thật dữ liệu: lỗi tải hiện thành màn trống ("Chưa có dữ liệu"), tổng tính từ 1 trang phân trang, báo "Thành công" không có request thật, bịa số liệu / lời chứng thực | **4** (Sàn — CHẶN) |
| Vùng dữ liệu chính thiếu trạng thái lỗi có Thử lại / thiếu trạng thái trống có hành động | 3 nếu kẹt (phải tải lại trang) · 2 nếu có đường vòng |
| Lệch token: màu thô, cỡ tuỳ tiện, `transition-all` (`kiem-token`) | **một** vấn đề cho cả trang, mức 1 (mức 2 khi thấy được trên ảnh: cỡ chữ lệch thang, màu lệch hệ) — không cộng từng dòng |
| Không theo theme hệ thống / theme không lưu (qđ 14) | 2 |
| Bố cục: ô mồ côi, thẻ cùng hàng lệch đáy, mã bẻ dòng, chữ giải thích dài trong khung | 1–2 (2 khi làm chậm đọc dữ liệu chính) |
| Phông khai báo nhưng không tải (`font-fallback`, `phong-khong-tai`) | 1; 2 khi phông đang hiện không có subset `vietnamese` |
| Alpha trên chữ (`kiem-token` `chu-alpha`) | Sàn → 3, **một** vấn đề (một gốc: cách làm nhạt chữ), tần suất theo số chỗ; không gộp vào "lệch token" |

## 3. Tính điểm — thang 2 (qđ 29c)

### 3.1 Cổng giao — chỉ lỗi nặng quyết

| Cổng | Khi | Hệ quả |
|---|---|---|
| **CHẶN** | Còn ≥ 1 lỗi mức 4 (chặn tác vụ, sai / mất tiền, dữ liệu, nội dung bịa) | Không giao, bất kể Q |
| **SỬA** | Không mức 4; còn ≥ 1 lỗi mức 3 **hoặc** vi phạm Sàn bất kỳ | Không giao; sửa hết mức 3 / Sàn rồi chấm lại |
| **ĐẠT** | Không mức 4, không mức 3, không Sàn | Giao nếu Q ≥ 80 |

Cổng không đếm, không trung bình: **một** lỗi Sàn đủ để không giao, dù Q cao.

### 3.2 Điểm chất lượng Q — không kẹp

1. Quy mỗi phát hiện về **một** tiêu chí ở §1 (cột Mã của báo cáo). Một gốc gây lỗi ở nhiều chỗ (một thành phần sai) = **một** phát hiện, ghi tần suất; không cộng từng chỗ.
2. **Điểm tiêu chí d (0–4)** = 4 − mức của lỗi nặng nhất trong tiêu chí − 0,5 × số lỗi **khác** mức ≥ 2 cùng tiêu chí − 0,5 nếu lỗi nặng nhất gặp ở ≥ "đa số" chỗ; thấp nhất 0. Lỗi mức 1 thêm không trừ. Không có lỗi → 4.
3. **Trọng số**: X4 (tác vụ chính) × 2, các tiêu chí khác × 1 → 15 phần.
4. **Q = 100 × Σ(trọng số × d) / Σ(trọng số × 4) − 2 × √S**, S = số phát hiện mức 4 hoặc vi phạm Sàn. Làm tròn số nguyên.
5. Tiêu chí **chưa kiểm** (GIẢM CẤP, §4b) bỏ khỏi cả tử lẫn mẫu; ghi `Q 74 (12/14 tiêu chí)`.

Vì sao như vậy: mỗi tiêu chí chỉ mất tối đa phần của nó (≈ 6,7 điểm; X4 ≈ 13) → mười lỗi nhẹ cùng loại không đè Q về đáy; lỗi Sàn mất ¾ tiêu chí **và** chịu thêm 2√S → một lỗi Sàn ≈ −7, một lỗi mức 2 ≈ −3,3, một lỗi mức 1 ≈ −1,7; nhưng chính **cổng** mới là chỗ phạt nặng Sàn. Hiệu chỉnh trên 3 trang omni-flow 27/11 (`nghien-cuu/thu-nghiem-omni-flow-2711.md` § Hiệu chỉnh thang 2): K2 78 · K1 65 · K4 63, đúng thứ tự cảm nhận (≈ 77 / 70 / 65), lệch ≤ 5. Thang cũ (100 − 25 / 8 / 3 / 1, kẹp 60–79) cho cả ba = 60.

**Đọc Q**: chênh < 5 điểm giữa hai trang = ngang nhau (nhiễu người chấm). Q **không** nói giao hay không — cổng nói.

### 3.3 Quy ước đếm

- **Tần suất không đếm theo khổ**: lỗi chỉ có ở 768 / 390 là một chỗ (tần suất đếm trên các chỗ cùng loại trong khổ đó), không phải "đa số" vì 2 / 4 khổ.
- **Gốc chung nhiều trang** (thành phần khung, token: tương phản `ink-muted`, theme, phông, vòng focus của Tabs): mỗi trang vẫn tính (người dùng gặp ở mọi trang), nhưng báo cáo nhiều trang gom vào mục "Khung chung" một lần, ghi số trang gặp, và đề xuất sửa một chỗ.
- Ghi kết quả một dòng: `Cổng SỬA · Q 72 · 0×4 · 2×3 (Sàn 2) · 3×2 · 4×1`.
- So hai bản: chấm cả hai bằng cùng bộ; bản đề xuất phải hơn ở tiêu chí nó nhắm tới và không thua ở tiêu chí nào khác (so theo d từng tiêu chí, không chỉ Q).

## 4. Ba lượt độc lập

Một người chấm không đủ tin cậy; NN/g khuyên ≥ 3 người độc lập. Agent bù bằng **3 subagent ngữ cảnh mới** (không thừa hưởng hội thoại), mỗi lượt một lăng kính, không xem kết quả của nhau:

| Lượt | Lăng kính | Soi trước |
|---|---|---|
| A · Người mới | Lần đầu thấy trang, quét nhanh, chọn thứ hợp lý đầu tiên | H1, H2, H6, H10, X1, X4 · "5 giây đầu có biết trang để làm gì không?" |
| B · Người thạo | Dùng hằng ngày, cần nhanh, làm hàng loạt | H3, H5, H7, X3 · "Việc chính dưới 60 s không?" |
| C · Bàn phím + trình đọc màn hình | Chỉ dùng phím, nghe tên / vai trò / trạng thái | X2, H4, H9 · danh sách 09 §14 |

**Gộp**: nhóm các phát hiện trùng gốc; mức = trung bình **các lượt đã thấy lỗi đó** (lượt không thấy không tính là 0 — lỗi bàn phím chỉ lượt C thấy), **làm tròn lên** khi có lượt chấm 4; vi phạm Sàn giữ ≥ 3 sau khi gộp; ghi lượt nào thấy. Báo cáo luôn ghi: "3 lượt của cùng một mô hình, không thay được 3 chuyên gia hay người dùng thật". Chỉ chạy được một ngữ cảnh → dòng đầu báo cáo ghi **GIẢM CẤP**.

**Mẫu prompt cho subagent** (thay `<…>`):

```
Bạn rà soát UI web, ngữ cảnh mới, không biết ai làm ra nó.
Lăng kính: <Người mới | Người thạo | Bàn phím + trình đọc màn hình>.
Nhánh: <[app] | [mkt] | [nd]>. Tác vụ chính: <…>.
Đầu vào: ảnh chụp <đường dẫn, khổ, theme, trạng thái>; mã nguồn <đường dẫn>; luật: uiux-web/references/11-cham-diem.md và 09-tro-nang.md.
Bước 0: kiểm ảnh đủ và hợp lệ (mục 4b). Thiếu → trả "CHỤP LẠI: <thiếu gì>" và dừng.
Rồi: liệt kê vấn đề theo lăng kính, mỗi vấn đề: mã tiêu chí (đúng một, H1–H10 / X1–X4) · vị trí · mức 0–4 · Sàn có / không · tần suất (ít · vài · đa số · gần hết · tất cả) · bằng chứng hợp đồng (luật nào) · bằng chứng runtime (ảnh / DOM / giá trị tính toán) · một cách sửa.
Cuối: tiêu chí nào "chưa kiểm" và vì sao. KHÔNG tự tính cổng / Q — phiên chính gộp ba lượt rồi tính (§3).
Không đọc kết quả của lượt khác. Không báo "đạt" cho kiểm tra chưa chạy. Tối đa 12 vấn đề.
```

Gói giao kèm **nội dung** cần thiết (đoạn report máy cần cho lăng kính, vd `report-ban-phim.json` cho lượt C), không chỉ đường dẫn — subagent có thể bị từ chối quyền đọc. Subagent chỉ đọc, không mở Chrome; ảnh chép sang thư mục riêng trước khi giao.

**Tính sau khi gộp** (phiên chính): bảng phát hiện đã gộp → cổng (§3.1) → d từng tiêu chí → Q (§3.2). Ghi bảng d 14 tiêu chí vào báo cáo để người khác tính lại được.

### 4b. Bước 0: kiểm bằng chứng trước khi chấm

| Kiểm | Đủ khi |
|---|---|
| Khổ | 1440 · 1280 · 768 · 390 (qđ 17); [mkt] thêm ảnh cả trang |
| Theme | Sáng và Tối (nếu sản phẩm có Tối) |
| Trạng thái | Có dữ liệu · đang tải · trống · lỗi · không quyền (→ 08). Trang đang chạy: giả lập bằng `chup-do --trang-thai tai\|trong\|loi\|khong-quyen --api "<mẫu URL API của trang>"` (chặn request qua CDP, không sửa code) |
| Hợp lệ | Chụp từ bản đang chạy đúng commit / thời điểm ghi kèm; không cắt mất phần; ảnh và phông đã tải xong; không lớp phủ dev / overlay công cụ; **không phải trang đăng nhập** (`chup-do` FAIL `anh-khong-hop-le`), **không phải khung xương** (`chua-xong-tai`); trang app shell có ảnh các màn cuộn **trong** khung chính (`-page-NN`) |
| Tương tác | [app]: ảnh focus bàn phím trên ít nhất một form + một bảng (`ban-phim` → `focus-NN.jpg`); ảnh menu / lớp phủ đang mở; **Sự thật tương tác (Interactive Truth)**: bấm thật mọi control có hợp đồng trạng thái (`aria-expanded`, `aria-pressed`, `aria-checked`, `aria-selected`, `aria-sort`, `role="tab\|switch"`), xác nhận không mắc lỗi *Hợp đồng trạng thái chết* (bấm không đổi gì trong DOM/thuộc tính/focus) hoặc *Trạng thái vô hình* (chỉ lật `aria-*`, hiển thị thị giác giống hệt nhau) |

Thiếu thì kết luận là **chụp lại**, không chấm bù bằng đọc code. Phán xét về phân cấp, mật độ, độ rõ cần ảnh render; đọc source không đủ. Không giả lập được trạng thái (API không chặn được, trang không có vùng dữ liệu riêng) → chấm phần có ảnh, dòng đầu ghi **GIẢM CẤP: thiếu ảnh <trạng thái>**, các tiêu chí H1 / H9 / X3 ghi "chưa kiểm", không báo đạt. Thiếu ảnh **lớp phủ đang mở** (menu, dialog, ô sửa tại chỗ đang mở) xử lý cùng cách: chấm phần có, ghi GIẢM CẤP + H3 / H9 / lượt C phần lớp phủ "chưa kiểm" (thử thật 27/11: hai lượt hiểu khác nhau chỗ này). Ảnh chụp lúc đang tải (khung xương, số đếm "0") chỉ dùng làm bằng chứng trạng thái **tải**, không dùng cho trạng thái có dữ liệu.

**"Đã sửa" không phải bằng chứng.** Một sửa chỉ được ghi *đã giải quyết* khi thấy trên ảnh chụp mới; còn lại ghi *một phần* / *chưa*. Vòng chấm lại chỉ xét các sửa đã nêu cộng tối đa 3 lỗi hồi quy, không đi săn lỗi mới.

## 5. Kiểm nheo mắt

Làm mờ ảnh chụp 1440 và 390 bằng `filter: blur(…)`:

| Mờ | Phải thấy |
|---|---|
| 8px | Mắt rơi đúng tiêu điểm dự định: tiêu đề trang, số chính hoặc nút chính |
| 20px | Không còn đốm màu mạnh nào ngoài tiêu điểm / nút chính; [app] màu nằm trên dữ liệu và hành động, không trên khung (qđ 12) |

Sai → lỗi X1, thường mức 2; tiêu điểm rơi vào thứ trang trí → mức 3.

## 6. Kiểm máy

**Thứ tự** (thử thật 27/11): `chup-do` chạy **trước** vì nó tạo ảnh cho lượt mắt — nhưng lượt mắt chỉ mở ảnh, **chưa** đọc FAIL / WARN; ghi xong lượt mắt mới đọc kết quả đo của `chup-do`, `do-tinh`, `kiem-token`, `ban-phim` (tránh neo vào kết quả máy).

| Công cụ | Bắt gì |
|---|---|
| `scripts/do-tinh.ps1` | Bộ dò tĩnh: chữ nhỏ, `outline: none`, heading nhảy cấp, tương phản, dấu hiệu slop… Khi chấm [app] tự lọc luật chỉ dành cho [mkt] (qđ 32). App SPA: quét **URL** (`-Path <url> -Phien`), mã nguồn `.tsx` chỉ bắt vài mẫu slop |
| `scripts/kiem-token.cjs` | Hex thô, `text-[13px]`, `bg-[#…]`, `z-[…]`, màu ngoài token — tính **một** vấn đề cho cả trang (§2 quy đổi); riêng `chu-alpha` (Sàn) và `phong-khong-tai` tính riêng |
| `scripts/do-tuong-phan.mjs` | Cặp token chữ / nền ở 4 theme, gồm `ink-muted` trên mọi nền (kể cả `*-tint`) — chạy khi trang dùng token riêng của dự án (file CSS) |
| `scripts/chup-do.*` | Chụp đủ khổ / theme trên Chrome thật; đo tràn / cắt mép, vùng bấm (2.5.8 có khoảng cách), tương phản tính toán (kể cả chữ bán trong suốt), tiền viết tắt, mã bẻ dòng, cuộn hai lớp. FAIL = Sàn |
| `scripts/chup-do/ban-phim.mjs` | Thứ tự Tab, vòng focus, focus bị che, không tên, nhãn ngoài tên (2.5.3) — phần **đo được** của lượt C |

Máy bắt mà mắt sót → thêm vào danh sách. Báo nhầm có bằng chứng → bỏ, ghi một dòng lý do. Máy không thay được lượt C (nghe tên / vai trò / trạng thái bằng trình đọc màn hình thật).

**Kỷ luật bằng chứng đo:**
- Phân tách rõ mã thoát của script đo: `0` (đã đo & đạt) · `1` (phát hiện lỗi) · **`2` (không đo được do thiếu Chrome / sai môi trường — tuyệt đối không coi là đạt)**.
- Mọi chỉnh sửa file sau thời điểm đo (dù 1 dòng) làm hết hạn kết quả đo cũ — phải chạy lại trước khi báo đạt (đối chiếu hash file hoặc thời điểm commit/lưu).

## 7. Khung báo cáo

**Cổng 3 bằng chứng.** Một phát hiện chỉ được giữ khi đủ:
1. **Hợp đồng**: luật cụ thể (chương §, qđ N, tiêu chí WCAG) hoặc mâu thuẫn trực tiếp trong cùng tác vụ. "Nên / thường" không lập thành hợp đồng.
2. **Runtime**: giá trị đó thật sự tới bề mặt (ảnh chụp, DOM, style tính toán), không chỉ nằm trong source.
3. **Cách sửa**: đúng một cách sửa cụ thể, không bịa ý định sản phẩm.

Rồi chạy **vòng phản biện**: mở lại nguồn, xoá phát hiện khi luật không áp, có phản chứng, có nhiều cách sửa ngang nhau, hoặc trùng gốc với phát hiện khác.

```
<GIẢM CẤP nếu có> Kết luận: GIAO | SỬA | LÀM LẠI | CHỤP LẠI
Cổng: ĐẠT | SỬA | CHẶN · Q 72 (14/14 tiêu chí) · 0×4 · 2×3 (Sàn 2) · 3×2 · 4×1 · lượt A/B/C · máy: do-tinh, kiem-token
d: H1 4 · H2 4 · H3 4 · H4 2,5 · H5 4 · H6 4 · H7 4 · H8 2,5 · H9 4 · H10 4 · X1 4 · X2 0,5 · X3 4 · X4 4 (×2)
Luận điểm màn hình: <1 câu: việc duy nhất của màn + điểm nhận diện / sự tĩnh lặng chính xác>
Điểm tốt cần giữ: <mẫu tốt cụ thể để vòng sửa sau không phá>
Hiệu năng cảm nhận: <Chưa đo + đầu mối tĩnh (list chưa ảo hoá, ảnh nặng…), hoặc kết quả đo thật>
Chưa kiểm: <liệt kê mọi mục chưa chạy — không bao giờ coi là đạt>
Sửa trước: <một dòng>

| # | Mã | Vị trí | Mức · P | Sàn | Tần suất | Hợp đồng | Runtime | Sửa |
```

**Kỷ luật viết báo cáo:**
- **Số đo, không tính từ**: "12px `#AAAAAA` trên trắng, 2.3:1 < 4.5:1" thay vì "khó đọc".
- **Ghi rõ hạng nguồn số liệu**: Chuẩn gốc / Tính toán / Đề xuất / Giới hạn bằng chứng (vd không ước đoán tương phản từ JPEG — ghi là giới hạn thay vì bịa lỗi).
- **Nêu rõ đánh đổi** khi chuẩn UI đụng nhu cầu kinh doanh rồi mới đề xuất hướng chọn.
- **Không chấm thừa & không làm phẳng cá tính**: màn đạt thì báo cáo ngắn; chuẩn giữ tính dùng được, không biến mọi sản phẩm thành khuôn giống nhau.

GIAO chỉ khi cổng ĐẠT **và** Q ≥ 80; cổng ĐẠT nhưng Q < 80 → SỬA (nhiều lỗi nhẹ cộng lại); cổng CHẶN → không giao.

- Tối đa **8 sửa**, xếp: mức → tần suất → chi phí sửa (rẻ trước khi bằng mức).
- Thứ tự sửa: lỗi mức 4 → mức 3 → tiêu chí điểm thấp nhất → còn lại.
- Kết luận: CHỤP LẠI (bằng chứng thiếu) > LÀM LẠI (sai khuôn / sai luồng) > SỬA > GIAO.
- Không báo "đạt" cho kiểm tra chưa chạy. Không còn phát hiện đủ căn cứ → ghi đúng câu đó.

## 8. [app]: bảy câu phê bình một màn

1. Câu hỏi của màn có được **khối lớn nhất** trả lời?
2. Các khối có chung mép (trái, đáy)?
3. Màu chỉ nằm trên dữ liệu, trạng thái và hành động chính?
4. Số cộng có khớp, chữ số có thẳng cột (`tabular-nums`)?
5. Số 0 hiện "0", thiếu dữ liệu hiện "—"?
6. Màu trong chú giải khớp màu trên biểu đồ / nhãn?
7. Ở 390, điều hướng thu gọn và khối chính vẫn trả lời được câu hỏi?

## 9. [mkt]: rubric gọn

Ngoài 14 tiêu chí ở §1:

| Kiểm | Câu hỏi | Mức khi trượt |
|---|---|---|
| Chuyển đổi | Màn đầu có một CTA chính và nói được sản phẩm làm gì cho ai? | 3 |
| Đường đi | Có hook → bằng chứng → hành động; section cuối là một CTA + một dấu hiệu tin cậy? | 2 |
| Form | Mỗi trường có lý do dùng; không trường thừa? | 2 |
| Nội dung thật | Không số liệu, lời chứng thực, logo, sao đánh giá bịa (→ 14 §5) | **4** |
| Độ riêng | Che tên sản phẩm đi, trang còn đọc ra là của sản phẩm này? (→ 14) | 1–2 |

Thang thẩm mỹ kiểu giải thưởng (thiết kế 40 · dùng được 30 · sáng tạo 20 · nội dung 10) chỉ dùng **so hai hướng** [mkt] với nhau, là gu (E), không thay điểm §3.

## Soát nhanh

- Bước 0: ảnh đủ khổ / theme / trạng thái, đúng bản đang chạy; thiếu → CHỤP LẠI.
- Ba lượt subagent mới: người mới · người thạo · bàn phím + trình đọc màn hình; gộp trung bình, làm tròn lên khi có mức 4.
- Lỗi Sàn tối thiểu mức 3; "có phải gọi hỗ trợ không?" → ≥ 3.
- Cổng: mức 4 → CHẶN; mức 3 / Sàn → SỬA; còn lại ĐẠT. Q = % điểm tiêu chí 0–4 (X4 × 2) − 2√(số Sàn + mức 4), không kẹp. Giao = cổng ĐẠT + Q ≥ 80; chênh Q < 5 = ngang.
- Nheo mắt 8px đúng tiêu điểm, 20px không đốm màu lạ.
- Máy chạy sau mắt: `do-tinh`, `kiem-token`, `chup-do`.
- Phát hiện đủ 3 bằng chứng; ≤ 8 sửa; một dòng "Sửa trước"; "đã sửa" phải có ảnh mới.
