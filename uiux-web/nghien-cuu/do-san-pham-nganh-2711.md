# Chụp đo sản phẩm thật cho gói ngành — 27/11/2026

Mục đích: xác nhận / bác luật của `references/nganh/*.md` bằng trang **công khai** của sản phẩm thật (bậc D khi ≥ 3 sản phẩm khớp). Không đăng nhập, không tạo tài khoản, không thêm vào giỏ, không vượt captcha / chặn; mỗi site ≤ 4 lượt tải, cách nhau ≥ 3,5 s; chỉ đọc.

## Cách đo

- Một Chrome headless (CDP, `scripts/chup-do/lib/cdp.mjs` bản chép), khổ **1440 × 900**, Sáng; một lượt 390 × 844 cho PDP. Chuỗi User-Agent đặt như Chrome máy bàn thường (bỏ chữ "Headless") + `Accept-Language: vi-VN`; không giả cookie, không giải thử thách — site trả trang chặn thì ghi "chặn" và bỏ.
- Mỗi trang: tải → chờ mạng rảnh 500 ms (tối đa 9–12 s) → cuộn thật 1.500–5.000 px rồi về đầu (để nạp lười) → đo bằng JS trong trang → chụp màn đầu. Số đo: ô tìm (vị trí, có trên màn đầu), lưới thẻ (số cột ở hàng đầu, bề rộng thẻ, khe), cột lọc (vị trí, bề rộng, tên nhóm), nút (Thêm vào giỏ / Mua ngay / Xem thêm / phân trang), tablist, cột bố cục cao ≥ 60% khung, `role=feed` / `article` / `aria-posinset` / `time[datetime]`, video + `track`, độ dài câu / đoạn của bài, trường form (kiểu, nhãn, `autocomplete`), và đo riêng theo gói (dưới).
- Ảnh nhỏ (520 px, PNG) trong `bang-chung/nganh/`: tên `<gói>-<site>-<trang>-1440.png`. Ảnh vẫn ở khổ 1440 gốc — chỉ thu nhỏ để lưu.
- "Khớp" = sản phẩm làm đúng điều luật nói, nhìn thấy trên trang công khai; "—" = không đo được logged-out.

## Site bị chặn / không dùng được (ghi lại, không thử lại)

| Site | Trang | Kết quả |
|---|---|---|
| Tiki | trang chủ, PDP | Trang "your request may have posed a threat" (chặn bot) — chỉ trang tìm kiếm tải được |
| Shopee | tìm kiếm | Chuyển `verify/traffic/error` (chặn) |
| Amazon | tìm kiếm | "Sorry! Something went wrong!" (chặn mềm); trang chủ tải được nhưng không dùng cho luật |
| Uniqlo VN | tìm kiếm | "Access Denied" |
| Best Buy | tìm kiếm | Trang chọn quốc gia (chặn theo vùng) |
| Traveloka, Klook | trang chủ / kết quả | Trang trống, tiêu đề chỉ có tên miền (thử thách JS) |
| Trip.com | chi tiết khách sạn | Chuyển trang đăng nhập — chỉ dùng trang kết quả |
| Agoda | tìm kiếm qua URL | Quay về trang chủ (không nhận tham số) — dùng trang thành phố + chi tiết |
| Khan Academy | mọi trang | Dải "không hỗ trợ trình duyệt" + hộp quyên góp đè, nội dung vẫn đo được |
| Bluesky | trang khám phá | Hộp mời đăng ký che feed; trang hồ sơ đo được bố cục |
| Medlatec, Hồng Ngọc | đặt lịch | Form không hiện khi chưa bấm (không đo) |

## 1. `ecom` — 5 cửa hàng (PLP 4 · PDP 3 · trang chủ 3)

