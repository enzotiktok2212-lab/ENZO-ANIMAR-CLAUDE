// SCENES — "Por que é chato ter cara de brava". World = 1080x1920 with overscan; the subject stands at x = 540.
// Every scene: SC.name(ctx, t, p), p = shot params ({act, ...}). The protagonist is drawn with key:'me' (and other
// key characters with their own key) so tools/center_check.js can verify every shot keeps them centred and above the subtitles.
(function () {
  const L = globalThis.L;
  const SC = {};
  const GY = 1250; SC.GY = GY;
  const X0 = -420, X1 = 1500, Y0 = -420, Y1 = 2340;
  const h = L.h, TAU = Math.PI * 2;

  // ---------- cast ----------
  const SK_ME = '#9A5B38', SK_MOM = '#7A472A';
  const ME = { skin: SK_ME, hair: 'puffs', brows: 'mad', mouth: 'frown', colors: { top: '#7B3FE4', bottom: '#3A2A6B', shoe: '#2A2530' }, key: 'me', badge: false };
  const C = {
    me5: Object.assign({ kind: 'girl', outfit: 'blouse' }, ME),
    me8: Object.assign({ kind: 'girl', outfit: 'blouse', s: 1.08 }, ME),
    me11: Object.assign({ kind: 'girl', outfit: 'blouse', s: 1.2 }, ME),
    me14: Object.assign({ kind: 'woman', outfit: 'blouse', s: 0.88 }, ME),
    me17: Object.assign({ kind: 'woman', outfit: 'blouse', s: 0.94, hat: 'cap', colors: { top: '#F48FB1', bottom: '#3A2A6B' } }, { skin: SK_ME, hair: 'puffs', brows: 'mad', mouth: 'frown', key: 'me', badge: false }),
    me26: Object.assign({ kind: 'woman', outfit: 'blouse' }, ME, { colors: { top: '#9575CD', bottom: '#9575CD' } }),
    me35: Object.assign({ kind: 'woman', outfit: 'blouse' }, ME),
    mom: { kind: 'woman', outfit: 'blouse', hair: 'bun', skin: SK_MOM, colors: { top: '#26A69A', bottom: '#33415C' }, badge: false, key: 'mom' },
    grandma: { kind: 'oldw', outfit: 'blouse', hair: 'perm', skin: SK_MOM, colors: { top: '#26A69A', bottom: '#33415C' }, badge: false, key: 'mom' },
    teacher: { kind: 'woman', outfit: 'suitw', hair: 'bun', skin: '#F2C9A2', hairColor: '#7A4A2A', colors: { top: '#C0504D', bottom: '#5A3A3A' }, badge: false, key: 'teacher' },
    photog: { kind: 'man', outfit: 'jacket', hair: 'side', skin: '#E9BE95', hairColor: '#3A2A20', colors: { top: '#455A64', bottom: '#2F3B44' }, badge: false, key: 'photog' },
    friend: { kind: 'woman', outfit: 'blouse', hair: 'long', skin: '#E8B896', hairColor: '#6B3E26', colors: { top: '#43A047', bottom: '#2E4A6B' }, badge: false, key: 'friend' },
    manager: { kind: 'man', outfit: 'jacket', hair: 'buzz', skin: '#F0C8A0', hairColor: '#5A3A22', colors: { top: '#EC407A', bottom: '#3A3340' }, badge: false, key: 'manager' },
    customer: { kind: 'woman', outfit: 'blouse', hair: 'bob', skin: '#F4D0B0', hairColor: '#E2B84E', colors: { top: '#FF8A3D', bottom: '#4A4F6B' }, badge: false, key: 'customer' },
    crykid: { kind: 'kid', outfit: 'shorts', hair: 'bowl', skin: '#F4D0B0', hairColor: '#D2691E', colors: { top: '#42A5F5', bottom: '#2E4A6B' }, badge: false, key: 'kid' },
    priest: { kind: 'old', outfit: 'mao', skin: '#E9C29E', colors: { top: '#22222A', bottom: '#22222A' }, badge: false, key: 'priest' },
    bride: { kind: 'woman', outfit: 'blouse', hair: 'long', hat: 'veil', skin: '#6E3F24', colors: { top: '#FFFFFF', bottom: '#FFFFFF' }, badge: false, key: 'bride' },
  };
  const EXTRAS = [
    { kind: 'kid', outfit: 'shorts', skin: '#F2C9A2', hair: 'bowl', hairColor: '#E2B84E', colors: { top: '#FFB300', bottom: '#2E4A6B' } },
    { kind: 'girl', outfit: 'blouse', skin: '#C68A5E', hair: 'pigtails', colors: { top: '#29B6F6', bottom: '#33415C' } },
    { kind: 'kid', outfit: 'shorts', skin: '#7A472A', hair: 'buzz', colors: { top: '#EF5350', bottom: '#33415C' } },
    { kind: 'girl', outfit: 'blouse', skin: '#F4D0B0', hair: 'bob', hairColor: '#B5651D', colors: { top: '#66BB6A', bottom: '#5A3A6B' } },
  ];
  const ADULTS = [
    { kind: 'woman', outfit: 'blouse', skin: '#F2C9A2', hair: 'long', hairColor: '#B5651D', colors: { top: '#F06292', bottom: '#3A3340' } },
    { kind: 'man', outfit: 'jacket', skin: '#8A5232', hair: 'buzz', colors: { top: '#5C6BC0', bottom: '#2F3B44' } },
    { kind: 'woman', outfit: 'blouse', skin: '#C68A5E', hair: 'bob', colors: { top: '#FFCA28', bottom: '#4A4F6B' } },
    { kind: 'man', outfit: 'jacket', skin: '#F0C8A0', hair: 'side', hairColor: '#6B3E26', colors: { top: '#26A69A', bottom: '#33415C' } },
    { kind: 'oldw', outfit: 'blouse', skin: '#E9C29E', hair: 'perm', colors: { top: '#AB47BC', bottom: '#4A4060' } },
    { kind: 'man', outfit: 'jacket', skin: '#6E3F24', hair: 'side', colors: { top: '#78909C', bottom: '#33415C' } },
  ];
  SC.C = C;
  const per = (ctx, k, x, y, t, extra = {}) => { const base = typeof k === 'string' ? C[k] : k; const o = Object.assign({ x, y, t, badge: false, head: 1.32 }, base, extra, { s: (extra.s ?? 1) * (base.s || 1) }); const hd = L.person(ctx, o); hd.mid = [o.x + ((hd[1][0] + hd[-1][0]) / 2) * o.s, o.y + ((hd[1][1] + hd[-1][1]) / 2) * o.s]; hd.s = o.s; return hd; };
  const focusPt = (ctx, key, x, y, r) => { if (!globalThis.FOCUS) return; const m = ctx.getTransform(), k = 1 / (G.scale || 1); globalThis.FOCUS.push({ key, x: (m.a * x + m.c * y + m.e) * k, y: (m.b * x + m.d * y + m.f) * k, r: r * Math.hypot(m.a, m.b) * k }); };
  SC.per = per;

  // ---------- builders ----------
  function room(ctx, o = {}) {
    const wall = o.wall || '#F3E3C3', floor = o.floor || '#C98E5A';
    ctx.fillStyle = L.lg(ctx, 0, Y0, 0, GY, [L.shade(wall, -0.05), wall]); ctx.fillRect(X0, Y0, X1 - X0, GY - Y0);
    if (o.stripes) for (let x = X0; x < X1; x += 90) { ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(x, Y0, 40, GY - Y0); }
    if (o.tiles) for (let y = GY - 300; y < GY; y += 50) for (let x = X0; x < X1; x += 50) { ctx.fillStyle = (Math.floor(x / 50) + Math.floor(y / 50)) % 2 ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.03)'; ctx.fillRect(x, y, 50, 50); }
    ctx.fillStyle = L.shade(wall, -0.2); ctx.fillRect(X0, GY - 40, X1 - X0, 30);
    ctx.fillStyle = L.lg(ctx, 0, GY - 10, 0, GY + 700, [floor, L.shade(floor, -0.22)]); ctx.fillRect(X0, GY - 10, X1 - X0, Y1 - GY);
    if (o.checker) for (let y = GY - 10; y < Y1; y += 90) for (let x = X0; x < X1; x += 90) { if ((Math.floor(x / 90) + Math.floor(y / 90)) % 2) { ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(x, y, 90, 90); } }
    else for (let i = -4; i < 14; i++) L.line(ctx, [[i * 110, GY - 10], [i * 110 - 60, Y1]], 'rgba(0,0,0,0.1)', 3);
    L.line(ctx, [[X0, GY - 10], [X1, GY - 10]], 'rgba(0,0,0,0.3)', 5);
  }
  function windowCity(ctx, x, y, w, hh, t, night) {
    L.box(ctx, x - 14, y - 14, w + 28, hh + 28, '#FFFFFF', 4, 6);
    ctx.save(); L.rr(ctx, x, y, w, hh, 2); ctx.clip();
    ctx.fillStyle = L.lg(ctx, 0, y, 0, y + hh, night ? ['#0E1638', '#2B3470'] : ['#7EC8F2', '#DDF1FB']); ctx.fillRect(x, y, w, hh);
    if (night) { L.circ(ctx, x + w * 0.72, y + hh * 0.25, 26, '#FFF3C4', 0); for (let i = 0; i < 18; i++) L.circ(ctx, x + h(3, i) * w, y + h(4, i) * hh * 0.6, 2, '#fff', 0); }
    else { L.cloud(ctx, x + 20 + ((t * 10) % w), y + 40, 0.45, 0.95); }
    const cols = night ? ['#3A4570', '#46507E', '#323C66'] : ['#F7C6C0', '#BFE3D0', '#F4E1A6', '#C5CAF2'];
    for (let i = 0; i < 6; i++) { const bw = w / 5, bh = hh * (0.3 + 0.35 * h(5, i)); L.box(ctx, x - 10 + i * bw, y + hh - bh, bw - 8, bh + 4, cols[i % cols.length], 2.5); for (let k = 0; k < 4; k++) { ctx.fillStyle = night ? (h(6, i, k) < 0.4 ? '#FFD983' : '#26305A') : 'rgba(255,255,255,0.7)'; ctx.fillRect(x - 2 + i * bw, y + hh - bh + 12 + k * 22, 12, 12); ctx.fillRect(x + 22 + i * bw, y + hh - bh + 12 + k * 22, 12, 12); } }
    ctx.restore();
    L.line(ctx, [[x + w / 2, y], [x + w / 2, y + hh]], '#FFFFFF', 10); ctx.beginPath(); ctx.rect(x, y, w, hh); L.fs(ctx, null, 4);
    // curtains
    [x - 60, x + w + 20].forEach((cx, i) => { ctx.beginPath(); ctx.moveTo(cx, y - 40); ctx.quadraticCurveTo(cx + (i ? 30 : 10), y + hh * 0.5, cx + (i ? 10 : 30), y + hh + 60); ctx.lineTo(cx + 40, y + hh + 60); ctx.quadraticCurveTo(cx + 45, y + hh * 0.5, cx + 40, y - 40); ctx.closePath(); L.fs(ctx, '#E57373', 3.5); });
    L.box(ctx, x - 80, y - 52, w + 160, 16, '#8D6E63', 3, 6);
  }
  function frame(ctx, x, y, w, hh, col, inner) { L.box(ctx, x, y, w, hh, col, 4, 4); L.box(ctx, x + 10, y + 10, w - 20, hh - 20, inner || '#BFE3F7', 3); }
  function clock(ctx, x, y, r, t) { L.circ(ctx, x, y, r, '#FFFFFF', 5); L.line(ctx, [[x, y], [x + Math.sin(t * 0.6) * r * 0.6, y - Math.cos(t * 0.6) * r * 0.6]], '#1C1826', 5); L.line(ctx, [[x, y], [x + Math.sin(t * 6) * r * 0.8, y - Math.cos(t * 6) * r * 0.8]], '#E53935', 3); L.circ(ctx, x, y, 5, '#1C1826', 0); }
  function lampHang(ctx, x, y) { L.line(ctx, [[x, Y0], [x, y]], '#555', 4); ctx.beginPath(); ctx.moveTo(x - 50, y + 40); ctx.lineTo(x - 22, y); ctx.lineTo(x + 22, y); ctx.lineTo(x + 50, y + 40); ctx.closePath(); L.fs(ctx, '#4FC3F7', 4); }
  function sofa(ctx, x, y, s, col = '#3F51B5') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    L.box(ctx, -230, -260, 460, 170, L.shade(col, 0.05), 4, 30); L.box(ctx, -250, -130, 500, 120, col, 4, 24);
    L.box(ctx, -290, -200, 70, 190, L.shade(col, -0.1), 4, 26); L.box(ctx, 220, -200, 70, 190, L.shade(col, -0.1), 4, 26);
    L.box(ctx, -150, -230, 120, 90, '#FFCA28', 3.5, 20);
    ctx.restore();
  }
  function plant(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.32; L.ell(ctx, Math.cos(a) * 70, -120 + Math.sin(a) * 70, 26, 60, i % 2 ? '#43A047' : '#66BB6A', 3, a + Math.PI / 2); } L.box(ctx, -50, -80, 100, 80, '#E07A4F', 4, 8); ctx.restore(); }
  function rug(ctx, x, y, rx, col = '#4DB6AC') { L.ell(ctx, x, y, rx, rx * 0.22, col, 4); L.ell(ctx, x, y, rx * 0.72, rx * 0.15, L.shade(col, 0.2), 3); }
  function hearts(ctx, t, x, y, n = 4, seed = 1) { for (let i = 0; i < n; i++) { const ph = (t * 0.7 + h(seed, i)) % 1, hx = x + (h(seed, i, 1) - 0.5) * 360, hy = y - ph * 260, s = 0.6 + 0.5 * Math.sin(ph * Math.PI); ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.translate(hx, hy); ctx.scale(s, s); heart(ctx, 0, 0, 26, '#FF5C8A'); ctx.restore(); } }
  function heart(ctx, x, y, r, col) { ctx.beginPath(); ctx.moveTo(x, y + r * 0.9); ctx.bezierCurveTo(x - r * 1.6, y - r * 0.2, x - r * 0.7, y - r * 1.4, x, y - r * 0.5); ctx.bezierCurveTo(x + r * 0.7, y - r * 1.4, x + r * 1.6, y - r * 0.2, x, y + r * 0.9); L.fs(ctx, col, 3.5); }
  SC.heart = heart;
  function sparkles(ctx, t, n = 12, seed = 5, area = [140, 500, 940, 1300]) {
    for (let i = 0; i < n; i++) {
      const ph = (t * 1.4 + h(seed, i)) % 1, x = area[0] + h(seed, i, 1) * (area[2] - area[0]), y = area[1] + h(seed, i, 2) * (area[3] - area[1]);
      const r = 22 * Math.sin(ph * Math.PI);
      ctx.save(); ctx.translate(x, y); ctx.rotate(ph); ctx.fillStyle = '#FFF4B0'; ctx.strokeStyle = '#1C1826'; ctx.lineWidth = 2;
      ctx.beginPath(); for (let k = 0; k < 8; k++) { const rr = k % 2 ? r * 0.28 : r; const an = (k * Math.PI) / 4; ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    }
  }
  SC.sparkles = sparkles;
  function confetti(ctx, t, t0, n = 70, seed = 3) {
    const a = t - t0; if (a < 0 || a > 3) return;
    const cols = ['#F2C230', '#E1252B', '#3D7DD8', '#3FBF7F', '#F06292', '#fff'];
    for (let i = 0; i < n; i++) { const vx = (h(seed, i) - 0.5) * 900, vy = -700 - h(seed, i, 2) * 700; const x = 540 + vx * a, y = 900 + vy * a + 900 * a * a; ctx.save(); ctx.translate(x, y); ctx.rotate(a * 8 + i); ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); }
  }
  // a puppy (origin = feet centre)
  function dog(ctx, x, y, s, t, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    const wag = Math.sin(t * 14) * 0.5, col = '#C68642', dk = '#8D5524';
    ctx.save(); ctx.translate(-70, -70); ctx.rotate(-0.8 + wag); L.ell(ctx, 0, -26, 10, 30, col, 3.5); ctx.restore();
    L.ell(ctx, 0, -60, 80, 50, col, 4);
    [-50, -20, 25, 55].forEach((lx) => L.box(ctx, lx - 11, -40, 22, 42, col, 3.5, 8));
    L.ell(ctx, 10, -66, 34, 24, '#F3D2A2', 0);
    ctx.save(); ctx.translate(60, -112 + Math.sin(t * 3) * 3);
    L.ell(ctx, -36, 4, 18, 34, dk, 3.5, 0.35); L.ell(ctx, 36, 4, 18, 34, dk, 3.5, -0.35);
    L.circ(ctx, 0, 0, 48, col, 4); L.ell(ctx, 6, 22, 26, 18, '#F3D2A2', 3);
    L.circ(ctx, -14, -6, 6, '#1C1826', 0); L.circ(ctx, 22, -6, 6, '#1C1826', 0); L.circ(ctx, -12, -8, 2, '#fff', 0); L.circ(ctx, 24, -8, 2, '#fff', 0);
    L.ell(ctx, 6, 12, 9, 6, '#1C1826', 0); if (o.tongue !== false) L.ell(ctx, 8, 32, 7, 10, '#FF6F91', 2.5);
    ctx.restore();
    L.box(ctx, 20, -100, 70, 12, '#E53935', 3, 6);
    ctx.restore();
  }
  SC.dog = dog;
  function desk(ctx, x, y, w = 260, col = '#D7A86E') { L.box(ctx, x - w / 2, y - 120, w, 30, col, 4, 6); L.box(ctx, x - w / 2 + 16, y - 92, 18, 92, L.shade(col, -0.2), 3.5); L.box(ctx, x + w / 2 - 34, y - 92, 18, 92, L.shade(col, -0.2), 3.5); }
  function chalk(ctx, txt, x, y, size) { ctx.save(); ctx.font = `900 ${size}px ${L.FONT}`; ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x, y); ctx.restore(); }
  function board(ctx, x, y, w, hh, txt) { L.box(ctx, x - 16, y - 16, w + 32, hh + 32, '#8D6E63', 5, 8); L.box(ctx, x, y, w, hh, L.lg(ctx, 0, y, 0, y + hh, ['#2E6B4F', '#245A42']), 4, 4); if (txt) chalk(ctx, txt, x + w * 0.58, y + hh * 0.6, 96); L.box(ctx, x + 40, y + hh + 16, 120, 14, '#F5F5F5', 2.5, 4); }

  // ===================== scenes =====================
  // home living room — the hook, the puppy, mom's question
  SC.living = (ctx, t, p = {}) => {
    room(ctx, { wall: '#F6E7C8', floor: '#C98E5A', stripes: true });
    windowCity(ctx, 120, 330, 380, 380, t, false);
    frame(ctx, 650, 380, 170, 130, '#8D6E63', '#FFE0B2'); frame(ctx, 850, 360, 130, 170, '#8D6E63', '#C8E6C9');
    clock(ctx, 760, 620, 46, t);
    lampHang(ctx, 300, 120); lampHang(ctx, 820, 160);
    sofa(ctx, 860, GY - 10, 1.0, '#3F51B5'); plant(ctx, 90, GY - 10, 1.0);
    rug(ctx, 540, GY + 260, 520);
    const a = p.act || 'puppy';
    if (a === 'title') {
      per(ctx, 'me5', 540, GY + 300, t, { s: 1.6, head: 1.35, g: 'sad' });
    } else if (a === 'puppy') {
      per(ctx, 'mom', 220, GY + 120, t, { g: 'clap', mouth: 'grin', eyes: 'happy', seed: 2, s: 1.0, key: null });
      const hd = per(ctx, 'me5', 560, GY + 190, t, { s: 1.3, g: 'hold', seed: 1 });
      dog(ctx, hd.mid[0] - 10, hd.mid[1] + 50, 0.75, t);
      hearts(ctx, t, 560, 700, 5, 3);
    } else if (a === 'dog') {
      dog(ctx, 540, GY + 120, 1.9, t); focusPt(ctx, 'dog', 540 + 60 * 1.9, GY + 120 - 112 * 1.9, 48 * 1.9); hearts(ctx, t, 540, 800, 6, 4);
    } else if (a === 'mom') {
      per(ctx, 'me5', 900, GY + 260, t, { s: 1.1, g: 'hold', seed: 1, key: null });
      per(ctx, 'mom', 520, GY + 170, t, { s: 1.15, g: 'shrug', eyes: 'wide', brows: 'sad', mouth: p.talk === false ? 'o' : 'smile', talk: p.talk !== false, seed: 3 });
    } else if (a === 'face') {
      const hd = per(ctx, 'me5', 540, GY + 330, t, { s: 1.65, head: 1.25, g: 'hold', seed: 1 });
      dog(ctx, hd.mid[0] - 20, hd.mid[1] + 70, 0.9, t);
    }
  };

  // classroom — fractions, the teacher, the note home
  SC.classroom = (ctx, t, p = {}) => {
    room(ctx, { wall: '#F4EBD5', floor: '#B98A5E' });
    board(ctx, 150, 360, 780, 380, p.act === 'note' ? '' : '1/2 + 1/4');
    clock(ctx, 1010, 420, 44, t); lampHang(ctx, 260, 110); lampHang(ctx, 820, 110);
    L.box(ctx, -360, 420, 200, 300, '#BFE3F7', 4, 4);
    const a = p.act || 'love';
    if (a === 'love') {
      [[250, 0], [830, 1]].forEach(([x, k]) => { per(ctx, EXTRAS[k], x, GY + 120, t, { s: 0.95, g: 'sad', mouth: 'flat', seed: 10 + k }); desk(ctx, x, GY + 130, 220); });
      per(ctx, 'me8', 540, GY + 200, t, { g: 'pointUp', seed: 2 }); desk(ctx, 540, GY + 210, 280);
      hearts(ctx, t, 540, 760, 5, 7);
    } else if (a === 'board') {
      focusPt(ctx, 'board', 540, 550, 200); hearts(ctx, t, 540, 620, 7, 9); sparkles(ctx, t, 8, 6, [200, 380, 880, 740]);
    } else if (a === 'teacher') {
      per(ctx, 'teacher', 540, GY + 150, t, { s: 1.12, g: 'point', mouth: p.talk ? 'smile' : 'o', talk: !!p.talk, eyes: 'wide', brows: 'up', seed: 4 });
    } else if (a === 'note') {
      per(ctx, 'me8', 540, GY + 230, t, { s: 1.15, g: 'hold', prop: 'paper', seed: 2 }); desk(ctx, 540, GY + 240, 300);
    }
  };

  // school picture day
  SC.photo = (ctx, t, p = {}) => {
    room(ctx, { wall: '#E8E2D6', floor: '#9E7B5A' });
    // backdrop
    L.box(ctx, 140, 200, 800, 1060, L.rg(ctx, 540, 640, 60, 700, ['#7DA7E6', '#3F68B8']), 5, 6);
    for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.beginPath(); ctx.arc(160 + h(2, i) * 760, 220 + h(3, i) * 1000, 30 + 50 * h(4, i), 0, TAU); ctx.fill(); }
    L.box(ctx, 120, 170, 840, 40, '#5D4037', 4, 8);
    // soft box lights
    [[-150, 1], [1230, -1]].forEach(([x, d]) => { L.line(ctx, [[x, GY], [x, 540]], '#424242', 8); ctx.save(); ctx.translate(x, 480); ctx.rotate(d * 0.4); L.box(ctx, -80, -70, 160, 140, '#FAFAFA', 4, 8); ctx.restore(); });
    const a = p.act || 'pose';
    if (a === 'wide') {
      per(ctx, 'me11', 540, GY + 90, t, { s: 0.95, g: 'sad', seed: 2 });
      per(ctx, 'photog', 900, GY + 330, t, { s: 1.0, g: 'hold', seed: 4, key: null, flip: true }); camera(ctx, 820, GY - 210, 1.0, t, true);
    } else if (a === 'pose') {
      per(ctx, 'me11', 540, GY + 180, t, { g: 'akimbo', mouth: 'bigsmile', seed: 2 });
      sparkles(ctx, t, 14, 3, [160, 380, 920, 1200]);
    } else if (a === 'lower') {
      per(ctx, 'photog', 540, GY + 200, t, { s: 1.15, g: 'hold', mouth: p.talk ? 'smile' : 'flat', talk: !!p.talk, brows: 'sad', seed: 4 });
      camera(ctx, 540, GY - 140, 1.05, t, false);
    }
  };
  function camera(ctx, x, y, s, t, tripod) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (tripod) { L.line(ctx, [[0, 40], [-70, 330]], '#333', 8); L.line(ctx, [[0, 40], [70, 330]], '#333', 8); L.line(ctx, [[0, 40], [0, 330]], '#333', 8); }
    L.box(ctx, -80, -50, 160, 100, '#37474F', 4, 14); L.box(ctx, -40, -76, 60, 30, '#455A64', 3.5, 6);
    L.circ(ctx, 0, 0, 38, '#263238', 4); L.circ(ctx, 0, 0, 22, '#4FC3F7', 3); L.circ(ctx, -6, -6, 6, '#fff', 0);
    L.box(ctx, 44, -66, 26, 16, '#FFEB3B', 3, 3);
    ctx.restore();
  }
  SC.camera = camera;

  // school patio / lunch — nobody sits with you, then the best friend
  SC.recess = (ctx, t, p = {}) => {
    room(ctx, { wall: '#CFEBDD', floor: '#E8E2D0', tiles: true, checker: true });
    [140, 600].forEach((x) => { L.box(ctx, x, 330, 340, 300, '#BFE3F7', 5, 6); L.line(ctx, [[x + 170, 330], [x + 170, 630]], '#fff', 8); L.cloud(ctx, x + 40 + ((t * 12) % 200), 400, 0.5, 0.95); });
    clock(ctx, 980, 300, 40, t);
    const a = p.act || 'alone';
    if (a === 'alone') {
      // the busy table far back
      for (let i = 0; i < 4; i++) per(ctx, EXTRAS[i], 120 + i * 260, GY - 60, t, { s: 0.55, g: i % 2 ? 'clap' : 'wave', mouth: 'grin', eyes: 'happy', seed: 30 + i });
      L.box(ctx, -40, GY - 170, 1160, 34, '#90A4AE', 4, 8);
      per(ctx, 'me14', 540, GY + 330, t, { g: 'hold', seed: 2 });
      table(ctx, 540, GY + 350, 700); tray(ctx, 540, GY + 205);
      L.box(ctx, 90, GY + 240, 120, 40, '#8D6E63', 3, 6); L.box(ctx, 870, GY + 240, 120, 40, '#8D6E63', 3, 6);
    } else if (a === 'friend' || a === 'ask') {
      per(ctx, 'me14', 380, GY + 330, t, { g: 'hold', seed: 2, key: a === 'ask' || p.solo ? null : 'me' });
      per(ctx, 'friend', 700, GY + 320, t, { s: 0.9, g: a === 'ask' ? 'shrug' : 'clap', mouth: a === 'ask' ? 'smile' : 'grin', talk: !!p.talk, eyes: a === 'ask' ? 'wide' : 'happy', brows: a === 'ask' ? 'sad' : 'neutral', seed: 5, look: -0.6 });
      table(ctx, 540, GY + 350, 820); tray(ctx, 380, GY + 205); tray(ctx, 700, GY + 205);
    }
  };
  function table(ctx, x, y, w) { L.box(ctx, x - w / 2, y - 160, w, 40, '#90A4AE', 4, 10); L.box(ctx, x - w / 2 + 30, y - 122, 24, 122, '#607D8B', 3.5); L.box(ctx, x + w / 2 - 54, y - 122, 24, 122, '#607D8B', 3.5); }
  function tray(ctx, x, y) { L.box(ctx, x - 90, y - 18, 180, 22, '#FFB74D', 3.5, 6); L.ell(ctx, x - 35, y - 26, 32, 12, '#FFFFFF', 3); L.ell(ctx, x - 35, y - 30, 22, 8, '#8BC34A', 0); L.box(ctx, x + 25, y - 70, 34, 52, '#E1F5FE', 3, 4); }

  // the friend group ("toda turma tem uma amiga assim")
  SC.squad = (ctx, t, p = {}) => {
    L.sky(ctx, '#7EC8F2', '#DDF1FB');
    // colourful painted wall (Brazilian street-art feel)
    const cols = ['#FFCA28', '#26A69A', '#EF5350', '#7E57C2', '#42A5F5', '#66BB6A'];
    for (let i = 0; i < 9; i++) L.box(ctx, X0 + i * 220, 300, 220, GY - 300, cols[i % cols.length], 4);
    for (let i = 0; i < 9; i++) { ctx.save(); ctx.globalAlpha = 0.35; L.circ(ctx, X0 + 110 + i * 220, 520 + (i % 3) * 120, 70, '#FFFFFF', 0); ctx.restore(); }
    ctx.fillStyle = '#B0BEC5'; ctx.fillRect(X0, GY - 10, X1 - X0, Y1 - GY);
    const xs = [140, 340, 540, 740, 940];
    xs.forEach((x, i) => {
      if (i === 2) per(ctx, 'me14', x, GY + 180, t, { s: 1.12, g: 'sad', seed: 9 });
      else per(ctx, ADULTS[[0, 2, 3, 5][i > 2 ? i - 1 : i]], x, GY + 160 + (i % 2) * 20, t, { s: 0.92, g: i % 2 ? 'cheer' : 'wave', mouth: 'grin', eyes: 'happy', seed: 40 + i, hop: Math.abs(Math.sin(t * 6 + i)) * 10 });
    });
  };

  // ice-cream shop — first job
  SC.shop = (ctx, t, p = {}) => {
    room(ctx, { wall: '#F8D7E3', floor: '#F1E6D6', checker: true });
    for (let x = X0; x < X1; x += 120) { ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x, 120, 60, 340); }
    // awning
    for (let i = 0; i < 16; i++) { L.box(ctx, X0 + i * 120, 60, 120, 90, i % 2 ? '#FFFFFF' : '#EC407A', 3.5); ctx.beginPath(); ctx.arc(X0 + i * 120 + 60, 150, 60, 0, Math.PI); L.fs(ctx, i % 2 ? '#FFFFFF' : '#EC407A', 3.5); }
    
    // cone row on the wall
    for (let i = 0; i < 6; i++) cone(ctx, 90 + i * 180, 600, 0.8, ['#F48FB1', '#A5D6A7', '#FFF59D', '#CE93D8', '#80DEEA', '#FFAB91'][i]);
    const a = p.act || 'wide';
    const counter = () => { L.box(ctx, -300, GY - 40, 1680, 300, '#FFFFFF', 5, 10); L.box(ctx, -300, GY - 70, 1680, 40, '#EC407A', 4, 8); for (let i = 0; i < 6; i++) { L.box(ctx, -150 + i * 260, GY - 20, 220, 120, '#E1F5FE', 3.5, 8); L.ell(ctx, -40 + i * 260, GY + 20, 80, 30, ['#F48FB1', '#A5D6A7', '#FFF59D', '#CE93D8', '#80DEEA', '#FFAB91'][i], 3); } };
    if (a === 'wide') {
      per(ctx, 'me17', 540, GY + 120, t, { g: 'sad', seed: 2 }); counter();
    } else if (a === 'customer') {
      per(ctx, 'me17', 300, GY + 120, t, { s: 0.9, g: 'sad', seed: 2, key: null }); counter();
      per(ctx, 'customer', 600, GY + 520, t, { s: 1.15, g: 'point', mouth: 'open', talk: !!p.talk, brows: 'angry', seed: 7, flip: true, look: -1 });
    } else if (a === 'manager') {
      per(ctx, 'manager', 540, GY + 120, t, { s: 1.05, g: 'pointUp', mouth: 'grin', talk: !!p.talk, seed: 8 }); counter();
    } else if (a === 'smile') {
      per(ctx, 'me17', 540, GY + 220, t, { s: 1.25, g: 'cheer', mouth: 'bigsmile', seed: 2 }); counter(); sparkles(ctx, t, 10, 8, [150, 380, 930, 1000]);
    } else if (a === 'cry') {
      counter();
      per(ctx, ADULTS[0], 330, GY + 470, t, { s: 1.0, g: 'hug', mouth: 'o', eyes: 'wide', seed: 9 });
      per(ctx, 'crykid', 560, GY + 470, t, { s: 1.35, g: 'cry', mouth: 'open', tear: true, brows: 'sad', eyes: 'closed', seed: 10 });
      // falling scoop
      const k = ((t * 1.2) % 1); L.circ(ctx, 760, GY + 150 + k * 260, 40, '#F48FB1', 4);
    }
  };
  function cone(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); L.poly(ctx, [[-40, 0], [40, 0], [0, 120]]); L.fs(ctx, '#E0A458', 4); L.line(ctx, [[-25, 20], [15, 90]], 'rgba(0,0,0,0.25)', 3); L.line(ctx, [[25, 20], [-15, 90]], 'rgba(0,0,0,0.25)', 3); L.circ(ctx, 0, -20, 46, col, 4); L.circ(ctx, -12, -34, 10, 'rgba(255,255,255,0.6)', 0); ctx.restore(); }

  // wedding in a garden
  SC.wedding = (ctx, t, p = {}) => {
    L.sky(ctx, '#8FD3F7', '#E6F6FD');
    L.cloud(ctx, 100 + t * 8, 260, 1.0, 0.95); L.cloud(ctx, 760 + t * 6, 200, 0.8, 0.95);
    for (let i = 0; i < 9; i++) L.tree(ctx, X0 + 40 + i * 230, GY - 380, 1.2, i % 2 ? '#43A047' : '#66BB6A', t);
    L.grass(ctx, X0, X1, GY - 420, '#7CCB6A');
    // aisle
    L.poly(ctx, [[470, GY - 420], [610, GY - 420], [900, Y1], [180, Y1]]); L.fs(ctx, '#FFFFFF', 0);
    for (let i = 0; i < 30; i++) L.circ(ctx, 300 + h(11, i) * 480, GY - 380 + h(12, i) * 1200, 6, i % 2 ? '#F48FB1' : '#FFFFFF', 0);
    // flower arch
    ctx.save(); ctx.beginPath(); ctx.arc(540, 640, 330, Math.PI, 0); ctx.lineWidth = 40; ctx.strokeStyle = '#1C1826'; ctx.stroke(); ctx.lineWidth = 32; ctx.strokeStyle = '#A5D6A7'; ctx.stroke(); ctx.restore();
    L.box(ctx, 196, 640, 28, GY - 640, '#A5D6A7', 4); L.box(ctx, 856, 640, 28, GY - 640, '#A5D6A7', 4);
    for (let i = 0; i <= 14; i++) { const an = Math.PI + (i / 14) * Math.PI; L.circ(ctx, 540 + Math.cos(an) * 330, 640 + Math.sin(an) * 330, 26, ['#F48FB1', '#FFFFFF', '#FFCC80'][i % 3], 3); }
    const a = p.act || 'wide';
    if (a === 'wide') {
      per(ctx, 'bride', 430, GY + 40, t, { s: 1.0, g: 'hold', prop: 'flowers', mouth: 'grin', eyes: 'happy', seed: 3, key: null });
      per(ctx, 'me26', 680, GY + 60, t, { s: 1.0, g: 'clap', seed: 2 });
    } else if (a === 'priest') {
      per(ctx, 'priest', 540, GY + 150, t, { s: 1.1, g: 'hold', prop: 'notebook', mouth: 'smile', talk: !!p.talk, seed: 4, brows: 'up' });
      L.box(ctx, 525, GY - 470, 30, 22, '#FFFFFF', 3, 3);
    } else if (a === 'turn') {
      // three rows of guests, all turned to look at you (the camera)
      [[GY - 40, 0.62, 6], [GY + 220, 0.82, 5], [GY + 520, 1.05, 4]].forEach(([y, s, n], r) => {
        for (let i = 0; i < n; i++) {
          const x = 540 + (i - (n - 1) / 2) * 300 * s * 1.05;
          per(ctx, ADULTS[(i + r * 2) % ADULTS.length], x, y, t, { s, g: 'sad', eyes: 'wide', mouth: 'o', brows: 'up', seed: 60 + i + r * 7, key: r === 2 && (i === 1 || i === 2) ? 'guest' : null });
        }
        L.box(ctx, -300, y + 4, 1680, 28, '#FFFFFF', 3.5, 8);
      });
    } else if (a === 'bride') {
      per(ctx, 'bride', 540, GY + 180, t, { s: 1.15, g: 'hold', prop: 'flowers', mouth: 'smile', talk: !!p.talk, eyes: 'wide', brows: 'sad', seed: 3 });
    }
  };

  // night bedroom — research
  SC.night = (ctx, t, p = {}) => {
    room(ctx, { wall: '#3B3F78', floor: '#4E3B5C' });
    windowCity(ctx, 140, 330, 360, 360, t, true);
    frame(ctx, 680, 360, 220, 160, '#5D4037', '#7986CB');
    const a = p.act || 'search';
    if (a === 'search') {
      // the laptop glow on her face
      per(ctx, 'me26', 540, GY + 140, t, { s: 1.12, g: 'write', seed: 2 });
      L.box(ctx, 120, GY - 60, 840, 40, '#8D6E63', 4, 8); L.box(ctx, 160, GY - 20, 24, 300, '#6D4C41', 3.5); L.box(ctx, 896, GY - 20, 24, 300, '#6D4C41', 3.5);
      laptop(ctx, 540, GY - 60, 0.9, t, 'back');
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = L.rg(ctx, 540, GY - 300, 20, 520, ['rgba(120,180,255,0.35)', 'rgba(120,180,255,0)']); ctx.fillRect(0, GY - 820, 1080, 1000); ctx.restore();
    } else {
      ctx.fillStyle = 'rgba(10,10,30,0.45)'; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
      laptop(ctx, 540, GY - 40, 1.9, t, a, p); focusPt(ctx, 'screen', 540, GY - 40 - 170 * 1.9, (165 * 1.9) / 1.35);
    }
  };
  function laptop(ctx, x, y, s, t, mode, p = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (mode === 'back') { L.poly(ctx, [[-170, 0], [170, 0], [150, -230], [-150, -230]]); L.fs(ctx, '#B0BEC5', 4); L.circ(ctx, 0, -120, 18, '#ECEFF1', 3); ctx.restore(); return; }
    L.poly(ctx, [[-260, 0], [260, 0], [300, 40], [-300, 40]]); L.fs(ctx, '#90A4AE', 4);
    L.box(ctx, -240, -340, 480, 340, '#37474F', 5, 16); L.box(ctx, -220, -320, 440, 300, '#FAFAFA', 3, 6);
    ctx.save(); L.rr(ctx, -220, -320, 440, 300, 6); ctx.clip();
    if (mode === 'screen') {
      // a search box typing the question
      L.box(ctx, -190, -290, 380, 54, '#FFFFFF', 3, 27);
      const q = 'por que eu pareço brava?', n = Math.min(q.length, Math.floor(Math.max(0, t - (p.t0 || 0)) * 22));
      ctx.font = `900 22px ${L.FONT}`; ctx.fillStyle = '#1C1826'; ctx.textBaseline = 'middle'; ctx.fillText(q.slice(0, n) + (Math.floor(t * 3) % 2 ? '|' : ''), -168, -263);
      for (let i = 0; i < 4; i++) { L.box(ctx, -190, -200 + i * 44, 300 - i * 40, 14, '#90CAF9', 0, 6); L.box(ctx, -190, -180 + i * 44, 360, 10, '#E0E0E0', 0, 5); }
    } else if (mode === 'scan') {
      ctx.fillStyle = '#ECEFF1'; ctx.fillRect(-220, -320, 440, 300);
      ctx.save(); ctx.translate(-60, -170); L.person(ctx, Object.assign({}, C.me26, { x: 0, y: 330, t, s: 0.62, g: 'sad', key: null, head: 1.5 })); ctx.restore();
      const k = Math.min(1, Math.max(0, (t - (p.t0 || 0)) / 0.5));
      ctx.save(); ctx.strokeStyle = '#E53935'; ctx.lineWidth = 5; ctx.setLineDash([14, 8]); ctx.strokeRect(-140, -300 + (1 - k) * 40, 160, 190); ctx.restore();
      const scanY = -320 + ((t * 300) % 300); ctx.fillStyle = 'rgba(229,57,53,0.25)'; ctx.fillRect(-220, scanY, 440, 10);
      L.box(ctx, 50, -250, 160, 120, '#FFFFFF', 3.5, 10);
      ctx.font = `900 22px ${L.FONT}`; ctx.fillStyle = '#1C1826'; ctx.textAlign = 'center'; ctx.fillText('RAIVA', 130, -215);
      ctx.font = `900 44px ${L.FONT}`; ctx.fillStyle = '#E53935'; ctx.fillText(Math.round(87 * k) + '%', 130, -162);
    }
    ctx.restore();
    ctx.restore();
  }

  // a plain studio backdrop for the face close-up (the science beat)
  SC.face = (ctx, t, p = {}) => {
    L.sky(ctx, '#FFF3E0', '#FFE0B2', X0, Y0, X1 - X0, Y1 - Y0);
    for (let i = 0; i < 24; i++) { ctx.save(); ctx.translate(540, 900); ctx.rotate((i / 24) * TAU + t * 0.05); ctx.fillStyle = i % 2 ? 'rgba(255,183,77,0.18)' : 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, 1600); ctx.lineTo(90, 1600); ctx.closePath(); ctx.fill(); ctx.restore(); }
    const fs = 1.6, fh = 1.45; per(ctx, 'me26', 540, GY + 560, t, { s: fs, head: fh, g: 'sad', seed: 2, eyes: 'open' });
    const headY = GY + 560 - fs * (505 + 52 * (fh - 1) * 0.9), browY = headY + fs * fh * -18;
    if (p.circle) { const k = Math.min(1, Math.max(0, (t - (p.t0 || 0)) / 0.4)); ctx.save(); ctx.strokeStyle = '#E53935'; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(540, browY, fs * fh * 36, fs * fh * 14, 0, -Math.PI / 2, -Math.PI / 2 + TAU * k); ctx.stroke(); ctx.restore(); }
  };

  // Brazil: "cara de poucos amigos"… but you have many
  SC.brazil = (ctx, t, p = {}) => {
    L.sky(ctx, '#009C3B', '#00B347', X0, Y0, X1 - X0, Y1 - Y0);
    ctx.save(); ctx.translate(540, 880); ctx.rotate(Math.sin(t * 0.8) * 0.02);
    L.poly(ctx, [[0, -560], [760, 0], [0, 560], [-760, 0]]); L.fs(ctx, '#FFDF00', 6);
    L.circ(ctx, 0, 0, 300, '#002776', 6);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 300, 0, TAU); ctx.clip(); ctx.beginPath(); ctx.arc(-60, 420, 560, -Math.PI * 0.72, -Math.PI * 0.2); ctx.lineWidth = 46; ctx.strokeStyle = '#FFFFFF'; ctx.stroke(); for (let i = 0; i < 22; i++) L.circ(ctx, -240 + h(21, i) * 480, -40 + h(22, i) * 280, 5, '#FFFFFF', 0); ctx.restore();
    ctx.restore();
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(X0, GY + 60, X1 - X0, Y1 - GY);
    const a = p.act || 'alone';
    if (a === 'alone') {
      per(ctx, 'me26', 540, GY + 260, t, { s: 1.25, g: 'akimbo', seed: 2 });
    } else {
      const ring = [[200, GY + 160, 0.9], [880, GY + 160, 0.9], [330, GY + 300, 1.0], [750, GY + 300, 1.0], [80, GY + 330, 1.0], [1000, GY + 330, 1.0]];
      ring.forEach(([x, y, s], i) => per(ctx, ADULTS[i], x, y, t, { s, g: i % 2 ? 'cheer' : 'wave', mouth: 'grin', eyes: 'happy', seed: 80 + i, hop: Math.abs(Math.sin(t * 7 + i)) * 12 }));
      per(ctx, 'me26', 540, GY + 330, t, { s: 1.15, g: 'hug', seed: 2 });
      confetti(ctx, t, (p.t0 || 0) + 0.1, 80, 5);
    }
  };

  // share CTA: the phone with this video, sending it to "her"
  SC.share = (ctx, t, p = {}) => {
    L.sky(ctx, '#B39DDB', '#7E57C2', X0, Y0, X1 - X0, Y1 - Y0);
    for (let i = 0; i < 30; i++) { ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.arc(X0 + h(31, i) * (X1 - X0), Y0 + h(32, i) * (Y1 - Y0), 20 + 40 * h(33, i), 0, TAU); ctx.fill(); }
    const a = p.act || 'phone';
    if (a === 'phone') {
      const k = Math.max(0, t - (p.t0 || 0));
      focusPt(ctx, 'phone', 540, 930, 250); ctx.save(); ctx.translate(540, 930); ctx.rotate(-0.04 + Math.sin(t * 1.5) * 0.01);
      // hand
      L.ell(ctx, 40, 400, 170, 120, SK_ME, 4);
      L.box(ctx, -250, -460, 500, 900, '#1C1826', 6, 60); L.box(ctx, -224, -430, 448, 840, '#FAFAFA', 3, 40);
      // the video thumbnail
      L.box(ctx, -190, -390, 380, 330, '#F6E7C8', 3, 18);
      ctx.save(); L.rr(ctx, -190, -390, 380, 330, 18); ctx.clip(); L.person(ctx, Object.assign({}, C.me26, { x: 0, y: -10, t, s: 0.5, head: 1.4, key: null, g: 'sad' })); ctx.restore();
      L.box(ctx, -150, -380, 300, 40, '#7B3FE4', 3, 20); ctx.font = `900 22px ${L.FONT}`; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('POR QUE É CHATO…', 0, -360);
      ctx.font = `900 34px ${L.FONT}`; ctx.fillStyle = '#1C1826'; ctx.fillText('Enviar para', 0, -10);
      // contacts: four avatars, one of them with the angry brows gets picked
      const pick = k > 0.6;
      [-150, -50, 50, 150].forEach((x, i) => {
        const sel = i === 2;
        L.circ(ctx, x, 80, 44, ['#FFCC80', '#80DEEA', '#CE93D8', '#A5D6A7'][i], 4);
        L.circ(ctx, x, 84, 26, ['#F2C9A2', '#C68A5E', '#7A472A', '#F4D0B0'][i], 3);
        if (sel) { L.line(ctx, [[x - 16, 72], [x - 4, 77]], '#1C1826', 4); L.line(ctx, [[x + 16, 72], [x + 4, 77]], '#1C1826', 4); }
        L.circ(ctx, x - 9, 82, 3, '#1C1826', 0); L.circ(ctx, x + 9, 82, 3, '#1C1826', 0);
        if (sel && pick) { ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = '#FF3B6B'; ctx.beginPath(); ctx.arc(x, 80, 52, 0, TAU); ctx.stroke(); ctx.restore(); L.circ(ctx, x + 32, 112, 16, '#FF3B6B', 3); L.line(ctx, [[x + 25, 112], [x + 31, 118], [x + 40, 106]], '#fff', 4); }
      });
      L.box(ctx, -170, 190, 340, 90, pick ? '#FF3B6B' : '#B0BEC5', 4, 45); ctx.fillStyle = '#fff'; ctx.font = `900 40px ${L.FONT}`; ctx.fillText('ENVIAR', 0, 236);
      ctx.restore();
      // paper plane flies off when sent
      const f = Math.max(0, k - 1.0);
      if (f > 0 && f < 1.6) { ctx.save(); ctx.translate(540 + f * 500, 1170 - f * 700); ctx.rotate(-0.6); L.poly(ctx, [[-60, 20], [70, 0], [-60, -20], [-30, 0]]); L.fs(ctx, '#FFFFFF', 4); ctx.restore(); }
    } else if (a === 'swear') {
      per(ctx, 'me26', 540, GY + 330, t, { s: 1.35, head: 1.15, g: p.juro ? 'pointUp' : 'sad', mouth: 'smile', seed: 2 });
      hearts(ctx, t, 540, 820, 4, 12);
    }
  };

  // maternity room — your daughter, your mother, the punchline
  SC.hosp = (ctx, t, p = {}) => {
    room(ctx, { wall: '#DCEFEA', floor: '#C7CDD6' });
    windowCity(ctx, 120, 330, 360, 330, t, false);
    frame(ctx, 680, 360, 220, 170, '#90A4AE', '#FFE0B2');
    const bed = () => { L.box(ctx, 60, GY - 40, 960, 80, '#ECEFF1', 4, 24); L.box(ctx, 60, GY + 40, 960, 200, '#90CAF9', 4, 16); L.box(ctx, 30, GY - 360, 50, 640, '#B0BEC5', 4, 10); };
    const a = p.act || 'born';
    if (a === 'born' || a === 'final' || a === 'both') {
      const z = a === 'both' ? 1.25 : 1.12;
      bed();
      const hd = per(ctx, 'me35', 540, GY + 170, t, { s: z, g: 'hold', mouth: a === 'final' && p.talk ? 'flat' : 'frown', talk: a === 'final' && !!p.talk, seed: 2 });
      L.baby(ctx, hd.mid[0], hd.mid[1] - 30, 0.95 * z, t, { blanket: '#F8BBD0', skin: SK_ME, mad: a !== 'born', sleep: a === 'born' });
      if (a === 'born') hearts(ctx, t, 540, 700, 5, 14);
      if (a === 'final') per(ctx, 'grandma', 920, GY + 140, t, { s: 0.95, g: 'sad', mouth: 'o', eyes: 'wide', brows: 'up', seed: 6, key: null });
    } else if (a === 'baby') {
      const open = t > (p.openT || 0);
      L.baby(ctx, 540, 1000, 3.6, t, { blanket: '#F8BBD0', skin: SK_ME, sleep: !open, mad: false });
      focusPt(ctx, 'baby', 540, 1000 - 46 * 3.6, 44 * 3.6);
    } else if (a === 'furious') {
      L.baby(ctx, 540, 1110, 4.0, t, { blanket: '#F8BBD0', skin: SK_ME, mad: true }); focusPt(ctx, 'baby', 540, 1110 - 46 * 4, 44 * 4);
    } else if (a === 'grandma') {
      bed();
      per(ctx, 'me35', 250, GY + 170, t, { s: 1.0, g: 'hold', seed: 2, key: null });
      per(ctx, 'grandma', 600, GY + 150, t, { s: 1.15, g: 'hug', mouth: 'smile', talk: !!p.talk, eyes: 'wide', brows: 'sad', seed: 6, lean: -0.12 });
    }
  };

  globalThis.SC = SC;
})();
