// =====================================================================
//  Se você fosse: screen-space layer overrides (loaded after src/n2-engine.js so these declarations win)
// =====================================================================
// ---- the hanging age tag (top left): a cardboard luggage tag on a string; swings in when the age changes
function drawTag() {
  const i = shotIdx(TT), a = SHOT_LIST[i][2].age; if (a == null) return;
  let since = SHOT_LIST[i][0]; for (let k = i; k >= 0 && SHOT_LIST[k][2].age === a; k--) since = SHOT_LIST[k][0];
  const u = TT - since, sw = Math.exp(-u * 3.2) * Math.sin(u * 9) * 0.32 + Math.sin(TT * 1.6) * 0.02, drop = EZ.back(clamp(u / 0.4));
  const len = 250 * drop;
  ctx.save(); ctx.translate(165, -10); ctx.rotate(-0.1 + sw);
  cbLine([[0, 0], [0, len]], { w: 5, c: '#6b5440' });
  ctx.translate(0, len); ctx.rotate(0.2);
  const w = 330, h = 150, tag = cbP.poly([[-46, 0], [0, -h / 2], [w, -h / 2], [w, h / 2], [0, h / 2]]);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowOffsetY = 12; ctx.shadowBlur = 14; cbShape(tag, '#f2e3c2', { bb: [-h / 2, h / 2], shade: 8, lw: 6 }); ctx.restore();
  cbShape(tag, '#f2e3c2', { bb: [-h / 2, h / 2], shade: 8, lw: 6 });
  cbShape(cbP.ell(-4, 0, 15, 15), '#8a6a4a', { flat: true, shade: 0, lw: 5 });
  const s = String(a), size = 124;
  cbText(s, 128 - (s.length - 1) * 22, 46, size, { color: '#e04a2a' });
  cbText('ANOS', 252, 28, 40, { color: CB.line });
  ctx.restore();
}
