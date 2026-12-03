# Khuôn Dự án · Hệ thống Học tập Đa Ứng dụng (LMS + Quản lý / SIS / CRM)

> **Bất biến sống còn (Wipe-Test Guarantee):**
> *"Khi XOÁ SẠCH toàn bộ dữ liệu của App Quản lý (hoặc tắt sập máy chủ Quản lý), App LMS vẫn hoạt động bình thường 100%: học viên đã đăng nhập vẫn vào học, xem bài giảng, làm bài tập/thi, lưu tiến độ, nhận điểm; giảng viên vẫn chấm bài; không phát sinh lỗi 500 và không mất bất kỳ dữ liệu học tập nào."*

---

## 1. Phân ranh giới 3 Bounded Context Độc lập

Sai lầm phổ biến nhất của hệ thống giáo dục là gộp chung **Quản lý trung tâm (SIS/CRM/Học phí)** và **LMS (Học trực tuyến)** vào 1 database có bảng `users`, `courses`, `classes`, `enrollments` dùng chung. Khi phòng vận hành xoá lớp/xoá học viên hoặc DB Quản lý gặp sự cố/reset → LMS chết ngay lập tức.

### Kiến trúc Chuẩn: Tách thành 3 Miền Sở hữu Dữ liệu Riêng biệt

```mermaid
flowchart LR
    Client["Web / Mobile Clients"] --> GW["API Gateway (Routing, Rate Limit, Trace)"]
    GW --> AUTH["Identity / Auth Service\n(auth_db · Phát JWT RS256/EdDSA + JWKS)"]
    GW --> MGMT["App Quản lý / SIS / Tài chính\n(mgmt_db · Học viên, Hợp đồng, Học phí, Lớp)"]
    GW --> LMS["App LMS Học tập\n(lms_db · Nội dung, Tiến độ, Quiz, Chứng chỉ)"]

    AUTH -. "JWKS Public Key (Cache cục bộ)" .-> MGMT
    AUTH -. "JWKS Public Key (Cache cục bộ)" .-> LMS
    MGMT -- "Outbox -> AsyncAPI Events" --> BUS[("Message Broker\nRabbitMQ / Kafka / NATS")]
    BUS -- "ACL + Idempotent Inbox\n(+ Bulk-Delete Guard)" --> LMS
    LMS -- "Outbox: lms.course.completed.v1" --> BUS
    BUS -- "ACL + Inbox" --> MGMT
```

| Miền (Bounded Context) | Database & DB Role riêng | Dữ liệu sở hữu độc quyền (Source of Truth) | Phụ thuộc runtime vào App khác? |
|---|---|---|---|
| **1. Identity (`auth`)** | `auth_db` (`auth_app`) | Tài khoản đăng nhập, credential hash (Argon2id), MFA, refresh token, signing keys (JWKS), `account_id` bất biến | **KHÔNG** (đứng độc lập hoàn toàn, **không nằm trong `mgmt_db`**!) |
| **2. Quản lý (`mgmt`)** | `mgmt_db` (`mgmt_app`) | Hồ sơ tuyển sinh, phụ huynh, hợp đồng, học phí, công nợ, biên lai, lịch phòng học, bảng lương giáo viên, điều phối ghi danh | Chỉ đọc JWKS cache từ `auth`; **không đụng `lms_db`** |
| **3. LMS (`lms`)** | `lms_db` (`lms_app`) | Nội dung khoá học (chương, bài học, video, tài liệu), ngân hàng câu hỏi, phiên làm bài/nộp bài, điểm số, tiến độ học, chứng chỉ, **bản chiếu cục bộ (`lms_learners`, `lms_enrollments`)** | Chỉ đọc JWKS cache từ `auth`; **ZERO phụ thuộc runtime vào `mgmt` / `mgmt_db`** |

> **Chú ý then chốt về Auth:** Nếu đặt bảng `users` (tài khoản đăng nhập) bên trong `mgmt_db` thì khi xoá sạch `mgmt_db`, học viên sẽ không thể đăng nhập mới vào LMS! Do đó phải tách **Identity (`auth_db`)** riêng, **HOẶC** nếu LMS là sản phẩm độc lập hoàn toàn thì LMS tự giữ `lms_auth_accounts` riêng và liên kết qua SSO/OIDC (hoặc bản chiếu credential độc lập).

