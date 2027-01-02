// ---------- ayudas de escena (2) ----------
// sacudida + onda en el suelo
const golpeC = (L, t0, p, a = .8) => { stoss(L, t0, a); welle(L, p, t0, { r: 9 }); };
// salto de A a B
const pulo = (t0, du, A, B, h, ry = 0) => t => { const k = clamp((t - t0) / du); return { x: lerp(A[0], B[0], k), y: lerp(A[1], B[1], k) + h * 4 * k * (1 - k), z: lerp(A[2], B[2], k), ry }; }, puloK = (t0, du) => t => { const k = (t - t0) / du; if (k < 0) return { crouch: .5 * clamp((t - t0 + .16) / .16), lean: .25 }; const a = easeInOut(clamp(k / .35)); if (k < 1) return { crouch: .5 * (1 - clamp(k / .15)), tip: .7 * clamp(k / .15), aLx: 1.6 * a, aRx: 1.9 * a, aLz: .5 * a, aRz: .5 * a, Ly: .5 * Math.sin(k * PI), Ry: .25 * Math.sin(k * PI), lean: lerp(.25, .12, a) }; const u = t - t0 - du, n = clamp(u / .05), f = Math.exp(-u * 9); return { crouch: .6 * n * Math.exp(-u * 7) * Math.cos(u * 11), lean: lerp(.12, .24, n) * Math.exp(-u * 6), tip: .7 * (1 - n), aLx: 1.6 * f, aRx: 1.9 * f, aLz: .5 * f, aRz: .5 * f }; };
// gente real en fila
const fila = (L, A) => { for (const [c, x, z, ry, P, M_, o] of A) A_(c, L, x, z, ry, P ?? 'ruhe', M_ ?? 'froh', o ?? {}); };
// arco entre dos puntos (llama que salta)
const arco = (a, b, h, k) => a.clone().lerp(b, k).add(V(0, h * 4 * k * (1 - k), 0));
