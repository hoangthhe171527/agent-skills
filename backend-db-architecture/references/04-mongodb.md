# 04 · Chuẩn Thiết kế, Mẫu Schema & Tối ưu MongoDB

> **Nguồn chuẩn:** MongoDB Official Docs (*Data Modeling*, *Schema Design Process*, *Best Practices*, *Design Patterns*).

---

## 1. Tư duy Đúng & Quy trình Thiết kế Dẫn dắt bởi Workload (Schema Design Process)

Sai lầm chí mạng số 1 khi dùng MongoDB: **thiết kế MongoDB giống hệt bảng 3NF của SQL rồi chạy `$lookup` 4–5 tầng**, hoặc ngược lại **nhét mọi thứ không giới hạn vào 1 document khổng lồ** đến khi chạm trần 16MB BSON.

> **Nguyên tắc vàng MongoDB:** *"Dữ liệu được truy cập cùng nhau nên được lưu trữ cùng nhau (Data that is accessed together should be stored together)"* — nhưng **luôn bị chặn bởi giới hạn kích thước document (16MB), độ lớn mảng và biên độ ghi đồng thời**.

### Quy trình 5 bước chuẩn MongoDB:
1. **Lượng hoá Workload:** Liệt kê mọi truy vấn đọc/ghi theo độ ưu tiên (QPS, độ trễ mục tiêu, kích thước trung bình, tần suất cập nhật).
2. **Xác định Thực thể & Lực lượng Quan hệ (Cardinality):** Phân biệt rõ `1:1`, `1:Few` (vài phần tử, ≤ ~50–100), `1:Many` (hàng trăm → hàng nghìn), `1:Squillions` (hàng chục nghìn → vô hạn).
3. **Quyết định Embed vs Reference** (bảng §2 bên dưới).
4. **Áp dụng MongoDB Design Patterns** (§3) để xử lý trường hợp biên mà không cần `$lookup` nặng.
5. **Áp dụng ESR Indexing, `$jsonSchema` Validation & `schemaVersion`** (§4–§5).

---

## 2. Ma trận Quyết định: Embed (Nhúng) vs Reference (Tham chiếu) `[BD-MG-01 | Chuẩn]`

| Lực lượng & Đặc tính | Chọn | Lý do & Cảnh báo |
|---|---|---|
| **`1:1` hoặc `1:Few`** (VD: 1 khoá học có 5–20 chương; 1 đơn hàng có 1–30 dòng sản phẩm; địa chỉ giao hàng của đơn) | **Embed** | Đọc trọn vẹn trong 1 lần fetch, **cập nhật nguyên tử trong 1 document (Single-Document Atomicity)** không cần multi-doc transaction |
| **`1:Many` dữ liệu con đọc độc lập hoặc tăng dài** (VD: 1 khoá học có 500 bài bình luận; 1 lớp có 2.000 học viên) | **Reference** (Child giữ `parentId`) | Nhúng mảng dài làm phình document, chậm ghi/replication và tốn RAM WiredTiger cache |
| **`1:Squillions`** (VD: 1 học viên có hàng trăm nghìn event xem video; 1 cảm biến có triệu điểm đo) | **Reference** + **Bucket Pattern** | **CẤM tuyệt đối (Luật Sàn S4)** tạo mảng tăng vô hạn (`$push` không chặn trần) trong 1 document! |
| **Quan hệ xuyên Bounded Context / xuyên App** (VD: LMS tham chiếu Học viên của App Quản lý) | **Extended Reference (Snapshot cục bộ)** | **CẤM `$lookup` xuyên DB!** Lưu `externalStudentId` + các trường đọc thường xuyên (`displayName`, `avatarUrl`, `cohortLabel`, `syncedAt`) ngay trong DB LMS để đạt **Wipe-Test** (`01`) |

---

## 3. Mười Mẫu Thiết kế MongoDB Chính thống (Design Patterns)

