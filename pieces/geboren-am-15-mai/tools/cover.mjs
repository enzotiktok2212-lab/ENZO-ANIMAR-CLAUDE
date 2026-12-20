// renders the cover (1080x1920) from window.renderCover; loads the cover font (fonts/BowlbyOneSC-Regular.ttf, OFL) first
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const pw = require('playwright');
const b = await pw.chromium.launch(); const pg = await b.newPage();
await pg.goto('file://' + path.resolve('index.html')); await pg.waitForFunction('typeof window.renderCover === "function"');
const font = fs.readFileSync('fonts/BowlbyOneSC-Regular.ttf').toString('base64');
await pg.evaluate(async (f) => { const ff = new FontFace('CoverFont', `url(data:font/ttf;base64,${f})`); await ff.load(); document.fonts.add(ff); }, font);
const url = await pg.evaluate(() => window.renderCover());
fs.mkdirSync('renders/entrega', { recursive: true });
fs.writeFileSync('renders/entrega/capa-vertical.png', Buffer.from(url.split(',')[1], 'base64'));
await b.close();
