// Front and back views (bust/upper body) for the mirror scenes. Units like drawPerson (head ~140), origin at neck base.
function drawFront(c, o) {
  const s = (o.scale || 600) / 1000, t = o.t || 0, sm = o.smile || 0, g = c.ghost;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.rotate(o.tilt || 0);
  const sway = Math.sin(t * 1.7) * 6;
  // back hair
  ctx.fillStyle = c.hair; ctx.beginPath(); ctx.moveTo(-86, -150); ctx.quadraticCurveTo(-120, 60 + sway, -100 + sway, 190); ctx.lineTo(100 + sway, 190); ctx.quadraticCurveTo(120, 60 + sway, 86, -150); ctx.closePath(); ctx.fill();
  // torso + shoulders
  limb(-138, 80, -172, 300, 70, 58, shade(c.top2, 0.05)); limb(-172, 300, -176, 470, 58, 48, shade(c.top2, 0.05)); limb(138, 80, 172, 300, 70, 58, shade(c.top2, 0.05)); limb(172, 300, 176, 470, 58, 48, shade(c.top2, 0.05));
  ctx.beginPath(); ctx.moveTo(-40, 0); ctx.bezierCurveTo(-110, 4, -150, 30, -150, 100); ctx.quadraticCurveTo(-136, 260, -122, 340); ctx.quadraticCurveTo(-132, 400, -128, 470); ctx.lineTo(128, 470); ctx.quadraticCurveTo(132, 400, 122, 340); ctx.quadraticCurveTo(136, 260, 150, 100); ctx.bezierCurveTo(150, 30, 110, 4, 40, 0); ctx.closePath(); ctx.fillStyle = c.top; ctx.fill();
  ctx.fillStyle = lg(-190, 0, 190, 0, [[0, rgba('#120a24', g ? 0.05 : 0.25)], [0.5, 'rgba(0,0,0,0)'], [1, rgba('#120a24', g ? 0.05 : 0.18)]]); ctx.fill();
  if (o.arms) { // arms down / one raised
    limb(-165, 90, -185, 300, 62, 52, c.top2); limb(165, 90, 185, 300, 62, 52, c.top2);
  }
  // neck
  limb(0, -40, 0, 20, 52, 58, c.skin); ctx.strokeStyle = c.top2; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(0, 6, 46, 18, 0, 0.1, PI - 0.1); ctx.stroke();
  // head
  ell(0, -120, 70, 86, c.skin);
  ell(-70, -112, 12, 18, shade(c.skin, 0.06)); ell(70, -112, 12, 18, shade(c.skin, 0.06));
  if (!g || o.face) {
    const ec = g ? '#6a48c8' : '#1d1424';
    const bl = ((t * 0.37 + 0.3) % 1) > 0.965;
    for (const sx of [-1, 1]) {
      if (bl || o.eyes === 'closed') { ctx.strokeStyle = ec; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(sx * 28, -118, 10, 0.2, PI - 0.2); ctx.stroke(); }
      else { ell(sx * 28, -120, 7, 9, ec); circ(sx * 28 + 2, -123, 2.4, '#fff'); }
      ctx.strokeStyle = g ? '#8a66e0' : shade(c.hair, 0.1); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx * 14, -142 - sm * 3); ctx.quadraticCurveTo(sx * 28, -150 - sm * 4, sx * 42, -143); ctx.stroke();
    }
    ctx.strokeStyle = g ? '#9a7ae0' : shade(c.skin, 0.25); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(0, -112); ctx.quadraticCurveTo(-6, -92, 2, -86); ctx.stroke();
    ctx.strokeStyle = g ? '#7a56d0' : '#8a4a4a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-18, -66); ctx.quadraticCurveTo(0, -66 + 10 * sm - 3 * (1 - sm), 18, -66); ctx.stroke();
    circ(-40, -88, 13, rgba('#ff7d7d', g ? 0.1 : 0.15)); circ(40, -88, 13, rgba('#ff7d7d', g ? 0.1 : 0.15));
  }
  // fringe / parting
  ctx.fillStyle = c.hair; ctx.beginPath(); ctx.moveTo(-74, -110); ctx.quadraticCurveTo(-84, -214, 0, -212); ctx.quadraticCurveTo(84, -214, 74, -110); ctx.quadraticCurveTo(60, -170, 8, -178); ctx.quadraticCurveTo(-50, -170, -74, -110); ctx.fill();
  ctx.strokeStyle = c.hairHi; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-40, -196); ctx.quadraticCurveTo(0, -210, 40, -196); ctx.stroke();
  if (c.phones && !o.noPhones) { ctx.strokeStyle = '#4a3a78'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, -130, 92, PI * 1.05, PI * 1.95); ctx.stroke(); fillRR(-104, -150, 34, 66, 14, '#8f6be0'); fillRR(70, -150, 34, 66, 14, '#8f6be0'); }
  ctx.restore();
}
function drawBack(c, o) {
  const s = (o.scale || 600) / 1000, t = o.t || 0, ph = o.walk || 0;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s);
  const sway = Math.sin(t * 1.5) * 5 + Math.sin(ph) * 6;
  if (o.legs) { // legs + shoes (walking away)
    for (const sd of [-1, 1]) { const st = Math.sin(ph) * sd, lift = Math.max(0, st) * 40; limb(sd * 52, 470, sd * 46, 720 - lift * 0.5, 92, 70, shade(c.pants, sd > 0 ? 0 : 0.15)); limb(sd * 46, 720 - lift * 0.5, sd * 44, 960 - lift, 70, 52, shade(c.pants, sd > 0 ? 0 : 0.15)); fillRR(sd * 44 - 34, 950 - lift, 68, 44, 16, c.shoes); }
    ctx.beginPath(); ctx.moveTo(-120, 420); ctx.quadraticCurveTo(-130, 520, -100, 540); ctx.lineTo(100, 540); ctx.quadraticCurveTo(130, 520, 120, 420); ctx.closePath(); ctx.fillStyle = c.pants; ctx.fill();
  }
  // arms hanging (behind torso edges)
  const aw = Math.sin(ph) * 14;
  limb(-150, 70, -175 - aw, 300, 62, 54, shade(c.top2, 0.08)); limb(-175 - aw, 300, -170 - aw * 1.4, 470, 52, 44, shade(c.top2, 0.08)); ell(-170 - aw * 1.4, 490, 22, 28, c.skin);
  limb(150, 70, 175 + aw, 300, 62, 54, shade(c.top2, 0.08)); limb(175 + aw, 300, 170 + aw * 1.4, 470, 52, 44, shade(c.top2, 0.08)); ell(170 + aw * 1.4, 490, 22, 28, c.skin);
  if (o.armUp) { const k = o.armUp; limb(150, 80, lerp(175, 210, k), lerp(300, 40, k), 62, 52, c.top2); limb(lerp(175, 210, k), lerp(300, 40, k), lerp(170, 230, k), lerp(470, -150, k), 52, 44, c.top2); ell(lerp(170, 232, k), lerp(495, -180, k), 24, 30, c.skin); }
  // torso: rounded shoulders, waist, hem
  ctx.beginPath(); ctx.moveTo(-36, -6); ctx.bezierCurveTo(-120, -6, -168, 20, -168, 110); ctx.quadraticCurveTo(-150, 300, -128, 380); ctx.quadraticCurveTo(-138, 450, -132, 470); ctx.lineTo(132, 470); ctx.quadraticCurveTo(138, 450, 128, 380); ctx.quadraticCurveTo(150, 300, 168, 110); ctx.bezierCurveTo(168, 20, 120, -6, 36, -6); ctx.closePath();
  ctx.fillStyle = c.top; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = lg(-170, 0, 170, 0, [[0, rgba('#120a24', 0.3)], [0.5, 'rgba(0,0,0,0)'], [1, rgba('#120a24', 0.2)]]); ctx.fillRect(-200, -20, 400, 520); rect(-200, 440, 400, 30, c.top2);
  ctx.strokeStyle = rgba('#000000', 0.08); ctx.lineWidth = 4; for (let y = 120; y < 440; y += 70) { ctx.beginPath(); ctx.moveTo(-160, y); ctx.quadraticCurveTo(0, y + 14, 160, y); ctx.stroke(); } ctx.restore();
  limb(0, -50, 0, 10, 54, 60, shade(c.skin, 0.1));
  // head from behind + long hair with tapered wavy ends
  ell(0, -125, 74, 90, c.hair);
  ctx.fillStyle = c.hair; ctx.beginPath(); ctx.moveTo(-74, -150);
  ctx.bezierCurveTo(-112, -20, -96 + sway, 170, -70 + sway, 300); ctx.quadraticCurveTo(-40 + sway, 270, -20 + sway, 318); ctx.quadraticCurveTo(10 + sway, 280, 30 + sway, 322); ctx.quadraticCurveTo(54 + sway, 280, 74 + sway, 296);
  ctx.bezierCurveTo(98 + sway, 170, 112, -20, 74, -150); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = c.hairHi; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (const dx of [-44, -10, 26, 52]) { ctx.beginPath(); ctx.moveTo(dx * 0.6, -200); ctx.bezierCurveTo(dx * 1.3, -60, dx * 1.1 + sway, 120, dx + sway, 270); ctx.stroke(); }
  if (c.phones && !o.noPhones) { ctx.strokeStyle = '#4a3a78'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, -130, 92, PI * 1.05, PI * 1.95); ctx.stroke(); fillRR(-106, -150, 30, 64, 14, '#8f6be0'); fillRR(76, -150, 30, 64, 14, '#8f6be0'); }
  ctx.restore();
}
function frontGhost(c, o, a = 1) {
  const L = layer('ghost'); const m = ctx.getTransform();
  withCtx(L.getContext('2d'), () => { ctx.setTransform(m); drawFront(ghostOf(c), Object.assign({}, o, { face: 1 })); });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = a * 0.9; ctx.filter = 'blur(26px)'; ctx.drawImage(L, 0, 0);
  ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = a * 0.85; ctx.drawImage(L, 0, 0); ctx.restore();
}
