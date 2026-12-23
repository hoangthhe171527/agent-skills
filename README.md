<p align="center">
  <img src="assets/hero-banner.jpg" alt="agent-skills — Production Standards for Antigravity, Claude Code & Codex" width="100%" />
</p>

<h1 align="center">agent-skills</h1>

<p align="center">
  <strong>Production-grade Engineering &amp; Design Standards for AI Coding Agents</strong><br/>
  Bộ skill chuẩn kỹ thuật &amp; thiết kế dùng chung cho <strong>Antigravity</strong> · <strong>Claude Code</strong> · <strong>Codex</strong> (Song ngữ EN / VI)
</p>

<p align="center">
  <a href="#skills-at-a-glance--tổng-quan"><img src="https://img.shields.io/badge/skills-4%20core%20standards-0EA5E9?style=flat-square" alt="Skills: 4" /></a>
  <a href="#install--cài-đặt"><img src="https://img.shields.io/badge/agents-Antigravity%20%7C%20Claude%20Code%20%7C%20Codex-6366F1?style=flat-square" alt="Supported Agents" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-10B981?style=flat-square" alt="License: MIT" /></a>
</p>

---

> Each top-level folder is a self-contained, progressive-disclosure skill (`SKILL.md` + `references/` + `templates/` + `scripts/`).  
> Mỗi thư mục cấp 1 là một skill độc lập, đọc đúng phần cần dùng để tiết kiệm token và chạy được trực tiếp trên mọi dự án.

---

## Skills at a glance / Tổng quan

| Skill | Focus / Trọng tâm | Stack / Phạm vi | Version | Entry |
|---|---|---|---|---|
| 🎨 [`uiux-web`](uiux-web/) | Web UI/UX Standard (WCAG 2.2 · W3C APG · NN/g · Baymard · Modern Web Baseline) — logo gate, HTML artifact-first, automated browser/token checks, Gate + `Q ≥ 80` | SaaS, ERP, CRM, WMS, LMS, Admin, Dashboard, Landing / Marketing | `2.13.0` | [`SKILL.md`](uiux-web/SKILL.md) |
| 📱 [`uiux-app-mobile`](uiux-app-mobile/) | Native Mobile UI Standard (iOS HIG · Material 3 · WCAG 2.2 · ~300 app benchmarks) — thumb-zone, 390×844 artifact-first, platform parity, static linter | Flutter, SwiftUI, Jetpack Compose, React Native / Expo | `2.12.0` | [`SKILL.md`](uiux-app-mobile/SKILL.md) |
| 🏛️ [`backend-db-architecture`](backend-db-architecture/) | Backend, API & Database Architecture Standard — DDD/Data Sovereignty (Wipe-Test), PostgreSQL & MongoDB deep guides, OpenAPI 3.1, RFC 9457, OWASP Top 10, Outbox/Saga/CQRS, Pact/Schemathesis/Spectral | PostgreSQL, MongoDB, Polyglot; Modular Monolith → Microservices | `1.2.0` | [`SKILL.md`](backend-db-architecture/SKILL.md) |
| ⚡ [`lean-task`](lean-task/) | Default Working Mode & Token-Efficient Execution Loop — 7-step ground-truth workflow, happy + failure live verification matrix (Logic & UI), scoped checks, checkpoints & decision log | Any feature, bug fix, investigation, refactor, or multi-phase project | `1.2.0` | [`SKILL.md`](lean-task/SKILL.md) |

---

## Skills in detail / Chi tiết từng skill

### 🎨 `uiux-web` — Web UI/UX Engineering & Audit Standard

<p align="center">
  <a href="uiux-web/SKILL.md">
    <img src="assets/skill-uiux-web.jpg" alt="uiux-web — Web UI/UX Standard Showcase" width="100%" />
  </a>
</p>

