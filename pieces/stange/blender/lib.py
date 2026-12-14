"""Building blocks: materials, rounded boxes, keyframes, characters, the dog, the pole, cameras, light."""
import bpy, math, random
from mathutils import Vector, Euler

FPS = 24
def F(t):  # seconds on the voice track -> global frame number
    return int(round(t * FPS)) + 1

R = math.radians
_mats = {}

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _mats.clear(); _box_mesh.clear(); _prim.clear()

def mat(name, color, rough=0.55, emit=None, strength=0.0, metal=0.0, alpha=1.0, spec=0.4):
    key = name
    if key in _mats:
        return _mats[key]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    c = tuple(color) + (1,) if len(color) == 3 else tuple(color)
    b.inputs['Base Color'].default_value = c
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    b.inputs['Specular IOR Level'].default_value = spec
    if emit is not None:
        b.inputs['Emission Color'].default_value = tuple(emit) + (1,)
        b.inputs['Emission Strength'].default_value = strength
    if alpha < 1:
        b.inputs['Alpha'].default_value = alpha
    _mats[key] = m
    return m

def link(o, coll=None):
    (coll or bpy.context.scene.collection).objects.link(o)
    return o

def empty(name, loc=(0, 0, 0), parent=None, rot=(0, 0, 0)):
    e = bpy.data.objects.new(name, None)
    e.empty_display_size = 0.2
    e.location = loc
    e.rotation_euler = rot
    link(e)
    if parent:
        e.parent = parent
    return e

_box_mesh = {}
def _mesh_box(bev):
    k = round(bev, 3)
    if k in _box_mesh:
        return _box_mesh[k]
    import bmesh
    me = bpy.data.meshes.new(f'box_{k}')
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    if bev > 0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bev, segments=3, affect='EDGES', profile=0.5)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    _box_mesh[k] = me
    return me

def box(name, size, loc=(0, 0, 0), m=None, parent=None, bev=0.06, rot=(0, 0, 0)):
    """A rounded box. The bevel is in unit-cube space, so it is applied before the scale;
    choose bev relative to the smallest side (0.06 ~ soft toy edges)."""
    sx, sy, sz = size
    mn = min(sx, sy, sz)
    rel = min(0.45, bev / mn) if mn > 0 else 0
    # keep the rounding visually constant: separate meshes per aspect would be costly, so use
    # a small set of relative bevels
    rel = round(rel * 20) / 20
    o = bpy.data.objects.new(name, _mesh_box(rel * 0.5 if rel else 0))
    o.scale = (sx, sy, sz)
    o.location = loc
    o.rotation_euler = rot
    link(o)
    if m:
        o.data = o.data  # shared mesh; material by object slot
        o.material_slots  # ensure
        if len(o.data.materials) == 0:
            o.data.materials.append(None)
        o.material_slots[0].link = 'OBJECT'
        o.material_slots[0].material = m
    if parent:
        o.parent = parent
    return o

def setmat(o, m):
    if len(o.data.materials) == 0:
        o.data.materials.append(None)
    o.material_slots[0].link = 'OBJECT'
    o.material_slots[0].material = m

