# Phụ lục · Nền tảng Web hiện đại & chính sách Baseline

Mục đích: tổng hợp chính sách hỗ trợ trình duyệt theo Baseline, quy tắc fallback có trách nhiệm, cách thích ứng với framework / SSR, các bẫy trình duyệt đã kiểm chứng và bản đồ API gốc thay thế giải pháp JS nặng.
Đọc khi: chọn API CSS / HTML / JS hiện đại (top layer, Anchor Positioning, `light-dark()`, `:user-invalid`, `subgrid`, `scroll-state`, `field-sizing`, `hidden="until-found"`, `scheduler.yield()`, `setHTML()`, Passkeys, WebOTP, WebMCP), viết fallback hoặc tích hợp vào React / Vue / SSR.

Mỗi luật vẫn chỉ có **một nhà** ở chương lõi tương ứng (`03`, `04`, `05`, `06`, `07`, `09`, `10`, `15`, `16`, `thanh-phan`); phụ lục này là bản đồ nền tảng, quyết định dùng–hay–fallback và danh sách bẫy kỹ thuật dùng chung (qđ 39).

## 1. Chính sách Baseline & fallback có trách nhiệm

Dựa theo W3C WebDX Baseline (web.dev / MDN · bậc C). Không tự phỏng đoán mức hỗ trợ; ưu tiên kiểm `browserslist` của dự án (nếu có).

| Trạng thái Baseline | Cách áp dụng trong `uiux-web` | Quy tắc fallback |
|---|---|---|
| **Widely Available** (ổn định trên mọi engine ≥ 30 tháng) | Đủ điều kiện làm `Chuẩn` / `Sàn` trực tiếp (`:has()`, `subgrid`, `overscroll-behavior`, `inert`, `<dialog>.showModal()`, Popover `auto`/`manual`, `linear()`, `:user-invalid`, `color-scheme`, `dvh`/`svh`) | Không cần fallback cho trình duyệt hiện đại trừ khi dự án nhắm trình duyệt cũ rõ ràng |
| **Newly Available** (đủ engine nhưng < 30 tháng) | Dùng cho `Chuẩn` / `Hoàn thiện` (`light-dark()`, `@starting-style`, `font-size-adjust: from-font`, `scrollend`, `field-sizing: content`, View Transitions cùng trang) | Tăng cường dần (progressive enhancement): trình duyệt chưa hỗ trợ vẫn chạy đúng chức năng cốt lõi và giữ mọi luật **Sàn** |
| **Limited / Experimental** (mới có ở 1–2 engine hoặc preview) | **Chỉ `Hoàn thiện`**, không bao giờ là lối duy nhất cho luật **Sàn** (CSS Anchor Positioning, `@container scroll-state()`, `popover="hint"`, `interestfor`, `commandfor`/`command`, `appearance: base-select`, `<input switch>`, `reading-flow`, `focusgroup`, `ariaNotify()`, `setHTML()`, Speculation Rules, WebMCP) | Bọc `@supports (...)` hoặc feature-detect JS; có fallback thuần HTML/CSS hoặc polyfill **tải điều kiện** |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| **Cấm nạp polyfill vô điều kiện**: mọi polyfill phải tải lười sau feature-detect (`if (!('...' in ...)) await import('...')`), trình duyệt đã hỗ trợ tải 0 KB | 0 KB khi đã hỗ trợ | [chung] | Chuẩn | modern-web-guidance · C |
| Bọc CSS mới có thể phá bố cục / hiển thị vào `@supports (...)` — đặc biệt `@keyframes` dùng `animation-timeline` và `inset: auto; margin: 0` của Anchor Positioning | — | [chung] | Chuẩn | CSS Conditional · C |
| Khi không dùng thư viện đặt vị trí mà dùng Anchor Positioning, phải giữ vị trí fallback hợp lệ (không để popover rơi về góc `(0,0)`) | — | [chung] | Chuẩn | modern-web-guidance · C |
| Không thay đổi hành vi Sàn (trợ năng, không mất dữ liệu, tương phản) dựa trên tính năng chưa đạt Baseline Widely Available | — | [chung] | Sàn | qđ 39 · WCAG · A |

