# Portfolio repository instructions

## Content accuracy and privacy

- Treat `src/data/profile.json` and `src/data/resumes.json` as the factual profile source. Keep both in sync.
- The current source CV lists SPLUS SOFTWARE from April 2021 through December 2026 (expected) and FUJINET from April 2019 through April 2021. Keep the expected end date qualified. The owner confirmed a college diploma in Software Engineering from HCMUS after study in 2015–2019. Do not claim a bachelor’s degree, evaluated equivalency, or unlisted experience.
- Keep the commercial customer and project product names anonymized until disclosure permission is confirmed.
- Do not add date of birth, gender, home address, or personal phone. The email address in the supplied CV is used as the public contact.
- Keep planned, active, completed, professional, personal, learning, and AI-assisted work clearly distinguished.
- Do not claim that a roadmap entry is complete or add unmeasured project metrics.
- GitHub Pages is public and the owner enabled indexing. Preserve the repository variable `PUBLIC_DRAFT=false` unless the owner requests a change.

## Engineering

- Keep the site static and GitHub Pages compatible. Do not add a backend or secret to browser-delivered code.
- Use the content schemas in `src/content.config.ts` for blog posts, labs, and project case studies.
- Use Tailwind 4 through `@tailwindcss/vite`; keep site-specific visual rules in `src/styles/global.css`.
- Use `npm run check`, `npm run check:content`, `npm run build`, and `npm run check:links` to verify changes when requested.
- Resume PDFs are derived from `src/data/resumes.json`; regenerate them with `npm run generate:resumes`.
- Keep English as the default and update both locale dictionaries in `src/i18n/messages.ts` for visible copy changes.
- Do not commit `.env` files, credentials, or private employer materials.
