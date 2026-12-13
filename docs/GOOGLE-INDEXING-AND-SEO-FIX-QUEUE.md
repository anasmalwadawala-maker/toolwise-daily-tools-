# Toolwise Daily — Google indexing and SEO fix queue

Audit date: 2026-12-10

## Google Search Console indexing inspection

Inspected every published WordPress post and page available through the connected Search Console property: 125 posts + 10 pages = 135 URLs.

| URL group | Indexed | Discovered — not indexed | Unknown to Google | Total |
|---|---:|---:|---:|---:|
| 125 published posts | 4 | 101 | 20 | 125 |
| 10 published pages | 5 | 2 | 3 | 10 |
| **Total inspected** | **9** | **103** | **23** | **135** |

These are current URL Inspection states from the connected Search Console property, not estimates. The 136-entry public sitemap contains one URL beyond the 135 published posts/pages returned by WordPress; identify that extra entry before claiming a full 136/136 inspection.

### What the states mean
- Indexed: Google reports the URL as submitted and indexed.
- Discovered — currently not indexed: Google knows the URL, but has not yet crawled/indexed it.
- Unknown to Google: no URL inspection state is available for that URL at this time.
- No broad robots.txt block or site-wide noindex was found. The sampled URLs are publicly accessible and canonical tags are present.

### Highest-priority indexing actions
1. Improve internal discovery for the 103 discovered URLs: link the most useful posts from the relevant hub pages and from closely related articles, using descriptive anchor text.
2. Review the 23 unknown URLs: confirm each is still intended to be indexed, included in the sitemap, linked internally and not duplicated or stale.
3. Do not mass-submit index requests for all URLs. Prioritize a small set of genuinely useful, original pages after content improvements; indexing requests are not guarantees.
4. Recheck canonical and index state after Google recrawls. A URL with a canonical tag can still appear in GSC page data with tracking parameters, so inspect the selected canonical rather than assuming every parameterized URL is a duplicate.

## Google Search performance (2026-11-10 to 2026-12-07)

Source: connected Google Search Console data through Windsor.ai; dates intentionally end before the most recent 2–3 days of reporting lag.

- Site total: 2 clicks, 48 impressions, 4.17% CTR, average position 46.40.
- Search query rows visible: “toolwise” (4 impressions, position 16), “how to use notion ai” (1 impression, position 4), “gamma vs canva” (1 impression, position 79). Google may omit low-volume queries, so these are not the full query universe.
- Page rows show the homepage received 2 clicks; some article pages have impressions but no clicks. The Browser Use tutorial has 24 impressions on a URL with a chatgpt.com UTM parameter; its rendered canonical points to the clean URL.
- Daily data begins showing impressions on 2026-11-24 and rises to 13 impressions on 2026-12-03. This is a small early signal, not a traffic-growth guarantee.

## Sitemap status

Google Search Console sitemap data last submitted 2026-11-24 and last downloaded 2026-12-09. It reports 254 submitted URLs, 0 errors and 254 warnings. Google defines sitemap warnings as generally non-critical URL-level issues; the current connector does not expose the warning detail or per-content breakdown. Investigate the Sitemaps report in the free Search Console interface before changing or resubmitting anything.

## Crawl audit: 50 pages

A 50-page site crawl completed. All 50 sampled pages returned HTTP 200, were indexable, had a title, one H1, and no missing image alt text. No broken internal links, duplicate titles, missing descriptions, canonical conflicts, redirect chains or thin-content flags were returned in the sampled crawl.

Findings:
- 23 title tags exceed the crawler's 60-character advisory threshold.
- 6 meta descriptions exceed the crawler's 160-character advisory threshold.
- Crawl stopped at 50 pages; 95 additional discovered URLs were not crawled in this run.
- No Lighthouse performance test was run, to avoid any paid/hosted rendering cost.

Google does not prescribe a strict title or meta-description character count; these are display/quality recommendations, not indexing requirements. The drafts below shorten the flagged items without changing URL slugs.

## Suggested title-tag revisions (draft only)

