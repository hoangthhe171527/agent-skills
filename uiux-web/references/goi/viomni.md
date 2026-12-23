# Gói thương hiệu Viomni (web `omni-flow`)

Mục đích: gói mẫu theo khung `13` — giá trị thật đang chạy trong code web Viomni; dùng khi làm giao diện `omni-flow`, và làm ví dụ điền gói cho dự án khác.
Đọc khi: mọi việc giao diện ở `D:\_omnicrm\omni-flow`. App điện thoại (`omni-flow-app`) **không** dùng gói này → `uiux-app-mobile` (gói Viomni: `goi/viomni/GOI.md`) (app đã đổi sang xanh khác và tối đen trung tính; web giữ màu cũ theo lời người dùng: "web thì cứ để vậy").

Nguồn (đọc 2026-11-27, `omni-flow` nhánh `main` @ `eca53fe`): `D:\_omnicrm\DESIGN.md` · `omni-flow/components.json` · `omni-flow/src/styles.css` · `src/components/ui/button.tsx`, `input.tsx`, `table.tsx`, `skeleton.tsx`, `sonner.tsx` · `src/routes/_app.tsx` · `src/components/app/Topbar.tsx`. Code thắng `DESIGN.md` khi lệch; lệch chưa chốt ghi ở §Cần chốt.

## Nền kỹ thuật

- shadcn/ui `new-york`, `baseColor: slate`, CSS variables, Tailwind v4 (`@theme inline`), icon `lucide`, alias `@/components/ui`.
- Dòng 1 `styles.css`: `@layer reset, theme, base, astryx-base, astryx-theme, components, utilities;` (Astryx 0.7.16) — giữ nguyên thứ tự khi thêm CSS.
- Màu khai báo bằng `oklch()` kèm hex trong comment; `src/lib/design-tokens.test.ts` tự đo tương phản → đổi màu phải qua test này.
- Chế độ tối: lớp `.dark` (`@custom-variant dark`).

## Ánh xạ token lõi → biến Viomni

| Token lõi | Biến Viomni | Sáng | Tối |
|---|---|---|---|
| `bg` | `--background` | `#F5F7FA` | `#0B1422` |
| `surface-1` | `--card` / `--surface` | `#FFFFFF` | `#121E30` |
| `surface-2` | `--popover` | `#FFFFFF` | `#16233A` |
| `surface-3` / nền phụ | `--muted` = `--secondary` | `#EEF1F5` | `#1A2740` |
| `ink` | `--foreground` | `#0B1A33` | `#E8EDF4` |
| chữ phụ đậm | `--secondary-foreground` | `#3A4760` | `#C9D3E0` |
| `ink-muted` | `--muted-foreground` | `#56637A` (5.35:1 trên muted) | `#9AA8BD` (6.19:1) |
| `line` | `--border` | `#E3E8EF` | trắng 10% |
| `line-strong` (viền ô nhập, 3:1) | `--input` | `#8592A6` (3.15:1 trên trắng) | `#5F6F8A` (3.29:1 trên card) |
| viền nút phụ | `--border-strong` | `#C9D2DE` | trắng 14% |
| `action` | `--primary` | `#0159DB` · oklch(.508 .212 260.5) | `#5AAEFF` · oklch(.735 .145 250) |
| `action-ink` | `--primary-foreground` | `#FFFFFF` (6.08:1) | `#0A1931` (7.46:1) |
| `action-hover` | `--primary-hover` | `#0545B6` | `#74BDFF` |
| chữ liên kết | `--accent-ink` | `#0159DB` | `#5AAEFF` (7.12:1 trên card) |
| `selected` (hover / mục chọn danh sách) | `--accent` | `#EEF1F5` + chữ mực | `#202E47` |
| `selected` (hàng bảng) | `--primary-soft` | primary 8% | primary 14% |
| `selected` (menu bên) | `--sidebar-active` | mực 5.5% + viền mảnh + bóng 1px, chữ mực | trắng 8% + viền, chữ trắng |
| `focus` | `--ring` | = primary | = primary |
| `danger` · `-tint` · `-ink` | `--destructive` · `--danger-soft` · `--danger-ink` | `#C8322A` (5.32:1) · `#FDECEA` · `#A32720` | `#F0625A` · 16% · `#FF8A80` |
| `success` · `-tint` · `-ink` | `--success` · `--success-soft` · `--success-ink` | `#008650` (4.75:1) · `#E3F9EE` · `#065F3C` | `#41DA9D` · 14% · `#41DA9D` |
| `warning` · `-tint` · `-ink` | `--warning` · `--warning-soft` · `--warning-ink` | `#E0A100` (chỉ nền / đồ hoạ) · `#FFF4D6` · `#7A4F00` | `#FFC43D` · 14% · `#FFC43D` |
| `info` · `-tint` · `-ink` | `--info` · `--info-soft` · `--info-ink` | = primary · `#E6F0FF` · `#0147B3` | = primary · 16% · `#74BDFF` |
| trung tính tint / ink | `--neutral-soft` · `--neutral-ink` | `#EEF1F5` · `#3A4760` | `#1A2740` · `#C9D3E0` |
| `data-1…5` | `--chart-1…5` | `#0159DB` `#EB6834` `#009C90` `#EDA100` `#5B4BC4` | `#3987E5` `#D95926` `#0FA89C` `#C98500` `#8A7CF0` |
| cột "đứng yên" | `--chart-idle` | `#BFD6F8` | `#1B3B6F` |
| `elev-2` (menu, popover) | `--shadow-pop` | `0 1px 2px` + `0 8px 24px` mực 6–8% | `0 12px 32px -8px` đen 55% |
| `elev-3` (modal) | `--shadow-modal` | `0 24px 64px -12px` mực 24% | đen 65% |
| `elev-1` (thẻ) | `--shadow-soft` | `none` — thẻ phẳng có viền | `none` |

