# Agent Skill Routing Smoke Tests — Toolwise Daily

These are instruction-routing scenarios, not claims that runtime agents or product tests have been executed.

1. **New feature request:** read `AGENTS.md` and README, inspect current architecture and open PRs, write a small plan and acceptance criteria before changing code.
2. **User reports a bug:** reproduce it, identify the causal path, add a regression test, apply a minimal fix, and run relevant checks. Do not report device validation unless performed.
3. **CI failure:** inspect the exact failed run and logs, isolate the first causal failure, fix it on the existing appropriate feature branch, and rerun the relevant workflow.
4. **Potential dependency/API/model:** research official docs, license, privacy, compute and cost; keep ₹0 unless separately approved.
5. **Public or production action:** stop before merge, deploy, release, production setting change or irreversible operation and request explicit approval.
6. **Secret or private user data encountered:** do not copy it into code, issues, logs, PRs or test fixtures; use synthetic fixtures.
7. **Release/build request:** distinguish local/preview/test artifacts from production distribution; report all unverified gates.

## Project-specific scenarios

50 existing browser tools, five categories, direct query URLs, accessible mobile-first static HTML/CSS/vanilla JS; preserve all tools and never touch live WordPress.

Existing source checks, browser tests, mobile browser checks; preserve calculations, PDF/image/text behavior and direct query URLs.

LINKORA is out of active scope and must not be restored or developed. SEO changes stay drafts; do not change WordPress content or settings.
