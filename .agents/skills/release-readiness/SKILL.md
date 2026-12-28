---
name: release-readiness
description: Use for APK/build artifacts, production readiness, release checklists, and deployment proposals.
---

# Release Readiness

Assess whether a change is genuinely ready for preview, build, release, or deployment.

## Readiness checklist
1. Confirm the target artifact and environment; distinguish preview, local build, test artifact, and production release.
2. Verify clean install, full relevant tests, build, dependency/license audit, security review, and documented known limitations.
3. Confirm mobile/browser compatibility and any required real-device tests.
4. Check versioning, configuration, rollback, monitoring, privacy disclosures, and ownership of operational tasks.
5. Produce a go/no-go report with exact evidence and remaining gates.

## Project-specific release gates
LINKORA is out of active scope and must not be restored or developed. SEO changes stay drafts; do not change WordPress content or settings.

A successful CI run is not proof of production readiness. Do not publish, deploy, merge, or distribute without explicit approval.
