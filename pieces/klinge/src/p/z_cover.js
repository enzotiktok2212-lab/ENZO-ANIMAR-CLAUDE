// ===== PORTADAS (no son planos del vídeo): escenas propias; el texto lo pone portada.py =====
const CVP = p => { camera.updateMatrixWorld(); camera.updateProjectionMatrix(); const q = p.clone().project(camera); return [Math.round((q.x + 1) / 2 * W), Math.round((1 - q.y) / 2 * H)]; };
const CV = [
  // 1: en el Kerker, yo en primer plano con la espada negra de runas en alto; detrás, la cabeza del dragón con los ojos rojos y la boca abierta
  L => { keSet({ fill: 26 }); KE.TL.forEach(l => l.userData.base = 220); const D = drAt(-26); D.pose(L.T, { lower: .4, open: .55, eyeL: 1.4, wide: true, look: 0 }); DR.g.position.x = KEX - 3; DR.g.rotation.y = .55; KE.RED.intensity = 70;
    put(held, KEX + .6, 0, 7, .3); actuar(held, 0, [[0, { aRx: 2.4, aRz: .25, aRe: .3, aLx: .6, aLz: -.3, aLe: .9, headX: -.05, lean: -.04, lLx: .25, lRx: -.2 }]], { T: L.T }); holdSw(blackSw(), held, 'R', .55); cara(held, L.T, { expr: 'determined', mouth: 'flat', noBlink: 1 }); swGlow(L, 2.2); aura(L, swMid(HSW), 0xff2a2a, 50, 1.2);
    cam(...(window.__cam || [[KEX + 2.2, 5.2, 24], [KEX + 1.4, 9.2, -4], 54])); return { sw: CVP(swMid(HSW)), head: CVP(hp(held)), eye: CVP(DR.eyeP()) }; },
  // 2: en la plaza, yo con la espada oxidada (×0,3) y, al lado, el rey con su espada de oro (×40.000); gente riéndose al fondo
  L => { stSet({ c: V(0, 0, 20), fill: 30 }); put(held, -2.1, 0, 22, .25); actuar(held, 0, [[0, { aRx: 1.55, aRz: -.1, aRe: .5, aLx: .3, aLz: .3, aLe: 1.6, headZ: .12 }]], { T: L.T }); holdSw(HSW, held, 'R', 1.5); cara(held, L.T, { expr: 'worried', mouth: 'grimace', noBlink: 1 });
    put(koenig, 2.0, 0, 21, -.3); actuar(koenig, 0, [[0, raiseP({ aRx: 2.3, aRz: -.25, headY: -.3 })]], { T: L.T }); holdSw(KSW, koenig, 'R', .15); cara(koenig, L.T, { expr: 'smug', noBlink: 1 }); SL.color.setHex(0xffd060); SL.intensity = 90; SL.position.copy(swTip(KSW)); aura(L, swMid(KSW), 0xffe070, 50, 1.6);
    plazaCrowd(L, 12, 'laugh', { cz: 14, r0: 10, r1: 22, gap: 2.1, face: V(0, 4, 22) });
    cam(...(window.__cam || [[0, 6, 42], [0, 6.8, 21], 46])); return { hsw: CVP(swTip(HSW)), ksw: CVP(swTip(KSW)), held: CVP(hp(held)), king: CVP(hp(koenig)) }; },
];
window.renderCover = v => { const T = 30; S.push({ t0: T - .5, t1: T + .5, tr: null, zoom: null, sfx: [], fn: L => { window.__cv = CV[v](L); } }); COVER = { cam() {} };
  renderShot(S.length - 1, T, null, 0); S.pop(); COVER = null; return window.__cv; };
