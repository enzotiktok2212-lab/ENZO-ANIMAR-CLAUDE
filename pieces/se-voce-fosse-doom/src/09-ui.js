// ===================== screen-space UI: captions, the hanging stage tag, stickers =====================
const CAP_Y = 1400;   // caption band (the action lives above it: y ≈ 420–1300)
function capGroupAt(t) { let g = -1; for (const w of WORDS) { if (w.t0 <= t + 0.02) g = w.g; else break; } return g; }
function drawCaptions(t) {
  const g = capGroupAt(t); if (g < 0) return;
  const ws = WORDS.filter((w) => w.g === g); const last = ws[ws.length - 1];
  if (t > last.t1 + 0.45) return;  // nothing during long pauses
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const fs = 84; ctx.font = `900 ${fs}px Sub`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.lineJoin = 'round';
  const words = ws.map((w) => w.w.replace(/[…]/g, '').toUpperCase());
  const sp = fs * 0.28; let widths = words.map((s) => ctx.measureText(s).width), tot = widths.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  let k = 1; if (tot > 960) { k = 960 / tot; }
  ctx.font = `900 ${Math.round(fs * k)}px Sub`; widths = words.map((s) => ctx.measureText(s).width); tot = widths.reduce((a, b) => a + b, 0) + sp * k * (words.length - 1);
  let x = W / 2 - tot / 2;
  ws.forEach((w, i) => {
    const on = t >= w.t0 - 0.02, cur = t >= w.t0 - 0.02 && (i === ws.length - 1 || t < ws[i + 1].t0 - 0.02);
    if (!on) { x += widths[i] + sp * k; return; }
    const pop = EZ.back(clamp((t - w.t0 + 0.02) / 0.16)), sc = 0.6 + 0.4 * pop;
    ctx.save(); ctx.translate(x + widths[i] / 2, CAP_Y); ctx.scale(sc, sc);
    ctx.lineWidth = 16 * k; ctx.strokeStyle = '#000'; ctx.strokeText(words[i], -widths[i] / 2, 4);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillText(words[i], -widths[i] / 2 + 4, 10);
    ctx.fillStyle = cur ? '#ffd93a' : '#ffffff'; ctx.fillText(words[i], -widths[i] / 2, 4);
    ctx.restore(); x += widths[i] + sp * k;
  });
  ctx.restore();
}
// hanging cardboard tag: «VOCÊ É» + the life stage; swings when it changes
let TAGS = [];   // [[t, 'CRIANÇA'], ...]
function drawTag(t) {
  let cur = null, t0 = 0; for (const [tt, s] of TAGS) if (t >= tt) { cur = s; t0 = tt; }
  if (!cur) return;
  const u = t - t0, swing = Math.sin(u * 7) * 0.22 * Math.exp(-u * 2.2) + Math.sin(t * 1.3) * 0.015, drop = EZ.back(clamp(u / 0.35));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const ax = 190, ay = 150; ctx.translate(ax, ay); ctx.rotate(swing - 0.06);
  ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -200); ctx.lineTo(0, 150 * drop + 30); ctx.stroke();
  ctx.translate(0, 150 * drop + 30); ctx.rotate(-0.08);
  let tfs = 64; ctx.font = `900 ${tfs}px Sub`; if (ctx.measureText(cur).width > 250) { tfs = 64 * 250 / ctx.measureText(cur).width; ctx.font = `900 ${tfs}px Sub`; } const tw = Math.max(240, ctx.measureText(cur).width + 60), th = 150;
  // card with a notch and a hole
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; P([[-tw / 2 + 8, 30], [tw / 2 + 8, 30], [tw / 2 + 8, th + 8], [-tw / 2 + 8, th + 8]]); ctx.fill();
  const card = () => P([[-tw / 2 + 30, 0], [tw / 2 - 30, 0], [tw / 2, 30], [tw / 2, th], [-tw / 2, th], [-tw / 2, 30]]);
  card(); ctx.fillStyle = lg(0, 0, 0, th, [[0, '#f1e3c4'], [1, '#d9c39a']]); ctx.fill(); ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 3; ctx.stroke();
  ell(0, 18, 10, 10); ctx.fillStyle = '#5a4022'; ctx.fill();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#5a4022'; ctx.font = `900 30px SubX`; ctx.fillText('VOCÊ É', 0, 54);
  ctx.fillStyle = '#b8321e'; ctx.font = `900 ${tfs}px Sub`; ctx.fillText(cur, 0, 106);
  ctx.restore();
}
// sticker label: rotated colour card with text (drawn in screen space)
let CUEREC = null;
function sticker(text, x, y, o = {}) {
  if (CUEREC) { CUEREC.push({ t: SHOT.t + (o.at ?? 0.15), k: 'sticker', text }); if (o.strike) CUEREC.push({ t: SHOT.t + o.strike, k: 'strike', text }); return; }
  const u = clamp((ST - (o.at ?? 0.15)) / 0.28); if (u <= 0) return;
  const e = EZ.back(u), rot0 = o.rot ?? -0.06, bg = o.bg || '#ffd93a', fg = o.fg || '#1a1208';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x, y); ctx.rotate(rot0 + (1 - e) * 0.3); ctx.scale(e, e);
  let fs = o.fs || 62; ctx.font = `900 ${fs}px Sub`; let tw = ctx.measureText(text).width + fs * 0.9;
  const maxW = o.maxW || 540; if (tw > maxW) { fs = fs * maxW / tw; ctx.font = `900 ${fs}px Sub`; tw = ctx.measureText(text).width + fs * 0.9; }
  const th = fs * 1.45; if (o.right !== false && x === 640) ctx.translate(1010 - tw / 2 - 640, 0);
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(-tw / 2 + 8, -th / 2 + 10, tw, th, 14); ctx.fill();
  ctx.fillStyle = bg; rrect(-tw / 2, -th / 2, tw, th, 14); ctx.fill(); ctx.strokeStyle = shade(bg, -0.5); ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4);
  if (o.strike) { const s2 = clamp((ST - (o.strike)) / 0.2); ctx.strokeStyle = '#d8241e'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-tw / 2 + 10, 0); ctx.lineTo(-tw / 2 + 10 + (tw - 20) * s2, 0); ctx.stroke(); }
  ctx.restore();
}
// big rubber stamp (EXPULSO etc.)
function stamp(text, x, y, at, c = '#d8241e', rot0 = -0.18) {
  if (CUEREC) { CUEREC.push({ t: SHOT.t + at, k: 'stamp', text }); return; }
  const u = clamp((ST - at) / 0.22); if (u <= 0) return; const e = 1 + 1.6 * (1 - EZ.o3(u));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(x, y); ctx.rotate(rot0); ctx.scale(e, e); ctx.globalAlpha = clamp(u * 2);
  ctx.font = '900 110px Sub'; const tw = ctx.measureText(text).width + 70;
  ctx.strokeStyle = c; ctx.lineWidth = 12; rrect(-tw / 2, -85, tw, 170, 14); ctx.stroke(); ctx.lineWidth = 4; rrect(-tw / 2 + 14, -71, tw - 28, 142, 10); ctx.stroke();
  ctx.fillStyle = c; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 6);
  ctx.restore();
}
