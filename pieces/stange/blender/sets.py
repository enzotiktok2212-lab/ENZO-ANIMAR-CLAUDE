"""Places: the sky and light for each time of day, houses with a hole in the roof, the village,
the bedroom (bed, pole through a hole in the ceiling) and the kitchen."""
import bpy, math, random
from lib import *

# ---------- sky + light ----------
SKIES = {
    #            zenith               horizon               sun colour        sun energy  sun elev  sun az  stars  amb
    'night':   ((0.010, 0.025, 0.11), (0.06, 0.13, 0.36), (0.55, 0.68, 1.0), 1.6, 38, 150, 1.0, 0.9),
    'midnight':((0.004, 0.012, 0.06), (0.04, 0.09, 0.28), (0.5, 0.62, 1.0), 1.2, 45, 150, 1.0, 0.7),
    'dusk':    ((0.10, 0.16, 0.45), (1.0, 0.50, 0.32), (1.0, 0.62, 0.38), 3.2, 8, 250, 0.15, 1.0),
    'sunrise': ((0.25, 0.42, 0.80), (1.0, 0.70, 0.45), (1.0, 0.75, 0.5), 3.5, 9, 100, 0.0, 1.0),
    'morning': ((0.22, 0.45, 0.95), (0.75, 0.88, 1.0), (1.0, 0.93, 0.82), 4.0, 32, 120, 0.0, 1.0),
    'day':     ((0.18, 0.42, 0.95), (0.70, 0.85, 1.0), (1.0, 0.95, 0.88), 4.5, 50, 140, 0.0, 1.0),
}

def sky(kind='night', strength=1.0):
    zen, hor, sunc, sune, elev, az, stars, amb = SKIES[kind]
    sc = bpy.context.scene
    w = bpy.data.worlds.new(kind); sc.world = w; w.use_nodes = True
    nt = w.node_tree; N = nt.nodes; L = nt.links
    bg = N['Background']
    tc = N.new('ShaderNodeTexCoord')
    sep = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'], sep.inputs[0])
    ramp = N.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position = 0.0; ramp.color_ramp.elements[0].color = tuple(hor) + (1,)
    ramp.color_ramp.elements[1].position = 0.55; ramp.color_ramp.elements[1].color = tuple(zen) + (1,)
    ground = ramp.color_ramp.elements.new(-0.0)
    L.new(sep.outputs['Z'], ramp.inputs[0])
    col = ramp.outputs[0]
    if stars > 0:
        vor = N.new('ShaderNodeTexVoronoi'); vor.inputs['Scale'].default_value = 260
        L.new(tc.outputs['Generated'], vor.inputs['Vector'])
        mr = N.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0.0; mr.inputs['From Max'].default_value = 0.06
        mr.inputs['To Min'].default_value = 3.0 * stars; mr.inputs['To Max'].default_value = 0.0
        L.new(vor.outputs['Distance'], mr.inputs['Value'])
        up = N.new('ShaderNodeMath'); up.operation = 'GREATER_THAN'; up.inputs[1].default_value = 0.12
        L.new(sep.outputs['Z'], up.inputs[0])
        st = N.new('ShaderNodeMath'); st.operation = 'MULTIPLY'
        L.new(mr.outputs[0], st.inputs[0]); L.new(up.outputs[0], st.inputs[1])
        st2 = N.new('ShaderNodeMath'); st2.operation = 'POWER'; st2.inputs[1].default_value = 3.0
        L.new(st.outputs[0], st2.inputs[0])
        add = N.new('ShaderNodeMix'); add.data_type = 'RGBA'; add.blend_type = 'ADD'
        add.inputs['Factor'].default_value = 1.0
        L.new(col, add.inputs[6]); L.new(st2.outputs[0], add.inputs[7])
        col = add.outputs[2]
    L.new(col, bg.inputs['Color'])
    bg.inputs['Strength'].default_value = strength * amb
    # sun / moon
    sd = bpy.data.lights.new('sun', 'SUN'); sd.energy = sune; sd.color = sunc; sd.angle = math.radians(3)
    so = bpy.data.objects.new('sun', sd); link(so)
    so.rotation_euler = (math.radians(90 - elev), 0, math.radians(az))
    if kind in ('night', 'midnight'):
        moon = sphere('moon', 6, (0, 0, 0), mat('moonm', (1, 1, 1), emit=(0.85, 0.9, 1.0), strength=6), None)
        d = so.matrix_world.to_quaternion() @ Vector((0, 0, 1))
        moon.location = d * 330
        moon.visible_shadow = False
    return so

