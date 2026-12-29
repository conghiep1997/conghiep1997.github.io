# Implementation plan

**Status:** Implemented as a public, noindex preview based on the latest CV the owner has available. Its source file was generated on 30 January 2021. See [progress](PROGRESS.md) and the [test report](TEST_REPORT.md).

## Source review and positioning

The owner confirmed that this is the latest CV available. It was generated on 30 January 2021 and lists a Developer role at FUJINET SYSTEMS JSC from April 2019 as “Present” in that document, a 2019–2021 construction ERP project, a 5–7 person team, and a Software Engineer major at University of Science - HCMUS for 2015–2020. That was the original source wording. The owner confirmed on 29 December 2026 that the education dates are 2015–2019 and that they graduated from the Software Engineering program at HCMUS; this supersedes the earlier education wording without inferring a degree type.

The CV documents VB.NET, WinForms, WebForms, Web Services, ASP.NET MVC, Web API, AngularJS, Oracle, SQL Server, Active Reports, ExcelCreator, TFS, SVN, object-oriented programming, unit testing, code review, optimization, and bug fixing. The named customer and products are anonymized pending permission. Personal birth date, gender, phone, and home address are excluded. The connected public GitHub profile is linked; no public email or LinkedIn was provided.

Positioning starts at **Backend Developer with enterprise ERP experience**. The higher “Senior” and AI-integration claims in the brief remain subject to additional evidence. Roadmap projects stay planned until implemented.

## Phases

| Phase | Scope | Status |
| --- | --- | --- |
| 0 | CV analysis and fact gaps | Completed against 2021 source; update needed |
| 1 | Information architecture and visual system | Implemented in the noindex preview |
| 2 | Static Astro/TypeScript/Tailwind foundation | Implemented |
| 3 | Profile, experience, skills, online resume, PDF variants | Implemented from supplied data; factual review pending |
| 4 | Project/case-study content model and roadmap | Implemented; no detailed case study yet |
| 5 | Lab, AI & Automation, Markdown blog | Pages and templates implemented; no fabricated entries |
| 6 | English/Vietnamese, SEO, accessibility | Implemented; review pending |
| 7 | QA and GitHub Pages configuration | Workflow and validation scripts implemented; results in `TEST_REPORT.md` |
| 8 | Individual portfolio projects | Planned for separate repositories |

Verification results and limitations are recorded in [the test report](TEST_REPORT.md).

## Design direction

The homepage uses an evidence map connecting the CV's construction ERP business areas to the engineering activities it names. IBM Plex Sans is used for readable copy, IBM Plex Mono for code and technical metadata, and a restrained blue-green accent identifies interaction and evidence. Layout stays left-aligned and structured. No fake statistics, terminal mock-up, stock imagery, or skill percentages are used.

## Implementation decisions

- Astro 7 static output, TypeScript, Tailwind 4 through the Vite plugin, built-in Markdown rendering, and static i18n routes.
- English and Vietnamese pages share the same data and page templates.
- Email and LinkedIn are omitted; the authenticated public GitHub profile is linked.
- Resume PDF variants use the shared `src/data/resumes.json` source and a small ReportLab generator.
- Sitemap output is enabled when `SITE_URL` is set; local builds without a known public origin omit absolute canonical URLs.
- The deployment workflow derives user-site or project-site base paths from GitHub context and defaults to noindex preview metadata.