## 2. Thích ứng với Framework & SSR (React / Vue / Svelte / Next / Nuxt)

Tính năng nền tảng web hoạt động tốt nhất khi khớp vòng đời của framework:

| Vấn đề | Cách làm đúng | Tránh |
|---|---|---|
| Thuộc tính HTML mới (`popover`, `popovertarget`, `commandfor`, `command`, `closedby`, `hidden="until-found"`, `interestfor`) | Truyền thẳng qua DOM/JSX (React 19 hỗ trợ trực tiếp; React ≤ 18 dùng `ref` hoặc spread cẩn thận theo tên thường); với `hidden="until-found"` đồng bộ state mở trong sự kiện `beforematch` | Ghi đè `display: none` bằng CSS/state lên phần tử `hidden="until-found"` |
| `anchor-name` trong component lặp lại (nhiều tooltip / menu cùng màn) | Sinh tên duy nhất theo instance (`useId()` → `--anchor-${id}`), không hardcode một `anchor-name: --menu` dùng chung | Đặt cùng `anchor-name` cho mọi hàng bảng làm popover neo nhầm hàng cuối |
| CSS đóng gói (CSS Modules, Vue `<style scoped>`, Svelte) | Đặt `@layer`, `:root`, `@starting-style`, `::view-transition-*`, `@property` ở stylesheet toàn cục hoặc `:global(...)` | Bọc `@starting-style` hay `::view-transition-*` trong scoped selector khiến trình duyệt bỏ qua |
| Thao tác DOM mệnh lệnh (`dialog.showModal()`, `popover.showPopover()`, `parent.moveBefore()`, `el.setHTML()`) | Gọi qua `ref` trong effect / event handler; đặt lại `dialog.returnValue = ''` khi đóng; đồng bộ `onClose` / `onCancel` / `onToggle` về state | Mở `<dialog>` chỉ bằng thuộc tính `open` (không kích hoạt top layer, không `::backdrop`, không `inert` nền!) |
| SSR / Hydration | Giữ script chống nháy theme inline trước CSS (06 §8); feature-detect API trình duyệt (`navigator.credentials`, `document.startViewTransition`) chỉ trong effect / handler phía client | Gọi `window` / `CSS.supports` lúc render server gây lệch hydration |

## 3. Kiến trúc CSS hiện đại & ba hướng lớp phủ gốc

### Kiến trúc CSS (`03`, `06`)
- **`@layer`** (`reset, tokens, base, components, utilities`): kiểm soát tầng ưu tiên cascade tường minh, tránh chiến tranh `!important` và selector dài.
- **`@scope (.card) to (.card-content)`** (Newly/Limited): khoanh vùng style theo khoảng cách gần nhất (donut scope) cho thẻ lồng nhau hoặc vùng theme cục bộ; tránh reset toàn cục `*` nặng.
- **`:has()`** (Baseline Widely Available): style cha theo trạng thái con (`form:has(:user-invalid)`, `.field:has(input:focus-visible)`, `.card:has(input:checked)`) thay cho JS gắn class phụ. Giới hạn: không lồng `:has()` trong `:has()`, không dùng pseudo-element trong `:has()`, tránh gắn `:has()` quá rộng ở `:root` trên cây DOM biến động mạnh.
- **`:is()` / `:where()`** (Baseline Widely Available): danh sách selector tha lỗi (forgiving) cho quy tắc fallback và giảm độ đặc hiệu về 0 (`:where(...)`) ở tầng reset / thư viện.

### Chọn đúng phần tử cho 3 loại lớp phủ (`04 §4`, `thanh-phan-3 §25–30`)

