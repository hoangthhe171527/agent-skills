# 00 · Danh mục Nguồn chuẩn Chính thống & Bản đồ Quy chiếu

Tài liệu này lưu trữ toàn bộ nguồn nền tảng cấu thành nên tiêu chuẩn `backend-db-architecture`, phân loại theo bậc bằng chứng và ánh xạ tới từng tệp chuyên sâu trong `references/`.

> **Ưu tiên đọc nền tảng khi xây chuẩn nội bộ cho LMS, ERP, E-commerce:**
> 1. Zalando RESTful API Guidelines · 2. Google API Design Guide (AIP) · 3. OpenAPI Specification · 4. OWASP API Security Top 10 · 5. RFC 9457 (HTTP Problem Details) · 6. Pact Contract Testing · 7. Data Sovereignty & Database-per-Service (Microsoft + microservices.io) · 8. PostgreSQL / MongoDB Official Modeling Docs.

---

## 1. Thiết kế Cơ sở dữ liệu & Công cụ Mô hình hoá (→ `02`)

| Tài liệu / Kho nguồn | Liên kết chính thống | Vai trò trong Skill |
|---|---|---|
| Awesome Database Design | https://github.com/sujeet-agrahari/awesome-database-design | Tổng quan chuẩn hoá, quan hệ, mô hình hoá dữ liệu |
| DB Schema Design Guidelines | https://github.com/gcarbo01/db-schema-design-guidelines | Quy ước đặt tên, khoá chính/ngoại, kiểu dữ liệu, kiểm soát chất lượng schema |
| Database Design Guide | https://github.com/heyitskuril/database-design-guide | Quy trình thiết kế từ khái niệm → logic → vật lý |
| Awesome Database Modelling & Design | https://github.com/subhahu123/awesome-database-modelling-design | Mẫu mô hình hoá nâng cao, lịch sử, đa tenant |
| Database Design Patterns | https://github.com/alextanhongpin/database-design | Mẫu thực chiến cho bài toán nghiệp vụ (tài chính, đặt chỗ, trạng thái, phân trang) |
| dbdiagram.io (DBML) | https://dbdiagram.io/ | Chuẩn viết sơ đồ ERD bằng code (DBML) kiểm soát bằng Git |
| Prisma Docs | https://www.prisma.io/docs | Schema-as-code, quản lý migration & type-safe data access |
| DrawSQL | https://drawsql.app/ | Trực quan hoá và rà soát ERD theo nhóm |
| DBeaver | https://dbeaver.io/ | Kiểm tra thực tế schema, index, execution plan trên PostgreSQL/SQL |
| SchemaSpy | https://schemaspy.org/ | Sinh tài liệu ERD & phát hiện bất thường (bảng mồ côi, thiếu FK nội miền) tự động trong CI |

## 2. DDD, Bounded Context & Chủ quyền Dữ liệu (→ `01`, `du-an/*`)

| Tài liệu / Kho nguồn | Liên kết chính thống | Vai trò trong Skill |
|---|---|---|
| Martin Fowler — Bounded Context | https://martinfowler.com/bliki/BoundedContext.html | Định nghĩa ranh giới mô hình miền và Context Map |
| SAP Curated DDD Resources | https://github.com/SAP/curated-resources-for-domain-driven-design | Tài liệu chuẩn DDD chiến lược & chiến thuật |
| DDD Crew | https://github.com/ddd-crew | Bounded Context Canvas, EventStorming, Context Mapping |
| Microsoft Azure — Data Considerations for Microservices | https://learn.microsoft.com/en-us/azure/architecture/microservices/design/data-considerations | Chiến lược dữ liệu, nhất quán cuối cùng, lựa chọn công nghệ lưu trữ theo miền |
| Microsoft .NET — Data Sovereignty per Microservice | https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/data-sovereignty-per-microservice | Nền tảng **Luật Sàn S1**: mỗi app/service sở hữu dữ liệu độc lập, không đụng chạm DB của nhau |
| Microsoft .NET — Infrastructure Persistence Layer Design | https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/infrastructure-persistence-layer-design | Mẫu Repository, Unit of Work, tách Domain Model khỏi Persistence Model |
| microservices.io — Database per Service | https://microservices.io/patterns/data/database-per-service.html | Mô hình tách dữ liệu theo dịch vụ / ứng dụng (Database / Schema / Collection isolation) |
| microservices.io — Shared Database | https://microservices.io/patterns/data/shared-database.html | Nhận diện anti-pattern Shared Database & lý do gây chết chùm khi sửa/xoá dữ liệu |

