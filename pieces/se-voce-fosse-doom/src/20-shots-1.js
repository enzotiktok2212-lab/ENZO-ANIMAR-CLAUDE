// ===================== SHOTS 1: hook, childhood (0–74 s) =====================
const K = (...a) => a;                     // pose keys helper
const LIE = -Math.PI / 2;
const doomS = 950, manS = 900, kidS = 560, teenS = 820;
const ex = (expr, o = {}) => Object.assign({ expr }, o);

// ---------- hook ----------
S(0, 'throne', { cast: [C('doom', 540, null, doomS, 1, K([0, 'stand'], [0.5, 'proud']), { o: { eyes: 0.9 } })], zoom: 1.1, move: 'in', moveK: 1.4, fx: (J) => aura(J[0], '#7affb0', 0.5),
  ui: () => sticker('DOUTOR DESTINO', 640, 330, { at: 1.0, bg: '#2f7a3c', fg: '#ffffff', fs: 66 }) });
S('Você vai governar o planeta', 'space', { so: { green: 0 }, cast: [C('doom', 540, null, 700, 1, K([0, 'stand'], [0.3, 'armsOpen']), { o: { eyes: 1 } })], cam: { x: 540, y: 900, z: 0.82 }, move: 'out', tr: 'zoom',
  pre: () => {}, fx: (J) => { const g = clamp(ST / 1.6); earth(540, 1900, 760, g); handGlow(J[0], '#7affb0', 1); }, ui: () => sticker('O PLANETA INTEIRO', 640, 330, { at: 0.8 }) });
S('e mesmo assim', 'ruins', { cast: [C('doom', 540, null, doomS, 1, K([0, 'walk1'], [0.5, 'walk2'], [1.0, 'walk1']), { hold: (J) => carry(J, C('girlVal', 0, 0, 380, -1, 'stand', { rotate: LIE, px: { expr: 'closed' }, dyc: 0.12 })) })], move: 'in', post: { top: '#3a1a1a' } });
S('vai morrer', 'ruins', { cast: [C('doom', 540, null, doomS, 1, K([0, 'kneelHold']), { o: { eyes: 0.2 }, hold: (J) => carry(J, C('girlVal', 0, 0, 380, -1, 'stand', { rotate: LIE, px: { expr: 'closed' }, dyc: 0.1 })) })], zoom: 1.3, move: 'in', tr: 'dark',
  ui: () => sticker('POR UMA MENINA', 640, 330, { at: 0.7, bg: '#d8241e', fg: '#fff' }) });

// ---------- birth ----------
S('Você nasce', 'mapEurope', { tag: 'CRIANÇA', cam: { x: 620, y: 1000, z: 0.72 }, cam2: { x: 760, y: 1040, z: 1.0 }, tr: 'whip', spot: false, so: { lens: false } });
S('um país pequenininho', 'mapEurope', { so: { lens: true }, cam: { x: 820, y: 1080, z: 1.05 }, cam2: { x: 830, y: 1080, z: 1.3 }, spot: false, ui: () => sticker('LATVÉRIA', 640, 420, { at: 0.2, bg: '#2f7a3c', fg: '#fff' }) });
S('num acampamento cigano', 'camp', { cast: [C('villager', 330, null, manS, 1, K([0, 'stand'], [0.4, 'wave'])), C('villagerW', 760, null, 860, -1, K([0, 'stand'], [0.6, 'armsOpen'], [1.1, 'stand'])), C('villageKid', 560, null, kidS, 1, K([0, 'run1'], [0.25, 'run2'], [0.5, 'run1'], [0.75, 'run2'], [1, 'run1']))], focus: [0, 1], move: 'right' });
S('esmagado por um barão', 'castleNight', { cast: [C('guard', 280, null, manS, 1, 'stand'), C('baron', 540, null, 930, 1, K([0, 'proud'], [0.5, 'point', ex('angry')])), C('guard', 800, null, manS, -1, 'stand')], focus: [1], zoom: 0.95, tr: 'flash', shake: 0.6, shakeAt: 0.1,
  ui: () => sticker('BARÃO CRUEL', 640, 330, { at: 0.4, bg: '#8a1a1e', fg: '#fff' }) });