| Sản phẩm | Trang · URL | Số đo chính |
|---|---|---|
| Thế Giới Di Động | chủ `thegioididong.com/` · PLP `/tai-nghe` · PDP `/tai-nghe/airpods-5` (1440 + 390) | Ô tìm header top 56, rộng 246. PLP: 5 cột × 226, khe 10, **không cột lọc trái** — hàng chip "Lọc" + logo hãng + nhu cầu, sắp xếp ngang; nút "Xem thêm 361 Tai nghe". PDP 2 cột (ảnh trái); "Mô tả · Thông số kỹ thuật · Thông tin sản phẩm" cùng top 1515 (**tab ngang**); thanh đáy dính có "Tạm tính 3.410.000 đ" + Thêm vào giỏ + Mua ngay (cả ở 1440) |
| CellphoneS | PLP `cellphones.com.vn/thiet-bi-am-thanh/tai-nghe.html` · PDP `/tai-nghe-bluetooth-jbl-live-beam-3.html` | Ô tìm header top 78. PLP 5 cột × 226, khe 16, lọc ngang, có phân trang. PDP 2 cột 592 / 592; Thông số @1065 → Đặc điểm nổi bật @2126 (**xếp dọc**, có dải neo đầu trang); Mua ngay + Thêm vào giỏ cùng hàng |
| Tiki | tìm `tiki.vn/search?q=tai nghe` | Ô tìm top 51 + nút "Tìm kiếm". 4 cột × 279, khe 8 + cột quảng cáo phải 200; lọc là **hàng ngang** (Thương hiệu · Kiểu · Màu sắc · từ 4 sao · "Tất cả"), không số lượng mỗi giá trị; phân trang; nhãn "AD" ở **góc trên-phải ảnh** |
| IKEA US | chủ `ikea.com/us/en/` · tìm `/search/?q=chair` · PDP `/p/karskaer-chair-rubberwood-00611251/` | Ô tìm top 69, 329 × 48. Tìm: **cột lọc trái 288** (Sort · Type · Color · Size · Price · Material · Category · Number of seats · Features · Shape), giá trị có số lượng ("New products 268"); 4 cột × 264 cạnh cột lọc; "Show more". PDP: "Add to bag" một nút; tablist "Overview · Product details · Measurements" (mở ngăn bên) |
| Amazon | chủ `amazon.com/` | Ô tìm header 708 × 38 (trang tìm bị chặn — không tính luật PLP) |

**Đối chiếu luật**

| Luật gói | TGDĐ | CPS | Tiki | IKEA | Khớp |
|---|---|---|---|---|---|
| §7 Ô tìm hiện sẵn header (nhánh B) | ✓ | ✓ | ✓ | ✓ (+ Amazon ✓) | **5/5** |
| §4 Lưới 5 thẻ ở 1440; có cột lọc trái → bớt 1 | ✓ 5 | ✓ 5 | ~ 4 (cột QC phải) | ✓ 4 + lọc | **3/4** |
| §4 Cột lọc trái ~240–280 ở 1440 | ✗ ngang | ✗ ngang | ✗ ngang | ✓ 288 | 1/4 — **bác một phần** |
| §5 Bộ lọc: mỗi giá trị kèm số lượng | ✗ | ✗ | ✗ | ✓ | 1/4 — **bác một phần** |
| §5 Không cuộn vô tận thuần; footer với tới | ✓ Xem thêm n | ✓ trang | ✓ trang | ✓ Show more | **4/4** |
| §5 "Tải thêm" kèm số còn lại | ✓ "361" | — | — | — | 1/4 |
| §4 PDP 2 cột: ảnh trái, khối mua phải | ✓ | ✓ | chặn | ✓ | **3/3** |
| §5 PDP mô tả / thông số / đánh giá xếp dọc, không tab ngang | ✗ tab | ✓ | chặn | ✗ tablist | 1/3 — **bác một phần** |
| §7 PDP có Mua ngay → 2 nút ngang hàng | ✓ | ✓ | — | (không có Mua ngay) | **2/2** |
| §6 "Được tài trợ" ở đáy thẻ | — | — | ✗ "AD" trên ảnh | — | 1 quan sát |

