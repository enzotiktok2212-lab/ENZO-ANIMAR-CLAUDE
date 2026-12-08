# Modelos de «kruemel» hechos en Blender (bpy 5.3): python3 modelos.py <carpeta_salida>
# Unidades del motor three.js (un adulto mide ≈ 5). Blender es Z arriba; el glTF sale Y arriba.
#   monstruo.glb  el monstruo con cabeza de paloma (≈ 20 de alto): cuerpo de plumas con subdivisión, pecho claro, cuello tornasol,
#                 cabeza de paloma con pico y ojos naranjas. Piezas con su pivote para animarlas en three.js:
#                 cuerpo, cabeza (pivote en el cuello), ala_L / ala_R (pivote en el hombro), pata_L / pata_R (pivote en la cadera), cola, pajarita.
#   nido.glb      nido gigante (Ø ≈ 46) de ramas trenzadas, fondo de paja, mantas y un pan enorme mordido.
#   villa.glb     villa blanca del alcalde: dos plantas, pórtico de 4 columnas con frontón, escalinata, ventanas con contraventanas, tejado de pizarra.
#   deportivo.glb deportivo rojo con lazo gigante encima (regalo).
import bpy, bmesh, math, random, sys, os
from mathutils import Vector
OUT = sys.argv[-1] if len(sys.argv) > 1 and not sys.argv[-1].endswith('.py') else '.'
os.makedirs(OUT, exist_ok=True)
QUE = [a for a in sys.argv[1:-1] if not a.endswith('.py')] or ['monstruo', 'nido', 'villa', 'deportivo']

def limpiar():
    bpy.ops.wm.read_factory_settings(use_empty=True)
MATS = {}
def material(nombre, rgb, rough=.8, metal=0., emit=0.):
    if nombre in MATS: return MATS[nombre]
    m = bpy.data.materials.new(nombre); m.use_nodes = True; b = m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = (*rgb, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = (*rgb, 1); b.inputs['Emission Strength'].default_value = emit
    MATS[nombre] = m; return m
def tono(o, rgb, var=.1, seed=0):
    r = random.Random(seed); me = o.data
    if not me.color_attributes: me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER')
    ca = me.color_attributes[0]
    for i, d in enumerate(ca.data): k = 1 + (r.random() - .5) * 2 * var; d.color = (min(1, rgb[0] * k), min(1, rgb[1] * k), min(1, rgb[2] * k), 1)
def fin(o, mat, rgb=(1, 1, 1), var=.06, seed=0, smooth=True, sub=0):
    if sub: m = o.modifiers.new('sd', 'SUBSURF'); m.levels = sub; m.render_levels = sub
    o.data.materials.append(mat); tono(o, rgb, var, seed)
    if smooth: bpy.ops.object.shade_smooth()
    return o
def esfera(n, r, loc, sc=(1, 1, 1), mat=None, rgb=(1, 1, 1), sub=1, seg=24, var=.05, seed=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, radius=r, location=loc); o = bpy.context.object; o.name = n; o.scale = sc
    bpy.ops.object.transform_apply(scale=True); return fin(o, mat, rgb, var, seed, sub=sub)
def caja(n, size, loc, mat, rot=(0, 0, 0), bevel=.05, rgb=(1, 1, 1), var=.06, seed=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); o = bpy.context.object; o.name = n; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel: m = o.modifiers.new('bv', 'BEVEL'); m.width = bevel; m.segments = 2; m.limit_method = 'ANGLE'
    return fin(o, mat, rgb, var, seed, smooth=False)
def cil(n, r0, r1, a, b, mat, rgb=(1, 1, 1), v=16, seed=0, var=.06, smooth=True):
    A, B = Vector(a), Vector(b); d = B - A
    bpy.ops.mesh.primitive_cone_add(vertices=v, radius1=r0, radius2=r1, depth=d.length, location=(A + B) / 2); o = bpy.context.object; o.name = n
    o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d.normalized()); bpy.ops.object.transform_apply(rotation=True)
    return fin(o, mat, rgb, var, seed, smooth=smooth)
