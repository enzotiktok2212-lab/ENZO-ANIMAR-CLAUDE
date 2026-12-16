// ===================== SHOTS 2: student, doctor, king (74–137 s) =====================
S('Lá, um aluno brilhante', 'campus', { tag: 'ESTUDANTE', cast: [C('reedYoung', 540, null, manS, -1, K([0, 'walk1', ex('smile')], [0.4, 'walk2'], [0.8, 'stand', ex('happy')], [1.0, 'wave', ex('happy')]))], tr: 'whip', zoom: 0.95,
  ui: () => sticker('BRILHANTE', 640, 330, { at: 0.8 }) });
S('Reed Richards', 'dorm', { cast: [C('reedYoung', 540, null, manS, -1, K([0, 'stand', ex('smile')], [0.2, 'reach', ex('happy')]))], zoom: 1.3, ui: () => sticker('REED RICHARDS', 640, 330, { at: 0.1, bg: '#2456b8', fg: '#fff' }) });
S('o quarto com você', 'dorm', { cast: [C('victorStudent', 330, null, manS, 1, K([0, 'stand', ex('neutral')])), C('reedYoung', 720, null, manS, -1, K([0, 'armsOpen', ex('happy')], [0.6, 'point', ex('smile')]))], move: 'left' });
S('Você recusa.', 'dorm', { cast: [C('victorStudent', 540, null, manS, 1, K([0, 'stand', ex('angry')], [0.2, 'cross', ex('angry')]))], zoom: 1.35, punch: 0.15,
  ui: () => sticker('NÃO!', 640, 330, { at: 0.2, bg: '#d8241e', fg: '#fff' }) });
S('Porque tem um plano secreto', 'dorm', { cast: [C('victorStudent', 540, null, manS, 1, K([0, 'write', ex('determined')]))], zoom: 1.1, post: { vig: 0.8 },
  fx: () => { ctx.fillStyle = '#2a4a8a'; P([[700, 1180], [1000, 1150], [1010, 1300], [690, 1320]]); ctx.fill(); ctx.strokeStyle = '#bfe0ff'; ctx.lineWidth = 3; ell(850, 1240, 50, 40); ctx.stroke(); ctx.beginPath(); ctx.moveTo(760, 1290); ctx.lineTo(940, 1170); ctx.stroke(); },
  ui: () => sticker('PLANO SECRETO', 640, 330, { at: 0.5, bg: '#111', fg: '#7affb0' }) });
S('uma máquina pra falar', 'lab', { so: { on: 0.4 }, cast: [C('victorLab', 300, null, manS, 1, K([0, 'reach', ex('determined')], [0.6, 'reach', { hF: [0.3, 0.12], expr: 'determined' }]))], cam: { x: 560, y: 1200, z: 0.82 }, tr: 'flash',
  pre: () => lever(520, 1720, 1.2, clamp((ST - 0.4) / 0.6)) });
S('com a alma da sua mãe', 'lab', { cam: { x: 700, y: 900, z: 1.25 }, cam2: { x: 700, y: 900, z: 1.5 }, spot: false,
  fx: () => { soul(700, 920, 520, 0.5 + 0.3 * Math.sin(T * 6), '#d0ffe0'); }, ui: () => sticker('MÃE?', 640, 330, { at: 0.4, bg: '#c080ff', fg: '#fff' }) });
S('O Reed vê um erro', 'classroom', { cast: [C('reedYoung', 820, null, manS, -1, K([0, 'stand', ex('worry')], [0.3, 'pointUp', { hF: [0.02, -0.25], expr: 'worry' }]))], cam: { x: 540, y: 940, z: 0.95 }, so: { circleAt: 0.5 } });
S('e te avisa', 'classroom', { cast: [C('victorStudent', 330, null, manS, 1, K([0, 'cross', ex('angry')])), C('reedYoung', 730, null, manS, -1, K([0, 'shrug', ex('worry')], [0.5, 'reach', ex('worry')]))] });
S('Você não escuta.', 'lab', { so: { on: 0.8 }, cast: [C('victorLab', 400, null, manS, 1, K([0, 'stand', ex('angry')], [0.3, 'reach', { hF: [0.3, 0.12], expr: 'determined' }]))], zoom: 1.2, pre: () => lever(600, 1720, 1.2, 1) });
S('A máquina explode', 'lab', { so: { on: 1 }, cast: [C('victorLab', 350, null, manS, 1, K([0, 'reach'], [0.15, 'fall', ex('shock')]))], cam: { x: 560, y: 1150, z: 0.82 }, tr: 'flash', shake: 1.5, shakeAt: 0.1,
  fx: () => { burst(700, 900, 520, clamp(ST / 1.0), '#ffffff', '#3aff8a'); burst(700, 900, 320, clamp((ST - 0.25) / 0.9), '#fff0c0', '#ff7a1a', 9); }, ui: () => sticker('BOOM!', 640, 330, { at: 0.1, bg: '#ff7a1a', fg: '#fff' }) });
