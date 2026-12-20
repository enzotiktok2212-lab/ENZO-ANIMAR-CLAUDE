// loaded after mia-ui.js / n2-engine.js so this drawTag is the one used
// the series pill on top + the current rank badge (from RANK in src/pmg-scenes.js, kept until the next ranked scene)
function drawTag() {
  const i = shotIdx(TT); let rk = null; for (let k = i; k >= 0; k--) { const r = RANK[SHOT_LIST[k][1]]; if (r) { rk = r; break; } }
  const str = 'O PAÍS MAIS GAY?', size = 38, w = cbTextW(str, size) + 70, x = (W - w) / 2, y = 250;
  ctx.save(); cbShape(cbP.rr(x, y, w, 64, 32), '#ff3b6b', { flat: true, shade: 0, lw: 6 }); cbText(str, W / 2, y + 46, size, { color: '#ffffff', stroke: 0 }); ctx.restore();
  if (!rk) return; const [iso, lab] = rk, nm = lab + ' · ' + CTRY[iso].name, s2 = 34, w2 = cbTextW(nm, s2) + 120, x2 = (W - w2) / 2, y2 = 330;
  ctx.save(); ctx.globalAlpha = 0.96; cbShape(cbP.rr(x2, y2, w2, 60, 30), '#16182a', { flat: true, shade: 0, lw: 5 }); ctx.restore(); flagChip(CTRY[iso].flag, x2 + 18, y2 + 12, 54, 36); cbText(nm, x2 + 84 + cbTextW(nm, s2) / 2, y2 + 43, s2, { color: '#ffd23f', stroke: 0 });
}
