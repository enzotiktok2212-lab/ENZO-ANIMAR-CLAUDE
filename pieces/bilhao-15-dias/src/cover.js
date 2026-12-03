// ---------------------------------------------------------------- the cover (not part of the timeline)
// Night over São Paulo, gold light: rich Leo in the dark suit and shades, centred and tall, arms up in the rain of
// notes, on a pile of money between a red Ferrari and a yellow Lamborghini. Title: "R$ 1 BILHÃO" huge in green
// with a gold rim, "EM 15 DIAS" on a red pill, the question "VOCÊ CONSEGUE GASTAR?" on top.
// Calm sky on top and a calm floor below for TikTok's UI.
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  const lt = 1.6;
  setPlaza(lt);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 1180, 760, '#ffcf6a', 0.45); ctx.restore();
  jet(820, 820, 0.38, { rot: -0.12 });
  sportsCar(210, 1700, 0.95, lt, { color: '#d8222e', kind: 'ferrari', flip: true });
  sportsCar(870, 1700, 0.95, lt, { color: '#f2c230', kind: 'lambo' });
  cbRealRain(3.2, 18, 'covrain', { s: 0.7, vals: [100, 200, 50] });
  moneyPile(540, 1650, 1.2, 12, 'cov', 1);
  exec(540, 1690, 1.0, LEOR({ arms: ['up', 'up'], face: 'grin', shades: true, focus: undefined }));
  // title
  pill('VOCÊ CONSEGUE GASTAR?', 540, 250, 60, 1, '#16132a', '#ffffff', { ring: GOLD_C });
  bigText('R$ 1 BILHÃO', 540, 430, 150, 1, { color: '#4cf0a0', rot: -0.03, sc: '#0b0a18' });
  pill('EM 15 DIAS', 540, 610, 92, 1, '#d8222e', '#ffffff', { ring: GOLD_C, rot: 0.03 });
  const v = ctx.createRadialGradient(540, 1100, 560, 540, 1100, 1300); v.addColorStop(0, 'rgba(10,8,30,0)'); v.addColorStop(1, 'rgba(10,8,30,0.35)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
