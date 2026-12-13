// =====================================================================
//  style "etiqueta": flat figures with a dark outline on a warm paper wall. Everything here draws in world space
//  (1080x1920, the floor line at FLOOR); src/render.js puts the camera around it.
// =====================================================================
const STYLE = { name: 'etiqueta', ones: false };
const LINE = '#2a211c', LW = 7;
const P = {
  wall: '#ece1cc', wallD: '#ddcfb5', floor: '#9b7452', floorD: '#7d5a3d', board: '#2f5a46', yellow: '#ffd23a',
  red: '#d9442f', mia: '#2b1d17', skin: '#e8b48a', skinD: '#c98b65', blush: 'rgba(232,110,110,0.45)', crew: '#4a3326', crewD: '#3a271c',
};
const FLOOR = 1400;
const FONT = (w, s) => `${w} ${s}px Mont, "Inter", "Arial Black", sans-serif`;

// ---- small helpers
function path(f) { ctx.beginPath(); f(); }
function fillStroke(fill, lw = LW, stroke = LINE) { if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
function rr(x, y, w, h, r, fill, lw = LW, stroke = LINE) { path(() => ctx.roundRect(x, y, w, h, r)); fillStroke(fill, lw, stroke); }
function circ(x, y, r, fill, lw = LW, stroke = LINE) { path(() => ctx.arc(x, y, r, 0, TAU)); fillStroke(fill, lw, stroke); }
function ell(x, y, rx, ry, fill, lw = LW, stroke = LINE, rot = 0) { path(() => ctx.ellipse(x, y, rx, ry, rot, 0, TAU)); fillStroke(fill, lw, stroke); }
function poly(pts, fill, lw = LW, stroke = LINE) { path(() => { pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }); fillStroke(fill, lw, stroke); }
function line(x1, y1, x2, y2, lw = LW, col = LINE) { path(() => { ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); }); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); }
function txt(s, x, y, size, o = {}) {
  ctx.save(); ctx.font = FONT(o.w || 900, size); ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'alphabetic';
  if (o.stroke) { ctx.lineWidth = o.stroke; ctx.strokeStyle = o.strokeCol || LINE; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); }
  ctx.fillStyle = o.color || LINE; ctx.fillText(s, x, y); ctx.restore();
}
function txtW(s, size, w = 900) { ctx.save(); ctx.font = FONT(w, size); const v = ctx.measureText(s).width; ctx.restore(); return v; }
function at(x, y, s, rot, f) { ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); if (s !== 1) ctx.scale(s, s); f(); ctx.restore(); }
// pop-in at time t (absolute), scale from 0 with overshoot; returns false before t
function pop(t, x, y, f, o = {}) { const k = popS(t); if (k <= 0) return; at(x, y, k * (o.s || 1), o.rot || 0, f); }
const wig = (k, a = 1, f = 1) => Math.sin(TT * 2.3 * f + k * 1.7) * a;

// ---- backgrounds
function wall(col = P.wall, floor = P.floor, o = {}) {
  ctx.fillStyle = col; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
  if (o.planks !== false) {   // vertical boards, a soft shade at every joint
    for (let x = -400; x < W + 400; x += 120) { ctx.fillStyle = 'rgba(0,0,0,0.045)'; ctx.fillRect(x, -400, 6, FLOOR + 400); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(x + 6, -400, 3, FLOOR + 400); }
  }
  const g = ctx.createRadialGradient(W / 2, FLOOR * 0.45, 200, W / 2, FLOOR * 0.45, 1300); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(60,40,20,0.22)');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
  ctx.fillStyle = floor; ctx.fillRect(-400, FLOOR, W + 800, H + 400 - FLOOR);
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(-400, FLOOR, W + 800, 18);
  rr(-420, FLOOR - 36, W + 840, 40, 4, o.base || '#c9a77f', 5);
}
function sky(top, bot) { const g = ctx.createLinearGradient(0, -400, 0, FLOOR); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800); }
function ground(col, y = FLOOR) { ctx.fillStyle = col; ctx.fillRect(-400, y, W + 800, H + 400 - y); ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(-400, y, W + 800, 14); }
function shadow(x, y, w) { ell(x, y + 6, w, w * 0.16, 'rgba(40,25,15,0.22)', 0); }

