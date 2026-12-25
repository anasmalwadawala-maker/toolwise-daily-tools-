# Toolwise Daily browser test suite

## Purpose
A zero-dependency browser smoke-test page for the 50-tool app. It is isolated under `tests/` and does not alter production app behavior. It loads the sibling `index.html` in an iframe and checks the tool registry, category counts, card rendering, and whether each tool view opens.

## Run
1. Serve the repository folder over HTTP(S) (for example, a local static server or a temporary preview of this branch).
2. Open `tests/browser-smoke.html`.
3. Tap **Run browser smoke tests**.
4. Save the pass/fail result and browser/device details with the test report.

Do not open the page as a `file://` URL if the browser blocks iframe access. The test page uses same-origin iframe inspection.

## What it checks
- App iframe and required app elements load.
- Exactly 50 tools are registered.
- Five real tool categories exist, with 10 tools in each.
- No duplicate tool names.
- All 50 cards render in the All tools listing.
- Each of the 50 tools opens and renders a work area without a synchronous exception.
- Returning to the listing works.

## What it does not prove
- It does not validate actual calculations, file contents, PDF/image downloads, QR image output, or external CDN availability.
- It does not automate physical Android browser interaction.
- Opening a tool is not proof that its processing function works.

## Manual file and device test matrix
Run separately on Android Chrome and at least one desktop browser. Use non-sensitive sample files only.

| Area | Sample / action | Expected result |
|---|---|---|
| PDF | 2 small valid PDFs; merge | One readable PDF containing pages from both |
| PDF | 5-page PDF; select `1,3-5` | 4 pages exported |
| PDF | `3-1`, `0`, `6` on a 5-page file, `2,,4`, `abc` | Clear validation error; no download |
| PDF | Empty, malformed and over-25-MB PDF | Safe error; no crash |
| PDF | PDF to JPG with 1 and 11 pages | Correct rendering; max 10 pages disclosed; observe multi-download behavior |
| Image | Small JPG, PNG and WebP | Supported conversions produce readable output |
| Image | 20-MB boundary and >20-MB file; 40-MP boundary and >40-MP image | Boundary accepted where valid; over-limit rejected clearly |
| Image | Transparent PNG to JPG | Output behavior is understood; transparency loss is expected/documented |
| Image | Canvas export failure / unsupported image | Clear error; no blank download |
| Image | Replace selected image repeatedly | No stale preview or broken processing |
| Text | Empty text, emoji, Gujarati/Hindi and mixed scripts | No crash; note current language/Unicode limitations |
| Calculators | Zero denominator, negative values, GST 0/100/101%, discount 0/100/101% | Valid inputs calculate; invalid inputs show clear errors |
| Calculators | Leap-day birthday, month-end dates, equal and overnight times | Results match documented conventions |
| Creator & SEO | QR with URL and Wi-Fi special characters | QR is readable by a second device; special characters tested |
| Creator & SEO | Invalid phone number, empty topic, robots.txt URLs | Validation and generated output are reviewed |
| Mobile | Open each category, search, open/back, rotate screen, keyboard visible | No clipped controls or horizontal overflow |
| Mobile | Download one PDF/image, then multiple JPGs | Browser saves files or explains permission/limitations |

## Evidence template
- Date/time:
- Branch and commit:
- Device / Android version:
- Browser / version:
- Viewport:
- Test case:
- Expected:
- Actual:
- Pass / fail:
- Screenshot or sanitized notes:

## Safety
Use only test files you own or have permission to use. Never use private or sensitive documents. Do not merge, deploy, or publish this branch without separate approval.
