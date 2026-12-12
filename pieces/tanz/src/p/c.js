// ---------- c: la subida (40,7 – 57,6 s) ----------
// yo con el saco a la espalda en la ladera
function meHang(L, x, z, ry, keys, face = {}, o = {}) { put(ich, LAX + x, o.y ?? 0, z, ry); actuar(ich, L.lt, keys, { T: L.T }); cara(ich, L.T, face); RUCK.visible = !o.sack; if (o.sack) attach(SACK, ich.spine, [0, .3, -1.9], [.12, 0, 0], .95); }
// 35 «Ich bin den Berg hochgeklettert»: desde arriba: yo, diminuto, subiendo por el sendero entre miles de patatas
shot(wt('Ich', 1, 40.6), 'S', null, L => { hang(L); meHang(L, 0, lerp(20, 12, L.k), PI, [[0, walkP(L.T, 0)]], { expr: 'determined' }, { sack: 1 });
  cm([LAX + 10, 60, 70, LAX, 0, 10, 44], [LAX + 6, 44, 50, LAX, 0, 8, 44], L.k); sh(V(LAX, 0, 15), 50); }, [[0, 'steps', .4], [.4, 'wind', .3]]);
// 36 «und habe jede Papa Frita beim Namen gerufen.»: me pongo las manos en la boca y llamo; ellas ni caso
shot(wt('und', 1, 42), 'R', null, L => { hang(L); meHang(L, 0, 4, .2, [[0, { aLx: 2.0, aRx: 2.0, aLz: -.55, aRz: -.55, aLe: 2.2, aRe: 2.2, lean: -.12, headX: -.15 }]], { expr: 'happy', mouth: Math.sin(L.T * 10) > 0 ? 'o' : 'talk_wide' });
  kartsAt(L, [[LAX - 5, -2, .5], [LAX + 4, -3, -.6], [LAX + 7, 1, -1]], 'idle', { s: .9, face: { eyes: 'half', mouth: 'flat' } });
  bubble(ich, 'Papa Frita!', clamp((L.lt - .2) / .25), 2.6);
  onBody(ich, 19, .1, .1, 44, L.k, 16); sh(V(LAX, 0, 2), 30); }, [[0, 'shout_name', .45], [.9, 'shout_far', .3]]);
// 37 «Aber keine einzige hat reagiert.»: todas siguen a lo suyo, de espaldas a mí; yo me quedo perplejo
shot(wt('Aber', 1, 44), 'W', null, L => { hang(L); meHang(L, 0, -1, .1, [[0, 'shrug']], { expr: 'confused', mouth: 'frown' });
  kartsAt(L, [[LAX - 4.5, 4, .2], [LAX + 4, 3.5, -.3]], 'idle', { s: .95, face: { eyes: 'half', mouth: 'flat' } });
  cm([LAX + 6, 6.5, 17, LAX, 3.5, 1, 46], [LAX + 5, 6, 14, LAX, 3.5, 1, 46], L.k); sh(V(LAX, 0, 3), 30); }, [[0, 'cricket', .45]]);
// 38 «Ah, Papa Frita,» (audio original): todas cantan su canción a coro… pero no a mí
shot(wt('Ah', 1, 45), 'C', null, L => { hang(L, { heap: 'dance' }); kartsAt(L, grid(6, LAX - 6, -4, 4, 4, 3, .1, .6, 13), 'sing', { s: .95, sync: true });
  notes(V(LAX, 6, -2), L.T, 6, .9); cm([LAX, 6, 16, LAX, 4, -2, 46], [LAX, 5.5, 13, LAX, 4, -2, 46], L.k); sh(V(LAX, 0, -2), 30); }, [[0, 'pop', .35]]);
