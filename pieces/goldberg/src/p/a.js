// ---------- a: gancho y el pueblo (0 – 22,9 s) ----------
// objeto en la mano (posición del mundo, siempre derecho)
const inHand = (obj, ch, side = 'R', s = 1, dy = -.9, fwd = .5, ry = 0) => POST.push(() => { ch.root.updateMatrixWorld(true); const p = wpos((side === 'R' ? ch.aR : ch.aL).hand); const a = ch.root.rotation.y; show(obj, p.x + Math.sin(a) * fwd * (ch.spec.scale || 1), p.y + dy * (ch.spec.scale || 1), p.z + Math.cos(a) * fwd * (ch.spec.scale || 1), a + ry, s); });
const shovels = () => POST.push(() => SCH.forEach((s, i) => s.visible = EX[i].root.visible));
// Zzz en un punto 3D
function zzzAt(p3, T, sc = 1) { FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; c.save(); c.font = `700 ${80 * sc}px ${FONT}`; c.textAlign = 'center'; for (let i = 0; i < 3; i++) { const k = (T * .5 + i / 3) % 1; c.globalAlpha = Math.sin(k * PI); c.lineWidth = 10; c.strokeStyle = '#1a2a5a'; c.strokeText('Z', x + k * 120 * sc, y - k * 220 * sc); c.fillStyle = '#ffffff'; c.fillText('Z', x + k * 120 * sc, y - k * 220 * sc); } c.restore(); }); }
// burbuja de pensamiento con la Papa Frita dorada dentro
function denkBlase(p3, k, T) { if (k <= 0) return; FX2D.push(c => { const [x0, y0, z] = proj(p3); if (z >= 1) return; const s = spring(clamp(k) * 1.6); const x = clamp(x0, 260, W - 260), y = Math.max(300, y0 - 300);
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#fff'; c.strokeStyle = '#1a1a1a'; c.lineWidth = 8;
  for (const [dx, dy, r] of [[-60, 210, 22], [-30, 170, 32]]) { c.beginPath(); c.arc(dx, dy, r, 0, 7); c.fill(); c.stroke(); }
  c.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; c.arc(Math.cos(a) * 150, Math.sin(a) * 95, 62, a - 1.2, a + 1.2); } c.closePath(); c.fill(); c.stroke();
  const b = 1 + Math.sin(T * 6) * .04; c.scale(b, b); const g = c.createRadialGradient(-20, -30, 10, 0, 0, 90); g.addColorStop(0, '#fff6c0'); g.addColorStop(.5, '#ffc62a'); g.addColorStop(1, '#c88a00'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 62, 76, 0, 0, 7); c.fill(); c.lineWidth = 6; c.stroke();
  c.fillStyle = '#fff'; for (const s2 of [-1, 1]) { c.beginPath(); c.arc(s2 * 20, -12, 13, 0, 7); c.fill(); } c.fillStyle = '#2a1406'; for (const s2 of [-1, 1]) { c.beginPath(); c.arc(s2 * 20, -10, 7, 0, 7); c.fill(); }
  c.strokeStyle = '#5a1808'; c.lineWidth = 5; c.beginPath(); c.arc(0, 14, 16, .3, PI - .3); c.stroke();
  c.fillStyle = '#fff8d0'; for (let i = 0; i < 4; i++) { const a = T * 2 + i * 1.57; c.save(); c.translate(Math.cos(a) * 95, Math.sin(a) * 70); c.rotate(PI / 4); c.fillRect(-6, -6, 12, 12); c.restore(); } c.restore(); }); }
// patatas que caminan por la calle (x fijo, z avanza)
const walkers = (L, list, o = {}) => kartsAt(L, list.map(([x, z, ry]) => [x + Math.sin(ry) * (o.v ?? 3) * L.lt, z + Math.cos(ry) * (o.v ?? 3) * L.lt, ry]), 'walk', o);

// 1 «In dieser Stadt»: golpe de zoom desde lo alto de la calle hacia el Berg de patatas; la gente y las patatas van hacia él
shot(0, 'Z', null, L => { stadt(L, { glint: .6 }); crowdAt(L, 0, 40, 16, 3, 16, 1, { mode: 'walk', ry: PI, jit: .15, full: true, speed: 3 }); walkers(L, grid(10, -12, 70, 5, -9, 5, PI, 1, 2), { s: .9 });
  cm([0, 74, 168, 0, 55, -320, 50], [0, 62, 118, 0, 58, -330, 50], L.k, easeOut); sh(V(0, 0, 20), 150); }, [[0, 'whoosh_up', .5], [.1, 'crowd_murmur', .35]]);
