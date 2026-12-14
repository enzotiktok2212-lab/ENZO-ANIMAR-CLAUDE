# Modelos de «fenster» hechos en Blender (bpy 5.3): python modelos.py <carpeta_salida>
# Geometría con biseles reales y tablas sueltas (cada tabla con su tono en el color de vértice);
# los materiales llevan nombres que el motor three.js sustituye por PBR (madera, corteza, tejas).
#   hochsitz.glb  puesto de caza de troncos con cabina, techo, escalera y ventanas
#   scheune.glb   granero de tablas rojas con portón en X, pajar, tejado de tejas y alero
#   mais.glb      una planta de maíz (tallo, 9 hojas curvas, 2 mazorcas, penacho)
#   fernglas.glb  prismáticos
import bpy, bmesh, math, random, sys, os
from mathutils import Vector, Matrix
OUT = sys.argv[-1] if len(sys.argv) > 1 and not sys.argv[-1].endswith('.py') else '.'
os.makedirs(OUT, exist_ok=True)

def limpiar():
    bpy.ops.wm.read_factory_settings(use_empty=True)

MATS = {}
def material(nombre, rgb, rough=.8, metal=0.):
    if nombre in MATS: return MATS[nombre]
    m = bpy.data.materials.new(nombre); m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = (*rgb, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    MATS[nombre] = m; return m

def tono(obj, rgb, var=.12, seed=0):
    """color de vértice por objeto (cada tabla un poco distinta)"""
    r = random.Random(seed); k = 1 + (r.random() - .5) * 2 * var
    me = obj.data
    if not me.color_attributes: me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER')
    ca = me.color_attributes[0]
    for d in ca.data: d.color = (min(1, rgb[0] * k), min(1, rgb[1] * k), min(1, rgb[2] * k), 1)

def caja(nombre, size, loc, mat, rot=(0, 0, 0), bevel=.03, rgb=(1, 1, 1), var=.1, seed=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object; o.name = nombre; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        m = o.modifiers.new('bv', 'BEVEL'); m.width = bevel; m.segments = 2; m.limit_method = 'ANGLE'
    o.data.materials.append(mat); tono(o, rgb, var, seed); return o

def tronco(nombre, r0, r1, a, b, mat, rgb=(1, 1, 1), seed=0):
    A, B = Vector(a), Vector(b); d = B - A
    bpy.ops.mesh.primitive_cone_add(vertices=12, radius1=r0, radius2=r1, depth=d.length, location=(A + B) / 2)
    o = bpy.context.object; o.name = nombre
    o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d.normalized())
    # irregularidad de tronco real
    r = random.Random(seed)
    for v in o.data.vertices: v.co.x *= 1 + (r.random() - .5) * .12; v.co.y *= 1 + (r.random() - .5) * .12
    bpy.ops.object.shade_smooth()
    o.data.materials.append(mat); tono(o, rgb, .15, seed); return o

def unir(nombre, objs):
    for o in objs:
        bpy.context.view_layer.objects.active = o
        for m in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); objs[0].name = nombre; return objs[0]

def exportar(nombre):
    # Blender es Z arriba; glTF exporta Y arriba
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, nombre + '.glb'), export_format='GLB', export_yup=True, export_apply=True,
                              export_vertex_color='ACTIVE', export_all_vertex_colors=False)
    print('->', nombre)

