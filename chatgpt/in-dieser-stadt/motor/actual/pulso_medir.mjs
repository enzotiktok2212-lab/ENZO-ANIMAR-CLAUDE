// pulso_medir.mjs — mide el movimiento de cada plano SIN dibujar (solo coloca la escena): cámara y articulaciones a 30 fps. Lo usa pulso.mjs.
import { serve } from './serve.mjs'; const { chromium } = await import(process.cwd() + '/nav.mjs');
export async function medir(k = 0, n = 1, sel = null) {
  const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd()); const err = []; p.on('pageerror', e => err.push(e.message));
  await p.goto('http://pieza/index.html?ss=.25&ao=0&sm=256'); try { await p.waitForFunction('window.__ready === true', null, { timeout: 120000 }); } catch { await br.close(); throw new Error('la página no carga: ' + (err[0] ?? 'sin mensaje')); }
  const S = await p.evaluate('window.SHOTS'), out = [];
  for (let i = 0; i < S.length; i++) { if (i % n !== k || (sel && !sel.has(i + 1))) continue;
    out.push(await p.evaluate(([i, a, b, tr, zoom]) => { const { THREE, camera } = window.DBG, V = THREE.Vector3, N = Math.max(3, Math.round((b - a) * 30)), F = [];
      for (let f = 0; f < N; f++) { window.posiere(Math.min(a + f / 30, b - 1e-3)); camera.updateMatrixWorld(); const A = [];
        for (const c of window.ALLE) { if (!c.root.visible || !c.head) continue; c.root.updateMatrixWorld(true); const g = o => o.getWorldPosition(new V()), J = [c.hips, c.brust, c.head, c.aL.hand, c.aR.hand, c.lL.an, c.lR.an].map(g), h = J[2].clone().project(camera), r = J[0].clone().project(camera), dentro = [h, r].some(q => q.z < 1 && Math.abs(q.x) < 1 && Math.abs(q.y) < 1); A.push({ n: c.name_, s: c.spec.scale ?? 1, J: J.map(v => v.toArray()), alto: dentro ? Math.abs(h.y - r.y) + .3 * Math.abs(h.x - r.x) : 0 }); }
        F.push({ m: camera.matrixWorld.toArray(), P: camera.projectionMatrix.toArray(), A }); }
      // protagonista = el que más ocupa durante el plano
      const suma = {}; for (const f of F) for (const c of f.A) suma[c.n] = (suma[c.n] ?? 0) + c.alto; const orden = Object.entries(suma).filter(x => x[1] > 0).sort((x, y) => y[1] - x[1]).map(x => x[0]), prot = orden[0];
      const cam = [], act = { cad: [], cab: [], man: [], pie: [] }, resto = []; const M = new THREE.Matrix4(), M2 = new THREE.Matrix4();
      for (let f = 1; f < N; f++) { const o = F[f - 1], q = F[f], c0 = o.A.find(c => c.n === prot), c1 = q.A.find(c => c.n === prot); M.fromArray(o.m); const pos = new V().setFromMatrixPosition(M), D = c0 ? Math.max(2, new V(...c0.J[1]).distanceTo(pos)) : 18; let s = 0;
        for (const [x, y] of [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]]) { const w = new V(x * D * .25, y * D * .45, -D).applyMatrix4(M), a_ = w.clone().applyMatrix4(M2.fromArray(o.m).invert()).applyMatrix4(M2.fromArray(o.P)), b_ = w.clone().applyMatrix4(M2.fromArray(q.m).invert()).applyMatrix4(M2.fromArray(q.P)); s += Math.min(2, Math.hypot((b_.x - a_.x) * .5625, b_.y - a_.y) / 2); } cam.push(s / 4 * 30 * 100);   // % del alto de pantalla por segundo
        const vel = (u, v, j, e) => Math.hypot(...u.J[j].map((z, i) => v.J[j][i] - z)) * 30 / e;
        if (c0 && c1) { const e = c0.s; act.cad.push(vel(c0, c1, 0, e)); act.cab.push(vel(c0, c1, 2, e)); act.man.push(Math.max(vel(c0, c1, 3, e), vel(c0, c1, 4, e))); act.pie.push(Math.max(vel(c0, c1, 5, e), vel(c0, c1, 6, e))); }
        for (const n of orden.slice(1, 6)) { const u = o.A.find(c => c.n === n), v = q.A.find(c => c.n === n); if (u && v) resto.push(Math.max(vel(u, v, 2, u.s), vel(u, v, 3, u.s), vel(u, v, 4, u.s))); } }
      const r2 = L => L.map(x => +x.toFixed(2)); return { p: i + 1, t0: a, d: +(b - a).toFixed(3), tr, zoom, prot: prot ?? null, visibles: orden.length, cam: r2(cam), cad: r2(act.cad), cab: r2(act.cab), man: r2(act.man), pie: r2(act.pie), resto: resto.length ? +(resto.reduce((x, y) => x + y, 0) / resto.length).toFixed(2) : null }; }, [i, ...S[i]])); }
  await br.close(); return { S, out, err }; }
if (process.argv[2]) { const [k, n] = process.argv[2].split('/').map(Number), sel = process.argv[3] ? new Set(process.argv[3].split(',').map(Number)) : null; const r = await medir(k, n, sel); console.log(JSON.stringify(r)); }
