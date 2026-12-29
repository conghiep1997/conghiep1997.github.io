# Content guide

## Source of truth

The owner confirmed the supplied CV is the latest one available. It lists FUJINET from April 2019 through April 2021 and SPLUS from April 2021 through December 2026 (expected). Preserve the expected qualification. On 29 December 2026, the owner confirmed a college diploma in Software Engineering from HCMUS after studying in 2015–2019; this supersedes older education wording. Do not claim a bachelor’s degree, evaluated equivalency, or unlisted experience.

## Profile and employment

Update `src/data/profile.json` and `src/data/resumes.json` together. Record company, title, start and end month/year, role scope, relevant technology, and evidence for each claim. Keep source notes in the editor data; remove public draft warnings only when the content is current and approved.

Never publish birth date, gender, home address, or personal phone. Only add a contact address or profile URL after it has been approved for public use. Do not publish client or product details without confirming disclosure permission.

## Skill evidence labels

- **Professional experience:** supported by paid/commercial work or another clearly described professional role.
- **Practical experience:** implemented and exercised in a personal or learning project.
- **Familiar with:** foundational exposure or tool knowledge; do not imply production depth.
- **Planned:** not an active capability or completed project claim.

Do not use percentages or unqualified expert labels. Link a skill to a project or experience where possible.

## Project status

Keep professional work, personal work, technical demonstrations, learning work, AI-assisted work, and plans distinct. A portfolio project is `completed` only when its repository/demo works, setup instructions are tested, and the case-study fields are supported. Only completed projects generate public case-study routes.

The case-study schema covers the business problem, requirements, technology selection, architecture, database and API design, decisions, alternatives/trade-offs, security, tests, measured performance, deployment, screenshots/demo, limitations, lessons, future improvements, and AI disclosure. Do not invent benchmarks or imply an unbuilt feature is working.

## Blog, lab, and translations

- Blog files live in `src/content/blog/`; the frontmatter includes language, date, category, tags, draft state, and related article IDs.
- Lab demonstrations live in `src/content/lab/` and need a problem, implementation, reasoning, trade-offs, tests, and common mistakes.
- Project files live in `src/content/projects/`; set status `completed` only when the work is verifiable.
- Duplicate a post or demonstration for each language and set `lang` to `en` or `vi`.
- Use natural, plain language. Do not publish AI-generated filler; verify code and technical claims.

## Resume edits

Keep both variants factually identical about dates and roles. Change emphasis and summary only. After updating `src/data/resumes.json`, run `npm run generate:resumes` and review both PDFs visually and as selectable text. The generator also updates the legacy PDF URL to a byte-identical copy of the current Backend variant; the original source is preserved in Git history.