---

## 2. Lựa chọn Công nghệ Database (Cả PostgreSQL, MongoDB hay Polyglot đều đạt chuẩn)

| Phương án | `mgmt_db` (Quản lý / Tài chính) | `lms_db` (Học tập / Nội dung) | Khi nào chọn? |
|---|---|---|---|
| **A. Polyglot *(Khuyến nghị cho hệ lớn)*** | **PostgreSQL** (học phí, công nợ, hoá đơn, xếp lịch `EXCLUDE`) | **MongoDB** (cấu trúc bài học đa hình, ngân hàng câu hỏi linh hoạt, telemetry Bucket Pattern) | Team mạnh cả PG & Mongo; LMS có nội dung đa dạng/tải đọc ghi rất lớn |
| **B. Thuần PostgreSQL *(Khuyến nghị cho team nhỏ/vừa)*** | **PostgreSQL** (`mgmt_db`, role `mgmt_app`) | **PostgreSQL** (`lms_db` riêng, role `lms_app`, dùng `JSONB` cho block nội dung & câu hỏi) | Muốn vận hành 1 engine thống nhất nhưng vẫn đạt **100% Wipe-Test** |
| **C. Thuần MongoDB** | **MongoDB** (`mgmt_db`, user `mgmt_app` chỉ `readWrite` trên `mgmt_db`, dùng Replica Set ACID + `Decimal128` cho học phí) | **MongoDB** (`lms_db` riêng, user `lms_app` chỉ `readWrite` trên `lms_db`) | Team chuyên sâu MongoDB/NodeJS, muốn đồng nhất stack |

---

## 3. Thiết kế Schema Mẫu cho `lms_db` (Chống Chết Chùm)

### 3.1 Phương án PostgreSQL (`lms_db` — DB & Role hoàn toàn tách biệt `mgmt_db`)

