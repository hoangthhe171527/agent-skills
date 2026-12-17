# Mẫu — cấp trên thành phần

Mẫu là cách ghép nhiều thành phần cho một vấn đề lặp ở mọi app: hỏi lại, nháp, thông báo, khoá, lọc… Khuôn màn (chương 02) nói **màn** trông thế nào; thẻ thành phần nói **một mảnh** trông thế nào; mẫu nói **mảnh nào dùng khi nào, theo thứ tự nào**.

Mỗi mẫu: khi nào · công thức · thành phần · sai hay gặp · nguồn. Tên thành phần theo `thanh-phan-37.md`; tên in nghiêng là lõi mở rộng ở `thanh-phan-mo-rong.md` (*AmountEntry*, *DateTimePicker*, *SlideToConfirm*, *BulkActionBar*, *StepTracker*…).

| § | Mẫu | Câu hỏi nó trả lời |
|---|---|---|
| 1 | Xác nhận theo hệ quả | Hỏi lại hay cho hoàn tác? |
| 2 | Thay đổi chưa lưu / nháp | Đóng khi đang sửa thì sao? |
| 3 | Thông báo & toast | Báo bằng gì, ở lại bao lâu? |
| 4 | Trạng thái & khoá / chỉ đọc / ẩn | Không bấm được thì hiện thế nào? |
| 5 | Form dài | Nhiều trường, nhiều nhóm, lỗi ở đâu? |
| 6 | Lọc | Áp ngay hay áp theo lô? |
| 7 | Danh sách dày + chọn nhiều | Làm một việc trên nhiều mục? |
| 8 | Nhập số tiền | Màn có việc chính là gõ tiền? |
| 9 | Chọn ngày giờ | Ngày, khoảng ngày, khung giờ? |
| 10 | Ngoại tuyến & đồng bộ | Mất mạng, ghi khi mất mạng? |

## 1. Xác nhận theo hệ quả

**Khi nào:** mọi việc xoá, gửi, duyệt, trả tiền, ghi sổ.

**Công thức** — xếp việc vào một mức trước khi vẽ:

| Mức | Việc ví dụ | Làm |
|---|---|---|
| Thấp | Xoá / lưu trữ một mục, bỏ khỏi giỏ, đánh dấu đã đọc | Làm ngay → Toast "Đã xoá …" + "Hoàn tác" (ở lại đến khi bấm / đóng / rời màn). Không hỏi. |
| Vừa | Nhiều mục cùng lúc; có đối tượng tiền; khó phục hồi | ConfirmDialog: tiêu đề câu hỏi nêu đối tượng; thân nêu số mục / số tiền + có đảo được không; nút động từ ("Xoá 12 khoản") + Huỷ. Không nút mặc định nếu phá huỷ. |
| Cao | Xoá tài khoản, xoá kho dữ liệu, huỷ hợp đồng | Màn con nhiều bước: nêu mất gì / giữ gì → ô gõ chữ xác nhận → nút đỏ chữ. |
| Tiền rời hệ thống / chứng từ đã ghi sổ | Chuyển tiền, đặt hàng, thanh toán, ghi sổ kho, duyệt cấp cuối (chi tiền) | Không hoàn tác được → an toàn đặt **trước**: phí và tổng hiện sớm → màn **Xem lại** (tóm tắt + tổng) → nút "<Việc> · <số tiền>" ("Chuyển 2.500.000đ") hoặc *SlideToConfirm*. Không thêm hộp thoại. Sinh trắc nếu là tiền lớn ("Duyệt bằng Face ID"). Đảo bằng hành động riêng có lý do (Hoàn tiền, Phiếu điều chỉnh), không "Hoàn tác". |