## 3. PostgreSQL & MongoDB Chính thống (→ `03`, `04`)

| Tài liệu / Kho nguồn | Liên kết chính thống | Vai trò trong Skill |
|---|---|---|
| PostgreSQL — Data Definition (DDL) | https://www.postgresql.org/docs/current/ddl.html | Bảng, schema, kiểu dữ liệu, kế thừa, partitioning, bảng hệ thống |
| PostgreSQL — Constraints | https://www.postgresql.org/docs/current/ddl-constraints.html | `CHECK`, `NOT NULL`, `UNIQUE`, `PRIMARY KEY`, `FOREIGN KEY`, `EXCLUDE` |
| PostgreSQL — Indexes | https://www.postgresql.org/docs/current/indexes.html | B-Tree, GIN, GiST, BRIN, Partial, Expression, Covering (`INCLUDE`), `CONCURRENTLY` |
| MongoDB — Data Modeling | https://www.mongodb.com/docs/manual/data-modeling/ | Nguyên lý document model, Embed vs Reference |
| MongoDB — Schema Design Process | https://www.mongodb.com/docs/manual/data-modeling/schema-design-process/ | Quy trình thiết kế dẫn dắt bởi workload (access patterns trước, schema sau) |
| MongoDB — Best Practices | https://www.mongodb.com/docs/manual/data-modeling/best-practices/ | Chống mảng tăng vô hạn, tránh quá nhiều collection/lookup, kích thước BSON, index |
| MongoDB — Design Patterns | https://www.mongodb.com/docs/manual/data-modeling/design-patterns/ | Extended Reference, Subset, Bucket, Computed, Outlier, Attribute, Polymorphic, Schema Versioning, Tree, Approximation |

## 4. Kiến trúc Phân tán, Tích hợp & Scale (→ `08`)

| Tài liệu / Kho nguồn | Liên kết chính thống | Vai trò trong Skill |
|---|---|---|
| Microsoft Azure — CQRS Pattern | https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs | Tách mô hình Ghi (Command) và Đọc (Query/Read-Model/Projection) |
| microservices.io — Saga Pattern | https://microservices.io/patterns/data/saga.html | Giao dịch phân tán nhiều bước + hành động bù trừ (Compensating Transactions) |
| microservices.io — Transactional Outbox | https://microservices.io/patterns/data/transactional-outbox.html | Đảm bảo ghi DB + phát sự kiện nguyên tử, triệt tiêu lỗi dual-write |
| microservices.io — API Gateway Pattern | https://microservices.io/patterns/apigateway.html | Cổng vào thống nhất, BFF, định tuyến, xác thực biên |
| Microsoft Azure — API Gateway | https://learn.microsoft.com/en-us/azure/architecture/microservices/design/gateway | Gateway Routing, Aggregation, Offloading, tránh gateway thành monolith thứ hai |
| Microsoft Azure — Anti-Corruption Layer (ACL) | https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer | Lớp dịch ranh giới cô lập mô hình nghiệp vụ giữa hai app/miền |
| AsyncAPI Specification (Docs & GitHub) | https://www.asyncapi.com/docs/reference/specification/latest · https://github.com/asyncapi/asyncapi | Hợp đồng chuẩn cho Event-Driven API (Kafka, RabbitMQ, NATS, Redis Streams, Webhook) |

## 5. Thiết kế API, Hợp đồng & Chuẩn HTTP (→ `05`, `06`)

