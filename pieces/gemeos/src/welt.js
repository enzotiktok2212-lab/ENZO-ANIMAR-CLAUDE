// ---------- mundo ----------
const { ladeBau, farbe, K, backen, topf } = await import('./strasse.js'); await ladeBau(); const ST_ = await import('./stadt.js'); const { WIND, LICHTER } = ST_; const { bild, flaeche, herzS, masse } = await import('./orte_h.js');
const HB_ = await import('./haarburg.js'), { tafel, lichter, BIRNE } = HB_; const LATM = HB_.LAT(); const { WAENDE } = await import('./raeume.js');
const LG = await import('./lares.js'), { limao, pastel, PEDRA, MARY, costa } = LG; await LG.ladeFotos(); const IG = await import('./igreja.js'), { BANK_Z, SITZ, SONNE_U } = IG;
const NURSET = QS.get('sets')?.split(','), will = k => !NURSET || NURSET.includes(k); const bau_ = (k, f) => { if (!will(k)) return null; const r = f(scene); SETS[k] = r.g; r.g.visible = false; return r; };
const SA = bau_('SA', LG.baueSala), QU = bau_('QU', LG.baueQuarto), AV = bau_('AV', LG.baueAvos), PA = bau_('PA', LG.bauePalco), FO = bau_('FO', LG.baueFoto), PI_ = bau_('PI', LG.bauePista), FE = bau_('FE', LG.baueFeira), SU = bau_('SU', LG.baueSumo), PR = bau_('PR', LG.bauePraia), AD = bau_('AD', LG.baueAdeus), NU = bau_('NU', LG.baueNuvem), KIR = bau_('IG', IG.baueKirche); const STR = KIR ? IG.baueStrahlen(KIR.g) : null;
// plateia: gente do bairro (pista, sumô, feira) e convidados sentados (igreja, despedida)
const SENTA = (c, w = 0) => { const a = c.hips.rotation.x; for (const l of [c.lL, c.lR]) { l.hp.rotation.set(-PI / 2 + .06 - a, 0, 0); l.kn.rotation.set(PI / 2 - .06 + (l === c.lL ? w : -w), 0, 0); l.an.rotation.set(0, 0, 0); l.ze.rotation.set(0, 0, 0); } };
const MENGE = masse(scene, { v: 7, poses: [['ruhe', 'froh'], ['jubel', 'lach'], ['schock', 'schock']], max: 90 }); MENGE.name = 'MENGE';
const SITZE = masse(scene, { v: 7, ab: 3, bau: EL.macheGast, max: 60, poses: [[{ aLx: .5, aRx: .5, aLe: 1.2, aRe: 1.2, aLz: .05, aRz: .05 }, 'ruhig', SENTA], [{ aLx: .7, aRx: .7, aLe: 1.7, aRe: 1.7, aLz: .4, aRz: .4, lean: -.08 }, 'froh', SENTA], [{ aLx: 2.7, aRx: 2.6, aLz: .4, aRz: .5, aLe: .3, aRe: .4, lean: -.04, headX: -.15 }, 'lach']] }); SITZE.name = 'SITZE';
const LAMP2 = new THREE.PointLight(0xffc890, 0, 60, 1.4); scene.add(LAMP2);
const weltNull = () => { WIND.value = NOWT; LICHTER.emissiveIntensity = 0; LATM.emissiveIntensity = .3; BIRNE.color.setHex(0xffe0a8); LAMP.color.setHex(0xffc890); LAMP.distance = 60; LAMP2.intensity = 0; LAMP2.color.setHex(0xffc890); MENGE.visible = SITZE.visible = false; hemi.color.setHex(0xdfeeff); hemi.groundColor.setHex(0xb0a088); camera.near = .25; if (KIR) { KIR.g.userData.tuer(0); KIR.HALO.visible = false; } };
// luzes: manha · dia · tarde · ouro · noite
const ZEIT = { manha: ['morgen', { el: 40, ex: 1.05, env: 1.0, hemi: .42, fog: .0006 }, .3, 0], dia: ['morgen', { el: 52, ex: 1.07, env: 1.04, hemi: .45, fog: .0005 }, .3, 0], tarde: ['morgen', { el: 30, ex: 1.03, env: .98, hemi: .4, fog: .0009 }, .5, .05], ouro: ['abend', { el: 26, ex: 1.03, env: .97, hemi: .42, fog: .0011 }, 1.2, .3], noite: ['nacht', { el: 44, ex: 1.46, env: .98, hemi: .5, fog: .0008, sun: 1.75 }, 2.6, 1] };
const luzz = (z, o = {}) => { const [sky, l, la, fe] = ZEIT[z]; licht(sky, o.az ?? .8, { ...l, drift: NOWT * .0014, ...(o.l ?? {}) }); LATM.emissiveIntensity = la; LICHTER.emissiveIntensity = fe; AO(1.8); };
const sala = (o = {}) => { use('SA'); SA.MESA.visible = false; innen({ az: -PI * .30, el: 36, sun: 1.25, env: .95, ...o }); AO(1.5); };
const quarto = (o = {}) => { use('QU'); innen({ az: PI * .84, el: 34, sun: 1.2, env: .95, ...o }); AO(1.5); };
const avos = (o = {}) => { use('AV'); innen({ sky: 'nacht', az: PI * .8, el: 36, sun: 1.5, env: .85, ex: 1.35, hemi: .55, ...o }); LAMP.position.set(-8.4, 5.6, -5.4); LAMP.intensity = 60; LAMP2.position.set(4, 5.6, -5.4); LAMP2.intensity = 60; AO(1.5); };
const palco = (o = {}) => { use('PA'); innen({ az: .5, el: 48, sun: 1.35, env: .62, hemi: .5, ex: 1.05, ...o }); AO(1.5); };
const patio = (o = {}) => { use('FO'); luzz('manha', { az: .6, ...o }); };
const pista = (o = {}) => { use('PI'); luzz('dia', { az: .7, ...o }); };
const feira = (o = {}) => { use('FE'); luzz(o.z ?? 'manha', { az: .55, ...o }); };
const dohyo = (o = {}) => { use('SU'); innen({ az: .6, el: 55, sun: 1.3, env: .7, hemi: .5, ...o }); AO(1.5); };
const praia = (o = {}) => { use('PR'); luzz(o.z ?? 'dia', { az: .7, ...o }); PR.setz(NOWT); };
const adeus = (o = {}) => { use('AD'); AD.CV.visible = !o.semQ; luzz('ouro', { az: .75, ...o }); };
const nuvem = (o = {}) => { use('NU'); luzz(o.z ?? 'manha', { az: 1.15, l: { el: 27, ex: .96, env: .72, hemi: .3, fog: .0006 }, ...o }); LAMP.position.set(1, 5.6, 10.5); LAMP.color.setHex(0xfff0dc); LAMP.intensity = o.lamp ?? 30; };
const igreja = (o = {}) => { licht('morgen', o.az ?? -PI / 2 + .38, { el: 26, ex: 1.12, env: .7, sun: 1.8, hemi: .92, kante: 1.5, fog: .00001, fill: o.fill ?? 30, ...(o.l ?? {}) }); hemi.color.setHex(0xfff2e0); hemi.groundColor.setHex(0xd09a74); use('IG'); KIR.g.userData.dicht.visible = !!o.dicht; SONNE_U.sv.value.copy(SV); KIR.g.userData.flamme(NOWT); STR.userData.setz(SV, NOWT, o.strahl ?? .8); AO(1.8); if (o.porta) { KIR.g.userData.tuer(o.porta); KIR.HALO.visible = true; KIR.HALO.material.opacity = clamp(o.porta) * .7; } };
const wandAus = () => { for (const w of WAENDE) { const p = w.userData.p, n = w.userData.n; const in_ = (camera.position.x - p.x) * n.x + (camera.position.y - p.y) * n.y + (camera.position.z - p.z) * n.z > .02; w.visible = w.userData.fest ?? (w.userData.inv ? !in_ : in_); } camera.updateMatrixWorld(); };
// ---------- plateias ----------
const povo = L => { MENGE.visible = true; MENGE.userData.setz(L); };
// lugares de um cenário: f(i) → {p, hop, ry} ou null
const torcida = (SI, f, o = {}) => { const A = []; SI.forEach(([x, y, z, ry], i) => { const h = Math.abs(Math.sin(i * 91.7) * 43758.5) % 1; if (h < (o.leer ?? .12)) return; const q = f(i, h); if (!q) return; A.push({ x, y: y + (q.hop ?? 0), z, ry: ry + (q.ry ?? 0), p: q.p ?? 0, v: i * 5 % 7, s: .9 }); }); povo(A); };
// bancos da igreja / cadeiras do gramado
const ALT = 1.2, lugar = (s, r, k) => [s * (5.6 + k * 2.6), SITZ.y, BANK_Z(r) - .1, PI], lugarA = (s, r, k) => [s * (3.6 + k * 2.7), 1.62, 6 + r * 3.8, PI];
const sentados = (L, p, o = {}) => { SITZE.visible = true; const Q = []; for (let r = o.von ?? 0; r < (o.bis ?? 9); r++) for (const s of [-1, 1]) for (let k = 0; k < (o.nk ?? 4); k++) { if (o.leer?.(s, r, k)) continue; const i = r * 8 + k * 2 + (s > 0 ? 1 : 0), [x, y, z] = (o.f ?? lugar)(s, r, k), st = p >= 2, hop = st ? Math.abs(Math.sin(L.T * 6.5 + i * .9)) * .42 : 0; Q.push({ x: x + Math.sin(i * 3.1) * .2, y: (st ? 0 : y - 1.5 * .96) + hop, z: z - (st ? .5 : 0), ry: PI + n1(L.T * .8, i + 4) * .2, rz: n1(L.T * .7, i) * .04, rx: 0, s: .96, v: (i * 5 + r * 3) % 7, p }); } SITZE.userData.setz(Q); };
