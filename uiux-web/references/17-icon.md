# 17 — Icon: chọn bộ, quy chuẩn, trợ năng

Mục đích: một bộ icon cho cả sản phẩm, cùng nét / cỡ / phong cách, đọc được với mọi người và mọi theme.
Đọc khi: dự án mới chưa chọn bộ icon, thêm icon vào màn, trộn bộ / emoji, nút chỉ có icon, tab / mục đang chọn, nâng Lucide lên 1.x, cần tên icon cho một khái niệm nghiệp vụ (→ `icon-nghiep-vu.md`).

Quyết định bộ icon là của gói (13 §Quyết định, dòng "Bộ icon"). Nút icon (cỡ, tooltip) → `thanh-phan.md` §Icon button. Tên truy cập chung → 09. Màu icon trạng thái → 06 §3.

## 1. Chọn một bộ

| Bộ (bản kiểm 27/11/2026) | Phong cách | Lưới · nét | Biến thể | Số icon | Giấy phép | Hợp |
|---|---|---|---|---|---|---|
| **Lucide** 1.82 | nét, đầu / góc tròn | 24 · **2px** (đổi được) | chỉ outline | ≈ 2.100 | **ISC** (phần gốc Feather: MIT) | web React / shadcn, Vue, Svelte; Flutter (gói cộng đồng) |
| **Material Symbols** | Outlined / Rounded / Sharp | 24 (opsz 20–48) · wght 100–700 | **FILL 0–1**, GRAD −25…200, opsz | ≈ 4.300 | **Apache 2.0** | gói theo Material, Android, Flutter; web font subset |
| **Phosphor** 2.1 | nét tròn | 256 (≈ 1.5px ở 24) | 6 weight: Thin · Light · Regular · Bold · **Fill** · Duotone | 1.512 × 6 | **MIT** | cần outline + filled cùng bộ (web + app) |
| **Tabler** 3.53 | nét | 24 · **2px** | outline 5.509 + filled 1.054 | 6.563 | **MIT** | nhiều khái niệm hiếm (kỹ thuật, ngành) |
| **Font Awesome Free** 7.3 | khối đặc / viền | font 512 | Solid, Regular (ít), **Brands** | giới hạn ở bản Free | icon **CC BY 4.0** (phải ghi công), font OFL, mã MIT | logo thương hiệu (Brands); tránh làm icon UI chính |
| **Carbon** 11.92 | hình mảnh, góc vuông | 32 (vẽ ở 16 / 20 / 24 / 32) | một kiểu | bộ IBM | **Apache 2.0** | [app] dày, giao diện kiểu IBM |

SF Symbols: chỉ dùng trong app trên nền tảng Apple (giấy phép) — **không dùng trên web**, không làm logo (→ `uiux-app-mobile` 18).

**Mặc định đề xuất cho web**: dự án đã có bộ → giữ bộ đó. Chưa có → **Lucide** (ISC, đi cùng shadcn, tree-shake theo từng icon). Cần filled thật cho tab / mục đang chọn, hoặc web và app chung một bộ → Phosphor hoặc Material Symbols Rounded.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Một bộ icon cho cả sản phẩm; icon cùng cấp (một thanh, một danh sách, một lưới ứng dụng) cùng bộ, cùng phong cách, cùng nét, cùng cỡ | 1 bộ | [chung] | Chuẩn | HIG Icons + Lucide · C |
| Chọn bộ theo giấy phép dùng thương mại; FA Free phải ghi công (CC BY); không lấy SF Symbols cho web | — | [chung] | Sàn | giấy phép từng bộ · A |
| Ghi vào `DESIGN.md`: tên bộ + phiên bản + bảng khái niệm → tên icon của sản phẩm | — | [chung] | Chuẩn | E |
| Thiếu một khái niệm trong bộ → vẽ thêm đúng lưới / nét của bộ, không mượn bộ khác | — | [chung] | Chuẩn | HIG Icons · C |
| Chỉ nạp icon đang dùng (import từng icon; web font: subset `icon_names`) — không tải cả bộ | — | [chung] | Chuẩn | Google Fonts Material Symbols (295 KB → 1.7 KB) · C |
| Không emoji làm icon giao diện; không PNG cho icon giao diện (SVG / font vector) | — | [chung] | Chuẩn | HIG · C |