// 39 «bien saladita!»: bailan; yo me llevo la mano a la cara
shot(wt('bien', 1, 46), 'F', null, L => { hang(L, { heap: 'dance' }); meHang(L, 0, 7, .15, [[0, 'facepalm']], { expr: 'tired', mouth: 'frown' });
  kartsAt(L, [[LAX - 4, 1, .2], [LAX + 4, 1, -.2], [LAX, -3, 0]], 'dance', { s: .95, sync: true });
  cm([LAX + 2, 6.5, 22, LAX, 4, 2, 46], [LAX + 1, 6, 19, LAX, 4, 2, 46], L.k); sh(V(LAX, 0, 3), 30); }, [[0, 'steps', .3], [.4, 'sigh', .35]]);
// 40 «Einer habe ich sogar das Salz»: me agacho y saco un puñado de sal del saco
shot(wt('Einer'), 'I', null, L => { hang(L); meHang(L, 0, 4, -.5, [[0, 'reach'], [.4, { aRx: 1.5, aRe: .5, aLx: .3, lean: .25, crouch: .35, lLx: .5, lRx: -.2, lLk: .7, lRk: .3 }, { dur: .3 }]], { expr: 'happy', mouth: 'smile' });
  inHand(HANDSALZ, ich, 'R', 1, -.6, .35); kartsAt(L, [[LAX - 4, 1.5, .9]], 'idle', { s: .95, face: { eyes: 'half', mouth: 'flat' } });
  cm([LAX - 1, 5.5, 17, LAX - 2, 3, 3, 44], [LAX - 1.5, 5, 14.5, LAX - 2, 3, 3, 44], L.k); sh(V(LAX - 2, 0, 3), 25); }, [[0, 'plastic_bag', .4], [.4, 'sprinkle', .4]]);
// 41 «direkt unter die Nase gehalten.»: primerísimo plano: la sal justo delante de su cara
shot(wt('direkt', 1, 49), 'S', 'slow', L => { hang(L); put(ich, LAX + 2.2, 0, 4.2, -1.1); actuar(ich, L.lt, [[0, { aRx: 1.55, aRe: .2, aLx: .3, lean: .2, crouch: .3, lLk: .4, lRk: .4 }]], { T: L.T }); cara(ich, L.T, { expr: 'happy', mouth: 'smile' });
  const k = KARTS[0]; putC(k, LAX - 1.2, 0, 3, .55, .95); k.pose(L.T, { mode: 'idle', face: { eyes: 'half', mouth: 'flat', lx: -.4 } }); inHand(HANDSALZ, ich, 'R', 1, -.6, .35); saltFall(V(LAX - .2, 3.2, 3.9), L.T, 20, .6, .6, 1.4);
  cm([LAX + 1, 4.4, 12, LAX - .2, 3.6, 3.5, 40], [LAX + .6, 4.1, 9.5, LAX - .3, 3.6, 3.5, 38], L.k); sh(V(LAX, 0, 3), 20); }, [[0, 'sniff', .45]]);
// 42 «Sie hat einfach weggeschaut.»: gira la cara hacia el otro lado; yo, en shock
shot(wt('Sie', 1, 50.7), 'C', null, L => { hang(L); meHang(L, 2.4, 4.4, -1.0, [[0, { aRx: 1.4, aRe: .3, lean: .1 }], [.3, 'shock', { dur: .25 }]], { expr: 'shock', mouth: 'o' }); inHand(HANDSALZ, ich, 'R', 1, -.6, .35);
  const k = KARTS[0]; const tw = easeOut(clamp(L.lt / .3)); putC(k, LAX - 1.2, 0, 3, .55, .95); k.pose(L.T, { mode: 'idle', face: { eyes: 'closed', mouth: 'flat' } }); k.body.rotation.y += lerp(0, 1.3, tw);
  cm([LAX + 1, 5.2, 15, LAX + .4, 3.6, 3.6, 44], [LAX + 1, 5, 13, LAX + .4, 3.6, 3.6, 44], L.k); sh(V(LAX, 0, 3), 20); }, [[0, 'hmph', .5], [.25, 'whoosh_down', .2]]);