- **EN:** Complete Web UI/UX standard spanning application surfaces (`[app]`), marketing (`[mkt]`), and editorial (`[nd]`). Enforces a strict **brand/logo gate**, **HTML comparison artifact before modifying code**, **13 industry packs** (`erp-b2b`, `crm`, `kho-pos`, `lms`, `fintech`, `ecom`, `y-te`, etc.), automated token/contrast/real-Chrome inspection scripts (`uiux-web/scripts/`), and an objective Gate (`CHẶN` / `SỬA` / `ĐẠT`) + Quality Score (`Q ≥ 80`).
- **VI:** Chuẩn thiết kế & nghiệm thu giao diện Web toàn diện: cổng Logo/thương hiệu, quy trình xuất **HTML Artifact đối chiếu trước — duyệt xong mới sửa code**, 13 gói ngành, bộ script kiểm token/tương phản/chụp đo Chrome thật và chấm điểm khách quan (`ĐẠT` + `Q ≥ 80`).
- **Quick links:** [`SKILL.md`](uiux-web/SKILL.md) · [`references/`](uiux-web/references/) · [`scripts/`](uiux-web/scripts/) · [`templates/`](uiux-web/templates/)

---

### 📱 `uiux-app-mobile` — Native Mobile UI Standard

<p align="center">
  <a href="uiux-app-mobile/SKILL.md">
    <img src="assets/skill-uiux-app-mobile.jpg" alt="uiux-app-mobile — Native Mobile UI Standard Showcase" width="100%" />
  </a>
</p>

- **EN:** Native mobile UI standard distilled from ~300 top-grossing app benchmarks + Apple HIG + Material 3 + WCAG 2.2. Enforces **thumb-zone ergonomics**, **one-way navigation doors**, exact number/currency formatting without truncation, store-compliant permission priming, Light / Dark / High-Contrast parity, 390×844 comparison artifacts, 16 screen templates, industry packs, and modular brand packs (`goi/`).
- **VI:** Chuẩn UI cho ứng dụng điện thoại gốc (Flutter, SwiftUI, Jetpack Compose, React Native / Expo): vùng ngón cái, cửa điều hướng một chiều, hiển thị số/tiền đủ không cắt, xin quyền đúng chuẩn store, 16 khuôn màn + gói ngành + gói thương hiệu, artifact 390×844 và nghiệm thu ≥ 80/100.
- **Quick links:** [`SKILL.md`](uiux-app-mobile/SKILL.md) · [`references/`](uiux-app-mobile/references/) · [`goi/`](uiux-app-mobile/goi/) · [`scripts/`](uiux-app-mobile/scripts/) · [`templates/`](uiux-app-mobile/templates/)

---

### 🏛️ `backend-db-architecture` — Backend, API & Database Architecture Standard

<p align="center">
  <a href="backend-db-architecture/SKILL.md">
    <img src="assets/skill-backend-db-architecture.jpg" alt="backend-db-architecture — Data Sovereignty, PostgreSQL, MongoDB & API Standard Showcase" width="100%" />
  </a>
</p>

- **EN:** End-to-end architecture standard for **Auditing, Greenfield Design, Zero-Downtime Maintenance & Scaling**. Enforces **Data Sovereignty & Wipe-Test Isolation** (e.g., wiping Management DB leaves LMS 100% live via isolated DBs, JWKS auth, Transactional Outbox, AsyncAPI events & Anti-Corruption Layer), dedicated **PostgreSQL** and **MongoDB** deep design manuals, unified API standards (Zalando, Google AIP, Microsoft REST, OpenAPI 3.1, RFC 9110/9457, OWASP API Top 10, OAuth 2.0 RFC 9700, JWT RFC 7519, Saga, CQRS, Pact, Schemathesis, Spectral), plus automated repo scanner (`detect-backend-context.mjs`) and deterministic 12-axis scorer (`score-audit.mjs`).
- **VI:** Bộ chuẩn kiến trúc Backend, API & Database cho cả 4 vòng đời (**Đánh giá · Tạo mới · Bảo trì/Tách DB · Scale**): bắt buộc **Chủ quyền dữ liệu & Kiểm thử Xoá Sạch (Wipe-Test)** (xoá sạch dữ liệu app Quản lý thì app LMS vẫn hoạt động bình thường), tài liệu chuyên sâu riêng cho **PostgreSQL** và **MongoDB** kèm khuôn dự án (`LMS + Quản lý`, `ERP/Tài chính`, `E-commerce`, `SaaS Multi-tenant`), chuẩn API/Bảo mật/Phân tán chính thống, script quét ngữ cảnh và bộ tính điểm 12 trục tự động.
- **Quick links:** [`SKILL.md`](backend-db-architecture/SKILL.md) · [`references/`](backend-db-architecture/references/) · [`du-an/lms-va-quan-ly.md`](backend-db-architecture/references/du-an/lms-va-quan-ly.md) · [`scripts/`](backend-db-architecture/scripts/) · [`templates/`](backend-db-architecture/templates/)

