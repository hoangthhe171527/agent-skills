# Khuôn Dự án · ERP, CRM, Kho vận & Tài chính (Ledger / Accounting)

> **Bất biến sống còn:**
> *"Sổ cái tài chính và sổ kho là BẤT BIẾN (append-only); không bao giờ có tồn kho âm ngoài chính sách, không bao giờ sai lệch Nợ/Có, và khi xoá/dừng module CRM hoặc Nhân sự thì Sổ cái Tài chính & Kho vận vẫn đối soát chính xác 100%."*

---

## 1. Phân ranh giới Miền (Bounded Contexts)

| Miền | DB khuyến nghị | Chủ sở hữu dữ liệu (Source of Truth) | Tách biệt bắt buộc |
|---|---|---|---|
| **CRM / Bán hàng (`sales`)** | PostgreSQL (`sales_db`) | Lead, Cơ hội, Báo giá, Khách hàng, Đơn đặt hàng (`orders` lưu snapshot giá & thông tin KH tại thời điểm đặt) | Xoá lead/CRM không được làm hỏng hoá đơn đã phát hành bên Tài chính |
| **Kho vận (`inventory`)** | PostgreSQL (`inv_db`) | SKU tồn kho theo kho/lô/vị trí, Phiếu nhập/xuất/chuyển kho, Giữ chỗ tồn (`reservations`) | Dùng bảng sổ kho bất biến (`stock_ledger_entries`) + bảng số dư (`stock_balances` có `CHECK (available_qty >= 0)`) |
| **Tài chính / Sổ cái (`finance`)** | **PostgreSQL bắt buộc** (`fin_db`) | Tài khoản kế toán, Bút toán kép (`journal_entries` + `journal_lines`), Hoá đơn, Công nợ, Thanh toán | **TUYỆT ĐỐI KHÔNG sửa/xoá bút toán đã ghi sổ (`POSTED`)** — sửa sai bằng bút toán đảo (`REVERSAL`) |
| **Nhân sự / Chấm công (`hr`)** | PostgreSQL hoặc MongoDB (`hr_db`) | Hồ sơ nhân viên, Hợp đồng lao động, Chấm công, Ca làm | Chỉ phát event `hr.payroll.approved.v1` sang Tài chính; xoá dữ liệu CRM/Kho không chạm HR |

---

## 2. Mẫu Thiết kế Dữ liệu Chuẩn (PostgreSQL là ưu tiên số 1)

### 2.1 Sổ cái Kép Bất biến (Double-Entry Ledger) `[BD-ERP-01 | Sàn]`
- Mọi giao dịch tiền đều có `idempotency_key UNIQUE` để chống trừ/ghi sổ 2 lần khi mạng retry.
- Tiền dùng `BIGINT` (đơn vị nhỏ nhất, VD: VND hoặc cents) hoặc `NUMERIC(19,4)` + `currency CHAR(3)` (cấm `FLOAT`).
- Trong **1 transaction `SERIALIZABLE` hoặc khoá hàng có thứ tự (`SELECT ... FOR UPDATE ORDER BY account_id`)** để tránh deadlock:
  - Tổng `DEBIT` = Tổng `CREDIT` (kiểm bằng trigger deferred hoặc domain invariant trong cùng transaction).
  - Bút toán đã `POSTED` bị khoá không cho `UPDATE`/`DELETE` (bảo vệ bằng `BEFORE UPDATE OR DELETE` trigger hoặc quyền DB chỉ cho `INSERT`/`SELECT`).

### 2.2 Chống Tranh chấp Tồn kho (Inventory Concurrency) `[BD-ERP-02 | Sàn]`
- Tách **Nhật ký biến động kho (`stock_movements`, append-only)** khỏi **Số dư hiện tại (`stock_balances`)** cập nhật nguyên tử trong cùng transaction:
  ```sql
  UPDATE stock_balances
     SET available_qty = available_qty - $1,
         reserved_qty  = reserved_qty  + $1,
         version       = version + 1,
         updated_at    = now()
   WHERE warehouse_id = $2
     AND sku_id       = $3
     AND available_qty >= $1;   -- bảo vệ nguyên tử chống bán âm kho!
  -- Kiểm ROW_COUNT = 1; nếu = 0 trả 409 Conflict (INSUFFICIENT_STOCK)
  ```
- Kết hợp bảng `stock_reservations (id, order_ref, expires_at, status)` với Outbox + worker tự giải phóng giữ chỗ hết hạn.

### 2.3 Chụp Snapshot Chứng từ (Immutable Document Snapshots) `[BD-ERP-03 | Sàn]`
- Hoá đơn (`invoices`), Đơn hàng (`sales_orders`), Phiếu xuất kho **BẮT BUỘC lưu snapshot** tên khách hàng, MST, địa chỉ, đơn giá, thuế suất tại thời điểm phát hành.
- **Lý do (Wipe-Test):** Nếu danh mục sản phẩm đổi giá hoặc CRM xoá/sửa khách hàng, hoá đơn cũ và báo cáo thuế 3 năm trước **không bao giờ thay đổi một con số nào**.

---

## 3. Tích hợp & Báo cáo (Outbox · Saga · CQRS)

- **Luồng Tạo Đơn → Giữ Kho → Ghi Công Nợ:** Dùng **Orchestrated Saga** + **Transactional Outbox** (`08` §3, §5). Không dùng 2PC.
- **Báo cáo ERP/Dashboard nặng:** Áp dụng **CQRS** — đẩy event `fin.journal.posted.v1`, `sales.order.confirmed.v1`, `inv.stock.adjusted.v1` vào **Read Model / Reporting DB** (PostgreSQL Read Replica hoặc OLAP/Materialized View) để truy vấn báo cáo tổng hợp **không làm nghẽn DB giao dịch lõi**.
- **Nếu dùng MongoDB cho 1 phân hệ (VD: CRM lịch sử tương tác / Audit Trail):** Áp dụng **Bucket Pattern** cho lịch sử chăm sóc khách hàng, **Attribute Pattern** cho custom fields của doanh nghiệp, bật `$jsonSchema` và **không đặt Sổ cái Kế toán trên MongoDB nếu chưa có lý do đặc biệt được duyệt bằng ADR**.