S('O seu nome é', 'camp', { so: { fire: true }, cast: [C('werner', 330, null, manS, 1, K([0, 'stand', ex('smile')], [0.5, 'armsOpen', ex('happy')])), C('victorBoy', 560, null, kidS, 1, K([0, 'stand', ex('happy')], [0.6, 'fistsUp', ex('happy')])), C('cynthia', 770, null, 860, -1, K([0, 'stand', ex('smile')], [0.7, 'hold', ex('happy')]))], focus: [1], zoom: 0.8,
  ui: () => sticker('VICTOR VON DOOM', 640, 330, { at: 0.6, fs: 64 }) });
S('O seu pai é o curandeiro', 'wagon', { cast: [C('villager', 1000, null, 700, 1, 'stand', { rotate: LIE, dy: -50, px: { expr: 'tired' } }), C('werner', 330, null, manS, 1, K([0, 'kneel'], [0.4, 'reach', { hip: [0.02, 0.24], expr: 'determined' }]))], focus: [1], zoom: 1.05,
  fx: (J) => { if (J[1]) handGlow(J[1], '#ffe08a', clamp(ST / 0.5)); }, ui: () => sticker('CURANDEIRO', 640, 330, { at: 0.5 }) });
S('E a sua mãe é uma feiticeira', 'wagon', { cast: [C('cynthia', 540, null, 880, 1, K([0, 'stand'], [0.3, 'cast', ex('determined')]), { hold: (J) => bookIn(J, 'N', 1, '#c080ff') })], zoom: 1.05, tr: 'whip',
  fx: (J) => { sigil(540, 1745, 300, '#c080ff', clamp(ST / 0.6), 0.3, T * 0.8); handGlow(J[0], '#c080ff', 1, 'F'); }, ui: () => sticker('FEITICEIRA', 640, 330, { at: 0.6, bg: '#5a2a5e', fg: '#fff' }) });
S('pra proteger a sua gente', 'campNight', { cast: [C('villagerW', 300, null, 820, 1, K([0, 'shield', ex('shock')])), C('cynthia', 560, null, 880, 1, K([0, 'castUp', ex('determined')])), C('villageKid', 780, null, kidS, -1, K([0, 'shield', ex('shock')]))], focus: [1], zoom: 0.9,
  pre: () => sigil(560, 1700, 380, '#c080ff', clamp(ST / 0.4), 0.3, -T), fx: (J) => { aura(J[1], '#c080ff', 1); handGlow(J[1], '#c080ff', 1); } });
S('faz um pacto com um demônio', 'hell', { cast: [C('cynthia', 380, null, 860, 1, K([0, 'stand', ex('worry')], [0.5, 'reach', ex('determined')])), C('mephisto', 720, null, 1000, -1, K([0, 'stand', ex('smirk')], [0.5, 'reach', ex('smirk')]))], tr: 'flash',
  fx: (J) => { if (J[0] && J[1] && after(0.8)) { const a = hand(J[0], 'F'), b = hand(J[1], 'F'), m = mix2(a, b, 0.5); glow(m[0], m[1], 220, '#ff5a1a', 0.8); sigil(m[0], m[1], 90, '#ffcf4a', 1, 1, T * 3); } }, ui: () => sticker('PACTO', 640, 330, { at: 0.9, bg: '#8a1a0a', fg: '#ffcf4a' }) });
S('Só que o feitiço sai', 'wagon', { cast: [C('cynthia', 540, null, 880, 1, K([0, 'cast', ex('determined')], [0.6, 'shield', ex('shock')]), { hold: (J) => bookIn(J, 'N', 1) })], zoom: 1.0, shake: 1, shakeAt: 0.6,
  fx: (J) => { sigil(540, 1745, 300 + ST * 60, after(0.5) ? '#ff3a2a' : '#c080ff', 1, 0.3, T * 4); if (after(0.6)) { bolt([200, 600], hand(J[0], 'F'), '#ff5a3a', 6, 2); bolt([900, 500], hand(J[0], 'N'), '#ff5a3a', 6, 4); burst(540, 1100, 380, clamp((ST - 0.6) / 0.8), '#fff0c0', '#ff3a2a'); } } });
