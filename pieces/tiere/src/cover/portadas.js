// ---------- portada (fuera del vídeo; python3 armar_cover.py && node cover2.mjs 0) ----------
// «IN DIESER WELT HASSEN UNS DIE TIERE»: yo con las dos espadas en el centro de la calle al atardecer; a mi alrededor lobos, rinoceronte, águila y serpiente gigantes acechando. Círculo rojo en mí.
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
const CV = window.CV = { cam: [-24, 7.5, 1], tgt: [0, 5.4, 0], fov: 50, sky: 'storm' };
window.renderCover = async v => { await document.fonts.load('80px Lucky'); await document.fonts.load('80px Lilita'); const c = octx; let HC;
  coverShot(L => { stadt_(); if (CV.sky) setSky(CV.sky, 2.2); DOF = 0; const R = -PI / 2;
    const me = yo(L, -2, 0, 0, R, GUARD, { expr: 'determined', mouth: 'grimace' });
    bestie(boss, L, 3, 4.2, R - .5, 0, { mouth: 'grimace' }); boss.jaw(.8);
    bestie(RHINO[0], L, 5, -4.8, R + .5, 1); bestie(WOLF[0], L, 1, 9, R - .9, 2); bestie(ADLER[0], L, 7.5, -8.5, R + .6, 3); bestie(SNAKE[0], L, 9, 0, R, 4); bestie(WOLF[1], L, 11, 6, R - .3, 5);
    cam(CV.cam, CV.tgt, CV.fov); SHC = V(0, 0, 0); HC = hp(me); grade.uniforms.sat.value = 1.5; TINT = 'rgba(255,90,0,.08)'; });
  coverWord(c, 'IN DIESER WELT', W / 2, 330, 92, 'Lilita', '#ffffff', { lw: 18, stroke: '#0a0e1e' });
  coverWord(c, 'HASSEN UNS', W / 2, 460, 130, 'Lucky', ['#ffffff', '#dfe8ff'], { lw: 24, stroke: '#0a0e1e', rot: -.02 });
  coverWord(c, 'DIE TIERE', W / 2, 620, 170, 'Lucky', ['#ffe08a', '#ff5a2a'], { lw: 32, stroke: '#3a0a00', rot: -.02 });
  const [x, y] = proj(HC.clone().add(V(0, -1.2, 0))); redCircle(c, x, y, 175, 280); vign(c, .5); };