---

### ⚡ `lean-task` — Token-Efficient Execution & Live Verification Loop

<p align="center">
  <a href="lean-task/SKILL.md">
    <img src="assets/skill-lean-task.jpg" alt="lean-task — 7-Step Ground-Truth Execution Loop & Verification Matrix" width="100%" />
  </a>
</p>

- **EN:** Default working mode for executing any task end-to-end at the lowest token cost while producing real proof that the product works. Enforces a **7-step ground-truth loop** (Task → Ground Truth → Scope & Blast Radius → Plan Gate → Scoped Build → Two-Pass Live Verification `[Logic + UI]` → Checkpoint), mandatory **write → reload → read-back** proof, failure-case test matrices (Permission, Invalid Input, Conflict, Business Rule, Dependency Down, Boundary), strict pause gates for irreversible actions, and resumable checkpoints + decision logs.
- **VI:** Chế độ làm việc mặc định tối ưu token nhưng luôn đòi hỏi bằng chứng thực tế: vòng lặp **7 bước bám sát hiện trạng thật**, ma trận kiểm thử đủ ca thành công và thất bại (Logic + UI), chứng minh **ghi → tải lại → đọc lại** trên bề mặt thật, chạy test đúng phạm vi sửa, chốt **Checkpoint** & nhật ký quyết định để tiếp tục gọn giữa các phiên.
- **Quick links:** [`SKILL.md`](lean-task/SKILL.md) · [`references/playbooks.md`](lean-task/references/playbooks.md)

---

## Install / Cài đặt

Pick the agent discovery root(s) you use:
- **Antigravity:** `~/.gemini/config/skills/<skill>`
- **Claude Code:** `~/.claude/skills/<skill>`
- **Codex / Cross-agent:** `~/.agents/skills/<skill>`

### A. Symlink / Junction (Recommended — single source of truth / Khuyến nghị)

**macOS / Linux:**
```bash
git clone https://github.com/hoangthhe171527/agent-skills.git ~/code/agent-skills

for root in ~/.gemini/config/skills ~/.claude/skills ~/.agents/skills; do
  mkdir -p "$root"
  for s in uiux-web uiux-app-mobile backend-db-architecture lean-task; do
    ln -sfn ~/code/agent-skills/$s "$root/$s"
  done
done
```

**Windows (PowerShell — directory junction, no admin required / không cần quyền admin):**
```powershell
git clone https://github.com/hoangthhe171527/agent-skills.git "$env:USERPROFILE\code\agent-skills"

$roots = @(
  "$env:USERPROFILE\.gemini\config\skills",
  "$env:USERPROFILE\.claude\skills",
  "$env:USERPROFILE\.agents\skills"
)
$skills = @("uiux-web", "uiux-app-mobile", "backend-db-architecture", "lean-task")

foreach ($r in $roots) {
  New-Item -ItemType Directory -Force -Path $r | Out-Null
  foreach ($s in $skills) {
    $dst = Join-Path $r $s
    if (-not (Test-Path $dst)) {
      New-Item -ItemType Junction -Path $dst -Target "$env:USERPROFILE\code\agent-skills\$s" | Out-Null
    }
  }
}
```

### B. Copy directly / Chép trực tiếp
Copy any skill folder (`uiux-web`, `uiux-app-mobile`, `backend-db-architecture`, `lean-task`) into your personal skills folder or `<project>/.agents/skills/` to share directly inside a team repository.

---

## License
MIT — see [LICENSE](LICENSE).
