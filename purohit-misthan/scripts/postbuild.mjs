// Runs after `vite build`. Uses siteUrl from content.json to write:
//   dist/menu-qr.png (+ public/menu-qr.png copy) -> QR code for the table menu page
//   dist/robots.txt, dist/sitemap.xml
import QRCode from 'qrcode';
import { readFileSync, writeFileSync } from 'node:fs';

const { siteUrl } = JSON.parse(readFileSync(new URL('../src/data/content.json', import.meta.url)));
const base = siteUrl.replace(/\/$/, '');
const dist = (f) => new URL(`../dist/${f}`, import.meta.url).pathname;
const menuUrl = `${base}/menu/`;

const opts = { width: 1200, margin: 2, errorCorrectionLevel: 'M', color: { dark: '#082414', light: '#ffffff' } };
await QRCode.toFile(dist('menu-qr.png'), menuUrl, opts);
await QRCode.toFile(new URL('../public/menu-qr.png', import.meta.url).pathname, menuUrl, opts);

writeFileSync(dist('robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
writeFileSync(dist('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${base}/</loc></url>
  <url><loc>${menuUrl}</loc></url>
</urlset>
`);
console.log(`QR code -> ${menuUrl}\nWrote dist/menu-qr.png, public/menu-qr.png, dist/robots.txt, dist/sitemap.xml`);
