"""python3 portada.py <out.png> [cam: dx dy dz] : still de portada de Stange (1080x1920): el niño despierta en lo alto,
sobre su tejado, de noche, agitando los brazos; el pueblo dormido abajo. Se construye como el plano 39 (s_wake_high)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
from lib import *
from sets import render_settings
import shots
from shots import *
out = sys.argv[1]; d = [float(x) for x in sys.argv[2:5]] if len(sys.argv) > 4 else [3.2, -4.6, -1.2]
reset(); render_settings(res=(1080, 1920), samples=40, mblur=False)
t0, t1 = 87.9, 91.2; f0, f1 = F(t0), F(t1)
sky('midnight')
v = home_village('midnight', f0, f1, kid_height=24.0, rows=(-3, 2), cols=(-3, 3), sleepers=0.85)
k = v['kid']; pose(k, f0, 'sit', arms=((0, -150, 20), (0, 150, -20))); eyes(k, f0, 'wide'); brows(k, f0, 'worried'); mouth(k, f0, 1.0, 0.9)
def luz(n, loc, e, c, size=1.0, kind='AREA'):
    ld = bpy.data.lights.new(n, kind); ld.energy = e; ld.color = c
    if kind == 'AREA': ld.size = size
    o = bpy.data.objects.new(n, ld); bpy.context.scene.collection.objects.link(o); o.location = loc
    tr = o.constraints.new('TRACK_TO'); tr.target = k.head; tr.track_axis = 'TRACK_NEGATIVE_Z'; tr.up_axis = 'UP_Y'
hd0 = HOME_HOLE + V(0, 0, 24 + 1.2)
luz('key', hd0 + V(2.5, -4.0, 1.5), 900, (1.0, 0.82, 0.6), 2.5)      # luz cálida de frente (farolas/luna)
luz('rim', hd0 + V(-2.5, 3.0, 2.0), 1400, (0.55, 0.7, 1.0), 2.0)     # contorno frío de luna
hd = HOME_HOLE + V(0, 0, 24 + 1.2)
camera('cam', [(f0, hd + V(*d), hd + V(0, 0, -1.6)), (f1, hd + V(*d), hd + V(0, 0, -1.6))], lens=26, target_obj=None)
sc = bpy.context.scene; sc.frame_set(f0 + 20); sc.render.filepath = out
bpy.ops.render.render(write_still=True)