// 2 «steht ein gigantischer Berg,»: desde la plaza, la cámara sube por el Berg (grúa); la gente en el arco mira hacia arriba
shot(wt('steht'), 'W', null, L => { stadt(L, { glint: .8 }); crowdAt(L, 0, -186, 8, 6, 16, 3, { mode: i => i % 2 ? 'point' : 'shock', face: V(0, 120, BZ), jit: .25, full: true });
  cm([0, 5, -132, 0, 40, -330, 52], [0, 14, -150, 0, 170, -420, 52], L.k); sh(V(0, 0, -180), 60); }, [[0, 'crane_up', .45], [.4, 'crowd_ohh', .35]]);
// 3 «der nur aus Papa Fritas»: a ras del montón: miles de patatas con ojos se mueven; tres delante saludan
shot(wt('der'), 'S', null, L => { hang(L, { heap: 'dance' }); kartsAt(L, [[LAX - 3, 8, .3], [LAX + .5, 5, 0], [LAX + 4, 8, -.3]], i => i === 1 ? 'wave' : 'dance', { s: .9 });
  cm([LAX + 1, 7, 34, LAX, 3, 0, 46], [LAX, 5.5, 22, LAX, 3, 0, 46], L.k); sh(V(LAX, 0, 5), 40); }, [[0, 'squeak', .3], [.2, 'giggle', .3]]);
// 4 «gemacht ist.»: el Berg entero desde un lado: todo patatas
shot(wt('gemacht'), 'R', null, L => { stadt(L, { heap: 'dance' }); orb(L.k, V(0, 110, BZ), null, [560, .55, .1, 44], [500, .48, .08, 44]); sh(V(0, 0, BZ), 300); }, [[0, 'rumble', .3]]);
// 5 «Ah, Papa Frita,» (audio original): Papa Frita canta delante del arco del Berg
shot(wt('Ah'), 'C', 'punch', L => { stadt(L); putC(PF, 0, 0, -180, 0, 1.5); PF.pose(L.T, { mode: 'sing' }); kartsAt(L, [[-9, -188, .4], [9, -188, -.4], [-15, -194, .3], [15, -194, -.3]], 'dance', { s: .85 });
  orbit(V(0, 4.6, -180), lerp(20, 16, easeOut(L.k)), .12, .06, 44); sh(V(0, 0, -185), 40); }, [[0, 'pop', .4], [.3, 'sparkle', .3]]);
// 6 «bien saladita!»: baila y le cae sal brillante; las patatas de detrás bailan igual
shot(wt('bien'), 'F', null, L => { stadt(L); putC(PF, 0, 0, -180, 0, 1.5); PF.pose(L.T, { mode: 'dance', bpm: 7 }); saltFall(V(0, 6, -180), L.T, 50, 8, 6, 9); kartsAt(L, grid(6, -10, -190, 4, -5, 6, 0, .6, 4), 'dance', { s: .85, sync: true });
  orbit(V(0, 4.2, -182), lerp(19, 22, L.k), -.45, .02, 46); sh(V(0, 0, -185), 40); }, [[0, 'sprinkle', .5], [.5, 'steps', .3]]);
// 7 «Und irgendwo in diesem Berg»: vuelo alrededor del Berg
shot(wt('Und', 1, 6), 'W', null, L => { stadt(L); orb(L.k, V(0, 150, BZ), null, [760, -.35, .26, 44], [690, -.15, .22, 44]); sh(V(0, 0, BZ), 320); }, [[0, 'wind', .4]]);
// 8 «versteckt sich eine einzige»: zoom lento por encima del montón hacia un brillo escondido entre las patatas
shot(wt('versteckt'), 'S', 'slow', L => { gipf(L); gold(L, GIX, -2.2, 0, 0, 1.5, { rays: .35 + L.k * .4, face: { eyes: 'half' } });
  cm([GIX + 2, 14, 44, GIX, 2, 0, 46], [GIX + .5, 8.5, 20, GIX, 2.5, 0, 42], L.k, easeIn); sh(V(GIX, 0, 0), 40); }, [[0, 'mystery', .4], [.3, 'shimmer', .35]]);
// 9 «goldene Papa Frita.»: ¡sale la dorada! sube del montón con rayos
shot(wt('goldene'), 'F', 'punch', L => { gipf(L); const up = easeOut(clamp(L.lt / .5)); gold(L, GIX, lerp(-2.2, 0, up), 0, 0, 1.6, { rays: 1, mode: up < 1 ? 'shock' : 'cheer' }); dust(V(GIX, 0, 0), 0, L.lt, 10, 1.2);
  orbit(V(GIX, 5, 0), lerp(19, 21, L.k), 0, .2, 46); sh(V(GIX, 0, 0), 40); }, [[0, 'magic_hit', .7], [.2, 'sparkle', .5]]);
