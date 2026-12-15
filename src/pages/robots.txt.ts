import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const isDraft = import.meta.env.PUBLIC_DRAFT !== 'false';
  const sitemap = site ? new URL(`${base}/sitemap-index.xml`, site).toString() : undefined;
  const lines = ['User-agent: *', isDraft ? 'Disallow: /' : 'Allow: /'];
  if (sitemap && !isDraft) lines.push(`Sitemap: ${sitemap}`);
  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