Ảnh: `ecom-tiki-search-1440.png`, `ecom-tgdd-plp-1440.png`, `ecom-ikea-plp-1440.png`, `ecom-tgdd-pdp-1440.png`.

## 2. `giao-do-dat-cho` — 6 site (trang chủ 3 · kết quả 4 · chi tiết 3)

| Sản phẩm | Trang · URL | Số đo chính |
|---|---|---|
| Booking.com | chủ `booking.com/index.vi.html` · kết quả `searchresults.vi.html?ss=Đà Lạt&checkin=2026-12-12&checkout=2026-12-15&group_adults=2` · chi tiết `hotel/vn/greenmeadow-centralcity.vi.html` | Ô đặt chỗ top 519–541 (màn đầu 900), nút "Tìm" 51 cao. Kết quả: cột lọc trái 263 (13 nhóm: ngân sách / đêm, bữa ăn, chính sách đặt, loại chỗ ở, phòng ngủ & tắm, tiện nghi, tiện nghi phòng, điểm đánh giá, khu vực, hạng sao, giường, khoảng cách), mỗi giá trị có số; bản đồ là **ô nhỏ đầu cột lọc** + nút "Hiển thị trên bản đồ"; thẻ: ảnh · "Cách trung tâm 1,4km" · điểm + số đánh giá · "3 đêm, 2 người lớn VND 993.145 **+VND 89.473 thuế và phí**" (thẻ 2: "Đã bao gồm thuế và phí"). Chi tiết: bảng phòng `table` "Loại chỗ ở · Giá cho 3 đêm · Các lựa chọn · Chọn số lượng"; "Miễn phí hủy bất kỳ lúc nào"; mục "Xung quanh khách sạn" + khoảng cách; không cột phải dính |
| Airbnb | chủ `airbnb.com/` · kết quả `/s/Da-Lat--Vietnam/homes?checkin=…&adults=2` · chi tiết `/rooms/1353403479967134430` | Ô tìm top 111–135. Kết quả: ô tìm **thu gọn** "Homes near Da Lat · Dec 12–15 · 2 guests", header dính; chip lọc áp ngay (Kitchen, Free parking, Free cancellation…) + nút Filters; **danh sách 734 | bản đồ 658** (~53 / 47), "Prices include all fees", thẻ "₫5,000,000 for 3 nights"; "Show more homes". Chi tiết: cột phải dính 373; "Free cancellation before December 11" |
| Agoda | chủ `agoda.com/vi-vn/` · chi tiết `vi-vn/le-recit-boutique-hotel-de-dalat/hotel/dalat-vn.html` | Ô đặt chỗ top 293, rộng 946. Chi tiết: hộp giá phải dính 375 "1.232.245 ₫ **Mỗi đêm, trước thuế và phí**"; "Miễn phí hủy trước ngày 5 thg 12, 26"; "TRÊN BẢN ĐỒ", "Vị trí", "Địa danh gần nhất"; tab trang Tổng quan · Phòng nghỉ · … · Vị trí · Chính sách |
| Trip.com | kết quả `vn.trip.com/hotels/list?city=286&checkin=…` | Cột lọc trái 266 (53 checkbox), lọc giá "Giá phòng mỗi đêm (chưa tính thuế…)"; danh sách 866; không bản đồ chia khung |
| iVIVU | kết quả `ivivu.com/khach-san-da-lat` | 23 checkbox lọc; bản đồ là **trang riêng** `/ban-do` |

**Đối chiếu luật**