S('ela morre', 'wagon', { cast: [C('cynthia', 880, null, 800, -1, 'stand', { rotate: LIE, dy: -60, px: { expr: 'dead' } })], cam: { x: 540, y: 1560, z: 1.0 }, move: 'in', post: { top: '#2a2a4a' },
  fx: () => soul(540, 1500 - ST * 260, 700, clamp(ST / 0.5)) });
S('fica presa no inferno', 'hell', { cast: [C('mephisto', 760, null, 1000, -1, K([0, 'proud', ex('smirk')], [0.6, 'armsOpen', ex('happy')]))], focus: [0], cam: { x: 540, y: 1100, z: 0.82 }, tr: 'flash',
  fx: () => { ctx.strokeStyle = '#1a0a08'; ctx.lineWidth = 12; const x = 330, y = 1000; ctx.strokeRect(x - 120, y - 220, 240, 340); for (let k = 1; k < 6; k++) { ctx.beginPath(); ctx.moveTo(x - 120 + k * 40, y - 220); ctx.lineTo(x - 120 + k * 40, y + 120); ctx.stroke(); } soul(x, y - 60, 560, 1); }, ui: () => sticker('PRESA', 640, 330, { at: 0.4, bg: '#d8241e', fg: '#fff' }) });
S('E o pior ainda', 'castleNight', { cam: { x: 560, y: 820, z: 0.95 }, cam2: { x: 560, y: 760, z: 1.15 }, tr: 'dark', ui: () => sticker('E O PIOR…', 640, 330, { at: 0.5, bg: '#111', fg: '#ffd93a' }) });
S('Quando a esposa do barão', 'bedroom', { cast: [C('baronWife', 720, null, 640, -1, 'stand', { rotate: LIE, dy: -250, px: { expr: 'dying' } }), C('baron', 820, null, 930, -1, K([0, 'cross', ex('worry')]))], focus: [1], cam: { x: 540, y: 1250, z: 0.95 },
  pre: () => {}, fx: () => bedFront(400, 1700, 640) });
S('e o seu pai não consegue', 'bedroom', { cast: [C('baronWife', 720, null, 640, -1, 'stand', { rotate: LIE, dy: -250, px: { expr: 'dead' } }), C('werner', 640, null, manS, -1, K([0, 'reach', ex('worry')], [0.9, 'grieve', ex('sad')]))], focus: [1], zoom: 1.0, move: 'in',
  fx: (J) => { bedFront(400, 1700, 640); if (J[1]) handGlow(J[1], '#ffe08a', clamp(1 - ST / 1.2)); } });
S('o barão culpa', 'bedroom', { cast: [C('werner', 330, null, manS, 1, K([0, 'shield', ex('shock')])), C('baron', 720, null, 950, -1, K([0, 'stand', ex('angry')], [0.25, 'point', ex('shout')]))], punch: 0.3, shake: 0.7, shakeAt: 0.3,
  ui: () => sticker('CULPADO!', 640, 330, { at: 0.5, bg: '#d8241e', fg: '#fff' }) });
S('O seu pai foge', 'snowNight', { so: { storm: true }, cast: [C('werner', 540, null, manS, 1, K([0, 'run1'], [0.25, 'run2'], [0.5, 'run1'], [0.75, 'run2'], [1.0, 'run1'], [1.25, 'run2'], [1.5, 'run1'], [1.75, 'run2'], [2.0, 'run1']), { px: { hN: [0.14, 0.13], hF: [0.18, 0.12], expr: 'determined' }, hold: (J) => carry(J, C('victorBoy', 0, 0, 440, 1, 'sit', { dyc: 0.3, px: { expr: 'shock' } })) })], move: 'left', tr: 'whip' });
S('no meio de uma tempestade', 'snowNight', { so: { storm: true }, cast: [C('werner', 540, null, 520, 1, K([0, 'walk1', { lean: 0.35, hN: [0.14, 0.13], hF: [0.18, 0.12] }], [0.4, 'walk2', { lean: 0.35, hN: [0.14, 0.13], hF: [0.18, 0.12] }], [0.8, 'walk1', { lean: 0.35, hN: [0.14, 0.13], hF: [0.18, 0.12] }], [1.2, 'walk2', { lean: 0.35, hN: [0.14, 0.13], hF: [0.18, 0.12] }], [1.6, 'walk1', { lean: 0.35, hN: [0.14, 0.13], hF: [0.18, 0.12] }]), { hold: (J) => carry(J, C('victorBoy', 0, 0, 250, 1, 'sit', { dyc: 0.3 })) })], cam: { x: 540, y: 1300, z: 0.8 }, move: 'out',
  ui: () => sticker('TEMPESTADE DE NEVE', 640, 330, { at: 0.3, bg: '#e8f0ff', fg: '#1a2a4a' }) });
