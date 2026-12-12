# python preview.py modelo.glb salida.png
import bpy, sys, math
from mathutils import Vector
f, out = sys.argv[-2], sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=f)
objs = [o for o in bpy.context.scene.objects if o.type == 'MESH']
mn = Vector((1e9,)*3); mx = Vector((-1e9,)*3)
for o in objs:
    for c in o.bound_box:
        w = o.matrix_world @ Vector(c); mn = Vector(map(min, mn, w)); mx = Vector(map(max, mx, w))
ctr = (mn + mx) / 2; r = (mx - mn).length
for m in bpy.data.materials:
    if not m.use_nodes: continue
    nt = m.node_tree; b = nt.nodes.get('Principled BSDF')
    if b and not b.inputs['Base Color'].is_linked:
        a = nt.nodes.new('ShaderNodeVertexColor'); mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.blend_type = 'MULTIPLY'; mix.inputs['Factor'].default_value = 1
        mix.inputs['A'].default_value = b.inputs['Base Color'].default_value; nt.links.new(a.outputs['Color'], mix.inputs['B']); nt.links.new(mix.outputs['Result'], b.inputs['Base Color'])
bpy.ops.mesh.primitive_plane_add(size=r * 6, location=(ctr.x, ctr.y, mn.z))
bpy.ops.object.light_add(type='SUN', rotation=(.7, .2, .8)); bpy.context.object.data.energy = 4
w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs['Color'].default_value = (.55, .7, .9, 1); w.node_tree.nodes['Background'].inputs['Strength'].default_value = .8
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); bpy.context.collection.objects.link(co); bpy.context.scene.camera = co
co.location = ctr + Vector((r * .7, -r * 1.1, r * .45)); d = ctr - co.location; co.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = 24; s.render.resolution_x = s.render.resolution_y = 480; s.render.filepath = out
bpy.ops.render.render(write_still=True)
