# Brief chung cho người viết chương `uiux-web` (viết cho 1.1.0; cây file cập nhật 2.0.0)

## Đọc trước (bắt buộc)
1. `nghien-cuu/_quyet-dinh-gop.md` — **ràng buộc**. Không đảo quyết định nào; thấy cần đảo → ghi vào mục "Đề xuất đảo" trong báo cáo cuối, không tự sửa.
2. Các ghi chép nguồn liên quan chương của bạn: `nghien-cuu/tl-*.md` (học liệu — ưu tiên) và `nghien-cuu/nguon-*.md` (skill cũ). Dùng grep theo số chương / từ khoá; không cần đọc hết.
3. Khuôn mẫu văn phong: `C:\Users\My laptop\.claude\skills\uiux-app-mobile\SKILL.md` và một chương của nó (vd `references/04-thanh-phan.md`, `references/16-mau.md`). Bắt chước độ cô đọng: bảng, số đo, câu ngắn, không văn giới thiệu.

## Cây file (tham chiếu chéo dùng đúng tên này)
```
uiux-web/
  SKILL.md · CHANGELOG.md
  references/
    01-dieu-huong.md        shell, sidebar, header, breadcrumb, Ctrl+K, tab, IA
    02-khuon-trang.md       mục lục khuôn K1–K22 (K-số → file) + luật chung mọi khuôn + khuôn riêng gói
    02a-khuon-app.md        K1–K12, K19–K22 [app] (K6, K11, K12 dùng cả [mkt])
    02b-khuon-mkt-nd.md     K13–K16, K18 [mkt] + K17 [nd]
    03-bo-cuc.md            lưới, khoảng cách, responsive, mật độ
    04-thanh-phan.md        nguyên tắc + bảng tóm thành phần
    thanh-phan.md           mục lục 66 thẻ (tên → file + §); chương khác trỏ "thanh-phan §<Tên>"
    thanh-phan-1-hanh-dong-nhap-lieu.md          thẻ 1–17, 59
    thanh-phan-2-du-lieu-so-lieu.md              thẻ 18–20, 40–43, 60–61
    thanh-phan-3-dieu-huong-lop-phu-phan-hoi.md  thẻ 21–39, 63–64
    thanh-phan-4-khoi-trang-mau-ghep.md          thẻ 44–58, 62, 65–66
    05-noi-dung.md          chữ, typography, microcopy, số/ngày/tiền vi-VN, i18n
    06-mau-token.md         màu theo vai, ngưỡng theo vai, token 3 lớp, chọn bậc theo số đo, nền tối, theme hc, bo, bóng, z-index
    07-chuyen-dong.md
    08-trang-thai.md        tải/trống/lỗi/không quyền/thành công, trạng thái control, thời gian chờ
    09-tro-nang.md
    10-hieu-nang-seo.md     CWV, ảnh, tải phông, metadata/SEO
    11-cham-diem.md
    12-quy-trinh.md
    13-goi-thuong-hieu.md   các quyết định gói + hướng màu theo ngành (quy ước) + đặc tả DESIGN.md + biến thể phong cách
    14-chong-slop.md
    15-lop-premium.md
    16-mau.md               mẫu tương tác liên màn: xác nhận theo hệ quả, đóng khi có thay đổi, tìm/lọc, chọn nhiều, nhập/xuất, phím tắt, quyền…
    17-icon.md              chọn bộ icon, quy chuẩn, trợ năng, đổi tên Lucide 1.x
    icon-nghiep-vu.md       khái niệm nghiệp vụ → tên Lucide + Material Symbols (13 nhóm)
    token.md                danh sách token (tên + giá trị mặc định)
    phu-luc-he-mau.md       đối chiếu M3 / Ant / Carbon / HIG, dựng thang từ seed
    phu-luc-token-dtcg.md   file token W3C DTCG 2025.10, Resolver, xuất CSS / Tailwind / Flutter
    phu-luc-shadcn-tailwind.md
    nganh/README.md + 13 gói: erp-b2b · crm · kho-pos · nhan-su · du-an-cong-viec · quan-tri-saas · y-te · inbox-cskh · ecom · lms · fintech · giao-do-dat-cho · xa-hoi-chat
    goi/viomni.md
  scripts/
    README.md               lệnh mẫu + exit code mọi script
    detect-context.mjs      đọc hiện trạng repo (stack, DESIGN.md, logo, Tailwind, shadcn)
    do-tinh.ps1             bộ dò tĩnh (bin/impeccable.exe detect) theo nhánh; -Phien quét trang render
    luat-do-tinh.json       danh mục luật của engine
    kiem-token.cjs          giá trị thô thay token, chu-alpha, phong-khong-tai
    do-tuong-phan.mjs       tương phản mọi cặp token × 4 theme + ΔE00 mù màu cho data-*
    chup-do.ps1             → chup-do/chup-do.mjs (Chrome thật qua CDP, nhiều khổ × Sáng / Tối, --trang-thai)
    chup-do/
      dang-nhap.mjs         đăng nhập bằng form thật, lưu file phiên
      ban-phim.mjs          lượt C bằng máy: Tab thật, focus, tên, 2.5.3, bẫy focus
      mo-trang.mjs          giữ trang đã đăng nhập cho do-tinh --cdp
      lib/                  cdp · probe · rules · do-uiux · phien · gia-lap · inspection-files
    tests/
      chay-kiem.ps1         hồi quy trên fixtures/ (kiem-token, do-tinh; -Chrome thêm chup-do)
      fixtures/             chup-do · do-tinh · kiem-token
    bin/                    impeccable.exe + VERSION + engine-checksums.txt
  templates/web-so-sanh.html
  nghien-cuu/               _quyet-dinh-gop.md · _brief-viet.md · tl-*.md · nguon-*.md · do-*.md · thu-nghiem-*.md · xac-minh-*.md · bang-chung/
```