| Loại lớp phủ | Nền tảng HTML gốc | Hành vi tự có | Không dùng |
|---|---|---|---|
| **Modal chặn luồng** (dialog xác nhận, form ngắn ≤ 5 trường) | `<dialog>` + `showModal()` (hoặc Invoker `command="show-modal"`) | Top layer, `::backdrop`, `inert` toàn bộ nền, vòng Tab, Esc đóng, trả focus | Tự viết `role="dialog" aria-modal` + `body { overflow: hidden }` + focus trap tay |
| **Dialog không chặn** (thanh tìm trong trang, bảng thuộc tính, khung soạn nổi) | `<dialog popover="auto\|manual">` (hoặc `<dialog>.show()`) | Top layer không chặn thao tác trang dưới; không đặt `aria-modal` | `showModal()` (chặn nhầm nội dung đang cần nhìn) |
| **Lớp phủ không phải dialog** (menu, popover lọc, tooltip, toast, drawer kiêm sidebar) | Phần tử ngữ nghĩa (`<nav>`, `<div role="region">`, `<div role="tooltip">`) + `popover="auto\|manual\|hint"` | Top layer khỏi tranh `z-index`; light-dismiss với `auto`, không đóng chồng với `manual`, gợi ý nhẹ với `hint` | Bọc sidebar/drawer bằng `<dialog>` (sidebar không phải dialog; đổi `role="dialog"` + `inert` động khi thành drawer hẹp) |

## 4. Bẫy trình duyệt thực tế (đã kiểm chứng)

Những lỗi thật của engine dễ tạo bug khó phát hiện trên bản dựng thực tế:

| Bẫy / Engine | Biểu hiện | Cách tránh chuẩn |
|---|---|---|
| **Chromium `color-mix(in oklch, …)` pha trung tính / alpha** (bug 565837690) | Pha màu với trắng, đen, xám (chroma < 0.02) hoặc `transparent` trong `in oklch` khiến hue vô hiệu bị ép về `0deg` (đỏ-hồng) → dải xám/mờ bị **ánh hồng** | Mặc định dùng **`color-mix(in oklab, …)`** cho mọi phép trộn trung tính / alpha; không dịch `L` ngây thơ trong `oklch(from …)` mà không kiểm gam màu (`do-tuong-phan.mjs`) |
| **Safari IME `Enter` xác nhận dấu** (WebKit bug 165004) | `compositionend` bắn trước `keydown` của phím `Enter` xác nhận bộ gõ (Telex/VNI/CJK) → gửi nhầm tin nhắn / form | Mọi handler `Enter` tuỳ biến bắt buộc kiểm `if (e.isComposing \|\| e.keyCode === 229) return;` (**Sàn**, `16 §10`) |
| **WebKit `scrollbar-color` animation** (bug 311752) | Đặt `transition` lên `scrollbar-color` gây nháy liên tục trên Safari | Không animate `scrollbar-color`; đảm bảo tương phản thumb ≥ 3:1 với cả rãnh lẫn nền khung (macOS overlay scrollbar có rãnh trong suốt) |
| **Firefox `transition-behavior: allow-discrete`** (bug 1882408) | Parser nhận `transition-behavior` nhưng một số bản không transition `display` đúng khi đóng top layer; đặt `allow-discrete` trong shorthand `transition:` làm trình duyệt cũ bỏ cả dòng | Luôn viết `transition-behavior: allow-discrete` ở **dòng riêng sau** shorthand `transition:`; dùng fallback `data-closing` + `getAnimations()` khi cần thoát mượt mọi trình duyệt |
| **`<meta name="color-scheme">` bị `:root` đè** | `<meta>` chỉ là gợi ý trình bày (presentational hint) nên `:root { color-scheme: light dark }` ghi đè khi người dùng đổi theme | Đồng bộ tường minh `:root[data-theme="light"] { color-scheme: light }` và `[data-theme="dark"] { color-scheme: dark }` (`06 §8`), kèm đồng bộ đa tab qua sự kiện `storage` |
| **`text-box: trim-both` trên chữ tiếng Việt** | Cắt hộp chữ về `cap alphabetic` làm dấu chồng chữ HOA (`Ế`, `Ổ`, `Ặ`) thò ra ngoài hộp dòng | **Cấm** ghép `text-box-trim` với `overflow: hidden` hoặc `padding-block < 0.25em` trên văn bản tiếng Việt (`05 §3`); chỉ an toàn cho số/KPI/Latin hoặc khi có `overflow-x: clip` + đệm rộng |
| **`clip-path` / `mask-image` cắt vòng focus** | Phần tử focus có `clip-path` / `mask` tự cắt luôn `outline` của chính nó | Vẽ vòng focus trên phần tử cha không bị cắt hoặc dùng mask với `no-clip` (`07`, `09 §6`) |
| **Sticky header đổi chiều cao gây giật cuộn** | Trình duyệt scroll-anchoring neo vào phần tử dưới header dính bị đổi cao → rung vòng lặp | Đặt `overflow-anchor: none` trên **cha trực tiếp** của header (không đặt trên `:root`), hoặc giữ nguyên chiều cao layout và co bằng `transform` (`15`, `07 §6`) |
| **Global `* { animation-duration: 0.01ms !important }`** | Làm nhiều chuyển động giật khó chịu hơn và có thể phá logic chờ `animationend` / `transitionend` | Dùng opt-in `@media (prefers-reduced-motion: no-preference)` hoặc thay có chủ đích trong `reduce`; kiểm `el.getAnimations().length === 0` thay vì chờ event mù quáng (`07 §8`) |
| **`aria-describedby` trỏ tới hộp lỗi đang ẩn** | Trình duyệt vẫn đọc nội dung phần tử bị `display: none` / `hidden` khi nó được tham chiếu bởi `aria-describedby` | Chỉ gắn ID lỗi vào `aria-describedby` **khi ô đang thực sự lỗi**; đặt sẵn `aria-invalid="false"` từ đầu để Firefox/Safari không báo lỗi trên ô `required` còn trống chưa chạm (`09 §9`) |
| **VoiceOver nuốt thông báo live region lặp lại** | Gán cùng chuỗi ("Đã chép") hai lần liên tiếp vào `role="status"` không kích hoạt đọc lại | Xen kẽ ký tự không ngắt `\u00A0` (hoặc dùng `ariaNotify()` khi hỗ trợ) để trình đọc phát lại tin trùng (`thanh-phan-4 §49`, `thanh-phan-3 §30`) |