# ------------------------------------------------------------------ Hochsitz
def hochsitz():
    limpiar(); MATS.clear(); random.seed(3)
    bark = material('corteza', (.36, .26, .18), .95); wood = material('tablas', (.62, .48, .32), .85)
    roofm = material('techo_tablas', (.30, .24, .18), .9); dark = material('oscuro', (.05, .04, .03), 1)
    P = []; H = 7.0   # altura de la plataforma (unidades del motor: un niño mide ≈ 3,6)
    for i, (x, y) in enumerate([(-2.6, -2.6), (2.6, -2.6), (-2.6, 2.6), (2.6, 2.6)]):
        P.append(tronco(f'pata{i}', .42, .3, (x * 1.12, y * 1.12, 0), (x * .92, y * .92, H + 4.1), bark, seed=i))
    # riostras en X en los cuatro lados
    for s in (-1, 1):
        for k, (z0, z1) in enumerate([(1.0, H - .6), (H - .6, 1.0)]):
            P.append(tronco(f'rx{s}{k}', .16, .16, (-2.8, s * 2.8, z0), (2.8, s * 2.8, z1), bark, seed=10 + k + s))
            P.append(tronco(f'ry{s}{k}', .16, .16, (s * 2.8, -2.8, z0), (s * 2.8, 2.8, z1), bark, seed=20 + k + s))
    # plataforma de tablas
    for i in range(12): P.append(caja(f'suelo{i}', (6.4, .5, .18), (0, -2.75 + i * .5, H), wood, rgb=(1, 1, 1), seed=30 + i))
    # cabina: paredes de tablas horizontales con ventana-tronera delante
    ch = 4.2
    for f in range(9):
        z = H + .3 + f * ch / 9 + .2
        for s in (-1, 1):
            abierto = f in ((3, 4, 5, 6) if s < 0 else (5, 6))   # tronera grande delante (y = -), pequeña atrás
            if not abierto:
                P.append(caja(f'pf{s}{f}', (6.0, .16, ch / 9 - .04), (0, s * 2.95, z), wood, seed=40 + f + s * 9))
            else:
                for xx in (-2.3, 2.3): P.append(caja(f'pfv{s}{f}{xx}', (1.4, .16, ch / 9 - .04), (xx, s * 2.95, z), wood, seed=60 + f))
            if not (f in (5, 6)) or True:
                P.append(caja(f'pl{s}{f}', (.16, 5.9, ch / 9 - .04), (s * 2.95, 0, z), wood, seed=80 + f + s * 9))
    # marcos de la tronera
    for s in (-1, 1): P.append(caja(f'alfeizar{s}', (3.4, .4, .14), (0, s * 3.05, H + .5 + (3 if s < 0 else 5) * ch / 9), wood, seed=95))
    # techo a un agua con tablas y alero
    for i in range(10):
        o = caja(f'techo{i}', (.72, 7.6, .16), (-3.25 + i * .72, 0, H + ch + 1.0 + (i * .72) * -.18), roofm, rot=(0, math.atan(.18), 0), seed=100 + i)
        P.append(o)
    # escalera apoyada delante
    L0, L1 = Vector((0, -6.2, 0)), Vector((0, -3.0, H + .2))
    for xx in (-.9, .9): P.append(tronco(f'larguero{xx}', .14, .12, (xx, L0.y, 0), (xx, L1.y, L1.z), bark, seed=120))
    for k in range(9):
        t = (k + .6) / 9.6; p = L0.lerp(L1, t)
        P.append(tronco(f'peldano{k}', .09, .09, (-.95, p.y, p.z), (.95, p.y, p.z), wood, seed=130 + k))
    # interior oscuro (que la tronera no se vea vacía) y banco
    P.append(caja('interior', (5.6, 5.6, .1), (0, 0, H + .35), dark, bevel=0))
    P.append(caja('banco', (4.0, 1.0, .25), (0, 1.8, H + 1.6), wood, seed=140))
    o = unir('Hochsitz', P); exportar('hochsitz')

