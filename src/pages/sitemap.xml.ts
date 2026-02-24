import type { APIRoute } from 'astro';
import { siteInfo } from '../data/site';

const routes = [
  '/',
  '/menu',
  '/custom-cakes',
  '/catering',
  '/gallery',
  '/about',
  '/contact',
  '/order',
  '/privacy',
  '/thank-you'
];

export const GET: APIRoute = () => {
  const origin = (import.meta.env.SITE_URL || siteInfo.website).replace(/\/$/, '');
  const lastmod = new Date().toISOString();

  const urls = routes
    .map(
      (route) => `
  <url>
    <loc>${origin}${route}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`
    )
    .join('');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
};