```sql
-- 1. Bản chiếu cục bộ Người học trong lms_db (KHÔNG FK sang mgmt_db hay auth_db)
CREATE TABLE lms_learners (
  id                  UUID PRIMARY KEY,                   -- UUIDv7 nội bộ của LMS
  tenant_id           UUID NOT NULL,
  external_account_id TEXT NOT NULL,                      -- sub trong JWT từ Identity
  external_student_id TEXT,                               -- mã tham chiếu mờ từ Quản lý (nullable nếu tự đăng ký)
  display_name        TEXT NOT NULL,
  avatar_url          TEXT,
  source_status       TEXT NOT NULL DEFAULT 'SYNCED'
                      CHECK (source_status IN ('SYNCED', 'SOURCE_ARCHIVED', 'LOCAL_ONLY')),
  source_event_ver    BIGINT NOT NULL DEFAULT 0,          -- chống sự kiện đến sai thứ tự
  synced_at           TIMESTAMPTZ,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, external_account_id)
);

-- 2. Khoá học thuộc quyền sở hữu của LMS
CREATE TABLE lms_courses (
  id                  UUID PRIMARY KEY,
  tenant_id           UUID NOT NULL,
  course_code         TEXT NOT NULL,                      -- mã nghiệp vụ liên kết mềm với Quản lý
  title               TEXT NOT NULL,
  syllabus_json       JSONB NOT NULL DEFAULT '[]'::jsonb,
  status              TEXT NOT NULL CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  version             INTEGER NOT NULL DEFAULT 1,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, course_code)
);

-- 3. Quyền học (Enrollment Snapshot) thuộc lms_db — LMS tự quyết định quyền truy cập từ bảng này
CREATE TABLE lms_enrollments (
  id                     UUID PRIMARY KEY,
  tenant_id              UUID NOT NULL,
  learner_id             UUID NOT NULL REFERENCES lms_learners(id) ON DELETE RESTRICT,
  course_id              UUID NOT NULL REFERENCES lms_courses(id)  ON DELETE RESTRICT,
  external_enrollment_id TEXT,                            -- opaque ID từ Quản lý (không FK!)
  access_state           TEXT NOT NULL CHECK (access_state IN ('ACTIVE', 'COMPLETED', 'SUSPENDED', 'READ_ONLY_ARCHIVE')),
  valid_until            TIMESTAMPTZ,
  progress_pct           NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (progress_pct BETWEEN 0 AND 100),
  source_event_ver       BIGINT NOT NULL DEFAULT 0,
  created_at             TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at             TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at             TIMESTAMPTZ
);

CREATE UNIQUE INDEX uq_lms_enrollments_active
  ON lms_enrollments (tenant_id, learner_id, course_id)
  WHERE access_state = 'ACTIVE' AND deleted_at IS NULL;
CREATE INDEX idx_lms_enrollments_learner ON lms_enrollments (tenant_id, learner_id, access_state);

-- 4. Bài nộp & Điểm — BẤT BIẾN, chỉ phụ thuộc bảng nội bộ của LMS
CREATE TABLE lms_quiz_submissions (
  id                  UUID PRIMARY KEY,
  tenant_id           UUID NOT NULL,
  enrollment_id       UUID NOT NULL REFERENCES lms_enrollments(id) ON DELETE RESTRICT,
  learner_id          UUID NOT NULL REFERENCES lms_learners(id)    ON DELETE RESTRICT,
  quiz_id             UUID NOT NULL,
  answers_json        JSONB NOT NULL,
  score               NUMERIC(6,2) CHECK (score >= 0),
  submitted_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_lms_submissions_learner ON lms_quiz_submissions (tenant_id, learner_id, submitted_at DESC);

-- 5. Inbox Idempotent & Outbox của LMS
CREATE TABLE lms_inbox_events (
  event_id            TEXT PRIMARY KEY,
  event_type          TEXT NOT NULL,
  processed_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE lms_outbox_events (
  id                  UUID PRIMARY KEY,
  aggregate_type      TEXT NOT NULL,
  aggregate_id        UUID NOT NULL,
  event_type          TEXT NOT NULL,
  payload             JSONB NOT NULL,
  trace_id            TEXT,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  published_at        TIMESTAMPTZ
);
CREATE INDEX idx_lms_outbox_unpublished ON lms_outbox_events (created_at) WHERE published_at IS NULL;
```

### 3.2 Phương án MongoDB (`lms_db` — Áp dụng Extended Reference, Polymorphic & Bucket Pattern)

1. **`lms_enrollments` (Extended Reference + Computed Pattern):**
   ```json
   {
     "_id": "enr_01J...",
     "tenantId": "tnt_01J...",
     "externalAccountId": "acc_01J...",
     "externalStudentId": "stu_01J...",
     "externalEnrollmentId": "mgmt_enr_01J...",
     "learnerSnapshot": {
       "displayName": "Nguyễn Minh An",
       "avatarUrl": "https://cdn.example.com/a.webp",
       "sourceStatus": "SYNCED",
       "syncedAt": "2026-12-03T06:00:00Z"
     },
     "courseId": "crs_01J...",
     "courseSnapshot": { "code": "BE-101", "title": "Kiến trúc Backend Chuẩn" },
     "accessState": "ACTIVE",
     "progress": { "completedLessons": 12, "totalLessons": 20, "pct": 60 },
     "sourceEventVersion": 4,
     "schemaVersion": 1,
     "updatedAt": "2026-12-03T06:30:00Z"
   }
   ```
   - Index ESR: `{ tenantId: 1, externalAccountId: 1, accessState: 1, updatedAt: -1 }`.
   - Unique Partial Index: `{ tenantId: 1, externalAccountId: 1, courseId: 1 }` với `partialFilterExpression: { accessState: "ACTIVE" }`.