_prim = {}
def _prim_mesh(kind, a, b, n):
    k = (kind, round(a, 4), round(b, 4), n)
    if k in _prim:
        return _prim[k]
    import bmesh
    me = bpy.data.meshes.new(f'{kind}_{a}_{b}')
    bm = bmesh.new()
    if kind == 'cyl':
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=n, radius1=a, radius2=a, depth=b)
    elif kind == 'cone':
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=n, radius1=a, radius2=0.0, depth=b)
    else:
        bmesh.ops.create_uvsphere(bm, u_segments=n, v_segments=max(4, n // 2), radius=a)
    bm.to_mesh(me); bm.free()
    for p in me.polygons:
        p.use_smooth = True
    if kind in ('cyl', 'cone'):
        # keep caps flat-looking: auto smooth by angle is not needed for these sizes
        pass
    _prim[k] = me
    return me

def _prim_obj(name, me, loc, m, parent, rot=(0, 0, 0), scale=(1, 1, 1)):
    o = bpy.data.objects.new(name, me)
    o.location = loc; o.rotation_euler = rot; o.scale = scale
    link(o)
    if m: setmat(o, m)
    if parent: o.parent = parent
    return o

def cyl(name, r, h, loc=(0, 0, 0), m=None, parent=None, rot=(0, 0, 0), verts=24):
    return _prim_obj(name, _prim_mesh('cyl', r, h, verts), loc, m, parent, rot)

def sphere(name, r, loc=(0, 0, 0), m=None, parent=None, scale=(1, 1, 1), seg=16):
    return _prim_obj(name, _prim_mesh('sph', r, 0, seg), loc, m, parent, scale=scale)

def cone(name, r, h, loc=(0, 0, 0), m=None, parent=None, rot=(0, 0, 0)):
    return _prim_obj(name, _prim_mesh('cone', r, h, 24), loc, m, parent, rot)

def text(name, s, loc, size=0.5, m=None, rot=(R(90), 0, 0), parent=None, font=None):
    cu = bpy.data.curves.new(name, 'FONT')
    cu.body = s
    cu.size = size
    cu.extrude = 0.03
    cu.align_x = 'CENTER'
    if font:
        cu.font = bpy.data.fonts.load(font)
    o = bpy.data.objects.new(name, cu)
    o.location = loc; o.rotation_euler = rot
    link(o)
    if m:
        cu.materials.append(m)
    if parent: o.parent = parent
    return o

# ---------- keyframes ----------
def key(o, frame, loc=None, rot=None, scale=None, interp=None):
    if loc is not None:
        o.location = loc; o.keyframe_insert('location', frame=frame)
    if rot is not None:
        o.rotation_euler = [R(a) for a in rot]; o.keyframe_insert('rotation_euler', frame=frame)
    if scale is not None:
        o.scale = scale if hasattr(scale, '__len__') else (scale,) * 3
        o.keyframe_insert('scale', frame=frame)
    if interp and o.animation_data and o.animation_data.action:
        for fc in _fcurves(o):
            for kp in fc.keyframe_points:
                if int(kp.co[0]) == frame:
                    kp.interpolation = interp

def _fcurves(o):
    act = o.animation_data.action
    try:
        return act.fcurves
    except AttributeError:  # Blender 5 layered actions
        out = []
        for layer in act.layers:
            for strip in layer.strips:
                for cb in strip.channelbags:
                    out.extend(cb.fcurves)
        return out

def fcurves(o):
    if not o.animation_data or not o.animation_data.action:
        return []
    return _fcurves(o)

def ease_all(o, mode='BEZIER', easing='AUTO'):
    for fc in fcurves(o):
        for kp in fc.keyframe_points:
            kp.interpolation = mode
            kp.easing = easing

def noise(o, path='location', strength=0.02, scale=12.0, phase=0.0, idx=(0, 1, 2)):
    """Handheld wobble / trembling on an animated or static channel."""
    if not o.animation_data or not o.animation_data.action:
        o.keyframe_insert(path, frame=1)
    for fc in fcurves(o):
        if fc.data_path == path and fc.array_index in idx:
            mdf = fc.modifiers.new('NOISE')
            mdf.strength = strength
            mdf.scale = scale
            mdf.phase = phase + fc.array_index * 13.7

# ---------- characters ----------
SKIN = (1.0, 0.80, 0.25)
SKINS = [(1.0, 0.80, 0.25), (0.93, 0.70, 0.52), (0.62, 0.42, 0.28), (0.98, 0.84, 0.70)]

class Char:
    pass

def make_char(name, shirt, pants, skin=SKIN, hair=(0.12, 0.07, 0.04), hair_style='short',
              scale=1.0, loc=(0, 0, 0), rot_z=0.0, logo=None, hat=None, beard=False, extras=None):
    c = Char(); c.name = name
    M = lambda n, col, **k: mat(f'{name}_{n}', col, **k)
    ms, mp, mk, mh = M('shirt', shirt, rough=0.8), M('pants', pants, rough=0.8), M('skin', skin, rough=0.45), M('hair', hair, rough=0.7)
    dark = mat('eye_dark', (0.02, 0.02, 0.025), rough=0.25, spec=0.8)
    white = mat('eye_white', (1, 1, 1), rough=0.3, emit=(1, 1, 1), strength=0.4)
    mouthm = mat('mouth', (0.18, 0.03, 0.03), rough=0.5)
    c.root = empty(f'{name}_root', loc, rot=(0, 0, rot_z))
    c.root.scale = (scale,) * 3
    c.body = empty(f'{name}_body', (0, 0, 1.0), c.root)      # pivot at hips
    c.torso = box(f'{name}_torso', (1.0, 0.5, 1.0), (0, 0, 0.5), ms, c.body, bev=0.08)
    if logo:
        box(f'{name}_logo', (0.3, 0.02, 0.22), (0, -0.26, 0.6), mat(f'{name}_logo', logo, rough=0.6), c.body, bev=0.01)
    c.neck = empty(f'{name}_neck', (0, 0, 1.0), c.body)
    c.head = box(f'{name}_head', (0.66, 0.62, 0.62), (0, 0, 0.33), mk, c.neck, bev=0.16)
    # face (front is -Y)
    c.face = empty(f'{name}_face', (0, -0.315, 0.33), c.neck)
    c.eyes = []
    for sx in (-1, 1):
        e = empty(f'{name}_eye{sx}', (0.13 * sx, 0, 0.05), c.face)
        box(f'{name}_eyeb{sx}', (0.1, 0.03, 0.17), (0, 0, 0), dark, e, bev=0.04)
        box(f'{name}_eyeh{sx}', (0.035, 0.02, 0.05), (0.02 * sx, -0.012, 0.04), white, e, bev=0.01)
        c.eyes.append(e)
    c.brows = []
    for sx in (-1, 1):
        b = empty(f'{name}_brow{sx}', (0.13 * sx, -0.005, 0.2), c.face)
        box(f'{name}_browb{sx}', (0.16, 0.03, 0.035), (0, 0, 0), mh if hair_style != 'bald' else dark, b, bev=0.01)
        c.brows.append(b)
    c.mouth = empty(f'{name}_mouth', (0, 0, -0.13), c.face)
    box(f'{name}_mouthb', (0.2, 0.03, 0.06), (0, 0, 0), mouthm, c.mouth, bev=0.02)
    # cheeks
    blush = mat('blush', (1.0, 0.45, 0.4), rough=0.6)
    for sx in (-1, 1):
        box(f'{name}_cheek{sx}', (0.09, 0.015, 0.05), (0.22 * sx, 0.0, -0.06), blush, c.face, bev=0.02)
    # hair
    hs = hair_style
    if hs in ('short', 'long', 'bun', 'messy', 'mom'):
        box(f'{name}_hairtop', (0.72, 0.68, 0.2), (0, 0.02, 0.66), mh, c.neck, bev=0.08)
        box(f'{name}_hairback', (0.72, 0.18, 0.5), (0, 0.27, 0.42), mh, c.neck, bev=0.06)
        box(f'{name}_fringe', (0.6, 0.1, 0.12), (0, -0.3, 0.57), mh, c.neck, bev=0.04)
        if hs == 'messy':
            for i, (x, z) in enumerate([(-0.2, 0.78), (0.05, 0.8), (0.25, 0.76)]):
                box(f'{name}_spike{i}', (0.18, 0.3, 0.16), (x, 0.0, z), mh, c.neck, bev=0.05, rot=(0, R(20 * (i - 1)), 0))
    if hs in ('long', 'mom'):
        for sx in (-1, 1):
            box(f'{name}_hairside{sx}', (0.14, 0.5, 0.75 if hs == 'long' else 0.85), (0.38 * sx, 0.08, 0.25), mh, c.neck, bev=0.06)
    if hs == 'bun':
        sphere(f'{name}_bun', 0.17, (0, 0.25, 0.8), mh, c.neck)
    if hs == 'pigtails':
        box(f'{name}_hairtop', (0.72, 0.68, 0.2), (0, 0.02, 0.66), mh, c.neck, bev=0.08)
        box(f'{name}_hairback', (0.72, 0.18, 0.5), (0, 0.27, 0.42), mh, c.neck, bev=0.06)
        box(f'{name}_fringe', (0.6, 0.1, 0.12), (0, -0.3, 0.57), mh, c.neck, bev=0.04)
        for sx in (-1, 1):
            sphere(f'{name}_pig{sx}', 0.16, (0.45 * sx, 0.1, 0.45), mh, c.neck, scale=(1, 1, 1.4))
    if hs == 'bald':
        box(f'{name}_fringeL', (0.1, 0.4, 0.22), (-0.35, 0.1, 0.35), mh, c.neck, bev=0.04)
        box(f'{name}_fringeR', (0.1, 0.4, 0.22), (0.35, 0.1, 0.35), mh, c.neck, bev=0.04)
    if beard:
        box(f'{name}_beard', (0.5, 0.12, 0.22), (0, -0.31, 0.09), mh, c.neck, bev=0.05)
    if hat == 'top':
        hm = mat('tophat', (0.05, 0.05, 0.06), rough=0.4)
        cyl(f'{name}_hatbrim', 0.5, 0.05, (0, 0, 0.7), hm, c.neck)
        cyl(f'{name}_hat', 0.34, 0.55, (0, 0, 0.98), hm, c.neck)
        cyl(f'{name}_hatband', 0.345, 0.1, (0, 0, 0.78), mat('hatband', (0.7, 0.05, 0.05)), c.neck)
    if hat == 'party':
        cone(f'{name}_party', 0.2, 0.5, (0.1, 0, 0.9), mat('partyhat', (0.2, 0.5, 1.0), rough=0.4), c.neck, rot=(0, R(-12), 0))
    if hat == 'nightcap':
        cone(f'{name}_cap', 0.38, 0.6, (0, 0.05, 0.85), mat('nightcap', (0.3, 0.45, 0.85), rough=0.9), c.neck, rot=(R(25), 0, 0))
        sphere(f'{name}_pom', 0.09, (0, 0.2, 1.1), mat('pom', (1, 1, 1), rough=0.9), c.neck)
    # arms: pivot at shoulder, hang -Z
    c.arms = []
    for sx in (-1, 1):
        s = empty(f'{name}_shoulder{sx}', (0.75 * sx, 0, 0.92), c.body)
        box(f'{name}_arm{sx}', (0.46, 0.46, 0.62), (0, 0, -0.27), ms, s, bev=0.07)
        box(f'{name}_hand{sx}', (0.44, 0.44, 0.36), (0, 0, -0.74), mk, s, bev=0.08)
        c.arms.append(s)
    c.legs = []
    for sx in (-1, 1):
        h = empty(f'{name}_hip{sx}', (0.25 * sx, 0, 0.0), c.body)
        box(f'{name}_leg{sx}', (0.48, 0.48, 0.86), (0, 0, -0.43), mp, h, bev=0.07)
        box(f'{name}_shoe{sx}', (0.5, 0.56, 0.16), (0, -0.03, -0.93), mat('shoe', (0.12, 0.12, 0.14), rough=0.6), h, bev=0.05)
        c.legs.append(h)
    if extras:
        extras(c)
    return c

POSES = {
    'stand': dict(arms=((0, 0, 0), (0, 0, 0)), legs=((0, 0, 0), (0, 0, 0)), neck=(0, 0, 0), body=(0, 0, 0)),
    'sit':   dict(arms=((-30, 0, 5), (-30, 0, -5)), legs=((-90, 0, 0), (-90, 0, 0)), neck=(0, 0, 0), body=(0, 0, 0)),
    'sitsleep': dict(arms=((-15, 0, 10), (-15, 0, -10)), legs=((-80, 0, 4), (-84, 0, -4)), neck=(22, 0, 8), body=(6, 0, 0)),
    'hug':   dict(arms=((-70, 0, -30), (-70, 0, 30)), legs=((-90, 0, 0), (-90, 0, 0)), neck=(10, 0, 0), body=(0, 0, 0)),
    'wave':  dict(arms=((0, 0, 0), (0, 160, 0)), legs=((0, 0, 0), (0, 0, 0)), neck=(0, 0, 0), body=(0, 0, 0)),
    'handsup': dict(arms=((0, -150, 0), (0, 150, 0)), legs=((0, 0, 0), (0, 0, 0)), neck=(-10, 0, 0), body=(0, 0, 0)),
    'reach': dict(arms=((-80, 0, 0), (-80, 0, 0)), legs=((0, 0, 0), (0, 0, 0)), neck=(10, 0, 0), body=(10, 0, 0)),
    'stop':  dict(arms=((0, 0, 0), (-95, 0, 10)), legs=((0, 0, 0), (0, 0, 0)), neck=(0, 0, 0), body=(-4, 0, 0)),
    'point': dict(arms=((0, 0, 0), (-85, 0, 25)), legs=((0, 0, 0), (0, 0, 0)), neck=(0, 0, 0), body=(0, 0, 0)),
    'scream': dict(arms=((-10, -140, 0), (-10, 140, 0)), legs=((-20, 0, 10), (10, 0, -10)), neck=(-15, 0, 0), body=(-5, 0, 0)),
    'flail': dict(arms=((40, -120, 0), (-40, 120, 0)), legs=((-40, 0, 0), (30, 0, 0)), neck=(-20, 0, 0), body=(0, 0, 0)),
    'crouch': dict(arms=((-70, 0, 10), (-75, 0, -10)), legs=((-100, 0, 0), (-100, 0, 0)), neck=(25, 0, 0), body=(25, 0, 0)),
    'lookdown': dict(arms=((-15, 0, 10), (-15, 0, -10)), legs=((-80, 0, 4), (-84, 0, -4)), neck=(35, 0, 0), body=(15, 0, 0)),
    'lookup': dict(arms=((0, 0, 0), (0, 0, 0)), legs=((0, 0, 0), (0, 0, 0)), neck=(-30, 0, 0), body=(-5, 0, 0)),
    'phone': dict(arms=((-80, 0, -20), (-80, 0, 20)), legs=((0, 0, 0), (0, 0, 0)), neck=(30, 0, 0), body=(0, 0, 0)),
    'hips': dict(arms=((0, -30, 30), (0, 30, -30)), legs=((0, 0, 0), (0, 0, 0)), neck=(0, 0, 0), body=(0, 0, 0)),
    'laugh': dict(arms=((-20, -20, 0), (-60, 0, 30)), legs=((0, 0, 0), (0, 0, 0)), neck=(-15, 0, 0), body=(-8, 0, 0)),
    'lie':   dict(arms=((-10, 0, 10), (-10, 0, -10)), legs=((0, 0, 4), (0, 0, -4)), neck=(0, 0, 0), body=(0, 0, 0)),
}

def pose(c, frame, name, **over):
    p = dict(POSES[name]); p.update(over)
    for e, r in zip(c.arms, p['arms']): key(e, frame, rot=r)
    for e, r in zip(c.legs, p['legs']): key(e, frame, rot=r)
    key(c.neck, frame, rot=p['neck'])
    key(c.body, frame, rot=p['body'])

def walk(c, f0, f1, stride=35, period=12):
    """Swing arms and legs between frames."""
    f = f0; s = 1
    while f <= f1:
        for i, e in enumerate(c.legs): key(e, f, rot=(stride * s * (1 if i else -1), 0, 0))
        for i, e in enumerate(c.arms): key(e, f, rot=(-stride * 0.8 * s * (1 if i else -1), 0, 0))
        s = -s; f += period // 2

def eyes(c, frame, state='open'):
    sz = {'open': 1.0, 'closed': 0.12, 'wide': 1.35, 'squint': 0.45, 'happy': 0.2}[state]
    sx = 1.25 if state == 'wide' else 1.0
    for e in c.eyes: key(e, frame, scale=(sx, 1, sz))

def blink(c, frame):
    eyes(c, frame - 1, 'open'); eyes(c, frame + 1, 'closed'); eyes(c, frame + 3, 'open')

def brows(c, frame, mood='neutral'):
    d = {'neutral': (0, 0, 0), 'sad': (25, 0.03, 0), 'angry': (-25, -0.02, 0), 'up': (0, 0.06, 0), 'worried': (18, 0.05, 0)}[mood]
    for i, b in enumerate(c.brows):
        sgn = 1 if i else -1
        b.location.z = 0.2 + d[1]; b.keyframe_insert('location', frame=frame)
        b.rotation_euler.y = R(d[0] * sgn); b.keyframe_insert('rotation_euler', frame=frame)

def mouth(c, frame, open_=0.0, wide=1.0):
    key(c.mouth, frame, scale=(wide, 1, 1.0 + open_ * 3.5))

def talk(c, f0, f1, env, gain=1.0):
    """Lip sync from the voice envelope (one value per frame)."""
    for f in range(f0, f1 + 1, 2):
        v = env[f] if 0 <= f < len(env) else 0
        mouth(c, f, open_=min(1.0, v * gain), wide=1.0 - 0.2 * min(1, v * gain))

# ---------- the dog ----------
def make_dog(name='Keks', loc=(0, 0, 0), rot_z=0.0, scale=1.0):
    d = Char(); d.name = name
    fur = mat('dog_fur', (0.62, 0.38, 0.18), rough=0.85)
    fur2 = mat('dog_fur2', (0.45, 0.26, 0.11), rough=0.85)
    grey = mat('dog_grey', (0.82, 0.8, 0.76), rough=0.9)
    dark = mat('eye_dark', (0.02, 0.02, 0.025), rough=0.25, spec=0.8)
    white = mat('eye_white', (1, 1, 1), rough=0.3, emit=(1, 1, 1), strength=0.4)
    nose = mat('dog_nose', (0.05, 0.03, 0.03), rough=0.2, spec=0.9)
    d.root = empty(f'{name}_root', loc, rot=(0, 0, rot_z)); d.root.scale = (scale,) * 3
    d.body = empty(f'{name}_body', (0, 0, 0.75), d.root)
    box(f'{name}_torso', (0.75, 1.45, 0.62), (0, 0.1, 0.0), fur, d.body, bev=0.12)
    box(f'{name}_belly', (0.6, 1.1, 0.1), (0, 0.1, -0.3), grey, d.body, bev=0.04)
    d.neck = empty(f'{name}_neck', (0, -0.6, 0.2), d.body)
    d.head = box(f'{name}_head', (0.68, 0.6, 0.6), (0, -0.25, 0.22), fur, d.neck, bev=0.14)
    box(f'{name}_snout', (0.42, 0.36, 0.3), (0, -0.62, 0.1), grey, d.neck, bev=0.1)
    box(f'{name}_nose', (0.18, 0.08, 0.12), (0, -0.8, 0.2), nose, d.neck, bev=0.04)
    d.jaw = empty(f'{name}_jaw', (0, -0.5, -0.02), d.neck)
    box(f'{name}_jawb', (0.36, 0.3, 0.1), (0, -0.12, -0.03), grey, d.jaw, bev=0.04)
    box(f'{name}_brow_grey', (0.55, 0.05, 0.08), (0, -0.56, 0.46), grey, d.neck, bev=0.03)
    d.eyes = []
    for sx in (-1, 1):
        e = empty(f'{name}_eye{sx}', (0.16 * sx, -0.56, 0.33), d.neck)
        box(f'{name}_eyeb{sx}', (0.12, 0.03, 0.15), (0, 0, 0), dark, e, bev=0.04)
        box(f'{name}_eyeh{sx}', (0.04, 0.02, 0.05), (0.025 * sx, -0.015, 0.035), white, e, bev=0.01)
        d.eyes.append(e)
    d.brows = []
    for sx in (-1, 1):
        b = empty(f'{name}_brow{sx}', (0.16 * sx, -0.57, 0.45), d.neck)
        box(f'{name}_browb{sx}', (0.16, 0.04, 0.05), (0, 0, 0), grey, b, bev=0.02)
        b.rotation_euler.y = R(18 * (1 if sx > 0 else -1))
        d.brows.append(b)
    d.ears = []
    for sx in (-1, 1):
        e = empty(f'{name}_ear{sx}', (0.36 * sx, -0.25, 0.46), d.neck)
        box(f'{name}_earb{sx}', (0.12, 0.3, 0.45), (0.03 * sx, 0, -0.2), fur2, e, bev=0.05)
        e.rotation_euler.y = R(-12 * sx)
        d.ears.append(e)
    d.legs = []
    for x, y in ((-0.25, -0.45), (0.25, -0.45), (-0.25, 0.6), (0.25, 0.6)):
        h = empty(f'{name}_leg{x}{y}', (x, y, -0.2), d.body)
        box(f'{name}_legb{x}{y}', (0.22, 0.24, 0.55), (0, 0, -0.27), fur, h, bev=0.06)
        box(f'{name}_paw{x}{y}', (0.25, 0.3, 0.1), (0, -0.03, -0.55), grey, h, bev=0.04)
        d.legs.append(h)
    d.tail = empty(f'{name}_tailp', (0, 0.82, 0.18), d.body)
    box(f'{name}_tail', (0.12, 0.12, 0.45), (0, 0.08, 0.2), fur, d.tail, bev=0.05)
    d.tail.rotation_euler.x = R(-35)
    d.collar = box(f'{name}_collar', (0.62, 0.5, 0.1), (0, -0.25, -0.05), mat('collar', (0.85, 0.1, 0.1), rough=0.5), d.neck, bev=0.04)
    sphere(f'{name}_tag', 0.07, (0, -0.52, -0.12), mat('gold', (1.0, 0.75, 0.2), rough=0.25, metal=1.0), d.neck)
    return d

def dog_eyes(d, frame, state='open'):
    sz = {'open': 1.0, 'closed': 0.12, 'wide': 1.3, 'sad': 0.8}[state]
    for e in d.eyes: key(e, frame, scale=(1, 1, sz))

# ---------- the pole ----------
WOOD = (0.55, 0.36, 0.2)
def make_pole(name, length=12.0, loc=(0, 0, 0), seat=True, parent=None, knob=True):
    """root at the pole's bottom end. Seat on top. Returns (root, top_empty)."""
    wood = mat('pole_wood', WOOD, rough=0.55)
    seatm = mat('pole_seat', (0.75, 0.15, 0.12), rough=0.5)
    root = empty(f'{name}_root', loc, parent)
    cyl(f'{name}_shaft', 0.075, length, (0, 0, length / 2), wood, root, verts=16)
    if knob:
        sphere(f'{name}_knob', 0.14, (0, 0, 0.05), mat('pole_knob', (0.35, 0.2, 0.1), rough=0.4), root)
    top = empty(f'{name}_top', (0, 0, length), root)
    if seat:
        s = cyl(f'{name}_seat', 0.38, 0.12, (0, 0, 0), seatm, None)
        s.parent = top; s.location = (0, 0, 0.06)
        r = cyl(f'{name}_seatrim', 0.4, 0.05, (0, 0, 0), mat('pole_rim', (0.9, 0.85, 0.75), rough=0.4), None)
        r.parent = top; r.location = (0, 0, 0.0)
    return root, top

def seat_char(c, top, scale=1.0):
    """Parent a character so it sits on a pole top (hips on the seat)."""
    c.root.parent = top
    c.root.location = (0, 0.1 * scale, 0.2 - 1.0 * scale)

def bracket(name, loc, parent=None):
    """The screw bracket that holds the pole in the bed frame: a collar with a big wing nut."""
    metal = mat('steel', (0.7, 0.72, 0.75), rough=0.3, metal=1.0)
    root = empty(f'{name}_root', loc, parent)
    c1 = cyl(f'{name}_collar', 0.16, 0.3, (0, 0, 0), metal, None); c1.parent = root
    plate = box(f'{name}_plate', (0.5, 0.06, 0.5), (0, 0.18, 0), metal, root, bev=0.02)
    nut = empty(f'{name}_nut', (0, -0.2, 0.0), root, rot=(R(90), 0, 0))
    cyl(f'{name}_screw', 0.04, 0.2, (0, 0, 0), metal, None).parent = nut
    wing = box(f'{name}_wing', (0.34, 0.06, 0.1), (0, 0, -0.1), metal, nut, bev=0.02)
    wing.rotation_euler = (R(90), 0, 0)
    cyl(f'{name}_hub', 0.06, 0.08, (0, 0, 0), metal, None).parent = nut
    for o in nut.children:
        if o.name.endswith('_hub') or o.name.endswith('_screw'):
            o.location = (0, 0, -0.1 if o.name.endswith('_hub') else 0)
    return root, nut

# ---------- camera ----------
def camera(name, frames, lens=35, dof=None, fstop=2.8, shake=0.0, roll=None, target_obj=None):
    """frames: list of (frame, cam_loc, target_loc). Track-to a target empty; eased moves."""
    cd = bpy.data.cameras.new(name)
    cd.lens = lens
    cd.sensor_width = 36
    cd.clip_start = 0.05; cd.clip_end = 600
    co = bpy.data.objects.new(name, cd); link(co)
    tgt = empty(name + '_tgt', frames[0][2])
    for f, cl, tl in frames:
        key(co, f, loc=cl)
        key(tgt, f, loc=tl)
    ease_all(co); ease_all(tgt)
    con = co.constraints.new('TRACK_TO'); con.target = tgt
    con.track_axis = 'TRACK_NEGATIVE_Z'; con.up_axis = 'UP_Y'
    if roll is not None:
        co.rotation_mode = 'XYZ'
    if dof is not None or target_obj is not None:
        cd.dof.use_dof = True
        cd.dof.focus_object = target_obj or tgt
        cd.dof.aperture_fstop = fstop
    if shake:
        noise(co, 'location', strength=shake, scale=10)
        noise(tgt, 'location', strength=shake * 0.6, scale=14)
    bpy.context.scene.camera = co
    return co, tgt

def lens_anim(co, pairs):
    for f, l in pairs:
        co.data.lens = l; co.data.keyframe_insert('lens', frame=f)
