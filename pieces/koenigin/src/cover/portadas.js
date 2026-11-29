// ---------- portadas (fuera del vídeo; python3 armar_cover.py && node cover.mjs) ----------
// 1 «schwanger»: plaza de Kronstadt; Papa con la barriga de trillizos en el centro, feliz, corazones; dos padres embarazados más a los lados; mujeres señalando y riendo; círculo rojo en la barriga.
// 2 «Nein zur Königin»: sala del trono; yo en el centro, decidido, brazos cruzados; un semicírculo de guardias con lanzas apuntándome; la reina furiosa detrás con el cetro; círculo rojo en mí.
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
  if (v === 0) { let BC;
    coverShot(L => { stadt(L, 'day', 'koenigin'); DOF = 0; BLOOMMAX = .06; put(QSTAT, 0, 8.6, 14, 0); actuar(QSTAT, 0, [[0, { aRx: 2.9, aRz: .15, aRe: .1, aLx: .3, aLz: .1 }]], { T: 0 });
      show(GLOBE, 0, 0, 0, .6, 3.2); GLOBE.position.copy(handW(QSTAT)).add(V(0, 2.8, 0));
      pose(papa, 0, 0, 40, 0, L, { ...BELLY, aRx: .75, headX: -.12 }, 'joy', { mouth: 'open_smile', eyes: 'happy' }); papa.belly.scale.set(1.06, 1.02, 1.1);
      [[VAETER[0], -5.2, 37.6, .45], [VAETER[1], 5.2, 37.6, -.45]].forEach(([w, x, z, ry]) => pose(w, x, 0, z, ry, L, { ...BELLY, headX: -.05 }, 'happy', { mouth: 'smile' }));
      [[DAMEN[0], -8.6, 41.5, .9], [DAMEN[1], 8.6, 41.5, -.9]].forEach(([d, x, z, ry], i) => pose(d, x, 0, z, ry, L, { ...(i ? { aLx: 1.6, aLe: .1, aRx: 1.3, aRz: -.2, aRe: 2.2 } : POINT), lean: -.08 }, 'joy', { mouth: 'open_smile' }));
      for (let i = 0; i < 3; i++) badge3('heart', '', hp(papa).add(V((i - 1) * 1.8, 2.3 + (i % 2) * .6, 0)), 3, .5);
      crowdBox(L, -24, 24, 22, 30, 10, 3, { mode: i => ['cheer', 'clap', 'wave'][i % 3], face: V(0, 3, 50), list: [...DAMEN.slice(2), ...EXS] });
      cam([0, 4.6, 55], [0, 6.4, 38], 50); SHC = V(0, 0, 40); BC = papa.belly.getWorldPosition(V(0, 0, 0)); grade.uniforms.sat.value = 1.5; });
    coverWord(c, 'IN DIESER STADT', W / 2, 430, 92, 'Lilita', '#ffffff', { lw: 18, stroke: '#2a0a1e' });
    coverWord(c, 'WERDEN MÄNNER', W / 2, 560, 112, 'Lucky', ['#ffffff', '#ffe0ec'], { lw: 24, stroke: '#2a0a1e', rot: -.02 });
    coverWord(c, 'SCHWANGER!', W / 2, 730, 168, 'Lucky', ['#ffd0e4', '#ff4a8a'], { lw: 32, stroke: '#3a0018', rot: -.02 });
    const [x, y] = proj(BC); redCircle(c, x, y, 150, 135); vign(c, .55); return; }
  let HC;
  coverShot(L => { saal(L, { z: -40 }); DOF = 0; const Z = -38;
    pose(ich, TSX, 0, Z + 4.5, 0, L, { aLx: .15, aRx: .15, aLz: -.12, aRz: .12, headX: -.08 }, 'determined', { mouth: 'flat', noBlink: true });
    pose(queen, TSX, 0, Z - 9.5, 0, L, { aRx: 1.5, aRz: .05, aRe: .1, aLx: .6, aLe: 1.6, aLz: -.3, headX: .08 }, 'angry', { mouth: 'grimace', noBlink: true }); queen.cetro && (queen.cetro.visible = true);
    WACHEN.slice(0, 12).forEach((w, i) => { const a = i < 6 ? PI * (.5 + i * .07) : PI * (1.5 - (i - 6) * .07), r = 6.6; pose(w, TSX + Math.sin(a) * r, 0, Z + Math.cos(a) * r, a + PI, L, { aRx: 1.55, aRe: .1, aLx: 1.2, aLe: .6, lean: .12 }, 'angry', { mouth: 'flat' }); if (w.speer) w.speer.rotation.x = PI / 2 + .1; });
    cam([TSX, 7.6, Z + 19], [TSX, 5, Z - 1], 50); BLOOMMAX = .08; SHC = V(TSX, 0, Z); HC = hp(ich); grade.uniforms.sat.value = 1.45; TINT = 'rgba(200,0,0,.05)'; });
  coverWord(c, 'ICH SAGTE', W / 2, 430, 120, 'Lucky', ['#ffffff', '#ffe8c0'], { lw: 24, stroke: '#2a0a00', rot: -.02 });
  coverWord(c, 'NEIN', W / 2, 620, 200, 'Lucky', ['#ff8a7a', '#e00000'], { lw: 36, stroke: '#2a0000', rot: -.03 });
  coverWord(c, 'ZUR KÖNIGIN', W / 2, 760, 118, 'Lucky', ['#ffe89a', '#ffb000'], { lw: 26, stroke: '#3a1a00', rot: -.02 });
  const [x, y] = proj(HC.clone().add(V(0, -.7, 0))); redCircle(c, x, y, 190, 330); vign(c, .55); };