## 5. Khả năng nền tảng bổ sung: Sanitizer, Temporal, Auth, WebMCP

| Nhóm | API / mẫu chuẩn | Mức & ghi chú |
|---|---|---|
| **Làm sạch HTML phía client** (`10 §4`) | `el.setHTML(untrusted)` / `Document.parseHTML()` (Sanitizer API, Limited) + fallback tải điều kiện `DOMPurify` (cấu hình khớp `ALLOW_ARIA_ATTR: false`, `ALLOW_DATA_ATTR: false`, `KEEP_CONTENT: false`); thêm Trusted Types CSP cho `[app]` | **Sàn**: cấm gán dữ liệu chưa tin cậy vào `innerHTML` / `dangerouslySetInnerHTML`. API gốc = `Hoàn thiện · C` |
| **Ngày / giờ không lệch múi giờ** (`05 §8`, `thanh-phan-1 §13`) | `Temporal.PlainDate` (ngày lịch, bỏ lỗi lệch 1 ngày do UTC của `Date`) và `Temporal.ZonedDateTime` (mốc thời gian đa múi giờ); dùng `Intl` / polyfill khi chưa hỗ trợ | `Hoàn thiện · C` |
| **Đăng nhập hiện đại** (`02a K11`, `09 §1`, `16`) | Passkey Conditional UI (`autocomplete="username webauthn"`); Quick Sign-In (`mediation: 'conditional'` / `uiMode: 'immediate'` kiểm `capabilities.immediateGet` — **chỉ** cho luồng trong ngữ cảnh như thanh toán/lưu, **không** dùng trên trang đăng nhập chính hay xác thực lại mức cao); WebOTP (`navigator.credentials.get({ otp })` + SMS dòng cuối `@domain #code` + `AbortController` + `form.requestSubmit()`) | `Chuẩn` (Passkey Conditional UI, 1 ô OTP) / `Hoàn thiện` (WebOTP, Quick Sign-In) · `C` |
| **WebMCP — lớp cho tác nhân AI** (Early Preview, W3C CG) | Gắn `toolname` / `tooldescription` lên `<form>` ngữ nghĩa hoặc đăng ký công cụ nguyên tử qua `navigator.modelContext` (dọn bằng `AbortSignal`) khi sản phẩm muốn hỗ trợ tác nhân AI tương tác trực tiếp trên web | `Hoàn thiện · E/C`. Lớp tăng cường trên HTML ngữ nghĩa — **không** thay UI cho người; **cấm** tự gửi hành động phá huỷ / tiền mà không có xác nhận của người dùng (`16 §1`) |