| Luật gói | Booking | Airbnb | Agoda | Trip / iVIVU | Khớp |
|---|---|---|---|---|---|
| §5 Ô đặt chỗ là nội dung chính, trên màn đầu, nút Tìm nổi | ✓ | ✓ | ✓ | — | **3/3** |
| §5 Giá + ảnh trên thẻ kết quả | ✓ | ✓ | — | ✓ Trip | **3/3** |
| §5 Lọc đặc thù ngành 5–10 loại | ✓ 13 | ✓ chip tiện ích | — | ✓ / ✓ | **4/4** |
| §5 Chi tiết có vị trí + khoảng cách tới điểm quan tâm | ✓ | ✓ "Near …" | ✓ | — | **3/3** |
| §3 Tham số tìm nằm trong URL | ✓ | ✓ | ✗ | ✓ Trip | **3/4** |
| §5 (Sàn) Giá tổng gồm phí, nổi hơn giá / đêm | ~ (thẻ 1 tách thuế) | ✓ | ✗ giá / đêm trước thuế | ✗ lọc theo đêm chưa thuế | 1/4 — **bị bác bởi thực tế** (giữ Sàn) |
| §4 Kết quả 1440: danh sách ~60% \| bản đồ dính | ✗ ô nhỏ + nút | ✓ 53/47 | — | ✗ / ✗ trang riêng | 1/4 — **bác một phần** |
| §3 Ô đặt chỗ thu gọn dính đầu trang kết quả | ✗ thanh đầy đủ, không dính | ✓ | ✗ thanh đầy đủ | — | 1/3 |
| §4 Chi tiết: cột phải dính tổng + Đặt | ✗ | ✓ 373 | ✓ 375 | — | 2/3 |
| §5 Hạn huỷ là mốc tuyệt đối | (bất kỳ lúc nào) | ✓ ngày | ✓ ngày | — | ngày 2/2 · **giờ + thành phố 0/2** |
| §6 RoomRateTable (giá tổng theo số đêm) | ✓ "Giá cho 3 đêm" | — | ✓ "Chọn phòng" | — | 2/2 |

Không đo: lịch 2 tháng (cần bấm mở), HoldTimer, luồng đặt (cần thông tin cá nhân). Ảnh: `dat-booking-results-1440.png`, `dat-airbnb-results-1440.png`, `dat-agoda-detail-1440.png`.

## 3. `xa-hoi-chat` — 5 sản phẩm (feed 3 · diễn đàn 2 · hồ sơ 2 · luồng bình luận 1)

| Sản phẩm | Trang · URL | Số đo chính |
|---|---|---|
| Reddit | `reddit.com/r/VietNam/` · `/r/AskReddit/top/?t=week` · bài `/r/AskReddit/comments/1y3gzel/…` | 3 cột: trái 315 · main **732** · phải 306 (quy tắc cộng đồng, bài liên quan). 28 `article`, không `role=feed`; `time datetime` + `title` tuyệt đối "lúc 14:01:33 GMT+7 Thứ Sáu, 27 tháng 11, 2026", chữ "8 giờ trước". Bài: số làm tròn "12 N", "4,4 N"; bình luận có "Sắp xếp theo: Hay nhất" + "Tìm kiếm bình luận"; trả lời gập "293 tin nhắn trả lời khác" (độ sâu không đo được khi chưa đăng nhập) |
| Mastodon | `mastodon.social/explore` · `/@Mastodon` | Nav trái 288 · feed **598**; `role=feed`, `aria-posinset` / `aria-setsize` "1/20"; `time` + `title` "18:50 27 thg 11, 2026"; nút "Tải thêm" cuối feed; liên kết chân trang ở cột trái; huy hiệu "ALT" trên ảnh có mô tả |
| Bluesky | `bsky.app/profile/bsky.app` | Nav trái · feed **602** · cột phải (ô tìm 252); hồ sơ có tab Bài đăng · Phương tiện · Video · Bảng tin; trang khám phá bị hộp đăng ký che |
| Discourse (meta) | `meta.discourse.org/latest` · `/t/new-to-discourse-start-here/1` | Sidebar 240 · danh sách chủ đề 766–798; danh sách **tải tiếp khi cuộn** (không phân trang); chủ đề: luồng phẳng 714–809 |
| VOZ (XenForo) | `voz.vn/f/chuyen-tro-linh-tinhtm.17/` | 24 dòng / trang + `.pageNav` **10 trang**; `time` + `title` "27/11/26 lúc 21:43", chữ "1 phút trước" / "Hôm nay lúc 18:46" |