def render_settings(res=(540, 960), samples=20, mblur=True):
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = samples
    sc.cycles.adaptive_threshold = 0.04
    sc.cycles.use_denoising = True
    sc.cycles.denoiser = 'OPENIMAGEDENOISE'
    try:
        sc.cycles.denoising_prefilter = 'ACCURATE'
    except Exception:
        pass
    sc.cycles.max_bounces = 4; sc.cycles.diffuse_bounces = 2; sc.cycles.glossy_bounces = 2
    sc.cycles.transmission_bounces = 2; sc.cycles.transparent_max_bounces = 4
    sc.cycles.caustics_reflective = False; sc.cycles.caustics_refractive = False
    sc.cycles.blur_glossy = 1.0
    sc.render.resolution_x, sc.render.resolution_y = res
    sc.render.resolution_percentage = 100
    sc.render.fps = FPS
    sc.render.use_motion_blur = mblur
    sc.render.motion_blur_shutter = 0.45
    sc.render.use_persistent_data = True
    sc.render.film_transparent = False
    sc.view_settings.view_transform = 'AgX'
    try:
        sc.view_settings.look = 'AgX - Medium High Contrast'
    except Exception:
        pass
    sc.view_settings.exposure = 0.0
    sc.render.image_settings.file_format = 'PNG'
    sc.render.image_settings.color_depth = '8'
    sc.render.use_overwrite = False
    sc.render.use_placeholder = True

# ---------- houses ----------
WALLS = [(0.93, 0.88, 0.80), (0.80, 0.86, 0.95), (0.95, 0.82, 0.78), (0.86, 0.92, 0.84), (0.97, 0.93, 0.80), (0.82, 0.80, 0.90)]
ROOFS = [(0.45, 0.12, 0.10), (0.18, 0.2, 0.28), (0.30, 0.18, 0.12), (0.12, 0.25, 0.35), (0.40, 0.22, 0.18)]
HW, HD, HH = 7.0, 6.0, 6.2      # house width (x), depth (y), wall height
RISE = 2.6                       # roof rise
HOLE = (1.2, -1.2)               # roof hole xy offset in the house (front slope)

def roof_z(y):
    """Height of the roof's top surface above the wall top at local y (front slope, y<0)."""
    y = -abs(y)
    return RISE / 2 + 0.12 + (y + HD / 4 + 0.12) * RISE / (HD / 2) + 0.15

