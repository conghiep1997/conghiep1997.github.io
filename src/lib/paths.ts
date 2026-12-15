import type { Locale } from '@i18n/messages';

export const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${basePath}${normalized}` || '/';
}

export function localizedPath(locale: Locale, path: string): string {
  const clean = path === '/' ? '' : path.replace(/^\/+|\/+$/g, '');
  const localized = locale === 'vi'
    ? `/vi${clean ? `/${clean}/` : '/'}`
    : clean ? `/${clean}/` : '/';
  return withBase(localized);
}

export function pagePath(locale: Locale, slug: string): string {
  return localizedPath(locale, slug === 'home' ? '/' : `/${slug}`);
}
