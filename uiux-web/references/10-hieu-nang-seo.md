# 10 · Hiệu năng & metadata / SEO

Ngưỡng Core Web Vitals, ảnh, tải phông, bundle, danh sách dài, đo trên máy yếu; metadata cho trang công khai và trang sau đăng nhập. Đọc khi: dựng trang [mkt] / [nd], thêm ảnh / phông / thư viện, bảng hoặc danh sách lớn, trước khi phát hành.

Số nào nguồn không ghi thì ghi **quy ước · E**: dùng làm mặc định, không làm luật Sàn.

## 1. Core Web Vitals

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| LCP (phần tử lớn nhất trong màn đầu hiện xong) tốt | ≤ 2,5 s | [chung] | Chuẩn | web.dev CWV · C |
| INP (độ trễ từ thao tác tới khung hình kế) tốt | ≤ 200 ms | [chung] | Chuẩn | web.dev CWV · C |
| CLS (tổng xô lệch bố cục) tốt | ≤ 0,1 | [chung] | Chuẩn | web.dev CWV · C |
| Chấm theo phân vị 75 của người dùng thật (CrUX / RUM); số đo phòng thí nghiệm (Lighthouse) chỉ để tìm nguyên nhân | p75 | [chung] | Chuẩn | web.dev · C |
| Đo trước rồi mới tối ưu; sửa nút thắt lớn nhất trước | — | [chung] | Chuẩn | web.dev · C; D |
| Tác vụ JS dài chia nhỏ bằng `scheduler.yield()` (fallback `setTimeout(0)`) và tách mức ưu tiên bằng `scheduler.postTask()` để giữ INP; chẩn đoán INP thực tế bằng `web-vitals/attribution` + Long Animation Frames (LoAF) tách rõ `inputDelay` / `processingDuration` / `presentationDelay` và `styleDuration` vs `layoutDuration` | > 50 ms = tác vụ dài | [chung] | Chuẩn | web.dev long tasks / LoAF · C |
| Mọi nội dung nạp sau (ảnh, quảng cáo, banner, số đếm huy hiệu) có chỗ giữ sẵn (`aspect-ratio`, ô cố định) để không xô bố cục | CLS ≤ 0,1 | [chung] | Chuẩn | web.dev · C |
| Ngưỡng cảm nhận thời gian chờ (0,1 / 1 / 10 s) và chỉ báo chờ: → 08 (qđ 23) | — | [chung] | — | qđ 23 |

## 2. Ảnh

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mọi `<img>` có `width` + `height` (hoặc `aspect-ratio`); CSS `max-inline-size: 100%; block-size: auto` | 100% | [chung] | Chuẩn | web.dev responsive images · C |
| Ảnh LCP **không** `loading="lazy"`, đặt `fetchpriority="high"` (tối đa 1–2 ảnh LCP); `fetchpriority="low"` **chỉ** cho ảnh ở màn đầu nhưng ban đầu đang ẩn (slide carousel khuất, mega menu), **không** gắn lên ảnh dưới màn đầu đã có `loading="lazy"` và bỏ `fetchpriority="auto"` thừa; video ở màn đầu có `poster` | ≤ 1–2 ảnh `high` | [chung] | Chuẩn | web.dev / modern-web-guidance · C |
| Ảnh dưới màn đầu: `loading="lazy"` + `decoding="async"` | — | [chung] | Chuẩn | web.dev · C |
| Ảnh co theo khổ dùng `srcset` theo bề rộng (`w`) + `sizes` đúng bố cục; không tải ảnh 2000 px cho ô 400 px | — | [chung] | Chuẩn | web.dev · C |
| Định dạng AVIF / WebP, có JPEG / PNG dự phòng qua `<picture>` khi cần | chất lượng 80–85 (quy ước · E) | [chung] | Chuẩn | D |
| Icon và logo dùng SVG; không dùng ảnh chứa chữ (→ 09 §1 1.4.5) | — | [chung] | Chuẩn | D |
| Video nền tải lười, `preload="none"` với video không tự chạy; dừng khi ra khỏi màn | — | [mkt] | Chuẩn | D |

## 3. Tải phông