- **Trang thanh toán một trang là bước Xem lại** khi nó hiện đủ món, địa chỉ, phương thức, tổng ngay trước nút "<Việc> · <số tiền>". Không cần màn Xem lại riêng.
- **Duyệt:** Duyệt cấp trung gian (chưa sinh bút toán, chưa chi tiền) → làm ngay + toast "Đã duyệt · Hoàn tác" (ở lại tới khi rời màn). Duyệt cấp cuối / sinh bút toán / chi tiền → Xem lại, không hoàn tác; đảo bằng "Huỷ duyệt" có lý do. Cấp cuối do luồng duyệt khai báo; dòng hệ quả trên khay ghi rõ "Cấp cuối · chi 12.500.000đ từ Quỹ tiền mặt" (một dòng; khay tối đa 2 tầng).
- **Duyệt hàng loạt:** hộp thoại một lần nêu số phiếu + tổng tiền; cấp trung gian có thêm toast Hoàn tác sau đó. Không hỏi từng phiếu.
- Sau khi xong: kết quả hiện trước mắt → không toast; luồng ≥ 3 bước → màn xong có tóm tắt + bước tiếp (cửa một chiều).

**Thành phần:** Toast · ConfirmDialog · Button (bậc Xoá) · *SlideToConfirm* · FormField (ô gõ xác nhận) · *StepTracker* (cho phiếu đã ghi).

**Sai hay gặp:** hộp thoại cho việc hoàn tác được · "Bạn chắc chứ?" không nêu đối tượng · hộp thoại sau màn Xem lại (hỏi hai lần) · "Hoàn tác" cho giao dịch đã đi · nút đỏ đặc làm nút chính · focus sẵn vào nút phá huỷ.

**Nguồn:** WCAG 3.3.4; HIG Alerts; Carbon (mức hệ quả); NN/g heuristic 5; nghiên cứu fintech (0/8 app dùng hộp thoại trước chuyển tiền), ecom (0/5 trước đặt hàng).

## 2. Thay đổi chưa lưu / nháp

**Khi nào:** form, phiếu, tin soạn dở, sheet có ô nhập.

**Công thức:**
1. **Ưu tiên tự lưu nháp** liên tục (phiên mobile ~72 s, hay bị cắt ngang). Đóng → không hỏi; nếu kết quả không thấy → Toast "Đã lưu nháp". Mở lại → dòng / banner "Tiếp tục nháp" ở đầu danh sách hoặc chỗ tạo.
2. Tự lưu thì hiện trạng thái "Đã lưu · 09:42" nhỏ `muted` và vẫn giữ nút Gửi / Lưu chính.
3. **Không tự lưu được** → khi đóng hiện action sheet (ActionMenu kiểu action sheet): **Xoá nháp** (đỏ, trên) · **Lưu nháp** · **Tiếp tục sửa** (dưới). Form ngắn không có khái niệm nháp: Bỏ thay đổi (đỏ) · Tiếp tục sửa.
4. Chạm ra ngoài sheet có dữ liệu: không xoá dữ liệu — hoặc không đóng, hoặc đóng và giữ nguyên khi mở lại.
5. Android: chỉ chặn Back khi đang có thay đổi chưa lưu (`PopScope(canPop: !dirty)` / `BackHandler(enabled = dirty)`), không chặn mặc định.
6. Nháp giữ > 20 giờ → không cần báo thời hạn; nháp hết hạn sớm hơn → nói rõ.

**Thành phần:** Sheet · ActionMenu (kiểu action sheet) · Toast · Banner ("Tiếp tục nháp") · TopBar (✕ + Lưu).

**Sai hay gặp:** hộp thoại "Bỏ thay đổi?" giữa màn (nút xa ngón cái) · chạm lỡ ra ngoài mất cả phiếu · chặn Back khi chưa sửa gì · tự lưu mà không cho thấy đã lưu · mất chữ khi lỗi mạng.

**Nguồn:** HIG Sheets, Action sheets (mẫu Mail); WCAG 2.2.6; M3 predictive back, Android 16; NN/g mobile-ux (72 s), accidental-overlay-dismissal.

## 3. Thông báo & toast

**Khi nào:** báo kết quả, lỗi, tình trạng hệ thống.

**Công thức** — chọn theo mức gián đoạn, thấp → cao:

| Loại | Dùng cho | Ở lại |
|---|---|---|
| Tại chỗ (dưới ô, trong dòng) | Lỗi nhập, trạng thái một mục | Đến khi sửa |
| Toast | Kết quả ở chỗ khác; hoàn tác | Không nút: 4–7 s (nhân theo cài đặt trợ năng). Có nút: đến khi bấm / đóng / rời màn. Lỗi: không tự ẩn. Trình đọc màn hình bật: không tự ẩn. |
| Banner | Điều còn hiệu lực: ngoại tuyến, thiếu quyền, sắp hết hạn | Đến khi hết lý do |
| Hộp thoại | Xác nhận mức vừa / cao (§1), hoặc nhập MỘT trường ngắn (mã, tên, số); không để báo tin | Đến khi chọn |

- Một toast một lúc, tối đa 1 nút (≤ 2 từ), nằm trên nút + và thanh tab; một banner một màn.
- Toast không là lối duy nhất tới một việc; **không** bắn toast phía sau sheet / hộp thoại đang mở (hiện tại chỗ trong sheet hoặc hoãn tới khi đóng sheet). Kết quả đã thấy trước mắt → không báo.
- Báo cho trình đọc màn hình không dời focus: lịch sự cho tin, ngắt lời chỉ cho lỗi chặn.
- Không bật popup lúc mở màn / theo đồng hồ.

**Thành phần:** Toast · Banner · FormField (lỗi dưới ô) · StatusLabel · ConfirmDialog.

**Sai hay gặp:** "Hoàn tác" biến mất sau 4 s · toast đỏ tràn đáy che nút chính · "Request failed" · hai toast chồng · banner quảng bá đè nút chính · thông báo thành công khi kết quả đã hiện.

**Nguồn:** M3 Snackbar (Indefinite khi có nút); Carbon notification; Fluent toast (7 s); HIG Accessibility (ít phần tử tự ẩn); WCAG 2.2.1, 4.1.3; Shopify BfS.

## 4. Trạng thái & khoá / chỉ đọc / ẩn

**Khi nào:** người dùng không làm được việc vì thiếu quyền, thiếu điều kiện, hoặc dữ liệu đã chốt.

**Công thức:**

| Tình huống | Làm |
|---|---|
| **Không có quyền** (vai trò không được làm) | **Ẩn** nút. Cả màn không quyền → StateViews "Không có quyền": cần quyền gì, hỏi ai, lối quay về. |
| **Chưa đủ điều kiện** (thiếu số dư, chưa chọn cỡ, thiếu trường) | **Hiện** nút, bấm được: đổi nhãn thành việc cần làm ("Nạp tiền", "Chọn cỡ") hoặc khi bấm cuộn / rung chỉ ra chỗ thiếu. |
| Form ngắn (≤ 5 trường) | Được khoá nút chính đến khi đủ; chạm nút khoá chỉ chỗ thiếu. |
| Form dài | Không khoá; bấm → cuộn tới lỗi đầu tiên, hiện mọi lỗi một lượt. |
| **Chỉ đọc** (chứng từ đã ghi sổ, kỳ đã khoá) | Hiện giá trị như chữ thường ≥ 4.5:1, focus và đọc được, bỏ viền / › / dấu bấm; một dòng lý do + hành động đảo nếu có ("Đã khoá kỳ 10/2026 · Mở khoá"). |
| **Khoá tạm** (đang xử lý, chờ đồng bộ) | Độ đục 40%, không focus; nói khi nào mở (vòng trong nút, "Đang đồng bộ"). |

- Khoá ≠ chỉ đọc: không đổi chỗ cần đọc thành khoá (khoá được miễn tương phản → không đọc được).
- Phần tử khoá chặn việc chính → banner / chữ tại chỗ nói cách mở.
- Trạng thái của mục: StatusLabel có chữ (+ icon khi quan trọng); ≤ 5–6 loại mỗi màn.

**Thành phần:** Button · FormField · StatusLabel · Banner · StateViews · SettingsRow.