| Tài liệu / Kho nguồn | Liên kết chính thống | Vai trò trong Skill |
|---|---|---|
| Zalando RESTful API Guidelines (Docs & GitHub) | https://opensource.zalando.com/restful-api-guidelines/ · https://github.com/zalando/restful-api-guidelines | API-First, quy tắc đặt tên, tương thích ngược, phân trang, observability, Problem JSON |
| Google API Improvement Proposals (Site & GitHub) | https://google.aip.dev/ · https://github.com/aip-dev/google.aip.dev | Resource-Oriented Design, Standard & Custom Methods, Field Masks, LRO, Idempotency, Filtering |
| Microsoft REST & Azure API Guidelines | https://github.com/microsoft/api-guidelines · https://github.com/microsoft/api-guidelines/tree/vNext/azure | Versioning, Async 202 + Operation-Location, PATCH semantics, Optimistic Concurrency (ETag) |
| OpenAPI Specification (Spec & GitHub) | https://spec.openapis.org/oas/latest.html · https://github.com/OAI/OpenAPI-Specification | Hợp đồng REST chính thức (OAS 3.1 + JSON Schema 2020-12) |
| Swagger Editor & Codegen | https://editor.swagger.io/ · https://github.com/swagger-api/swagger-codegen | Soạn thảo và sinh SDK/server stub từ OpenAPI |
| Stoplight Prism | https://github.com/stoplightio/prism | Mock server & validation proxy trực tiếp từ OpenAPI |
| Spectral API Linter | https://github.com/stoplightio/spectral | Lint hợp đồng OpenAPI/AsyncAPI tự động trong CI |
| JSON:API Specification | https://jsonapi.org/format/ | Chuẩn compound documents / sparse fieldsets khi hệ thống cần graph-like REST |
| HTTP Semantics — RFC 9110 | https://www.rfc-editor.org/rfc/rfc9110 | Ngữ nghĩa Method (Safe/Idempotent), Status Codes, Caching, Conditional Requests |
| HTTP Problem Details — RFC 9457 | https://www.rfc-editor.org/rfc/rfc9457 | Chuẩn cấu trúc lỗi `application/problem+json` |
| HTTP Status Codes — MDN | https://developer.mozilla.org/en-US/docs/Web/HTTP/Status | Bảng tra cứu chính xác mã trạng thái HTTP |
| Google API Errors | https://cloud.google.com/apis/design/errors | Mô hình mã lỗi phân cấp, lý do máy đọc được (`ErrorInfo`, `BadRequest`, `RetryInfo`) |

## 6. Bảo mật API & Xác thực (→ `07`)

| Tài liệu / Kho nguồn | Liên kết chính thống | Vai trò trong Skill |
|---|---|---|
| OWASP API Security Top 10 | https://owasp.org/www-project-api-security/ | 10 nhóm lỗ hổng chí mạng API1..API10 (BOLA, Broken Auth, BOPLA, BFLA, SSRF...) |
| OWASP REST Security Cheat Sheet | https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html | Checklist bảo mật vận hành cho REST API (TLS, Content-Type, CORS, Headers, Input Validation) |
| OAuth 2.0 & Security BCP — RFC 9700 | https://oauth.net/2/ · https://www.rfc-editor.org/rfc/rfc9700.html | Chuẩn uỷ quyền hiện đại (bắt buộc PKCE, bỏ Implicit/ROPC, phòng chống token replay) |
| OpenID Connect Core 1.0 | https://openid.net/specs/openid-connect-core-1_0.html | Xác thực danh tính, ID Token, Discovery & JWKS |
| JSON Web Token (JWT) — RFC 7519 | https://www.rfc-editor.org/rfc/rfc7519.html | Chuẩn cấu trúc, ký số và kiểm chứng JWT an toàn |

## 7. Kiểm thử Hợp đồng & Tự động hoá Chất lượng API (→ `09`)

| Tài liệu / Kho nguồn | Liên kết chính thống | Vai trò trong Skill |
|---|---|---|
| Pact Contract Testing | https://docs.pact.io/ | Consumer-Driven Contract Testing chống gãy tích hợp giữa các app/service |
| Schemathesis | https://github.com/schemathesis/schemathesis | Property-based & fuzz testing tự động từ OpenAPI/GraphQL |
| Postman & Newman | https://www.postman.com/ · https://github.com/postmanlabs/newman | Bộ kiểm thử kịch bản API (smoke/E2E) chạy được trong CI |
| Dredd | https://github.com/apiaryio/dredd | Xác minh backend khớp 100% tài liệu OpenAPI |
| Springdoc OpenAPI | https://springdoc.org/ | Sinh & đồng bộ OpenAPI trong hệ sinh thái Spring Boot (tương đương FastAPI / NestJS Swagger / Laravel Scramble) |
