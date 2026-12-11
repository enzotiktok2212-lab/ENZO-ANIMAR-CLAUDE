const kv = (x, y, s, T = {}) => char('kevin', x, y, s, T);
const jn = (x, y, s, T = {}) => char('jonas', x, y, s, T);
const FY = FLOOR + 170;
S(0, { cam: [[0, 540, 1000, 0.95]], draw() { setClassroom({ rows: false }); kv(330, FY, 1.0, { pose: [[0, 'idle'], [0.6, 'explain'], [1.4, 'pointR']], emo: [[0, 'happy']], turn: 0.3 }); jn(760, FY, 1.0, { pose: [[0, 'idle'], [0.5, 'watchLook'], [1.5, 'shrug']], emo: [[0, 'smug']], turn: -0.3 }); } });
S(3, { cam: [[3, 540, 1000, 0.95]], draw() { setClassroom({ rows: false }); kv(330, FY, 1.0, { pose: [[3, 'hips'], [3.8, 'facepalm']], emo: [[3, 'angry']] }); jn(760, FY, 1.0, { pose: [[3, 'cheer'], [3.9, 'thumbsUp']], emo: [[3, 'proud']], walk: [[3, 0]] }); } });
S(6, { cam: [[6, 540, 1000, 0.95]], draw() { setClassroom({ rows: false }); kv(330, FY, 1.0, { pose: [[6, 'laugh'], [6.8, 'armsCross']], emo: [[6, 'laugh']] }); jn(760, FY, 1.0, { pose: [[6, 'watchShow'], [6.8, 'phone']], emo: [[6, 'focus']] }); } });
S(9, { cam: [[9, 540, 760, 1.8]], draw() { setClassroom({ rows: false }); kv(330, FY, 1.0, { pose: [[9, 'explain']], emo: [[9, 'happy']], turn: 0.4 }); jn(760, FY, 1.0, { pose: [[9, 'watchLook']], emo: [[9, 'smug']], turn: -0.4 }); } });
