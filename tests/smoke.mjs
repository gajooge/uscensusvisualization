// Smoke check: serve the repository root, open each chart page in headless
// Chromium and fail on a console error, a page error or an empty chart.
// Usage: npm run check            (all pages)
//        npm run check -- <page>  (one page, e.g. "Gender pyramid.html")
//        SMOKE_BASE=https://gajooge.github.io/uscensusvisualization/ npm run check
//                                 (the published site instead of a local server)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('..', import.meta.url));
const PAGES = [
  'Gender pyramid.html',
  'Treemap_racebystate.html',
  'White population density.html',
  'Venture capital spend.html',
];
const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.csv': 'text/csv',
};

const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try {
    const body = await readFile(join(root, path));
    res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end('not found');
  }
});
const remote = process.env.SMOKE_BASE;
if (!remote) await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = remote ? remote.replace(/\/?$/, '/') : `http://127.0.0.1:${server.address().port}/`;

const pages = process.argv.slice(2).length ? process.argv.slice(2) : PAGES;
const browser = await chromium.launch();
let failed = 0;
for (const name of pages) {
  const page = await browser.newPage();
  const problems = [];
  page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
  page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
  page.on('requestfailed', (r) => problems.push(`request failed: ${r.url()}`));
  page.on('response', (r) => { if (r.status() >= 400) problems.push(`HTTP ${r.status()}: ${r.url()}`); });
  try {
    await page.goto(base + encodeURIComponent(name), { waitUntil: 'networkidle', timeout: 30000 });
    const shapes = await page.locator('svg rect, svg path').count();
    if (shapes === 0) problems.push('empty chart: no svg rect or path drawn');
    const nan = await page.locator('svg text', { hasText: 'NaN' }).count();
    if (nan > 0) problems.push(`chart shows NaN in ${nan} label(s)`);
  } catch (e) {
    problems.push(`load: ${e.message.split('\n')[0]}`);
  }
  await page.close();
  if (problems.length) {
    failed++;
    console.log(`FAIL ${name}`);
    for (const p of problems) console.log(`  ${p}`);
  } else {
    console.log(`ok   ${name}`);
  }
}
await browser.close();
if (!remote) server.close();
console.log(`\n${pages.length - failed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
