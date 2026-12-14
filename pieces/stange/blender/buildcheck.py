import sys, os, time, traceback
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
from lib import *
from sets import render_settings
import shots
sel = [a for a in sys.argv[1:] if a != '--']
bad = []
for sid, t0, t1, fn in shots.SHOTS:
    if sel and sid[:2] not in sel[0].split(','):
        continue
    t = time.time()
    try:
        reset(); render_settings(); fn(t0, t1)
        bpy.context.view_layer.update()
        print(f'OK {sid} {time.time()-t:.1f}s objs={len(bpy.data.objects)}', flush=True)
    except Exception as e:
        bad.append(sid); print(f'FAIL {sid}: {e}', flush=True); traceback.print_exc(limit=3)
print('BAD', bad)