def unir(n, objs):
    for o in objs:
        bpy.context.view_layer.objects.active = o
        for m in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); objs[0].name = n; return objs[0]
def pivote(o, p):
    """mueve el origen del objeto a p (mundo)"""
    bpy.context.scene.cursor.location = p; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.origin_set(type='ORIGIN_CURSOR'); bpy.context.scene.cursor.location = (0, 0, 0)
def exportar(n):
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, n + '.glb'), export_format='GLB', export_yup=True, export_apply=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False)
    print('->', n)

# ------------------------------------------------------------------ monstruo (mira a -Y en Blender = +Z en three.js)
def monstruo():
    limpiar(); MATS.clear(); random.seed(5)
    plum = material('plumas', (.6, .66, .78), .85); claro = material('pecho', (.9, .92, .96), .9); osc = material('plumas_osc', (.32, .36, .46), .85)
    iri = material('tornasol', (.2, .62, .5), .3, .5); pico = material('pico', (.2, .18, .2), .45); cera = material('cera', (.95, .93, .93), .9)
    ojo = material('ojo', (1, .62, .1), .25); neg = material('pupila', (.01, .01, .01), .08); bri = material('brillo', (1, 1, 1), .2, 0, 2); rosa = material('patas', (.9, .45, .52), .6)
    F = -1  # adelante = -Y
    # cuerpo: huevo grande + barriga
    c = [esfera('c0', 5, (0, 0, 8.2), (1, .95, 1.25), plum, sub=1, seg=32), esfera('c1', 4.2, (0, F * 1.3, 7.6), (.92, .8, 1.15), claro, sub=1, seg=32)]
    # plumas del cuerpo: escamas (esferas aplanadas) en filas
    r = random.Random(2)
    for k in range(70):
        a = r.uniform(-2.4, 2.4) + math.pi / 2 * 0; z = r.uniform(4.5, 12.4); ang = r.uniform(.6, 2 * math.pi - .6) + math.pi / 2
        x, y = math.cos(ang) * 4.9 * (1 - abs(z - 8.2) / 14), math.sin(ang) * 4.6 * (1 - abs(z - 8.2) / 14)
        if y < -2.5: continue
        o = esfera(f'p{k}', .9, (x, y, z), (1, .35, .7), plum if k % 3 else osc, sub=0, seg=10, var=.12, seed=k)
        o.rotation_euler = (0, 0, ang + math.pi / 2); c.append(o)
    cuerpo = unir('cuerpo', c)
    # cuello tornasol
    cuello = unir('cuello_', [esfera('n0', 3.0, (0, F * .4, 12.6), (1, 1, .85), iri, sub=1, seg=28)])
    cuerpo = unir('cuerpo', [cuerpo, cuello])
    # cabeza (pivote en el cuello)
    h = [esfera('h0', 2.7, (0, F * .7, 15.6), (.95, 1.05, 1), plum, sub=1, seg=32)]
    for s in (-1, 1):
        h.append(esfera(f'oj{s}', .95, (s * 1.6, F * 2.2, 16.1), (1, 1, 1), ojo, sub=1))
        h.append(esfera(f'pu{s}', .55, (s * 1.85, F * 2.75, 16.15), (1, 1, 1), neg, sub=1))
        h.append(esfera(f'br{s}', .16, (s * 1.95, F * 3.2, 16.4), (1, 1, 1), bri, sub=0, seg=10))
    h.append(cil('pico', .8, .15, (0, F * 2.4, 15.2), (0, F * 5.0, 14.8), pico, v=20))
    h.append(esfera('cera', .7, (0, F * 2.7, 15.75), (1.25, 1, .6), cera, sub=1))
    for k in range(5): h.append(esfera(f'cr{k}', .55, (0, F * (.4 - k * .55) + 1.2, 18.0 - k * .1), (.6, 1, 1), osc, sub=0, seg=10))
    cabeza = unir('cabeza', h); pivote(cabeza, (0, F * .4, 13.5))
    # alas (pivote en el hombro); plumas largas escalonadas
    for s, n in ((-1, 'ala_R'), (1, 'ala_L')):
        a = [esfera(f'w{s}', 2.2, (s * 5.2, .6, 9.6), (.55, 1.3, 1.9), plum, sub=1)]
        for k in range(7):
            o = caja(f'f{s}{k}', (.5, 1.7, 7.5 + k * .45), (s * (5.4 + k * .06), -1.6 + k * .75, 6.4 - k * .25), osc if k % 2 else plum, rot=(-.15 + k * .05, s * -.12, 0), bevel=.35, seed=k)
            a.append(o)
        ala = unir(n, a); pivote(ala, (s * 4.4, .4, 11.2))
    # cola
    cola = unir('cola', [caja(f't{k}', (1.2, 5.5, .5), ((k - 2) * 1.15, 6.2, 5.0), osc if k % 2 else plum, rot=(.45, 0, (k - 2) * -.15), bevel=.25, seed=k) for k in range(5)])
    # patas rosas con dedos (pivote en la cadera)
    for s, n in ((-1, 'pata_R'), (1, 'pata_L')):
        p = [cil(f'l{s}', .5, .42, (s * 2, F * .5, 3.6), (s * 2, F * .5, .5), rosa)]
        for a in (-.5, 0, .5): p.append(cil(f'd{s}{a}', .3, .15, (s * 2, F * .5, .4), (s * 2 + math.sin(a) * 1.6, F * .5 + F * math.cos(a) * 1.6, .2), rosa))
        p.append(cil(f'd{s}b', .28, .14, (s * 2, F * .5, .4), (s * 2, F * .5 + 1.2, .25), rosa))
        pata = unir(n, p); pivote(pata, (s * 2, F * .5, 3.8))
    # pajarita roja (se enseña al final)
    rojo = material('pajarita', (.85, .1, .15), .5)
    pj = unir('pajarita', [cil('pl', 0, 1.0, (0, F * 3.2, 12.3), (-1.7, F * 3.2, 12.3), rojo, v=4), cil('pr', 0, 1.0, (0, F * 3.2, 12.3), (1.7, F * 3.2, 12.3), rojo, v=4), esfera('pc', .45, (0, F * 3.3, 12.3), (1, 1, 1), rojo, sub=0)])
    pivote(pj, (0, F * 3.2, 12.3))
    exportar('monstruo')