| # | Mẫu (Pattern) | Bài toán giải quyết | Cách áp dụng chuẩn (Ví dụ thực tế) |
|---|---|---|---|
| 1 | **Extended Reference** *(Cốt lõi cho hệ đa app!)* | Tránh `$lookup` lặp lại và **tách biệt blast-radius xuyên app** | Trong `lms_db.enrollments`: nhúng `{ externalStudentId, studentSnapshot: { fullName, email, syncedAt } }` thay vì join sang `mgmt_db.students` |
| 2 | **Subset Pattern** | Document chứa mảng lớn (review, lịch sử bài học) làm đầy Working Set RAM dù UI chỉ hiện 10 mục mới nhất | Giữ `recentReviews` (tối đa 10 mục) nhúng trong `courses`, phần đầy đủ lưu ở collection `course_reviews` có phân trang |
| 3 | **Bucket Pattern** | Dữ liệu chuỗi thời gian / nhật ký học tập / lịch sử xem video tạo quá nhiều document nhỏ lẻ làm phình index | Gom theo lô thời gian hoặc số lượng (VD: 1 document = 1 ngày hoặc tối đa 200 sự kiện học tập của 1 học viên, có `count`, `startAt`, `endAt`, `events[]`) |
| 4 | **Computed Pattern** | Phải tính lại tổng/trung bình trên hàng triệu bản ghi mỗi lần hiển thị (điểm trung bình, `%` hoàn thành khoá, tổng tồn) | Lưu sẵn trường tính toán (`progressPct`, `completedLessonsCount`, `avgRating`) cập nhật tăng dần khi có ghi hoặc qua worker nền |
| 5 | **Attribute Pattern** | Thực thể có hàng trăm thuộc tính biến động theo loại (thông số sản phẩm E-com, metadata khoá học, tiêu chí chấm điểm) — tạo index riêng từng cột là bất khả thi | Chuẩn hoá thành mảng cặp khoá-giá trị: `attributes: [{ k: "level", v: "B2" }, { k: "durationHours", v: 40 }]` + 1 compound multikey index `{"attributes.k": 1, "attributes.v": 1}` |
| 6 | **Polymorphic Pattern** | Các thực thể cùng nhóm nhưng khác cấu trúc trường (VD: nội dung bài học LMS gồm `VIDEO`, `QUIZ`, `PDF`, `CODING_LAB`; hoặc thông báo đa kênh) | Lưu chung 1 collection `lesson_blocks` có trường phân biệt `blockType` + validate điều kiện theo nhánh trong `$jsonSchema` |
| 7 | **Outlier Pattern** | 99,9% document nhỏ, nhưng 0,1% bản ghi "nổi tiếng" vượt trần mảng (VD: 1 khoá học miễn phí có 100.000 lượt bình luận/ghi danh) | Đặt cờ `hasOverflow: true` khi đạt ngưỡng trần (VD: 200 phần tử) và tràn phần dư sang collection phụ `*_overflow` |
| 8 | **Schema Versioning Pattern** *(Bắt buộc cho bảo trì!)* | Thay đổi cấu trúc document trên production mà **không downtime** | Mọi document có `schemaVersion: 1`. Code mới đọc được cả v1 và v2, luôn ghi v2 (Lazy Migration) hoặc backfill theo lô nền |
| 9 | **Tree Patterns** | Cây phân cấp (Danh mục khoá học, Cơ cấu tổ chức/chi nhánh, Chương → Mục → Bài) | Chọn theo truy vấn chính: *Parent Reference* (sửa cây nhiều), *Materialized Paths* (`path: ",root,it,backend,"` + regex prefix — rất gọn cho menu/chương trình học), *Array of Ancestors* (truy vấn tổ tiên nhanh) |
| 10 | **Approximation Pattern** | Đếm lượt xem video / lượt đọc cực lớn gây nghẽn ghi liên tục | Chỉ cập nhật bộ đếm theo xác suất (VD: 1/100 lần thì `$inc: 100`) hoặc buffer qua Redis rồi flush định kỳ |

---

## 4. Chiến lược Index MongoDB & Quy tắc ESR `[BD-MG-02 | Sàn]`

### 4.1 Quy tắc **ESR (Equality → Sort → Range)** cho Compound Index
Thứ tự trường trong compound index quyết định truy vấn có tránh được `SORT` trong RAM và giảm `totalKeysExamined` hay không. Sort trong RAM có trần **100 MB**: vượt trần thì MongoDB ghi file tạm ra đĩa (chậm), hoặc báo lỗi nếu `allowDiskUse: false`:
1. **E — Equality (So khớp bằng `=`):** Đặt đầu tiên (`tenantId`, `learnerId`, `status`).
2. **S — Sort (`sort()`):** Đặt tiếp theo để MongoDB đọc đúng thứ tự từ index không cần sort trong bộ nhớ (`updatedAt: -1`).
3. **R — Range (`$gt`, `$gte`, `$lt`, `$lte`, `$in` nhiều giá trị, `$ne`):** Đặt cuối cùng (`score: { $gte: 80 }`).

```javascript
// Truy vấn: tìm bài nộp ACTIVE của học viên, sắp theo ngày nộp mới nhất, điểm >= 50
// Index CHUẨN ESR:
db.quiz_attempts.createIndex(
  { tenantId: 1, externalStudentId: 1, status: 1, submittedAt: -1, score: 1 },
  { name: "idx_attempts_tenant_student_status_submitted_score" }
);
```

