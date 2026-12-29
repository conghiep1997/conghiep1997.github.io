# Test and verification report

**Run date:** 15 December 2026. **Scope:** local checks and the requested GitHub Pages deployment at `https://conghiep1997.github.io/`. This report describes the historical test run; on 29 December 2026, the owner confirmed graduation from the HCMUS Software Engineering program after studying in 2015–2019.

## Checks

| Check | Result |
| --- | --- |
| Astro/TypeScript check (`npm run check`) | Pass: 27 files, 0 errors, 0 warnings, 0 hints |
| Profile/resume factual consistency (`npm run check:content`) | Pass |
| Production build, GitHub project path (`BASE_PATH=/engineer-portfolio`) | Pass: 23 HTML pages |
| Internal links under project base path (`npm run check:links`) | Pass: 23 pages, no broken local targets |
| Production build, user-site root (`BASE_PATH=/`) | Pass: 23 HTML pages |
| Dependency audit (`npm audit`) | Pass: 0 vulnerabilities |
| Public-release SEO setup | Pass: sitemap and `index, follow` metadata generated with configured site origin |
| Noindex preview crawl setup | Pass: `Disallow: /`, `noindex, nofollow`, no sitemap |
| Public output privacy scan | Pass: no CV client/product identifiers, birth date, gender, personal phone, email, or home address in generated HTML/assets |
| Resume PDF structure | Pass: both files are selectable-text, single-page A4 PDFs |
| Resume PDF visual review | Pass: both rendered pages are legible with no clipping or overlap |
| Browser desktop/mobile and Vietnamese review | Pass: local browser preview; responsive at 390×844, mobile menu opens, language route works, theme toggle changes theme, no console errors |
| Desktop Lighthouse | Pass: Performance 100, Accessibility 100, Best Practices 100, SEO 100, Agentic Browsing 100 |
| GitHub Actions build and deploy | Pass: workflow run [49494132442](https://github.com/conghiep1997/conghiep1997.github.io/actions/runs/49494132442); build and deploy jobs succeeded |
| Published site response | Pass: `https://conghiep1997.github.io/` returned HTTP 200 with the preview notice, `noindex, nofollow`, and public GitHub profile link |

## Lighthouse measurements

Lighthouse ran against the local public-mode preview on desktop. Measured metrics were First Contentful Paint 0.2 s, Largest Contentful Paint 0.2 s, Speed Index 0.2 s, Total Blocking Time 0 ms, Cumulative Layout Shift 0, and root document response time 10 ms. These are local measurements, not a result from GitHub Pages or a production network.

The mobile Lighthouse process stalled before producing a report. Mobile layout was inspected visually in the browser at 390×844 instead. Automated scores cover only the desktop home page and cannot replace a full manual accessibility review.

## Build warning and remaining limits

- Astro emits a warning about optional Mermaid-related chunks over 500 kB (the largest emitted chunk is about 1.5 MB). Current blog and case-study records are drafts, so those chunks are not requested by the homepage. A published article/case study with Mermaid should be measured separately before relying on its diagram-page performance.
- The owner confirmed the supplied CV is the latest one available; it was generated in 2021. Its “Present” wording is kept as source wording, but does not establish dates or experience after the CV was generated. At the time of this run, education completion, current English proficiency, email/LinkedIn details, and client/product disclosure permission were not established. The education statement was superseded by the later owner confirmation above. The website and PDF resumes remain previews of the supplied source.
- No substantive personal portfolio project, lab demo, or technical blog article was supplied. Roadmap ideas and content examples remain clearly marked as planned/draft.
- Custom-domain DNS, production response headers, live-page Lighthouse, and browser print-to-PDF were not tested. The site is deployed at the default GitHub Pages domain.
- Lighthouse's 100 accessibility score is automated and does not certify accessibility. Keyboard focus, semantic landmarks, reduced-motion behavior, language routes, and contrast were also reviewed in the local rendered page, but a full assistive-technology review remains outstanding.
