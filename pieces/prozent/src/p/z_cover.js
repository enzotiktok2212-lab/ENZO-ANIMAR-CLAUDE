// ===== PORTADAS (no son planos del vídeo): escenas propias; el texto lo pone portada.py =====
const CVP = p => { camera.updateMatrixWorld(); camera.updateProjectionMatrix(); const q = p.clone().project(camera); return [Math.round((q.x + 1) / 2 * W), Math.round((1 - q.y) / 2 * H)]; };
const CV = [
  // 1: la arena al atardecer: yo en el centro con las manos en los bolsillos, aburrido; detrás el Feuerdrache rugiendo con las alas abiertas y Falk señalándome
  L => { arSet({ c: V(ARX, 0, 0) }); put(ich, ARX, 1.2, 6, 0); actuar(ich, 0, [[0, lazyP]], { T: L.T }); cara(ich, L.T, { expr: 'tired', eyes: 'half', mouth: 'flat', noBlink: true }); AURA.userData.set(V(ARX, 1.2, 6), L.T, .45, { s: .8 });
    dra(ARX + 1, 1.2, -12, -.1, L, { s: .6, jaw: .9, pitch: 0, headX: .25, spread: 1, flap: .35 }); put(falk, ARX - 7, 1.2, -6, .4); actuar(falk, 0, [[0, { aRx: 1.65, aRz: -.1, aRe: .05 }]], { T: L.T }); grin(falk, L.T);
    stands(L, { mode: 'shock', n: 20, rows: 3 }); cam(...(window.__cam || [[ARX + 1, 6, 28], [ARX, 11.8, 0], 66])); return { hero: CVP(hp(ich)), dra: CVP(DRA.userData.headW()) }; },
  // 2: crepúsculo con los focos: el director enorme delante; yo con el aura dorada estallando a su alrededor
  L => { arSet({ dusk: true, c: V(ARX, 0, 0) }); put(dir, ARX - 2.2, 1.2, -2, .35); actuar(dir, 0, [[0, { aLx: .4, aRx: .4, aLz: .3, aRz: .3 }]], { T: L.T }); cara(dir, L.T, { expr: 'angry', mouth: 'flat', noBlink: true });
    put(ich, ARX + 2.4, 1.2, 4, -.35); actuar(ich, 0, [[0, { aLx: .4, aRx: .4, aLz: .8, aRz: .8, aLe: .2, aRe: .2, crouch: .12 }]], { T: L.T }); cara(ich, L.T, { expr: 'angry', mouth: 'shout', noBlink: true }); AURA.userData.set(V(ARX + 2.4, 1.2, 4), L.T, .7, { s: .9 }); TL.color.setRGB(1, .8, .4); TL.intensity = 30; TL.position.copy(hp(ich)).add(V(0, 2, 3));
    stands(L, { mode: 'cover', n: 20, rows: 3 }); cam(...(window.__cam || [[ARX + 1.6, 4, 18], [ARX + .6, 7.4, 0], 52])); return { hero: CVP(hp(ich)), dir: CVP(hp(dir)) }; },
];
window.renderCover = v => { const T = 40.4; S.push({ t0: T - .5, t1: T + .5, tr: null, zoom: null, sfx: [], fn: L => { window.__cv = CV[v](L); } }); COVER = { cam() {} };
  renderShot(S.length - 1, T, null, 0); S.pop(); COVER = null; return window.__cv; };