| Current title | Suggested title | Characters |
|---|---|---:|
| Adobe Express AI Video Generator: Create a Clip from a Text Prompt | Adobe Express AI Video Generator: Quick Guide | 45 |
| AI Meeting Notes Privacy Checklist: 10 Checks Before Recording | AI Meeting Notes Privacy: 10 Checks Before Recording | 52 |
| AI Writing Detectors: What Their Scores Can and Cannot Tell You | AI Writing Detector Scores: What They Really Mean | 49 |
| Canva AI for Beginners: How to Turn a Prompt into an Editable Design | Canva AI for Beginners: Create Editable Designs | 47 |
| Dify Tutorial: Build an AI Chatbot That Answers from Your Documents | Dify Tutorial: Build a Chatbot from Your Documents | 50 |
| DSPy Tutorial: Optimize AI Prompts and Programs with Examples | DSPy Tutorial: Optimize AI Prompts with Examples | 48 |
| Elicit Research Agent Routines: Monitor New Papers Automatically | Elicit Research Agent: Monitor New Papers | 41 |
| Gemini in Google Apps Script: Automate Sheets, Docs and Gmail Tasks | Gemini in Apps Script: Automate Google Workspace | 48 |
| Google AI Edge Gallery on Android: Run AI Models Locally and Offline | Google AI Edge Gallery: Run AI on Android | 41 |
| Grammarly AI Writing Assistant: Rewrite, Compose and Improve Your Text | Grammarly AI Writing Assistant: How to Use It | 45 |
| Haystack Tutorial: Build a Document Question-Answering RAG Pipeline | Haystack Tutorial: Build a RAG Q&A Pipeline | 43 |
| Instructor Python Tutorial: Get Reliable Structured Outputs from LLMs | Instructor Python: Structured LLM Outputs | 41 |
| LiteLLM Tutorial: Connect Multiple AI Models Through One Gateway | LiteLLM Tutorial: Connect AI Models with One Gateway | 52 |
| Make.com AI Agents Tutorial: Connect Tools and Automate Tasks | Make.com AI Agents: Connect Tools and Automate Tasks | 52 |
| Mastra Tutorial: Build AI Agents and Workflows with TypeScript | Mastra Tutorial: Build AI Agents with TypeScript | 48 |
| Microsoft Copilot in PowerPoint: Create and Improve Presentations | Microsoft Copilot in PowerPoint: A Practical Guide | 50 |
| Mistral AI Workflow Builder: Create Automations from Plain English | Mistral AI Workflow Builder: Create Automations | 47 |
| OpenRouter API Beginner Guide: Try Multiple AI Models with One API | OpenRouter API Guide: Use Multiple AI Models | 44 |
| Readwise Reader Ghostreader Tutorial: Summarize and Research Your Reading | Readwise Reader Ghostreader: A Beginner's Guide | 47 |
| Stagehand Tutorial: Build Reliable AI Browser Automation with Playwright | Stagehand Tutorial: AI Browser Automation with Playwright | 57 |
| Unstructured Python Tutorial: Extract Text and Elements from Documents | Unstructured Python: Extract Data from Documents | 48 |
| Weaviate Tutorial: Build Semantic and Hybrid Search with Python | Weaviate Tutorial: Semantic and Hybrid Search | 45 |
| AI Tutorials for Beginners: Practical Guides | Toolwise Daily | AI Tutorials for Beginners | Toolwise Daily | 43 |

## Suggested meta-description revisions (draft only)

| Page | Suggested description | Characters |
| How to Write Better AI Prompts: Formula & Examples | Learn a five-part prompt formula, 10 practical tips and ready-to-use examples for study, writing, research and creative work. | 125 |
| AI Language Learning Tools: Speaking & Pronunciation | Compare AI tools for vocabulary, speaking and pronunciation. See practical exercises, privacy tips and free-plan limits. | 120 |
| Canva AI for Beginners: How to Turn a Prompt into an Editable Design | Learn to create editable Canva AI designs, refine prompts, apply brand styles and check privacy and usage limits. | 113 |
| Gamma AI Presentation Maker: Create and Export a Slide Deck | Create a presentation in Gamma, refine its outline, collaborate and export slides. Includes prompts and free-plan limits. | 121 |
| Microsoft Copilot in PowerPoint: Create and Improve Presentations | Use Copilot in PowerPoint to draft and improve slides. Check access, licensing, editing options and practical limits. | 117 |
| Use AI to Prepare for a Job Interview: Practical Guide | Prepare for interviews with AI: analyse job descriptions, practise STAR answers and protect your privacy while staying honest. | 126 |

## Safety and publishing boundary

All title/description rewrites are recommendations only. No published WordPress content, page title, post title, sitemap, or live SEO setting was modified. Apply them only after editorial review and separate publishing approval.

### Query-to-page, device and country detail

- Query-to-page rows visible in the same date window: "how to use notion ai" → Notion AI tutorial (1 impression, average position 4); "gamma vs canva" → Canva-vs-Gamma comparison (1 impression, position 79); "toolwise" → homepage (4 impressions, position 16) and About page (2 impressions, position 32.5).
- Device split: mobile 37 impressions and 2 clicks; desktop 11 impressions and 0 clicks. Mobile CTR was 5.41%, desktop CTR 0%.
- India: 7 impressions and 2 clicks (28.57% CTR; average position 17.86). The remaining 41 impressions were distributed across 24 other countries in this small sample. Do not infer a large international audience from these few impressions.
- Immediate content opportunity: keep the Notion AI tutorial accurate and improve its answer-first section and internal links, but treat the 1-impression query as a weak early signal, not proof of demand. The homepage and About page should use the complete brand name consistently.


### Publishing cadence finding

The 125 published posts are concentrated in a short window: 110 dated 2026-11-23, 13 dated 2026-11-22, and 2 dated 2026-11-21. This timing does not prove a Google penalty, but publishing 110 posts in one day while only 4 posts are indexed makes it especially important to stop bulk publishing and improve the strongest existing pages first. Review each article for original value, accurate current facts, first-hand evidence labels, distinct search intent, and genuinely useful examples. Do not generate more near-duplicate pages just to increase URL count.


### Articles archive crawl

A separate crawl of the Articles hub found 23 pagination/query-string variants (for example, query-100-page) that correctly canonicalize to the clean /articles/ URL. These are not separate pages that should be indexed; no canonical change is recommended. One paginated variant was at crawl depth 5, so the future hub design should make important topic/category links easier to reach without relying on deep pagination.