_hole_cutter = None
def house(name, loc, wall=None, roof=None, lights=0.6, night=True, rng=None, hole=True, parent=None, door=None, simple=False):
    rng = rng or random.Random(hash(name) & 0xffff)
    wall = wall or rng.choice(WALLS); roof = roof or rng.choice(ROOFS)
    root = empty(name, loc, parent)
    wm = mat(f'wall{wall}', wall, rough=0.85)
    rm = mat(f'roof{roof}', roof, rough=0.7)
    trim = mat('trim', (0.97, 0.97, 0.95), rough=0.5)
    box(name + '_walls', (HW, HD, HH), (0, 0, HH / 2), wm, root, bev=0.05)
    # gable ends (triangle) as a scaled box is wrong; build two roof slabs and a gable prism
    import bmesh
    me = bpy.data.meshes.get('gable')
    if me is None:
        me = bpy.data.meshes.new('gable'); bm = bmesh.new()
        a = bm.verts.new((-HW / 2, -HD / 2, 0)); b = bm.verts.new((-HW / 2, HD / 2, 0)); c = bm.verts.new((-HW / 2, 0, RISE))
        d = bm.verts.new((HW / 2, -HD / 2, 0)); e = bm.verts.new((HW / 2, HD / 2, 0)); f = bm.verts.new((HW / 2, 0, RISE))
        bm.faces.new((a, c, b)); bm.faces.new((d, e, f)); bm.faces.new((a, b, e, d))
        bm.to_mesh(me); bm.free()
    g = bpy.data.objects.new(name + '_gable', me); link(g); g.parent = root; g.location = (0, 0, HH); setmat(g, wm)
    sl = math.atan2(RISE, HD / 2)
    ln = math.hypot(RISE, HD / 2) + 0.7
    slabs = []
    for s in (-1, 1):
        o = box(f'{name}_roof{s}', (HW + 0.8, ln, 0.28), (0, s * (HD / 4 + 0.12), HH + RISE / 2 + 0.12), rm, root, bev=0.05,
                rot=(-s * sl, 0, 0))
        slabs.append(o)
    box(name + '_ridge', (HW + 0.9, 0.35, 0.3), (0, 0, HH + RISE + 0.12), rm, root, bev=0.06)
    if hole:
        # the hole: a cylinder boolean through the front slab, and a trim ring
        cut = cyl(name + '_cut', 0.75, 6, (loc[0] + HOLE[0], loc[1] + HOLE[1], loc[2] + HH + 1), None, None, verts=24)
        cut.display_type = 'WIRE'; cut.hide_render = True
        slab = slabs[0]
        slab.data = slab.data.copy()
        mdf = slab.modifiers.new('hole', 'BOOLEAN'); mdf.object = cut; mdf.operation = 'DIFFERENCE'; mdf.solver = 'EXACT'
        cut.parent = root; cut.matrix_parent_inverse = root.matrix_world.inverted()
        # dark inside of the hole
        rz = HH + roof_z(HOLE[1]) - 0.1
        ring = cyl(name + '_ring', 0.82, 0.12, (0, 0, 0), mat('ringm', (0.25, 0.18, 0.12), rough=0.6), None)
        ring.parent = root; ring.location = (HOLE[0], HOLE[1], rz + 0.04); ring.rotation_euler = (sl, 0, 0)
        ring.modifiers.new('hole', 'BOOLEAN').object = cut
        ring.modifiers['hole'].solver = 'EXACT'
    # chimney
    box(name + '_chim', (0.8, 0.8, 2.2), (-HW / 2 + 1.4, 1.3, HH + 1.8), mat('brick', (0.55, 0.22, 0.16), rough=0.9), root, bev=0.04)
    box(name + '_chimtop', (1.0, 1.0, 0.2), (-HW / 2 + 1.4, 1.3, HH + 2.95), mat('bricktop', (0.35, 0.33, 0.32), rough=0.9), root, bev=0.04)
    if simple:
        return root
    # windows (front -y and back +y), 2 floors
    glass_on = mat('win_on', (1.0, 0.78, 0.45), emit=(1.0, 0.72, 0.38), strength=4.0, rough=0.3)
    glass_off = mat('win_off', (0.12, 0.16, 0.25), rough=0.08, spec=0.8)
    glass_day = mat('win_day', (0.55, 0.7, 0.85), rough=0.05, spec=0.9)
    shut = mat(f'shut{roof}', tuple(x * 0.9 for x in roof), rough=0.6)
    for fy in (-1, 1):
        for zi, z in enumerate((1.9, 4.5)):
            for xi, x in enumerate((-2.2, 0.0, 2.2) if zi else (-2.2, 2.2)):
                if fy < 0 and zi == 0 and xi == 1:
                    continue
                on = night and rng.random() < lights
                gm = glass_on if on else (glass_off if night else glass_day)
                box(f'{name}_win{fy}{zi}{xi}', (1.1, 0.1, 1.3), (x, fy * (HD / 2 + 0.02), z), gm, root, bev=0.02)
                box(f'{name}_winf{fy}{zi}{xi}', (1.3, 0.08, 1.5), (x, fy * (HD / 2 + 0.0), z), trim, root, bev=0.02)
                box(f'{name}_winx{fy}{zi}{xi}', (0.07, 0.14, 1.3), (x, fy * (HD / 2 + 0.03), z), trim, root, bev=0.0)
                box(f'{name}_winy{fy}{zi}{xi}', (1.1, 0.14, 0.07), (x, fy * (HD / 2 + 0.03), z), trim, root, bev=0.0)
                for sx in (-1, 1):
                    box(f'{name}_sh{fy}{zi}{xi}{sx}', (0.38, 0.1, 1.4), (x + sx * 0.88, fy * (HD / 2 + 0.03), z), shut, root, bev=0.02)
    dm = mat('door', door or (0.55, 0.1, 0.1), rough=0.5)
    box(name + '_door', (1.2, 0.15, 2.2), (0, -HD / 2 - 0.02, 1.1), dm, root, bev=0.03)
    box(name + '_doorf', (1.5, 0.1, 2.45), (0, -HD / 2, 1.2), trim, root, bev=0.02)
    box(name + '_step', (2.0, 1.0, 0.25), (0, -HD / 2 - 0.5, 0.12), mat('stone', (0.6, 0.6, 0.62), rough=0.9), root, bev=0.04)
    box(name + '_porchroof', (2.4, 1.3, 0.15), (0, -HD / 2 - 0.6, 2.75), trim, root, bev=0.03)
    if night:
        pl = bpy.data.lights.new(name + '_porch', 'POINT'); pl.energy = 60; pl.color = (1.0, 0.75, 0.45); pl.shadow_soft_size = 0.3
        po = bpy.data.objects.new(name + '_porchL', pl); link(po); po.parent = root; po.location = (0, -HD / 2 - 0.5, 2.5)
    return root

def tree(name, loc, s=1.0, parent=None, rng=None):
    rng = rng or random.Random(hash(name) & 0xfff)
    root = empty(name, loc, parent)
    box(name + '_trunk', (0.5 * s, 0.5 * s, 2.2 * s), (0, 0, 1.1 * s), mat('trunk', (0.35, 0.22, 0.12), rough=0.9), root, bev=0.05)
    g = rng.choice([(0.20, 0.45, 0.18), (0.16, 0.38, 0.16), (0.26, 0.5, 0.2)])
    lm = mat(f'leaf{g}', g, rough=0.8)
    box(name + '_c1', (2.4 * s, 2.4 * s, 1.6 * s), (0, 0, 2.8 * s), lm, root, bev=0.3)
    box(name + '_c2', (1.6 * s, 1.6 * s, 1.2 * s), (0.1, -0.1, 3.9 * s), lm, root, bev=0.25)
    return root

