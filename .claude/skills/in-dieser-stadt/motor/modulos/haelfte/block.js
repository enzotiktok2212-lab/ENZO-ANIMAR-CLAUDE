// BLOCKWELT — mundo de bloques propio: texturas de píxel dibujadas aquí, bloques con oclusión en los vértices y figuras esculpidas en vóxeles finos.
import * as THREE from 'three';
export const rng = s => { let a = (s * 2654435761) >>> 0 || 1; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const N = 16;
const px = (seed, fn) => { const c = document.createElement('canvas'); c.width = c.height = N * 8; const g = c.getContext('2d'), r = rng(seed); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const q = fn(x, y, r); if (!q) continue; g.fillStyle = q; g.fillRect(x * 8, y * 8, 8, 8); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8; return t; };
const von = (r, a) => a[Math.floor(r() * a.length)];
const GRAS = ['#57b765', '#4fae62', '#63c26a', '#48a45e', '#74cd70', '#3f985a'], ERDE = ['#8a5a4a', '#7d5044', '#96654f', '#724a40', '#a37258'], SCHNEE = ['#f4f8ff', '#eaf1fd', '#fbfdff', '#e2ebfa'];
const rand = [3, 5, 4, 2, 3, 6, 5, 3, 2, 4, 5, 3, 4, 6, 4, 2];
export const TEX = {
  gras: px(1, (x, y, r) => von(r, GRAS)), erde: px(2, (x, y, r) => von(r, ERDE)),
  grasS: px(3, (x, y, r) => y < rand[x] ? von(r, GRAS) : von(r, ERDE)), schnee: px(4, (x, y, r) => von(r, SCHNEE)), schneeS: px(5, (x, y, r) => y < rand[x] + 1 ? von(r, SCHNEE) : von(r, ERDE)),
  weg: px(6, (x, y, r) => von(r, ['#e2b878', '#d8ab6b', '#ebc58a', '#cf9f60', '#dfb372'])),
  stamm: px(7, (x, y, r) => (x + Math.floor(y / 2)) % 8 < 2 ? von(r, ['#b98a63', '#a97b57']) : von(r, ['#efdcc0', '#e6cfae', '#f5e6cd'])),
  ring: px(8, (x, y, r) => { const d = Math.floor(Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5))); return d > 6 ? '#b98a63' : d % 2 ? '#f3dfbf' : '#dcb98c'; }),
  brett: px(9, (x, y, r) => y % 5 === 4 ? '#8f4a34' : (x + Math.floor(y / 5) * 7) % 16 === 0 ? '#a0563b' : von(r, ['#cf7a52', '#c67049', '#d8855b', '#c97450'])),
  balken: px(10, (x, y, r) => x % 4 === 0 ? '#5b3a3a' : von(r, ['#744b46', '#6b4440', '#7e534c'])),
  dach: px(11, (x, y, r) => { const z = Math.floor(y / 4), u = (x + (z % 2) * 4) % 8; return y % 4 === 3 || u === 0 ? '#2b4f78' : von(r, ['#3f77ad', '#396ea3', '#4a85ba']); }),
  stein: px(12, (x, y, r) => (y % 8 === 7 || (x + (y > 7 ? 5 : 0)) % 10 === 0) ? '#77809a' : von(r, ['#a5aec4', '#9aa3ba', '#b2bacd'])),
  glas: px(13, (x, y, r) => x < 2 || y < 2 || x > 13 || y > 13 || x === 7 || x === 8 || y === 7 || y === 8 ? '#f6ead8' : von(r, ['#ffd884', '#ffcf6e', '#ffe29c'])),
  tuer: px(14, (x, y, r) => x % 5 === 0 ? '#2f7f78' : (x === 12 && y === 8) ? '#ffe08a' : von(r, ['#45a89c', '#3f9f94', '#4db3a6'])),
  lampe: px(15, (x, y, r) => x < 2 || x > 13 || y < 2 || y > 13 ? '#5a3a48' : von(r, ['#fff0b8', '#ffe59a', '#fff7d6'])),
};
const laub = (s, p) => px(s, (x, y, r) => r() < .2 ? null : von(r, p));
Object.assign(TEX, { laubR: laub(21, ['#ff7f5c', '#f56a50', '#ff9670', '#e4573f', '#ffad7d']), laubG: laub(22, ['#ffc24d', '#f7b03a', '#ffd36e', '#eda02b']), laubP: laub(23, ['#ff9fb8', '#f98aa8', '#ffb7c9', '#ee7598']), tanne: laub(24, ['#2f7f7a', '#286f6c', '#388e86', '#225f60']) });
// bloque → [lado, arriba, abajo]
export const ART = { gras: ['grasS', 'gras', 'erde'], erde: ['erde', 'erde', 'erde'], schnee: ['schneeS', 'schnee', 'erde'], schneeB: ['schnee', 'schnee', 'schnee'], weg: ['erde', 'weg', 'erde'], stamm: ['stamm', 'ring', 'ring'], brett: ['brett', 'brett', 'brett'], balken: ['balken', 'balken', 'balken'], dach: ['dach', 'dach', 'dach'], stein: ['stein', 'stein', 'stein'], glas: ['glas', 'brett', 'brett'], tuer: ['tuer', 'brett', 'brett'], laubR: ['laubR', 'laubR', 'laubR'], laubG: ['laubG', 'laubG', 'laubG'], laubP: ['laubP', 'laubP', 'laubP'], tanne: ['tanne', 'tanne', 'tanne'] };
const OFFEN = /laub|tanne/, MC = {};
export const mat = (k, ao = false) => MC[k + ao] ??= new THREE.MeshStandardMaterial({ map: TEX[k], roughness: .92, vertexColors: ao, ...(OFFEN.test(k) ? { alphaTest: .35, side: THREE.DoubleSide } : {}), ...(k === 'glas' ? { emissive: 0xffb040, emissiveMap: TEX.glas, emissiveIntensity: .15 } : {}) });
export const boxMats = a => { const [s, t, b] = ART[a]; return [mat(s), mat(s), mat(t), mat(b), mat(s), mat(s)]; };
const F = [[[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]]];
const AOK = [.5, .68, .84, 1];
// lista [[x,y,z,art],…] → grupo con solo las caras visibles y sombra en las esquinas
export function welt(L) { const M = new Map(L.map(b => [b[0] + ',' + b[1] + ',' + b[2], b[3]])), G = {}; const zu = (x, y, z) => { const a = M.get(x + ',' + y + ',' + z); return a && !OFFEN.test(a) ? 1 : 0; }, da = (x, y, z) => M.has(x + ',' + y + ',' + z) ? 1 : 0;
  for (const [x, y, z, a] of L) F.forEach(([n, u, v], i) => { const q = OFFEN.test(a) ? 0 : zu(x + n[0], y + n[1], z + n[2]); if (q) return; const k = ART[a][i === 2 ? 1 : i === 3 ? 2 : 0], g = G[k] ??= { p: [], n: [], t: [], c: [], i: [] }, b = g.p.length / 3, P = [x + n[0], y + n[1], z + n[2]], ao = [];
    for (const [s, w] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { for (let j = 0; j < 3; j++) g.p.push([x, y, z][j] + (n[j] + u[j] * s + v[j] * w) / 2 + (j === 1 ? .5 : 0)); g.n.push(...n); g.t.push((s + 1) / 2, (w + 1) / 2);
      const A = da(P[0] + u[0] * s, P[1] + u[1] * s, P[2] + u[2] * s), B = da(P[0] + v[0] * w, P[1] + v[1] * w, P[2] + v[2] * w), C = da(P[0] + u[0] * s + v[0] * w, P[1] + u[1] * s + v[1] * w, P[2] + u[2] * s + v[2] * w), l = AOK[A && B ? 0 : 3 - A - B - C]; ao.push(l); g.c.push(l, l, l); }
    g.i.push(...(ao[0] + ao[2] > ao[1] + ao[3] ? [b, b + 1, b + 2, b, b + 2, b + 3] : [b + 1, b + 2, b + 3, b + 1, b + 3, b])); });
  const O = new THREE.Group(); for (const k in G) { const g = new THREE.BufferGeometry(), q = G[k]; g.setAttribute('position', new THREE.Float32BufferAttribute(q.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(q.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(q.t, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(q.c, 3)); g.setIndex(q.i); const m = new THREE.Mesh(g, mat(k, true)); m.castShadow = m.receiveShadow = true; O.add(m); } return O; }
// ---------- vóxeles finos (figuras) ----------
export const VM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 });
const col = new THREE.Color();
// fn(x,y,z) → color o null; origen = esquina; piv = [px,py,pz] en vóxeles queda en 0,0,0
export function vox(w, h, d, s, piv, fn, seed = 1) { const A = new Map(), r = rng(seed); for (let x = -3; x < w + 3; x++) for (let y = -3; y < h + 3; y++) for (let z = -3; z < d + 3; z++) { const c = fn(x, y, z); if (c) A.set(x + ',' + y + ',' + z, c); }
  const p = [], n = [], c = [], I = []; for (const [k, a] of A) { const [x, y, z] = k.split(',').map(Number); col.set(a); const j = .93 + r() * .13; for (const [m, u, v] of F) { if (A.has((x + m[0]) + ',' + (y + m[1]) + ',' + (z + m[2]))) continue; const b = p.length / 3; for (const [q, e] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const P = [x + .5, y + .5, z + .5].map((o, i) => (o + (m[i] + u[i] * q + v[i] * e) / 2 - piv[i]) * s); p.push(...P); n.push(...m); c.push(col.r * j, col.g * j, col.b * j); } I.push(b, b + 1, b + 2, b, b + 2, b + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(I); const m = new THREE.Mesh(g, VM); m.castShadow = m.receiveShadow = true; return m; }
const rund = (x, y, z, w, h, d, e = 5) => Math.abs((x + .5) / w * 2 - 1) ** e + Math.abs((y + .5) / h * 2 - 1) ** e + Math.abs((z + .5) / d * 2 - 1) ** e <= 1.08;
const inn = (x, y, z, w, h, d) => x >= 0 && y >= 0 && z >= 0 && x < w && y < h && z < d;
const J = (p, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.order = 'YXZ'; p.add(g); return g; };
// ---------- Mika ----------
export function mika() { const S = .045, root = new THREE.Group(), hips = J(root, 0, .74, 0), torso = J(hips, 0, 0, 0), HA = '#e8b08a', HD = '#d99a74', JK = '#ffc928', JD = '#e8a912', HOSE = '#3f63b8', HS = '#6a3a24', MU = '#2fa35a', ST = '#d8443c';
  torso.add(vox(16, 16, 9, S, [8, 0, 4.5], (x, y, z) => { if (y === 15 && x > 3 && x < 12 && z > -2 && z < 10 && inn(0, 0, 1, 1, 1, 2)) return z === 9 || z === -1 ? JD : JK; if (!inn(x, y, z, 16, 16, 9)) { if (z === 9 && y > 2 && y < 6 && ((x > 1 && x < 6) || (x > 9 && x < 14))) return JD; if (z === 9 && [5, 8, 11, 14].includes(y) && x === 8) return '#f7f0e0'; return null; } if (z === 8 && (x === 7)) return JD; if (y < 2) return JD; if (y === 9) return x % 2 ? JK : '#ffd650'; return JK; }, 2));
  const neck = J(torso, 0, 16 * S, 0), KO = {}; const gesicht = art => (x, y, z) => { const mutze = y >= 13; if (mutze) { if (y > 20) { return Math.hypot(x - 8.5, y - 22, z - 7.5) < 2.7 ? '#ffe36a' : null; } const o = y < 16 ? 1 : y > 18 ? -2 : 0; if (x >= -o && x < 18 + o && z >= -o && z < 15 + o && y < 20) { const e = (x === -o || x === 17 + o) && (z === -o || z === 14 + o); if (e) return null; return y < 16 ? (x + z) % 2 ? '#248a4a' : MU : y === 17 ? '#f4f0df' : MU; } return null; }
      // pelo rizado que asoma
      if (z < 11 && (x === -1 || x === 18) && y > 5 && y < 13 && (z * 3 + y) % 4 !== 0) return (y + z) % 3 ? HS : '#84492c'; if (z === -1 && y > 2 && y < 13 && (x * 5 + y) % 6 !== 0) return (y + x) % 3 ? HS : '#84492c'; if (z === 15 && y > 9 && y < 13 && ((x < 6 && y > 11 - (x % 3)) || (x > 11 && y > 11 - (x % 2)))) return (x + y) % 3 ? HS : '#84492c';
      if (z === 15 && x > 7 && x < 10 && y > 3 && y < 6) return HD; if (!inn(x, y, z, 18, 13, 15)) { if (art !== 'froh' && z === 15 && y === (art === 'oh' ? 11 : 10) && ((x > 2 && x < 7) || (x > 10 && x < 15))) return HS; if (z === 15 && art === 'froh' && y === 10 && ((x > 2 && x < 7) || (x > 10 && x < 15))) return HS; return null; }
      if ((x === 0 || x === 17) && (y === 0) && (z === 14 || z === 0)) return null; if (z < 9 && y > 8) return HS;
      if (z === 14) { for (const [e, m] of [[3, 1], [11, -1]]) { const u = x - e, w = y - 5; if (art === 'froh' || art === 'zu') { const q = [0, 1, 1, 0]; if (u >= 0 && u < 4 && w === 1 + q[u]) return '#2b1a18'; } else if (u >= 0 && u < 4 && w >= 0 && w < 4) { const i = m > 0 ? u : 3 - u; if (i === 0) return '#ffffff'; if (u === (2) && w === 3) return '#ffffff'; return w === 0 ? '#3f8f8a' : '#1f2f3a'; } }
        if ((y === 4) && [1, 2, 15, 16].includes(x)) return '#f08f7d'; if (y === 4 && (x === 4 || x === 13)) return HD;
        if (art === 'froh') { if (y === 3 && x > 4 && x < 13) return '#7a2222'; if (y === 2 && x > 5 && x < 12) return '#ffffff'; if (y === 1 && x > 6 && x < 11) return '#e8606a'; } else if (art === 'oh') { if (y > 0 && y < 4 && x > 6 && x < 11) return '#7a2222'; } else if (y === 2 && x > 5 && x < 12) return '#9a4a3a'; }
      return HA; };
  for (const a of ['auf', 'froh', 'oh', 'zu']) { KO[a] = vox(18, 23, 15, S, [9, 0, 7.5], gesicht(a), 3); neck.add(KO[a]); }
  const arm = s => { const a = J(torso, s * 8.2 * S, 14.4 * S, 0), o = vox(5, 9, 6, S, [s > 0 ? 0 : 5, 8.4, 3], (x, y, z) => inn(x, y, z, 5, 9, 6) ? JK : null, 5), e = J(a, s * 2.5 * S, -7.6 * S, 0); a.add(o); e.add(vox(5, 9, 6, S, [2.5, 8.6, 3], (x, y, z) => { if (y >= 3 && y <= 4 && x >= -1 && x < 6 && z >= -1 && z < 7) return JD; if (!inn(x, y, z, 5, 9, 6)) return null; return y > 3 ? JK : y === 0 && x % 2 ? HD : HA; }, 6)); return [a, e]; };
  const bein = s => { const a = J(hips, s * 4 * S, 0, 0), k = J(a, 0, -8 * S, 0); a.add(vox(7, 9, 7, S, [3.5, 8.5, 3.5], (x, y, z) => inn(x, y, z, 7, 9, 7) ? HOSE : null, 7)); k.add(vox(7, 9, 7, S, [3.5, 8.4, 3.5], (x, y, z) => { if (y < 4 && x >= -1 && x < 8 && z >= -1 && z < 9 && !(y === 3 && z > 7)) return y === 0 ? '#f4ead8' : ST; if (y === 4 && x >= -1 && x < 8 && z >= -1 && z < 8) return '#8fb0ee'; return inn(x, y, z, 7, 9, 7) ? HOSE : null; }, 8)); return [a, k]; };
  const [aL, eL] = arm(1), [aR, eR] = arm(-1), [bL, kL] = bein(1), [bR, kR] = bein(-1);
  return { root, hips, torso, neck, aL, eL, aR, eR, bL, kL, bR, kR, gesicht(n) { for (const k in KO) KO[k].visible = k === n; } }; }
// ---------- Keks: perrito color galleta (patas cortas, orejas grandes) ----------
export function keks() { const S = .042, root = new THREE.Group(), rumpf = J(root, 0, .34, -.3), BR = '#e59a4e', B2 = '#d6863a', CR = '#fff1dc';
  rumpf.add(vox(12, 12, 20, S, [6, 4, 3], (x, y, z) => { const o = (x * 7 + z * 5 + y * 3) % 5 === 0 ? 1 : 0; if (!rund(x, y, z, 12, 12, 20) && !(o && rund(x * .9 + .5, y * .9 + .4, z * .94 + .5, 12, 12, 20))) return null; if (z > 15 && y < 9) return CR; if (y < 3) return CR; return (z * 3 + x) % 7 ? BR : B2; }, 11));
  const hals = J(rumpf, 0, 5.5 * S, 15 * S); hals.add(vox(12, 3, 9, S, [6, 1.5, 4.5], (x, y, z) => inn(x, y, z, 12, 3, 9) ? '#2f8fd0' : null, 12)); const marke = J(hals, 0, -1.6 * S, 5.2 * S); marke.add(vox(7, 7, 2, S * .9, [3.5, 6.5, 1], (x, y, z) => inn(x, y, z, 7, 7, 2) && Math.hypot(x - 3, y - 3) < 3.6 ? (z === 1 && [[1, 4], [4, 5], [5, 2], [2, 2], [3, 3]].some(([a, b]) => a === x && b === y) ? '#6a3518' : '#f0c06a') : null, 13));
  const kopf = J(hals, 0, 2 * S, 2 * S), KO = {}; const g = art => (x, y, z) => { // hocico
      if (z >= 11 && z < 16 && x > 3 && x < 12 && y >= 0 && y < 6) { if (z === 15 && y > 3 && x > 5 && x < 10) return '#2a1c1e'; if ((x === 4 || x === 11) && (y === 5 || y === 0)) return null; if (y === 1 && z > 12 && art === 'froh') return '#7a2a2a'; if (y === 0 && art === 'froh' && z > 12) return x > 5 && x < 10 ? '#ff7d8c' : null; return CR; }
      if (art === 'froh' && z >= 13 && z < 17 && x > 5 && x < 10 && y === -1) return '#ff7d8c';
      if (!rund(x, y, z, 16, 14, 12, 7)) return null; if (x === 7 || x === 8) { if (z > 6 && y > 4) return CR; }
      if (z === 11 || z === 10) { for (const [e, m] of [[2, 1], [11, -1]]) { const u = x - e, w = y - 6; if (art === 'froh') { if (u >= 0 && u < 3 && w === (u === 1 ? 2 : 1)) return '#2a1c1e'; } else if (u >= 0 && u < 3 && w >= 0 && w < 4) return (m > 0 ? u === 1 : u === 1) && w === 3 ? '#ffffff' : '#2a1c1e'; if (art !== 'froh' && u >= 0 && u < 3 && w === 5) return CR; } }
      if (y < 5 && z > 5) return CR; return (x + y * 2 + z) % 6 ? BR : B2; };
  for (const a of ['auf', 'froh']) { KO[a] = vox(16, 14, 16, S, [8, 3, 4], g(a), 14); kopf.add(KO[a]); }
  const ohr = s => { const o = J(kopf, s * 5.4 * S, 9.6 * S, -.5 * S); o.add(vox(6, 9, 3, S, [3, 0, 1.5], (x, y, z) => { const b = 3 - Math.floor(y / 3); if (!inn(x, y, z, 6, 9, 3) || Math.abs(x - 2.5) > b - .4) return null; return z === 2 && Math.abs(x - 2.5) < b - 1.2 ? '#ffb3a4' : B2; }, 15)); return o; };
  const bein = (x, z) => { const b = J(root, x, .34, z); b.add(vox(5, 9, 5, S, [2.5, 8.1, 2.5], (a, y, c) => (y < 2 && a >= 0 && a < 5 && c >= 0 && c < 6) ? '#ffffff' : inn(a, y, c, 5, 9, 5) ? (y < 4 ? CR : BR) : null, 16)); return b; };
  const rute = J(rumpf, 0, 6 * S, -2.6 * S); rute.add(vox(6, 6, 10, S, [3, 3, 9], (x, y, z) => rund(x, y, z, 6, 6, 10, 3) ? z < 3 ? CR : BR : null, 17));
  const mutz = vox(12, 3, 9, S, [6, 0, 4.5], (x, y, z) => inn(x, y, z, 12, 3, 9) && !(y > 0 && (x < 2 || x > 9 || z < 2 || z > 6)) ? '#f8fbff' : null, 18); mutz.position.set(0, 10.9 * S, 1.5 * S); kopf.add(mutz);
  return { root, rumpf, hals, kopf, marke, oL: ohr(1), oR: ohr(-1), vL: bein(.14, .3), vR: bein(-.14, .3), hL: bein(.14, -.24), hR: bein(-.14, -.24), rute, schnee: mutz, gesicht(n) { for (const k in KO) KO[k].visible = k === n; } }; }
export const herz = () => vox(9, 8, 3, .045, [4.5, 4, 1.5], (x, y, z) => { if (!inn(x, y, z, 9, 8, 3)) return null; const R = ['....#....', '...###...', '..#####..', '.#######.', '#########', '#########', '#########', '.###.###.']; return R[y][x] === '#' ? (x < 4 && y > 4 && x > 1 && z === 2 ? '#ffc2cf' : '#ff4f78') : null; }, 20);