# ------------------------------------------------------------------ Scheune
def scheune():
    limpiar(); MATS.clear(); random.seed(5)
    red = material('tablas_rojas', (.55, .14, .10), .85); white = material('blanco', (.92, .9, .86), .7)
    stone = material('piedra', (.55, .52, .48), .95); roof = material('tejas', (.42, .2, .14), .8); dark = material('oscuro', (.06, .05, .04), 1)
    hay = material('heno', (.85, .7, .32), 1)
    W, D, Hh = 20., 26., 10.   # W = frente (x), D = fondo (y); el hastial y el portón miran a -y
    P = [caja('zocalo', (W + .6, D + .6, 1.2), (0, 0, .6), stone, bevel=.08, seed=1)]
    rise = W / 2 * .8
    n = int(W / .9)
    for s in (-1, 1):   # fachada y trasera: tablas verticales hasta el hastial
        for i in range(n):
            x = -W / 2 + .45 + i * W / n; top = Hh + (W / 2 - abs(x)) * .8
            if s == -1 and abs(x) < 5.2:      # portón: tablas solo por encima
                P.append(caja(f'tg{s}{i}', (.86, .22, top - 9.8), (x, s * D / 2, 9.8 + (top - 9.8) / 2), red, bevel=.03, var=.14, seed=200 + i * 2 + s)); continue
            P.append(caja(f'tf{s}{i}', (.86, .22, top - 1.2), (x, s * D / 2, 1.2 + (top - 1.2) / 2), red, bevel=.03, var=.14, seed=200 + i * 2 + s))
    m = int(D / .9)
    for s in (-1, 1):
        for i in range(m):
            y = -D / 2 + .45 + i * D / m
            P.append(caja(f'tl{s}{i}', (.22, .86, Hh - 1.2), (s * W / 2, y, 1.2 + (Hh - 1.2) / 2), red, bevel=.03, var=.14, seed=400 + i * 2 + s))
    for x in (-W / 2, W / 2):
        for y in (-D / 2, D / 2): P.append(caja('esq', (.5, .5, Hh - 1), (x, y, .7 + (Hh - 1) / 2), white, seed=7))
    # portón doble con X blanca (la hoja izquierda entreabierta)
    for s, ang in ((-1, -.55), (1, 0)):
        hinge = Vector((s * 5.2, -D / 2 - .1, 0))
        parts = [caja('pt', (5.0, .3, 8.6), (s * 2.6, -D / 2 - .15, 1.2 + 4.3), red, seed=800 + s)]
        parts.append(caja('m1', (5.2, .35, .45), (s * 2.6, -D / 2 - .3, 1.4), white, seed=1)); parts.append(caja('m2', (5.2, .35, .45), (s * 2.6, -D / 2 - .3, 9.6), white, seed=1))
        parts.append(caja('m3', (.45, .35, 8.6), (s * .2, -D / 2 - .3, 5.5), white, seed=1)); parts.append(caja('m4', (.45, .35, 8.6), (s * 5.0, -D / 2 - .3, 5.5), white, seed=1))
        L = math.hypot(4.8, 8.0); a = math.atan2(8.0, 4.8)
        for sg in (-1, 1): parts.append(caja('x', (L, .3, .42), (s * 2.6, -D / 2 - .32, 5.5), white, rot=(0, sg * a, 0), seed=1))
        d = unir(f'puerta{s}', parts)
        bpy.context.view_layer.objects.active = d
        bpy.context.scene.cursor.location = hinge; bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
        d.rotation_euler.z = -ang * s; P.append(d)
    P.append(caja('hueco', (10.4, .1, 8.6), (0, -D / 2 + .3, 5.5), dark, bevel=0))
    P.append(caja('dintel', (11.2, .4, .6), (0, -D / 2 - .25, 10.0), white, seed=1))
    for i in range(6): P.append(caja(f'heno{i}', (2.4, 1.6, 1.4), (-3 + (i % 3) * 2.6, -D / 2 + 2.6, 1.9 + (i // 3) * 1.5), hay, bevel=.15, var=.08, seed=900 + i))
    # pajar en el hastial, con viga de polea
    P.append(caja('pajar', (3.0, .3, 3.0), (0, -D / 2 - .15, Hh + 3.0), dark, bevel=.05))
    for zz in (Hh + 1.4, Hh + 4.6): P.append(caja('mp', (3.6, .35, .3), (0, -D / 2 - .3, zz), white, seed=1))
    for xx in (-1.65, 1.65): P.append(caja('mpv', (.3, .35, 3.5), (xx, -D / 2 - .3, Hh + 3.0), white, seed=1))
    P.append(caja('viga', (.5, 3.0, .5), (0, -D / 2 - 1.2, Hh + rise - 1.0), white, seed=1))
    for s in (-1, 1):
        for y in (-7, 0, 7): P.append(caja('vent', (.3, 1.8, 1.4), (s * (W / 2 + .05), y, 7.0), dark, bevel=.05)); P.append(caja('vm', (.35, 2.2, .25), (s * (W / 2 + .1), y, 7.8), white, seed=1)); P.append(caja('vm2', (.35, 2.2, .25), (s * (W / 2 + .1), y, 6.2), white, seed=1))
    # tejado a dos aguas (cumbrera a lo largo de y): filas de tejas solapadas que bajan hacia ±x
    sl = math.hypot(W / 2 + 1.6, rise + 1.28); ang = math.atan2(rise, W / 2); rows = 14
    for s in (-1, 1):
        for r_ in range(rows):
            t = (r_ + .5) / rows; x = s * (W / 2 + 1.6) * (1 - t); z = Hh - 1.28 * (1 - t) + rise * t + .45
            P.append(caja(f'teja{s}{r_}', (sl / rows + .35, D + 2.4, .32), (x, 0, z), roof, rot=(0, s * ang, 0), bevel=.06, var=.12, seed=1000 + r_ * 2 + s))
    P.append(caja('cumbrera', (.9, D + 2.6, .6), (0, 0, Hh + rise + .5), roof, bevel=.2, seed=1))
    o = unir('Scheune', P); exportar('scheune')

# ------------------------------------------------------------------ Mais
def mais():
    limpiar(); MATS.clear(); random.seed(8)
    leaf = material('hoja_mais', (.30, .55, .18), .7); stalk = material('tallo', (.42, .58, .22), .7)
    cob = material('mazorca', (.95, .78, .28), .6); tas = material('penacho', (.78, .62, .3), .9)
    P = [tronco('tallo', .14, .07, (0, 0, 0), (0, 0, 6.4), stalk, seed=1)]
    for i in range(9):
        z = .8 + i * .58; a = i * 2.4 + random.random() * .5; L = 2.6 + (4 - abs(i - 4)) * .35
        bm = bmesh.new(); segs = 8
        for k in range(segs + 1):
            t = k / segs; w = .32 * math.sin(math.pi * min(1, t * 1.15 + .05)) + .02
            x = t * L; zz = math.sin(t * 2.4) * .9 - t * t * 1.6   # sube y luego cae (hoja arqueada)
            for side in (-1, 1): bm.verts.new((x, side * w, zz))
        bm.verts.ensure_lookup_table()
        for k in range(segs): bm.faces.new([bm.verts[2 * k], bm.verts[2 * k + 1], bm.verts[2 * k + 3], bm.verts[2 * k + 2]])
        me = bpy.data.meshes.new(f'hoja{i}'); bm.to_mesh(me); bm.free()
        o = bpy.data.objects.new(f'hoja{i}', me); bpy.context.collection.objects.link(o)
        o.location = (0, 0, z); o.rotation_euler = (random.uniform(-.2, .2), random.uniform(-.25, -.05), a)
        sm = o.modifiers.new('sol', 'SOLIDIFY'); sm.thickness = .03
        o.data.materials.append(leaf); tono(o, (1, 1, 1), .18, 50 + i); P.append(o)
    for k, (z, a) in enumerate([(3.0, .3), (3.7, 2.8)]):
        c = tronco(f'mazorca{k}', .26, .16, (0, 0, z), (math.cos(a) * .55, math.sin(a) * .55, z + 1.3), cob, seed=70 + k)
        P.append(c)
        hj = tronco(f'vaina{k}', .3, .05, (0, 0, z - .1), (math.cos(a) * .45, math.sin(a) * .45, z + 1.0), leaf, seed=80 + k); P.append(hj)
    for k in range(7):
        a = k * .9; P.append(tronco(f'penacho{k}', .03, .01, (0, 0, 6.2), (math.cos(a) * .7, math.sin(a) * .7, 6.2 + .9 + (k % 2) * .3), tas, seed=90 + k))
    o = unir('Mais', P); exportar('mais')

# ------------------------------------------------------------------ Fernglas
def fernglas():
    limpiar(); MATS.clear()
    body = material('goma', (.08, .09, .1), .55); metal = material('metal', (.7, .72, .76), .25, 1.); lens = material('lente', (.15, .35, .55), .05, .3)
    P = []
    for s in (-1, 1):
        P.append(tronco(f'tubo{s}', .34, .3, (s * .42, 0, 0), (s * .42, 1.5, 0), body, seed=1))
        P.append(tronco(f'ocular{s}', .22, .22, (s * .42, -.35, 0), (s * .42, 0, 0), body, seed=2))
        P.append(tronco(f'aro{s}', .36, .36, (s * .42, 1.45, 0), (s * .42, 1.6, 0), metal, seed=3))
        bpy.ops.mesh.primitive_circle_add(vertices=24, radius=.3, fill_type='NGON', location=(s * .42, 1.61, 0), rotation=(math.pi / 2, 0, 0)); c = bpy.context.object; c.data.materials.append(lens); tono(c, (1, 1, 1), 0, 1); P.append(c)
    P.append(caja('puente', (.6, .8, .2), (0, .5, 0), metal, bevel=.05, seed=1))
    P.append(tronco('rueda', .14, .14, (-.1, .4, .18), (.1, .4, .18), metal, seed=4))
    o = unir('Fernglas', P); exportar('fernglas')

for f in (hochsitz, scheune, mais, fernglas): f()