def lamp_post(name, loc, on=True):
    root = empty(name, loc)
    box(name + '_post', (0.18, 0.18, 4.0), (0, 0, 2.0), mat('lampmetal', (0.12, 0.13, 0.15), rough=0.4, metal=0.6), root, bev=0.03)
    box(name + '_head', (0.5, 0.5, 0.4), (0, 0, 4.1), mat('lamphead', (1, 0.85, 0.6), emit=(1.0, 0.8, 0.5), strength=8 if on else 0), root, bev=0.05)
    if on:
        pl = bpy.data.lights.new(name + '_L', 'POINT'); pl.energy = 250; pl.color = (1.0, 0.78, 0.5); pl.shadow_soft_size = 0.4
        po = bpy.data.objects.new(name + '_Lo', pl); link(po); po.parent = root; po.location = (0, 0, 3.8)
    return root

# ---------- floating sleepers ----------
SHIRTS = [(0.85, 0.2, 0.15), (0.2, 0.45, 0.85), (0.3, 0.7, 0.35), (0.95, 0.75, 0.2), (0.65, 0.3, 0.75), (0.95, 0.5, 0.65), (0.25, 0.65, 0.7), (0.9, 0.9, 0.9)]
PANTS = [(0.15, 0.2, 0.4), (0.25, 0.25, 0.3), (0.35, 0.25, 0.2), (0.4, 0.45, 0.6), (0.6, 0.55, 0.85)]
HAIRS = [(0.1, 0.06, 0.04), (0.35, 0.2, 0.08), (0.75, 0.55, 0.25), (0.15, 0.15, 0.15), (0.6, 0.6, 0.6)]

def sleeper(name, house_root, height, rng, bob=True, f0=1, f1=4000, char_kw=None, spin=0.0):
    """A pole sticking up through the roof hole of a house, a villager asleep on top."""
    rz = HH + roof_z(HOLE[1])
    length = rz + height + 2.0
    proot, top = make_pole(name + '_pole', length, (HOLE[0], HOLE[1], -2.0), parent=house_root)
    kw = dict(shirt=rng.choice(SHIRTS), pants=rng.choice(PANTS), skin=rng.choice(SKINS), hair=rng.choice(HAIRS),
              hair_style=rng.choice(['short', 'long', 'bun', 'messy', 'bald', 'pigtails']), hat=rng.choice([None, None, 'nightcap']))
    if char_kw: kw.update(char_kw)
    c = make_char(name, **kw)
    c.root.parent = top; c.root.location = (0, 0.1, 0.2 - 1.0); c.root.rotation_euler = (0, 0, rng.uniform(-1.2, 1.2))
    pose(c, f0, 'sitsleep', neck=(rng.uniform(10, 30), 0, rng.uniform(-15, 15)))
    eyes(c, f0, 'closed')
    mouth(c, f0, open_=0.25)
    if bob:
        ph = rng.uniform(0, 6.28); amp = rng.uniform(0.12, 0.3); per = rng.uniform(70, 110)
        f = f0
        while f <= f1:
            key(proot, f, loc=(HOLE[0], HOLE[1], -2.0 + amp * math.sin(ph + (f - f0) / per * 6.28)))
            f += int(per / 4)
        ease_all(proot)
    if spin:
        key(c.root, f0, rot=(0, 0, 0)); key(c.root, f1, rot=(0, 0, spin * (f1 - f0) / FPS))
        for fc in fcurves(c.root):
            for kp in fc.keyframe_points: kp.interpolation = 'LINEAR'
    return c, proot

def ground(kind='night', size=400):
    g = box('ground', (size, size, 1), (0, 0, -0.5), mat('grass', (0.20, 0.42, 0.16) if kind not in ('night', 'midnight') else (0.12, 0.28, 0.12), rough=0.95), None, bev=0)
    return g

def village(kind='night', rows=(-3, 3), cols=(-3, 3), sleepers=0.75, seed=7, f0=1, f1=4000, center_hole=True,
            exclude=(), lights=0.55, far=True, people_on_street=0, sleeper_kw=None):
    """Grid of houses facing -y along streets. Returns dict {(i,j): house_root} and sleepers list."""
    rng = random.Random(seed)
    night = kind in ('night', 'midnight', 'dusk')
    ground(kind)
    road = mat('road', (0.16, 0.16, 0.18), rough=0.8)
    side = mat('sidewalk', (0.55, 0.55, 0.57), rough=0.9)
    sp = 14.0; rp = 18.0
    houses = {}; sl = []
    for j in range(rows[0], rows[1] + 1):
        y = j * rp
        box(f'road{j}', (sp * (cols[1] - cols[0] + 8), 6.0, 0.06), (0, y - 7.0, 0.03), road, None, bev=0)
        box(f'side{j}', (sp * (cols[1] - cols[0] + 8), 1.6, 0.12), (0, y - 3.6 - 0.3, 0.06), side, None, bev=0)
        for i in range(cols[0], cols[1] + 1):
            if (i, j) in exclude:
                continue
            x = i * sp + (j % 2) * 3.0
            far_h = far and (abs(i) > 2 or abs(j) > 2)
            h = house(f'h{i}_{j}', (x, y, 0), night=night, rng=rng, lights=lights, simple=far_h)
            houses[(i, j)] = h
            if rng.random() < 0.5:
                tree(f't{i}_{j}', (x + 5.5, y - 2.0, 0), s=rng.uniform(0.8, 1.2), rng=rng)
            if not far_h and rng.random() < 0.3:
                lamp_post(f'lp{i}_{j}', (x - 5.0, y - 4.6, 0), on=night)
            if sleepers and rng.random() < sleepers:
                c, p = sleeper(f's{i}_{j}', h, rng.uniform(2.5, 6.0), rng, f0=f0, f1=f1, char_kw=sleeper_kw)
                sl.append((c, p, (i, j)))
    return houses, sl

