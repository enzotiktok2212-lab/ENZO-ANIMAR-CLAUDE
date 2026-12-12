"""Render the shots.  python3 render.py [all | 03_sunrise,12_mayor | 10-20] [--preview] [--samples N]
Frames go to pieces/stange/frames/f_####.png (global numbering); finished frames are skipped,
so a stopped render picks up where it left off.  --preview renders 3 frames per shot to
the scratch preview folder instead."""
import sys, os, time, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
from lib import *
from sets import render_settings
import shots

HERE = os.path.dirname(os.path.abspath(__file__))
FRAMES = os.path.abspath(os.path.join(HERE, '..', 'frames'))
PREV = os.environ.get('PREVIEW_DIR', '/tmp/claude-0/s/595862137266/scratchpad/preview')
LOG = os.path.abspath(os.path.join(HERE, '..', 'render.log'))

args = [a for a in sys.argv[1:] if a != '--']
preview = '--preview' in args
samples = 8
if '--samples' in args:
    samples = int(args[args.index('--samples') + 1])
sel = [a for a in args if not a.startswith('--') and not a.isdigit()] or ['all']
sel = sel[0]

def chosen():
    if sel == 'all':
        return shots.SHOTS
    if '-' in sel and sel.replace('-', '').isdigit():
        a, b = map(int, sel.split('-'))
        return [s for s in shots.SHOTS if a <= int(s[0][:2]) <= b]
    names = sel.split(',')
    return [s for s in shots.SHOTS if s[0] in names or s[0][:2] in names]

def log(msg):
    line = time.strftime('%H:%M:%S ') + msg
    print(line, flush=True)
    with open(LOG, 'a') as f:
        f.write(line + '\n')

os.makedirs(FRAMES, exist_ok=True); os.makedirs(PREV, exist_ok=True)
for sid, t0, t1, fn in chosen():
    fa, fb = F(t0), F(t1) - 1
    if not preview:
        missing = [f for f in range(fa, fb + 1) if not os.path.exists(f'{FRAMES}/f_{f:04d}.png') or os.path.getsize(f'{FRAMES}/f_{f:04d}.png') == 0]
        if not missing:
            continue
        # placeholders from a killed run are empty files: remove them so they get redrawn
        for f in missing:
            p = f'{FRAMES}/f_{f:04d}.png'
            if os.path.exists(p): os.remove(p)
    tb = time.time()
    reset()
    render_settings(samples=samples if not preview else max(6, samples - 2))
    fn(t0, t1)
    sc = bpy.context.scene
    log(f'{sid} built in {time.time() - tb:.0f}s, frames {fa}-{fb}')
    tr = time.time()
    if preview:
        sc.render.use_overwrite = True
        if '--quick' in args:
            sc.render.resolution_percentage = 50
        for i, f in enumerate(((fa + fb) // 2,) if '--quick' in args else (fa, (fa + fb) // 2, fb)):
            sc.frame_set(f)
            sc.render.filepath = f'{PREV}/{sid}_{i}.png'
            bpy.ops.render.render(write_still=True)
    else:
        sc.frame_start, sc.frame_end = fa, fb
        sc.render.filepath = f'{FRAMES}/f_'
        bpy.ops.render.render(animation=True)
    n = 3 if preview else (fb - fa + 1)
    log(f'{sid} rendered {n} frames in {time.time() - tr:.0f}s ({(time.time() - tr) / n:.1f}s/frame)')