S('Naquela noite', 'snowNight', { so: { storm: true }, cast: [C('victorBoy', 600, null, kidS, -1, 'sit', { px: { expr: 'closed' } }), C('werner', 470, null, manS, 1, K([0, 'kneel', ex('sad')], [0.5, 'kneelHold', ex('sad')]))], focus: [1], zoom: 1.05 });
S('e com o próprio corpo', 'snowNight', { so: { storm: true }, cast: [C('victorBoy', 600, null, kidS, -1, 'sit', { px: { expr: 'closed' } }), C('werner', 520, null, manS, 1, K([0, 'kneelHold', { lean: 0.35, head: 0.45, expr: 'closed', hN: [0.22, 0.16], hF: [0.25, 0.12] }]))], zoom: 1.35, move: 'in',
  fx: (J) => { ctx.fillStyle = 'rgba(255,255,255,0.5)'; ell(J[1].neck[0], J[1].neck[1] - 10, 120, 22); ctx.fill(); } });
S('Quando amanhece', 'snowDawn', { cast: [C('werner', 1060, null, 700, -1, 'stand', { rotate: LIE, dy: -50, px: { expr: 'dead' } }), C('victorBoy', 260, null, kidS, 1, K([0, 'sit', ex('closed')], [0.6, 'sit', ex('neutral')], [1.0, 'stand', ex('shock')]))], focus: [1], zoom: 0.75, tr: 'dark',
  ui: () => sticker('AINDA RESPIRA', 640, 330, { at: 0.9, bg: '#ffe0b0' }) });
S('Ele, não.', 'snowDawn', { cast: [C('werner', 1060, null, 700, -1, 'stand', { rotate: LIE, dy: -50, px: { expr: 'dead' } }), C('victorBoy', 260, null, kidS, 1, K([0, 'kneel', ex('sad')], [0.4, 'grieve', { hip: [0.02, 0.24], expr: 'sad' }]))], focus: [1], zoom: 1.2, move: 'in', post: { grade: true, top: '#4a4a6a', vig: 0.75 } });
S('Nesse dia, você jura', 'snowDawn', { so: { castle: true }, cast: [C('victorBoy', 540, null, kidS, 1, K([0, 'stand', ex('sad')], [0.5, 'proud', ex('angry')], [1.4, 'fistsUp', ex('shout')]))], zoom: 0.9, move: 'in', tr: 'flash',
  ui: () => sticker('JURA', 640, 330, { at: 0.6, bg: '#d8241e', fg: '#fff' }) });
S('se vingar do barão', 'castleNight', { cast: [C('baron', 540, null, 930, 1, K([0, 'proud', ex('smirk')]))], zoom: 1.2, punch: 0.1, ui: () => sticker('VINGANÇA', 640, 330, { at: 0.15, bg: '#111', fg: '#ff4a3a' }) });
S('e tirar a sua mãe do inferno', 'hell', { cast: [C('victorBoy', 360, null, kidS, 1, K([0, 'stand', ex('determined')], [0.5, 'reach', ex('determined')]))], cam: { x: 520, y: 1250, z: 0.82 },
  fx: () => { const x = 800, y = 1150; ctx.strokeStyle = '#1a0a08'; ctx.lineWidth = 12; ctx.strokeRect(x - 120, y - 220, 240, 340); for (let k = 1; k < 6; k++) { ctx.beginPath(); ctx.moveTo(x - 120 + k * 40, y - 220); ctx.lineTo(x - 120 + k * 40, y + 120); ctx.stroke(); } soul(x, y - 60, 560, 1); } });
