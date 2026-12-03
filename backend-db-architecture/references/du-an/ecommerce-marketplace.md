# Khuôn Dự án · Thương mại Điện tử & Sàn Giao dịch (E-commerce / Marketplace)

> **Bất biến sống còn:**
> *"Khách hàng không bao giờ bị trừ tiền 2 lần, không bán vượt tồn kho cam kết, và nếu toàn bộ dữ liệu Catalog/Khuyến mãi bị xoá hoặc làm mới, mọi Đơn hàng & Lịch sử Thanh toán vẫn nguyên vẹn 100%."*

---

## 1. Phân ranh giới Miền & Chọn DB (Điển hình cho Polyglot hoặc Tách DB Độc lập)

| Miền (Bounded Context) | DB phù hợp nhất | Lý do & Dữ liệu sở hữu |
|---|---|---|
| **Catalog & Nội dung Sản phẩm (`catalog`)** | **MongoDB** *(hoặc PostgreSQL + JSONB)* | Sản phẩm đa ngành hàng có hàng trăm thuộc tính biến động (**Attribute Pattern**), mô tả/ảnh/review gần nhất (**Subset Pattern**), tải đọc cực cao (99% read) |
| **Giỏ hàng (`cart`)** | **Redis** (tạm thời/nhanh) + fallback DB (`cart_db`) | Tải đọc/ghi cao, TTL tự dọn giỏ bỏ quên |
| **Tồn kho (`inventory`)** | **PostgreSQL** (`inv_db`) | Cần nguyên tử chặt `available >= qty`, khoá chống oversell khi Flash Sale |
| **Đơn hàng (`orders`)** | **PostgreSQL** (`order_db`) | Máy trạng thái đơn hàng chặt (`PENDING → PAID → PACKED → SHIPPED → DELIVERED`), lưu **Snapshot bất biến** của sản phẩm & giá |
| **Thanh toán (`payments`)** | **PostgreSQL** (`pay_db`) | Sổ giao dịch bất biến, idempotency chặt theo `payment_intent_id` / webhook provider, đối soát cổng thanh toán |

---

## 2. Các Mẫu Thiết kế Bắt buộc cho E-commerce

### 2.1 Catalog trên MongoDB (Attribute + Subset + Computed Pattern)
```json
{
  "_id": "prd_01J...",
  "sku": "LAP-PRO-14-16G",
  "title": "Laptop Pro 14",
  "price": { "amountMinor": 32990000, "currency": "VND" },
  "attributes": [
    { "k": "ram_gb", "v": 16 },
    { "k": "screen_inch", "v": 14 },
    { "k": "color", "v": "silver" }
  ],
  "ratingSummary": { "avg": 4.8, "count": 312 },
  "recentReviews": [ /* tối đa 5 review mới nhất — Subset Pattern */ ],
  "schemaVersion": 1,
  "updatedAt": "2026-12-03T06:00:00Z"
}
```
- Index ESR + Multikey cho lọc thuộc tính: `{ "attributes.k": 1, "attributes.v": 1, "price.amountMinor": 1 }`.
- Đánh giá đầy đủ nằm ở collection riêng `product_reviews` (tránh mảng vô hạn chạm 16MB BSON!).

### 2.2 Order Snapshot (Đảm bảo Wipe-Test với Catalog) `[BD-EC-01 | Sàn]`
- Bảng `order_items` trong `order_db` **KHÔNG có FK sang `catalog_db`**. Lưu `external_sku`, `title_snapshot`, `unit_price_minor_snapshot`, `tax_minor`, `currency`, `attributes_snapshot_json`.
- Xoá sản phẩm hoặc reset sạch `catalog_db` → Khách hàng vẫn xem lại đơn cũ, xuất hoá đơn, xử lý hoàn tiền/đổi trả bình thường.

### 2.3 Checkout Saga & Payment Idempotency `[BD-EC-02 | Sàn]`
1. **Checkout API (`POST /api/v1/orders`):** Bắt buộc header **`Idempotency-Key`** (lưu hash payload + response vào bảng `idempotency_records` trong 24–72h). Nếu khách bấm "Đặt hàng" 3 lần do mạng lag → chỉ tạo đúng **1 đơn** và trả lại đúng kết quả cũ (nếu cùng key nhưng khác payload → trả `409 Conflict`).
2. **Orchestrated Saga cho Đặt hàng:**
   - `T1`: Tạo `Order (PENDING_RESERVATION)` trong `order_db`.
   - `T2`: Giữ tồn kho (`ReserveStock` idempotent theo `order_id`) trong `inv_db` với `expires_at = now() + 15m`. Nếu hết hàng → bù trừ `C1: MarkOrderFailed(OUT_OF_STOCK)`.
   - `T3`: Tạo phiên thanh toán ở `pay_db` / Cổng thanh toán.
   - `T4`: Webhook thanh toán về (`payments.succeeded.v1`, kiểm chữ ký HMAC + `inbox_events` chống replay) → Chuyển `Order` sang `PAID` → Phát `orders.paid.v1` → Kho chốt trừ tồn chính thức.
   - Nếu quá 15 phút chưa thanh toán → Saga tự kích hoạt `ReleaseStock` + `CancelOrder(EXPIRED)`.

### 2.4 Chống Quá tải Flash Sale & Bảo mật (OWASP API4 / API6)
- Tách tầng **Read Catalog** ra CDN + Redis Cache (giảm 95% truy vấn vào DB).
- Giới hạn tần suất theo User + IP trên endpoint áp mã giảm giá và tạo đơn (chống bot gom hàng — OWASP API6).
- Mọi tính toán giá cuối cùng, giảm giá, phí vận chuyển thực hiện **100% ở backend** từ giá gốc/quy tắc hiện hành — **cấm tin trường `total_price` gửi từ client (OWASP API3)**!
