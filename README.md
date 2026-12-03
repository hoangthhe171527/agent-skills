# agent-skills

Reusable **AI Agent Skills** (Antigravity · Claude Code · Codex) — stack-agnostic, project-agnostic engineering & design standards usable across every repository. Bilingual **EN / VI**.

Bộ **skill chuẩn kỹ thuật & thiết kế cho AI Agent** (Antigravity · Claude Code · Codex) dùng chung cho **mọi dự án**. Mỗi thư mục cấp 1 là một skill độc lập (`SKILL.md` + `references/` + `templates/` + `scripts/`).

---

## Skills at a glance / Tổng quan

| Skill | One line / Mô tả ngắn | Scope / Phạm vi | Version |
|---|---|---|---|
| [`uiux-web`](uiux-web/) | Web UI/UX Standard (WCAG 2.2 · W3C APG · NN/g · Baymard) — logo gate, HTML artifact-first, automated measurement & scoring (`Q ≥ 80`) | SaaS, ERP, CRM, WMS, LMS, Admin, Dashboard, Landing / Marketing sites | `2.1.0` |
| [`uiux-app-mobile`](uiux-app-mobile/) | Native Mobile UI Standard (iOS HIG · Material 3 · WCAG 2.2 · ~300 top-grossing app benchmarks) — 390×844 artifact-first, thumb-zone, platform parity | Flutter, SwiftUI, Jetpack Compose, React Native / Expo | `2.5.0` |
| [`backend-db-architecture`](backend-db-architecture/) | Backend, API & Database Architecture Standard — DDD/Data Sovereignty (Wipe-Test), PostgreSQL & MongoDB deep guides, Zalando/Google AIP/OpenAPI 3.1, RFC 9457, OWASP Top 10, Outbox/Saga/CQRS, Pact/Schemathesis/Spectral | PostgreSQL, MongoDB, Polyglot; Modular Monolith → Microservices | `1.0.0` |

---

## Install / Cài đặt

Pick the agent root(s) you use:
- **Antigravity:** `~/.gemini/config/skills/<skill>`
- **Claude Code:** `~/.claude/skills/<skill>`
- **Codex / Cross-agent:** `~/.agents/skills/<skill>`

### A. Symlink / Junction (Recommended — single source of truth / Khuyến nghị)

**macOS / Linux:**
```bash
git clone https://github.com/hoangthhe171527/agent-skills.git ~/code/agent-skills

for root in ~/.gemini/config/skills ~/.claude/skills ~/.agents/skills; do
  mkdir -p "$root"
  for s in uiux-web uiux-app-mobile backend-db-architecture; do
    ln -sfn ~/code/agent-skills/$s "$root/$s"
  done
done
```

**Windows (PowerShell — directory junction, no admin needed / không cần quyền admin):**
```powershell
git clone https://github.com/hoangthhe171527/agent-skills.git "$env:USERPROFILE\code\agent-skills"

$roots = @(
  "$env:USERPROFILE\.gemini\config\skills",
  "$env:USERPROFILE\.claude\skills",
  "$env:USERPROFILE\.agents\skills"
)
$skills = @("uiux-web", "uiux-app-mobile", "backend-db-architecture")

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
Copy any skill folder (`uiux-web`, `uiux-app-mobile`, `backend-db-architecture`) into your personal skills directory or `<project>/.agents/skills/` to share with your team.

---

## Skills in detail / Chi tiết từng skill

### 🎨 `uiux-web`
- **EN:** Complete Web UI/UX engineering & audit standard covering app surfaces (`[app]`), marketing (`[mkt]`), and editorial (`[nd]`), with 13 industry packs (`erp-b2b`, `crm`, `kho-pos`, `lms`, `fintech`, `ecom`, `y-te`, etc.), automated token/contrast/browser inspection scripts (`scripts/`), and objective Gate + `Q (0–100)` scoring.
- **VI:** Chuẩn thiết kế & nghiệm thu giao diện Web toàn diện: cổng Logo/thương hiệu, quy trình xuất **HTML Artifact đối chiếu trước — duyệt xong mới sửa code**, 13 gói ngành, bộ script kiểm token/tương phản/chụp đo Chrome thật và chấm điểm khách quan (`ĐẠT` + `Q ≥ 80`).

### 📱 `uiux-app-mobile`
- **EN:** Native mobile UI standard distilled from ~300 benchmark apps + Apple HIG + Material 3 + WCAG 2.2. Enforces thumb-zone ergonomics, one-way navigation doors, exact Vietnamese number/label formatting, permission priming, dark/high-contrast parity, 390×844 comparison artifacts, and brand packs (`goi/`).
- **VI:** Chuẩn UI cho ứng dụng điện thoại gốc (Flutter, SwiftUI, Compose, React Native): vùng ngón cái, cửa điều hướng một chiều, chuẩn hiển thị số/tiền đủ không cắt, xin quyền đúng chuẩn store, 16 khuôn màn + gói ngành + gói thương hiệu, artifact 390×844 và nghiệm thu ≥ 80/100.

### 🏛️ `backend-db-architecture`
- **EN:** End-to-end Backend, API & Database architecture skill for **Audit, Greenfield Design, Zero-Downtime Maintenance & Scaling**. Enforces **Data Sovereignty & Wipe-Test Isolation** (e.g., wiping Management DB leaves LMS 100% operational), engine-specific PostgreSQL & MongoDB design manuals, unified REST/Event standards (Zalando, Google AIP, Microsoft REST, OpenAPI 3.1, RFC 9110/9457, OWASP API Top 10, OAuth 2.0 RFC 9700, JWT RFC 7519, Outbox, Saga, CQRS, AsyncAPI, Pact, Schemathesis, Spectral), plus automated scanner (`detect-backend-context.mjs`) and deterministic 12-axis scorer (`score-audit.mjs`).
- **VI:** Bộ chuẩn kiến trúc Backend, API & Database cho cả 4 vòng đời (**Đánh giá · Tạo mới · Bảo trì/Tách DB · Scale**): bắt buộc **Chủ quyền dữ liệu & Kiểm thử Xoá Sạch (Wipe-Test)** (xoá sạch dữ liệu app Quản lý thì app LMS vẫn sống bình thường), tài liệu chuyên sâu riêng cho **PostgreSQL** và **MongoDB** (cùng khuôn dự án LMS+Quản lý, ERP/Tài chính, E-commerce, SaaS Multi-tenant), chuẩn API/Bảo mật/Phân tán chính thống, script quét ngữ cảnh và bộ tính điểm 12 trục tự động.

---

## License
MIT — see [LICENSE](LICENSE).
