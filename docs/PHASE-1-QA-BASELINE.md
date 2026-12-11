# Toolwise Daily — Phase 1 QA baseline

Date: 2026-12-10
Repository: https://github.com/anasmalwadawala-maker/toolwise-daily-tools-
Baseline branch: main
Baseline file: index.html
Baseline blob: ccaa4df76b30eaa6d4b2e64c8b2274c7556cd1ed

## Confirmed structure
- Static, responsive HTML/CSS/vanilla JavaScript application.
- README documents 50 tools across PDF, Image, Text, Calculators, and Creator & SEO.
- Three browser libraries are loaded from cdnjs: pdf-lib 1.17.1, PDF.js 3.11.174, and QRCode.js 1.0.0.
- README states there is no account system, server-side storage, analytics, advertising, or affiliate tracking.
- PDF compression is structural re-save, not image downsampling, and may not reduce file size.
- PDF-to-JPG is limited to 10 pages per run.
- Text generators use templates rather than generative AI.
- WordPress.com Free cannot host arbitrary custom JavaScript in normal page content; the app is separately hosted and linked from WordPress.

## Static checks completed
- index.html size: 36,113 characters.
- 4 script elements: 3 external CDN dependencies and 1 inline application script.
- 1 file input detected.
- 6 button elements detected in the source template.
- 22 named JavaScript function declarations detected.
- No eval() use detected.
- No inline HTML event attributes detected.
- No insecure http:// external URLs detected.
- Dynamic template IDs such as `${id}` are expected; static duplicate-ID counting must distinguish template placeholders from rendered DOM.
- 5 assignments to innerHTML detected. Review each for safe escaping/sanitization before accepting untrusted input.

## Items requiring runtime testing
1. Exercise all 50 tools on Android Chrome and desktop Chromium.
2. Verify CDN failure states and user-facing error messages.
3. Test malformed, oversized, empty, and unsupported files.
4. Verify PDF page-range validation and 10-page rendering limit.
5. Verify image output dimensions, MIME types, and download names.
6. Test generated text/QR output and copy/download behavior.
7. Check keyboard navigation, labels, focus states, and contrast.
8. Run browser console/network checks and confirm no unexpected third-party data transfer.

## Monetization and privacy gaps
- No analytics or conversion measurement is present in the README baseline.
- No affiliate tracking is present in the README baseline.
- Affiliate links must be relevant, clearly disclosed, and must not imply endorsement or testing that did not occur.
- Do not introduce invasive tracking, collect uploaded user files, or send file contents to a server without a clear privacy need and disclosure.
- Preserve all 50 tools. Do not deploy this branch without separate approval.

## Decision
Audit baseline recorded. This document is not evidence that all 50 tools passed runtime testing. Runtime tests and fixes must be recorded individually before launch readiness can be claimed.


## Phase 1 follow-up: targeted hardening (2026-12-10)

Reviewed the 50-tool source and made a limited patch on this isolated branch:

- Percentage calculator now requires all four numeric inputs and rejects a zero denominator instead of displaying an undefined percentage.
- GST calculator validates non-negative amounts and a 0–100% rate.
- Discount calculator validates non-negative prices and a 0–100% discount.
- Profit-margin calculator rejects missing/negative numeric values.
- Random-number generator requires safe integers, validates the range and caps the span at 1 billion.
- Time-duration calculator now requires both valid time values.
- Wi-Fi QR generation escapes reserved characters in SSID/password fields before building the Wi-Fi QR payload.

Commit: `c50073d`.

## Verification status

- Source-level review: 50 tool definitions are present in 5 categories.
- Patch application: successful; updated GitHub file commit returned.
- Runtime/browser tests: **not yet run**. The connected repository actions do not provide a browser session in this workflow, and a successful file update is not a runtime test.
- PDF/QR CDN loading, file downloads, mobile layout, browser back/forward, and all 50 tool workflows remain to be exercised in a real browser before launch.
- Production WordPress pages and the default GitHub `main` branch were not changed.


## Chromium browser QA — first live run

A real Chromium run uncovered and helped fix a genuine app defect: when switching tools, a new event handler could bind to the previous tool's stale button, then disappear when the work area was replaced. The app now clears the previous tool DOM before registering the next tool's deferred handlers (commit e4f25a4).

Verified browser checks on that code commit:
- All 50 tool cards opened a real interface (50/50).
- Percentage, GST, discount and overnight time-duration calculations returned expected outputs.
- Wi-Fi QR payload correctly escaped reserved SSID/password characters.
- Mobile viewport had no horizontal overflow, and browser Back restored the tool listing.

Two added file-processing tests (image resize and PDF merge) did not reach the tools because the test harness attempted to click a hidden Back button while already on the listing page. The harness navigation was corrected; these file-processing tests must pass in a subsequent run before the file workflows can be marked verified.

The overall browser workflow is therefore not yet green. Do not treat the four passing checks as proof that all 50 tools' full workflows are verified.
