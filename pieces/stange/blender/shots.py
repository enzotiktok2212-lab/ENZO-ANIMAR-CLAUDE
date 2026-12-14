"""Every shot of "In diesem Dorf" (Die Stange). Times are seconds on the voice track.
Each shot builds only what it shows, animates in global frames and is rendered on its own."""
import json, os, math, random
from lib import *
from sets import *

HERE = os.path.dirname(os.path.abspath(__file__))
ENV = json.load(open(os.path.join(HERE, '..', 'env.json')))
BR = (300.0, 0.0, 0.0)   # bedroom origin
KIT = (400.0, 0.0, 0.0)  # kitchen origin
POLE_BR = (299.2, 0.6)   # bedroom pole xy
SEAT_REST = 1.35          # bedroom seat height at rest
HOME_HOLE = Vector((1.2, -1.2, HH + roof_z(-1.2)))   # the kid's roof hole (home = house (0,0))
KS = 0.8                  # kid scale

def V(*a): return Vector(a)

# ---------- cast ----------
def kid(name='kid', **kw):
    k = dict(shirt=(0.88, 0.16, 0.1), pants=(0.12, 0.15, 0.38), hair=(0.22, 0.12, 0.06), hair_style='messy',
             logo=(1, 1, 1), scale=KS)
    k.update(kw)
    return make_char(name, **k)

def lena(name='lena', **kw):
    k = dict(shirt=(0.95, 0.45, 0.65), pants=(0.55, 0.4, 0.8), hair=(0.35, 0.2, 0.08), hair_style='pigtails', scale=0.62)
    k.update(kw)
    return make_char(name, **k)

def mama(name='mama', **kw):
    k = dict(shirt=(0.72, 0.42, 0.92), pants=(0.25, 0.3, 0.5), hair=(0.3, 0.17, 0.07), hair_style='mom', scale=1.0)
    k.update(kw)
    return make_char(name, **k)

def mayor(name='mayor'):
    return make_char(name, (0.14, 0.14, 0.2), (0.12, 0.12, 0.16), hair=(0.5, 0.5, 0.5), hair_style='bald', hat='top',
                     beard=True, logo=(0.85, 0.7, 0.15))

def becker(name='becker'):
    return make_char(name, (0.55, 0.65, 0.9), (0.55, 0.65, 0.9), skin=(0.98, 0.84, 0.70), hair=(0.85, 0.85, 0.85),
                     hair_style='bald', hat='nightcap', beard=True)

def sitter(c, top, scale=1.0, sleep=True, f=1):
    seat_char(c, top, scale)
    pose(c, f, 'sitsleep' if sleep else 'sit')
    eyes(c, f, 'closed' if sleep else 'open')

# ---------- sets used by several shots ----------
def home_village(kind, f0, f1, rows=(-2, 2), cols=(-3, 3), sleepers=0.75, seed=7, kid_height=None, kid_sleep=True,
                 far=True, lights=0.55):
    """Village with the kid's house at (0,0). With kid_height the kid sits on his pole above the roof."""
    houses, sl = village(kind, rows=rows, cols=cols, sleepers=sleepers, seed=seed, f0=f0, f1=f1,
                         exclude=(), far=far, lights=lights)
    # remove a random sleeper from the home house if one was placed there
    out = dict(houses=houses, sleepers=sl)
    home = houses[(0, 0)]
    for c, p, ij in list(sl):
        if ij == (0, 0):
            for o in [p] + list(p.children_recursive):
                o.hide_render = True; o.hide_viewport = True
            sl.remove((c, p, ij))
    out['home'] = home
    bpy.context.view_layer.update()
    if kid_height is not None:
        length = HOME_HOLE.z + kid_height + 2.0
        proot, top = make_pole('homepole', length, (HOME_HOLE.x, HOME_HOLE.y, -2.0))
        k = kid('kid')
        sitter(k, top, KS, sleep=kid_sleep, f=f0)
        out.update(pole=proot, top=top, kid=k, pole_len=length, seat_z=HOME_HOLE.z + kid_height)
    return out

def bed_set(kind='night', kid_on=True, sleep=False, f0=1, birthday=False, **kw):
    b = bedroom(BR, kind, birthday=birthday, **kw)
    sky(kind, strength=0.6)
    if kid_on:
        k = kid('kid')
        sitter(k, b['top'], KS, sleep=sleep, f=f0)
        b['kid'] = k
    # a hint of the village outside the window
    for i, (dx, dy) in enumerate([(14, -6), (16, 6), (22, 0)]):
        house(f'outside{i}', (BR[0] + dx, BR[1] + dy, -4), night=kind in ('night', 'midnight', 'dusk'), hole=False, simple=False)
    ground(kind).location = (BR[0], BR[1], -4.5)
    return b

def pole_z(b, rise=0.0):
    return SEAT_REST - b['pole_len'] + rise

def rise_pole(b, frames_rises, interp='BEZIER'):
    for f, r in frames_rises:
        key(b['pole'], f, loc=(POLE_BR[0] - BR[0], POLE_BR[1] - BR[1], pole_z(b, r)))
    ease_all(b['pole'])

# ======================================================================
# shot builders: fn(t0, t1) -> builds the scene; F(t) gives the frame
# ======================================================================