S('marca o seu rosto', 'lab', { so: { on: 0.35 }, cast: [C('victorScar', 540, null, manS, 1, K([0, 'mask', ex('shout')], [0.7, 'stand', { expr: 'angry', hN: [0.1, -0.2] }]))], zoom: 1.6, move: 'in', post: { vig: 0.8 },
  fx: () => { smokeColumn(500, 1400, 900, '50,50,50', 0.5, 4); particles('embers', 30, 4); } });
S('e a universidade te expulsa', 'campus', { cast: [C('dean', 720, null, 880, -1, K([0, 'stand', ex('angry')], [0.2, 'point', ex('angry')])), C('victorScar', 330, null, manS, 1, K([0, 'stand', ex('angry')], [0.6, 'walk1', ex('angry')], [1.0, 'walk2']), { hold: (J) => suitcase(J) })], focus: [0, 1],
  ui: () => stamp('EXPULSO', 640, 420, 0.5) });
S('Você nunca termina', 'campus', { cast: [C('victorScar', 540, null, manS, 1, K([0, 'stand', ex('angry')], [0.5, 'hold', ex('angry')]), { holdFront: (J) => paperIn(J, 'F') })], zoom: 1.2,
  ui: () => { sticker('DIPLOMA', 640, 330, { at: 0.3, strike: 0.9, bg: '#f2ead8' }); } });
S('mas, desde então', 'corridor', { tag: 'DOUTOR', cam: { x: 540, y: 600, z: 1.3 }, cam2: { x: 540, y: 520, z: 1.6 }, tr: 'whip' });
S('manda todo mundo', 'corridor', { cast: [C('student', 260, null, 820, 1, K([0, 'kneel', ex('shock')])), C('victorScar', 640, null, manS, -1, K([0, 'proud', ex('smirk')], [0.5, 'point', ex('angry')]))], focus: [1], zoom: 0.95 });
S('te chamar de Doutor', 'corridor', { cast: [C('victorScar', 540, null, manS, 1, K([0, 'proud', ex('smirk')]))], zoom: 1.3, punch: 0.6, ui: () => sticker('DOUTOR', 640, 330, { at: 0.6, bg: '#c9a13a', fg: '#1a1208', fs: 74 }) });
S('Você roda o mundo', 'tibet', { cast: [C('victorWander', 540, null, 600, 1, K([0, 'walk1', { lean: 0.25 }], [0.4, 'walk2', { lean: 0.25 }], [0.8, 'walk1', { lean: 0.3 }], [1.2, 'walk2', { lean: 0.35 }]))], cam: { x: 540, y: 1300, z: 0.85 }, move: 'right', tr: 'whip' });
S('até desmaiar', 'tibet', { cast: [C('victorWander', 540, null, manS, 1, K([0, 'walk1', { lean: 0.35, expr: 'tired' }], [0.4, 'kneel', ex('tired')], [0.9, 'slump', ex('closed')]))], zoom: 1.0, shake: 0.5, shakeAt: 0.9,
  ui: () => sticker('TIBETE', 640, 330, { at: 0.2, bg: '#c86a1a', fg: '#fff' }) });
S('onde uns monges', 'tibet', { cast: [C('victorWander', 540, null, manS, 1, 'slump', { px: { expr: 'closed' } }), C('monk', 300, null, 860, 1, K([0, 'walk1'], [0.4, 'reach', ex('worry')])), C('monk', 790, null, 840, -1, K([0, 'stand'], [0.3, 'reach', ex('worry')]))] });
S('Ali você forja', 'forge', { cast: [C('victorWander', 420, null, manS, 1, K([0, 'hammer', ex('determined')], [0.22, 'cast', { hF: [0.24, 0.08], expr: 'shout' }], [0.44, 'hammer', ex('determined')], [0.66, 'cast', { hF: [0.24, 0.08], expr: 'shout' }], [0.88, 'hammer'], [1.1, 'cast', { hF: [0.24, 0.08] }], [1.32, 'hammer'], [1.54, 'cast', { hF: [0.24, 0.08] }]), { hold: (J) => hammerIn(J) })], zoom: 0.95,
  fx: () => { hotPlate(470, 1325, 900, 1); const hit = (ST % 0.44) < 0.1; if (hit) { particles('sparks', 40, Math.floor(ST * 10), { c: '#ffcf4a', speed: 3 }); glow(470, 1325, 260, '#ffcf4a', 0.8); } }, ui: () => sticker('ARMADURA DE FERRO', 640, 330, { at: 0.3 }) });