// 43 «Vier Tage lang bin ich geklettert,»: el sol pasa, días 1 a 4: subo y subo
shot(wt('Vier'), 'R', null, L => { const d = Math.min(3, Math.floor(L.k * 4)); hang(L, d === 2 ? { dusk: true } : d === 3 ? { night: true } : {}); if (d === 1) { sun.color.setRGB(1, .95, .85); }
  meHang(L, 0, lerp(12, 0, L.k), PI - .4, [[0, walkP(L.T, 0)]], { expr: 'tired' }, { sack: 1 }); ich.root.position.y = Math.abs(Math.sin(L.T * 9)) * .1;
  badge('tag', `TAG ${d + 1}`, W * .5, H * .2, 1, 1, 1.3);
  cm([LAX + 12, 9, 26, LAX, 4, 4, 46], [LAX + 10, 8, 18, LAX, 4, -2, 46], L.k); sh(V(LAX, 0, 6), 30); }, [[0, 'clock_fast', .45], [.3, 'steps_slow', .4]]);
// 44 «bis ich dachte:»: al atardecer, agotado, sudando
shot(wt('bis', 1, 53), 'B', null, L => { hang(L, { dusk: true }); meHang(L, 0, 0, .2, [[0, 'slump']], { expr: 'tired', mouth: 'o' }, { sack: 1 }); sweat(ich, L.T, 3);
  onBody(ich, 15, .3, .05, 44, L.k, 13); sh(V(LAX, 0, 0), 20); }, [[0, 'breath_heavy', .5]]);
// 45 «Das schaffe ich nie.»: me siento en el montón y lloro
shot(wt('Das', 1, 53.8), 'B', null, L => { hang(L, { dusk: true }); TINT = 'rgba(40,20,80,.18)'; sit(ich, LAX, 1.5, 0, .1, L, { aLx: 1.1, aRx: 1.1, aLe: 1.9, aRe: 1.9, headX: .35, lean: .3 }); RUCK.visible = true; cara(ich, L.T, { expr: 'cry', mouth: 'frown' }); tears(ich, L.T);
  onFace(ich, 8, .5, .6, 42, L.k, 7); sh(V(LAX, 0, 0), 20); }, [[0, 'sob', .5], [.3, 'sad_piano_hit', .35]]);
// 46 «Doch genau in dem Moment,»: me levanto, triste, y miro hacia abajo
shot(wt('Doch', 1, 54.6), 'W', null, L => { hang(L, { dusk: true }); meHang(L, 0, 0, .3, [[0, 'slump'], [.5, { headX: .4, lean: .1, aLz: .1, aRz: .1 }, { dur: .3 }]], { expr: 'sad', mouth: 'frown' });
  cm([LAX - 7, 5, 13, LAX, 3.6, 0, 44], [LAX - 6, 5, 11, LAX, 3.6, 0, 44], L.k); sh(V(LAX, 0, 0), 20); }, [[0, 'sigh', .45]]);
// 47 «als ich umdrehen wollte,»: me doy la vuelta para bajar
shot(wt('als', 1, 55.6), 'S', null, L => { hang(L, { dusk: true }); const r = easeInOut(clamp(L.lt / .7)); meHang(L, 0, 0, lerp(PI, .1, r), [[0, walkP(L.T * .6, 0)]], { expr: 'sad', mouth: 'frown' });
  cm([LAX + 1, 5, 16, LAX, 3.8, 0, 44], [LAX + .5, 5, 14, LAX, 3.8, 0, 44], L.k); sh(V(LAX, 0, 0), 20); }, [[0, 'steps_slow', .4]]);
// 48 «ist mir etwas aufgefallen.»: se me abren los ojos: un reflejo dorado me ilumina la cara
shot(wt('ist', 1, 56.6), 'F', 'punch', L => { hang(L, { dusk: true }); meHang(L, 0, 0, .1, [[0, 'shock']], { expr: 'shock', mouth: 'o' }); FILL.color.setRGB(1, .82, .3); FILL.intensity = 60 + Math.sin(L.T * 20) * 20;
  grade.uniforms.flash.value = Math.max(0, .35 - L.lt) ; onFace(ich, 6.5, .3, 0, 40, L.k, 5.5); sh(V(LAX, 0, 0), 20); }, [[0, 'ding_reveal', .5], [.1, 'gasp', .45]]);
