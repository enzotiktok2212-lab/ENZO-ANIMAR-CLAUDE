// nav.mjs — la única puerta al navegador: busca Playwright y un Chromium donde estén (npm local o global, el Playwright de Python, NODE_PATH).
// Si nada funciona, dice qué falta. CHROME=/ruta/al/chrome fuerza el ejecutable. GPU=1 usa la tarjeta gráfica (en un ordenador que la tenga).
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { execSync } from 'child_process';
const sh = c => { try { return execSync(c, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return ''; } };
const req = createRequire(process.cwd() + '/x.js'); let pw = null;
const cand = ['playwright', 'playwright-core', ...(process.env.NODE_PATH ?? '').split(':').filter(Boolean).flatMap(p => [p + '/playwright', p + '/playwright-core'])];
const probar = L => { for (const c of L) { if (pw) return; try { pw = req(c); } catch { } } };
probar(cand); if (!pw) { const g = sh('npm root -g'); probar([g + '/playwright', g + '/playwright-core']); }
if (!pw) { const p = sh('python3 -c "import playwright,os;print(os.path.dirname(playwright.__file__))"'); if (p) probar([p + '/driver/package']); }   // el paquete de Python trae dentro el de Node
if (!pw?.chromium) { console.error('FALTA PLAYWRIGHT. Prueba: npm i playwright-core  ·  o  pip install playwright (vale el de Python). Ver references/chatgpt.md'); process.exit(2); }
const exe = [process.env.CHROME, '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/opt/pw-browsers/chromium', sh('which chromium chromium-browser google-chrome chrome 2>/dev/null | head -1')].filter(p => p && fs.existsSync(p));
export const chromium = { async launch(o = {}) {
  const base = process.env.GPU ? ['--ignore-gpu-blocklist', '--enable-gpu'] : (o.args ?? []), a = { ...o, args: [...base, '--no-sandbox', '--disable-dev-shm-usage'] }; let err;
  if (!process.env.CHROME) try { return await pw.chromium.launch(a); } catch (e) { err = e; }
  for (const x of exe) try { return await pw.chromium.launch({ ...a, executablePath: x }); } catch (e) { err = e; }
  console.error('NO ARRANCA CHROMIUM: ' + String(err?.message).split('\n')[0] + '\nPon CHROME=/ruta/al/chrome. Ver references/chatgpt.md'); process.exit(2); } };