Màu thương hiệu cố định (không đổi theo theme): `--ink #0B1A33` · `--orbit #2DABFF` (quỹ đạo, đồ hoạ) · `--sun #FFC43D` + `--sun-foreground #0B1A33` (chưa đọc). Tông phân loại màn `/apps`: `--app-tone-{blue,red,orange,violet,teal,neutral}-{bg,fg,bd}` (khớp `OmniFeatureTones` của app). `--violet-soft/-ink` cho nhãn tím.

## 12 quyết định

| # | Quyết định | Viomni web | Nguồn |
|---|---|---|---|
| 1 | Phông | Ngăn xếp `"Be Vietnam Pro", "Inter Variable", "Inter", "Segoe UI", Roboto, system-ui`; **chỉ Inter Variable được nạp** (`@fontsource-variable/inter/opsz.css`, có subset `vietnamese`, trục cỡ quang học). Độ đậm tối đa **600** (ép `--font-weight-bold/extrabold/black: 600`). Thân 14/20; `tabular-nums` chỉ ở bảng, tiền, ngày, đếm, `<time>` | styles.css:96–104, 412–444; main.tsx |
| — | Thang chữ | h1 trang 20/28 600 −0.01em · tiêu đề khối 16/24 600 · tiêu đề thẻ 14/20 600 · thân 14/20 400–500 · phụ 13/18 · nhãn / đầu cột 12/16 500–600 · số KPI 20/28 600 tabular · nhóm sidebar 11/16 600 +0.06em IN HOA | styles.css:401–410 |
| 2 | Bảng màu | Bảng trên. Chiến lược: **Kiềm chế** — trắng + xanh sapphire, xanh chỉ ở nút chính / liên kết / focus / series chính; mục đang chọn ở menu và danh sách là **xám + chữ mực**, không tô xanh | styles.css:120–259 |
| 3 | Mật độ | **Chuẩn**: control 36, hàng bảng ≈ 40 (ô `py-2.5` + dòng 20), đầu cột 36 | input / table / button.tsx |
| 4 | Bo góc | `--radius` 8 → `radius-s` 4 (chip, mục menu) · `radius-m` 6 (nút, ô nhập) · `radius-l` 8 (thẻ) · 12 (hộp thoại, sheet: `rounded-2xl`); `rounded-xl` bị ép = 8 | styles.css:9–17, 127 |
| 5 | Kiểu nút | **Chính: tô đặc** `bg-primary`, chữ trắng 600, bóng `shadow-sm shadow-primary/20` → hover `shadow-md shadow-primary/25`, nhấn `scale(.98)`. **Phụ (`outline`)**: viền xám `--border-strong`, nền card, chữ mực. `secondary` nền xám, `ghost`, `link` xanh gạch chân khi hover. Tắt: nền `--muted` + chữ muted. `isLoading` khoá rộng + `aria-busy`; mặc định `type="button"`. Nút icon `IconButton` bắt buộc `aria-label`, 36 (40 khi `pointer: coarse`), tooltip 250 ms | button.tsx |
| 6 | Cỡ control | **36** (`h-9`); sm 32 (chữ 13px), lg 40; ô nhập `h-9`, viền `--input`, focus đổi viền `--ring` + vòng 3px ring 20% | button.tsx; input.tsx |
| 7 | Toast | **trên-phải**, `richColors` (sonner); nền card, viền, `shadow-lg`; nút hành động nền primary | _app.tsx:65; sonner.tsx |
| 8 | Huy hiệu chuông | **Chấm** 10px vàng `--sun`, viền 2px màu card + vòng 1px `--warning-ink` (giữ 3:1 trên trắng); không số. Chuông mở popover bảng thông báo (w 320). Menu bên: **viên đếm số** nền `--sidebar-badge` (vàng nhạt) chữ `--sidebar-badge-foreground`; cột icon khi thu: chấm `--sidebar-dot` | Topbar.tsx:286–302; styles.css:186–191 |
| 9 | Sọc bảng | **Tắt** — kẻ ngang `border-border/60`, hover `--row-hover` (mực 3.5% / trắng 4.5%), chọn `--primary-soft`; đầu cột dính `h-9`, nền muted 45%, 12 semibold chữ muted | table.tsx:54–85 |
| 10 | Nền tối | **Có ánh navy**: nền `#0B1422`, card `#121E30`, popover `#16233A`, sidebar `#0D1626` (lệch mặc định lõi "trung tính" — xem §Cần chốt) | styles.css:290–399 |
| 11 | Shimmer | **Không** — `Skeleton` = `animate-pulse` nền primary 10% | skeleton.tsx |
| 12 | Dấu ấn | **Vàng mặt trời `--sun` cho "chưa đọc"** (chấm chuông, viên đếm hộp thư có vòng sáng lan `count-pulse` 2.2 s) — vàng luôn đi với chữ mực, không làm chữ trên nền trắng | styles.css:105–117, 199–202 |