## 2. Quy chuẩn kỹ thuật

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Lưới vuông 24, vùng an toàn ≥ 1px mỗi mép; bo góc 2px cho hình ≥ 8px; khe giữa hai nét ≥ 2px (khi tự vẽ) | 24 · 1 · 2 | [chung] | Chuẩn | Lucide · C |
| Nét một độ dày cho cả bộ, trong khoảng 1.5–2 ở cỡ 24; khớp độ đậm chữ kề (nét 2 với chữ 500–600, nét 1.5 với chữ 400) | 1.5–2 | [chung] | Chuẩn | Lucide + Phosphor + HIG · D |
| Phóng icon nét mà giữ độ dày nét (Lucide `absoluteStrokeWidth`, Material `opsz` = cỡ hiển thị) | — | [chung] | Hoàn thiện | Lucide + Material Symbols · E |
| Cỡ: `icon-sm` 16 (trong nút / ô bảng / chữ 14) · `icon-md` 20 (chữ 16, thanh công cụ, menu) · `icon-lg` 24 (thanh trên, đứng một mình); 32 / 48 chỉ cho trạng thái trống, ô ứng dụng | 16 · 20 · 24 | [chung] | Chuẩn | Carbon + M3 · D |
| Một vị trí một cỡ trong cả sản phẩm; không đổi tỉ lệ icon–chữ giữa các màn | — | [chung] | Chuẩn | Carbon · C |
| Căn **giữa theo chiều dọc** với dòng chữ (flex `align-items: center`), không căn baseline; khe icon–chữ `space-4`–`space-8` | 4–8 | [chung] | Chuẩn | Carbon · C |
| Căn quang học: icon lệch tâm (play, download, mũi tên) chỉnh vào tâm thị giác, đệm nằm trong asset | — | [chung] | Hoàn thiện | HIG + Lucide · D |
| Màu icon = `currentColor` (kế thừa màu chữ cạnh nó); trạng thái (hover, chọn) đổi trên nút / nền chứa icon, không đổi riêng icon | — | [chung] | Chuẩn | Carbon + Atlassian · D |
| **Outline = mặc định; filled = đang chọn** (tab, mục điều hướng, nút bật). Bộ không có filled (Lucide): đang chọn bằng nền chỉ báo + chữ đậm, hoặc nét 2 → 2.5, hoặc `fill="currentColor"` cho hình kín | — | [chung] | Chuẩn | HIG SF Symbols + Material FILL · D |
| Material Symbols: `opsz` = cỡ hiển thị; `GRAD −25` cho icon sáng trên nền tối; web font kèm `display=block` (tránh nháy chữ ligature) | — | [chung] | Hoàn thiện | Google Fonts Material Symbols · C |

```tsx
// ví dụ — Lucide React
<Button><Plus aria-hidden className="size-4" />Thêm đơn</Button>          {/* icon trang trí, chữ mang tên */}
<Button variant="ghost" size="icon" aria-label="Xoá đơn #1024">            {/* nút chỉ icon: tên = hành động */}
  <Trash aria-hidden className="size-4" />
</Button>
```