**Sai hay gặp:** nút xám không nói thiếu gì · ẩn nút vì thiếu điều kiện (người dùng không biết việc tồn tại) · hiện nút rồi báo "Không có quyền" · ô chỉ đọc xám mờ không đọc nổi · khoá cả màn khi đang gửi.

**Nguồn:** Carbon disabled-states, read-only; WCAG 1.4.3 (ngoại lệ khoá); Baymard (nút mua khi chưa chọn biến thể); HIG Apple Pay (không khoá nút khi thiếu cỡ).

## 5. Form dài

**Khi nào:** > 5 trường, nhiều nhóm, phiếu nghiệp vụ, hồ sơ, địa chỉ + thanh toán.

**Công thức:**
1. Toàn màn modal: ✕ trái · tiêu đề việc · (không "Lưu" trên thanh) → nút chính đáy theo bàn phím (BottomDock).
2. Một cột; nhóm theo nghĩa ≤ 4–5 trường, đầu nhóm `group-label`; trường liên quan chung một thẻ (Họ + Tên).
3. Bắt buộc trước, tuỳ chọn thu vào "Thêm chi tiết"; đánh dấu phần thiểu số ("(tuỳ chọn)").
4. Mặc định thông minh (hôm nay, mình, lần trước); điền thay gõ (quét, GPS, danh bạ); hệ thống tự tính (thành tiền, quy đổi); không bắt nhập lại trong cùng quy trình.
5. Kiểm khi rời ô (và **xoá lỗi ngay khi người dùng sửa đúng** — thưởng sớm, phạt muộn); gợi ý định dạng đặt trên ô; họ tên ưu tiên một ô chấp nhận đủ Unicode tiếng Việt (không regex chỉ-Latin). Lỗi máy chủ khi gửi → banner đầu form + lỗi từng ô, đọc **một** câu tóm tắt cho trình đọc. Không khoá nút; bấm → cuộn tới lỗi đầu, hiện mọi lỗi. Khoá ngay sau khi gửi.
6. Nhiều bước (> 1 màn): "Bước n/N" hoặc thanh tiến độ; quay lại được, giữ dữ liệu; tóm tắt mang theo mỗi bước; kết bằng màn Xem lại (§1).
7. Tự lưu nháp (§2).

**Thành phần:** TopBar · FormField · SettingsRow (dòng chọn giá trị) · Chip · Stepper · BottomDock · Banner · *DateTimePicker* · *AmountEntry* · *ScanView* · *Accordion*.

**Sai hay gặp:** "Lưu" ở cả thanh trên và đáy · placeholder làm nhãn · lỗi chỉ hiện ở đầu form · khoá nút không nói vì sao · dropdown thô · 2 cột trên điện thoại · bắt gõ lại địa chỉ đã có.

**Nguồn:** Carbon forms; NN/g mobile-input-checklist, gestalt-proximity; M3 full-screen dialog; WCAG 3.3.7; Baymard checkout.

## 6. Lọc

**Khi nào:** danh sách có > ~20 mục và ≥ 2 chiều lọc.