**Đối chiếu luật**

| Luật gói | Reddit | Mastodon | Bluesky | Discourse | VOZ | Khớp |
|---|---|---|---|---|---|---|
| §3 Sidebar điều hướng trái + feed giữa (+ cột phải) | ✓ 3 cột | ✓ 2 cột | ✓ 3 cột | ✓ | — | **4/4** |
| §3 Bề rộng feed ~600–680 | ✗ 732 | ✓ 598 | ✓ 602 | (diễn đàn 766) | — | 2/3 feed |
| §5 / §7 Thời gian tương đối trong `<time datetime>` + tuyệt đối khi hover | ✓ | ✓ | — | — | ✓ | **3/3** |
| §5 Feed `role=feed` + `aria-posinset` / `setsize` | ✗ | ✓ | ✗ | ✗ | — | 1/4 |
| §5 Feed vô tận: liên kết chân trang ở cột bên hoặc "Tải thêm" | ? | ✓ cả hai | ✓ cột phải | — | — | 2/3 |
| §5 Danh sách chủ đề diễn đàn → phân trang / Tải thêm | ✗ cuộn | — | — | ✗ cuộn tải tiếp | ✓ 10 trang | 1/3 — **bác một phần** |
| §6 CommentThread: sắp xếp + "Xem thêm n trả lời" | ✓ | — | — | (luồng phẳng) | — | 1 |
| §6 ReactionBar số làm tròn | ✓ "4,4 N" | (số nhỏ đủ) | — | — | — | 1 |

Không đo (cần đăng nhập): Composer, NewPostsPill, thông báo, cài đặt thông báo, báo cáo / kiểm duyệt, masonry (Pinterest chưa thử). Ảnh: `xh-mastodon-feed-1440.png`, `xh-reddit-comments-1440.png`.

## 4. `y-te` — 5 site công khai (bài sức khoẻ 3 · đặt lịch 2)

| Sản phẩm | Trang · URL | Số đo chính |
|---|---|---|
| NHS website | `nhs.uk/conditions/chickenpox/` | 33 đoạn: câu TB 13,7 từ, **88%** câu ≤ 20 từ, **100%** đoạn ≤ 3 câu; dòng 629 px; khối "Do" / "Don't" (mỗi mục "Do not …"); thẻ chăm sóc "Important" / khẩn |
| Mayo Clinic | `mayoclinic.org/diseases-conditions/chickenpox/symptoms-causes/syc-20351282` | Câu TB 14,3 từ, 86% ≤ 20 từ, 86% đoạn ≤ 3 câu; "When to see a doctor" là mục chữ, không thẻ 3 mức |
| Hello Bacsi | `hellobacsi.com/benh-truyen-nhiem/benh-truyen-nhiem-khac/ebola-la-benh-gi/` | Câu TB **24** "từ" (đếm theo dấu cách = âm tiết), 44% ≤ 20; 91% đoạn ≤ 3 câu; không thẻ chăm sóc |
| Vinmec | đặt lịch `vinmec.com/vie/dang-ky-kham/` | 11 trường: bệnh viện · chuyên khoa · bác sĩ · **dải ngày** (27/11 Thứ 6 · 28/11 · 29/11 · "Chọn ngày khám khác") · họ tên · giới · SĐT · **ngày sinh = 1 ô `type=date`** (không `autocomplete`) · email · lý do khám; checkbox "đồng ý Chính sách bảo vệ dữ liệu cá nhân … chấp thuận để Vinmec xử lý dữ liệu cá nhân" (không nêu riêng "dữ liệu sức khoẻ") |
| Tâm Anh | đặt lịch `tamanhhospital.vn/danh-cho-khach-hang/dat-lich-kham/` | Bước 1 là nhóm radio chọn loại, rồi chuyên khoa · bác sĩ · ô tình trạng sức khoẻ; "Cấp cứu: 24/7" |