## 3. Trợ năng

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Icon mang nghĩa (trạng thái, nút chỉ icon, chỉ báo) đạt tương phản với nền kề | sàn 3:1 · khuyên 4.5:1 | [chung] | Sàn (3:1) / Chuẩn (4.5:1) | WCAG 1.4.11 · A; Carbon · C |
| Nút chỉ có icon có tên truy cập tả **hành động** + đối tượng (`aria-label="Xoá đơn #1024"`), không tả hình ("thùng rác") | — | [chung] | Sàn | WCAG 1.1.1, 4.1.2 · A |
| Icon trang trí cạnh chữ: `aria-hidden="true"`, không tên, không `title` | — | [chung] | Sàn | WCAG 1.1.1 · A |
| Icon đứng một mình chỉ cho việc **quen** (đóng, tìm, thêm, sửa, xoá, menu, thêm tuỳ chọn); việc hiếm / mơ hồ: icon + chữ hoặc chỉ chữ | — | [chung] | Chuẩn | NN/g icon usability · B; HIG · C |
| Điều hướng chính luôn có nhãn chữ cạnh icon (rail thu gọn: tooltip + `aria-label`) | — | [chung] | Chuẩn | NN/g · B; → 01 |
| Nút icon có tooltip hiện cả khi focus bàn phím, đóng được bằng Esc | — | [chung] | Chuẩn | WCAG 1.4.13 · A; Carbon · C |
| Vùng bấm theo qđ 1 dù icon 16–20 (bọc đệm `control-sm` / `target-min`) | 24 · 44 | [chung] | Sàn | WCAG 2.5.8 · A; → 04 |
| Trạng thái không chỉ bằng đổi màu icon: kèm chữ, đổi hình (outline → filled, ✓) hoặc vị trí | — | [chung] | Sàn | WCAG 1.4.1 · A |
| `forced-colors`: icon theo `currentColor`, không cần màu để hiểu (→ 06 §8b) | — | [chung] | Chuẩn | MDN forced-colors · C |
| Icon có hướng (mũi tên tiến / lùi, gửi, thụt lề) lật khi `dir="rtl"`; chữ trong icon phải dịch được | — | [chung] | Hoàn thiện | HIG · C |

## 4. Lucide 1.x đổi tên

Lucide 1.0 đổi tên một số icon; **tên cũ vẫn chạy như alias** (cùng hình). Dự án đang dùng `lucide-react` 0.x giữ tên cũ; viết mới trên 1.x dùng tên chính.

| Tên cũ (0.x) | Tên chính (1.x) |
|---|---|
| `trash-2` | `trash` |
| `triangle-alert` | `triangle-exclamation-point` |
| `circle-alert` | `circle-exclamation-point` |
| `building-2` | `building-complex` |
| `history` | `rotate-ccw-clock` |
| `fingerprint` | `fingerprint-pattern` |
| `smile` | `face-slightly-smiling` |

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| Lucide ≥ 1.0: viết tên chính; tên cũ để nguyên ở code cũ, không đổi hàng loạt chỉ vì tên | — | [chung] | Hoàn thiện | lucide-static 1.82.0 · E |
| Một dự án một phiên bản Lucide (không trộn 0.x và 1.x giữa các gói) | 1 | [chung] | Chuẩn | E |

## 5. Icon theo nghiệp vụ

Bảng 13 nhóm (chung, người dùng, LMS, ERP, kho / POS, ecom, CRM, fintech, đặt chỗ, y tế, nhân sự, dự án, giao tiếp) với tên Lucide + Material Symbols đã kiểm → `icon-nghiep-vu.md`.

| Luật | Số | Nhánh | Mức | Căn cứ |
|---|---|---|---|---|
| **Một khái niệm một icon** trong cả sản phẩm ("Nhật ký" không lúc đồng hồ lúc mũi tên vòng) | — | [chung] | Chuẩn | HIG Icons · C |
| **Một icon một khái niệm** trong một màn (không dùng `users` vừa cho "nhóm" vừa cho "số khách") | — | [chung] | Chuẩn | E |
| Web và app cùng sản phẩm dùng cùng ánh xạ khái niệm → icon (khác bộ thì cùng ẩn dụ) | — | [chung] | Chuẩn | E |

## Soát nhanh

- Một bộ, một phiên bản, ghi trong `DESIGN.md` kèm bảng khái niệm → tên; giấy phép đã kiểm.
- Cỡ 16 / 20 / 24 theo vị trí; nét 1.5–2 đều; căn giữa dọc với chữ.
- `currentColor`; outline mặc định, filled (hoặc chỉ báo) = đang chọn.
- Nút chỉ icon có `aria-label` tả hành động; icon trang trí `aria-hidden`.
- Icon mang nghĩa ≥ 3:1 (khuyên 4.5:1); trạng thái không chỉ bằng màu icon.
- Việc hiếm có chữ; điều hướng chính có nhãn.
- Không emoji, không PNG, không trộn bộ; không SF Symbols trên web.
- Lucide 1.x: tên chính mới; tên cũ là alias.