# ------------------------------------------------------------------ nido
def nido():
    limpiar(); MATS.clear(); r = random.Random(7)
    ram = [material('rama', (.5, .33, .17), .95), material('rama2', (.38, .25, .13), .95), material('rama3', (.62, .45, .25), .95)]
    paja = material('paja', (.82, .66, .34), 1); pan = material('pan', (.78, .5, .22), .8); miga = material('miga', (.96, .86, .62), 1)
    R = []
    for i in range(900):
        a = r.uniform(0, 2 * math.pi); rr = r.uniform(18.5, 24.5); t = (rr - 18.5) / 6; zc = 5.2 * math.sin(t * math.pi) * .95 + r.uniform(-.4, .4)
        L = r.uniform(5, 10); tang = a + math.pi / 2 + r.uniform(-.7, .7); el = r.uniform(-.5, .5)
        c = Vector((math.cos(a) * rr, math.sin(a) * rr, max(.3, zc))); d = Vector((math.cos(tang) * math.cos(el), math.sin(tang) * math.cos(el), math.sin(el))) * L / 2
        R.append(cil(f'r{i}', r.uniform(.14, .3), r.uniform(.08, .16), c - d, c + d, ram[i % 3], v=6, seed=i, var=.15, smooth=False))
    unir('ramas', R)
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=19.5, depth=1.6, location=(0, 0, .8)); f = bpy.context.object; f.name = 'fondo'; fin(f, paja, var=.1, smooth=False)
    P = [esfera('pan', 2.4, (3, -2, 2.4), (1.6, 1, .8), pan, sub=1)]
    for i in range(50): a = r.uniform(0, 6.28); d = r.uniform(0, 15); P.append(caja(f'm{i}', (r.uniform(.5, 1.2), r.uniform(.5, 1.1), r.uniform(.3, .7)), (math.cos(a) * d, math.sin(a) * d, 1.8), miga if i % 3 else pan, rot=(r.random(), r.random(), r.random()), bevel=.12, seed=i))
    unir('pan', P)
    for i, (x, y, col) in enumerate([(-8, 4, (.85, .2, .22)), (6, 7, (.17, .42, .72)), (9, -5, (1, .82, .25)), (-6, -8, (.66, .47, .78))]):
        m = material(f'manta{i}', col, 1); caja(f'manta{i}', (6, 4, .3), (x, y, 1.75), m, rot=(0, 0, x * .1), bevel=.15, seed=i)
    exportar('nido')