## 7. Bề mặt Web trong App (WebView checkout) & Desktop Webview (Tauri / Electron)

- **WebView thanh toán / đăng nhập & App Store 4.9 (Apple Pay)**:
  - Mọi trang web mở từ app qua `SFSafariViewController`, `ASWebAuthenticationSession`, `WKWebView`, `url_launcher`, `webview_flutter`, `expo-web-browser` đều chịu kiểm duyệt App Review như app native.
  - Bắt buộc dùng `<apple-pay-button>` (`apple-pay-sdk.js`) hoặc `-webkit-appearance: -apple-pay-button` (chỉ chỉnh các CSS custom property `--apple-pay-button-*`, không đặt nội dung bên trong hay nền riêng).
  - Mark thanh toán: dùng đúng file gốc của Apple (đánh dấu binary trong `.gitattributes` nếu repo chuẩn hoá line ending), chỉ đổi `height`, giữ khoảng thở ≥ 1/10 chiều cao, không bo góc/bóng/xoay/animation.
  - **Cấm (Sàn)**: glyph `` (`U+F8FF`), icon bộ thứ 3 (`fa-apple-pay`, `siApplepay`), viết liền hoặc dịch "Apple Pay", tuỳ chọn chỉ chữ khi ví khác có logo, ẩn/làm xám nút vì chưa chọn size/màu (chỉ ẩn khi thiết bị không hỗ trợ; thiếu tuỳ chọn thì báo sau khi bấm), nút nhỏ hơn `100×30pt` (`140×30pt` với nút có loại như Buy).
- **Desktop Webview (Tauri / Electron)**:
  - Đưa mọi lệnh (gồm cả nút trên toolbar) vào menu bar gốc của OS; tôn trọng phím tắt hệ thống, hạn chế phím tắt lạ; cửa sổ co giãn linh hoạt, không dồn thông tin cốt lõi xuống thanh đáy cửa sổ; sidebar ≤ 2 cấp và thu gọn được; cài đặt nằm trong cửa sổ Settings dưới menu ứng dụng.
  - Ưu tiên vật liệu cửa sổ gốc (`vibrancy` macOS / `backgroundMaterial` Windows ở Electron; `window-vibrancy` ở Tauri) thay vì giả lập CSS `backdrop-filter`. Lưu ý: `prefers-reduced-transparency` chỉ có trên Chromium (không chạy trên Tauri WebKit macOS/Linux → đọc cờ OS `accessibilityDisplayShouldReduceTransparency` hoặc fallback `prefers-contrast: more`).

## Soát nhanh

- Kiểm trạng thái Baseline của API mới: Widely Available dùng thẳng; Newly/Limited luôn có tăng cường dần hoặc polyfill **tải lười điều kiện**, không là lối duy nhất của luật Sàn.
- CSS mới có rủi ro (`animation-timeline`, Anchor Positioning `inset: auto`) đã bọc `@supports`?
- Trong React / Vue / SSR: `anchor-name` duy nhất theo instance (`useId()`), `@starting-style` / `::view-transition-*` không bị scoped nuốt, `<dialog>` mở bằng `showModal()` qua `ref`?
- Không dùng `color-mix(in oklch, …)` pha trung tính / alpha (dùng `in oklab`), không animate `scrollbar-color`, không `* { animation-duration: 0.01ms !important }`?
- Mọi handler `Enter` tuỳ biến có kiểm `e.isComposing || e.keyCode === 229`?
- Không gán HTML chưa làm sạch vào `innerHTML` / `dangerouslySetInnerHTML` (`setHTML()` / DOMPurify)?
- `text-box-trim` không ghép với `overflow: hidden` trên chữ tiếng Việt?
- `aria-describedby` chỉ gắn ID lỗi khi ô thực sự đang lỗi; `aria-invalid="false"` đặt sẵn trên ô `required`?