// ---- the people
// person(x, y, o): feet at (x, y). o: s, kid, skin, hair ('mia'|'girl'|'short'|'bob'|'bald'|'grey'|'blond'|'bun'|'curly'|'cap'),
// hairCol, top, bottom, dress, glasses, mustache, beard, tie, apron, face ('smile'|'happy'|'sad'|'shock'|'worry'|'angry'|'neutral'|'cry'|'smirk'|'determined'),
// pose ('down'|'wave'|'hips'|'point'|'cover'|'up'|'hold'|'shrug'|'phone'|'cross'|'think'), look (-1..1), walk (phase speed), crew (a dark silhouette colour), seed
const POSES = {
  down: [[0.12, 0.12]], wave: [[0.12, 2.6, 'wave']], hips: [[0.75, 0.75, 'bend']], point: [[0.12, 1.55]], cover: [[2.5, 2.5, 'face']],
  up: [[2.6, 2.6]], hold: [[0.9, 0.9, 'in']], shrug: [[1.1, 1.1, 'out']], phone: [[0.12, 2.3, 'ear']], cross: [[0.9, 0.9, 'cross']],
  think: [[0.12, 2.1, 'chin']], cheer: [[2.4, 0.12]], hand: [[0.12, 1.2]], give: [[1.35, 1.35]],
};
function person(x, y, o = {}) {
  const s = (o.s || 1) * (o.kid ? 0.78 : 1), seed = o.seed ?? x, kid = !!o.kid;
  const breathe = Math.sin(TT * 2.2 + seed) * 3, bob = o.walk ? Math.abs(Math.sin(TT * 9 + seed)) * -10 : 0;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(s * (o.flip ? -1 : 1), s);
  const crew = o.crew, K = (c) => crew || c;
  const skin = K(o.skin || P.skin), top = K(o.top || '#6c8fb8'), bot = K(o.bottom || '#3b3f52'), lw = crew ? 0 : LW;
  const legH = kid ? 120 : 150, torsoH = kid ? 160 : 200, tw = kid ? 74 : 84;
  const tTop = -legH - torsoH + 10 + breathe * 0.5;
  if (!o.noShadow) shadow(0, 0, 95);
  // legs
  const sw = o.walk ? Math.sin(TT * 9 + seed) * 0.35 : 0;
  [-1, 1].forEach((sd, i) => {
    ctx.save(); ctx.translate(sd * 30, -legH); ctx.rotate(sd * sw);
    rr(-15, 0, 30, legH - 6, 14, o.dress ? K(skin) : bot, lw);
    ell(sd * 8, legH - 6, 28, 15, K('#2a2622'), lw);
    ctx.restore();
  });
  // arms behind for some poses, body, then arms in front
  const pose = POSES[o.pose || 'down'][0], mode = pose[2] || '';
  const sh = [[-tw + 12, tTop + 40], [tw - 12, tTop + 40]];
  const armLen = kid ? 125 : 150;
  const arm = (side, ang) => {
    const [sx, sy] = sh[side === -1 ? 0 : 1];
    let a = ang; if (mode === 'wave' && side === 1) a += Math.sin(TT * 12) * 0.3;
    let hx = sx + Math.sin(a) * armLen * side, hy = sy + Math.cos(a) * armLen;
    if (mode === 'bend') { hx = sx + side * 22; hy = sy + armLen * 0.62; }
    if (mode === 'face') { hx = side * 34; hy = tTop - 70; }
    if (mode === 'in') { hx = side * 34; hy = sy + 92; }
    if (mode === 'cross') { hx = -side * 40; hy = sy + 62; }
    if (mode === 'ear' && side === 1) { hx = 70; hy = tTop - 80; }
    if (mode === 'chin' && side === 1) { hx = 22; hy = tTop - 18; }
    if (mode === 'out') { hx = sx + side * 85; hy = sy + 40; }
    const ex = (sx + hx) / 2 + (mode === 'bend' ? side * 60 : mode === 'out' ? side * 10 : 0), ey = (sy + hy) / 2 + (mode === 'out' ? 30 : 0);
    path(() => { ctx.moveTo(sx, sy); ctx.quadraticCurveTo(ex, ey, hx, hy); }); ctx.lineCap = 'round';
    if (!crew) { ctx.lineWidth = 34 + LW * 2; ctx.strokeStyle = LINE; ctx.stroke(); }
    ctx.lineWidth = 34; ctx.strokeStyle = o.sleeve ? K(o.sleeve) : top; ctx.stroke();
    circ(hx, hy, 17, skin, lw);
    if (o.hold && side === 1) { ctx.save(); ctx.translate(hx, hy); o.hold(); ctx.restore(); }
    if (o.holdL && side === -1) { ctx.save(); ctx.translate(hx, hy); o.holdL(); ctx.restore(); }
  };
  const front = ['face', 'in', 'cross', 'ear', 'chin'].includes(mode);
  if (!front) { arm(-1, pose[0]); arm(1, pose[1]); }
  // torso (a dress flares into a skirt)
  if (o.dress) poly([[-tw + 6, tTop + 10], [tw - 6, tTop + 10], [tw + 34, -legH + 40], [-tw - 34, -legH + 40]], K(o.dress), lw);
  rr(-tw, tTop, tw * 2, torsoH - (o.dress ? 40 : 0), 42, o.dress ? K(o.dress) : top, lw);
  if (o.skirt) poly([[-tw, -legH - 30], [tw, -legH - 30], [tw + 26, -legH + 50], [-tw - 26, -legH + 50]], K(o.skirt), lw);
  if (o.apron) { rr(-tw + 22, tTop + 60, tw * 2 - 44, torsoH - 20, 18, K(o.apron), lw); }
  if (o.jacket) { poly([[-tw, tTop + 30], [-14, tTop + 8], [-30, tTop + torsoH - 10], [-tw, tTop + torsoH - 10]], K(o.jacket), 0); poly([[tw, tTop + 30], [14, tTop + 8], [30, tTop + torsoH - 10], [tw, tTop + torsoH - 10]], K(o.jacket), 0); rr(-tw, tTop, tw * 2, torsoH, 42, null, lw); }
  if (o.tie) poly([[-11, tTop + 10], [11, tTop + 10], [16, tTop + 110], [0, tTop + 130], [-16, tTop + 110]], K(o.tie), crew ? 0 : 4);
  if (o.chefcoat) { [-1, 1].forEach((sd) => [50, 100].forEach((dy) => circ(sd * 22, tTop + dy, 7, K('#cfd6dc'), 0))); }
  if (o.hood) { rr(-tw + 30, tTop + 110, tw * 2 - 60, 58, 22, null, crew ? 0 : 5); line(-14, tTop + 14, -18, tTop + 74, 4); line(14, tTop + 14, 18, tTop + 74, 4); }
  if (front) { arm(-1, pose[0]); arm(1, pose[1]); }
  // head
  const hr = kid ? 92 : 98, hy = tTop - hr + 22;
  ctx.save(); ctx.translate(0, hy); ctx.rotate((o.tilt || 0) + Math.sin(TT * 1.7 + seed) * 0.02);
  hairBack(o, hr, crew);
  circ(0, 0, hr, skin, lw);
  if (!crew) face(o, hr, seed);
  hairFront(o, hr, crew);
  if (o.glasses && !crew) glasses(o.glasses, hr);
  if (o.extraHead) o.extraHead(hr);
  ctx.restore();
  ctx.restore();
}
function hairBack(o, r, crew) {
  const c = crew || o.hairCol || '#3b2a20', h = o.hair || 'short', lw = crew ? 0 : LW;
  if (h === 'mia' || h === 'girl') path(() => { ctx.moveTo(-r * 1.08, -r * 0.2); ctx.quadraticCurveTo(-r * 1.25, r * 1.6, -r * 0.95, r * 2.0); ctx.lineTo(r * 0.95, r * 2.0); ctx.quadraticCurveTo(r * 1.25, r * 1.6, r * 1.08, -r * 0.2); ctx.arc(0, -r * 0.1, r * 1.08, 0, Math.PI, true); ctx.closePath(); });
  else if (h === 'bob') path(() => { ctx.moveTo(-r * 1.12, -r * 0.1); ctx.lineTo(-r * 1.1, r * 0.85); ctx.quadraticCurveTo(0, r * 1.05, r * 1.1, r * 0.85); ctx.lineTo(r * 1.12, -r * 0.1); ctx.arc(0, -r * 0.05, r * 1.12, 0, Math.PI, true); ctx.closePath(); });
  else if (h === 'bun') { circ(0, -r * 1.05, r * 0.42, c, lw); return; }
  else if (h === 'pony') { path(() => { ctx.moveTo(r * 0.7, -r * 0.5); ctx.quadraticCurveTo(r * 1.5, r * 0.3, r * 1.0, r * 1.3); ctx.quadraticCurveTo(r * 1.1, r * 0.4, r * 0.6, -r * 0.1); ctx.closePath(); }); fillStroke(c, lw); return; }
  else return;
  fillStroke(c, lw);
}
function hairFront(o, r, crew) {
  const c = crew || o.hairCol || '#3b2a20', h = o.hair || 'short', lw = crew ? 0 : LW;
  if (h === 'mia') {   // long dark hair, a full fringe swept to one side
    path(() => { ctx.moveTo(-r * 1.02, r * 0.05); ctx.quadraticCurveTo(-r * 1.1, -r * 1.0, 0, -r * 1.08); ctx.quadraticCurveTo(r * 1.1, -r * 1.0, r * 1.02, r * 0.05); ctx.quadraticCurveTo(r * 0.75, -r * 0.42, r * 0.2, -r * 0.4); ctx.quadraticCurveTo(-r * 0.4, -r * 0.3, -r * 0.62, -r * 0.08); ctx.quadraticCurveTo(-r * 0.8, -r * 0.3, -r * 1.02, r * 0.05); ctx.closePath(); });
    fillStroke(c, lw);
    if (!crew) { ctx.save(); ctx.globalAlpha = 0.25; line(-r * 0.2, -r * 0.85, r * 0.45, -r * 0.55, 6, '#7a5a48'); ctx.restore(); }
  } else if (h === 'girl' || h === 'pony') {
    path(() => { ctx.moveTo(-r * 1.02, r * 0.1); ctx.quadraticCurveTo(-r * 1.05, -r * 1.05, 0, -r * 1.06); ctx.quadraticCurveTo(r * 1.05, -r * 1.05, r * 1.02, r * 0.1); ctx.quadraticCurveTo(r * 0.6, -r * 0.5, 0, -r * 0.55); ctx.quadraticCurveTo(-r * 0.6, -r * 0.5, -r * 1.02, r * 0.1); ctx.closePath(); });
    fillStroke(c, lw);
  } else if (h === 'bob' || h === 'bun') {
    path(() => { ctx.moveTo(-r * 1.04, r * 0.05); ctx.quadraticCurveTo(-r, -r * 1.06, 0, -r * 1.05); ctx.quadraticCurveTo(r, -r * 1.06, r * 1.04, r * 0.05); ctx.quadraticCurveTo(r * 0.5, -r * 0.55, -r * 0.2, -r * 0.5); ctx.quadraticCurveTo(-r * 0.7, -r * 0.45, -r * 1.04, r * 0.05); ctx.closePath(); });
    fillStroke(c, lw);
  } else if (h === 'short' || h === 'grey' || h === 'blond' || h === 'curly') {
    const col = h === 'grey' ? (crew || '#b9b6b0') : h === 'blond' ? (crew || '#e0b04a') : c;
    path(() => { ctx.moveTo(-r * 0.98, -r * 0.05); ctx.quadraticCurveTo(-r * 1.02, -r * 1.12, 0, -r * 1.08); ctx.quadraticCurveTo(r * 1.02, -r * 1.12, r * 0.98, -r * 0.05); ctx.quadraticCurveTo(r * 0.8, -r * 0.55, r * 0.3, -r * 0.62); ctx.quadraticCurveTo(-r * 0.4, -r * 0.5, -r * 0.98, -r * 0.05); ctx.closePath(); });
    fillStroke(col, lw);
    if (h === 'curly') for (let i = 0; i < 7; i++) circ(-r * 0.8 + i * r * 0.27, -r * 0.85 - Math.sin(i * 1.3) * 10, r * 0.26, col, lw);
  } else if (h === 'cap') {
    path(() => { ctx.arc(0, -r * 0.15, r * 1.02, Math.PI, 0); ctx.closePath(); }); fillStroke(crew || o.capCol || '#c0392b', lw);
    rr(-r * 0.2, -r * 0.3, r * 1.45, r * 0.24, 10, crew || o.capCol || '#c0392b', lw);
  } else if (h === 'chef') {
    path(() => { ctx.moveTo(-r * 0.8, -r * 0.6); ctx.lineTo(-r * 0.8, -r * 1.0); ctx.arc(-r * 0.45, -r * 1.25, r * 0.45, Math.PI * 0.8, Math.PI * 1.9); ctx.arc(r * 0.05, -r * 1.45, r * 0.5, Math.PI * 1.1, Math.PI * 1.9); ctx.arc(r * 0.5, -r * 1.2, r * 0.42, Math.PI * 1.2, Math.PI * 0.2); ctx.lineTo(r * 0.8, -r * 0.6); ctx.closePath(); });
    fillStroke(crew || '#ffffff', lw); rr(-r * 0.85, -r * 0.75, r * 1.7, r * 0.3, 8, crew || '#ffffff', lw);
  }
  if (o.mustache && !crew) poly([[-r * 0.38, r * 0.3], [0, r * 0.22], [r * 0.38, r * 0.3], [r * 0.3, r * 0.42], [0, r * 0.34], [-r * 0.3, r * 0.42]], o.hairCol || '#3b2a20', 4);
  if (o.beard && !crew) { path(() => { ctx.moveTo(-r * 0.95, r * 0.05); ctx.quadraticCurveTo(-r * 0.9, r * 1.0, 0, r * 1.05); ctx.quadraticCurveTo(r * 0.9, r * 1.0, r * 0.95, r * 0.05); ctx.quadraticCurveTo(r * 0.6, r * 0.55, 0, r * 0.52); ctx.quadraticCurveTo(-r * 0.6, r * 0.55, -r * 0.95, r * 0.05); ctx.closePath(); }); fillStroke(o.beardCol || o.hairCol || '#3b2a20', LW); }
}
function face(o, r, seed) {
  const f = o.face || 'smile', lk = (o.look || 0) * 12;
  const blink = (TT * 0.37 + seed * 0.13) % 1 < 0.035 && f !== 'happy';
  const ey = r * 0.05, ex = r * 0.34;
  ell(-r * 0.55, r * 0.38, r * 0.17, r * 0.1, P.blush, 0); ell(r * 0.55, r * 0.38, r * 0.17, r * 0.1, P.blush, 0);
  if (f === 'happy' || f === 'laugh') { [-1, 1].forEach((sd) => { path(() => ctx.arc(sd * ex + lk, ey + 6, 14, Math.PI * 1.1, Math.PI * 1.9)); ctx.lineWidth = 7; ctx.strokeStyle = LINE; ctx.lineCap = 'round'; ctx.stroke(); }); }
  else if (blink) { [-1, 1].forEach((sd) => line(sd * ex - 12 + lk, ey, sd * ex + 12 + lk, ey, 7)); }
  else if (f === 'shock') { [-1, 1].forEach((sd) => { circ(sd * ex + lk, ey, 20, '#fff', 5); circ(sd * ex + lk, ey, 8, LINE, 0); }); }
  else { [-1, 1].forEach((sd) => { circ(sd * ex + lk, ey, 11, LINE, 0); circ(sd * ex + lk + 4, ey - 4, 3.5, '#fff', 0); }); }
  // brows
  const br = { sad: [0.25, 1], worry: [0.3, 1], cry: [0.3, 1], angry: [-0.35, 1], determined: [-0.25, 1], shock: [0, 1.3] }[f];
  if (br) [-1, 1].forEach((sd) => { ctx.save(); ctx.translate(sd * ex + lk, ey - 30 * br[1]); ctx.rotate(sd * br[0]); line(-14, 0, 14, 0, 7); ctx.restore(); });
  // mouth
  const my = r * 0.45; ctx.lineWidth = 7; ctx.strokeStyle = LINE; ctx.lineCap = 'round';
  if (f === 'smile' || f === 'smirk') { path(() => ctx.arc(f === 'smirk' ? 10 : 0, my - 16, 20, Math.PI * 0.2, Math.PI * (f === 'smirk' ? 0.6 : 0.8))); ctx.stroke(); }
  else if (f === 'happy' || f === 'laugh') { path(() => { ctx.moveTo(-26, my - 8); ctx.quadraticCurveTo(0, my + 34, 26, my - 8); ctx.closePath(); }); fillStroke('#7a2a2a', 6); }
  else if (f === 'sad' || f === 'cry') { path(() => ctx.arc(0, my + 14, 18, Math.PI * 1.2, Math.PI * 1.8)); ctx.stroke(); }
  else if (f === 'shock') ell(0, my, 14, 20, '#5a1f1f', 6);
  else if (f === 'worry') { path(() => { ctx.moveTo(-18, my); ctx.quadraticCurveTo(-9, my - 8, 0, my); ctx.quadraticCurveTo(9, my + 8, 18, my); }); ctx.stroke(); }
  else if (f === 'angry') { path(() => ctx.arc(0, my + 16, 16, Math.PI * 1.25, Math.PI * 1.75)); ctx.stroke(); }
  else line(-14, my, 14, my, 7);
  if (f === 'cry') { const k = (TT * 1.3) % 1; [-1, 1].forEach((sd) => { ell(sd * (ex + 6), ey + 30 + k * 50, 7, 11, '#7cc4f0', 3); }); }
  if (f === 'sweat') ell(r * 0.75, -r * 0.3, 9, 14, '#7cc4f0', 3);
}
function glasses(kind, r) {   // kind true: thick black frames (her trademark)
  const ex = r * 0.34, ey = r * 0.05, gw = 30, gh = 24;
  ctx.lineWidth = 8; ctx.strokeStyle = '#151515';
  [-1, 1].forEach((sd) => { path(() => ctx.roundRect(sd * ex - gw, ey - gh, gw * 2, gh * 2, 12)); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fill(); ctx.stroke(); });
  line(-ex + gw, ey - 6, ex - gw, ey - 6, 7, '#151515'); line(-ex - gw, ey - 8, -r * 0.98, ey - 14, 6, '#151515'); line(ex + gw, ey - 8, r * 0.98, ey - 14, 6, '#151515');
}
// presets for the cast
const MIA = { hair: 'mia', hairCol: P.mia, skin: P.skin, glasses: true, top: '#e9795f', bottom: '#2d2f3a', seed: 3 };
const MIA_KID = { hair: 'girl', hairCol: P.mia, skin: P.skin, kid: true, top: '#ffffff', dress: '#2f4f8a', seed: 5 };
const DAD = { hair: 'short', hairCol: '#2a1f1a', skin: '#dba57c', mustache: true, top: '#5d7ea6', bottom: '#2b3040', seed: 7 };
const MOM = { hair: 'bob', hairCol: '#2a1f1a', skin: '#e2ad85', top: '#b5524f', bottom: '#2b3040', seed: 9 };
const HUSB = { hair: 'short', hairCol: '#4a3426', skin: '#f0c7a4', top: '#1f2a3d', jacket: '#1f2a3d', tie: '#b23a3a', bottom: '#1f2a3d', seed: 11 };
const CHEF = { hair: 'blond', beard: true, hairCol: '#d9a441', beardCol: '#d9a441', skin: '#f3cfb0', top: '#f7f7f4', chefcoat: true, bottom: '#2b2f3a', seed: 13 };
const BOSS = { hair: 'grey', skin: '#eec9a8', top: '#2d3a52', jacket: '#2d3a52', tie: '#b8322c', bottom: '#2d3a52', seed: 15 };

