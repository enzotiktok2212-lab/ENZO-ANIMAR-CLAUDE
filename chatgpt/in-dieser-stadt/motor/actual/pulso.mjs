// pulso.mjs — ¿va lento o parece un robot? Mide todos los planos sin dibujarlos (~10 s por cada 60 planos) y da un veredicto.
// uso: node pulso.mjs [procesos=3]         todo el vídeo      ·  node pulso.mjs 1 1,2,7   solo esos planos
// Los límites salen de medir 15 vídeos entregados (media 0,92–1,23 s por plano) y el vídeo de ejemplo entero. Sale con código 1 si SUSPENDE.
import { spawn } from 'child_process'; import fs from 'fs';
const P = +(process.argv[2] ?? 3), sel = process.argv[3] ?? '';
const uno = k => new Promise((ok, mal) => { const c = spawn(process.execPath, ['pulso_medir.mjs', `${k}/${P}`, ...(sel ? [sel] : [])]); let o = '', e = ''; c.stdout.on('data', d => o += d); c.stderr.on('data', d => e += d); c.on('close', () => { try { ok(JSON.parse(o)); } catch { mal(new Error((e || o).slice(0, 800))); } }); });
let L; try { L = await Promise.all([...Array(P).keys()].map(uno)); } catch (e) { console.log('NO SE PUEDE MEDIR:', e.message); process.exit(2); }
const S = L[0].S, R = L.flatMap(x => x.out).sort((a, b) => a.p - b.p), med = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, max = a => a.length ? Math.max(...a) : 0;
const avisos = [], add = (r, q, como) => avisos.push({ p: r.p, t: r.t0, q, como }); let gesto = 0, conP = 0, nLin = 0, nCam = 0, nRig = 0, nTar = 0, nPar = 0;
for (const r of R) { const cam = med(r.cam), man = r.man, act = man.map((v, i) => Math.max(v, r.cab[i])), pico = max(act), m = med(man), corre = med(r.pie) > 1.5;
  if (r.d > 2.02) add(r, `dura ${r.d.toFixed(2)} s`, 'pártelo en dos: otro ángulo, un detalle o la reacción de alguien');
  if (cam < 1.5) { nCam++; add(r, 'cámara quieta', 'rahm con yaw y z en rango: yaw: [.25, .08], z: [1.2, 1.05]'); }
  if (!man.length) continue; conP++; if (pico > 3) gesto++;
  if (!corre && m > .4 && pico / med(act) < 1.5) { nLin++; add(r, `${r.prot}: movimiento a velocidad constante`, 'usa claves [[0, pose], [.3, pose]] en vez de lerp lineal: anticipa, golpea y asienta'); }
  if (!corre && max(man) > 1 && med(r.cad) < .02) { nRig++; add(r, `${r.prot}: solo se mueve el brazo`, 'quita koerper: 0 y leben: 0; la cadera y el pecho tienen que acompañar'); }
  const i = act.findIndex(v => v > 2); if (pico > 3 && !corre && i / 30 > .55 && i / 30 > r.d * .5) { nTar++; add(r, `${r.prot}: la acción empieza tarde (${(i / 30).toFixed(2)} s)`, 'adelanta la clave a 0–0,35 s o entra ya con la acción empezada'); }
  let c = 0, b = 0; for (let j = 0; j < act.length; j++) { c = act[j] < .25 && r.cam[j] < 2.5 ? c + 1 : 0; b = Math.max(b, c); } if (b / 30 > .8 && ++nPar) add(r, `todo parado ${(b / 30).toFixed(1)} s`, 'añade otra clave, un cambio de cara, a alguien al fondo o un empuje de cámara'); }
const D = S.map(s => s[1] - s[0]), dm = med(D), cv = Math.sqrt(med(D.map(x => (x - dm) ** 2))) / dm, fin = S.at(-1)[1], c5 = S.filter(s => s[0] < 5).length, c15 = S.filter(s => s[0] < 15).length, pc = (a, b) => b ? Math.round(100 * a / b) : 0;
const N = R.length, reglas = [
  ['segundos por plano (media)', dm.toFixed(2), dm <= 1.3 && dm >= .8, '0,90–1,25', dm > 1.3 ? 'LENTO: hacen falta ~' + Math.max(1, Math.ceil(fin / 1.1 - S.length)) + ' planos más' : 'demasiado rápido: cansa'],
  ['plano más largo', max(D).toFixed(2), max(D) <= 2.1, '≤ 2,0', 'parte los largos'],
  ...(S.length > 7 ? [['variedad de duraciones', cv.toFixed(2), cv >= .15, '≥ 0,15 (vídeos reales: 0,25–0,35)', 'todos duran igual: suena a metrónomo; alterna 0,5 – 1,0 – 1,6']] : []),
  ...(fin >= 5 ? [['planos en los 5 primeros s', c5, c5 >= 4 && c5 <= 9, '4–7', 'el gancho necesita ~5 escenas']] : []), ...(fin >= 15 ? [['planos en los 15 primeros s', c15, c15 >= 12, '12–18', 'arranque lento']] : []),
  ['planos con cámara quieta', pc(nCam, N) + ' %', nCam <= N * .05, '≤ 5 %', 'la cámara siempre se mueve algo'], ['planos con todo parado', pc(nPar, conP) + ' %', nPar <= conP * .05, '≤ 5 %', 'nadie posa más de 0,8 s: otra clave o corta antes'], ['planos con un gesto claro', pc(gesto, conP) + ' %', gesto >= conP * .4, '≥ 40 %', 'los personajes posan en vez de actuar'],
  ['movimiento constante (robot)', pc(nLin, conP) + ' %', nLin <= conP * .05, '≤ 5 %', 'muelles y claves, no lerp'], ['solo mueve el brazo (robot)', pc(nRig, conP) + ' %', nRig <= conP * .05, '≤ 5 %', 'todo el cuerpo acompaña'], ['acción que empieza tarde', pc(nTar, conP) + ' %', nTar <= conP * .15, '≤ 15 %', 'que pase algo desde el corte']];
const ver = sel ? reglas.slice(-6) : reglas, mal = ver.filter(r => !r[2]);
console.log(`PULSO · ${S.length} planos, ${fin.toFixed(1)} s${sel ? ' · medidos: ' + sel : ''}`); for (const [n, v, ok, r, c] of ver) console.log(`${ok ? '  bien ' : '  MAL  '} ${n}: ${v}  (${r})${ok ? '' : '  → ' + c}`);
if (avisos.length) { console.log(`\nPlanos que mirar (${avisos.length}):`); for (const a of avisos.slice(0, 40)) console.log(`  P${a.p} (${a.t.toFixed(2)} s) ${a.q} → ${a.como}`); if (avisos.length > 40) console.log(`  … y ${avisos.length - 40} más`); }
fs.mkdirSync('renders', { recursive: true }); fs.writeFileSync('renders/pulso.json', JSON.stringify({ reglas: ver, avisos, R })); console.log('\n' + (mal.length ? `VEREDICTO: SUSPENDE (${mal.length} reglas). Corrige y repite antes de renderizar.` : 'VEREDICTO: APRUEBA. Ahora mira las tiras de movimiento (./beweg.sh).')); process.exit(mal.length ? 1 : 0);
