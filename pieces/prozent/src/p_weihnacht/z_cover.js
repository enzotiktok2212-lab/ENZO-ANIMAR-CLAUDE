// ===== PORTADAS (no son planos del vídeo): escenas propias que explican la historia de un vistazo =====
// window.renderCover(v) dibuja la escena v en el lienzo WebGL (sin subtítulos ni insignias; el texto lo pone portada.py) y devuelve puntos de interés en px de 1080×1920.
const CVP = p => { camera.updateMatrixWorld(); camera.updateProjectionMatrix(); const q = p.clone().project(camera); return [Math.round((q.x + 1) / 2 * W), Math.round((1 - q.y) / 2 * H)]; };
const CV = [
  // 1: la plaza de noche: el gran árbol todo verde con UNA bola roja (más grande) abajo; niños a los lados, de tres cuartos, señalando/enfadados; las dos cajas (roja/verde) a la derecha
  L => { stSet({ night: true, fill: 50 }); BAUM.set('old'); BAUM.LOW.g.scale.setScalar(2.1); const b = LOWP();
    const sp = [[-8.6, 15.4, 'point', 'shock'], [-5.4, 18.6, 'shock', 'angry'], [2.6, 17.4, 'point', 'angry'], [5.6, 19.4, 'shock', 'shock'], [-11.4, 19.2, 'idle', 'angry']];
    sp.forEach(([x, z, m, e], i) => { const c = KIDS[i * 4 + 1]; crowdGuy(c, x, z, L, i, { mode: m, face: V(b.x * .6, 3, 24), jit: 0, expr: e }); if (m === 'point') applyPose(c, { aRx: 1.9, aRz: x < 0 ? -.5 : .5, headY: x < 0 ? -.5 : .5 }); });
    crowdAt(L, 0, 0, 8, 19, 28, 7, { list: KIDS, from: 26, face: V(0, 6, 0), mode: 'idle', expr: 'worried', gap: 1.6 });
    cam(...(window.__cam || [[-2, 4.2, 38], [-2.4, 8.6, 8], 58])); return { ball: CVP(b), kr: CVP(V(5.8, 4, 15)), kg: CVP(V(12.2, 4, 15)) }; },
  // 2: la regla: delante del gran árbol, una niña enseña la bola VERDE (bereit) y un niño la ROJA (nicht bereit), las dos en alto hacia cámara
  L => { stSet({ night: true, fill: 52, c: V(0, 0, 20) }); BAUM.set('green');
    put(lotta, -1.2, 0, 22, .1); actuar(lotta, 0, [[0, { aLx: 2.6, aLz: .12, aLe: .3, aRx: .3, aRz: -.2, lean: -.03 }]], { T: L.T }); grin(lotta, L.T); inHand(KUG[0], lotta, 'L', [0, .55, 0], .8);
    const c = KIDS[6]; put(c, 1.2, 0, 22, -.1); actuar(c, 0, [[0, { aRx: 2.6, aRz: .12, aRe: .3, aLx: .3, aLz: -.2, lean: -.03, headZ: .1 }]], { T: L.T }); cara(c, L.T, { expr: 'sus', mouth: 'flat', noBlink: 1 }); inHand(KUG[1], c, 'R', [0, .55, 0], .8);
    treeCrowd(L, 10, 12, { r0: 16, r1: 24, mode: i => ['idle', 'talk', 'wave'][i % 3], gap: 2.2 });
    cam(...(window.__cam || [[0, 4.4, 37], [0, 3.7, 22], 43])); return { g: [0, 0], r: [0, 0] }; },
];
window.renderCover = v => { const T = 16.6; S.push({ t0: T - .5, t1: T + .5, tr: null, zoom: null, sfx: [], fn: L => { window.__cv = CV[v](L); } }); COVER = { cam() {} };
  renderShot(S.length - 1, T, null, 0); S.pop(); COVER = null; return { ...window.__cv, ball: CVP(LOWP()), g: CVP(KUG[0].position), r: CVP(KUG[1].position) }; };
