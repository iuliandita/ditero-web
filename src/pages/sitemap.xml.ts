import type { APIRoute } from 'astro';
import { guidePaths, locales, pageUrl } from '../content';
export const GET: APIRoute = () => {
  const urls = import.meta.env.SITE_ENV === 'production'
    ? locales.flatMap(locale => ['', ...guidePaths, 'about', 'privacy'].map(path => {
      const alternates = [...locales, 'x-default' as const].map(lang => `<xhtml:link rel="alternate" hreflang="${lang}" href="https://ditero.app${pageUrl(lang === 'x-default' ? 'en' : lang, path)}"/>`).join('');
      return `<url><loc>https://ditero.app${pageUrl(locale, path)}</loc>${alternates}</url>`;
    })).join('')
    : '';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