### 4.2 Các loại Index & Bẫy cần tránh
- **Partial Index (`partialFilterExpression`):** Giảm kích thước index RAM rõ rệt (VD: chỉ index bản ghi `deletedAt: null` hoặc `outbox` có `publishedAt: null`).
- **TTL Index (`expireAfterSeconds`):** Tự động dọn session, OTP, token thu hồi, outbox cũ đã gửi xong (tránh chạy cron `deleteMany` nặng).
- **Multikey Index Pitfall:** Cấm tạo 1 compound index chứa **2 trường mảng cùng lúc** (MongoDB báo lỗi `cannot index parallel arrays`).
- **Tránh regex không neo đầu (`/abc/`):** chỉ regex có tiền tố (`/^abc/`) mới thu hẹp được khoảng quét của index. `/abc/` phải so từng giá trị; cờ `i` cũng mất lợi thế này, kể cả khi có index không phân biệt hoa thường. Tìm tự do thì lưu thêm trường đã chuẩn hoá (chữ thường, bỏ dấu) rồi tìm theo tiền tố, hoặc dùng Text Index / Atlas Search.
- **Kiểm chứng bắt buộc bằng `explain("executionStats")`:**
  - Cảnh báo đỏ: `stage: "COLLSCAN"` trên collection lớn; `stage: "SORT"` (in-memory sort); tỷ lệ `totalDocsExamined / nReturned` cao (lý tưởng gần `1:1`; Covered Query có `totalDocsExamined === 0`).

---

## 5. Bảo vệ Dữ liệu, Cô lập DB & Giao dịch MongoDB `[BD-MG-03 | Sàn]`

1. **Cô lập DB & RBAC cho từng App (Wipe-Test):**
   - Mỗi app dùng 1 logical database riêng (`lms_db`, `mgmt_db`) hoặc cluster riêng.
   - Tạo DB User riêng với role `readWrite` **chỉ phạm vi trên đúng DB đó** — cấm cấp quyền `readWriteAnyDatabase` hay `root` cho ứng dụng.
2. **Bắt buộc `$jsonSchema` Validation cho Collection Lõi:**
   ```javascript
   db.createCollection("lms_enrollments", {
     validator: {
       $jsonSchema: {
         bsonType: "object",
         required: ["tenantId", "externalStudentId", "courseId", "status", "schemaVersion", "createdAt"],
         properties: {
           tenantId: { bsonType: "string", minLength: 1 },
           externalStudentId: { bsonType: "string", minLength: 1 },
           status: { enum: ["ACTIVE", "COMPLETED", "REVOKED", "ORPHANED_SOURCE"] },
           schemaVersion: { bsonType: "int", minimum: 1 },
           progressPct: { bsonType: ["int", "double", "decimal"], minimum: 0, maximum: 100 }
         }
       }
     },
     validationLevel: "moderate", // không làm chết document cũ khi nâng cấp, vẫn chặn ghi sai mới
     validationAction: "error"
   });
   ```
3. **Giao dịch (Transactions) vs Single-Document Atomicity:**
   - Ưu tiên thiết kế Aggregate gói gọn trong **1 document** để đạt tính nguyên tử miễn phí ở mức cao nhất.
   - Chỉ bật Multi-Document ACID Transaction (yêu cầu Replica Set) khi **bắt buộc** ghi nguyên tử 2 collection trong **cùng 1 Bounded Context** (điển hình nhất: ghi bản ghi nghiệp vụ + ghi document vào `outbox_events` trong cùng 1 session transaction!).
   - Đặt `writeConcern: { w: "majority", j: true }` và `readConcern: "majority"` cho giao dịch tài chính / ghi danh quan trọng để chống mất dữ liệu khi primary failover.
4. **Chống NoSQL Injection:**
   - Không bao giờ truyền trực tiếp `req.body` / `req.query` vào filter (`find({ email: req.body.email })` có thể bị chèn `{ "$ne": null }`!). Luôn ép kiểu & validate bằng schema DTO chặt (Zod / Joi / class-validator / Pydantic) trước khi tạo query filter.
5. **Migration Zero-Downtime trên MongoDB:**
   - Dùng **Schema Versioning** (trường `schema_version`; ví dụ dưới viết `schemaVersion` vì cả DB mẫu dùng camelCase, không trộn hai kiểu):
     1. Deploy code mới hiểu cả `schemaVersion: 1` và `2`, luôn ghi `schemaVersion: 2`.
     2. Chạy script backfill theo lô nhỏ (bulkWrite 500–1.000 docs/lô, giới hạn tốc độ để không gây replication lag) nâng cấp doc cũ lên `2`.
     3. Cập nhật `$jsonSchema` validator sang yêu cầu mới khi backfill đạt 100%.
     4. Xoá nhánh tương thích `v1` ở đợt phát hành sau.
   - **`down()` không `drop()` collection**: chỉ gỡ index, validator hoặc trường vừa thêm. Rollback nhầm một lần là mất dữ liệu thật.
