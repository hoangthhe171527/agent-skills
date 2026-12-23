# Sơ đồ khung điện thoại

Khung 390 × 844 cuộn được, có lớp nổi và kính, dùng chung cho web trên điện thoại (`uiux-web`) và app (`uiux-app-mobile`). Là đồ nghề, **không phải bố cục**: màn nào cần kính, thanh nào, thứ tự khối do việc chính và sản phẩm quyết định. Không cần mở `khung-may.html`, `app.css`.

Dùng khi màn có thanh nổi, thanh dính, kính, tấm trượt, hoặc cần thấy màn lúc cuộn. Web nhiều khổ thì vẫn là khung thường (`so-do-kit.md`).

## Ghép

`node <uiux-web>/scripts/dung-artifact.mjs man.html --ra=out/man.html --may=app --goi=<file.css>` · web: `--may=web`

- Gói màu app: ghi đè tên trong `:root` và `:root[data-theme="dark"]`: `--canvas --card --sheet --fill --ink --muted --sep --field-edge --accent --accent-fill --on-accent --font`. Gói màu web: như `so-do-kit.md`.
- Trang mới: hai máy Sáng và Tối. Có `cu`: hai máy đang chạy | đề xuất.
- Xong chạy các lệnh nó in ra (đo màu, chụp 390 + 320, đo kính), xem ảnh rồi mới gửi. Bàn phím: `chup-do/ban-phim.mjs "<file>?sach=1" --kho 390`.
- Chụp cảnh khác: đổi địa chỉ, không cần viết script: `?sach=1&state=loading|empty|error|denied`, `&y=300` đã cuộn, `&chu=2` chữ 200% (web: thanh nổi cũng phóng, nhãn không được đè nhau: cho cuộn ngang hoặc xuống dòng), `&tam=loc` mở tấm, `&dac=1` giảm trong suốt, `&theme=dark`.

## File thân màn

```html
<!-- man: Tên màn | muc: Mới | bo-cuc: việc chính → khối đứng đầu, vì sao -->
<template id="css">/* lớp riêng, có tiền tố .hn- */</template>
<template id="chot"><li>≤ 3 câu</li></template>
<template id="js">/* tuỳ chọn, chạy cho từng máy: m = máy, $ = m.querySelector; vd $('.hn-x').onclick = … */</template>
<template id="moi">
  <div class="noi tren">nút, thanh nổi trên</div>
  <div class="noi duoi"><nav class="hn-tab kinh" aria-label="Chính">…</nav><button class="kinh" aria-label="Tìm">{{search}}</button></div>
  <div class="tam" data-tam="loc"><section role="dialog" aria-label="Lọc">… <button data-dong>Xong</button></section></div>
  <div class="st-ready">…</div><div class="st-loading"></div><div class="st-empty"></div><div class="st-error"></div><div class="st-denied"></div>
</template>
```

Màn đang có thêm `cu` và `giu` như `so-do-kit.md`; thành phần và icon cũng lấy ở đó.

| Cần | Dùng |
|---|---|
| Logo | `<span class="logo"></span>`, ghép với `--logo=logo.svg` |
| Kiểu theo trạng thái | `[data-state="empty"] .hn-x` (nằm ở thẻ `html`); theo Sáng / Tối: `[data-theme="dark"] .hn-x` |
| Khối sát mép màn | `tran` (lề ngang mặc định 16) |
| Chừa chỗ cuối trang, mép mờ | trong css: `.mh { --day: 116px; --mep-tren: 84px; --mep-duoi: 72px }` |
| Thanh đổi hình khi cuộn | `.mh[data-cuon] …` đã rời đầu trang · `.mh[data-xuong] …` đang cuộn xuống (thu gọn), cuộn lên tự bỏ |
| Màn hẹp | `@container man (max-width: 359px)` |
| Mở tấm | nút `data-mo="loc"` |

## Kính

1. Chỉ đặt lớp `kinh` lên thanh, nút nổi (`noi` hoặc thanh dính). Thẻ, số, biểu đồ, danh sách nền đặc. Không lồng kính.
2. Chữ, icon trên kính cùng màu `ink`. Mục đang chọn có ≥ 2 dấu hiệu không phải màu chữ (icon đặc + chữ đậm); có viên nền hay không theo gói. Muốn nhấn thì tô nền **một** nút.
3. Kính đẹp hay hỏng nằm ở lúc cuộn: chạy `do-kinh.mjs`, chữ ≥ 4.5:1 ở mọi vị trí. Trượt → tăng `--kinh-nen` từng 4%, trần 65%.

Khung lo sẵn viền sáng, giảm trong suốt, tương phản cao. Kính bẻ cong nền ở viền chỉ Chrome, Edge vẽ được; iPhone thấy lớp mờ (`?thau=0` để xem như iPhone) → ghi vào báo cáo. App lên code dùng kính của hệ điều hành, không chép CSS này.