**Công thức:**
1. Hàng trên danh sách: SearchBar + nút lọc (hiện số bộ lọc đang áp) · hàng chip lọc nhanh cuộn ngang (2–5 lọc hay dùng, áp tức thì).
2. Nhiều nhóm / dữ liệu chậm → FilterSheet: nhóm chip, sắp xếp là một nhóm, đáy "Xem 24 kết quả" (số sống), "Xoá hết" đầu sheet. Áp khi bấm nút đáy.
3. Một nhóm một lựa chọn (Trạng thái) → áp tức thì, không cần nút.
4. Đóng sheet không áp: giữ lựa chọn dở khi mở lại trong phiên.
5. Đang lọc: viên lọc dưới SearchBar cho từng điều kiện, ✕ xoá từng cái; danh sách trống do lọc → "Không có … khớp bộ lọc" + "Bỏ lọc".
6. > 4 nhóm → dòng › mở màn lọc chi tiết.
7. **Một hàng điều khiển dưới ô tìm.** Trạng thái là chip có số, cuộn ngang. Mặt lọc phụ (người làm, loại, nguồn, kho) nằm trong nút Lọc đầu hàng hoặc trong ô tìm, không chiếm hàng riêng. Kiểu xem ít đổi (Bảng · Lịch · Tổng quan) là một viên "Bảng ⌄" mở menu, không phải một phân đoạn chiếm cả hàng. Sai: phân đoạn kiểu xem + hàng "Lọc, nhóm" + hàng "Người làm: Tất cả". Đúng: [Bảng ⌄][≡] │ [chip…][⋮].
8. **Số không lặp.** Số đã nằm trên chip (Chưa xong 4, Quá hạn 1) thì không lặp ở ô số đầu màn; các số còn lại (tiền, số tháng này) gộp thành **một dải một hàng**, không lưới 2 × 2. Sai: ô "Chưa xong 4" trên chip "Chưa xong 4". Đúng: dải "Xong tháng này 2 việc │ Chi phí 450.000đ".
9. **Kỳ ở đầu thẻ tổng.** Lọc theo tháng là PeriodPicker "Tháng 12/2026 ⌄ ‹ ›" ở đầu thẻ tổng (không thẻ tổng thì đầu danh sách); chạm tên kỳ → khoảng ngày tuỳ chọn. Sai: hàng chip "Tháng 12 · Tháng 11 · Tuỳ chọn".
10. **Tối đa 2 hàng lọc; thao tác của màn ở cuối hàng.** Hàng 1 = ô tìm hoặc phân đoạn; hàng 2 = chip. Tầng thêm (thư mục, nhóm theo, loại) thành chip "Tên ⌄" mở menu (chuỗi "Hợp đồng ⌄ › Chung ⌄") hoặc thành đầu nhóm "Theo người ⌄". Thao tác của cả màn là icon trơn 44 (không nền, không viên) ở cuối hàng điều khiển đầu tiên; một thao tác = một icon, từ hai = ⋮. Sai: phân đoạn + hàng tab + hàng thư mục + nút ⋮ trong ô xám. Đúng: [Tài liệu │ Tệp] [⋮] / [Hợp đồng ⌄] › [Chung ⌄].

**Thành phần:** SearchBar · FilterSheet · Chip · SegmentedControl (đổi cách xem, hoặc chia PHẠM VI loại trừ nhau của cùng danh sách, ≤ 4: "Chờ tôi · Đã duyệt · Tất cả", "Của tôi · Chưa gán · Tất cả"; lọc nhiều chiều → chip / FilterSheet) · PeriodPicker · EmptyState.

**Sai hay gặp:** hai ba hàng lọc chồng nhau đẩy danh sách xuống nửa màn · lọc áp từng chạm làm danh sách nhảy · nút "Áp dụng" không có số · chạm ngoài mất hết lựa chọn · không thấy đang lọc gì sau khi đóng · mỗi màn một kiểu lọc · chip màu nhấn.

**Nguồn:** Carbon filtering; Baymard (lọc mobile); NN/g accidental-overlay-dismissal; app thật: LUDEX, Invoice Fly. Mục 7–9: artifact "Lọc gọn" Viomni, người dùng duyệt 09/12/2026.

## 7. Danh sách dày + chọn nhiều

**Khi nào:** đơn, phiếu, giao dịch, tin — người dùng hay làm cùng một việc trên nhiều mục (duyệt, lưu trữ, gán).

