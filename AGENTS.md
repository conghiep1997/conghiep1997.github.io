# Portfolio repository instructions

## Content accuracy and privacy

- Treat `src/data/profile.json` and `src/data/resumes.json` as the factual profile source. Keep both in sync.
- The source CV is dated January 2021. Do not change the current-role end date, education completion, English level, or current seniority without updated evidence.
- Keep the commercial customer and project product names anonymized until disclosure permission is confirmed.
- Do not add date of birth, gender, home address, personal phone, or unapproved contact details.
- Keep planned, active, completed, professional, personal, learning, and AI-assisted work clearly distinguished.
- Do not claim that a roadmap entry is complete or add unmeasured project metrics.
- The site builds in private-draft mode by default and emits `noindex`. Do not turn off draft mode, publish, or deploy until the owner approves the public content.

## Engineering

- Keep the site static and GitHub Pages compatible. Do not add a backend or secret to browser-delivered code.
- Use the content schemas in `src/content.config.ts` for blog posts, labs, and project case studies.
- Use Tailwind 4 through `@tailwindcss/vite`; keep site-specific visual rules in `src/styles/global.css`.
- Use `npm run check`, `npm run check:content`, `npm run build`, and `npm run check:links` to verify changes when requested.
- Resume PDFs are derived from `src/data/resumes.json`; regenerate them with `npm run generate:resumes`.
- Keep English as the default and update both locale dictionaries in `src/i18n/messages.ts` for visible copy changes.
- Do not commit `.env` files, credentials, or private employer materials.