# ---------- interiors ----------
def bedroom(loc=(300, 0, 0), kind='night', hole=True, birthday=False, lamp=True, pole_len=14.0, poster=True):
    """Kid's bedroom, 6 x 5 m, ceiling 3.2 with a round hole above the bed. Window on +x wall.
    Returns dict with bed pole root/top, bracket nut, etc. Bed centre at loc + (-0.8, 0.8)."""
    ox, oy, oz = loc
    root = empty('bedroom', loc)
    W, D, H = 6.0, 5.0, 3.2
    wallc = (0.42, 0.55, 0.78)
    wm = mat('bed_wall', wallc, rough=0.9)
    floor = mat('floorwood', (0.45, 0.28, 0.16), rough=0.45, spec=0.5)
    ceil = mat('ceil', (0.92, 0.92, 0.95), rough=0.9)
    box('br_floor', (W, D, 0.2), (0, 0, -0.1), floor, root, bev=0)
    # floor planks
    for i in range(12):
        box(f'br_plank{i}', (W, 0.02, 0.01), (0, -D / 2 + i * D / 12, 0.003), mat('plankline', (0.3, 0.18, 0.1)), root, bev=0)
    box('br_back', (W, 0.2, H), (0, D / 2, H / 2), wm, root, bev=0)
    box('br_left', (0.2, D, H), (-W / 2, 0, H / 2), wm, root, bev=0)
    # right wall with a window opening: build in pieces
    wx = W / 2
    box('br_right_a', (0.2, 1.6, H), (wx, -D / 2 + 0.8, H / 2), wm, root, bev=0)
    box('br_right_b', (0.2, 1.4, H), (wx, D / 2 - 0.7, H / 2), wm, root, bev=0)
    box('br_right_c', (0.2, 2.0, 1.0), (wx, -0.1 + 0.0, 0.5), wm, root, bev=0)
    box('br_right_d', (0.2, 2.0, 0.6), (wx, -0.1, H - 0.3), wm, root, bev=0)
    trim = mat('trim', (0.97, 0.97, 0.95), rough=0.5)
    box('br_win_sill', (0.4, 2.2, 0.1), (wx - 0.1, -0.1, 1.0), trim, root, bev=0.02)
    box('br_win_mid', (0.12, 0.08, 1.6), (wx, -0.1, 1.8), trim, root, bev=0)
    box('br_win_mid2', (0.12, 2.0, 0.08), (wx, -0.1, 1.8), trim, root, bev=0)
    for s in (-1, 1):
        box(f'br_curtain{s}', (0.1, 0.5, 2.1), (wx - 0.2, -0.1 + s * 1.15, 1.75), mat('curtain', (0.95, 0.85, 0.55), rough=0.95), root, bev=0.04)
    # baseboard
    box('br_base_b', (W, 0.05, 0.15), (0, D / 2 - 0.12, 0.075), trim, root, bev=0)
    # ceiling with hole
    cz = H + 0.1
    cl = box('br_ceil', (W, D, 0.2), (0, 0, cz), ceil, root, bev=0)
    bx, by = -0.8, 0.8
    if hole:
        cl.data = cl.data.copy()
        cut = cyl('br_cut', 0.6, 2, (ox + bx, oy + by, oz + cz), None, None)
        cut.hide_render = True; cut.display_type = 'WIRE'
        m = cl.modifiers.new('hole', 'BOOLEAN'); m.object = cut; m.operation = 'DIFFERENCE'; m.solver = 'EXACT'
        ring = cyl('br_ring', 0.68, 0.06, (ox + bx, oy + by, oz + cz - 0.12), trim, None)
        r2 = ring.modifiers.new('hole', 'BOOLEAN'); r2.object = cut; r2.solver = 'EXACT'
        # dark shaft above the hole and the roof hole sky beyond
        shaft = cyl('br_shaft', 0.62, 3.0, (ox + bx, oy + by, oz + cz + 1.6), mat('shaft', (0.2, 0.16, 0.13), rough=0.9), None)
        shaft.data.polygons.foreach_set('use_smooth', [True] * len(shaft.data.polygons))
        bpy.context.view_layer.objects.active = shaft
        # remove caps so we see sky through it
        import bmesh
        bm = bmesh.new(); bm.from_mesh(shaft.data)
        caps = [f for f in bm.faces if abs(f.normal.z) > 0.9]
        bmesh.ops.delete(bm, geom=caps, context='FACES'); bm.to_mesh(shaft.data); bm.free()
        shaft.modifiers.new('solid', 'SOLIDIFY').thickness = 0.05
    # bed
    bf = mat('bedframe', (0.40, 0.22, 0.12), rough=0.5)
    sheet = mat('sheet', (0.92, 0.95, 1.0), rough=0.8)
    blanket = mat('blanket', (0.20, 0.35, 0.75), rough=0.95)
    box('bed_frame', (1.7, 2.4, 0.45), (bx, by, 0.3), bf, root, bev=0.05)
    box('bed_head', (1.8, 0.2, 1.2), (bx, by + 1.25, 0.6), bf, root, bev=0.06)
    box('bed_mat', (1.6, 2.2, 0.3), (bx, by - 0.05, 0.65), sheet, root, bev=0.1)
    box('bed_blanket', (1.66, 1.4, 0.32), (bx, by - 0.45, 0.68), blanket, root, bev=0.1)
    box('bed_pillow', (1.0, 0.5, 0.22), (bx, by + 0.85, 0.88), sheet, root, bev=0.1)
    # pole through the bed centre (the bed frame has a sleeve); bracket on the side of the frame
    proot, top = make_pole('bedpole', pole_len, (0, 0, 0), parent=root)
    proot.location = (bx, by - 0.2, 1.05 - pole_len)  # seat ~1.05 above floor when at rest
    sleeve = cyl('bed_sleeve', 0.13, 0.5, (ox + bx, oy + by - 0.2, oz + 0.75), mat('steel', (0.7, 0.72, 0.75), rough=0.3, metal=1.0), None)
    broot, nut = bracket('bedbr', (bx, by - 0.2, 0.62), root)
    broot.location = (bx, by - 0.2 - 0.0, 0.62)
    # put the bracket's wing nut on the front side of the pole (toward -y), visible
    broot.rotation_euler = (0, 0, 0)
    # nightstand + lamp
    ns = mat('nightstand', (0.85, 0.7, 0.45), rough=0.6)
    box('ns', (0.7, 0.6, 0.7), (bx + 1.4, by + 0.8, 0.35), ns, root, bev=0.04)
    if lamp:
        sphere('ns_lamp', 0.18, (ox + bx + 1.4, oy + by + 0.8, oz + 0.95), mat('lampglow', (1, 0.9, 0.7), emit=(1, 0.75, 0.45), strength=10), None, scale=(1, 1, 1.2))
        pl = bpy.data.lights.new('ns_L', 'POINT'); pl.energy = 45 if kind in ('night', 'midnight') else 15; pl.color = (1.0, 0.72, 0.42); pl.shadow_soft_size = 0.25
        po = bpy.data.objects.new('ns_Lo', pl); link(po); po.location = (ox + bx + 1.4, oy + by + 0.8, oz + 1.2)
    # rug, desk, poster, shelf
    box('rug', (2.4, 1.8, 0.03), (bx + 0.8, by - 2.0, 0.015), mat('rug', (0.85, 0.65, 0.25), rough=1.0), root, bev=0)
    box('desk', (1.4, 0.7, 0.08), (-W / 2 + 0.9, -1.2, 0.85), ns, root, bev=0.02)
    for dx in (-0.6, 0.6):
        box(f'desk_leg{dx}', (0.08, 0.6, 0.85), (-W / 2 + 0.9 + dx, -1.2, 0.42), ns, root, bev=0.01)
    if poster:
        box('poster', (0.05, 1.0, 1.3), (-W / 2 + 0.12, 0.8, 2.0), mat('posterbg', (0.15, 0.3, 0.85), rough=0.7), root, bev=0.01)
        sphere('poster_moon', 0.28, (ox - W / 2 + 0.16, oy + 0.8, oz + 2.1), mat('posterm', (1, 1, 1), rough=0.5), None, scale=(0.15, 1, 1))
    box('shelf', (1.6, 0.3, 0.06), (0.5, D / 2 - 0.2, 2.1), ns, root, bev=0.01)
    for i, c in enumerate([(0.9, 0.3, 0.2), (0.2, 0.6, 0.9), (0.95, 0.8, 0.2), (0.3, 0.75, 0.4)]):
        box(f'book{i}', (0.12, 0.25, 0.35), (0.0 + i * 0.16, D / 2 - 0.2, 2.31), mat(f'book{i}', c), root, bev=0.01)
    # outside the window: a backdrop of the village at night is the world sky; add a window light
    al = bpy.data.lights.new('win_light', 'AREA'); al.shape = 'RECTANGLE'; al.size = 2.0; al.size_y = 1.6
    al.energy = {'night': 120, 'midnight': 80, 'dusk': 300, 'sunrise': 600, 'morning': 900, 'day': 900}[kind]
    al.color = (0.55, 0.65, 1.0) if kind in ('night', 'midnight') else (1.0, 0.85, 0.65)
    ao = bpy.data.objects.new('win_light', al); link(ao)
    ao.location = (ox + wx + 0.5, oy - 0.1, oz + 1.8); ao.rotation_euler = (0, math.radians(-90), 0)
    # fill from above (bounce)
    fl = bpy.data.lights.new('room_fill', 'AREA'); fl.size = 4; fl.energy = 60 if kind in ('night', 'midnight') else 200
    fl.color = (0.7, 0.75, 1.0) if kind in ('night', 'midnight') else (1.0, 0.95, 0.9)
    fo = bpy.data.objects.new('room_fill', fl); link(fo); fo.location = (ox + 1.0, oy - 1.0, oz + H - 0.05)
    if birthday:
        for i, (c, dx) in enumerate([((0.95, 0.2, 0.3), -0.3), ((0.2, 0.5, 1.0), 0.0), ((1.0, 0.8, 0.1), 0.3)]):
            sphere(f'balloon{i}', 0.28, (ox + bx + 1.3 + dx, oy + by + 0.6 + dx * 0.5, oz + 2.4 + abs(dx)), mat(f'balloon{i}', c, rough=0.25, spec=0.8), None, scale=(1, 1, 1.2))
            cyl(f'bstring{i}', 0.008, 1.5, (ox + bx + 1.3 + dx * 0.6, oy + by + 0.6 + dx * 0.3, oz + 1.6), mat('string', (0.9, 0.9, 0.9)), None)
        text('banner', 'ALLES GUTE!', (ox - 0.5, oy + D / 2 - 0.12, oz + 2.75), 0.28, mat('bannerm', (1, 0.3, 0.55), emit=(1, 0.3, 0.55), strength=1.5))
    return dict(root=root, pole=proot, top=top, nut=nut, bracket=broot, bed=(ox + bx, oy + by, oz), ceil_z=cz,
                hole_world=(ox + bx, oy + by - 0.2), pole_len=pole_len)