**Công thức:**
1. Dòng 60–72 (2 dòng): tên + một trạng thái + số canh phải tabular; ‹ không trong dòng; hành động dòng < 3 → vuốt + "…", ≥ 3 → "…".
2. Danh sách có mục tiêu hiện tổng "124 đơn"; tải thêm bằng dòng khung xương; quay lại giữ vị trí. Khi sắp xếp / đổi thứ tự động: giữ trạng thái mục, tôn trọng Giảm chuyển động (bỏ hiệu ứng đổi chỗ khi danh sách > ~100–200 mục), và báo trình đọc **một lần** ("Đã sắp xếp theo giá tăng dần, 24 mục").
3. Vào chế độ chọn: nút "Chọn" trên thanh **hoặc** nhấn giữ một dòng (lối tắt). Ô chọn tròn trái mỗi dòng; thanh trên đổi thành "Huỷ" trái · "Đã chọn 3" giữa · "Chọn tất cả" phải.
4. *BulkActionBar* đáy (lớp nổi, thay thanh tab) hiện khi chọn ≥ 1: ≤ 3–5 hành động hiện, còn lại "…"; hành động áp cho mọi mục chọn. Trong chế độ chọn, vuốt / hành động từng dòng khoá.
5. Hành động hàng loạt có tiền / nhiều mục = hệ quả vừa (§1): hộp thoại một lần nêu số mục + tổng tiền (duyệt cấp trung gian: thêm toast Hoàn tác sau đó, §1); mục không hợp lệ bị bỏ qua và nói rõ ("Duyệt 8 · bỏ qua 2 chưa đủ chứng từ").
6. Thoát: Huỷ hoặc bỏ chọn hết. Sau khi làm: toast có Hoàn tác nếu đảo được.

**Thành phần:** GroupList · SwipeRow · TopBar · *BulkActionBar* · ConfirmDialog · Toast · StatusLabel.

**Sai hay gặp:** chọn nhiều chỉ có bằng nhấn giữ (không ai biết) · thanh hàng loạt che dòng cuối · Fab vẫn nổi trong chế độ chọn · duyệt cả lô không nói số tiền · mỗi dòng một thẻ có bóng.

**Nguồn:** Carbon data-table; HIG Lists (chế độ Sửa); Shopify index table; nghiên cứu ERP / B2B 27/11 (duyệt hàng loạt).

## 8. Nhập số tiền

**Khi nào:** màn / sheet mà việc chính là gõ một số tiền: chuyển, nạp, ghi thu chi, đề nghị chi, thanh toán một phần. Ô tiền là một trường trong form dài → FormField ô tiền (chương 02 §4), không cần mẫu này.

**Công thức:** dùng thẻ *AmountEntry* (`thanh-phan-mo-rong.md`).
1. Trên: nguồn / đích (ô đầu dòng + tên + số dư `muted`).
2. Giữa: số `money-sheet` 40 (hoặc lớn hơn theo *AmountEntry*) canh giữa, đ nhỏ 0.56em; hiện đủ số khi gõ, dấu ngăn nghìn tự chèn; không co chữ — dài thì xuống bậc cỡ theo thang.
3. Dưới số: chip số nhanh ("Còn lại 203.500.000đ", "Lần trước", mức hay dùng) chạm để điền đủ.
4. Bàn phím số (hệ thống hoặc tự vẽ trong *AmountEntry*), không bàn phím chữ.
5. Lỗi trên / dưới số, tại chỗ: "Vượt số dư 1.200.000đ" — nút chính đổi nhãn thành việc cần làm ("Nạp tiền") thay vì khoá câm (§4).
6. Phí và tổng hiện ngay khi gõ; nút chính "Tiếp" → màn Xem lại → "<Việc> · <số tiền>" (§1).

**Thành phần:** *AmountEntry* · Chip · SegmentedControl (Thu · Chi) · Button · *SlideToConfirm* · *DeltaText*.

**Sai hay gặp:** `12,5tr` hay "…" trong ô · FittedBox co số · bàn phím chữ · phí chỉ hiện ở bước cuối · ô tiền nhỏ như ô chữ · không cho dán số.

**Nguồn:** nghiên cứu fintech 27/11 (số lớn giữa + bàn phím số), Buddy, Wallet; WCAG 3.3.4; Baymard (phí hiện sớm).

## 9. Chọn ngày giờ

**Khi nào:** hạn, lịch hẹn, đặt chỗ, kỳ báo cáo, ca làm.

**Công thức:** dùng thẻ *DateTimePicker* (`thanh-phan-mo-rong.md`); chọn kiểu theo việc:

| Việc | Kiểu |
|---|---|
| Một ngày trong form (hạn, ngày chứng từ) | Dòng 52 "Ngày · 27/11 ›" mở sheet có chip Hôm nay · Hôm qua (· Ngày mai khi là hạn) + lịch; mặc định hôm nay |
| Ngày đổi từng ngày (sổ thu chi, chấm công) | Dòng ngày có ‹ › đổi một ngày, chạm giữa mở lịch |
| Đặt chỗ vài ngày tới | Dải ngày cuộn ngang (7–14 ngày) + lưới khung giờ |
| Khoảng ngày (kỳ, lưu trú) | Lịch khoảng trong sheet lớn; chip nhanh (Tuần này, Tháng này, 30 ngày) |
| Giờ | Bánh xe hoặc lưới khung giờ; phút theo bước chia hết 60 (15) |
| Kỳ báo cáo | PeriodPicker, không lịch |

- Khung giờ hết chỗ: hiện nhưng khoá + chữ "Hết", không ẩn; giữ chỗ có đồng hồ đếm (*CountdownTimer*).
- Theo múi giờ người xem; ghi múi giờ khi người dùng ở nhiều nơi. Hiển thị theo quy ước độ gần (chương 05).
- Lối gõ tay cho người dùng bàn phím ngoài / trình đọc.

**Thành phần:** *DateTimePicker* · PeriodPicker · SettingsRow (dòng chọn) · Chip · Sheet · *CountdownTimer*.

**Sai hay gặp:** `showDatePicker` thô của nền tảng · bắt cuộn bánh xe qua 30 năm cho ngày sinh (dùng ô gõ) · lịch tháng cho việc chỉ trong 7 ngày · ẩn khung giờ hết · ngày không theo locale.

**Nguồn:** HIG Pickers; M3 date pickers; nghiên cứu giao đồ / đặt chỗ (dải ngày + lưới giờ), ERP (ngày chứng từ).

## 10. Ngoại tuyến & đồng bộ

**Khi nào:** app dùng ở kho, công trình, đi đường; mọi app có dữ liệu ghi.

**Công thức:**
1. Mất mạng: banner mảnh đầu màn "Đang ngoại tuyến · dữ liệu lúc 09:42"; không làm xám cả màn; vẫn xem dữ liệu đã tải.
2. Bốn trạng thái đồng bộ, đọc bằng chữ: Đã đồng bộ (không vẽ gì) · Đang chờ gửi · Đang gửi · Lỗi đồng bộ. Dòng ghi khi ngoại tuyến hiện ngay với StatusLabel xám "Chưa đồng bộ"; tự gửi khi có mạng (thử lại giãn dần).
3. Lỗi đồng bộ hiện ở chính dòng đó + lối sửa; không toast chung.
4. Giờ chứng từ = giờ tạo trên máy, không giờ đồng bộ.
5. "Lần đồng bộ cuối" chỉ ở danh sách / chi tiết liên quan, không mọi màn; có màn đồng bộ (hàng chờ, gửi lại, xoá mục lỗi) trong Cài đặt.
6. Không mất chữ đã gõ; việc không làm được khi ngoại tuyến (thanh toán) → nút nói rõ "Cần mạng để thanh toán", không khoá câm.
7. Hết phiên: báo trước + gia hạn một chạm (≥ 20 s); đăng nhập lại xong quay đúng chỗ, giữ nháp.

**Thành phần:** Banner · StatusLabel · GroupList · Toast · StateViews · SettingsRow.

**Sai hay gặp:** màn trắng khi mất mạng · lặng lẽ mất dòng ghi ngoại tuyến · toast "Lỗi mạng" mỗi lần thử lại · khoá cả app · đổi giờ chứng từ theo lúc đồng bộ.

**Nguồn:** NN/g mobile-ux; Android core-app-quality (mạng chập chờn); WCAG 2.2.1, 2.2.6; nghiên cứu ERP / kho 27/11 (thanh trạng thái đồng bộ, hàng chờ).
