// ---------- mundo ----------
const { ladeBau } = await import('./strasse.js'); await ladeBau(); const ST_ = await import('./stadt.js'); const { WIND, LICHTER, macheWagen } = ST_;
const NURSET = QS.get('sets')?.split(','), will = k => !NURSET || NURSET.includes(k);
const STA = will('STA') ? ST_.baueStadt(scene) : null; if (STA) SETS.STA = STA.g;
const stadt = (o = {}) => { use('STA'); STA.TU.userData.zeit(o.h ?? 9, o.m ?? 10); STA.MU.userData.dreh(NOWT); STA.TAU.forEach((t, i) => { const a = i * 2.4, R = 1.2 + (i % 3) * .9, c = o.tauben ?? [-3.4, 7]; t.visible = o.tauben !== 0; t.position.set(c[0] + Math.cos(a) * R, 0, c[1] + Math.sin(a) * R); t.rotation.y = i * 1.9 + Math.sin(NOWT * .7 + i) * .5; t.userData.leb(NOWT, 0); }); AO(1.8); };
const weltNull = () => { WIND.value = NOWT; LICHTER.emissiveIntensity = 0; };
const HU_ = await import('./huegel.js');
const HUE = will('HUE') ? HU_.baueHuegel(scene) : null; if (HUE) SETS.HUE = HUE.g; const STE = will('STE') ? HU_.baueSteg(scene) : null; if (STE) SETS.STE = STE.g; const GAR = will('GAR') ? HU_.baueGarten(scene) : null; if (GAR) SETS.GAR = GAR.g; const SCH = will('SCH') ? HU_.baueSchnee(scene) : null; if (SCH) SETS.SCH = SCH.g;
const huegel = (o = {}) => { use('HUE'); HUE.MU.userData.dreh(NOWT); for (const e of [HUE.SHA, HUE.SBL, HUE.SPA, ...HUE.LA]) e.visible = false; HUE.TU.userData.zeit(20, o.m ?? 45); HUE.WB.castShadow = o.wb !== 0; AO(1.8); }, steg = () => { use('STE'); STE.g.userData.boot.rotation.set(Math.sin(NOWT * .9) * .03, .7, Math.sin(NOWT * 1.2) * .05); STE.g.userData.schwan.position.set(-10 + NOWT * .35, -1.25 + Math.sin(NOWT * 1.4) * .05, -22); STE.g.userData.schwan.rotation.y = -1.2; AO(1.8); }, garten = () => { use('GAR'); AO(1.8); }, schnee = () => { use('SCH'); AO(1.8); };
const RA_ = await import('./raeume.js'); const { pfannkuchen, tasse, ballon, WAENDE } = RA_;
const AUS = NURSET && !NURSET.some(k => 'KUE FLU ZIM FRI KRA'.includes(k)) ? null : RA_.baueAussen(scene); if (AUS) SETS.AUS = AUS.g; const raum_ = (k, f) => { if (!will(k)) return null; const r = f(scene); SETS[k] = r.g; return r; };
const KUE = raum_('KUE', RA_.baueKueche), FLU = raum_('FLU', RA_.baueFlur), ZIM = raum_('ZIM', RA_.baueZimmer), FRI = raum_('FRI', RA_.baueFriseur), KRA = raum_('KRA', RA_.baueKranken), LAU = raum_('LAU', RA_.baueLaus);
// habitación(clave, {az, el, sun…}): luz de día que entra por la ventana
const zimmer = (k, o = {}) => { use(k, 'AUS'); if (k === 'FLU') { FLU.BANK.visible = false; FLU.D.rotation.y = 0; } innen({ az: PI * .86, el: 34, ...o }); AO(1.5); };
const wandAus = () => { for (const w of WAENDE) { const p = w.userData.p, n = w.userData.n; const in_ = (camera.position.x - p.x) * n.x + (camera.position.y - p.y) * n.y + (camera.position.z - p.z) * n.z > .02; w.visible = w.userData.fest ?? (w.userData.inv ? !in_ : in_); } };