Chọn phông (subset `vietnamese` là Sàn): → 05 (qđ 2). Ở đây chỉ nói cách tải.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Tự host mà cắt subset thì phải giữ dải tiếng Việt; thiếu dải là dấu rơi về phông dự phòng, chữ loang lổ | ví dụ dải Google: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB` | [chung] | Sàn | qđ 2 |
| Google Fonts: trình duyệt tự lấy subset theo `unicode-range`, không cần tham số `subset=`; luôn thêm `display=swap` | — | [chung] | Chuẩn | Google Fonts docs · C |
| `font-display: swap` (thân) hoặc `optional` (phông trang trí) | — | [chung] | Chuẩn | web.dev typography · C |
| Preload chỉ 1–2 file woff2 dùng ở màn đầu, kèm `crossorigin`; preconnect tới máy chủ phông | ≤ 2 (quy ước · E) | [chung] | Chuẩn | web.dev · C |
| Chỉ tải các độ đậm thật sự dùng; ưu tiên phông variable khi cần ≥ 3 độ đậm | — | [chung] | Chuẩn | D |
| Phông dự phòng có `size-adjust` / `ascent-override` và `font-size-adjust: from-font` (Baseline Newly Available) để lúc đổi phông không xô dòng (CLS) | — | [chung] | Hoàn thiện | web.dev / CSS Fonts 5 · C |
| Chữ logo dùng tham số `text=` hoặc SVG thay cho cả bộ phông | — | [mkt] | Hoàn thiện | Google Fonts docs · C |

## 4. JS / bundle

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Chia code theo route; component nặng (biểu đồ, editor, bản đồ, trình xem PDF) tải lười bằng `lazy()` / dynamic import | — | [chung] | Chuẩn | D |
| Tải trước theo ý định: nạp bundle của trang / lớp phủ khi hover hoặc focus vào nút mở; trang MPA dùng `<script type="speculationrules">` (`prefetch` / `prerender`, `eagerness: "moderate"` — **không** dùng cho SPA, **luôn loại trừ** URL đổi trạng thái như `/logout`, `/logout/*`, `/add-to-cart`) | — | [chung] | Hoàn thiện | Speculation Rules / web.dev · C |
| Mọi `import` có mặt trong `package.json`; bỏ dependency không dùng | — | [chung] | Chuẩn | D |
| Không có lỗi script khi tải trang | 0 | [chung] | Chuẩn | D |
| Dọn event listener, subscription, timer; huỷ request khi component bị gỡ | — | [chung] | Chuẩn | D |
| Ô tìm gõ-là-lọc có debounce; việc nặng sau khi ngừng cuộn dùng sự kiện `scrollend` gốc (Baseline Newly Available) thay vì timer debounce trên `scroll` | 300 ms · `scrollend` | [chung] | Chuẩn | CSSOM View / web.dev · C |
| **Cấm gán HTML chưa làm sạch** vào `innerHTML` / `dangerouslySetInnerHTML`: làm sạch phía client bằng Sanitizer API (`el.setHTML()` / `Document.parseHTML()`, fallback tải điều kiện `DOMPurify` + Trusted Types CSP → `phu-luc-nen-tang-web-hien-dai.md` §5) | 0 XSS | [chung] | Sàn (làm sạch) · Hoàn thiện (`setHTML`) | OWASP · A; Sanitizer API · C |
| Chống gửi hai lần, cập nhật lạc quan có hoàn nguyên: → 08 | — | [chung] | — | hạng Sàn (trùng dữ liệu) |
| [mkt] / [nd]: nội dung chính có trong HTML trả về (SSR / SSG), không chỉ dựng ở client | — | [mkt] [nd] | Chuẩn | D |
| Tailwind: không ghép tên class động (`bg-${c}-500`); dùng bảng ánh xạ tĩnh (→ phụ lục shadcn-tailwind) | — | [chung] | Chuẩn | E |

## 5. Danh sách dài

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Không tải và dựng hàng nghìn dòng một lúc: bảng [app] mặc định phân trang; cuộn liên tục thì ảo hoá | thử với ≥ 1.000 mục | [app] | Chuẩn | D |
| Ảo hoá khi một danh sách hiển thị vài trăm dòng trở lên, hoặc khi đo thấy giật; không ảo hoá "phòng trước" khi chưa đo | ngưỡng gợi ý > 50–200 dòng (quy ước · E) | [app] | Chuẩn | E |
| Bảng ảo hoá giữ trợ năng (`aria-rowcount` / `aria-rowindex`, → 09 §8); báo cho người dùng biết Ctrl+F của trình duyệt không thấy dòng chưa dựng, nên có ô tìm riêng | — | [app] | Chuẩn | APG grid · C |
| Khối dài **dưới màn đầu** dùng `content-visibility: auto` + bắt buộc `contain-intrinsic-size: auto <ước lượng>` (**cấm** đặt lên khối trong màn đầu — làm chậm LCP); vùng phức tạp tự khép trên màn (cột Kanban, lưới thẻ lớn) cô lập reflow bằng `content-visibility: auto` hoặc `contain: layout style paint`; luôn kiểm Tab / Ctrl+F vẫn tới được nội dung bên trong; khối gập cần tìm bằng Ctrl+F dùng `hidden="until-found"` + `beforematch` | — | [chung] | Hoàn thiện | web.dev / CSS Containment · C |
| Gỡ phần tử khỏi DOM khi cuộn đi không được làm mất chữ đang nhập hay focus | — | [app] | Sàn | WCAG 2.4.3 · A |
| Biểu đồ nhiều điểm: SVG < 1.000 điểm, Canvas từ 1.000, gộp từ 10.000 (qđ 10 → 04) | — | [chung] | — | qđ 10 |

## 6. Hiệu năng chuyển động

Luật chuyển động (chỉ `transform` / `opacity`, cấm `transition: all`, blur ≤ 8px, `will-change` chỉ trong lúc chạy, không dẫn bằng sự kiện `scroll`): → 07 (qđ 24). Ở đây chỉ còn phần đo:

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Hoạt ảnh giữ 60 fps (16 ms / khung) trên máy yếu; dưới 50 fps thì giản lược hoặc tắt | 60 / 50 fps | [chung] | Chuẩn | E |
| Tài nguyên nặng (WebGL, video, WASM) chỉ khởi tạo khi gần vào màn | — | [mkt] | Chuẩn | D |
| `backdrop-filter` không đặt trên bề mặt lớn cuộn được; kiểm số layer bằng DevTools khi trang chậm | — | [chung] | Chuẩn | D |

## 7. Đo trên máy yếu

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Đo trên máy yếu hoặc giả lập: DevTools CPU chậm 4× (máy trung bình) / 6× (máy rẻ), mạng "Slow 4G" | 4× / 6× | [chung] | Chuẩn | Lighthouse mobile · C |
| Lighthouse chế độ mobile cho [mkt] / [nd]; [app] đo INP trên thao tác thật (mở bảng, lọc, mở panel), không chỉ trang đầu | — | [chung] | Chuẩn | D |
| Ghi bằng chứng đo: máy, giả lập, mạng, trình duyệt; điều gì **chưa** đo được thì ghi rõ | — | [chung] | Chuẩn | D |
| Chụp và đo bằng `scripts/chup-do.*` (một script duy nhất, qđ 32) | — | [chung] | Chuẩn | qđ 32 |

## 8. Metadata / SEO — trang công khai [mkt] [nd]

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mỗi trang khai metadata ở **một** nguồn (một hàm / một component); không lặp `title`, `description`, `canonical`, `robots` | 1 thẻ mỗi loại | [mkt] [nd] | Chuẩn | E |
| Metadata có giá trị cố định cho mỗi URL; chuỗi động / do người dùng nhập phải escape; mọi trang có title / description mặc định an toàn | — | [mkt] [nd] | Chuẩn | E |
| `<title>` theo một định dạng: "Trang · Thương hiệu", phần riêng đứng trước | ≤ 60 ký tự (quy ước · E) | [mkt] [nd] | Chuẩn | E |
| `meta description` là chữ thuần mô tả đúng trang | ≈ 150–160 ký tự (quy ước · E) | [mkt] [nd] | Chuẩn | E |
| `canonical` là URL tuyệt đối của bản ưu tiên; `og:url` = canonical; title / description / `og:title` / `og:description` khớp nhau | — | [mkt] [nd] | Chuẩn | D |
| Trang phân trang: mỗi trang có canonical trỏ về chính nó (không dồn về trang 1) | — | [mkt] [nd] | Chuẩn | Google Search Central · C |
| Open Graph đủ: `og:title`, `og:description`, `og:image` (URL **tuyệt đối**, https), `og:type` (`website` / `article`); `twitter:card="summary_large_image"` | ảnh 1200×630 (quy ước · E) | [mkt] [nd] | Chuẩn | D |
| `<html lang="vi">`; có bản địa hoá thì thêm `og:locale="vi_VN"`; `hreflang` chỉ khi bản dịch tồn tại, khai hai chiều | — | [chung] | Sàn (`lang`) · Chuẩn (còn lại) | WCAG 3.1.1 · A; Google · C |
| JSON-LD chỉ mô tả nội dung **có trên trang**; cấm bịa điểm đánh giá, lời nhận xét, giá; tối đa một khối mỗi trang | 1 | [mkt] [nd] | Sàn (không bịa) | qđ 27 |
| `sitemap.xml` chỉ chứa URL canonical, được index; `robots.txt` không chặn CSS / JS; không dùng `robots.txt` để giấu trang riêng tư (dùng `noindex` / bắt đăng nhập) | — | [mkt] [nd] | Chuẩn | Google Search Central · C |
| `noindex` chỉ cho trang riêng tư, trùng lặp, staging; staging luôn `noindex` | — | [chung] | Chuẩn | D |
| Favicon (SVG + ICO dự phòng), `apple-touch-icon`, `theme-color` đặt có chủ ý; manifest hợp lệ nếu dùng | apple-touch-icon 180×180 (quy ước · E) | [chung] | Hoàn thiện | D |
| Kiểm thẻ chia sẻ (OG) trên URL thật đã deploy, không trên localhost | — | [mkt] [nd] | Chuẩn | E |
| Một `h1` khớp ý của `<title>`; link nội bộ là `<a href>` thật (→ 09) | — | [mkt] [nd] | Chuẩn | D |
| (Tùy chọn · Early Preview) Khả năng gọi công cụ cho tác nhân AI (WebMCP): gắn `toolname` / `tooldescription` trên `<form>` ngữ nghĩa hoặc `navigator.modelContext` → `phu-luc-nen-tang-web-hien-dai.md` §5 | — | [chung] | Hoàn thiện | W3C WebMCP CG · E |

## 9. Trang sau đăng nhập [app]

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Mọi trang sau đăng nhập có `noindex, nofollow` (thẻ `meta robots` hoặc header `X-Robots-Tag`) và không có trong sitemap | 100% | [app] | Chuẩn | D |
| `<title>` theo trang để phân biệt tab trình duyệt: "<Bản ghi / việc> · <Mục> · <Sản phẩm>"; phần riêng đứng trước vì tab hẹp bị cắt đuôi | — | [app] | Chuẩn | WCAG 2.4.2 · A (title riêng); D (thứ tự) |
| Title đổi theo trạng thái quan trọng: "Lỗi (2) · Tạo đơn" (→ 09 §9); số chưa đọc "(3) Hộp thư · …" tuỳ gói | — | [app] | Hoàn thiện | WAI forms · C |
| Title và ảnh xem trước không chứa dữ liệu nhạy cảm (số dư, SĐT khách) vì hiện trong lịch sử, chia sẻ màn hình, thông báo | — | [app] | Chuẩn | E |
| Link mời / link bản ghi dán vào chat chỉ hiện thẻ chung (tên sản phẩm + loại trang), không lộ dữ liệu bản ghi | — | [app] | Chuẩn | E |

## Soát nhanh

- LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,1, đo ở p75, thử với CPU chậm 4–6×.
- Ảnh: `width`/`height`, `srcset` + `sizes`, lazy dưới màn đầu, ảnh LCP `fetchpriority="high"`.
- Phông: giữ dải tiếng Việt, `swap`, preload ≤ 2 woff2, chỉ độ đậm đang dùng.
- Bundle chia theo route; thư viện nặng tải lười; 0 lỗi script.
- Danh sách ≥ 1.000 mục: phân trang hoặc ảo hoá, vẫn giữ trợ năng.
- [mkt] / [nd]: một nguồn metadata; title / description / canonical / og:url khớp; OG image URL tuyệt đối; JSON-LD không bịa.
- [app]: `noindex`; title theo trang, phần riêng đứng trước.