def kitchen(loc=(400, 0, 0), kind='day'):
    ox, oy, oz = loc
    root = empty('kitchen', loc)
    W, D, H = 7.0, 6.0, 3.0
    wm = mat('kit_wall', (0.95, 0.9, 0.78), rough=0.9)
    box('k_floor', (W, D, 0.2), (0, 0, -0.1), mat('kfloor', (0.55, 0.36, 0.2), rough=0.4, spec=0.5), root, bev=0)
    box('k_back', (W, 0.2, H), (0, D / 2, H / 2), wm, root, bev=0)
    box('k_left', (0.2, D, H), (-W / 2, 0, H / 2), wm, root, bev=0)
    box('k_ceil', (W, D, 0.2), (0, 0, H + 0.1), mat('ceil', (0.92, 0.92, 0.95), rough=0.9), root, bev=0)
    cab = mat('cab', (0.98, 0.98, 0.97), rough=0.4)
    cab2 = mat('cab2', (0.62, 0.45, 0.62), rough=0.5)
    top = mat('counter', (0.3, 0.3, 0.32), rough=0.3, spec=0.6)
    for i in range(5):
        x = -W / 2 + 0.7 + i * 1.0
        box(f'k_cab{i}', (0.95, 0.65, 0.9), (x, D / 2 - 0.45, 0.45), cab if i % 2 else cab2, root, bev=0.03)
        box(f'k_up{i}', (0.95, 0.4, 0.8), (x, D / 2 - 0.3, 2.1), cab2 if i % 2 else cab, root, bev=0.03)
        box(f'k_knob{i}', (0.05, 0.04, 0.2), (x + 0.35, D / 2 - 0.79, 0.65), mat('gold', (1.0, 0.75, 0.2), rough=0.25, metal=1.0), root, bev=0.01)
    box('k_counter', (5.0, 0.7, 0.08), (-W / 2 + 2.6, D / 2 - 0.45, 0.94), top, root, bev=0.02)
    box('k_fridge', (1.0, 0.8, 2.2), (W / 2 - 1.2, D / 2 - 0.5, 1.1), mat('fridge', (0.85, 0.87, 0.9), rough=0.25, metal=0.3), root, bev=0.06)
    # window on the back wall above the counter: a bright panel (garden)
    box('k_win', (1.6, 0.05, 1.0), (-0.5, D / 2 - 0.08, 1.75), mat('k_winglow', (0.7, 0.9, 1.0), emit=(0.75, 0.9, 1.0), strength=2.5 if kind != 'night' else 0.2), root, bev=0)
    # table + chairs
    tw = mat('table', (0.55, 0.32, 0.17), rough=0.5)
    box('k_table', (1.8, 1.1, 0.1), (0.3, -0.6, 0.85), tw, root, bev=0.03)
    for dx in (-0.8, 0.8):
        for dy in (-0.45, 0.45):
            box(f'k_tleg{dx}{dy}', (0.1, 0.1, 0.8), (0.3 + dx, -0.6 + dy, 0.4), tw, root, bev=0.01)
    for i, (dx, dy, rz) in enumerate([(-1.3, -0.6, 90), (1.9, -0.6, -90)]):
        c = empty(f'k_chair{i}', (0.3 + dx, -0.6 + dy, 0), root, rot=(0, 0, math.radians(rz)))
        box(f'k_cs{i}', (0.6, 0.6, 0.08), (0, 0, 0.5), tw, c, bev=0.02)
        box(f'k_cb{i}', (0.6, 0.08, 0.7), (0, 0.27, 0.85), tw, c, bev=0.02)
    # fruit bowl
    cyl('k_bowl', 0.25, 0.1, (ox + 0.3, oy - 0.6, oz + 0.95), mat('bowl', (0.9, 0.9, 0.95), rough=0.3), None)
    for i, c in enumerate([(0.9, 0.15, 0.1), (1.0, 0.75, 0.1), (0.4, 0.8, 0.2)]):
        sphere(f'k_fruit{i}', 0.09, (ox + 0.2 + i * 0.1, oy - 0.6 + (i % 2) * 0.08, oz + 1.05), mat(f'fruit{i}', c, rough=0.35), None)
    # warm ceiling lamp + window light
    sphere('k_lamp', 0.25, (ox + 0.3, oy - 0.6, oz + H - 0.4), mat('klampglow', (1, 0.9, 0.7), emit=(1, 0.8, 0.55), strength=12), None, scale=(1.4, 1.4, 0.6))
    pl = bpy.data.lights.new('k_L', 'POINT'); pl.energy = 220; pl.color = (1, 0.8, 0.55); pl.shadow_soft_size = 0.5
    po = bpy.data.objects.new('k_Lo', pl); link(po); po.location = (ox + 0.3, oy - 0.6, oz + H - 0.7)
    al = bpy.data.lights.new('k_win', 'AREA'); al.size = 1.6; al.energy = 250; al.color = (0.85, 0.92, 1.0)
    ao = bpy.data.objects.new('k_winL', al); link(ao); ao.location = (ox - 0.5, oy + D / 2 - 0.3, oz + 1.75); ao.rotation_euler = (math.radians(90), 0, 0)
    fl = bpy.data.lights.new('k_fill', 'AREA'); fl.size = 5; fl.energy = 200; fl.color = (1, 0.95, 0.9)
    fo = bpy.data.objects.new('k_fill', fl); link(fo); fo.location = (ox, oy - 2.5, oz + 2.6)
    return dict(root=root, ceil_z=H, table=(ox + 0.3, oy - 0.6, oz + 0.9))

