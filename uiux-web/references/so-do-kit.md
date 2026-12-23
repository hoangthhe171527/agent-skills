# Sơ đồ kit artifact

Kit là đồ nghề (thành phần, khung so sánh, máy bắt lỗi), **không phải bố cục**. Bố cục do luật và sản phẩm quyết định. Không cần đọc `kit.css`, `khung.html`, `dung-artifact.mjs`.

Điện thoại có thanh nổi, kính, tấm trượt: đọc `--them="so-do-may:*;06:8c"`, ghép `--may=web`.

## Chọn bố cục trước khi viết

1. **Việc chính**: ai mở màn này, để làm hay biết điều gì trong 5 giây đầu. Khối trả lời điều đó đứng đầu và lớn nhất.
2. **Khối cần có**: lấy dàn khuôn K làm danh sách gợi ý, chỉ giữ khối phục vụ việc chính, xếp theo thứ tự người dùng làm việc. Dữ liệu quyết định hình: so sánh nhiều cột → bảng; theo giờ → lịch, dòng thời gian; việc phải xử lý → hàng đợi; có ảnh → lưới.
3. **Chất riêng của sản phẩm**: vỏ, kiểu tab, mật độ, bo, viền hay bóng lấy từ `DESIGN.md`, màn đang chạy và thư viện thành phần của dự án. Khác kit thì viết đè lớp trong file gói (`.panel { border: 0; box-shadow: var(--elev-2) }`).
4. Ghi một câu vào ô `bo-cuc:`: việc chính → khối đứng đầu → vì sao. Câu đó dán sang sản phẩm khác vẫn đúng → chọn lại từ bước 1.

## File thân màn

```html
<!-- man: Tên màn | muc: Nặng | nguon: file code đã đọc | bo-cuc: việc chính → khối đứng đầu, vì sao -->
<template id="css">/* lớp riêng, tên có tiền tố để không trùng bảng dưới (.hn-so); chỉ dùng token var(--…) */</template>
<template id="cu"><!-- màn đang chạy, vẽ trung thực từ code; trang mới: bỏ cả cu và giu --></template>
<template id="giu"><li>điểm bản cũ phải giữ</li><!-- đúng 3; gắn data-giu="1" "2" "3" lên chỗ tương ứng trong moi --></template>
<template id="chot"><li>một quyết định mỗi câu, ≤ 3 câu</li></template>
<template id="moi"><!-- vỏ của sản phẩm rồi tới 5 trạng thái; khối mới gắn data-them -->
  <div class="st-ready"></div><div class="st-loading"></div><div class="st-empty"></div><div class="st-error"></div><div class="st-denied"></div>
</template>
```

Ghép: `node scripts/dung-artifact.mjs man.html --ra=out/man.html --goi=<file.css>` (`--logo=logo.svg`; tên gói có sẵn: file trong `templates/kit/goi/`). Chưa có gói: chép `templates/kit/goi/_mau.css`, thay màu theo `DESIGN.md`, thêm `@import` phông ở dòng đầu; dự án chưa có chế độ tối thì xoá khối dark. In `LỖI` là chưa ghi file. Xong chạy các lệnh nó in ra, xem ảnh, rồi mới gửi.

## Lớp có sẵn (dùng khối nào cần)

| Vùng | Lớp |
|---|---|
| Vỏ | `app` › (`side`: `brand` `logo` `nav` `ng`) + `main` › (`top`: `crumb` `ham`) + `body`. Menu ngang: bỏ `side`, đặt `brand` + `nav` trong `top`. Không vỏ: chỉ `body` |
| Đầu trang | `phead` (h1 + `dem`, `sp` đẩy phải, `nhom` cụm nút) · `tabs` gạch chân · `seg` chuyển đoạn · `strip` dải số, mấy ô cũng được (`button` khi bấm để lọc) |
| Lọc | `loc` › `seg` + `cum` › `tim` + `btn` + `details.pop` · `chips` › `chip` |
| Khung | `panel` (`kin` khi chứa bảng) › `ph` · `pb` · `pf` · `chan` nút · `cot` chia cột bằng `style="--cot: 2fr 1fr"` · `xep` xếp dọc |
| Bảng, danh sách | `tbw` › `tb` (`co-the` + `ul.ds.cards` = thành thẻ ở 390) · `num` canh phải · `ngay` · `ds` › `g` chữ + `p` cột phải · `ds dong` |
| Bản ghi | `ten` thẻ định danh · `av` (`to` `be`) · `hs` hồ sơ `dl` · `tien` › `i style="--v:40%"` |
| Form | `f` nhãn + `o-nhap` + `err` · `luoi2` · `tong` › `cuoi` |
| Số liệu | `lon` số lớn · `bon` số phụ · `so` ô đếm (`loi` `cho`) · `bd` SVG: `cot1` `duong` `dut` `muc` · `chu-giai` · `details.xem` bảng số |
| Nhãn, nút | `btn` (`pri` `nho` `o` vuông `tron` không viền `xoa`) · `lk` · `tag` (`ok` `cho` `loi` `tin`) · chữ `phu` `mo` `tot` `xau` `canh` |
| Trạng thái | `msg` (`loi`) › `ic` · `sk` (`cao`, `--w:60%`) |
| Hỏi trước khi xoá | nút mở `popovertarget="xoa"` · `<div class="hoi" id="xoa" popover role="dialog" aria-labelledby="xoa-h">` › `h2` tên bản ghi · `p` hệ quả · `chan` › `btn` "Giữ lại" + `btn xoa` (cả hai `popovertargetaction="hide"`) |
| Khổ hẹp | `an-hep` ẩn · `chi-hep` chỉ hiện ở tab hẹp ("Thêm") |

Icon `{{ten}}`: plus search filter more menu right left down up x check minus bell home user users box file cart truck wallet chart gear inbox shield calendar clock phone mail chat pin edit trash copy download upload columns print link alert info lock retry eye star tag book play logout. Biểu đồ `bd`: `viewBox` rộng 720, chữ tự phóng 26 ở 390 nên chừa 30 trên, 36 dưới, ≤ 4 nhãn trục.
