import sys, time; sys.path.insert(0, '.')
from lib import *; from sets import *
which = sys.argv[-1]
reset(); render_settings(samples=20)
sc = bpy.context.scene; sc.frame_start = sc.frame_end = 10
t = time.time()
if which == 'village':
    sky('night')
    houses, sl = village('night', rows=(-3, 2), cols=(-3, 3), sleepers=0.8)
    camera('cam', [(1, (6, -40, 26), (0, 6, 9))], lens=30)
if which == 'house':
    sky('night')
    houses, sl = village('night', rows=(-1, 1), cols=(-1, 1), sleepers=1.0)
    camera('cam', [(1, (4, -9, 15), (1.2, -1.2, 12))], lens=30, dof=True, fstop=4)
if which == 'bedroom':
    sky('night')
    b = bedroom()
    kid = make_char('kid', (0.9, 0.18, 0.12), (0.12, 0.15, 0.35), hair_style='messy', scale=0.8, logo=(1, 1, 1))
    kid.root.parent = b['top']; kid.root.location = (0, 0.1, 0.17)
    pose(kid, 1, 'sit'); eyes(kid, 1, 'open'); mouth(kid, 1, 0.1)
    keks = make_dog(loc=(300 + 1.0, -1.2, 0), rot_z=math.radians(-30), scale=0.8)
    camera('cam', [(1, (300 + 1.8, -3.9, 1.9), (300 - 0.6, 0.4, 1.4))], lens=24)
print('build', round(time.time() - t, 1))
sc.render.filepath = f'/tmp/claude-0/s/595862137266/scratchpad/look_{which}.png'
sc.render.use_overwrite = True
t = time.time(); bpy.ops.render.render(write_still=True); print('render', round(time.time() - t, 1))