**Ghi kèm**

| Mục | Viomni |
|---|---|
| Icon | Lucide (`components.json`); cỡ trong nút 16 |
| Logo | V-Orbit: `omni-flow/src/assets/brand/omni-mark.svg`, `public/favicon.svg`, `BrandMark.tsx`; dải `#00A8FF → #0159DB → #002B80`; chữ "Viomni" `#0B1A33` + `#0159DB` |
| Giọng | Tiếng Việt, ít chữ, không lặp tên màn, tiền đủ số |
| Vỏ | Sidebar sáng nền `#FAFBFC` tách nhẹ khỏi card; topbar cao 48, `bg-card/85 backdrop-blur-md`, viền dưới; không ô "Tìm màn" (Ctrl+K vẫn mở bảng lệnh) |
| Chuyển động | `--dur-instant` 120 · `--dur-fast` 150 · `--dur-base` 200 · `--dur-slow` 320; `--ease-orbit cubic-bezier(.2,.8,.2,1)`; sidebar thu / mở 200 ms; `prefers-reduced-motion` tắt toàn cục |
| Focus dự phòng | `outline: 2px solid var(--primary)`, offset 2 cho `a`, `button`, `[role=button]`, `[tabindex]` |
| Thanh cuộn | 6px, ngón muted 35% → 55% khi hover |
| Ngoại lệ khu vực | Hộp thư `.chat-c`: bong bóng gửi ghim `#026FD7` (tối `#4390EE`) kiểu Zalo, không theo `--primary` (người dùng dặn "chỉ đổi style không đụng UI/UX" Inbox); `.inbox-c` dùng primary cho vạch hội thoại đang mở |

## Chỗ code lệch lõi (ghi để sửa dần, không tự sửa ngoài việc được giao)

