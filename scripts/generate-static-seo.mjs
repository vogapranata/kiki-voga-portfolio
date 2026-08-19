import fs from 'node:fs';
import path from 'node:path';

const publicDir = path.resolve('public');
fs.mkdirSync(publicDir, { recursive: true });

const raw = (process.env.VITE_SITE_URL || '').trim().replace(/\/$/, '');
const hasSiteUrl = /^https?:\/\//i.test(raw);
const routes = ['/', '/work', '/about', '/resume', '/contact'];

const robots = [
  'User-agent: *',
  'Allow: /',
  'Disallow: /admin',
  ...(hasSiteUrl ? [`Sitemap: ${raw}/sitemap.xml`] : []),
  '',
].join('\n');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robots);

if (hasSiteUrl) {
  const urls = routes.map((route) => `  <url><loc>${raw}${route}</loc></url>`).join('\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap);
} else {
  const sitemapPath = path.join(publicDir, 'sitemap.xml');
  if (fs.existsSync(sitemapPath)) fs.unlinkSync(sitemapPath);
}
