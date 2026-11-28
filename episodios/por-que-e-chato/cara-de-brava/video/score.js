// THE SCORE — single source of truth: voice word times, every shot, transition, overlay and sound event.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const WD = node ? require('./words.js') : globalThis.WORDS;
  const { m, makeClock } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = false;
  const clock = makeClock({ bpm: 96, offset: 0 });
  const { T, BEAT } = clock;
  const DURATION = +(WD.duration + 1.0).toFixed(3); // a short hold on the last image after the punchline

  const words = WD.words; // {w, line, t, end}
  const lines = WD.lines.map((text, i) => { const ws = words.filter((w) => w.line === i); return { i, text, t: ws[0].t, end: ws[ws.length - 1].end, words: ws }; });
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
  const cue = (li, w) => { if (w == null) return lines[li].t; const k = norm(w); const f = lines[li].words.find((x) => norm(x.w).includes(k)); if (!f) throw new Error(`cue "${w}" not in line ${li}`); return f.t; };

  // ---------- this episode: "Por que é chato ter cara de brava" (series "Por que é chato…") ----------
  const COUNTRY = { flag: 'br', label: 'BRASIL', geo: 'Brazil', neighbours: [] }; // only the Brazil moment uses a flag
  const HK = {};
  const spinLon = () => 0;

  // ---------- shot list ----------
  // s(line, cueWord, scene, params). params: act, f:[x,y] focus, z zoom, ov:[overlays], trans
  const RAW = [];
  const s = (l, w, scene, p = {}) => RAW.push({ l, w, scene, p });
  const card = (at, big, desc, src, o = {}) => Object.assign({ k: 'card', at, big, desc, src }, o);
  const tag = (at, text, o = {}) => Object.assign({ k: 'tag', at, text }, o);
  const big = (at, lines, style = 'gold', o = {}) => Object.assign({ k: 'big', at, lines, style }, o);
  const age = (at, text) => ({ k: 'label', at, text });
  const say = (at, text, o = {}) => Object.assign({ k: 'say', at, text }, o);

  // hook (no subtitles: the title says it)
  s(0, null, 'living', { act: 'title', f: [540, 1000], z: 1.0, start: 0, ov: [{ k: 'hook', at: null }] });
  s(0, 'sem', 'living', { act: 'title', f: [540, 930], z: 1.18, ov: [tag('sem', 'SEM ESTAR BRAVA', { y: 640, bg: '#FFD23F' })] });
  // 5 years old: the puppy
  s(1, null, 'living', { act: 'puppy', f: [500, 920], z: 1.08, ov: [age('5', '5 anos')] });
  s(1, 'cachorrinho', 'living', { act: 'dog', f: [600, 1040], z: 1.05 });
  s(2, null, 'living', { act: 'puppy', f: [560, 880], z: 1.5, ov: [big('Melhor', ['MELHOR DIA', 'DA SUA VIDA'], 'happy')] });
  s(3, null, 'living', { act: 'mom', talk: false, f: [520, 900], z: 1.4 });
  s(3, 'Tá', 'living', { act: 'mom', f: [520, 860], z: 1.6, ov: [say('Tá', 'Tá brava comigo, filha?')] });
  s(4, null, 'living', { act: 'face', f: [540, 930], z: 1.45, ov: [tag('feliz', 'CARA FELIZ', { y: 560, bg: '#FFD23F' })] });
  // 8: fractions
  s(5, null, 'classroom', { act: 'love', f: [540, 960], z: 1.2, ov: [age('8', '8 anos')] });
  s(5, 'fração', 'classroom', { act: 'board', f: [540, 640], z: 1.0 });
  s(6, null, 'classroom', { act: 'teacher', f: [540, 900], z: 1.5 });
  s(6, 'Algum', 'classroom', { act: 'teacher', talk: true, f: [540, 850], z: 1.65, ov: [say('Algum', 'Algum problema?')] });
  s(7, null, 'classroom', { act: 'note', f: [540, 1000], z: 1.4, ov: [{ k: 'note', at: 'Bilhete' }] });
  // 11: picture day
  s(8, null, 'photo', { act: 'wide', f: [600, 960], z: 1.0, ov: [age('11', '11 anos')] });
  s(8, 'foto', 'photo', { act: 'pose', f: [540, 900], z: 1.3 });
  s(9, null, 'photo', { act: 'pose', f: [540, 860], z: 1.75, ov: [tag('capricha', 'CAPRICHOU', { y: 520, bg: '#FFD23F' })] });
  s(10, null, 'photo', { act: 'lower', f: [540, 930], z: 1.45 });
  s(10, 'Vamos', 'photo', { act: 'lower', talk: true, f: [540, 880], z: 1.65, ov: [say('Vamos', 'Vamos fazer uma neutra?')] });
  // 14: new school, alone
  s(11, null, 'recess', { act: 'alone', f: [540, 1020], z: 1.0, ov: [age('14', '14 anos')] });
  s(12, null, 'recess', { act: 'alone', f: [540, 1000], z: 1.45, ov: [tag('recreio', 'RECREIO', { y: 520, bg: '#FF6B5A' })] });
  s(12, 'Por', 'recess', { act: 'alone', f: [540, 1030], z: 1.1, ov: [{ k: 'cal', at: 'mês' }] });
  s(13, null, 'recess', { act: 'friend', f: [540, 1000], z: 1.2 });
  s(13, 'Eu', 'recess', { act: 'friend', solo: true, talk: true, f: [700, 980], z: 1.65, ov: [say('Eu', 'Eu morria de medo de você.')] });
  s(14, null, 'recess', { act: 'ask', f: [700, 980], z: 1.65, talk: true, ov: [say('Tá', 'Tá brava comigo?')] });
  // the comment call
  s(15, null, 'squad', { act: 'squad', f: [540, 980], z: 1.0 });
  s(15, 'comenta', 'squad', { act: 'squad', f: [540, 930], z: 1.18, ov: [{ k: 'comment', at: 'comenta' }] });
  // 17: ice-cream shop
  s(16, null, 'shop', { act: 'wide', f: [540, 930], z: 1.0, ov: [age('17', '17 anos')] });
  s(16, 'sorveteria', 'shop', { act: 'wide', f: [540, 860], z: 1.5, ov: [tag('sorveteria', 'SORVETERIA', { y: 520, bg: '#FFC1DA' })] });
  s(17, null, 'shop', { act: 'wide', f: [540, 840], z: 1.85 });
  s(17, 'cliente', 'shop', { act: 'customer', talk: true, f: [560, 1000], z: 1.3, ov: [say('cliente', 'Chama o gerente!')] });
  s(18, null, 'shop', { act: 'manager', f: [540, 900], z: 1.4 });
  s(18, 'Sorri', 'shop', { act: 'manager', talk: true, f: [540, 860], z: 1.65, ov: [say('Sorri', 'Sorri mais!')] });
  s(19, null, 'shop', { act: 'smile', f: [540, 880], z: 1.55 });
  s(20, null, 'shop', { act: 'cry', f: [520, 1060], z: 1.25 });
  // 26: the wedding
  s(21, null, 'wedding', { act: 'wide', f: [560, 930], z: 1.0, ov: [age('26', '26 anos')] });
  s(22, null, 'wedding', { act: 'priest', talk: true, f: [540, 880], z: 1.55, ov: [say('alguém', 'Alguém se opõe?')] });
  s(23, null, 'wedding', { act: 'turn', f: [540, 1060], z: 1.0 });
  s(23, 'inteira', 'wedding', { act: 'turn', f: [540, 1180], z: 1.25 });
  s(24, null, 'wedding', { act: 'bride', talk: true, f: [540, 880], z: 1.6, ov: [say('Tá', 'Tá brava comigo?')] });
  // the research
  s(25, null, 'night', { act: 'search', f: [540, 930], z: 1.35 });
  s(25, 'pesquisa', 'night', { act: 'screen', f: [540, 930], z: 1.0 });
  s(26, null, 'night', { act: 'screen', f: [540, 830], z: 0.9, ov: [card('décimo', '0,1 s', 'para julgar um rosto', 'Willis & Todorov, Psychological Science, 2006', { riser: true })] });
  s(27, null, 'face', { act: 'face', circle: true, f: [540, 930], z: 1.9 });
  s(27, 'raiva', 'face', { act: 'face', f: [540, 930], z: 1.5, ov: [card('raiva', '= RAIVA', 'sobrancelha baixa, em repouso', 'Said, Sebe & Todorov, Emotion, 2009', { riser: true, color: '#E8473E' })] });
  s(28, null, 'night', { act: 'scan', f: [540, 980], z: 1.0 });
  // Brazil
  s(29, null, 'brazil', { act: 'alone', f: [540, 930], z: 1.3, ov: [tag('Brasil', 'NO BRASIL', { flag: 'br', y: 470 })] });
  s(29, 'cara', 'brazil', { act: 'alone', f: [540, 900], z: 1.45, ov: [big('cara', ['CARA DE', 'POUCOS AMIGOS'], 'gold')] });
  s(30, null, 'brazil', { act: 'many', f: [540, 970], z: 1.0, ov: [big('vários', ['VÁRIOS!'], 'happy')] });
  // the share call
  s(31, null, 'share', { act: 'phone', f: [540, 960], z: 1.0 });
  s(32, null, 'share', { act: 'swear', f: [540, 900], z: 1.45, ov: [tag('brava', 'ELA NÃO TÁ BRAVA', { y: 520, bg: '#FFD23F' })] });
  s(32, 'Juro', 'share', { act: 'swear', juro: true, f: [540, 870], z: 1.6, ov: [tag('Juro', 'JURO', { y: 520, bg: '#FFD23F' })] });
  // 35: your daughter
  s(33, null, 'hosp', { act: 'born', f: [540, 930], z: 1.3, ov: [age('35', '35 anos')] });
  s(34, null, 'hosp', { act: 'baby', openT: 'olhos', f: [540, 960], z: 1.0 });
  s(35, null, 'hosp', { act: 'furious', f: [540, 960], z: 1.0, ov: [big('Furiosa', ['FURIOSA'], 'gold')] });
  s(36, null, 'hosp', { act: 'both', f: [540, 880], z: 1.75, ov: [tag('cara', 'A SUA CARA', { y: 520, bg: '#FFD23F' })] });
  s(37, null, 'hosp', { act: 'grandma', f: [560, 900], z: 1.4 });
  s(37, 'Tá', 'hosp', { act: 'grandma', talk: true, f: [580, 880], z: 1.6, ov: [say('Tá', 'Tá brava comigo, meu amor?')] });
  s(38, null, 'hosp', { act: 'final', talk: true, f: [600, 900], z: 1.35, ov: [say('Mãe', 'Mãe… essa é a cara feliz dela.')] });
  s(38, 'feliz', 'hosp', { act: 'final', f: [560, 880], z: 1.65, ov: [tag('feliz', 'CARA FELIZ', { y: 520, bg: '#FFD23F' })] });

  // ---------- resolve times, split long shots, choose camera + transitions ----------
  const PRE = 0.1; // cut slightly before the word
  let shots = RAW.map((r) => ({ ...r, t0: r.p.start != null ? r.p.start : Math.max(0, cue(r.l, r.w) - PRE) }));
  shots.sort((a, b) => a.t0 - b.t0);
  shots.forEach((sh, i) => { sh.t1 = i + 1 < shots.length ? shots[i + 1].t0 : DURATION; });
  // overlay times
  shots.forEach((sh) => { (sh.p.ov || []).forEach((o) => { o.t = o.at ? cue(sh.l, o.at) : sh.t0 + 0.15; }); if (sh.p.markAt) sh.p.markT = cue(sh.l, sh.p.markAt); if (typeof sh.p.openT === 'string') sh.p.openT = cue(sh.l, sh.p.openT); if (sh.p.stampAt) sh.p.stampT = cue(sh.l, sh.p.stampAt); });
  const keyOf = (sh) => [sh.scene, sh.p.act || '', sh.p.mode || '', sh.p.night ? 'n' : '', sh.p.red ? 'r' : ''].join('|');
  // split shots longer than MAXD into sub-shots (new framing each)
  const MAXD = 1.28;
  const out = [];
  for (const sh of shots) {
    const d = sh.t1 - sh.t0;
    const noSplit = sh.p.act === 'title' && !sh.w;
    const n = noSplit ? 1 : Math.max(1, Math.ceil(d / MAXD));
    for (let k = 0; k < n; k++) out.push({ ...sh, t0: sh.t0 + (d * k) / n, t1: sh.t0 + (d * (k + 1)) / n, sub: k, nsub: n, key: keyOf(sh), parentT0: sh.t0 });
  }
  shots = out;
  // runs of the same key share overlays (they stay until the scene changes)
  let run = 0;
  shots.forEach((sh, i) => { if (i && sh.key !== shots[i - 1].key) run++; sh.run = run; });
  const runEnd = {}; shots.forEach((sh) => { runEnd[sh.run] = sh.t1; });
  const runOv = {}; shots.forEach((sh) => { if (sh.sub === 0) (runOv[sh.run] = runOv[sh.run] || []).push(...(sh.p.ov || [])); });
  Object.values(runOv).forEach((list) => { list.sort((a, b) => a.t - b.t); list.forEach((o, i) => { const nx = list.slice(i + 1).find((q) => q.k !== 'icon' && !q.y2); o.until = o.k === 'icon' || (nx && nx.y2) ? 1e9 : nx ? nx.t - 0.05 : 1e9; }); });
  shots.forEach((sh) => { sh.runEnd = runEnd[sh.run]; sh.ovs = runOv[sh.run]; });
  // camera moves (never the same twice in a row) and transitions (rotate through 8)
  const MOVES = ['punch', 'slowIn', 'panL', 'dutch', 'fastOut', 'crane', 'slowOut', 'persp', 'panR', 'whip'];
  const TRANS = ['whip', 'iris', 'push', 'slideUp', 'spin', 'flash', 'slide', 'bounce'];
  let mi = 0, ti = 0;
  const FRAMES = [[1, 0, 0], [1.16, 0, -40], [0.9, 0, 20], [1.1, 40, -20], [1.22, -30, -50], [0.94, -40, 10]];
  shots.forEach((sh, i) => {
    sh.move = MOVES[mi++ % MOVES.length];
    if (i && sh.move === shots[i - 1].move) sh.move = MOVES[mi++ % MOVES.length];
    const fr = FRAMES[(sh.sub + (sh.run % 3)) % FRAMES.length];
    const f = sh.p.f || [540, 1000], z = sh.p.z || 1.2;
    sh.cam = sh.sub === 0 ? { x: f[0], y: f[1], z } : { x: f[0] + fr[1], y: f[1] + fr[2], z: z * fr[0] };
    sh.fr = sh.sub === 0 ? [1, 0, 0] : fr;
    if (i === 0) { sh.trans = 'none'; return; }
    if (sh.p.trans && sh.sub === 0) sh.trans = sh.p.trans;
    else if (sh.key !== shots[i - 1].key) sh.trans = TRANS[ti++ % TRANS.length];
    else sh.trans = 'cut';
    if (i === 0) sh.move = 'slowIn';
  });
  const TD = { whip: 0.3, iris: 0.42, push: 0.32, slideUp: 0.32, spin: 0.4, flash: 0.3, slide: 0.32, bounce: 0.34, clouds: 1.2, cut: 0, none: 0 };
  shots.forEach((sh) => { sh.td = TD[sh.trans] || 0; });

  // ---------- subtitles (chunks of up to 3 words, keywords in yellow) ----------
  const KEY = /^(\d|brava|bravo|feliz|raiva|furiosa|brasil|amigos|poucos|vários|gerente|atitude|neutra|medo|mês|décimo|sobrancelha|computador|comenta|manda|juro|filha|mãe|noiva|padre|sorri|chorar|cachorrinho|fração|sorveteria)/i;
  const subs = [];
  lines.forEach((ln) => {
    if (ln.i === 0) return; // the title says it
    let chunk = [];
    const flush = () => { if (chunk.length) { subs.push({ t: chunk[0].t, end: chunk[chunk.length - 1].end, words: chunk.map((w) => ({ w: w.w, t: w.t, end: w.end, key: KEY.test(w.w.replace(/[^\p{L}\d,%]/gu, '')) })) }); chunk = []; } };
    ln.words.forEach((w, i) => { chunk.push(w); const long = chunk.map((x) => x.w).join(' ').length; if (/[,.:?]$/.test(w.w) || chunk.length >= 3 || long > 16) flush(); });
    flush();
  });
  subs.forEach((sb, i) => { const nx = subs[i + 1]; sb.hold = Math.min(nx ? nx.t : sb.end + 0.4, sb.end + 0.35); });

  // ---------- sound events ----------
  const sfx = []; // {t, kind, v, seed}
  const add = (t, kind, v = 1, o = {}) => sfx.push(Object.assign({ t: +t.toFixed(4), kind, v, seed: sfx.length }, o));
  // hook
  add(0.0, 'zoomIn', 0.9); add(0.35, 'impact', 0.6);
  const SOUND = { whip: 'whoosh', iris: 'iris', push: 'zoomIn', slideUp: 'swishUp', spin: 'spin', flash: 'shimmer', slide: 'swoosh', bounce: 'boing', clouds: 'wind' };
  shots.forEach((sh) => {
    if (sh.trans === 'clouds') add(sh.t0 - 0.6, 'wind', 1.0, { len: 1.3 });
    else if (sh.trans !== 'cut' && sh.trans !== 'none') add(sh.t0 - (sh.td * 0.5), SOUND[sh.trans], 0.85);
    else if (sh.trans === 'cut') add(sh.t0 - 0.03, sh.move === 'punch' ? 'zoomIn' : sh.move === 'fastOut' ? 'zoomOut' : sh.move === 'whip' ? 'whoosh' : 'soft', sh.move === 'punch' || sh.move === 'fastOut' || sh.move === 'whip' ? 0.5 : 0.35);
  });
  const seenOv = new Set();
  shots.forEach((sh) => (sh.ovs || []).forEach((o) => {
    if (seenOv.has(o)) return; seenOv.add(o);
    if (o.k === 'card' || o.k === 'ticket') { if (o.riser) add(o.t - 1.0, 'riser', 0.75, { len: 1.0 }); add(o.t, o.riser ? 'impact' : 'pop', o.riser ? 0.9 : 0.8); add(o.t + 0.05, 'ding', 0.5); if (o.count) for (let i = 0; i < 9; i++) add(o.t + 0.04 + i * 0.055, 'count', 0.35, { i }); }
    else if (o.k === 'tag' || o.k === 'label') add(o.t, 'pop', 0.6);
    else if (o.k === 'gloss') add(o.t, 'chime', 0.75);
    else if (o.k === 'big') { add(o.t, o.style === 'happy' ? 'tada' : 'impact', 0.75); if (o.style !== 'happy') add(o.t + 0.06, 'shimmer', 0.4); }
    else if (o.k === 'stamp') { add(o.t - 0.6, 'riser', 0.5, { len: 0.6 }); add(o.t, 'stamp', 1.0); }
    else if (o.k === 'mark') add(o.t, o.ok ? 'ding' : 'buzz', 0.8);
    else if (o.k === 'bubble') { add(o.t, 'knock', 0.9); add(o.t + 0.22, 'knock', 0.8); }
    else if (o.k === 'say') add(o.t - 0.05, 'pop', 0.55);
    else if (o.k === 'note') { add(o.t, 'swoosh', 0.6); add(o.t + 0.35, 'stamp', 0.7); }
    else if (o.k === 'cal') { for (let i = 0; i < 6; i++) add(o.t + 0.1 + i * 0.09, 'count', 0.5, { i }); }
    else if (o.k === 'comment') { add(o.t, 'pop', 0.7); add(o.t + 0.3, 'ding', 0.5); }
    else if (o.k === 'hook') { add(0.05, 'shimmer', 0.5); }
    else if (o.k === 'icon') { add(o.t, 'pop', 0.6); add(o.t + 0.25, 'buzz', 0.45); }
  }));
  shots.forEach((sh) => { if (sh.p.markT && sh.sub === 0) add(sh.p.markT, 'ding', 0.6); if (sh.p.stampT && sh.sub === 0) add(sh.p.stampT, 'stamp', 0.9); });
  // ambiences per run (start, end)
  const amb = [];
  const ambOf = (sh) => ({ squad: 'crowd', wedding: 'birds', recess: sh.p.act === 'alone' ? 'crowd' : null, living: 'birds', night: 'pad', shop: null, brazil: 'crowd', classroom: 'clock' }[sh.scene] || null);
  shots.forEach((sh, i) => { const a = ambOf(sh); if (!a) return; const last = amb[amb.length - 1]; if (last && last.kind === a && Math.abs(last.t1 - sh.t0) < 0.05) last.t1 = sh.t1; else amb.push({ kind: a, t0: sh.t0, t1: sh.t1 }); });
  shots.forEach((sh) => { if (sh.sub) return; if (sh.scene === 'classroom' && sh.p.act === 'love') add(sh.t0 + 0.05, 'bell', 0.4); if (sh.scene === 'photo' && sh.p.act === 'pose') for (let k = 0; k < 3; k++) add(sh.t0 + 0.15 + k * 0.3, 'shutter', 0.55); if (sh.p.act === 'many') add(sh.t0 + 0.12, 'popper', 0.8); if (sh.p.act === 'furious') add(sh.t0 + 0.02, 'impact', 0.8); if (sh.p.act === 'dog') add(sh.t0 + 0.1, 'boing', 0.4); if (sh.p.act === 'phone') { add(sh.t0 + 0.75, 'pop', 0.6); add(sh.t0 + 1.0, 'whoosh', 0.7); } if (sh.p.act === 'cry') add(sh.t0 + 0.1, 'boing', 0.5); if (sh.p.act === 'turn') add(sh.t0 + 0.05, 'swoosh', 0.6); if (sh.p.act === 'baby' && sh.p.openT) add(sh.p.openT, 'ding', 0.6); });
  // music scenes: a soft original samba groove under the Brazil beat
  const musicScenes = [];
  shots.forEach((sh) => { const on = sh.scene === 'brazil'; if (!on) return; const last = musicScenes[musicScenes.length - 1]; if (last && Math.abs(last.t1 - sh.t0) < 0.05) last.t1 = sh.t1; else musicScenes.push({ t0: sh.t0, t1: sh.t1 }); });

  const SOURCES = [...new Set(RAW.flatMap((r) => (r.p.ov || []).map((o) => o.src)).filter(Boolean).map((x) => x.replace(/^≈[^·]*· /, '')))];
  const SCORE = { COUNTRY, SOURCES, FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, m, S: { all: [0, DURATION] }, markers: {}, words, lines, shots, subs, sfx, amb, musicScenes, HK, spinLon, cue, STYLE: 'flat' };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