2. **`lms_lessons` (Polymorphic Pattern):** Mỗi bài học chứa mảng `blocks` (giới hạn tối đa ~50 block/bài) phân nhánh theo `blockType: "VIDEO" | "MARKDOWN" | "QUIZ_REF" | "ATTACHMENT"` kèm `$jsonSchema` validation.
3. **`lms_learning_activity_buckets` (Bucket Pattern):** Gom tối đa 200 sự kiện xem video/heartbeat của 1 học viên theo ngày vào 1 document `{ tenantId, externalAccountId, courseId, day: "2026-12-03", count, events: [...] }` — tránh hàng triệu document lẻ và cấm mảng vô hạn!
4. **`lms_inbox_events` (TTL + Unique):** `_id: eventId`, TTL 30 ngày cho lưu trữ sạch (hoặc giữ vĩnh viễn cho sự kiện cấp quyền/chứng chỉ).

---

## 4. Hợp đồng Sự kiện (AsyncAPI) & Cơ chế Bảo vệ Trước Lệnh Xoá (Anti-Wipe Propagation)

| Sự kiện | Chiều truyền | Hành vi chuẩn của ACL bên nhận |
|---|---|---|
| `mgmt.enrollment.activated.v1` | Quản lý → LMS | Upsert `lms_learners` + mở `lms_enrollments.access_state = 'ACTIVE'` (idempotent theo `event_id` & `source_event_ver`) |
| `mgmt.student.profile_updated.v1` | Quản lý → LMS | Cập nhật `display_name` / `avatar_url` trong snapshot nếu `event.version > source_event_ver` |
| `mgmt.enrollment.revoked.v1` | Quản lý → LMS | Chuyển `access_state = 'SUSPENDED'` hoặc `'READ_ONLY_ARCHIVE'` — **KHÔNG BAO GIỜ xoá `lms_quiz_submissions` hay chứng chỉ đã đạt!** |
| `mgmt.student.archived.v1` | Quản lý → LMS | Đánh dấu `source_status = 'SOURCE_ARCHIVED'` — học viên vẫn giữ toàn bộ lịch sử bài làm & chứng chỉ |
| `lms.course.completed.v1` | LMS → Quản lý | Quản lý cập nhật trạng thái tốt nghiệp / đối soát KPI giáo viên trên `mgmt_db` (nếu Quản lý đang tắt, event nằm an toàn trên Broker chờ Quản lý bật lại) |

> **Bulk-Delete Circuit Breaker (Bắt buộc trong ACL của LMS):**
> Nếu trong vòng 5 phút, consumer của LMS nhận > 5% tổng số `lms_enrollments` (hoặc > 100 bản ghi) yêu cầu thu hồi/xoá liên tiếp từ Quản lý → **TỰ ĐỘNG TẠM DỪNG (Pause Consumer) + Bắn cảnh báo vận hành**, không áp dụng tự động! Điều này ngăn cả trường hợp Quản lý bị chạy nhầm script xoá sạch dữ liệu mà phát hàng loạt sự kiện `revoked` sang phá LMS.

---

## 5. Kịch bản Kiểm chứng Wipe-Test Bắt buộc (Staging Verification)

Trước khi ký duyệt kiến trúc LMS + Quản lý, chạy đủ 5 bài kiểm thử sau trên Staging:
1. **Tắt toàn bộ container/service App Quản lý + `DROP DATABASE mgmt_db` (hoặc xoá sạch mọi collection trong `mgmt_db`).**
2. Học viên gọi `GET /api/lms/v1/my-courses` bằng JWT hiện có → **PHẢI trả `200 OK`** đủ danh sách khoá học, tên học viên, tiến độ.
3. Học viên mở bài học `GET /api/lms/v1/courses/{id}/lessons/{lessonId}` → **PHẢI trả `200 OK`**.
4. Học viên làm và nộp quiz `POST /api/lms/v1/quizzes/{id}/submissions` → **PHẢI trả `201 Created`**, điểm và `%` tiến độ cập nhật thành công trong `lms_db`, sự kiện `lms.course.completed.v1` được lưu an toàn trong `lms_outbox_events`.
5. Kiểm tra `GET /api/lms/health/ready` → **PHẢI trả `200 OK`**, log **0 lỗi `500`**, **0 lỗi `ECONNREFUSED` / `relation does not exist`**.