def s_intro(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('dusk')
    v = home_village('dusk', f0, f1, kid_height=4.5, sleepers=0.6, lights=0.7)
    H = HOME_HOLE
    camera('cam', [(f0, H + V(8, -30, 7), H + V(0, 0, 3.5)), (f1, H + V(3.5, -11, 4.5), H + V(0, 0, 4.6))], lens=32, dof=True, fstop=5.6, target_obj=v['kid'].head)
    talk_none = None

def s_bed_rise(t0, t1):
    f0, f1 = F(t0), F(t1)
    b = bed_set('night', sleep=True, f0=f0)
    k = b['kid']
    rise_pole(b, [(f0, 0), (f0 + 10, 0.05), (f1, 2.6)])
    blanket = bpy.data.objects.get('bed_blanket')
    camera('cam', [(f0, V(301.6, -3.2, 0.9), V(299.2, 0.6, 1.6)), (f1, V(301.0, -2.6, 0.7), V(299.2, 0.6, 3.6))], lens=20, shake=0.01)
    zzz('z', (299.6, 0.4, 2.3), f0, f1, size=0.25)

def s_sunrise_down(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('sunrise')
    v = home_village('sunrise', f0, f1, kid_height=9, sleepers=0.55)
    p = v['pole']; base = p.location.copy()
    key(p, f0, loc=base); key(p, f1, loc=base - V(0, 0, 5.5)); ease_all(p)
    for c, sp, ij in v['sleepers']:
        key(sp, f1, loc=sp.location - V(0, 0, 3.0))
    H = HOME_HOLE
    camera('cam', [(f0, H + V(9, -14, 12), H + V(0, 0, 9)), (f1, H + V(7, -12, 5), H + V(0, 0, 4))], lens=28, dof=True, fstop=8, target_obj=v['kid'].head)

def s_pole_tilt(t0, t1):
    f0, f1 = F(t0), F(t1)
    b = bed_set('dusk', sleep=False, f0=f0)
    k = b['kid']; pose(k, f0, 'sit'); eyes(k, f0, 'open'); mouth(k, f0, 0.0)
    eyes(k, F(t0 + 1.2), 'open'); eyes(k, F(t0 + 1.4), 'squint'); mouth(k, F(t0 + 1.2), 0.0); mouth(k, F(t0 + 1.5), 0.9); mouth(k, F(t1 - 0.1), 0.2)
    key(k.arms[1], F(t0 + 1.2), rot=(-30, 0, -5)); key(k.arms[1], F(t0 + 1.6), rot=(-20, 150, 0))
    camera('cam', [(f0, V(300.4, -1.4, 0.7), V(299.2, 0.6, 0.8)), (f1, V(300.9, -1.9, 1.5), V(299.2, 0.6, 2.2))], lens=24, dof=True, fstop=2.8, target_obj=k.head)

def s_bracket(t0, t1):
    f0, f1 = F(t0), F(t1)
    b = bed_set('dusk', sleep=False, f0=f0)
    k = b['kid']; pose(k, f0, 'sit')
    n = b['nut']
    key(n, f0, rot=(90, 0, 0)); key(n, f1, rot=(90, 0, 720))
    for fc in fcurves(n):
        for kp in fc.keyframe_points: kp.interpolation = 'LINEAR'
    nw = n.matrix_world.translation
    tgt = V(POLE_BR[0], POLE_BR[1] - 0.3, 0.92)
    camera('cam', [(f0, tgt + V(0.5, -0.9, 0.15), tgt), (f1, tgt + V(-0.3, -0.75, 0.1), tgt)], lens=50, dof=True, fstop=2.0)

def s_sits(t0, t1):
    f0, f1 = F(t0), F(t1)
    b = bed_set('dusk', sleep=False, f0=f0)
    k = b['kid']
    pose(k, f0, 'sit'); pose(k, F(t0 + 0.5), 'sit', arms=((-30, 0, 5), (0, 150, 0)))
    eyes(k, f0, 'open'); eyes(k, F(t0 + 0.5), 'happy'); mouth(k, f0, 0.3, 1.3)
    rise_pole(b, [(f0, 0), (F(t0 + 0.3), 0.08), (F(t0 + 0.6), 0.0)])
    camera('cam', [(f0, V(301.3, -2.6, 1.6), V(299.2, 0.6, 1.6)), (f1, V(300.9, -2.0, 1.7), V(299.2, 0.6, 1.8))], lens=30, dof=True, fstop=2.8, target_obj=k.head)

def s_roof_hole(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('dusk')
    v = home_village('dusk', f0, f1, sleepers=0.0, rows=(-1, 1), cols=(-2, 2))
    H = HOME_HOLE
    a0, a1 = -60, 10
    fr = []
    for i, f in enumerate((f0, (f0 + f1) // 2, f1)):
        a = math.radians(a0 + (a1 - a0) * i / 2)
        fr.append((f, H + V(5.5 * math.sin(a), -5.5 * math.cos(a), 3.0 - 0.6 * i), H))
    camera('cam', fr, lens=30, dof=True, fstop=4)

def s_pole_emerges(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('night')
    v = home_village('night', f0, f1, kid_height=0.0, sleepers=0.0, rows=(-1, 1), cols=(-2, 2))
    p = v['pole']; base = p.location.copy()
    key(p, f0, loc=base - V(0, 0, 1.8)); key(p, f1, loc=base + V(0, 0, 2.6)); ease_all(p)
    H = HOME_HOLE
    camera('cam', [(f0, H + V(2.5, -5.5, 0.8), H + V(0, 0, 0.6)), (f1, H + V(2.8, -6.0, 1.4), H + V(0, 0, 2.8))], lens=30, dof=True, fstop=4, target_obj=v['kid'].head)

def s_midnight_wide(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('midnight')
    v = home_village('midnight', f0, f1, kid_height=4.0, rows=(-3, 3), cols=(-4, 4), sleepers=0.9)
    camera('cam', [(f0, V(10, -58, 14), V(0, 0, 10)), (f1, V(4, -46, 30), V(0, 4, 9))], lens=30)

def s_snore(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('night')
    v = home_village('night', f0, f1, rows=(-1, 1), cols=(-1, 1), sleepers=0.0)
    h = v['houses'][(1, 0)]
    rng = random.Random(3)
    c, p = sleeper('snorer', h, 3.0, rng, f0=f0, f1=f1, char_kw=dict(shirt=(0.3, 0.6, 0.35), hair_style='bald', beard=True, hat='nightcap'))
    # snore: mouth open/close, body swells
    f = f0
    while f < f1:
        mouth(c, f, 0.1); mouth(c, f + 10, 0.9, 1.2); key(c.body, f, scale=1.0); key(c.body, f + 10, scale=(1.06, 1.06, 1.03))
        f += 20
    hw = h.matrix_world.translation + V(HOLE[0], HOLE[1], HH + roof_z(HOLE[1]) + 3.0)
    zzz('z', hw + V(0.4, -0.3, 1.8), f0, f1, size=0.4)
    camera('cam', [(f0, hw + V(2.6, -3.4, 1.6), hw + V(0, 0, 1.0)), (f1, hw + V(1.8, -2.7, 1.4), hw + V(0, 0, 1.1))], lens=35, dof=True, fstop=2.8, target_obj=c.head)

def s_balloons(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('midnight')
    v = home_village('midnight', f0, f1, kid_height=4.0, rows=(-4, 3), cols=(-5, 5), sleepers=0.95, seed=11)
    camera('cam', [(f0, V(0, -20, 26), V(0, 8, 10)), (f1, V(0, -70, 60), V(0, 10, 4))], lens=26)

def s_mayor(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('night')
    v = home_village('night', f0, f1, rows=(-1, 1), cols=(-1, 1), sleepers=0.0)
    h = v['houses'][(-1, 0)]
    base = h.matrix_world.translation + V(HOLE[0], HOLE[1], 0)
    plat = empty('plat', base + V(0, 0, HH + roof_z(HOLE[1]) + 3.5))
    cyl('platform', 0.9, 0.15, (0, 0, 0), mat('platm', (0.75, 0.15, 0.12), rough=0.5), plat)
    for i in range(12):
        a = i / 12 * 6.283; r = 0.6 + 0.25 * (i % 2)
        cyl(f'mp{i}', 0.05, 6.0, (r * math.cos(a), r * math.sin(a), -3.0), mat('pole_wood', WOOD, rough=0.55), plat, rot=(math.radians(3 * math.sin(a)), math.radians(3 * math.cos(a)), 0))
    m = mayor()
    m.root.parent = plat; m.root.location = (0, 0.1, 0.2 - 1.0)
    pose(m, f0, 'hug'); eyes(m, f0, 'wide'); brows(m, f0, 'worried'); mouth(m, f0, 0.25, 0.8)
    noise(m.body, 'rotation_euler', strength=0.06, scale=1.5)
    for e in m.arms: noise(e, 'rotation_euler', strength=0.08, scale=1.5)
    key(plat, f0, loc=plat.location); key(plat, f1, loc=plat.location + V(0, 0, 0.3)); ease_all(plat)
    hd = plat.location + V(0, 0, 1.4)
    camera('cam', [(f0, hd + V(3.0, -6.0, 1.0), hd), (f1, hd + V(1.6, -3.4, 0.4), hd + V(0, 0, 0.1))], lens=32, dof=True, fstop=3.5, target_obj=m.head)

def s_babies(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('night')
    v = home_village('night', f0, f1, rows=(-1, 1), cols=(-1, 1), sleepers=0.0)
    h = v['houses'][(1, -1)]
    rng = random.Random(5)
    c, p = sleeper('mom2', h, 3.2, rng, f0=f0, f1=f1, char_kw=dict(shirt=(0.95, 0.7, 0.3), hair_style='long', hat=None))
    pose(c, f0, 'hug', neck=(20, 0, 5))
    baby = make_char('baby', (0.75, 0.9, 1.0), (0.75, 0.9, 1.0), hair_style='bald', hair=(0.9, 0.75, 0.4), scale=0.38, hat='nightcap')
    baby.root.parent = c.body; baby.root.location = (0, -0.55, -0.15); baby.root.rotation_euler = (0, 0, 0.2)
    pose(baby, f0, 'sitsleep'); eyes(baby, f0, 'closed'); mouth(baby, f0, 0.2, 0.6)
    hw = h.matrix_world.translation + V(HOLE[0], HOLE[1], HH + roof_z(HOLE[1]) + 3.2)
    zzz('z', hw + V(0.5, -0.2, 1.4), f0, f1, size=0.22)
    camera('cam', [(f0, hw + V(-1.8, -3.6, 1.2), hw + V(0, 0, 0.9)), (f1, hw + V(-1.2, -2.8, 1.1), hw + V(0, 0, 0.9))], lens=35, dof=True, fstop=2.8, target_obj=baby.head)

def s_becker(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('night')
    v = home_village('night', f0, f1, rows=(-1, 1), cols=(-1, 1), sleepers=0.0)
    h = v['houses'][(0, 1)]
    rng = random.Random(9)
    c, p = sleeper('becker', h, 3.5, rng, f0=f0, f1=f1, spin=2.2, char_kw=dict(shirt=(0.55, 0.65, 0.9), pants=(0.55, 0.65, 0.9), skin=(0.98, 0.84, 0.7), hair=(0.85, 0.85, 0.85), hair_style='bald', hat='nightcap', beard=True))
    f = f0
    while f < f1:
        mouth(c, f, 0.05); mouth(c, f + 8, 1.0, 1.3); f += 16
    hw = h.matrix_world.translation + V(HOLE[0], HOLE[1], HH + roof_z(HOLE[1]) + 3.5)
    zzz('z', hw + V(0.3, -0.3, 1.9), f0, f1, size=0.4)
    camera('cam', [(f0, hw + V(-3.5, -4.5, 0.5), hw + V(0, 0, 1.1)), (f1, hw + V(2.5, -4.8, 1.2), hw + V(0, 0, 1.1))], lens=32, dof=True, fstop=3.2, target_obj=c.head)

def s_nut_loosen(t0, t1):
    f0, f1 = F(t0), F(t1)
    b = bed_set('midnight', kid_on=False, f0=f0, lamp=False)
    rise_pole(b, [(f0, 6.0), (f1, 6.0)])
    n = b['nut']
    key(n, f0, loc=(0, -0.2, 0), rot=(90, 0, 0)); key(n, f1, loc=(0, -0.32, 0), rot=(90, 0, -400)); ease_all(n)
    tgt = V(POLE_BR[0], POLE_BR[1] - 0.35, 0.92)
    camera('cam', [(f0, tgt + V(-0.6, -0.9, 0.25), tgt), (f1, tgt + V(-0.25, -0.55, 0.12), tgt)], lens=50, dof=True, fstop=2.0)

def s_empty_hole(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('morning')
    v = home_village('morning', f0, f1, sleepers=0.0, rows=(-1, 1), cols=(-2, 2))
    H = HOME_HOLE
    # a lonely pigeon on the ridge
    camera('cam', [(f0, H + V(-3.5, -7.5, 2.0), H), (f1, H + V(-1.8, -4.2, 1.6), H)], lens=35, dof=True, fstop=3.5)

def s_street(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('morning')
    v = home_village('morning', f0, f1, sleepers=0.0, rows=(-1, 1), cols=(-2, 2))
    rng = random.Random(21)
    for i in range(5):
        c = make_char(f'walker{i}', rng.choice(SHIRTS), rng.choice(PANTS), skin=rng.choice(SKINS), hair=rng.choice(HAIRS),
                      hair_style=rng.choice(['short', 'long', 'bun', 'bald']), loc=(-14 + i * 6.5, -4.2 + (i % 2) * 0.9, 0.12), rot_z=math.radians(90 if i % 2 else -90))
        x0 = c.root.location.x; d = (1 if i % 2 else -1)
        key(c.root, f0, loc=(x0, c.root.location.y, 0.12)); key(c.root, f1, loc=(x0 - d * 4.0, c.root.location.y, 0.12))
        for fc in fcurves(c.root):
            for kp in fc.keyframe_points: kp.interpolation = 'LINEAR'
        walk(c, f0, f1)
        pose(c, f0, 'phone' if i in (1, 3) else 'stand') if i in (1, 3) else None
        key(c.neck, f0, rot=(25, 0, 0))
    camera('cam', [(f0, V(-3, -14, 2.0), V(0, -4, 2.0)), (f1, V(2, -14, 2.2), V(1.5, -4, 2.0))], lens=30, dof=True, fstop=4)

def s_nobody_up(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('morning')
    v = home_village('morning', f0, f1, sleepers=0.0, rows=(-1, 1), cols=(-2, 2))
    rng = random.Random(4)
    cs = []
    for i, (x, y) in enumerate([(-1.0, -4.0), (1.0, -4.5), (0.0, -3.5)]):
        c = make_char(f'p{i}', rng.choice(SHIRTS), rng.choice(PANTS), skin=rng.choice(SKINS), hair=rng.choice(HAIRS),
                      hair_style=rng.choice(['short', 'long', 'bun']), loc=(x, y, 0.12), rot_z=math.radians(rng.uniform(-40, 40)))
        pose(c, f0, 'phone'); key(c.neck, f0, rot=(35, 0, 0))
        cs.append(c)
    camera('cam', [(f0, V(0.2, -6.8, 0.4), V(0, 2, 9)), (f1, V(0.0, -6.6, 0.35), V(0.3, 2, 11))], lens=18)

def s_kid_intro(t0, t1, with_lena=False):
    f0, f1 = F(t0), F(t1)
    b = bed_set('day', kid_on=False, f0=f0)
    k = kid('kid', loc=(300.2, -1.2, 0.0), rot_z=math.radians(15))
    pose(k, f0, 'stand'); eyes(k, f0, 'open'); brows(k, f0, 'up')
    pose(k, F(t0 + 0.3), 'wave'); key(k.arms[1], F(t0 + 0.55), rot=(0, 130, 0)); key(k.arms[1], F(t0 + 0.8), rot=(0, 165, 0)); key(k.arms[1], F(t0 + 1.05), rot=(0, 135, 0))
    talk(k, f0, f1, ENV)
    if with_lena:
        l = lena('lena', loc=(301.3, -1.0, 0.0), rot_z=math.radians(-10))
        key(l.root, f0, loc=(302.8, -1.0, 0.0)); key(l.root, F(t0 + 0.45), loc=(301.3, -1.0, 0.0)); ease_all(l.root)
        walk(l, f0, F(t0 + 0.45), stride=40, period=8)
        pose(l, F(t0 + 0.5), 'handsup'); eyes(l, F(t0 + 0.5), 'happy'); mouth(l, f0, 0.5, 1.2)
        key(l.root, F(t0 + 0.6), loc=(301.3, -1.0, 0.0)); key(l.root, F(t0 + 0.75), loc=(301.3, -1.0, 0.35)); key(l.root, F(t0 + 0.9), loc=(301.3, -1.0, 0.0))
        cam = [(f0, V(300.9, -4.6, 1.3), V(300.7, -1.1, 1.1)), (f1, V(300.8, -4.3, 1.25), V(300.7, -1.1, 1.05))]
    else:
        cam = [(f0, V(300.4, -4.0, 1.3), V(300.2, -1.2, 1.35)), (f1, V(300.3, -3.4, 1.35), V(300.2, -1.2, 1.4))]
    camera('cam', cam, lens=30, dof=True, fstop=2.8, target_obj=k.head)

def s_kid_screws(t0, t1):
    f0, f1 = F(t0), F(t1)
    b = bed_set('day', kid_on=False, f0=f0)
    k = kid('kid', loc=(POLE_BR[0] + 0.15, POLE_BR[1] - 1.15, 0.0), rot_z=0)
    pose(k, f0, 'crouch')
    key(k.root, f0, loc=k.root.location); key(k.root, f0, loc=(k.root.location.x, k.root.location.y, -0.15))
    n = b['nut']
    f = f0; ang = 0
    while f < F(t1 - 1.0):
        key(n, f, rot=(90, 0, ang)); key(k.arms[1], f, rot=(-75, 0, -10))
        ang += 180; f += 10
        key(n, f, rot=(90, 0, ang)); key(k.arms[1], f, rot=(-70, 0, 30))
    f2 = F(t1 - 0.9)
    pose(k, f2, 'crouch'); pose(k, f2 + 8, 'stand', arms=((0, -30, 30), (0, 150, 0)))
    key(k.root, f2 + 8, loc=(k.root.location.x, k.root.location.y, 0.0))
    eyes(k, f0, 'open'); eyes(k, f2 + 6, 'happy'); mouth(k, f2 + 4, 0.4, 1.3); brows(k, f2, 'up')
    tgt = V(POLE_BR[0], POLE_BR[1] - 0.6, 0.7)
    camera('cam', [(f0, tgt + V(2.4, -3.0, 0.9), tgt), (f2, tgt + V(2.0, -2.6, 0.8), tgt), (f1, tgt + V(2.2, -3.2, 1.2), tgt + V(0.1, -0.4, 1.0))], lens=26, dof=True, fstop=2.8, target_obj=k.head)

def s_mama_checks(t0, t1, again=False):
    f0, f1 = F(t0), F(t1)
    b = bed_set('dusk', kid_on=True, sleep=False, f0=f0)
    k = b['kid']; pose(k, f0, 'sit'); eyes(k, f0, 'open')
    m = mama('mama', loc=(POLE_BR[0] + 0.3, POLE_BR[1] - 1.5, 0.0), rot_z=math.radians(10))
    pose(m, f0, 'stand'); pose(m, F(t0 + 0.4), 'crouch'); key(m.root, F(t0 + 0.4), loc=(m.root.location.x, m.root.location.y, -0.25))
    n = b['nut']
    key(n, F(t0 + 0.6), rot=(90, 0, 0)); key(n, F(t0 + 1.2), rot=(90, 0, 120))
    key(m.arms[1], F(t0 + 0.6), rot=(-75, 0, -10)); key(m.arms[1], F(t0 + 1.2), rot=(-70, 0, 30))
    eyes(m, f0, 'open'); brows(m, f0, 'neutral')
    key(k.neck, f0, rot=(25, 0, 0))
    if again:
        eyes(k, F(t0 + 1.3), 'happy'); mouth(k, F(t0 + 1.3), 0.35, 1.3)
        key(k.neck, F(t0 + 1.6), rot=(25, 0, 0)); key(k.neck, F(t0 + 1.8), rot=(10, 0, 0)); key(k.neck, F(t0 + 2.0), rot=(25, 0, 0))
        pose(m, F(t1 - 0.8), 'stand'); key(m.root, F(t1 - 0.8), loc=(m.root.location.x, m.root.location.y, 0.0))
        eyes(m, F(t1 - 0.6), 'happy'); mouth(m, F(t1 - 0.6), 0.3, 1.3)
    else:
        eyes(k, F(t0 + 1.3), 'squint')
    camera('cam', [(f0, V(302.5, -2.6, 2.0), V(299.6, 0.0, 1.2)), (f1, V(302.2, -2.2, 1.9), V(299.5, 0.1, 1.3))], lens=26, dof=True, fstop=3.2, target_obj=m.head)

def s_birthday(t0, t1):
    f0, f1 = F(t0), F(t1)
    b = bed_set('dusk', kid_on=False, birthday=True, f0=f0)
    k = kid('kid', loc=(300.3, -1.0, 0.0), rot_z=math.radians(-60), hat='party')
    m = mama('mama', loc=(301.8, -0.2, 0.0), rot_z=math.radians(110))
    pose(k, f0, 'stand'); pose(m, f0, 'reach')
    eyes(k, f0, 'open'); brows(k, f0, 'neutral')
    fs = F(52.9)
    pose(k, fs, 'stand'); pose(k, fs + 6, 'stop')
    eyes(k, fs + 6, 'squint'); brows(k, fs + 6, 'up')
    pose(m, fs + 4, 'reach'); pose(m, fs + 12, 'hips')
    eyes(m, fs + 12, 'wide'); brows(m, fs + 12, 'up'); mouth(m, fs + 12, 0.4, 0.7)
    talk(k, fs, f1, ENV)
    camera('cam', [(f0, V(299.6, -4.0, 1.5), V(301.0, -0.6, 1.3)), (f1, V(299.9, -3.3, 1.4), V(300.8, -0.7, 1.35))], lens=26, dof=True, fstop=3.2, target_obj=k.head)

def s_kitchen(t0, t1, keks_mode='ceiling', focus='wide', lena_on=True, mama_on=False, zz=False):
    f0, f1 = F(t0), F(t1)
    kk = kitchen(KIT, 'day')
    sky('day', strength=0.5)
    d = make_dog('keks', scale=0.75)
    kx, ky = KIT[0] + 0.3, KIT[1] - 0.6
    d.root.location = (kx, ky + 0.2, 2.98 - 0.05 * 0.75); d.root.rotation_euler = (0, math.radians(180), math.radians(25))
    for i, h in enumerate(d.legs): key(h, f0, rot=(0, (-1) ** i * 15, 0))
    dog_eyes(d, f0, 'closed'); key(d.jaw, f0, rot=(-10, 0, 0))
    # gentle drift and snoring
    key(d.root, f0, loc=d.root.location); key(d.root, f1, loc=d.root.location.copy() + V(0.15, 0.05, 0)); ease_all(d.root)
    f = f0
    while f < f1:
        key(d.body, f, scale=1.0); key(d.body, f + 14, scale=(1.04, 1.02, 1.06)); f += 28
    if zz:
        zzz('z', (kx + 0.4, ky, 2.2), f0, f1, size=0.25)
    cs = {}
    if lena_on:
        l = lena('lena', loc=(KIT[0] - 1.0, KIT[1] - 0.6, 0.38), rot_z=math.radians(-90))
        pose(l, f0, 'sit'); key(l.neck, f0, rot=(-25, 0, 10)); eyes(l, f0, 'open')
        cs['lena'] = l
    if mama_on:
        m = mama('mama', loc=(KIT[0] + 1.6, KIT[1] - 1.8, 0.0), rot_z=math.radians(30))
        pose(m, f0, 'laugh'); eyes(m, f0, 'happy'); mouth(m, f0, 0.6, 1.4)
        f = f0
        while f < f1:
            key(m.body, f, rot=(-8, 0, 0)); key(m.body, f + 5, rot=(-2, 0, 0)); f += 10
        pose(m, f0 + 6, 'laugh', arms=((-20, -20, 0), (-150, 0, 20)))
        cs['mama'] = m
    if focus == 'wide':
        camera('cam', [(f0, V(KIT[0] + 2.8, KIT[1] - 3.4, 1.0), V(kx, ky, 1.6)), (f1, V(KIT[0] + 2.4, KIT[1] - 3.0, 1.2), V(kx, ky, 2.2))], lens=20, dof=True, fstop=4, target_obj=d.head)
    elif focus == 'dog':
        camera('cam', [(f0, V(kx + 1.4, ky - 1.6, 1.9), V(kx, ky + 0.2, 2.5)), (f1, V(kx + 1.0, ky - 1.2, 2.0), V(kx, ky + 0.2, 2.5))], lens=30, dof=True, fstop=2.4, target_obj=d.head)
    elif focus == 'mama':
        m = cs['mama']
        camera('cam', [(f0, V(KIT[0] + 0.8, KIT[1] - 4.2, 1.4), V(KIT[0] + 1.6, KIT[1] - 1.8, 1.6)), (f1, V(KIT[0] + 1.0, KIT[1] - 3.6, 1.4), V(KIT[0] + 1.5, KIT[1] - 1.8, 1.8))], lens=26, dof=True, fstop=3.2, target_obj=m.head)
    return d

def s_night_rattle(t0, t1, mode='wide'):
    f0, f1 = F(t0), F(t1)
    sky('night')
    v = home_village('night', f0, f1, kid_height=4.0, rows=(-1, 1), cols=(-2, 2), sleepers=0.5)
    p = v['pole']; k = v['kid']
    noise(p, 'location', strength=0.06 if mode == 'wide' else 0.12, scale=1.2, idx=(0, 1, 2))
    H = HOME_HOLE
    if mode == 'wide':
        camera('cam', [(f0, H + V(5, -10, 6), H + V(0, 0, 4)), (f1, H + V(3.2, -7, 5.5), H + V(0, 0, 4.3))], lens=30, dof=True, fstop=4, target_obj=k.head)

def s_ruck(t0, t1, which=0):
    f0, f1 = F(t0), F(t1)
    sky('night')
    v = home_village('night', f0, f1, kid_height=4.0, rows=(-1, 1), cols=(-1, 1), sleepers=0.3)
    p = v['pole']; k = v['kid']; base = p.location.copy()
    key(p, f0, loc=base); key(p, f0 + 2, loc=base - V(0, 0, 0.45)); key(p, f0 + 9, loc=base - V(0, 0, 0.3)); ease_all(p)
    H = HOME_HOLE
    if which == 0:   # at the roof hole
        camera('cam', [(f0, H + V(1.4, -2.2, 0.8), H + V(0, 0, 0.6)), (f1, H + V(1.3, -2.0, 0.8), H + V(0, 0, 0.6))], lens=35, shake=0.04, dof=True, fstop=2.8)
    elif which == 1:  # the kid jolts
        eyes(k, f0, 'closed'); eyes(k, f0 + 3, 'squint')
        camera('cam', [(f0, H + V(1.6, -2.6, 4.6), H + V(0, 0, 4.6)), (f1, H + V(1.5, -2.4, 4.6), H + V(0, 0, 4.6))], lens=40, shake=0.05, dof=True, fstop=2.8, target_obj=k.head)
    else:  # low angle up the pole
        camera('cam', [(f0, H + V(0.7, -0.9, 0.5), H + V(0, 0, 6)), (f1, H + V(0.6, -0.8, 0.5), H + V(0, 0, 6))], lens=18, shake=0.05)

def s_screw_floor(t0, t1):
    f0, f1 = F(t0), F(t1)
    b = bed_set('morning', kid_on=True, sleep=False, f0=f0)
    n = b['nut']
    # the wing nut lies on the floor
    n.parent = None
    key(n, f0, loc=(POLE_BR[0] + 0.5, POLE_BR[1] - 1.5, 0.05), rot=(0, 0, 30))
    tgt = V(POLE_BR[0] + 0.5, POLE_BR[1] - 1.5, 0.05)
    k = b['kid']; pose(k, f0, 'lookdown'); eyes(k, f0, 'open'); brows(k, f0, 'worried')
    camera('cam', [(f0, tgt + V(0.9, -1.0, 0.35), tgt), (F(73.1), tgt + V(0.5, -0.6, 0.25), tgt), (f1, tgt + V(0.4, -0.5, 0.22), tgt)], lens=40, dof=True, fstop=1.8)

def s_teeth(t0, t1):
    f0, f1 = F(t0), F(t1)
    b = bed_set('morning', kid_on=False, f0=f0)
    # a loose pole lying across the floor, its knob end towards camera with bite marks
    p = empty('loose', (301.0, -1.2, 0.09), rot=(0, math.radians(90), math.radians(25)))
    cyl('loose_shaft', 0.075, 4.0, (0, 0, -2.0), mat('pole_wood', WOOD, rough=0.55), p, verts=16)
    sphere('loose_knob', 0.14, (0, 0, 0), mat('pole_knob', (0.35, 0.2, 0.1), rough=0.4), p)
    dark = mat('bite', (0.12, 0.07, 0.04), rough=0.3)
    slob = mat('slobber', (0.9, 0.95, 1.0), rough=0.02, spec=1.0, alpha=1.0)
    rng = random.Random(2)
    for i in range(10):
        a = i / 10 * 6.28
        box(f'bite{i}', (0.05, 0.03, 0.03), (0.075 * math.cos(a), 0.075 * math.sin(a), -0.25 - 0.06 * (i % 3)), dark, p, bev=0.01, rot=(0, 0, a))
    for i in range(5):
        sphere(f'slob{i}', 0.025, (0.08 * math.cos(i), 0.08 * math.sin(i), -0.18 - 0.05 * i), slob, p)
    tgt = V(301.0, -1.2, 0.09) + V(-0.25 * math.cos(math.radians(25)), -0.25 * math.sin(math.radians(25)), 0)
    camera('cam', [(f0, tgt + V(0.1, -0.9, 0.35), tgt), (f1, tgt + V(-0.25, -0.6, 0.2), tgt)], lens=55, dof=True, fstop=1.8)

def s_kid_scared(t0, t1, lena_on=False):
    f0, f1 = F(t0), F(t1)
    b = bed_set('morning' if not lena_on else 'dusk', kid_on=True, sleep=False, f0=f0)
    k = b['kid']; pose(k, f0, 'hug'); eyes(k, f0, 'wide'); brows(k, f0, 'worried'); mouth(k, f0, 0.15, 0.7)
    noise(k.body, 'rotation_euler', strength=0.02, scale=2)
    if lena_on:
        l = lena('lena', loc=(POLE_BR[0] + 0.75, POLE_BR[1] - 0.9, 0.55), rot_z=math.radians(60))
        pose(l, f0, 'stand', arms=((-60, 0, -40), (-110, 0, 30))); eyes(l, f0, 'squint'); brows(l, f0, 'angry')
        talk(l, f0, f1, ENV, gain=0.6)
        key(k.neck, f0, rot=(0, 0, -20))
        camera('cam', [(f0, V(301.3, -2.0, 1.75), V(299.7, 0.4, 1.8)), (f1, V(301.0, -1.6, 1.75), V(299.6, 0.4, 1.85))], lens=30, dof=True, fstop=2.8, target_obj=l.head)
    else:
        talk(k, f0, f1, ENV, gain=0.5)
        camera('cam', [(f0, V(300.4, -2.6, 1.9), V(299.2, 0.6, 2.0)), (f1, V(299.9, -1.5, 2.0), V(299.2, 0.6, 2.05))], lens=30, dof=True, fstop=2.4, target_obj=k.head)

def s_three_screws(t0, t1):
    f0, f1 = F(t0), F(t1)
    b = bed_set('night', kid_on=False, f0=f0)
    n0 = b['nut']; br = b['bracket']
    metal = mat('steel', (0.7, 0.72, 0.75), rough=0.3, metal=1.0)
    nuts = [n0]
    for i, dz in enumerate((-0.2, 0.2)):
        r, n = bracket(f'extra{i}', (POLE_BR[0] - BR[0], POLE_BR[1] - 0.2 - BR[1], 0.92), b['root'])
        r.rotation_euler = (0, 0, math.radians(110 * (1 if i else -1)))
        nuts.append(n)
    for i, n in enumerate(nuts):
        fa = F(t0 + 0.2 + 0.55 * i)
        key(n, f0, rot=(90, 0, 0)); key(n, fa, rot=(90, 0, 0)); key(n, fa + 10, rot=(90, 0, 540))
        r = n.parent; key(r, f0, scale=0.001 if i else 1.0); key(r, fa - 4, scale=0.001 if i else 1.0); key(r, fa, scale=1.0)
    tgt = V(POLE_BR[0], POLE_BR[1] - 0.25, 0.92)
    camera('cam', [(f0, tgt + V(0.4, -1.1, 0.2), tgt), (f1, tgt + V(0.2, -0.9, 0.15), tgt)], lens=45, dof=True, fstop=2.4)

def s_stay_awake(t0, t1, fall=False):
    f0, f1 = F(t0), F(t1)
    b = bed_set('night', kid_on=True, sleep=False, f0=f0)
    k = b['kid']; pose(k, f0, 'sit')
    if not fall:
        eyes(k, f0, 'wide'); brows(k, f0, 'angry')
        key(k.neck, f0, rot=(0, 0, 0))
        for i, f in enumerate(range(F(t0 + 1.0), f1, 18)):
            key(k.neck, f, rot=(0, 0, 0)); key(k.neck, f + 8, rot=(25, 0, 0)); key(k.neck, f + 11, rot=(-5, 0, 0))
            eyes(k, f, 'wide'); eyes(k, f + 8, 'squint'); eyes(k, f + 11, 'wide')
    else:
        eyes(k, f0, 'squint'); eyes(k, F(t0 + 0.6), 'closed'); key(k.neck, f0, rot=(10, 0, 0)); key(k.neck, F(t0 + 0.8), rot=(35, 0, 8))
        pose(k, F(t0 + 0.8), 'sitsleep')
        zzz('z', (299.6, 0.4, 2.3), F(t0 + 0.9), f1, size=0.22)
    camera('cam', [(f0, V(300.6, -2.0, 1.95), V(299.2, 0.6, 1.95)), (f1, V(300.3, -1.6, 1.95), V(299.2, 0.6, 1.95))], lens=30, dof=True, fstop=2.4, target_obj=k.head)

def s_wake_high(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('midnight')
    v = home_village('midnight', f0, f1, kid_height=24.0, rows=(-3, 2), cols=(-3, 3), sleepers=0.8)
    k = v['kid']
    eyes(k, f0, 'closed'); eyes(k, F(t0 + 0.6), 'closed'); eyes(k, F(t0 + 0.75), 'wide')
    pose(k, F(t0 + 0.6), 'sitsleep'); pose(k, F(t0 + 0.8), 'flail'); brows(k, F(t0 + 0.75), 'worried'); mouth(k, F(t0 + 0.8), 0.6, 0.7)
    hd = HOME_HOLE + V(0, 0, 24 + 1.2)
    camera('cam', [(f0, hd + V(2.5, -3.5, 0.5), hd), (f1, hd + V(5.5, -7.5, 3.5), hd + V(0, 0, -2.5))], lens=28, dof=True, fstop=4, target_obj=k.head)

def s_look_down(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('midnight')
    v = home_village('midnight', f0, f1, kid_height=24.0, rows=(-2, 2), cols=(-2, 2), sleepers=0.7)
    k = v['kid']; pose(k, f0, 'lookdown'); eyes(k, f0, 'wide')
    hd = HOME_HOLE + V(0, 0, 24)
    camera('cam', [(f0, hd + V(1.3, -0.9, 1.4), HOME_HOLE), (f1, hd + V(1.2, -0.8, 1.3), HOME_HOLE + V(0.1, 0, 0))], lens=24)

def s_slides_out(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('midnight')
    v = home_village('midnight', f0, f1, kid_height=22.0, rows=(-1, 1), cols=(-1, 1), sleepers=0.4)
    p = v['pole']; base = p.location.copy()
    key(p, f0, loc=base); key(p, f1, loc=base + V(0, 0, 4.5)); ease_all(p)
    for fc in fcurves(p):
        for kp in fc.keyframe_points: kp.interpolation = 'SINE'; kp.easing = 'EASE_IN'
    H = HOME_HOLE
    camera('cam', [(f0, H + V(1.6, -2.4, 0.9), H + V(0, 0, 0.2)), (f1, H + V(1.5, -2.2, 1.6), H + V(0, 0, 1.6))], lens=35, dof=True, fstop=2.8)

def s_rising(t0, t1, past='mayor'):
    f0, f1 = F(t0), F(t1)
    sky('midnight')
    v = home_village('midnight', f0, f1, rows=(-2, 2), cols=(-2, 2), sleepers=0.7)
    # the kid on his free pole, rising; the pole hangs below
    proot, top = make_pole('freepole', 12.0, (0, 0, 0))
    k = kid('kid'); sitter(k, top, KS, sleep=False, f=f0); pose(k, f0, 'flail'); eyes(k, f0, 'wide'); brows(k, f0, 'worried'); mouth(k, f0, 0.5, 0.7)
    noise(k.body, 'rotation_euler', strength=0.08, scale=3)
    for e in k.arms: noise(e, 'rotation_euler', strength=0.4, scale=4)
    x, y = HOME_HOLE.x, HOME_HOLE.y
    z0 = {'wide': 14, 'mayor': 18, 'smoke': 22, 'becker': 26}[past]
    key(proot, f0, loc=(x, y, z0 - 12)); key(proot, f1, loc=(x, y, z0 - 12 + (t1 - t0) * 1.6))
    for fc in fcurves(proot):
        for kp in fc.keyframe_points: kp.interpolation = 'LINEAR'
    seat0 = V(x, y, z0); seat1 = V(x, y, z0 + (t1 - t0) * 1.6)
    if past == 'mayor':
        plat = empty('plat', V(x - 2.6, y + 1.0, z0 + 2.0))
        cyl('platform', 0.9, 0.15, (0, 0, 0), mat('platm', (0.75, 0.15, 0.12), rough=0.5), plat)
        for i in range(12):
            a = i / 12 * 6.283; r = 0.6 + 0.25 * (i % 2)
            cyl(f'mp{i}', 0.05, 30.0, (r * math.cos(a), r * math.sin(a), -15.0), mat('pole_wood', WOOD, rough=0.55), plat)
        m = mayor(); m.root.parent = plat; m.root.location = (0, 0.1, 0.2 - 1.0)
        pose(m, f0, 'hug'); eyes(m, f0, 'closed'); mouth(m, f0, 0.3)
        zzz('z', plat.location + V(0.4, -0.3, 2.4), f0, f1, size=0.35)
    elif past == 'smoke':
        for i, dx in enumerate((-3.0, 3.5)):
            smoke(f'sm{i}', V(x + dx, y + 1.5, z0 - 1.0), f0, f1, n=7, scale=1.6)
    elif past == 'becker':
        rng = random.Random(9)
        b0 = empty('bk', V(x + 2.4, y + 0.8, z0 + 2.0))
        c = becker(); c.root.parent = b0; c.root.location = (0, 0.1, 0.2 - 1.0)
        pr, tp = make_pole('bkpole', 30, (0, 0, -30), parent=b0)
        pose(c, f0, 'sitsleep'); eyes(c, f0, 'closed')
        key(c.root, f0, rot=(0, 0, 0)); key(c.root, f1, rot=(0, 0, 2.2 * 57.3 * (t1 - t0)))
        for fc in fcurves(c.root):
            for kp in fc.keyframe_points: kp.interpolation = 'LINEAR'
        f = f0
        while f < f1:
            mouth(c, f, 0.05); mouth(c, f + 8, 1.0, 1.3); f += 16
    side = V(4.5, -6.5, 0.8) if past != 'wide' else V(9, -14, -2)
    camera('cam', [(f0, seat0 + side + V(0, 0, 0.6), seat0 + V(0, 0, 0.9)), (f1, seat1 + side + V(0.8, 0, 1.2), seat1 + V(0, 0, 0.9))], lens=28 if past != 'wide' else 24, dof=True, fstop=4, target_obj=k.head)

def s_scream(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('midnight')
    v = home_village('midnight', f0, f1, rows=(-1, 1), cols=(-1, 1), sleepers=0.3)
    proot, top = make_pole('freepole', 12.0, (HOME_HOLE.x, HOME_HOLE.y, 30))
    k = kid('kid'); sitter(k, top, KS, sleep=False, f=f0); pose(k, f0, 'sit', arms=((0, -75, 0), (0, 75, 0))); eyes(k, f0, 'wide'); brows(k, f0, 'worried')
    talk(k, f0, f1, ENV, gain=1.5); mouth(k, f0, 1.0, 0.9)
    hd = V(HOME_HOLE.x, HOME_HOLE.y, 42 + 1.3)
    camera('cam', [(f0, hd + V(0.8, -2.6, -0.4), hd), (f1, hd + V(0.6, -2.0, -0.3), hd)], lens=32, shake=0.03, dof=True, fstop=2.4, target_obj=k.head)

def s_nobody_wide(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('midnight')
    v = home_village('midnight', f0, f1, rows=(-3, 3), cols=(-3, 3), sleepers=0.9)
    proot, top = make_pole('freepole', 12.0, (HOME_HOLE.x, HOME_HOLE.y, 32))
    k = kid('kid'); sitter(k, top, KS, sleep=False, f=f0); pose(k, f0, 'flail')
    camera('cam', [(f0, V(1.2, -1.2, 47.5), V(1.0, 2.0, 0)), (f1, V(1.2, -1.2, 49.0), V(1.0, 2.5, 0))], lens=20)

def s_pole_stops(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('midnight')
    v = home_village('midnight', f0, f1, rows=(-1, 1), cols=(-1, 1), sleepers=0.3)
    proot, top = make_pole('freepole', 12.0, (HOME_HOLE.x, HOME_HOLE.y, 30))
    k = kid('kid'); sitter(k, top, KS, sleep=False, f=f0); pose(k, f0, 'flail'); eyes(k, f0, 'wide')
    fs = F(110.3)
    z = 30
    key(proot, f0, loc=(HOME_HOLE.x, HOME_HOLE.y, z)); key(proot, fs, loc=(HOME_HOLE.x, HOME_HOLE.y, z + 1.8)); key(proot, fs + 3, loc=(HOME_HOLE.x, HOME_HOLE.y, z + 1.5)); key(proot, f1, loc=(HOME_HOLE.x, HOME_HOLE.y, z + 1.5))
    pose(k, fs, 'flail'); pose(k, fs + 3, 'hug'); brows(k, fs, 'worried')
    hd = V(HOME_HOLE.x, HOME_HOLE.y, z + 12 + 1.3)
    camera('cam', [(f0, hd + V(2.6, -4.0, 0.4), hd), (fs, hd + V(2.6, -4.0, 2.0), hd + V(0, 0, 1.8)), (f1, hd + V(2.2, -3.4, 1.5), hd + V(0, 0, 1.4))], lens=30, dof=True, fstop=3.2, target_obj=k.head)
    noise(bpy.data.objects['cam'], 'location', strength=0.0)

def s_dark_below(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('midnight')
    v = home_village('midnight', f0, f1, rows=(-1, 1), cols=(-1, 1), sleepers=0.2)
    # the pole's end hangs down into the roof hole; two eyes glint inside
    proot, top = make_pole('freepole', 30.0, (HOME_HOLE.x, HOME_HOLE.y, HOME_HOLE.z - 0.6))
    glint = mat('glint', (1, 1, 0.8), emit=(1.0, 0.95, 0.7), strength=12)
    for sx in (-1, 1):
        sphere(f'glint{sx}', 0.05, (HOME_HOLE.x + 0.14 * sx, HOME_HOLE.y - 0.25, HOME_HOLE.z - 0.75), glint, None)
    H = HOME_HOLE
    camera('cam', [(f0, H + V(0.6, -1.0, 9.0), H), (f1, H + V(0.3, -0.6, 1.6), H + V(0, 0, -0.6))], lens=26, dof=True, fstop=2.8)

def s_ruck2(t0, t1, which=0):
    f0, f1 = F(t0), F(t1)
    sky('midnight')
    v = home_village('midnight', f0, f1, rows=(-1, 1), cols=(-1, 1), sleepers=0.3)
    z = 20
    proot, top = make_pole('freepole', 12.0, (HOME_HOLE.x, HOME_HOLE.y, z))
    k = kid('kid'); sitter(k, top, KS, sleep=False, f=f0); pose(k, f0, 'hug'); eyes(k, f0, 'wide'); brows(k, f0, 'worried')
    key(proot, f0, loc=(HOME_HOLE.x, HOME_HOLE.y, z)); key(proot, f0 + 2, loc=(HOME_HOLE.x, HOME_HOLE.y, z - 0.8)); key(proot, f0 + 10, loc=(HOME_HOLE.x, HOME_HOLE.y, z - 0.9))
    pose(k, f0 + 2, 'flail')
    hd = V(HOME_HOLE.x, HOME_HOLE.y, z + 12 + 1.0)
    if which == 0:
        camera('cam', [(f0, hd + V(1.6, -2.6, 0.2), hd), (f1, hd + V(1.6, -2.6, 0.2), hd - V(0, 0, 0.8))], lens=35, shake=0.05, dof=True, fstop=2.8, target_obj=k.head)
    else:
        camera('cam', [(f0, hd + V(-1.0, -1.0, 4.0), hd - V(0, 0, 3)), (f1, hd + V(-1.0, -1.0, 4.0), hd - V(0, 0, 4))], lens=24, shake=0.05)

def s_pulled_down(t0, t1, part=0):
    f0, f1 = F(t0), F(t1)
    if part < 2:
        sky('midnight')
        v = home_village('midnight', f0, f1, rows=(-1, 1), cols=(-2, 2), sleepers=0.5)
        proot, top = make_pole('freepole', 30.0, (HOME_HOLE.x, HOME_HOLE.y, 0))
        k = kid('kid'); sitter(k, top, KS, sleep=False, f=f0); pose(k, f0, 'hug'); eyes(k, f0, 'squint'); brows(k, f0, 'worried')
        if part == 0:  # past the chimneys
            za, zb = 30 - 30 + 18, 30 - 30 + 9
            smoke('sm0', V(-2.3, 1.3, 9.0), f0, f1, n=6, scale=1.2)
            camera_follow = True
        else:          # into the roof hole
            za, zb = HOME_HOLE.z - 30 + 4.5, HOME_HOLE.z - 30 - 1.6
        key(proot, f0, loc=(HOME_HOLE.x, HOME_HOLE.y, za)); key(proot, f1, loc=(HOME_HOLE.x, HOME_HOLE.y, zb))
        for fc in fcurves(proot):
            for kp in fc.keyframe_points: kp.interpolation = 'SINE'; kp.easing = 'EASE_IN_OUT'
        if part == 0:
            s0 = V(HOME_HOLE.x, HOME_HOLE.y, za + 30); s1 = V(HOME_HOLE.x, HOME_HOLE.y, zb + 30)
            camera('cam', [(f0, s0 + V(3.5, -5.5, 1.0), s0 + V(0, 0, 0.8)), (f1, s1 + V(3.0, -5.0, 1.6), s1 + V(0, 0, 0.6))], lens=28, dof=True, fstop=4, target_obj=k.head, shake=0.02)
        else:
            H = HOME_HOLE
            camera('cam', [(f0, H + V(0.5, -1.6, 6.5), H), (f1, H + V(0.3, -1.0, 2.6), H)], lens=24, shake=0.02)
    else:            # into the bedroom through the ceiling hole, onto the bed
        b = bed_set('midnight', kid_on=True, sleep=False, f0=f0)
        k = b['kid']; pose(k, f0, 'hug'); eyes(k, f0, 'squint'); brows(k, f0, 'worried')
        rise_pole(b, [(f0, 3.4), (f1 - 10, 0.0), (f1, 0.0)])
        pose(k, f1 - 10, 'hug'); eyes(k, f1 - 6, 'open')
        camera('cam', [(f0, V(301.2, -2.6, 1.3), V(299.2, 0.6, 3.6)), (f1, V(301.0, -2.4, 1.2), V(299.2, 0.6, 1.4))], lens=22, dof=True, fstop=3.2, target_obj=k.head)

def keks_bedside(b, f0, f1, holding=True, look_up=False, shake=True, lie=False):
    d = make_dog('keks', loc=(POLE_BR[0] + 0.55, POLE_BR[1] - 0.75, 0.0), rot_z=math.radians(125), scale=0.7)
    if lie:
        d.root.location = (POLE_BR[0] + 1.3, POLE_BR[1] - 0.9, -0.25); d.root.rotation_euler = (0, 0, math.radians(100))
        for h in d.legs: key(h, f0, rot=(-80, 0, 0))
    if holding:
        key(d.jaw, f0, rot=(-25, 0, 0))
        # the pole's bottom end in his mouth: the bedroom pole hangs low; its knob near the dog's mouth
        mouthw = d.root.matrix_world @ V(0, -0.85, 0.85 / 0.7 * 0.7)
    if shake:
        for h in d.legs: noise(h, 'rotation_euler', strength=0.06, scale=0.8)
    if look_up:
        key(d.neck, f0, rot=(0, 0, 0)); key(d.neck, f0 + 12, rot=(-35, 0, 0))
    dog_eyes(d, f0, 'sad')
    return d

def s_keks_reveal(t0, t1, mode='reveal'):
    f0, f1 = F(t0), F(t1)
    b = bed_set('midnight', kid_on=True, sleep=False, f0=f0)
    k = b['kid']; pose(k, f0, 'lookdown'); eyes(k, f0, 'wide'); brows(k, f0, 'worried')
    d = keks_bedside(b, f0, f1, holding=True, look_up=(mode == 'look'), shake=(mode in ('reveal', 'legs', 'look')))
    bpy.context.scene.frame_set(f0); bpy.context.view_layer.update()
    # the pole's lower end: a loose knob held in the dog's mouth (a separate short stick)
    head = d.head.matrix_world.translation
    stick = empty('stick', d.root.location + V(0, 0, 0))
    m = d.root.matrix_world
    tip = m @ V(0, -1.12, 1.08)
    s = cyl('stickshaft', 0.075, 0.9, (0, 0, 0), mat('pole_wood', WOOD, rough=0.55), None)
    s.location = tip + V(-0.25, 0.2, 0.25); s.rotation_euler = (math.radians(30), math.radians(-30), 0)
    sphere('stickknob', 0.14, tip, mat('pole_knob', (0.35, 0.2, 0.1), rough=0.4), None)
    if mode == 'reveal':
        camera('cam', [(f0, V(301.3, -2.4, 1.9), V(299.2, 0.6, 1.8)), (F(t0 + 1.0), V(301.3, -2.4, 1.6), tip), (f1, V(300.9, -1.6, 1.1), tip)], lens=26, dof=True, fstop=2.4, target_obj=d.head)
    elif mode == 'legs':
        lg = d.root.matrix_world @ V(0, 0, 0.3)
        camera('cam', [(f0, lg + V(1.6, -2.2, 0.35), lg), (f1, lg + V(1.4, -1.9, 0.3), lg)], lens=35, dof=True, fstop=2.0)
    elif mode == 'look':
        dog_eyes(d, f0 + 12, 'open')
        hd = d.head.matrix_world.translation
        camera('cam', [(f0, V(300.4, -1.0, 1.95), hd), (f1, V(300.3, -0.9, 1.85), hd)], lens=35, dof=True, fstop=2.0, target_obj=d.head)

def s_realize(t0, t1):
    f0, f1 = F(t0), F(t1)
    b = bed_set('midnight', kid_on=True, sleep=False, f0=f0)
    k = b['kid']; pose(k, f0, 'lookdown'); eyes(k, f0, 'wide'); brows(k, f0, 'worried')
    eyes(k, F(t0 + 0.8), 'wide'); brows(k, F(t0 + 1.0), 'sad'); mouth(k, f0, 0.1); mouth(k, F(t0 + 1.0), 0.3, 0.6)
    camera('cam', [(f0, V(300.2, -1.6, 2.0), V(299.2, 0.6, 1.95)), (f1, V(299.95, -1.1, 2.0), V(299.2, 0.6, 1.95))], lens=35, dof=True, fstop=2.0, target_obj=k.head)

def s_never_held(t0, t1):
    f0, f1 = F(t0), F(t1)
    b = bed_set('midnight', kid_on=False, f0=f0)
    rise_pole(b, [(f0, 3.0), (f1, 3.6)])
    n = b['nut']; key(n, f0, rot=(90, 0, 0)); key(n, f1, rot=(90, 0, -90))
    # the bracket opens: the collar slips
    tgt = V(POLE_BR[0], POLE_BR[1] - 0.25, 0.92)
    camera('cam', [(f0, tgt + V(-0.5, -1.0, 0.4), tgt + V(0, 0, 0.3)), (f1, tgt + V(-0.3, -0.8, 0.9), tgt + V(0, 0, 0.9))], lens=40, dof=True, fstop=2.4)

def s_keks_catch(t0, t1, dawn=False):
    f0, f1 = F(t0), F(t1)
    b = bed_set('sunrise' if dawn else 'midnight', kid_on=False, f0=f0, lamp=not dawn)
    # the pole is out of the bracket, its lower end swinging above the bed; Keks leaps and bites the knob
    pe = empty('pend', (POLE_BR[0], POLE_BR[1] - 0.2, 0.9))
    cyl('pend_shaft', 0.075, 6.0, (0, 0, 3.0), mat('pole_wood', WOOD, rough=0.55), pe, verts=16)
    sphere('pend_knob', 0.14, (0, 0, 0), mat('pole_knob', (0.35, 0.2, 0.1), rough=0.4), pe)
    d = make_dog('keks', scale=0.7)
    if not dawn:
        key(pe, f0, loc=(POLE_BR[0], POLE_BR[1] - 0.2, 1.6)); key(pe, F(t0 + 1.2), loc=(POLE_BR[0], POLE_BR[1] - 0.2, 2.2)); key(pe, F(t0 + 1.5), loc=(POLE_BR[0], POLE_BR[1] - 0.2, 1.5)); key(pe, f1, loc=(POLE_BR[0], POLE_BR[1] - 0.2, 1.1))
        ease_all(pe)
        # leap from the floor at the foot of the bed onto the mattress
        p0 = V(POLE_BR[0] + 1.4, POLE_BR[1] - 2.2, 0.0); p1 = V(POLE_BR[0] + 0.05, POLE_BR[1] - 0.2 + 0.85 * 0.7, 2.2 - 0.95 * 0.7)
        d.root.rotation_euler = (0, 0, math.radians(30))
        key(d.root, f0, loc=p0, rot=(0, 0, 30)); key(d.root, F(t0 + 0.6), loc=p0, rot=(0, 0, 30))
        key(d.root, F(t0 + 1.0), loc=(p0 + p1) / 2 + V(0, 0, 1.6), rot=(-25, 0, 10)); key(d.root, F(t0 + 1.3), loc=p1, rot=(0, 0, 0))
        key(d.root, f1, loc=V(POLE_BR[0] + 0.05, POLE_BR[1] - 0.2 + 0.85 * 0.7, 0.75), rot=(0, 0, 0))
        key(d.jaw, f0, rot=(0, 0, 0)); key(d.jaw, F(t0 + 0.9), rot=(-35, 0, 0)); key(d.jaw, F(t0 + 1.3), rot=(-15, 0, 0))
        dog_eyes(d, f0, 'open'); dog_eyes(d, F(t0 + 0.9), 'wide'); dog_eyes(d, F(t0 + 1.5), 'squint' if False else 'sad')
        for h in d.legs: key(h, F(t0 + 0.8), rot=(0, 0, 0)); key(h, F(t0 + 1.0), rot=(-40, 0, 0)); key(h, F(t0 + 1.3), rot=(0, 0, 0))
        camera('cam', [(f0, V(301.8, -2.8, 1.3), V(299.6, -0.4, 1.0)), (f1, V(301.4, -2.4, 1.6), V(299.3, 0.4, 1.4))], lens=24, dof=True, fstop=3.2, target_obj=d.head)
    else:
        key(pe, f0, loc=(POLE_BR[0], POLE_BR[1] - 0.2, 1.15))
        d.root.location = (POLE_BR[0] + 0.05, POLE_BR[1] - 0.2 + 0.85 * 0.7, 0.75 - 0.95 * 0.7 + 0.18)
        d.root.location = (POLE_BR[0] + 0.05, POLE_BR[1] - 0.2 + 0.6, 0.55)
        key(d.jaw, f0, rot=(-15, 0, 0)); dog_eyes(d, f0, 'squint' if False else 'sad'); dog_eyes(d, F(t0 + 1.5), 'closed'); dog_eyes(d, F(t0 + 1.7), 'sad')
        for h in d.legs: noise(h, 'rotation_euler', strength=0.05, scale=1.0)
        # the kid floats back down onto the seat above
        camera('cam', [(f0, V(302.0, -1.6, 1.3), V(299.4, 0.3, 1.1)), (f1, V(301.4, -1.3, 1.2), V(299.4, 0.3, 1.05))], lens=26, dof=True, fstop=2.8, target_obj=d.head)

def s_keks_bedside_end(t0, t1):
    f0, f1 = F(t0), F(t1)
    b = bed_set('midnight', kid_on=True, sleep=True, f0=f0)
    rise_pole(b, [(f0, 0.0), (f1, 0.0)])
    k = b['kid']
    d = make_dog('keks', loc=(POLE_BR[0] + 1.25, POLE_BR[1] - 1.1, 0.0), rot_z=math.radians(120), scale=0.7)
    for h in d.legs: key(h, f0, rot=(-80 if d.legs.index(h) < 2 else 80, 0, 0))
    key(d.root, f0, loc=(POLE_BR[0] + 1.25, POLE_BR[1] - 1.1, -0.28))
    dog_eyes(d, f0, 'open'); blink(d, F(t0 + 2.0)) if False else None
    for e in d.ears: key(e, f0, rot=(0, 0, 0)); key(e, F(t0 + 2.4), rot=(0, 0, 0)); key(e, F(t0 + 2.6), rot=(-30, 0, 0))
    zzz('z', (299.6, 0.4, 2.2), f0, f1, size=0.2)
    camera('cam', [(f0, V(302.3, -2.7, 1.0), V(300.0, -0.2, 0.7)), (f1, V(301.7, -2.0, 0.75), V(300.3, -0.4, 0.5))], lens=26, dof=True, fstop=2.4, target_obj=d.head)

def s_final_wide(t0, t1):
    f0, f1 = F(t0), F(t1)
    sky('midnight')
    v = home_village('midnight', f0, f1, kid_height=4.0, rows=(-3, 3), cols=(-4, 4), sleepers=0.9, seed=13)
    camera('cam', [(f0, V(-10, -40, 30), V(0, 4, 8)), (f1, V(-4, -56, 44), V(0, 4, 8))], lens=26)

def s_er_schon(t0, t1):
    f0, f1 = F(t0), F(t1)
    b = bed_set('midnight', kid_on=True, sleep=True, f0=f0)
    rise_pole(b, [(f0, 6.0), (f1, 6.0)])   # the kid is up above the roof; the pole stands up through the hole
    d = make_dog('keks', loc=(POLE_BR[0] + 0.7, POLE_BR[1] - 0.9, 0.0), rot_z=math.radians(150), scale=0.7)
    key(d.neck, f0, rot=(-20, 0, 0)); key(d.neck, F(t0 + 0.8), rot=(-45, 0, 0))
    dog_eyes(d, f0, 'open')
    bpy.context.view_layer.update()
    hd = d.head.matrix_world.translation
    camera('cam', [(f0, V(POLE_BR[0] + 1.6, POLE_BR[1] - 2.2, 0.5), V(POLE_BR[0] + 0.3, POLE_BR[1] - 0.2, 2.2)), (f1, V(POLE_BR[0] + 1.4, POLE_BR[1] - 2.0, 0.4), V(POLE_BR[0] + 0.1, POLE_BR[1] - 0.0, 3.0))], lens=20, dof=True, fstop=4, target_obj=d.head)

# ======================================================================
# the shot list (start, end) in seconds; the last shot holds past the voice
# ======================================================================
SHOTS = [
    ('01_intro',        0.00,  2.00, s_intro),
    ('02_bedrise',      2.00,  4.20, s_bed_rise),
    ('03_sunrise',      4.20,  7.20, s_sunrise_down),
    ('04_poletilt',     7.20,  9.40, s_pole_tilt),
    ('05_bracket',      9.40, 10.85, s_bracket),
    ('06_sits',        10.85, 12.20, s_sits),
    ('07_roofhole',    12.20, 14.20, s_roof_hole),
    ('08_emerges',     14.20, 16.00, s_pole_emerges),
    ('09_midnight',    16.00, 19.30, s_midnight_wide),
    ('10_snore',       19.30, 21.40, s_snore),
    ('11_balloons',    21.40, 23.70, s_balloons),
    ('12_mayor',       23.70, 26.90, s_mayor),
    ('13_babies',      26.90, 29.00, s_babies),
    ('14_becker',      29.00, 33.20, s_becker),
    ('15_nutloose',    33.20, 36.50, s_nut_loosen),
    ('16_emptyhole',   36.50, 39.10, s_empty_hole),
    ('17_street',      39.10, 40.80, s_street),
    ('18_nobodyup',    40.80, 42.70, s_nobody_up),
    ('19_kidintro',    42.70, 44.40, s_kid_intro),
    ('20_lena',        44.40, 45.70, lambda a, b: s_kid_intro(a, b, with_lena=True)),
    ('21_kidscrews',   45.70, 49.20, s_kid_screws),
    ('22_mamachecks',  49.20, 51.10, s_mama_checks),
    ('23_birthday',    51.10, 54.20, s_birthday),
    ('24_kitchen',     54.20, 55.40, lambda a, b: s_kitchen(a, b, focus='wide')),
    ('25_keks',        55.40, 57.50, lambda a, b: s_kitchen(a, b, focus='dog', zz=True)),
    ('26_keksceil',    57.50, 61.50, lambda a, b: s_kitchen(a, b, focus='wide', zz=True)),
    ('27_mamalaugh',   61.50, 64.20, lambda a, b: s_kitchen(a, b, focus='mama', lena_on=False, mama_on=True)),
    ('28_rattle',      64.20, 68.40, s_night_rattle),
    ('29_ruck1',       68.40, 69.20, lambda a, b: s_ruck(a, b, 0)),
    ('30_ruck2',       69.20, 70.00, lambda a, b: s_ruck(a, b, 1)),
    ('31_ruck3',       70.00, 70.80, lambda a, b: s_ruck(a, b, 2)),
    ('32_screwfloor',  70.80, 73.80, s_screw_floor),
    ('33_teeth',       73.80, 76.30, s_teeth),
    ('34_scared',      76.30, 79.40, s_kid_scared),
    ('35_lena',        79.40, 82.00, lambda a, b: s_kid_scared(a, b, lena_on=True)),
    ('36_threescrews', 82.00, 84.00, s_three_screws),
    ('37_stayawake',   84.00, 86.10, s_stay_awake),
    ('38_fallsasleep', 86.10, 87.90, lambda a, b: s_stay_awake(a, b, fall=True)),
    ('39_wakehigh',    87.90, 91.20, s_wake_high),
    ('40_lookdown',    91.20, 94.30, s_look_down),
    ('41_slidesout',   94.30, 97.00, s_slides_out),
    ('42_rising',      97.00, 98.50, lambda a, b: s_rising(a, b, 'wide')),
    ('43_pastmayor',   98.50, 101.00, lambda a, b: s_rising(a, b, 'mayor')),
    ('44_pastsmoke',  101.00, 102.70, lambda a, b: s_rising(a, b, 'smoke')),
    ('45_pastbecker', 102.70, 105.60, lambda a, b: s_rising(a, b, 'becker')),
    ('46_scream',     105.60, 106.80, s_scream),
    ('47_nobodywide', 106.80, 108.90, s_nobody_wide),
    ('48_polestops',  108.90, 110.80, s_pole_stops),
    ('49_darkbelow',  110.80, 113.80, s_dark_below),
    ('50_ruckA',      113.80, 114.55, lambda a, b: s_ruck2(a, b, 0)),
    ('51_ruckB',      114.55, 115.40, lambda a, b: s_ruck2(a, b, 1)),
    ('52_pulled',     115.40, 118.00, lambda a, b: s_pulled_down(a, b, 0)),
    ('53_intohole',   118.00, 119.30, lambda a, b: s_pulled_down(a, b, 1)),
    ('54_ontobed',    119.30, 121.50, lambda a, b: s_pulled_down(a, b, 2)),
    ('55_keksreveal', 121.50, 125.10, s_keks_reveal),
    ('56_kekslegs',   125.10, 126.90, lambda a, b: s_keks_reveal(a, b, 'legs')),
    ('57_kekslook',   126.90, 128.60, lambda a, b: s_keks_reveal(a, b, 'look')),
    ('58_realize',    128.60, 130.60, s_realize),
    ('59_neverheld',  130.60, 132.40, s_never_held),
    ('60_catch',      132.40, 137.50, s_keks_catch),
    ('61_dawn',       137.50, 139.70, lambda a, b: s_keks_catch(a, b, dawn=True)),
    ('62_sleepsday',  139.70, 141.60, lambda a, b: s_kitchen(a, b, focus='dog', lena_on=False, zz=True)),
    ('63_checkagain', 141.60, 144.60, lambda a, b: s_mama_checks(a, b, again=True)),
    ('64_bedside',    144.60, 149.30, s_keks_bedside_end),
    ('65_finalwide',  149.30, 151.50, s_final_wide),
    ('66_erschon',    151.50, 153.60, s_er_schon),
]