# ------------------------------------------------------------------ villa (fachada a -Y)
def villa():
    limpiar(); MATS.clear(); r = random.Random(9)
    bl = material('fachada', (.96, .95, .92), .6); piz = material('pizarra', (.22, .26, .32), .55); vid = material('cristal', (.45, .7, .9), .05, .2, .25)
    cont = material('contraventana', (.15, .3, .22), .6); puerta = material('puerta', (.35, .1, .08), .4); oro = material('oro', (1, .78, .25), .25, 1)
    gris = material('escalon', (.86, .84, .8), .7)
    caja('casa', (46, 20, 18), (0, 10, 9), bl, bevel=.2)
    caja('cornisa', (47.4, 21.4, 1), (0, 10, 18.4), bl, bevel=.2)
    # tejado a cuatro aguas con buhardillas
    bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=33, radius2=10, depth=9, location=(0, 10, 23.4), rotation=(0, 0, math.pi / 4)); t = bpy.context.object; t.scale = (1, .48, 1); fin(t, piz, smooth=False)
    for x in (-12, 0, 12): caja(f'bh{x}', (4, 3, 4), (x, 1.5, 22), bl, bevel=.1); caja(f'bhv{x}', (2.4, .2, 2.6), (x, -.05, 22), vid, bevel=0)
    for x in (-15, 15): caja(f'ch{x}', (2, 2, 6), (x, 14, 27), material('ladrillo', (.6, .28, .2), .9), bevel=.1)
    # ventanas con marco, contraventanas y alféizar
    for s in (-1, 1):
        for i in range(3):
            for z in (5, 13):
                x = s * (9 + i * 6)
                caja(f'v{s}{i}{z}', (3.2, .3, 4.6), (x, -.1, z), vid, bevel=0); caja(f'mv{s}{i}{z}', (3.8, .5, 5.2), (x, .05, z), bl, bevel=.08)
                caja(f'cv{s}{i}{z}', (3.2, .4, 4.6), (x, -.2, z), vid, bevel=0)
                for d in (-1, 1): caja(f'co{s}{i}{z}{d}', (1.4, .25, 4.8), (x + d * 2.4, -.25, z), cont, bevel=.04)
                caja(f'al{s}{i}{z}', (4.2, .9, .4), (x, -.4, z - 2.6), bl, bevel=.06)
                caja(f'fr{s}{i}{z}', (4.2, .6, .6), (x, -.3, z + 2.9), bl, bevel=.06)
    # pórtico con 4 columnas estriadas, frontón y escalinata
    for i in range(4):
        x = -6 + i * 4; cil(f'col{i}', .85, .75, (x, -5, .6), (x, -5, 15), bl, v=20); caja(f'ba{i}', (2.1, 2.1, .6), (x, -5, .3), bl, bevel=.06); caja(f'cap{i}', (2.1, 2.1, .6), (x, -5, 15.3), bl, bevel=.06)
    caja('dintel', (16, 7, 1.4), (0, -3, 16.2), bl, bevel=.12)
    bpy.ops.mesh.primitive_cone_add(vertices=3, radius1=9.5, depth=7, location=(0, -3, 18.2), rotation=(math.pi / 2, 0, 0)); f = bpy.context.object; f.scale = (1, .38, 1); bpy.ops.object.transform_apply(scale=True); f.rotation_euler = (math.pi / 2, 0, 0); fin(f, bl, smooth=False)
    for k in range(5): caja(f'es{k}', (14 - k * .8, 1.3, .5), (0, -8.6 + k * 1.1, .25 + k * .5), gris, bevel=.05)
    caja('puerta', (5, .4, 8.6), (0, -.2, 4.3), puerta, bevel=.06); caja('arco', (6, .6, 1.2), (0, -.1, 9.2), bl, bevel=.08)
    for s in (-1, 1): bpy.ops.mesh.primitive_torus_add(major_radius=.4, minor_radius=.08, location=(s * 1.1, -.5, 4.4), rotation=(math.pi / 2, 0, 0)); fin(bpy.context.object, oro)
    exportar('villa')

