# Toolwise Daily — Agent Skills

This repository includes shared, reusable skills under `.agents/skills/`. Read the repository-root `AGENTS.md` first: it remains the authoritative project contract and takes precedence over generic workflow suggestions. These skills complement it; they do not replace project-specific instructions or authorize restricted actions.

## Skill routing

| Skill | Use |
|---|---|
| `project-autopilot` | Planning, sequencing, milestone execution and progress |
| `github-orchestrator` | Branches, commits, PRs and CI follow-through |
| `root-cause-debugger` | Reproduction, causal diagnosis and regression fixes |
| `quality-gate-engineer` | Automated/manual validation and evidence |
| `research-and-architecture` | Upstream research and technical decisions |
| `security-and-approval-guard` | Privacy, security, cost and approval gates |
| `release-readiness` | Build, preview and release go/no-go |

## Specialist skills
- `web-seo-accessibility-auditor`: crawlability, indexability, technical SEO, semantic HTML, mobile usability and measured page performance. Keep WordPress edits as drafts and never publish or modify live CMS content.
- `accessibility-auditor`: keyboard/screen-reader support, contrast, text scaling, forms and accessible controls.
- `performance-profiler`: measurement-led browser performance, loading, memory and rendering checks.
- `dependency-health-auditor`: vulnerability, license, provenance and maintenance checks before dependency changes.
- `test-driven-developer`: regression-first tests and red/green/refactor workflow.

## Project-specific source of truth

- `AGENTS.md`: scope, preservation rules, engineering workflow, safety and approval boundaries.
- `README.md`: implemented capabilities, local setup and known limitations.
- Existing tests and CI workflows: executable validation evidence.

## Execution rules

- Inspect the current branch, open PRs and recent history before editing.
- Work on isolated feature branches and preserve unrelated work.
- Add regression coverage for behavior changes and report actual commands/results.
- Do not invent capabilities, test results, benchmark results or deployment status.
- Respect the repository-specific constraints in `AGENTS.md`; when instructions conflict, stop and clarify rather than weakening safeguards.
- No spending, merge, production deployment, public release, destructive changes, history rewrites or secret exposure without explicit approval.