// ---- props
function tape(x, y, w = 80, rot = 0) { at(x, y, 1, rot, () => { ctx.fillStyle = 'rgba(240,230,190,0.85)'; ctx.fillRect(-w / 2, -16, w, 32); }); }
function label(s, x, y, o = {}) {   // the yellow taped label (or red stamp with o.stamp)
  const size = o.size || 62, pad = 34, w = txtW(s, size) + pad * 2, h = size * 1.45;
  at(x, y, 1, o.rot ?? -0.04, () => {
    if (o.stamp) { rr(-w / 2, -h / 2, w, h, 14, 'rgba(255,255,255,0.92)', 9, P.red); rr(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 8, null, 4, P.red); txt(s, 0, size * 0.36, size, { color: P.red }); return; }
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowOffsetY = 8; ctx.shadowBlur = 6; rr(-w / 2, -h / 2, w, h, 10, o.col || P.yellow, 6); ctx.restore();
    rr(-w / 2, -h / 2, w, h, 10, null, 6);
    txt(s, 0, size * 0.36, size, { color: o.ink || LINE });
    if (o.tape !== false) tape(0, -h / 2, 90, 0.05);
  });
}
function popLabel(t, s, x, y, o = {}) { const k = popS(t); if (k <= 0) return; at(x, y, k, 0, () => label(s, 0, 0, o)); }
function stampIn(t, s, x, y, o = {}) {   // slams in from big, with a little shake
  if (TT < t) return; const u = clamp((TT - t) / 0.18), k = lerp(2.2, 1, EZ.i2(u));
  ctx.save(); ctx.globalAlpha = clamp(u * 3); at(x, y, k, 0, () => label(s, 0, 0, { stamp: true, rot: -0.12, ...o })); ctx.restore();
}
function board(x, y, w, h, lines, o = {}) {   // a green school board with chalk text
  rr(x - 14, y - 14, w + 28, h + 28, 10, '#8a5a32', LW); rr(x, y, w, h, 6, o.col || P.board, 5);
  lines.forEach(([s, size, dy], i) => txt(s, x + w / 2, y + dy, size, { color: 'rgba(255,255,255,0.92)', w: 800 }));
  rr(x + 30, y + h + 2, 90, 14, 4, '#f2f2f2', 3);
}
function suitcase(x, y, col, s = 1) { at(x, y, s, 0, () => { rr(-60, -100, 120, 100, 12, col, LW); rr(-26, -124, 52, 26, 10, null, LW); line(-60, -60, 60, -60, 5); }); }
function laptop(x, y, s = 1, o = {}) { at(x, y, s, 0, () => { rr(-130, -170, 260, 165, 14, '#3a3f4a', LW); rr(-112, -152, 224, 128, 6, o.screen || '#1b1e25', 4); poly([[-160, -5], [160, -5], [175, 15], [-175, 15]], '#c4c8cf', LW); circ(0, -88, 30, '#fff', 0); poly([[-9, -104], [-9, -72], [17, -88]], '#1b1e25', 0); }); }
function phone(x, y, s = 1, f) { at(x, y, s, 0, () => { rr(-90, -170, 180, 340, 28, '#22262e', LW); rr(-74, -140, 148, 270, 12, '#eef2f7', 4); if (f) f(); }); }
function money(x, y, rot = 0, s = 1) { at(x, y, s, rot, () => { rr(-70, -36, 140, 72, 8, '#7cc275', 5); circ(0, 0, 20, '#a6dca0', 4); txt('$', 0, 11, 30, { color: '#2f6b2f' }); }); }
function paper(x, y, w, h, rot, f) { at(x, y, 1, rot, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.2)'; ctx.shadowOffsetY = 6; ctx.shadowBlur = 6; rr(-w / 2, -h / 2, w, h, 6, '#fbf8f1', LW); ctx.restore(); if (f) f(); }); }
function scribble(x, y, w, n, gap = 34, col = '#4b62a8') { for (let i = 0; i < n; i++) { path(() => { for (let k = 0; k <= 12; k++) { const xx = x + (w * k) / 12, yy = y + i * gap + Math.sin(k * 1.9 + i) * 5; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } }); ctx.lineWidth = 5; ctx.strokeStyle = col; ctx.stroke(); } }
function palm(x, y, s = 1, sway = 0) { at(x, y, s, 0, () => { path(() => { ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-30 + sway * 10, -260, 10 + sway * 30, -520); ctx.lineTo(34 + sway * 30, -515); ctx.quadraticCurveTo(-4 + sway * 10, -260, 18, 0); ctx.closePath(); }); fillStroke('#a8794c'); for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.55 + Math.sin(TT * 1.5 + i) * 0.05; at(22 + sway * 30, -520, 1, a, () => { path(() => { ctx.moveTo(0, 0); ctx.quadraticCurveTo(110, -50, 220, 30); ctx.quadraticCurveTo(110, -10, 0, 0); }); fillStroke('#4f9a4e', 5); }); } }); }
function building(x, y, w, h, col, rows = 5, cols = 3, win = '#fff4c9') {
  rr(x, y - h, w, h, 6, col, LW);
  const gx = w / (cols + 1), gy = h / (rows + 1);
  for (let r = 1; r <= rows; r++) for (let c = 1; c <= cols; c++) rr(x + c * gx - 16, y - h + r * gy - 20, 32, 40, 4, win, 4);
}
function heart(x, y, s, col = '#e0473f') { at(x, y, s, 0, () => { path(() => { ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -6, -30, -54, 0, -22); ctx.bezierCurveTo(30, -54, 60, -6, 0, 30); ctx.closePath(); }); fillStroke(col, 6); }); }
function clapper(x, y, s = 1, open = 0) {
  at(x, y, s, 0, () => {
    rr(-110, -20, 220, 140, 10, '#1d1d1f', LW);
    for (let i = 0; i < 3; i++) line(-80 + i * 0, 20 + i * 34, 80, 20 + i * 34, 4, 'rgba(255,255,255,0.7)');
    ctx.save(); ctx.translate(-110, -20); ctx.rotate(-open * 0.5);
    rr(0, -44, 220, 44, 8, '#1d1d1f', LW); for (let i = 0; i < 5; i++) poly([[18 + i * 44, -44], [40 + i * 44, -44], [26 + i * 44, 0], [4 + i * 44, 0]], '#f2f2f2', 0);
    ctx.restore();
  });
}
function filmCamera(x, y, s = 1, flip = 1) {
  at(x, y, s, 0, () => {
    ctx.scale(flip, 1);
    [[-60, 0], [0, 0], [60, 0]].forEach(([dx]) => line(0, -230, dx * 2.2, 0, 12, '#2a2a2e'));
    rr(-120, -360, 220, 140, 20, '#2d2f36', LW); circ(-60, -400, 52, '#2d2f36', LW); circ(40, -400, 52, '#2d2f36', LW);
    circ(-60, -400, 18, '#55585f', 4); circ(40, -400, 18, '#55585f', 4);
    rr(100, -330, 90, 80, 12, '#2d2f36', LW); circ(190, -290, 34, '#1b1c20', LW); circ(190, -290, 18, '#5b8fd8', 3);
    circ(-90, -340, 9, '#e03b3b', 0);
  });
}
function spotlight(x, y, s = 1, rot = 0, on = 1) {
  at(x, y, s, 0, () => {
    line(0, 0, -50, 250, 10, '#2a2a2e'); line(0, 0, 50, 250, 10, '#2a2a2e'); line(0, 0, 0, 250, 10, '#2a2a2e');
    ctx.save(); ctx.rotate(rot); rr(-70, -60, 140, 110, 16, '#34363d', LW); ell(0, 50, 60, 18, on ? '#fff3b8' : '#555', LW); ctx.restore();
  });
}
function beam(x, y, x2, w2, a = 0.25) { ctx.save(); ctx.globalAlpha = a; const g = ctx.createLinearGradient(x, y, x2, FLOOR); g.addColorStop(0, '#fff6cf'); g.addColorStop(1, 'rgba(255,246,207,0)'); ctx.fillStyle = g; path(() => { ctx.moveTo(x - 40, y); ctx.lineTo(x + 40, y); ctx.lineTo(x2 + w2, FLOOR + 80); ctx.lineTo(x2 - w2, FLOOR + 80); ctx.closePath(); }); ctx.fill(); ctx.restore(); }
function boom(x, y, len, a = 0) { at(x, y, 1, a, () => { line(0, 0, len, 0, 12, '#2a2a2e'); ell(len + 40, 0, 60, 26, '#6d6f76', LW); for (let i = -2; i <= 2; i++) line(len + 10 + i * 12, -22, len + 10 + i * 12, 22, 3, '#4b4d53'); }); }
function nameNote(x, y, rot, s = 1, text = 'MIA KHALIFA') { at(x, y, s, rot, () => { paper(0, 0, 150, 170, 0, () => { rr(-75, -85, 150, 34, 4, P.red, 0); txt('MIA', 0, 8, 30, {}); txt('KHALIFA', 0, 46, 26, {}); }); tape(0, -85, 50); }); }
function mapLebanon(sel) {   // a parchment map of the eastern Mediterranean, Lebanon in yellow
  ctx.fillStyle = '#8fc0d8'; ctx.fillRect(-400, -400, W + 800, H + 800);
  const land = [[560, -400], [1500, -400], [1500, 2400], [700, 2400], [760, 1700], [700, 1450], [640, 1250], [600, 1080], [610, 930], [560, 760], [520, 600], [470, 420], [380, 260], [300, 60], [180, -100], [200, -400]];
  poly(land, '#e9dcc0', LW);
  poly([[560, 600], [640, 560], [700, 720], [740, 960], [700, 1060], [640, 1090], [610, 930], [570, 780]], P.yellow, LW);
  ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 6; i++) line(-400, 200 + i * 300, W + 400, 200 + i * 300, 2, '#4a6a80'); for (let i = 0; i < 6; i++) line(-200 + i * 300, -400, -200 + i * 300, H + 400, 2, '#4a6a80'); ctx.restore();
  poly([[-200, 1320], [60, 1240], [180, 1290], [80, 1380], [-200, 1400]], '#e9dcc0', LW);   // Cyprus edge
  if (sel) sel();
}
function pin(x, y, t) { const k = popS(t); if (k <= 0) return; at(x, y, k, 0, () => { path(() => { ctx.moveTo(0, 0); ctx.bezierCurveTo(-34, -40, -30, -80, 0, -80); ctx.bezierCurveTo(30, -80, 34, -40, 0, 0); }); fillStroke(P.red, 6); circ(0, -52, 12, '#fff', 0); }); }
function pulse(x, y, t0) { for (let i = 0; i < 3; i++) { const u = ((TT - t0) * 0.9 + i / 3) % 1; if (TT < t0) return; ctx.save(); ctx.globalAlpha = 1 - u; circ(x, y, 20 + u * 120, null, 8, P.red); ctx.restore(); } }
function worldMap(route) {
  ctx.fillStyle = '#9cc8dd'; ctx.fillRect(-400, -400, W + 800, H + 800);
  const blobs = [
    [[-260, 520], [-40, 430], [200, 470], [260, 620], [180, 760], [110, 860], [40, 900], [0, 1000], [-80, 960], [-200, 800], [-300, 680]],   // N America
    [[60, 1040], [170, 1020], [260, 1120], [230, 1300], [160, 1460], [110, 1500], [80, 1360], [40, 1180]],                                       // S America
    [[520, 560], [640, 500], [760, 520], [800, 600], [760, 690], [650, 700], [560, 660]],                                                         // Europe
    [[560, 760], [720, 740], [820, 820], [840, 980], [780, 1200], [700, 1290], [640, 1180], [580, 980], [520, 860]],                              // Africa
    [[800, 500], [1100, 440], [1400, 520], [1420, 700], [1300, 820], [1100, 860], [950, 800], [830, 700]],                                        // Asia
  ];
  blobs.forEach((b) => poly(b, '#eadfc6', LW));
  if (route) route();
}
