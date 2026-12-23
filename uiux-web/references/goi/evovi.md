# Gói thương hiệu Evovi ERP

Mục đích: số và quyết định riêng của Evovi ERP (nền SaaS đa doanh nghiệp). Chỉ dùng cho dự án Evovi; dự án khác lấy dải số chung ở chương, chọn số của mình.
Nguồn (đọc 2026-12-23): `docs/design/DESIGN.md`, `prototype/styles/tokens.css`, `app.css` của prototype v2.6.0. Màu, chữ, bo, bóng dạng CSS dùng ngay: `templates/kit/goi/evovi.css` (`--goi=evovi`). Khi repo sản phẩm có `DESIGN.md` thì bản đó thắng.

| Hạng mục | Evovi |
|---|---|
| Phông | Inter (có subset `vietnamese`); mã và số dùng cùng phông + `tabular-nums` |
| Màu | Trung tính ánh lam rất nhẹ + `action` cobalt `oklch(0.465 0.195 262)`, tối `oklch(0.72 0.145 258)`; mục đang chọn là nền xám nhạt + chữ mực, không tô xanh |
| Mật độ | Control 36, hàng bảng 40, ô bảng lề 16 |
| Bo | 4 / 8 / 12 |
| Menu | Dual-rail: cột 1 `72px`, cột 2 `204px`, cột tầng 3 của Cài đặt `208px`; menu ngang chuyển sang `☰` dưới 840 |
| Vùng đầu | `--header-h: 56px` cho cả ba vùng; tên màn là mục cuối Breadcrumb. Màn có số đếm hoặc nút hành động: tên + số đếm ở PageHeader |
| Góc phải | Chuông + Avatar; popover Avatar ≤ 300px gom tổ chức, chi nhánh, vai trò, giao diện, đăng xuất |
| Đăng nhập | Thẻ giữa trang trên nền lưới chấm mảnh, chuyển động nhẹ tôn trọng `prefers-reduced-motion` |
| Tổng quan, Báo cáo | Có biểu đồ cột hoặc tròn kèm số liệu |
| Thanh lọc | Bản v2.6.0 đặt trong thẻ bảng; giữ một kiểu cho cả sản phẩm |
| Logo | `docs/design/logo-saas.svg`; tenant có logo riêng |
