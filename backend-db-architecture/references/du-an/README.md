# Khuôn Kiến trúc Theo Loại Dự án (`references/du-an/`)

Mỗi loại hình sản phẩm có bộ bất biến nghiệp vụ (domain invariants), ranh giới tách miền và mẫu thiết kế PostgreSQL/MongoDB đặc thù. Chọn đúng khuôn dự án phù hợp trước khi đánh giá sâu hoặc thiết kế mới:

| Tệp khuôn | Loại dự án áp dụng | Trọng tâm kiến trúc & DB |
|---|---|---|
| [lms-va-quan-ly.md](./lms-va-quan-ly.md) | **Hệ thống Học tập Đa ứng dụng (LMS + Quản lý / SIS / CRM / Tài chính)** | **Chuẩn mẫu Wipe-Test**: Xoá sạch toàn bộ DB Quản lý → LMS vẫn sống 100%; có sẵn đầy đủ thiết kế cho cả **PostgreSQL**, **MongoDB** và **Polyglot**, Outbox + ACL + Bulk-Delete Guard |
| [erp-crm-tai-chinh.md](./erp-crm-tai-chinh.md) | **ERP, CRM, Kho vận, Kế toán / Sổ cái Tài chính** | Sổ cái kép (Double-Entry Ledger), bất biến sổ kế toán, PostgreSQL ACID, khoá tồn kho không âm, tách miền Bán hàng / Kho / Kế toán / Nhân sự, CQRS báo cáo |
| [ecommerce-marketplace.md](./ecommerce-marketplace.md) | **Thương mại điện tử, Sàn, Đặt hàng & Thanh toán** | Tách Catalog / Inventory / Order / Payment; Order Snapshot bất biến (xoá sản phẩm không hỏng lịch sử đơn); Attribute & Subset Pattern; Inventory Saga + Payment Idempotency |
| [saas-multi-tenant.md](./saas-multi-tenant.md) | **SaaS B2B Đa khách hàng (Multi-Tenant) & Nền tảng Sự kiện** | Mô hình cô lập Tenant (Silo / Bridge / Pool + PostgreSQL RLS / MongoDB tenant key), chống rò rỉ dữ liệu xuyên tenant, chống noisy-neighbor, Webhook & API Gateway |

Nếu dự án kết hợp nhiều lĩnh vực (ví dụ: Bán khoá học E-commerce + Quản lý trung tâm ERP/CRM + Học trực tuyến LMS), hãy tách mỗi lĩnh vực thành một **Bounded Context** độc lập và kết hợp các khuôn tương ứng.