| Luật gói | Khớp |
|---|---|
| §5 Nội dung cho bệnh nhân: câu ≤ 20 từ, đoạn ≤ 3 câu | NHS ✓, Mayo ✓, Hello Bacsi ✗ — tiếng Việt đếm theo âm tiết làm lệch ngưỡng (Chưa kiểm) |
| §5 Danh sách "không nên" mỗi mục bắt đầu "Không …" | NHS ✓ (1 site) |
| §5 Ngày sinh 3 ô `bday-*` | Vinmec ✗ (1 ô date) — 1 quan sát |
| §5 Màn thu thập nói rõ dữ liệu sức khoẻ, mục đích | Vinmec ~ (nói "dữ liệu cá nhân", không "sức khoẻ") |
| §4 Đặt lịch: dải ngày + nút giờ | Vinmec dải ngày ✓ |

Lõi gói (PatientBanner, thuốc, dị ứng, kết quả xét nghiệm, cổng bệnh nhân) **chưa đo được vì cần đăng nhập**. Ảnh: `yt-nhs-article-1440.png`, `yt-vinmec-book-1440.png`.

## 5. `lms` — 4 nền tảng công khai (trang khoá 4 · trình xem bài 2)

| Sản phẩm | Trang · URL | Số đo chính |
|---|---|---|
| Coursera | `coursera.org/learn/machine-learning` | Breadcrumb Categories › Data Science › Machine Learning; "3 modules", mỗi tuần một khối thu gọn (12 `aria-expanded`), có thời lượng; nút "Enroll for free" toàn ngang 913 |
| edX | `edx.org/learn/computer-science/harvard-university-cs50-…` | Breadcrumb; mục "Curriculum" thu gọn; "12 Weeks, 6–18 hours per week" |
| Khan Academy | khoá `khanacademy.org/math/algebra` · bài video `…/v/solving-equations-1` | Khoá: danh sách Unit → bài; bài: video có **`track` phụ đề** + tab "About · Transcript"; breadcrumb "Course: 7th grade math › Unit 6" |
| MIT OpenCourseWare | khoá `ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/` · bài `…/resources/lecture-1-…/` | Mục lục trái 189; bài: video nhúng + tab **TRANSCRIPT** |

| Luật gói | Khớp |
|---|---|
| §5 Video bài giảng có phụ đề / bản ghi | Khan ✓ (`track` + Transcript), OCW ✓ (Transcript) — 2/2 |
| §6 CourseOutline: phần thu gọn được + thời lượng | Coursera ✓, edX ✓, Khan ✓ (unit → bài) — **3/3** |
| §3 Breadcrumb Khoá › Phần › Bài | Khan ✓, Coursera ✓ (danh mục), edX ✓ (danh mục) |

Lõi gói (bảng điều khiển học viên, bài tập, kiểm tra có giờ, sổ điểm, chấm bài) **chưa đo được vì cần đăng nhập**; Moodle demo cần đăng nhập bằng tài khoản mẫu → không dùng. Ảnh: `lms-coursera-course-1440.png`.

## 6. `du-an-cong-viec` — 3 bảng Kanban công khai + 1 trang việc

