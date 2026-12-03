# Khuôn Dự án · SaaS B2B Đa Khách hàng (Multi-Tenant) & Nền tảng Sự kiện

> **Bất biến sống còn:**
> *"Dữ liệu của Tenant A TUYỆT ĐỐI không bao giờ rò rỉ sang Tenant B kể cả khi lập trình viên viết sót một mệnh đề `WHERE`; một Tenant tải lớn không được làm sập các Tenant còn lại."*

---

## 1. Chọn Mô hình Cô lập Dữ liệu Đa Tenant (Silo · Bridge · Pool)

| Mô hình | Kiến trúc DB | Khi nào chọn | Ưu / Nhược |
|---|---|---|---|
| **Silo (DB riêng từng Tenant)** | Mỗi khách hàng Enterprise 1 Database/Cluster riêng | Khách hàng lớn (ngân hàng, tập đoàn, trường đại học lớn) yêu cầu tuân thủ dữ liệu / backup / wipe riêng | Cô lập tuyệt đối, dễ đáp ứng yêu cầu xoá sạch 1 tenant; chi phí vận hành & migration hàng loạt cao hơn |
| **Bridge (Schema riêng từng Tenant)** | Cùng 1 cụm PostgreSQL, mỗi Tenant 1 Schema (`tnt_<id>.*`) | Quy mô vừa (vài chục → vài trăm tenant) | Cân bằng cô lập & chi phí; quá vài nghìn schema gây nặng catalog PostgreSQL |
| **Pool (Chung bảng, tách bằng `tenant_id` + RLS)** *(Mặc định cho SaaS SMB)* | Dùng chung bảng, **BẮT BUỘC `tenant_id NOT NULL` + PostgreSQL RLS** (hoặc MongoDB scoped repository + mandatory `tenantId` index prefix) | Hàng nghìn → hàng trăm nghìn tenant nhỏ/vừa | Chi phí thấp, dễ migrate, dễ vận hành; **PHẢI có phòng thủ chiều sâu chống rò rỉ xuyên tenant** |

> **Mô hình Lai (Tiered Multi-Tenancy):** Cho phép SMB chạy trên **Pool** và khách hàng Enterprise nâng cấp sang **Silo** chỉ bằng cách thay đổi bộ định tuyến kết nối (`TenantDataSourceResolver`) — miễn là tầng nghiệp vụ luôn làm việc qua `TenantContext` từ JWT.

---

## 2. Phòng thủ Chiều sâu Chống Rò rỉ Dữ liệu Xuyên Tenant `[BD-SAAS-01 | Sàn]`

1. **Nguồn `tenant_id` duy nhất từ Token đã ký:**
   - **CẤM** lấy `tenant_id` từ body hoặc query string mà không đối chiếu với danh sách tenant hợp lệ của người dùng trong JWT/membership!
2. **PostgreSQL Row-Level Security (RLS) bắt buộc cho Pool Model:**
   ```sql
   ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
   ALTER TABLE documents FORCE ROW LEVEL SECURITY;

   CREATE POLICY tenant_isolation_policy ON documents
     USING (tenant_id = current_setting('app.current_tenant_id', true)::uuid)
     WITH CHECK (tenant_id = current_setting('app.current_tenant_id', true)::uuid);
   ```
   - Middleware DB mở transaction và luôn chạy `SET LOCAL app.current_tenant_id = '<uuid>';` (chỉ có hiệu lực trong đúng transaction đó, an toàn tuyệt đối với PgBouncer transaction pooling!).
   - Nếu một query quên `WHERE tenant_id = ...` hoặc `app.current_tenant_id` chưa được set → PostgreSQL trả **0 dòng** thay vì lộ dữ liệu toàn bộ tenant!
3. **MongoDB cho Pool Model:**
   - Mọi collection nghiệp vụ bắt buộc có `tenantId` trong `$jsonSchema.required` và **đặt `tenantId: 1` ở vị trí ĐẦU TIÊN** của mọi compound index (đảm bảo ESR & hỗ trợ Shard Key `{ tenantId: 1, _id: 1 }` sau này).
   - Bọc driver/ODM bằng lớp **Tenant-Scoped Repository** tự động tiêm `{ tenantId }` vào mọi `find`, `update`, `delete`, `aggregate` — có unit/lint test cấm gọi thẳng raw collection ở tầng service.
4. **Phân tách Cache & Storage theo Tenant:**
   - Redis key bắt buộc có tiền tố `tnt:{tenantId}:{domain}:{key}`.
   - Object Storage (S3/GCS) bắt buộc đặt prefix `tenants/{tenantId}/...` và chỉ phát **Presigned URL ngắn hạn** sau khi đã kiểm quyền BOLA.

---

## 3. Chống Noisy Neighbor, Webhook & Phân tách Hệ sinh thái App

- **Rate Limit & Quota theo từng Tenant (OWASP API4):** Giới hạn QPS, số lượng job nền đồng thời và dung lượng lưu trữ theo gói cước (plan tier) của từng tenant ở API Gateway và Queue (dùng Fair Queuing / per-tenant concurrency cap để 1 tenant import 100.000 dòng không làm treo worker của 500 tenant khác).
- **Outbound Webhooks cho Khách hàng (Event Platform):**
  - Hợp đồng sự kiện mô tả bằng **AsyncAPI**.
  - Gửi qua **Transactional Outbox** → Webhook Dispatcher với chữ ký **HMAC-SHA256** (`X-Webhook-Signature`, `X-Webhook-Timestamp` chống replay), timeout ngắn (5s), retry exponential backoff + DLQ, và **chống SSRF (OWASP API7)** chặn gọi vào dải IP nội bộ khi khách hàng cấu hình URL webhook!
- **Tách Control Plane vs Data Plane:**
  - **Control Plane** (quản lý tenant, gói cước, thanh toán SaaS, cấp phát tài nguyên — `control_db`) tách hoàn toàn khỏi **Data Plane** (app nghiệp vụ khách hàng dùng hằng ngày — `lms_db` / `workspace_db`).
  - Bảo trì hoặc sự cố ở Control Plane (hệ thống tính cước SaaS) **không được làm gián đoạn Data Plane** đang phục vụ người dùng cuối.
