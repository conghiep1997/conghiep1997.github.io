# Architecture

## Runtime model

This is an Astro static site. All routes are prerendered into HTML and can run on GitHub Pages without a server. Vanilla TypeScript is limited to the color theme, mobile navigation, print action, and client-side article search. React is not needed for the current interface.

```text
Typed profile/resume data ─┐
Typed skills/roadmap data ─┼─> Astro layouts + localized pages ─> static HTML/CSS/JS
Markdown collections ─────┘                                   ├─> PDF resume files
                                                              └─> sitemap / robots.txt
```

## Content and presentation

- `src/data/profile.json` contains profile, work, education, and source-date facts.
- `src/data/resumes.json` is shared by resume views and `scripts/generate_resumes.py`.
- `src/data/skills.ts` and `src/data/roadmap.ts` hold evidence labels and future projects separately.
- `src/content.config.ts` validates project, lab, and blog frontmatter.
- `src/i18n/messages.ts` contains interface content for English and Vietnamese.
- `src/components/SitePage.astro` renders localized static sections; layouts provide SEO and navigation.

Content collections only publish completed projects, implemented lab entries, and non-draft articles. Markdown pages support syntax highlighting through Astro's renderer and optional Mermaid code blocks rendered from a locally bundled package.

## Routes

The root English page is `/`; Vietnamese starts at `/vi/`. Static route definitions are generated for About, Experience, Skills, Projects, Lab, AI & Automation, Blog, Resume, and Contact. Blog posts and completed case studies are generated only from published content. Two English resume variants have dedicated print routes.

## Deployment and base paths

`SITE_URL` sets Astro's public origin. A sitemap is emitted only when `PUBLIC_DRAFT=false` and `SITE_URL` is configured. `BASE_PATH` is `/` for a user site or a custom domain, and `/<repository>` for a project site. All internal links and generated asset URLs use Astro's `BASE_URL`. `robots.txt` disallows crawling in draft mode and points to the sitemap in public mode.

The GitHub Actions workflow computes these values from repository context. A repository variable `SITE_URL` can override the GitHub Pages origin for a custom domain. Add `public/CNAME` only after the domain is configured.

## Security and privacy boundaries

- No API keys, user data, or backend endpoints are required.
- No contact form is shown because GitHub Pages cannot process submissions.
- The browser theme preference is the only localStorage value.
- External links use safe `rel` attributes.
- A meta Content Security Policy restricts sources; response headers such as `frame-ancestors` must be set at an edge/CDN because GitHub Pages does not configure arbitrary headers.
- `PUBLIC_DRAFT` defaults to true, showing a draft notice and `noindex` metadata.
- Employer details come from the supplied CV; third-party project/client names are withheld until cleared.

## Dependency choices

Astro and Tailwind use current stable releases verified during implementation. Tailwind 4 is connected through `@tailwindcss/vite`, as recommended in the Astro styling guide. Mermaid is a local dependency used only for authored diagram pages. A lockfile and parser dependency overrides keep installs repeatable and clear the audited transitive advisory.