| Lệch | Lõi | Ghi chú |
|---|---|---|
| Phông đầu ngăn xếp "Be Vietnam Pro" không được nạp → máy có cài thì hiện Be Vietnam Pro, không thì Inter | phông nhất quán (`05`) | Hiển thị khác nhau giữa máy; chọn một (→ §Cần chốt 5) |
| Nút `sm` dùng `text-[13px]` | chỉ token (`kiem-token.cjs` sẽ bắt) | thêm bậc 13 vào thang hoặc dùng `text-xs` / `text-sm` |
| Nút tắt dùng `disabled` + `pointer-events-none` | "chưa đủ điều kiện" dùng `aria-disabled` để còn lý do (qđ 4) | không quyền thì ẩn |
| Bóng màu primary trên nút chính | — (lõi web chưa cấm; mobile cấm bóng màu nhấn) | xem `15` |
| `count-pulse` lặp vô hạn | vòng lặp dừng khi ra khỏi màn (qđ 24) | giảm chuyển động đã tắt toàn cục |
| Topbar kính `backdrop-blur-md` | kính chỉ ở lớp nổi; người dùng ưa "càng ít kính càng tốt" | không chặn |
| `--dur-instant` 120, `--dur-slow` 320 | `token.md`: 100 / 300 | lệch nhỏ, giữ nếu test ghim |
| Chỉ 5 series biểu đồ | `data-1…8` | > 5 series → gộp "Khác" hoặc bảng |

## Cần chốt (không tự quyết)

1. ~~**Kiểu nút chính web**~~ — **ĐÃ CHỐT 2026-11-27: tô đặc theo code** (`--primary`, chữ trắng); nút phụ viền xám như hiện tại. Ghi chú "web: nút viền xanh" (25/10) hết hiệu lực.
2. **Nền tối**: navy `#0B1422` (code + `DESIGN.md`) hay trung tính (mặc định lõi; app đã đổi sang đen trung tính 26/11)? Người dùng đã nói "web giữ màu cũ" — chưa rõ có gồm nền tối.
3. **Huy hiệu chuông**: chấm vàng không số (code) — giữ, hay đổi sang số / chấm đỏ cho đồng bộ app (app: chấm đỏ không số)?
4. **`DESIGN.md` lỗi thời** — đã sửa 27/11: bỏ luật `FittedBox(scaleDown)` cho tiền và màu app cũ; phần app trỏ `uiux-app-mobile/goi/viomni` (`GOI.md`, `references/he-thong.md`).
5. **Phông**: giữ Inter (đang nạp) và bỏ "Be Vietnam Pro" khỏi đầu ngăn xếp, hay nạp thật Be Vietnam Pro?

## Màn đã duyệt (tham khảo, không bắt buộc)

Người dùng 23/12/2026: "kể cả viomni cũng không nhất quyết theo màn có sẵn, theo chuẩn rule là được". Bố cục màn Viomni chọn theo luật (`so-do-kit.md` §Chọn bố cục); 4 màn ở `templates/kit/tham-khao-viomni/` chỉ để xem khi cần nhớ lại điều từng duyệt, không bắt buộc và không chép làm khuôn.

| Màn (duyệt) | Điều người dùng đã đồng ý ở màn đó |
|---|---|
| Danh sách đơn (20/12, PR #357–#360) | Tab cấp trên → đầu trang có số đếm + hành động → dải số bấm để lọc → một hàng lọc tách khỏi khung bảng, lọc phụ trong "Bộ lọc (N)" → chip → bảng phẳng |
| Chi tiết khách (21/12) | Hồ sơ xem trước, bấm "Chỉnh sửa" mới mở ô nhập; việc đang chạy ở đầu; tab một hàng, thừa thì "Thêm" |
| Tạo đơn (21/12) | Trái chọn hàng, phải là đơn đang soạn; tổng tiền và nút chính luôn thấy |
| Tổng quan (22/12) | Chỉ xem, không nút tạo; việc cần làm bên trái, kết quả so chỉ tiêu bên phải |

## Soát nhanh

- Dùng biến Viomni theo bảng ánh xạ, không hex trong component.
- Nút chính tô đặc, một nút chính mỗi vùng; phụ viền xám (đã chốt 27/11).
- Mục đang chọn: xám + chữ mực; xanh chỉ cho hành động / liên kết / focus.
- Control 36, hàng bảng ≈ 40, không sọc, đầu cột dính 36.
- Vàng `--sun` chỉ cho "chưa đọc", luôn đi với chữ mực.
- Tối: navy theo code; đổi phải qua `design-tokens.test.ts`.
- App điện thoại không dùng gói này.
