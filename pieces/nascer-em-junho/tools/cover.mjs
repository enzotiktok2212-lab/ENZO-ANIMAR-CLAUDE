// renders the covers (vertical 1080x1920 and square 1080x1080 crop) from window.renderCover
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const pw = require('playwright');
const b = await pw.chromium.launch(); const pg = await b.newPage();
await pg.goto('file://' + path.resolve('index.html')); await pg.waitForFunction('typeof window.renderCover === "function"');
const url = await pg.evaluate(() => window.renderCover());
fs.mkdirSync('renders/entrega', { recursive: true });
fs.writeFileSync('renders/entrega/capa-vertical.png', Buffer.from(url.split(',')[1], 'base64'));
await b.close();
