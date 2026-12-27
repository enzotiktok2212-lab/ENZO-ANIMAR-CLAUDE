// bahn.js — caminos: círculo y curva por puntos
import { THREE, clamp, V } from './engine.js';
const PI = Math.PI;
export const bahnK = (cx, cz, r, a0 = 0, dir = 1) => { const f = s => { const a = a0 + dir * s / r; return [cx + Math.sin(a) * r, cz + Math.cos(a) * r]; }; f.L = 2 * PI * r; f.ry = s => { const a = a0 + dir * s / r; return Math.atan2(dir * Math.cos(a), -dir * Math.sin(a)); }; return f; };
export const bahnP = (pts, zu = false) => { const c = new THREE.CatmullRomCurve3(pts.map(p => V(p[0], 0, p[1])), zu, 'centripetal'); c.arcLengthDivisions = 600; const L = c.getLength(), v = V(0, 0, 0); const f = s => { const u = clamp(s / L); c.getPointAt(u, v); return [v.x, v.z]; }; f.L = L; f.ry = s => { const t = c.getTangentAt(clamp(s / L)); return Math.atan2(t.x, t.z); }; return f; };
