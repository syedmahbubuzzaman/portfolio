// Prints the built /resume/ page to public/resume.pdf with an installed Chrome.
// Run through `npm run resume`, which builds before and after.
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import { preview } from 'vite';

const server = await preview({ preview: { port: 4179, strictPort: true } });
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
try {
  const page = await browser.newPage();
  await page.goto('http://localhost:4179/portfolio/resume/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: join('public', 'resume.pdf'), preferCSSPageSize: true, printBackground: true });
  console.log('Wrote public/resume.pdf');
} finally {
  await browser.close();
  await server.close();
}
