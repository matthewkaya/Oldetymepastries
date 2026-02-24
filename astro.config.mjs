import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

const siteUrl = process.env.SITE_URL ?? 'https://oldetymepastries.example.com';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  integrations: [tailwind()]
});