S('E coloca a máscara', 'forge', { cast: [C('victorScar', 540, null, manS, 1, K([0, 'hold', ex('determined')], [0.6, 'mask', ex('determined')]), { holdFront: (J) => { const h = mix2(hand(J, 'N'), hand(J, 'F'), 0.5); hotPlate(h[0], h[1] - 20, 900, 1); } })], zoom: 1.35, move: 'in' });
S('em brasa', 'forge', { cast: [C('doom', 540, null, doomS, 1, K([0, 'mask']), { o: { hot: 1, eyes: 0 } })], zoom: 1.9, move: 'in', shake: 1.2, shakeAt: 0.05, tr: 'flash',
  fx: () => { smokeColumn(700, 1300, 500, '200,200,210', 0.25, 3); }, ui: () => sticker('EM BRASA', 640, 330, { at: 0.1, bg: '#ff5a1a', fg: '#fff' }) });
S('O seu rosto fica destruído', 'forge', { cast: [C('doom', 540, null, doomS, 1, K([0, 'stand'], [0.9, 'proud']), { o: { eyes: 1 } })], zoom: 1.05, move: 'out', moveK: 1.5,
  fx: (J) => { if (ST < 1) smokeColumn(540, 1400, 900, '60,60,60', 0.5 * (1 - ST), 5); aura(J[0], '#7affb0', clamp((ST - 1) / 0.6)); }, ui: () => sticker('PARA SEMPRE', 640, 330, { at: 1.0, bg: '#111', fg: '#fff' }) });
// ---------- king ----------
S('Com essa armadura', 'castleNight', { tag: 'REI', cast: [C('doom', 540, null, doomS, 1, K([0, 'walk1'], [0.45, 'walk2'], [0.9, 'walk1'], [1.35, 'walk2'], [1.8, 'walk1']), { o: { eyes: 1 } })], move: 'in', tr: 'flash', ui: () => sticker('DE VOLTA', 640, 330, { at: 0.4, bg: '#2f7a3c', fg: '#fff' }) });
S('derruba o barão', 'throne', { cast: [C('doom', 330, null, doomS, 1, K([0, 'stand'], [0.25, 'cast']), { o: { eyes: 1 } }), C('baron', 760, null, 930, -1, K([0, 'shield', ex('shock')], [0.5, 'fall', ex('shout')]))], so: { throne: false }, shake: 1, shakeAt: 0.4,
  fx: (J) => { if (J[0] && J[1]) zap(J[0], 'F', [J[1].chest[0], J[1].chest[1]], '#7affb0', 0.3, 9, 3); } });
S('e senta no trono dele', 'throne', { cast: [C('doom', 540, null, doomS, 1, K([0, 'stand'], [0.4, 'throne']), { dy: -60, o: { eyes: 1 } })], zoom: 0.9, move: 'in', pre: () => throneChair(540, 1580, 1.25),
  ui: () => sticker('REI DA LATVÉRIA', 640, 330, { at: 0.6, bg: '#c9a13a', fg: '#1a1208' }) });
S('No seu reino', 'town', { cast: [C('villager', 300, null, manS, 1, K([0, 'fistsUp', ex('happy')])), C('villageKid', 540, null, kidS, 1, K([0, 'run1', ex('happy')], [0.3, 'run2'], [0.6, 'run1'], [0.9, 'run2'], [1.2, 'run1'])), C('villagerW', 780, null, 860, -1, K([0, 'armsOpen', ex('happy')]))], focus: [0, 2], move: 'right',
  ui: () => sticker('FOME', 640, 330, { at: 0.3, strike: 0.8, bg: '#f2ead8' }) });
S('nem crime', 'town', { cast: [C('guard', 540, null, manS, 1, K([0, 'walk1'], [0.4, 'walk2'], [0.8, 'walk1']))], zoom: 1.0, ui: () => sticker('CRIME', 640, 330, { at: 0.1, strike: 0.4, bg: '#f2ead8' }) });
S('mas também ninguém', 'town', { cast: [C('villager', 400, null, manS, 1, K([0, 'stand', ex('worry')], [0.4, 'reach', { hF: [0.18, -0.12], expr: 'worry' }])), C('villagerW', 650, null, 860, -1, K([0, 'stand', ex('worry')]))], zoom: 1.0, post: { top: '#2a4a3a' } });
S('de falar mal do rei', 'town', { cast: [C('villager', 540, null, manS, 1, K([0, 'grieve', ex('shock')]))], zoom: 1.4, punch: 0.2, ui: () => sticker('SHHH…', 640, 330, { at: 0.2, bg: '#111', fg: '#fff' }) });
S('Enquanto isso, o Reed', 'nyc', { cam: { x: 600, y: 820, z: 0.9 }, cam2: { x: 680, y: 620, z: 1.05 }, tr: 'whip', ui: () => sticker('NOVA YORK', 640, 330, { at: 0.4, bg: '#2456b8', fg: '#fff' }) });
S('o Quarteto Fantástico', 'nyc', { cast: [C('johnny', 220, null, 850, 1, K([0, 'fistsUp', ex('happy')])), C('reed', 430, null, 900, 1, K([0, 'proud', ex('smile')])), C('sue', 650, null, 860, -1, K([0, 'stand', ex('smile')], [0.3, 'wave', ex('smile')])), C('thing', 870, null, 980, -1, K([0, 'cross', ex('determined')]))], punch: 0.1,
  fx: (J) => { if (J[0]) { const h = hand(J[0], 'F'); flame(h[0], h[1], 1.2, 5); } }, ui: () => sticker('QUARTETO FANTÁSTICO', 640, 330, { at: 0.2, bg: '#2456b8', fg: '#fff', fs: 54 }) });
