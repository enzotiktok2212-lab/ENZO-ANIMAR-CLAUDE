// Screen-space UI: captions (top, like the reference), pop-in cards (notifications, chat, player, thought bubble), title
let CUEREC = null; // cue recorder for the mix (pops, pings)
function cue(k, t, extra) { if (CUEREC) CUEREC.push(Object.assign({ k, t }, extra || {})); }
function popK(t, t0, d = 0.35) { return back(inv(t0, t0 + d, t)); }
function captions(T) {
  // current group
  let cur = -1; for (const w of WORDS) if (T >= w.t0 - 0.05) cur = w.g;
  if (cur < 0) return;
  const ws = WORDS.filter((w) => w.g === cur); const last = ws[ws.length - 1];
  if (T > last.t1 + 0.6 && !WORDS.find((w) => w.g === cur + 1 && w.t0 - T < 0.4)) return;
  const words = ws.map((w) => w.w.replace(/[…—]/g, '').replace(/^—$/, '')).filter(Boolean);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.font = '62px SubX'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const sp = 18, widths = words.map((w) => ctx.measureText(w).width), tot = widths.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  const y = 430, k0 = eo(inv(ws[0].t0 - 0.05, ws[0].t0 + 0.12, T));
  let x = W / 2 - tot / 2;
  words.forEach((w, i) => {
    const wd = ws[i], on = T >= wd.t0 - 0.03, act = on && (i === words.length - 1 || T < ws[i + 1].t0);
    const s = act ? 1 + 0.08 * (1 - eo(inv(wd.t0, wd.t0 + 0.18, T))) : 1;
    ctx.save(); ctx.translate(x + widths[i] / 2, y + (1 - k0) * 18); ctx.scale(s, s);
    ctx.globalAlpha = k0 * (on ? 1 : 0.55);
    ctx.shadowColor = 'rgba(20,8,40,0.85)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 4;
    ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(30,14,60,0.55)'; ctx.lineJoin = 'round'; ctx.strokeText(w, -widths[i] / 2, 0);
    ctx.fillStyle = act ? '#e4d6ff' : '#ffffff'; ctx.fillText(w, -widths[i] / 2, 0);
    ctx.restore(); x += widths[i] + sp;
  });
  ctx.restore();
}
// pop-in card helper: draws fn at (x,y) scaled by pop
function popCard(t, t0, x, y, fn, out = 99, kind = 'pop') {
  const k = popK(t, t0), ko = 1 - eo(inv(out, out + 0.25, t)); if (k <= 0 || ko <= 0) return;
  if (CUEREC) cue(kind, t0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x, y); const s = Math.max(0.01, k) * (0.96 + 0.04 * ko); ctx.scale(s, s); ctx.globalAlpha = clamp(k) * ko; fn(); ctx.restore();
}
function shadowCard(w, h, r, fill) { ctx.save(); ctx.shadowColor = 'rgba(10,4,24,0.5)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10; fillRR(-w / 2, -h / 2, w, h, r, fill); ctx.restore(); }
function notifCard(app, title, body, col = '#e85a6a', icon = '✉') {
  shadowCard(760, 170, 34, 'rgba(250,248,255,0.97)');
  fillRR(-350, -52, 84, 84, 22, col); ctx.fillStyle = '#fff'; ctx.font = '46px Arch'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(icon, -308, -9);
  ctx.textAlign = 'left'; ctx.fillStyle = '#7a7090'; ctx.font = '26px SubX'; ctx.fillText(app.toUpperCase() + '  ·  agora', -240, -50);
  ctx.fillStyle = '#1e1630'; ctx.font = '36px SubX'; ctx.fillText(title, -240, -8);
  ctx.fillStyle = '#4a4060'; ctx.font = '30px SubX'; ctx.fillText(body, -240, 38);
}
function thoughtBubble(text, k = 1) {
  ctx.font = '44px SubX'; const w = ctx.measureText(text).width + 80;
  shadowCard(w, 120, 60, '#fbf8ff'); circ(-w * 0.3, 90, 20, '#fbf8ff'); circ(-w * 0.36, 130, 11, '#fbf8ff');
  ctx.fillStyle = '#2a2040'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 2);
}
function playerCard(t, title, rep = 0, k = 1) {
  shadowCard(560, 700, 50, '#17122a');
  ctx.save(); rr(-230, -300, 460, 380, 30); ctx.clip(); duskSky(-230, -300, 460, 380); circ(0, -110, 70, '#ffe6c0'); for (let i = 0; i < 6; i++) rect(-230, -10 + i * 16, 460, 6, rgba('#ffe6c0', 0.4 - i * 0.06)); ctx.restore();
  ctx.fillStyle = '#fff'; ctx.font = '40px SubX'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(title, -230, 130); ctx.fillStyle = '#9a90b8'; ctx.font = '28px SubX'; ctx.fillText('tocando agora', -230, 175);
  const pr = (t * 0.08) % 1; fillRR(-230, 215, 460, 8, 4, '#3a3258'); fillRR(-230, 215, 460 * pr, 8, 4, '#c9b2ff'); circ(-230 + 460 * pr, 219, 12, '#fff');
  // controls
  poly([-120, 285, -150, 300, -120, 315], '#fff'); rect(-158, 285, 6, 30, '#fff'); circ(0, 300, 46, '#fff'); rect(-14, 282, 9, 36, '#17122a'); rect(5, 282, 9, 36, '#17122a'); poly([120, 285, 150, 300, 120, 315], '#fff'); rect(152, 285, 6, 30, '#fff');
  // repeat icon + counter
  ctx.strokeStyle = '#c9b2ff'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(200, 130, 26, 0.4, TAU - 0.4); ctx.stroke(); poly([222, 112, 238, 128, 214, 132], '#c9b2ff');
  if (rep) { fillRR(150, 60, 110, 52, 26, '#c9b2ff'); ctx.fillStyle = '#17122a'; ctx.font = '34px Arch'; ctx.textAlign = 'center'; ctx.fillText('×' + rep, 205, 88); }
}
function chatCard(t, msgs, name = 'Dani') {
  shadowCard(700, 820, 46, '#17122a');
  circ(-270, -340, 34, '#8f6be0'); ctx.fillStyle = '#fff'; ctx.font = '38px SubX'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(name, -220, -350); ctx.fillStyle = '#8a80a8'; ctx.font = '24px SubX'; ctx.fillText(msgs.status || 'online', -220, -316);
  rect(-350, -290, 700, 2, '#2c2448');
  let y = -230;
  for (const m of msgs.list) {
    const k = popK(t, m.t, 0.3); if (k <= 0) continue; if (CUEREC) cue(m.me ? 'send' : 'msg', m.t);
    ctx.font = '32px SubX'; const lines = m.txt.split('\n'); const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + 50, h = 30 + lines.length * 42;
    ctx.save(); ctx.translate(m.me ? 330 - w : -330, y); ctx.scale(1, Math.max(0.01, k)); ctx.globalAlpha *= clamp(k) * (m.ghost ? 0.85 : 1);
    fillRR(0, 0, w, h, 24, m.me ? '#8f6be0' : (m.ghost ? 'rgba(200,170,255,0.35)' : '#2e2650'));
    ctx.fillStyle = '#fff'; lines.forEach((l, i) => ctx.fillText(l, 25, 36 + i * 42));
    ctx.restore(); y += h + 22;
  }
  if (msgs.typing) { const k = popK(t, msgs.typing, 0.3); if (k > 0) { fillRR(-330, y, 120, 60, 30, '#2e2650'); for (let i = 0; i < 3; i++) circ(-300 + i * 30, y + 30, 8, rgba('#ffffff', 0.4 + 0.6 * Math.abs(Math.sin(t * 6 + i)))); } }
}
function titleGlow(t, t0, txt, y = 820, size = 120) {
  const k = eo(inv(t0, t0 + 0.6, t)); if (k <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `${size}px Arch`; const lines = txt.split('\n');
  lines.forEach((l, i) => {
    const yy = y + i * size * 1.05, sc = 0.85 + 0.15 * back(k);
    ctx.save(); ctx.translate(W / 2, yy); ctx.scale(sc, sc); ctx.globalAlpha = k;
    ctx.shadowColor = '#9a6cff'; ctx.shadowBlur = 50; ctx.fillStyle = '#efe6ff'; ctx.fillText(l, 0, 0); ctx.shadowBlur = 0;
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = k * 0.35; ctx.fillStyle = '#b48cff'; ctx.fillText(l, 0, 0);
    ctx.restore();
  });
  ctx.restore();
}
function stickerTag(txt, col = '#b48cff') { ctx.font = '44px Arch'; const w = ctx.measureText(txt).width + 60; shadowCard(w, 84, 42, col); ctx.fillStyle = '#16102a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 2); }
