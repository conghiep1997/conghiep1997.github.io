# Nguyen Cong Hiep — Portfolio

An Astro and TypeScript portfolio and online resume, designed as a static GitHub Pages site. Content is data-driven, with English as the default and Vietnamese translations.

> The site uses the supplied CV and the owner-confirmed education update: HCMUS College Diploma in Software Engineering, 2015–2019. SPLUS SOFTWARE remains listed from April 2021 to December 2026 (expected) and FUJINET from April 2019 to April 2021. Current downloads are generated from `src/data/resumes.json`; the legacy PDF URL now serves the same current Backend PDF, and the original source is preserved in Git history. GitHub Pages is public and indexing is enabled through the repository variable `PUBLIC_DRAFT=false`.

## Requirements

- Node.js 24 or newer
- npm 11 or newer
- Python 3.10 or newer only when regenerating resume PDFs

## Local setup

```bash
npm ci
npm run dev
```

Build and inspect the static site:

```bash
npm run check
npm run check:content
npm run build
npm run check:links
npm run preview
```

Resume PDFs are generated from the shared data in `src/data/resumes.json`:

```bash
python -m pip install -r scripts/requirements.txt
npm run generate:resumes
```

## Content updates

- Edit `src/data/profile.json` for profile and experience facts.
- Edit `src/data/skills.ts` for evidence-backed skill categories.
- Edit `src/data/resumes.json` for both resume summaries and the shared ATS resume data, then regenerate the PDFs.
- Add blog posts, lab demonstrations, and completed project case studies as Markdown under `src/content/`. The schemas are in `src/content.config.ts`; see `docs/templates/`.
- Update English and Vietnamese interface copy together in `src/i18n/messages.ts`.

See [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) before editing public claims.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the `main` branch through GitHub Actions. Set GitHub Pages to use **GitHub Actions** as its source.

- User site repo named `username.github.io`: the workflow uses `/` as its base.
- Project site repo: the workflow uses `/<repository>` as its base.
- Optional custom domain: add a repository variable named `SITE_URL` containing only an HTTPS origin, configure DNS, and add the domain to `public/CNAME`.
- `PUBLIC_DRAFT` defaults to `true` when unset. The deployed repository sets it to `false`, enabling indexing and the sitemap.

No secrets or backend service are required. The contact page is static and has no fake form endpoint. Features that need a server are outside this site.

## Security and dependency note

All visible content is static and authored in the repository. No third-party browser scripts or contact-form service are used. Mermaid diagrams render only on published content pages and use strict parsing. The HTML meta CSP is a static-hosting baseline; GitHub Pages does not provide custom response security headers for this repository. If a CDN or reverse proxy is added later, configure headers there.

The lockfile pins the verified install. `overrides` selects patched `css-select` and `css-what` releases to clear the current Astro/SVGO transitive audit advisories; the build and audit should be rerun after dependency updates.

## Project status

The website, templates, roadmap, documentation, deployment workflow, and resume previews are implemented. Individual roadmap projects, lab entries, and blog articles are not claimed as completed.
