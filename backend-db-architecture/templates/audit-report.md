# Báo cáo Đánh giá Kiến trúc Backend & Database — `<Tên dự án>`

- **Ngày đánh giá:** `YYYY-MM-DD`
- **Phạm vi kiểm tra:** `<Danh sách repo / app / service / DB>`
- **Công nghệ hiện tại:** `<Runtime / Framework · PostgreSQL / MongoDB / Redis · Broker>`
- **Kết quả tổng hợp:** `Cổng <CHẶN|SỬA|CHƯA ĐỦ|ĐẠT> · Q <0–100> (<k>/12 tiêu chí, chưa kiểm: <A..>) · <n>×P0 · <n>×P1 · <n>×P2 · <n>×P3 · vi phạm Sàn: <n>`

---

## 1. Kết quả Kiểm thử Xoá Sạch (Wipe-Test Matrix — Luật Sàn S1)

> Giả lập xoá sạch DB hoặc tắt hẳn **App nguồn** → đánh giá khả năng sống sót của **App đích**.

| App bị xoá / tắt | App kiểm tra sống sót | Auth / JWT | Đọc dữ liệu lõi | Ghi dữ liệu lõi | Nguy cơ mất dữ liệu | Kết luận |
|---|---|---|---|---|---|---|
| `<VD: App Quản lý>` | `<VD: App LMS>` | `<ĐẠT / TRƯỢT>` | `<ĐẠT / TRƯỢT>` | `<ĐẠT / TRƯỢT>` | `<KHÔNG / CÓ (FK Cascade)>` | `<ĐẠT / CHẶN>` |

---

## 2. Điểm mạnh Ghi nhận

- `<Điểm làm tốt kèm bằng chứng file:line>`
- `<...>`

---

## 3. Bảng Điểm 12 Trục Kiến trúc (`score-audit.mjs`)

*(Dán bảng Markdown xuất ra từ `node scripts/score-audit.mjs findings.json --repo <repo> --markdown`; cột cuối là bằng chứng của từng trục)*

- **Độ phủ quét máy:** `<status>` · `<scanned>/<codeFiles>` file code · phần chưa soi: `<khu vực hoặc ngôn ngữ; ghi 'không có' nếu đủ>`
- **Ứng viên đã loại vì báo nhầm:** `<MÃ: số chỗ, lý do>`

---

## 4. Danh sách Phát hiện Chi tiết (Sắp theo P0 → P3)

| ID | Mức | Trục | Luật Sàn? | Chuẩn vi phạm | Bằng chứng (`file:line` / bảng) | Vấn đề & Tác động thật | Hướng sửa chuẩn chỉ |
|---|---|---|---|---|---|---|---|
| `F-01` | **P0 (4)** | `A1` | Có (`S1`) | `BD-DOM-01` | `<file:line>` | `<Mô tả ngắn, rõ hệ quả>` | `<Cách sửa cụ thể>` |
| `F-02` | **P1 (3)** | `A7` | Có (`S6`) | `OWASP API1` | `<file:line>` | `<...>` | `<...>` |

---

## 5. Lộ trình Chỉnh sửa để Đạt Chuẩn (3 Đợt — Không Downtime)

### Đợt 1 — Gỡ Cổng `CHẶN` (P0 · Làm ngay)
1. `<Hành động 1 — gắn với F-xx, tiêu chí nghiệm thu rõ ràng>`
2. `<Hành động 2>`

### Đợt 2 — Gỡ Cổng `SỬA` & Hoàn thiện Luật Sàn (P1)
1. `<Tách DB / tạo Outbox + ACL / bật $jsonSchema / chuẩn hoá RFC 9457 / thêm Idempotency-Key>`
2. `<...>`

### Đợt 3 — Tối ưu Bảo trì, Kiểm thử Hợp đồng & Scale (P2–P3)
1. `<Cài Spectral + Pact + Schemathesis vào CI / Cursor Pagination / Index tuning / Observability>`
2. `<...>`

---

## 6. Câu hỏi Chốt với Chủ Dự án (≤ 3 câu)

1. `<VD: Bạn muốn tách DB của LMS và Quản lý theo phương án thuần PostgreSQL (2 DB riêng) hay Polyglot (Quản lý PostgreSQL + LMS MongoDB)?>`
2. `<...>`