// ---------- youth ----------
S('Nas coisas dela', 'wagon', { cast: [C('victorTeen', 540, null, teenS, 1, K([0, 'kneel', ex('neutral')], [0.6, 'hold', { hip: [0.02, 0.1], expr: 'shock' }]), { hold: (J) => after(0.6) && bookIn(J, 'N', 1, '#c080ff') })], zoom: 1.1,
  pre: () => { mat([[380, 1760], [700, 1760], [700, 1620], [380, 1620]], '#5a3a22', 'leather', { lw: 3 }); glow(540, 1620, 260, '#c080ff', 0.5 * clamp(ST / 0.5)); } });
S('E descobre que também', 'campNight', { cast: [C('victorTeen', 470, null, teenS, 1, K([0, 'think', ex('neutral')], [0.8, 'pointUp', ex('happy')]))], zoom: 1.0,
  fx: () => { gear(720, 1340, 60, '#c8a86a', T * 2); gear(800, 1290, 36, '#c8a86a', -T * 3); }, ui: () => sticker('GÊNIO', 640, 330, { at: 0.8 }) });
S('constrói robôs', 'campNight', { cast: [C('victorTeen', 360, null, teenS, 1, K([0, 'stand', ex('smile')], [0.3, 'point', ex('happy')]))], focus: [0], cam: { x: 560, y: 1360, z: 0.85 },
  fx: () => { robotMini(640 + ST * 60, 1700, 0.9, '#7affb0', 1); robotMini(820 + ST * 60, 1720, 0.8, '#7affb0', 2); } });
S('pra enganar os guardas', 'campNight', { cast: [C('guard', 380, null, manS, 1, K([0, 'run1', ex('shock')], [0.2, 'run2'], [0.4, 'run1'], [0.6, 'run2'], [0.8, 'run1'], [1.0, 'run2'], [1.2, 'run1'])), C('guard', 640, null, manS, -1, K([0, 'shrug', ex('shock')]))], focus: [0, 1], move: 'right',
  fx: () => { robotMini(900 - ST * 200, 1720, 0.8, '#ff5a3a', 3); }, ui: () => sticker('ENGANADOS!', 640, 330, { at: 0.6 }) });
S('Os seus inventos vão', 'camp', { tag: 'JOVEM', cast: [C('villager', 260, null, manS, 1, K([0, 'fistsUp', ex('happy')])), C('victorTeen', 540, null, teenS, 1, K([0, 'proud', ex('smile')])), C('villagerW', 800, null, 860, -1, K([0, 'armsOpen', ex('happy')]))], focus: [1], zoom: 0.85, tr: 'whip',
  fx: () => robotMini(700, 1760, 0.6, '#7affb0', 5) });
S('que uma universidade', 'worldMap', { cam: { x: 460, y: 760, z: 1.3 }, cam2: { x: 420, y: 760, z: 1.45 }, spot: false, ui: () => { sticker('NOVA YORK', 640, 420, { at: 1.2, bg: '#2456b8', fg: '#fff' }); } });
S('te dá uma bolsa', 'camp', { cast: [C('victorTeen', 540, null, teenS, 1, K([0, 'stand', ex('shock')], [0.3, 'hold', ex('happy')]), { holdFront: (J) => paperIn(J, 'F') })], zoom: 1.4, ui: () => sticker('BOLSA DE ESTUDOS', 640, 330, { at: 0.3 }) });
S('E você vai embora', 'camp', { so: { fire: false }, cast: [C('victorTeen', 620, null, teenS, 1, K([0, 'walk1'], [0.4, 'walk2'], [0.8, 'walk1'], [1.2, 'walk2']), { px: { hN: [0.0, 0.3] }, hold: (J) => suitcase(J) })], move: 'right' });
S('deixando pra trás a garota', 'camp', { so: { fire: false }, cast: [C('valeria', 540, null, 860, -1, K([0, 'stand', ex('sad')], [0.3, 'wave', ex('sad')]))], zoom: 0.95, move: 'in' });
S('Valéria.', 'camp', { so: { fire: false }, cast: [C('valeria', 540, null, 860, -1, K([0, 'grieve', ex('sad')]))], zoom: 1.5, move: 'in',
  ui: () => { sticker('VALÉRIA', 640, 330, { at: 0.1, bg: '#a8323a', fg: '#fff' }); sticker('GUARDA ESSE NOME', 640, 450, { at: 0.75, fs: 50 }); } });