| Sản phẩm | Trang · URL | Số đo chính |
|---|---|---|
| GitHub Projects | `github.com/orgs/github/projects/4247/views/1` | 4 cột ~348 (trong 312), đầu cột: tên + **số thẻ** ("Up Next 60"); thẻ: mã · tiêu đề · nhãn (≤ 4 loại dữ liệu); tab view đã lưu (All Items · General Availability · …); **một ô lọc** dạng truy vấn "is:open has:status" + "158"; nút View |
| GitLab | `gitlab.com/gitlab-org/gitlab/-/boards` | Sidebar 240; cột 400, đầu cột tên + số (48207) + **giới hạn WIP** ("391 / 1", dải "Work in progress limit: 1 items"); thẻ: tiêu đề · 6–12 nhãn · mã · mốc · người · trạng thái (**> 4 dữ liệu**); chọn bảng "10.0 Workflow" + ô tìm 835 |
| Trello | `trello.com/b/nC8QJJoZ/trello-development-roadmap` | Cột 272, đầu cột tên + số thẻ (2, 8) + nút thu gọn; thẻ ảnh bìa + tiêu đề + huy hiệu |
| Jira (jira.atlassian.com) | `projects/JRACLOUD/issues` | Danh sách trái 320 · chi tiết 840; tab việc All · Comments · Work Log · **History** · Activity |

| Luật gói | Khớp |
|---|---|
| §4 Đầu cột Kanban: tên + số thẻ | GitHub ✓, GitLab ✓, Trello ✓ — **3/3** |
| §4 WIP "5/6" | GitLab ✓ — 1/3 |
| §4 Thẻ ≤ 4 dữ liệu | GitHub ✓, Trello ✓, GitLab ✗ — 2/3 |
| §5 Một bộ lọc dùng chung + chế độ trong URL | GitHub ✓ (view trong URL, lọc chung), GitLab ✓ (bảng + tìm) — 2/2 |
| §5 Lịch sử việc | Jira ✓ tab History — 1 |

Luật Sàn (đổi trạng thái không cần kéo, xoá dự án) **chưa đo được vì cần đăng nhập**. Ảnh: `da-github-board-1440.png`, `da-gitlab-board-1440.png`.

## 7. Gói chưa đo được (cần đăng nhập)

`fintech`, `crm`, `erp-b2b`, `kho-pos`, `nhan-su`, `quan-tri-saas`, `inbox-cskh`: phần lõi nằm sau đăng nhập. Trang giá / landing công khai là nhánh [mkt] của lõi (K14), không phải luật gói. Demo công khai tìm được đều cần đăng nhập bằng tài khoản mẫu (Moodle, Dolibarr, EspoCRM) hoặc đăng ký (ERPNext, Zendesk, Intercom); một demo tự vào không cần tài khoản (Odoo) chỉ cho 1 sản phẩm — dưới ngưỡng 3, chưa đo. **Giữ trạng thái.**

## 8. Trạng thái — trước → sau

| Gói | Trước | Sau | Lý do (README `nganh` bước 4) |
|---|---|---|---|
| `ecom` | Thử | **Thử** | Đã Thử; Ổn định cần dựng ≥ 3 trang thật đạt ≥ 80 (`11-cham-diem.md`) — chưa làm |
| `giao-do-dat-cho` | Thử (nhánh đặt chỗ) | **Thử** | Như trên |
| `xa-hoi-chat` | Nháp | **Thử** (nhánh A bảng tin, B diễn đàn) | Luật chính đã bậc A (WCAG 2.2.2 / 1.4.2 / 4.1.3) + B (NN/g); chỗ chặn ghi trong gói — "bố cục chưa chụp đo, chụp đo ≥ 3 sản phẩm trước khi lên Thử" — nay đã đo 5. A2 masonry, D kiểm duyệt vẫn Nháp |
| `lms` | Nháp | **Nháp** | Điều kiện của gói "chụp đo ≥ 3 LMS" — đã đo 4 trang khoá MOOC công khai, nhưng trang chủ chốt của gói (bảng điều khiển, kiểm tra, sổ điểm) sau đăng nhập |
| `y-te` | Nháp | **Nháp** | Luật chính [ATNB] bậc C, lõi lâm sàng / cổng bệnh nhân sau đăng nhập |
| `du-an-cong-viec` | Nháp | **Nháp** | Kanban lên D (3 hệ), nhưng luật Sàn kéo thả / xoá chưa đo; Timeline E |
| 7 gói còn lại | như cũ | **như cũ** | Chưa đo được vì cần đăng nhập |