S('E você culpa ele', 'throne', { cast: [C('doom', 540, null, doomS, 1, K([0, 'stand'], [0.4, 'point']), { o: { eyes: 1 } })], zoom: 1.3, move: 'in',
  fx: (J) => { aura(J[0], '#7affb0', 0.8); }, ui: () => sticker('CULPA DELE!', 640, 330, { at: 0.5, bg: '#d8241e', fg: '#fff' }) });
S('Todo ano, na noite', 'castleNight', { cast: [C('doom', 540, null, doomS, 1, K([0, 'walk1'], [0.45, 'walk2'], [0.9, 'stand'], [1.2, 'castUp']), { o: { eyes: 1 } })], zoom: 0.85,
  fx: () => { const u = clamp(ST / 1.4); glow(540, 1200, 500 * u, '#ff5a1a', 0.6); sigil(540, 1700, 380 * u, '#ff5a1a', 1, 0.3, T * 2); }, ui: () => sticker('NOITE DE SÃO JOÃO', 640, 330, { at: 0.3, fs: 54 }) });
S('você desce ao inferno', 'hell', { cast: [C('doom', 540, null, doomS, 1, K([0, 'kneel'], [0.5, 'stand']), { o: { eyes: 1 } })], tr: 'flash', shake: 0.8, move: 'out', fx: () => burst(540, 1650, 300, clamp(ST / 0.6), '#ffcf4a', '#ff5a1a') });
S('pra lutar pela alma', 'hell', { cast: [C('doom', 330, null, doomS, 1, K([0, 'cast']), { o: { eyes: 1 } }), C('mephisto', 770, null, 1000, -1, K([0, 'cast', ex('angry')]))], shake: 0.6,
  fx: (J) => { if (J[0] && J[1]) { const a = hand(J[0], 'F'), b = hand(J[1], 'F'), m = mix2(a, b, 0.5 + 0.1 * Math.sin(T * 6)); bolt(a, m, '#7affb0', 9, 2); bolt(b, m, '#ff5a1a', 9, 5); burst(m[0], m[1], 160, (ST * 2) % 1, '#ffffff', '#ffcf4a', Math.floor(ST * 2)); } }, ui: () => sticker('DUELO', 640, 330, { at: 0.3, bg: '#ff5a1a', fg: '#fff' }) });
S('Até que um dia', 'hell', { cast: [C('strange', 260, null, 900, 1, K([0, 'cast', ex('determined')])), C('doom', 520, null, doomS, 1, K([0, 'cast']), { o: { eyes: 1 } }), C('mephisto', 850, null, 1000, -1, K([0, 'shield', ex('shock')], [1.2, 'fall', ex('shout')]))], focus: [0, 1, 2], shake: 1, shakeAt: 1.2,
  fx: (J) => { if (J[2]) { zap(J[0], 'F', J[2].chest, '#ffcf4a', 0.3, 8, 7); zap(J[1], 'F', J[2].chest, '#7affb0', 0.4, 8, 8); sigil(J[0].hip[0], J[0].hip[1] - 350, 120, '#ffcf4a', 1, 1, T * 2); } }, ui: () => sticker('DOUTOR ESTRANHO', 640, 330, { at: 0.5, bg: '#b0201e', fg: '#fff' }) });
S('finalmente liberta ela', 'hell', { cast: [C('doom', 420, null, doomS, 1, K([0, 'reach']), { o: { eyes: 0.5 } })], cam: { x: 580, y: 1150, z: 0.85 },
  fx: () => { soul(720, 1250 - ST * 320, 640, 1, '#fff4d0'); shaft(720, -200, 200, 720, 1500, 500, '#fff4d0', 0.25); }, ui: () => sticker('LIVRE', 640, 330, { at: 0.6, bg: '#fff4d0' }) });