## Định dạng luật
- Tiếng Việt; thuật ngữ / tên CSS / ARIA giữ nguyên tiếng Anh.
- Mọi bảng luật có cột: **Luật** (một câu kiểm được) · **Số** (ngưỡng; "—" nếu không có) · **Nhánh** ([chung] / [app] / [mkt] / [nd]) · **Mức** (Sàn / Chuẩn / Hoàn thiện) · **Căn cứ** (ngắn: "WCAG 2.5.8 · A", "NN/g forms · B", "Carbon+Atlassian+Polaris · D", "qđ 9"). URL đầy đủ để ở ghi chép nghiên cứu, không chép vào chương.
- Luật có số thắng luật không số. Luật bậc E chỉ được mức Chuẩn / Hoàn thiện, không Sàn (trừ khi là luật an toàn dữ liệu / không bịa nội dung).
- Không lặp luật đã nằm ở chương khác — viết "→ 04 §Bảng". Mỗi luật có **một nhà**.
- Không màu hex, không tên phông, không bo góc cụ thể trong lõi (đó là gói) — chỉ dùng tên token dưới đây. Ngoại lệ: ví dụ minh hoạ có ghi rõ "ví dụ".
- Mỗi chương ≤ ~20 KB. Đầu chương: một dòng mục đích + "Đọc khi: …". Cuối chương: "Soát nhanh" ≤ 10 dòng.
- Không nhắc tên skill cũ (impeccable, hallmark, ui-ux-pro-max…) trong chương; căn cứ ghi theo nguồn gốc thật (NN/g, Carbon…) hoặc "qđ N" / "số đo 23 màn".

## Tên token (dùng đúng; người viết `token.md` được thêm, không đổi tên)
- **Màu**: `bg` · `surface-1` `surface-2` `surface-3` (lớp nâng) · `ink` (chữ chính) · `ink-muted` (chữ phụ, vẫn ≥ 4.5:1) · `line` (kẻ trang trí) · `line-strong` (viền control, ≥ 3:1) · `action` (màu nhấn = bấm được) · `action-ink` (chữ trên `action`) · `action-hover` · `selected` (nền đang chọn) · `focus` (vòng focus) · `danger` `success` `warning` `info` + hậu tố `-tint` (nền nhạt) / `-ink` (chữ đậm trên tint) · `scrim` · `data-1`…`data-8` (series biểu đồ) · thêm 1.1.0: `action-tint` `action-tint-ink` · `inverse-surface` `inverse-ink` `inverse-action` · `link-visited`.
- **Chữ**: `text-xs` 12/18 · `text-sm` 14/20 · `text-md` 16/24 · `text-lg` 20/28 · `text-xl` 24/32 · `text-2xl` 28–32 · `text-body-long` 16–18 (đọc dài) · `text-display` (hero [mkt], clamp).
- **Khoảng**: `space-0` `space-2` `space-4` `space-8` `space-12` `space-16` `space-20` `space-24` `space-32` `space-40` `space-48` `space-64` `space-80` `space-96` `space-128` (số = px ở mật độ chuẩn).
- **Control**: `control-xs` 24 · `control-sm` 32 · `control-md` 36 hoặc 40 (gói) · `control-lg` 48.
- **Bo**: `radius-s` `radius-m` `radius-l` `radius-full` (giá trị: gói).
- **Bóng**: `elev-1` `elev-2` `elev-3`.
- **Chuyển động**: `dur-instant` 100 · `dur-fast` 150 · `dur-base` 200 · `dur-slow` 300 · `dur-page` 400 · `ease-out` · `ease-in-out` · `ease-in`.
- **Z**: `z-dropdown` 1000 · `z-sticky` 1100 · `z-modal` 1200 · `z-popover` 1300 · `z-toast` 1400 · `z-tooltip` 1500.

## Báo cáo cuối (gửi người điều phối)
Đường dẫn file đã viết + kích thước · luật Sàn đã đặt (đếm) · tham chiếu chéo tới chương khác mà bạn giả định nội dung · "Đề xuất đảo" (nếu có) · chỗ thiếu bằng chứng.
