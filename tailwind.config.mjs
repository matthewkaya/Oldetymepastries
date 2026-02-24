/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f8f5ef',
          100: '#efe8da',
          200: '#dfcfaf',
          300: '#cdb183',
          400: '#bc955d',
          500: '#a67f47',
          600: '#7d5f36',
          700: '#584227',
          800: '#35281a',
          900: '#1e160f'
        }
      },
      boxShadow: {
        card: '0 16px 40px -24px rgba(53, 40, 26, 0.5)'
      }
    }
  },
  plugins: []
};