def smoke(name, loc, f0, f1, n=6, rng=None, scale=1.0):
    rng = rng or random.Random(hash(name) & 0xfff)
    m = mat('smoke', (0.75, 0.78, 0.85), rough=1.0)
    for i in range(n):
        s = sphere(f'{name}_{i}', 0.5 * scale, loc, m, None, seg=12)
        s.visible_shadow = False
        period = int(FPS * 3.0)
        off = int(i * period / n)
        # loop: rise and grow
        f = f0 - off
        while f < f1 + period:
            key(s, f, loc=(loc[0], loc[1], loc[2]), scale=0.3 * scale)
            key(s, f + period - 1, loc=(loc[0] + rng.uniform(0.5, 1.5), loc[1] + rng.uniform(-0.5, 0.5), loc[2] + 3.5 * scale), scale=1.3 * scale)
            for fc in fcurves(s):
                for kp in fc.keyframe_points: kp.interpolation = 'LINEAR'
            f += period

def zzz(name, loc, f0, f1, parent=None, size=0.35):
    m = mat('zzz', (1, 1, 1), emit=(0.85, 0.9, 1.0), strength=2.0)
    for i in range(3):
        t = text(f'{name}_z{i}', 'z' if i < 2 else 'Z', loc, size * (0.7 + 0.25 * i), m, rot=(math.radians(90), 0, 0))
        if parent: t.parent = parent; t.location = loc
        per = 40; off = i * per // 3
        f = f0 - off
        while f < f1 + per:
            key(t, f, loc=(loc[0], loc[1], loc[2]), scale=0.01)
            key(t, f + 8, loc=(loc[0] + 0.15, loc[1], loc[2] + 0.3), scale=1.0)
            key(t, f + per - 1, loc=(loc[0] + 0.5, loc[1], loc[2] + 1.0), scale=0.01)
            f += per
