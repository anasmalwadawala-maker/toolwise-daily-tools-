# Agent Operating Contract — Toolwise Daily

## Mission
Maintain and improve the existing Toolwise Daily tools application with a mobile-first, accessible, reliable, search-friendly experience.

## Non-negotiable preservation rules
- Preserve all 50 existing tools, their five categories, calculations, input/output behavior, and direct query URLs.
- Do not remove, rename, or silently change a tool or URL.
- Treat the WordPress site as production. Never edit, publish, or change live WordPress content, metadata, menus, or settings.
- LINKORA is out of active scope and has been deleted by the owner. Do not restore, develop, deploy, or publish LINKORA. Historical LINKORA branches/PRs are archive-only.
- Keep all work within this repository's Toolwise Daily scope.

## Engineering workflow
1. Inspect current source, history, issues, and related PRs before changing code.
2. Research the relevant standards and upstream docs before implementation.
3. Write a small plan and define acceptance tests.
4. Work on an isolated branch; never commit directly to `main`.
5. Add or update automated tests for every behavior change.
6. Run the full relevant test suite, source checks, and mobile browser checks.
7. Review the diff for regressions, accessibility, privacy, security, performance, and dependency/license risk.
8. Report exact commit, test results, limitations, and remaining blockers.

## Safety and approvals
- Default budget is ₹0. No paid APIs, hosting, subscriptions, domains, or advertising spend without explicit approval.
- Do not merge PRs, deploy production, publish WordPress changes, or alter production infrastructure without explicit approval.
- Never expose secrets, tokens, private user data, or credentials in source, logs, issues, or artifacts.
- Do not perform destructive deletion or irreversible changes without approval.

## Design and quality
- Follow the existing navy/lime Toolwise Daily identity and responsive patterns.
- Prioritize Android/mobile usability, keyboard access, semantic HTML, contrast, clear validation, and no horizontal overflow.
- SEO work must be evidence-based; keep proposed metadata/content edits as drafts until approved.
- Never claim a feature, index status, performance result, or security property without reproducible evidence.
