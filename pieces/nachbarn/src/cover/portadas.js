// ---------- portadas (fuera del vídeo; python3 armar_cover.py && node cover.mjs) ----------
// 1 «Nachbarn»: de noche, la casa rosa brillando y temblando con ondas HUSS; delante, yo (HUSS) con el balón, alucinado; Papa y Oma tapándose los oídos a los lados; círculo rojo en la ventana.
// 2 «Mittrainieren?»: el rellano: la puerta del dormitorio abierta con luz blanca; yo de frente con el balón en alto y los ojos brillando.
function coverWord(c, t, x, y, size, font, fill, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.font = `${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
  const tw = c.measureText(t).width, k = Math.min(1, (o.maxW || W * .9) / tw); c.scale(k, k);
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 28; c.shadowOffsetY = 12; c.lineWidth = o.lw || 20; c.strokeStyle = o.stroke || '#000'; c.strokeText(t, 0, 0); c.shadowColor = 'transparent';
  if (Array.isArray(fill)) { const g = c.createLinearGradient(0, -size * .8, 0, 0); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); c.fillStyle = g; } else c.fillStyle = fill; c.fillText(t, 0, 0); c.restore(); }
function redCircle(c, x, y, rx, ry) { c.save(); c.lineCap = 'round'; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
  for (const [lw, col] of [[30, '#ffffff'], [20, '#ff1a1a']]) { c.lineWidth = lw; c.strokeStyle = col; c.beginPath();
    for (let i = 0; i <= 120; i++) { const a = -1.9 + i / 120 * (6.283 + .5), w = 1 + Math.sin(a * 3 + 1) * .03 + (i > 100 ? (i - 100) * .004 : 0); const px = x + Math.cos(a) * rx * w, py = y + Math.sin(a) * ry * w; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }
  c.restore(); }
function coverShot(build) { COVER = { cam() {} }; const s = { t0: 50, t1: 51, tr: null, zoom: null, fn: build, sfx: [] }; S.push(s); FX2D.length = 0; renderShot(S.length - 1, 50.5, null, 0); S.pop(); COVER = null;
  octx.save(); octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H); octx.drawImage(renderer.domElement, 0, 0, W, H); octx.restore(); for (const f of FX2D) f(octx); for (const b of BAD_) drawBadge(b); }
function vign(c, k = .6) { const g = c.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${k})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); const c = octx;
  if (v === 0) { let WX_;
    coverShot(L => { strasseS(L, 'night', { huss: 1 }); DOF = 0; BLOOMMAX = .08; parked(1, 1.2);
      pose(ich, -13, 0, 24, PI / 2, L, { aRx: .5, aRe: 1.6, aRz: -.3, aLx: .9, aLz: .6, aLe: 1, lean: -.1 }, 'shock', { mouth: 'o', eyes: 'wide' }); show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1);
      pose(papa, -12, 0, 19.2, PI / 2 + .35, L, { ...EARS }, 'angry', { mouth: 'grimace' }); pose(oma, -12, 0, 28.8, PI / 2 - .35, L, { ...EARS }, 'shock', { mouth: 'o' });
      cam([4, 6.4, 24], [-20, 7.2, 24], 46); WX_ = proj(V(-22.8, 9.8, 28.5)); });
    vign(c, .55); redCircle(c, WX_[0], WX_[1], 120, 150);
    coverWord(c, 'MEINE NACHBARN', W / 2, H * .2, 120, 'Lucky', ['#ffffff', '#ffd0e0'], { maxW: W * .92 });
    coverWord(c, 'HUSS! HUSS!', W / 2, H * .62, 150, 'Lucky', ['#ff7aa8', '#ff1a5a'], { rot: -.05, lw: 24 }); }
  else { coverShot(L => { treppeS(L); TH.DOOR.rotation.y = 1.9; TH.LP.intensity = 260; DOF = 0; BLOOMMAX = .08;
      pose(ich, THX, 12, -22.6, 0, L, { aRx: 2.7, aRz: .2, aRe: .3, aLx: .6, aLz: .2 }, 'happy', { mouth: 'open_smile', eyes: 'happy' }); show(BALL, 0, 0, 0); attach(BALL, ich.aR.hand, [0, -.4, .6], [0, 0, 0], 1);
      cam([THX, 15.4, -10.5], [THX, 15.2, -24], 46); grade.uniforms.lift.value = .03; });
    vign(c, .5); coverWord(c, 'DARF ICH', W / 2, H * .2, 140, 'Lucky', ['#ffffff', '#ffe08a']); coverWord(c, 'MITTRAINIEREN?', W / 2, H * .3, 130, 'Lucky', ['#ffd23f', '#ff8a1a'], { maxW: W * .92 }); }
};
