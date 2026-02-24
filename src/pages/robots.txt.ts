import type { APIRoute } from 'astro';
import { siteInfo } from '../data/site';

export const GET: APIRoute = () => {
  const origin = (import.meta.env.SITE_URL || siteInfo.website).replace(/\/$/, '');
  const body = `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8'
    }
  });
};
