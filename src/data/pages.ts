export const pageDefinitions = [
  { key: 'about', slug: 'about' },
  { key: 'experience', slug: 'experience' },
  { key: 'skills', slug: 'skills' },
  { key: 'projects', slug: 'projects' },
  { key: 'lab', slug: 'lab' },
  { key: 'aiAutomation', slug: 'ai-automation' },
  { key: 'blog', slug: 'blog' },
  { key: 'resume', slug: 'resume' },
  { key: 'contact', slug: 'contact' },
] as const;

export type PageKey = (typeof pageDefinitions)[number]['key'];

export const localePaths = {
  en: Object.fromEntries(pageDefinitions.map((page) => [page.key, `/${page.slug}`])) as Record<PageKey, string>,
  vi: Object.fromEntries(pageDefinitions.map((page) => [page.key, `/vi/${page.slug}`])) as Record<PageKey, string>,
};
