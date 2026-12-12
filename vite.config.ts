import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { config, brandTitle } from './src/config';

/** Sostituisce i segnaposto %CFG_*% in index.html e manifest con i valori di src/config.ts */
function brandHtml(): Plugin {
  // Su Vercel l'URL pubblico è quello del deploy; altrimenti config.siteUrl (GitHub Pages)
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const base = (process.env.VERCEL && vercelHost ? `https://${vercelHost}/` : config.siteUrl).replace(/\/$/, '');
  const values: Record<string, string> = {
    CFG_TITLE: `${config.appName} · ${brandTitle}`,
    CFG_APP_NAME: config.appName,
    CFG_BRAND: brandTitle,
    CFG_DESCRIPTION: config.shareDescription,
    CFG_THEME: config.themeColor,
    CFG_SITE_URL: base ? `${base}/` : '/',
    CFG_OG_IMAGE: `${base}/og-image.png`,
  };
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return {
    name: 'bimbio-brand-html',
    transformIndexHtml(html) {
      return html.replace(/%(CFG_[A-Z_]+)%/g, (m, key: string) =>
        key in values ? esc(values[key]) : m,
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), brandHtml()],
  // Vercel serve alla radice; GitHub Pages sotto /guida-mamma-pediatria/
  base: process.env.VERCEL ? '/' : '/guida-mamma-pediatria/',
  server: { host: true },
  preview: { host: true },
});
