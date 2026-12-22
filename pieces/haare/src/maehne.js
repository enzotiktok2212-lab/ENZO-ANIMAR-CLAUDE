// MÄHNE — melena procedural con física (determinista en T): cada mechón sale de la raya, sigue el cráneo y cae con la gravedad,
// se apoya en la espalda o el pecho, en el suelo o la cama, ondea con el viento y crece con `len`.
import { THREE, clamp, lerp, RNG } from './engine.js';
const sm = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const SIDES = 6;
export function maehne(scene, o = {}) {
  const n = o.n ?? 40, SEG = o.seg ?? 16, r = RNG(o.seed ?? 5), spread = o.spread ?? 2.16, NV = n * (SEG + 1) * SIDES;
  const base = new THREE.Color(o.col ?? 0xe8b23a), hi = new THREE.Color(o.hi ?? 0xffe08a), dk = new THREE.Color(o.dk ?? 0x9a6418);
  const pos = new Float32Array(NV * 3), nor = new Float32Array(NV * 3), col = new Float32Array(NV * 3), idx = [];
  const LK = Array.from({ length: n }, (_, i) => { const f = o.pony && i < o.pony; const lay = i % 3; let a = ((i * .618034) % 1) * 2 - 1;
    if (f) a = (i / Math.max(1, o.pony - 1)) * 2 - 1;
    const bn = false; return { bn: bn ? i : -1, fringe: f, a: f ? Math.PI + a * .85 : a * spread, lay, L: .82 + r() * .3 - (f ? 0 : Math.abs(a) * .1), w: (.21 + r() * .11) * (o.w ?? 1), ph: r() * 6.28, sp: .85 + r() * .4, tw: r() - .5, tone: r(), px: (r() - .5) * .16 }; });
  const c = new THREE.Color();
  LK.forEach((l, i) => { for (let s = 0; s <= SEG; s++) for (let k = 0; k < SIDES; k++) { const v = (i * (SEG + 1) + s) * SIDES + k, u = s / SEG;
      c.copy(base).lerp(l.tone > .6 ? hi : dk, l.tone > .6 ? (l.tone - .6) * 1.6 : (.6 - l.tone) * .75 * (l.lay === 2 ? 1.25 : .8)); c.lerp(dk, (k % 2) * .16 + sm(.75, 1, u) * .1); c.lerp(hi, Math.max(0, Math.sin(u * 9 + l.ph)) * .16);
      col.set([c.r, c.g, c.b], v * 3);
      if (s < SEG) { const k2 = (k + 1) % SIDES, a = v, b = (i * (SEG + 1) + s) * SIDES + k2, d = a + SIDES, e = b + SIDES; idx.push(a, b, d, b, e, d); } } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(idx);
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .42, metalness: .04, side: THREE.DoubleSide, sheen: .6, sheenRoughness: .4, sheenColor: hi.clone() });
  const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.visible = false; scene.add(mesh);
  // gorro interior (tapa huecos entre mechones), va pegado a la cabeza
  const cap = new THREE.Mesh(new THREE.LatheGeometry([[.7, 1.04], [.72, 1.12], [.705, 1.24], [.63, 1.34], [.46, 1.41], [.22, 1.44], [0, 1.45]].map(([a, b]) => new THREE.Vector2(a, b)), 32), new THREE.MeshStandardMaterial({ color: dk.clone().lerp(base, .45), roughness: .6 })); cap.castShadow = true;
  const back = new THREE.Mesh(new THREE.CylinderGeometry(.71, .69, .62, 24, 1, true, Math.PI - 1.95, 3.9), cap.material); const capG = new THREE.Group(); cap.material.side = THREE.DoubleSide; back.position.y = .63; capG.add(cap, back); capG.visible = false;
  // flequillo de una pieza: raya al medio, mechones peinados hacia los lados con puntas
  if (!o.noBang && !o.pony) { const PR = [[.02, 1.5], [.26, 1.49], [.47, 1.45], [.64, 1.37], [.735, 1.25], [.765, 1.12], [.775, .97]], NU = 96, NVV = 22, p2 = [], c2 = [], i2 = [], A = 1.3, prof = v => { const q = Math.min(.9999, v) * (PR.length - 1), k = q | 0, f = q - k; return [lerp(PR[k][0], PR[k + 1][0], f), lerp(PR[k][1], PR[k + 1][1], f)]; };
    for (let j = 0; j <= NVV; j++) for (let i = 0; i <= NU; i++) { const ph = (i / NU * 2 - 1) * A, v = j / NVV, sd = Math.sign(ph) || 1, a = Math.abs(ph), sw = ph + sd * v * v * .16 * (1 - a / A) ; let [R, y] = prof(v); const st = a * 6.2 - v * 1.1, g_ = Math.abs(Math.sin(st * 1.57)), hem = v * v * v; y += hem * (.1 * (1 - g_) - .05 * a + .05 * Math.max(0, 1 - a * 5)); R += .03 + .03 * g_ * Math.min(1, v * 2.5) + .012 * Math.sin(st * 7) * v - .03 * Math.max(0, 1 - a * 9) * v;
      p2.push(Math.sin(sw) * R, y, Math.cos(sw) * R); c.copy(base).lerp(dk, (1 - g_) * .38 + .1 * (Math.sin(st * 9) > .3 ? 1 : 0)).lerp(hi, Math.max(0, Math.sin(v * 3.1) - .55) * .55 * g_); c2.push(c.r, c.g, c.b); if (j < NVV && i < NU) { const q = j * (NU + 1) + i; i2.push(q, q + NU + 1, q + 1, q + 1, q + NU + 1, q + NU + 2); } }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(p2, 3)); bg.setAttribute('color', new THREE.Float32BufferAttribute(c2, 3)); bg.setIndex(i2); bg.computeVertexNormals(); const bm = new THREE.Mesh(bg, m); bm.castShadow = bm.receiveShadow = true; capG.add(bm); }
  const S = { ch: null, len: 3, wind: 0, windX: 0, floor: -1e9, hide: true, sway: 1, back: .8, curl: o.curl ?? .045, wet: 0, from: 0, lift: 0 }, DEF = { ...S };
  const P = Array.from({ length: SEG + 1 }, () => new THREE.Vector3()), q = new THREE.Vector3(), d = new THREE.Vector3(), t = new THREE.Vector3(), nx = new THREE.Vector3(), ny = new THREE.Vector3(), G_ = new THREE.Vector3(0, -1, 0), inv = new THREE.Matrix4(), hinv = new THREE.Matrix4(), out = new THREE.Vector3();
  const H = { mesh, capG, S, mat: m, LK,
    on(ch, len, ex = {}) { Object.assign(S, DEF, { ch, len, hide: false, back: o.back ?? .8 }, ex); return H; },
    off() { S.hide = true; mesh.visible = capG.visible = false; },
    update(T) { if (S.hide || !S.ch || !S.ch.root.visible) { mesh.visible = capG.visible = false; return; }
      const ch = S.ch, head = ch.head, sc = ch.root.scale.y; if (capG.parent !== head) head.add(capG); const cs = Math.min(1, S.len / .25); capG.scale.setScalar(.97 + .03 * cs); capG.visible = !S.noCap && S.len > .05; mesh.visible = S.len > .02; ch.root.updateMatrixWorld(true);
      const M = head.matrixWorld, SP = ch.spine.matrixWorld; inv.copy(SP).invert(); hinv.copy(M).invert(); m.roughness = lerp(.42, .12, S.wet); m.sheen = .6 + S.wet;
      for (let i = 0; i < n; i++) { const l = LK[i], sA = Math.sin(l.a), cA = -Math.cos(l.a), R = .735 + (2 - l.lay) * .035;
        if (l.bn >= 0) { const sd = l.bn % 2 ? 1 : -1, row = l.bn >> 1, on = S.len > .2 ? 1 : 0; for (let s = 0; s <= SEG; s++) { const u = s / SEG, an = Math.PI - sd * (.02 + u * (1.12 + row * .02)), y = lerp(1.485 - row * .036, .99 - row * .002, Math.pow(u, 1.2)) + Math.sin(u * 3.14) * .045, rr = lerp(.4 + row * .036, .79 + (row % 4) * .014, Math.min(1, Math.pow(u * 2.2, .7))); if (S.noCap) P[s].set(0, .5, 0).applyMatrix4(M); else P[s].set(Math.sin(an) * rr * on, y, -Math.cos(an) * rr * on).applyMatrix4(M); } out.set(0, .2, 1).transformDirection(M); } else {
        const SK = l.fringe ? 9 : 6; const exitY = l.fringe ? 1.06 + .02 * Math.abs(l.a - Math.PI) : .72; const L = l.fringe ? Math.min(.09, S.len * .1) : S.len * l.L * (Math.abs(l.a) > 1.72 ? .66 : 1); const skK = Math.min(1, .25 + S.len / .5);
        // tramo del cráneo: de la raya (arriba) al borde
        for (let s = 0; s <= SK; s++) { const u = s / SK * skK, th = u * (Math.PI / 2) * 1.0; const rr = Math.sin(th) * R, yy = lerp(exitY, 1.44 + (2 - l.lay) * .03, Math.cos(th)); const sidePart = (1 - u) * .12 * Math.sign(sA || 1);
          const b = S.from ? Math.max(0, 0) : 0; P[s].set(sA * rr + sidePart + b, yy + (S.wet ? 0 : Math.sin(u * 3.1) * .035), cA * rr - (1 - u) * .05).applyMatrix4(M); if (S.noCap) P[s].set(sA * .8, .1 - u * .42, cA * .8).applyMatrix4(M); }
        d.copy(P[SK]).sub(P[SK - 1]).normalize(); out.set(sA, 0, cA).transformDirection(M); d.addScaledVector(out, S.wet ? .05 : .28).normalize();
        const st = Math.max(.02, L * sc) / (SEG - SK), front = Math.abs(l.a) > 1.72 && !l.fringe; 
        for (let s = SK + 1; s <= SEG; s++) { const u = (s - SK) / (SEG - SK); t.copy(G_); if (S.wind || S.windX) { t.x += S.windX * (0.4 + u); t.z += S.wind * (0.4 + u); } t.y += S.lift * u; t.normalize();
          d.lerp(t, l.fringe ? .15 : .42).normalize(); q.copy(P[s - 1]).addScaledVector(d, st); if (S.spread) q.addScaledVector(out, st * S.spread * (1 - u * .6));
          // cabeza
          t.copy(q).applyMatrix4(hinv); if (t.y > -.1 && t.y < 1.3) { const rr = Math.hypot(t.x, t.z), mn = R * .99; if (rr < mn && rr > .01) { t.x *= mn / rr; t.z *= mn / rr; } if (l.fringe) t.z = Math.max(t.z, .7); q.copy(t).applyMatrix4(M); }
          // torso, brazos: mechones de atrás a la espalda, los de la cara al pecho
          if (!S.free) { t.copy(q).applyMatrix4(inv); const kk = sm(2.75, 2.05, t.y); if (kk > 0 && Math.abs(t.x) < 2.3) { const lim = S.back + (2 - l.lay) * .06 + (1 - Math.abs(t.x) / 2.6) * .04; if (front) { t.z = Math.max(t.z, lerp(t.z, lim, kk)); if (t.y < 1.9) t.x = lerp(t.x, clamp(t.x, -.98, .98), .5); } else t.z = Math.min(t.z, lerp(t.z, -lim, kk)); q.copy(t).applyMatrix4(SP); } }
          if (q.y < S.floor + .1 * sc) { const over = S.floor + .1 * sc - q.y; q.y = S.floor + (.08 + l.lay * .05) * sc; q.addScaledVector(out, Math.min(st, over) * .9); if (S.fan) { q.x += (sA * 1.2 + l.tw * 1.6) * S.fan[0] * st; q.z += (S.fan[1] + l.tw * .5) * st; } }
          P[s].copy(q); }
        for (let s = SK + 1; s <= SEG; s++) { const u = (s - SK) / (SEG - SK), am = (S.free ? .1 : .16) * S.sway * Math.pow(u, 1.4) * Math.min(1, S.len / 2) * sc; P[s].x += Math.sin(T * 2.2 * l.sp + u * 2.4 + l.ph * .35) * am; P[s].z -= S.free ? 0 : Math.abs(Math.cos(T * 1.8 * l.sp + u * 2 + l.ph)) * am * (front ? -.4 : .7);
          if (S.curl) { const cr = S.curl * Math.min(1, u * 4) * sc, an = u * L * (S.curl > .1 ? 5.2 : 2.1) + l.ph; P[s].x += Math.cos(an) * cr; P[s].z += Math.sin(an) * cr; } }
        }
        // tubo aplanado con puntas finas
        for (let s = 0; s <= SEG; s++) { t.copy(P[Math.min(SEG, s + 1)]).sub(P[Math.max(0, s - 1)]).normalize(); nx.copy(out).addScaledVector(t, -out.dot(t)); if (nx.lengthSq() < .001) nx.set(1, 0, 0); nx.normalize(); ny.crossVectors(t, nx);
          const u = s / SEG, w = (l.bn >= 0 ? (S.noCap ? 0 : .68 * (.12 + .88 * sm(0, .35, u)) * (1 - .55 * sm(.62, 1, u))) : 1) * l.w * sc * (1 - .72 * sm(.72, 1, u)) * (S.wet ? .72 : 1) * (s < 2 ? .75 : 1), th = w * .5;
          for (let k = 0; k < SIDES; k++) { const v = ((i * (SEG + 1) + s) * SIDES + k) * 3, an = k / SIDES * 6.2832, cx = Math.cos(an), sy = Math.sin(an); pos[v] = P[s].x + nx.x * cx * th + ny.x * sy * w; pos[v + 1] = P[s].y + nx.y * cx * th + ny.y * sy * w; pos[v + 2] = P[s].z + nx.z * cx * th + ny.z * sy * w;
            const ax = nx.x * cx + ny.x * sy * .5, ay = nx.y * cx + ny.y * sy * .5, az = nx.z * cx + ny.z * sy * .5, q_ = Math.hypot(ax, ay, az) || 1; nor[v] = ax / q_; nor[v + 1] = ay / q_; nor[v + 2] = az / q_; } } }
      g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; } };
  return H; }
