import sys, time; sys.path.insert(0, '.')
from lib import *; from sets import *
reset(); smp=int(sys.argv[-1]); render_settings(samples=smp)
sc = bpy.context.scene; sc.frame_start = 10; sc.frame_end = 12
sky('night'); houses, sl = village('night', rows=(-3, 2), cols=(-3, 3), sleepers=0.8, f0=1, f1=100)
camera('cam', [(1, (6, -40, 26), (0, 6, 9)), (100, (0, -30, 22), (0, 6, 9))], lens=30)
sc.render.filepath = '/tmp/claude-0/s/595862137266/scratchpad/perf_'; sc.render.use_overwrite = True
ts=[]
bpy.app.handlers.render_pre.append(lambda *a: ts.append(time.time()))
bpy.ops.render.render(animation=True); ts.append(time.time())
print('per-frame', smp, [round(ts[i+1]-ts[i],1) for i in range(len(ts)-1)])
