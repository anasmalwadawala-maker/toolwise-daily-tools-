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