# ------------------------------------------------------------------ deportivo con lazo (morro a -Y)
def deportivo():
    limpiar(); MATS.clear()
    rojo = material('carroceria', (.8, .03, .06), .2, .6); neg = material('goma', (.05, .05, .06), .7); cro = material('cromo', (.85, .85, .88), .15, 1)
    vid = material('cristal_coche', (.08, .12, .18), .05, .3); luz = material('faro', (1, .96, .85), .2, 0, 3); pil = material('piloto', (.9, .05, .08), .3, 0, 2); lazo = material('lazo', (1, .82, .2), .4, .3)
    # carrocería: perfil extruido y suavizado
    bm = bmesh.new(); prof = [(-5.3, .55), (5.0, .55), (5.4, 1.2), (5.2, 1.55), (2.6, 1.9), (1.2, 2.1), (.2, 3.0), (-1.3, 3.05), (-3.2, 2.5), (-5.0, 1.9), (-5.45, 1.2)]
    vs0 = [bm.verts.new((-2.2, -y, z)) for y, z in prof]; vs1 = [bm.verts.new((2.2, -y, z)) for y, z in prof]
    bm.faces.new(vs0[::-1]); bm.faces.new(vs1)
    for i in range(len(prof)): j = (i + 1) % len(prof); bm.faces.new((vs0[i], vs0[j], vs1[j], vs1[i]))
    me = bpy.data.meshes.new('car'); bm.to_mesh(me); o = bpy.data.objects.new('carroceria', me); bpy.context.collection.objects.link(o); bpy.context.view_layer.objects.active = o; o.select_set(True)
    m = o.modifiers.new('bv', 'BEVEL'); m.width = .35; m.segments = 4; fin(o, rojo, smooth=True)
    caja('lunas', (4.0, 3.2, .9), (0, .1, 2.55), vid, rot=(.12, 0, 0), bevel=.25)
    for sx in (-1, 1):
        for sy in (-1, 1): cil(f'r{sx}{sy}', .95, .95, (sx * 2.0, sy * 3.35, .95), (sx * 2.55, sy * 3.35, .95), neg, v=24); cil(f'l{sx}{sy}', .6, .6, (sx * 2.5, sy * 3.35, .95), (sx * 2.6, sy * 3.35, .95), cro, v=10)
        esfera(f'f{sx}', .45, (sx * 1.5, -5.2, 1.45), (1, .5, .8), luz, sub=0); caja(f'p{sx}', (1.3, .2, .22), (sx * 1.35, 5.5, 1.7), pil, bevel=.04)
    # lazo gigante encima
    caja('cinta1', (4.7, .5, .1), (0, 0, 3.12), lazo, bevel=.05); caja('cinta2', (.5, 10.8, .1), (0, 0, 2.2), lazo, bevel=.05)
    for s in (-1, 1): bpy.ops.mesh.primitive_torus_add(major_radius=1.2, minor_radius=.35, location=(s * 1.0, 0, 4.0), rotation=(math.pi / 2, s * .5, 0)); o = bpy.context.object; o.scale = (1, 1, .55); fin(o, lazo)
    esfera('nudo', .55, (0, 0, 3.5), (1, 1, 1), lazo, sub=1)
    exportar('deportivo')

for q in QUE: globals()[q]()
