# Maintenance

## Update cadence

- Review the public profile and employment dates whenever the CV changes.
- Re-check dependencies and `npm audit` before a release; keep `package-lock.json` in sync.
- Review and update Astro, Tailwind, Mermaid, and GitHub Actions versions based on current official guidance.
- Check that the site still works with both `/` and a project-site base path.

## Release steps

1. Update profile, skill evidence, and resume data from approved sources.
2. Confirm employer/client confidentiality and public contact details.
3. Add only working projects and reviewed content; regenerate PDFs.
4. Run Astro type checking, content-source validation, production build, link validation, browser review, responsive/theme/language checks, and PDF review.
5. Review SEO metadata, `SITE_URL`, `BASE_PATH`, custom domain, and `PUBLIC_DRAFT`.
6. Keep `PUBLIC_DRAFT=true` unless the owner explicitly asks to remove the preview notice and allow search indexing.

## Dependencies and security

`npm audit` currently has zero findings after the parser overrides in `package.json`. The overrides are included because Astro/SVGO's current tree still selected vulnerable `css-what` versions. Keep them until upstream dependencies include patched versions, then remove them only after auditing and building.

The CSP is delivered through an HTML meta element because GitHub Pages does not let this repo set custom HTTP headers. Meta CSP cannot enforce all response-header directives. A future CDN/proxy should set a strict response CSP and other security headers.