// 10 «Eine Milliarde Dollar wert.»: la dorada brilla, cartel con la cifra y lluvia de billetes
shot(wt('Eine', 1, 9.5), 'Z', null, L => { gipf(L); gold(L, GIX, 0, 0, .15, 1.4, { rays: 1, mode: 'idle', face: { eyes: 'half', mouth: 'smile' } }); moneyRain(V(GIX, 0, -6), L.T, 120, 24, 8, 24);
  badge('gold', '1.000.000.000 $', W * .5, H * .2, clamp(L.lt / .25), 1, 1.05);
  orbit(V(GIX, 4.6, 0), lerp(15, 13, L.k), .25, .1, 44); sh(V(GIX, 0, 0), 40); }, [[0, 'cash_reg', .55], [.1, 'money_rain', .45]]);
// 11 «Und wer sie findet,»: una buscadora cava con la pala entre las patatas
shot(wt('Und', 1, 11), 'W', null, L => { hang(L); put(jale, LAX + 2, 0, 0, -.4); const d = Math.sin(L.T * 7); actuar(jale, L.lt, [[0, { aRx: 1.2 + d * .6, aLx: 1.0 + d * .6, aRe: .4, aLe: .5, lean: .3 + d * .1, crouch: .15, lLx: .3, lRx: -.2 }]], { T: L.T }); cara(jale, L.T, { expr: 'determined', mouth: 'grimace' });
  JSCH.visible = true; dust(V(LAX + .5, 0, 2), Math.floor(L.T * 2) / 2, L.T, 5, .35);
  onBody(jale, 18, .35, .16, 42, L.k, 15); sh(V(LAX, 0, 0), 30); }, [[0, 'shovel', .5], [.45, 'shovel', .45]]);
// 12 «bekommt jeden einzelnen Cent.»: el que la encuentre: saco de dinero, monedas saltando y billetes
shot(wt('bekommt'), 'I', null, L => { hang(L); const c = EX[10]; put(c, LAX, 0, 0, 0); actuar(c, L.lt, [[0, 'shock'], [.25, 'cheer', { dur: .3 }]], { T: L.T }); laughF(c, L.T); show(GELD, LAX + 3.4, 0, .6, -.4, 1.1);
  coinBurst(V(LAX, 3, 0), .25, L.lt, 24); moneyRain(V(LAX, 0, -5), L.T, 100, 22, 6, 22); badge('green', 'JEDER CENT!', W * .5, H * .17, clamp((L.lt - .2) / .25));
  onBody(c, 24, .15, .12, 44, L.k, 21); sh(V(LAX, 0, 0), 30); }, [[0, 'coins', .5], [.2, 'cheer', .4], [.3, 'money_rain', .4]]);
// 13 «Hier dreht sich nämlich alles um»: la calle: patatas paseando entre la gente, banderines amarillos
shot(wt('Hier'), 'S', null, L => { stadt(L); walkers(L, [[-6, 20, PI], [5, 14, PI], [-2, 2, PI], [9, -4, PI], [-11, 6, PI]], { s: 1 }); crowdAt(L, 0, 0, 8, 7, 18, 5, { mode: i => i % 3 ? 'walk' : 'wave', ry: PI, full: true, speed: 2 });
  cm([3, 9, 52, 0, 4, 0, 48], [-2, 8, 44, 0, 4, -4, 48], L.k); sh(V(0, 0, 10), 50); }, [[0, 'steps', .35], [.3, 'crowd_murmur', .3]]);
// 14 «Papa Frita.»: Papa Frita saluda delante del café
shot(wt('Papa', 1, 15), 'C', null, L => { stadt(L); putC(PF, -6, 0, 26, .6, 1.3); PF.pose(L.T, { mode: 'wave' });
  orbit(V(-6, 4.2, 26), lerp(15, 13, L.k), .6, .06, 44); sh(V(-6, 0, 26), 30); }, [[0, 'cartoon_wave', .35]]);
