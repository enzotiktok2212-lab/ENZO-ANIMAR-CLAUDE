// ---------- mundo ----------
const { ladeBau, farbe, K, backen, topf } = await import('./strasse.js'); await ladeBau(); const ST_ = await import('./stadt.js'); const { WIND, LICHTER } = ST_; const { bild, flaeche, herzS, masse } = await import('./orte_h.js');
const HB_ = await import('./haarburg.js'), { tafel, lichter, BIRNE } = HB_; const LATM = HB_.LAT(); const { WAENDE } = await import('./raeume.js');
const LG = await import('./orte.js'), { gurke, glasG, kaktus, MUE, FEN } = LG;
const NURSET = QS.get('sets')?.split(','), will = k => !NURSET || NURSET.includes(k); const bau_ = (k, f) => { if (!will(k)) return null; const r = f(scene); SETS[k] = r.g; r.g.visible = false; return r; };
const TV = bau_('TV', LG.baueTvW), GAR = bau_('GAR', LG.baueGarten), BU = bau_('BU', LG.baueBuehne), SC = bau_('SC', LG.baueSchach), FL = bau_('FL', LG.baueFlurS), PZ = bau_('PZ', LG.bauePlatz), RO = bau_('RO', LG.baueRodeo), OZ = bau_('OZ', LG.baueOzean), KM = bau_('KM', LG.baueKirmes), MU_ = bau_('MU', LG.baueMuehle), IN = bau_('IN', LG.baueInnen), KL = bau_('KL', LG.baueKlasse), SB = bau_('SB', LG.baueStube);
// público: vecinos (gradas, plaza) e invitados sentados (boda)
const SENTA = c => { const a = c.hips.rotation.x; for (const l of [c.lL, c.lR]) { l.hp.rotation.set(-PI / 2 + .06 - a, 0, 0); l.kn.rotation.set(PI / 2 - .06, 0, 0); l.an.rotation.set(0, 0, 0); l.ze.rotation.set(0, 0, 0); } };
const HANDZU = { aLx: .5, aRx: .5, aLe: 1.2, aRe: 1.2, aLz: .05, aRz: .05 };
const MENGE = masse(scene, { v: 7, poses: [['ruhe', 'froh'], ['jubel', 'lach'], ['schock', 'schock'], [HANDZU, 'ruhig', SENTA], [HANDZU, 'schock', SENTA]], max: 70 }); MENGE.name = 'MENGE';
const SITZE = masse(scene, { v: 7, ab: 3, bau: EL.macheGast, max: 40, poses: [[HANDZU, 'froh', SENTA], [{ aLx: 1.0, aRx: 1.0, aLz: .9, aRz: .9, aLe: 1.2, aRe: 1.2, lean: -.2, fL: 'offen', fR: 'offen' }, 'schock', SENTA], [{ aLx: 2.7, aRx: 2.6, aLz: .4, aRz: .5, aLe: .3, aRe: .4, lean: -.04, headX: -.15 }, 'lach']] }); SITZE.name = 'SITZE';
const LAMP2 = new THREE.PointLight(0xffc890, 0, 60, 1.4); scene.add(LAMP2);
const weltNull = () => { WIND.value = NOWT; LICHTER.emissiveIntensity = 0; LATM.emissiveIntensity = .3; BIRNE.color.setHex(0xffe0a8); LAMP.color.setHex(0xffc890); LAMP.distance = 60; LAMP2.intensity = 0; LAMP2.color.setHex(0xffc890); MENGE.visible = SITZE.visible = false; hemi.color.setHex(0xdfeeff); hemi.groundColor.setHex(0xb0a088); camera.near = .25; };
// luces: manha · dia · tarde · ouro · noite · sturm (tormenta con el molino humeando)
const ZEIT = { manha: ['morgen', { el: 40, ex: 1.05, env: 1.0, hemi: .42, fog: .0006 }, .3, 0], dia: ['morgen', { el: 52, ex: 1.07, env: 1.04, hemi: .45, fog: .0005 }, .3, 0], tarde: ['morgen', { el: 30, ex: 1.03, env: .98, hemi: .4, fog: .0009 }, .5, .05], ouro: ['abend', { el: 26, ex: 1.03, env: .97, hemi: .42, fog: .0011 }, 1.2, .3], noite: ['nacht', { el: 44, ex: 1.46, env: .98, hemi: .5, fog: .0008, sun: 1.75 }, 2.6, 1], sturm: ['abend', { el: 34, ex: .92, env: .74, hemi: .36, fog: .002, sun: .6 }, .6, .5] };
const luzz = (z, o = {}) => { const [sky, l, la, fe] = ZEIT[z]; licht(sky, o.az ?? .8, { ...l, drift: NOWT * .0014, ...(o.l ?? {}) }); LATM.emissiveIntensity = la; LICHTER.emissiveIntensity = fe; AO(1.8); };
const studio = (o = {}) => { use('TV'); innen({ az: .55, el: 50, sun: 1.3, env: .78, hemi: .55, ex: 1.05, ...o }); AO(1.5); };
const garten = (o = {}) => { use('GAR'); GAR.TI.visible = !!o.tisch; GAR.ST.visible = !!o.stuhl; GAR.KA.visible = !!o.kaktus; GAR.PO.visible = !!o.pool; luzz(o.z ?? 'dia', { az: .7, ...o }); const w = GAR.wa; w.position.y = 1.38 + Math.sin(NOWT * 2.2) * .03; GAR.EN.position.y = 1.4 + Math.sin(NOWT * 2.6) * .07; GAR.EN.rotation.set(Math.sin(NOWT * 2) * .08, NOWT * .4, Math.cos(NOWT * 2.3) * .1); };
const theater = (o = {}) => { use('BU'); innen({ az: .5, el: 48, sun: 1.4, env: .6, hemi: .5, ex: 1.06, ...o }); AO(1.5); };
const schach = (o = {}) => { use('SC'); innen({ az: .5, el: 52, sun: 1.3, env: .75, hemi: .55, ...o }); LAMP.position.set(0, 9, 1); LAMP.intensity = 30; AO(1.5); };
const flur = (o = {}) => { use('FL'); innen({ az: .5, el: 46, sun: 1.2, env: .92, ...o }); AO(1.5); };
const platz = (o = {}) => { use('PZ'); luzz('dia', { az: .7, ...o }); };
const rodeo = (o = {}) => { use('RO'); luzz('tarde', { az: .8, l: { el: 36, ex: 1.06, env: .95, hemi: .4, fog: .0008 }, ...o }); };
const ozean = (o = {}) => { use('OZ'); luzz('dia', { az: .7, ...o }); OZ.setz(NOWT); };
const kirmes = (o = {}) => { use('KM'); KM.MA.visible = o.mass !== 0; KM.LA.visible = !!o.latte; for (const w of KM.ZUG) w.visible = !!o.zug; luzz(o.z ?? 'dia', { az: .7, ...o }); KM.dreh(NOWT); };
const muehle_ = (o = {}) => { use('MU'); MU_.HZ.visible = !!o.fest; luzz(o.z ?? 'dia', { az: .75, ...o }); MU_.MU.userData.dreh(NOWT * (o.v ?? 1)); };
const innenM = (o = {}) => { use('IN'); innen({ az: PI / 2 + .12, el: 30, sun: 1.5, env: .72, hemi: .6, ex: 1.05, ...o }); IN.dreh(NOWT); LAMP.position.set(-4, 7, 3); LAMP.intensity = o.lamp ?? 40; AO(1.5); };
// humo dentro: luz naranja que titila desde el fondo; nunca llamas
const qualmL = (k = 1, o = {}) => { innenM({ sun: .75, env: .42, hemi: .34, ex: 1.12, lamp: 0, ...o }); scene.fog.color.setRGB(.42, .33, .29); scene.fog.density = .012 * k; LAMP.color.setHex(0xff8a3c); LAMP.position.set(-5, 6, -5); LAMP.intensity = (120 + 34 * n1(NOWT * 6, 3)) * k; LAMP2.color.setHex(0xffd9a8); LAMP2.position.set(6.2, 5.8, -1.4); LAMP2.intensity = 46; };
const klasse = (o = {}) => { use('KL'); innen({ az: -PI / 2 - .3, el: 34, sun: 1.25, env: .95, ...o }); AO(1.5); };
const stube = (o = {}) => { use('SB'); SB.S[0].visible = !!o.vorn; innen({ az: PI * .86, el: 34, sun: 1.2, env: .95, ...o }); AO(1.5); };
const wandAus = () => { for (const w of WAENDE) { const p = w.userData.p, n = w.userData.n; const in_ = (camera.position.x - p.x) * n.x + (camera.position.y - p.y) * n.y + (camera.position.z - p.z) * n.z > .02; w.visible = w.userData.fest ?? (w.userData.inv ? !in_ : in_); } camera.updateMatrixWorld(); };
// ---------- público ----------
const povo = L => { MENGE.visible = true; MENGE.userData.setz(L); };
const tribuene = (SI, f, o = {}) => { const A = []; SI.forEach(([x, y, z, ry], i) => { const h = Math.abs(Math.sin(i * 91.7) * 43758.5) % 1; if (h < (o.leer ?? .08)) return; const q = f(i, h); if (!q) return; const st = (q.p ?? 0) < 3; A.push({ x, y: y + (q.hop ?? 0) - (st ? 0 : 1.5 * .9 - .2), z, ry: ry + (q.ry ?? 0), p: q.p ?? 0, v: i * 5 % 7, s: .9 }); }); povo(A); };
// sillas de la boda (s lado, r fila, k puesto)
const stuhlP = (s, r, k) => [s * (4.2 + k * 2.5), 1.78, -1 + r * 4.2];
const gaeste = (L, p, o = {}) => { SITZE.visible = true; const Q = []; for (let r = o.von ?? 0; r < (o.bis ?? 4); r++) for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { if (o.leer?.(s, r, k)) continue; const i = r * 6 + k * 2 + (s > 0 ? 1 : 0), [x, y, z] = stuhlP(s, r, k), st = p >= 2, hop = st ? Math.abs(Math.sin(L.T * 6.5 + i * .9)) * .42 : 0; Q.push({ x: x + Math.sin(i * 3.1) * .1, y: (st ? 0 : y - 1.5 * .94) + hop, z: z - (st ? 1.4 : .1), ry: PI + n1(L.T * .8, i + 4) * .2, rz: n1(L.T * .7, i) * .04, s: .94, v: (i * 5 + r * 3) % 7, p }); } SITZE.userData.setz(Q); };
