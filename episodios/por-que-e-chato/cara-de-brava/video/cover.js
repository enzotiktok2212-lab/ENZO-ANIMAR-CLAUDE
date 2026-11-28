// Cover for "Por que é chato ter cara de brava" (series "Por que é chato…"): vertical ?f=v (1440x2560) and square ?f=s (1440x1440).
// Everything important stays inside the central 3:4 area.
(async function () {
  const L = globalThis.L, SC = globalThis.SC;
  const q = new URLSearchParams(location.search); const fmt = q.get('f') || 'v';
  const W = 1080, H = fmt === 'v' ? 1920 : 1080, S = 1440 / 1080;
  const cv = document.getElementById('c'); cv.width = W * S; cv.height = H * S;
  const ctx = cv.getContext('2d'); ctx.scale(S, S);
  for (const f of ['assets/inter-latin-900-normal.woff2', 'assets/inter-latin-ext-900-normal.woff2']) { const ff = new FontFace('InterX', `url(${f})`, { weight: '900' }); document.fonts.add(ff); await ff.load(); }
  G.setTime(1.3); const t = 1.3;
  const V = fmt === 'v';
  // background: the living room, warm
  ctx.save(); if (!V) { ctx.translate(0, -380); } SC.living(ctx, t, { act: 'none' }); ctx.restore();
  ctx.fillStyle = 'rgba(40,20,70,0.28)'; ctx.fillRect(0, 0, W, H);
  // purple sunburst behind the face
  const fx = 540, fy = V ? 1080 : 640;
  ctx.save(); ctx.translate(fx, fy); for (let i = 0; i < 24; i++) { ctx.rotate(Math.PI / 12); ctx.fillStyle = i % 2 ? 'rgba(142,68,236,0.35)' : 'rgba(255,210,63,0.22)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-130, 1500); ctx.lineTo(130, 1500); ctx.closePath(); ctx.fill(); } ctx.restore();
  // the hero: a big close-up of the resting "angry" face
  const s = V ? 2.6 : 2.0, head = 1.45;
  const yFeet = fy + s * (505 + 52 * (head - 1) * 0.9);
  L.person(ctx, Object.assign({}, SC.C.me26, { x: fx, y: yFeet, t, s, head, g: 'sad', key: null, colors: { top: '#7B3FE4', bottom: '#3A2A6B' } }));
  // pill (series)
  const py = V ? 300 : 90;
  ctx.save(); ctx.translate(540, py); const pw = L.measure(ctx, 'POR QUE É CHATO…', 46) + 80; L.rr(ctx, -pw / 2, -40, pw, 80, 40); L.fs(ctx, '#7B3FE4', 6); L.text(ctx, 'POR QUE É CHATO…', 0, 2, { size: 46, color: '#fff', stroke: null, shadow: false }); ctx.restore();
  // title (top this time), tilted
  const ty = V ? 450 : 200;
  ctx.save(); ctx.translate(540, ty); ctx.rotate(0.025);
  L.text(ctx, 'TER CARA', 0, 0, { size: V ? 124 : 96, color: '#fff', sw: 26 });
  L.text(ctx, 'DE BRAVA?', 0, V ? 132 : 104, { size: V ? 138 : 108, color: '#FFD23F', sw: 28 });
  ctx.restore();
  // speech bubble from the left (the running gag)
  const bx = V ? 270 : 210, by = V ? 1530 : 880;
  ctx.save(); ctx.translate(bx, by); ctx.rotate(-0.06);
  L.poly(ctx, [[60, -70], [150, -170], [130, -60]]); L.fs(ctx, '#fff', 7);
  L.rr(ctx, -200, -90, 400, 170, 50); L.fs(ctx, '#fff', 7); ctx.fillStyle = '#fff'; ctx.fillRect(70, -96, 70, 14);
  L.text(ctx, 'Tá brava', 0, -34, { size: 56, color: '#1C1826', stroke: null, shadow: false });
  L.text(ctx, 'comigo?', 0, 30, { size: 56, color: '#1C1826', stroke: null, shadow: false });
  ctx.restore();
  // yellow sticker on the other side (the twist)
  const sx = V ? 800 : 870, sy = V ? 1560 : 900;
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(0.08);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; L.rr(ctx, -200, -100 + 12, 400, 200, 26); ctx.fill();
  L.rr(ctx, -200, -100, 400, 200, 26); L.fs(ctx, '#FFD23F', 7);
  L.text(ctx, 'ESSA É A', 0, -40, { size: 50, color: '#1C1826', stroke: null, shadow: false });
  L.text(ctx, 'CARA FELIZ', 0, 30, { size: 66, color: '#E1252B', stroke: '#1C1826', sw: 8, shadow: false });
  ctx.restore();
  ctx.lineWidth = 14; ctx.strokeStyle = '#1C1826'; ctx.strokeRect(7, 7, W - 14, H - 14);
  window.DONE = true;
})();