// 15 «Tausende sitzen morgens im Bus,»: el autobús de la mañana lleno de patatas
shot(wt('Tausende'), 'W', null, L => { stadt(L, { morning: true }); const z = lerp(-70, -48, L.k); show(BUS, 7, 0, z, 0, 1);
  kartsAt(L, Array.from({ length: 10 }, (_, i) => [7 + (i % 2 ? 2.6 : -2.6), z - 10 + Math.floor(i / 2) * 4, -PI / 2, 6.0]), i => i % 3 ? 'idle' : 'wave', { s: .62 });
  badge('gold', 'TAUSENDE', W * .5, H * .2, clamp(L.lt / .25));
  cm([-15, 10, z + 26, 7, 7.5, z - 2, 46], [-13, 9.5, z + 22, 7, 7.5, z - 2, 46], L.k); sh(V(7, 0, z), 40); }, [[0, 'bus_engine', .45], [.6, 'bus_door', .3]]);
// 16 «trinken Kakao im Café»: en la terraza del Café Knolle, patatas con su taza
shot(wt('trinken'), 'R', null, L => { stadt(L, { morning: true }); kartsAt(L, [[-16, 23.2, .5], [-12.2, 23.4, -.5]], 'idle', { s: .8, pose: { arms: [[.2, .3, .2], [1.6, -.2, 1.4]] }, face: i => ({ eyes: 'happy', mouth: i === 1 ? 'o' : 'smile' }) });
  POST.push(() => [0, 1].forEach(i => { const k = KARTS[i]; k.root.updateMatrixWorld(true); const p = wpos(k.arms[1].hd); show(TASSEN[i], p.x, p.y - .2, p.z, 0, .9); }));
  orbit(V(-14, 3.8, 23.5), lerp(13, 11, L.k), 0, .16, 44); sh(V(-14, 0, 24), 30); }, [[0, 'cafe_ambience', .35], [.4, 'sip', .5]]);
// 17 «und schnarchen nachts in den Blumenkästen.»: de noche, tres patatitas duermen en la jardinera
shot(wt('und', 1, 18.5), 'B', null, L => { night(6); setEnv('night', .25); TINT = 'rgba(8,12,50,.55)'; show(FK, 9000, 0, 0, 0, 1);
  kartsAt(L, [[8997.6, 1, .2, 3.7], [9000, 1.1, 0, 3.7], [9002.4, .9, -.2, 3.7]], 'idle', { s: .42, pose: { arms: [[.1, .5, .3], [.1, -.5, .3]] }, face: { eyes: 'closed', mouth: 'o' } });
  zzzAt(V(9000, 7.2, 1), L.T, 1);
  cm([9001, 7.5, 13, 9000, 5.6, 0, 44], [9000.5, 7, 10.5, 9000, 5.6, 0, 44], L.k); sh(V(9000, 0, 0), 20); FILL.intensity = 8; FILL.color.setRGB(.7, .76, 1); }, [[0, 'snore', .5], [.6, 'crickets', .3]]);
// 18 «Aber nirgendwo auf der Welt»: muy arriba, entre las nubes, el pueblo y su Berg
shot(wt('Aber'), 'Z', null, L => { stadt(L); cm([300, 520, 520, 0, 80, BZ + 100, 46], [260, 470, 460, 0, 80, BZ + 100, 46], L.k); sh(V(0, 0, BZ), 400); }, [[0, 'wind_rise', .35]]);
// 19 «gibt es so viele wie in diesem Berg.»: la cámara sube pegada a la ladera: miles y miles de patatas
shot(wt('gibt'), 'S', null, L => { stadt(L, { heap: 'dance' }); const y = lerp(40, 150, easeInOut(L.k)), zf = BZ + BR * (1 - y / BH);
  cam([0, y + 10, zf + 52], [0, y + 22, zf - 20], 50); sh(V(0, y, zf), 60); }, [[0, 'crane_up', .4], [.3, 'giggle', .25]]);
// destellos 2D (estrellas de 4 puntas) alrededor de un punto 3D
function sparkleAt(p3, T, k = 1, n = 5) { if (k <= 0) return; FX2D.push(c => { const [x, y, z] = proj(p3); if (z >= 1) return; c.save(); for (let i = 0; i < n; i++) { const a = i * 2.4 + T * .7, r = 90 + (i % 3) * 60, ph = (T * 2.2 + i * .37) % 1, s = Math.sin(ph * PI) * (28 + (i % 2) * 22) * k;
  c.save(); c.translate(x + Math.cos(a) * r, y + Math.sin(a) * r * .8); c.rotate(T + i); c.fillStyle = '#fffbe0'; c.shadowColor = '#ffd23f'; c.shadowBlur = 20; c.beginPath(); c.moveTo(0, -s); c.quadraticCurveTo(0, 0, s, 0); c.quadraticCurveTo(0, 0, 0, s); c.quadraticCurveTo(0, 0, -s, 0); c.quadraticCurveTo(0, 0, 0, -s); c.fill(); c.restore(); } c.restore(); }); }
