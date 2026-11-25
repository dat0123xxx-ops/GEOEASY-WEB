"""Small, self-authored Blender CPU material reference. Not a website screenshot."""
import bpy
import json
import math
import hashlib
import time
from mathutils import Vector
from pathlib import Path

ROOT = Path('/workspace/sites/geoeasy')
SCRATCH = Path('/workspace/work/blender-animation-20261125/asset')
EVIDENCE = ROOT / 'handoff/evidence/blender-animation-2026-11-25'
texture_path = ROOT / 'public/assets/geoeasy/terrain-detail-normal.png'
texture_hash = hashlib.sha256(texture_path.read_bytes()).hexdigest()
started = time.monotonic()

bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = 8
scene.cycles.use_denoising = False
scene.render.resolution_x = 512
scene.render.resolution_y = 384
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGB'
scene.render.image_settings.color_depth = '8'
scene.render.film_transparent = False
scene.render.filepath = str(SCRATCH / 'material-preview.png')
scene.view_settings.view_transform = 'AgX'
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = 1

world = bpy.data.worlds.new('World_Daylight_Soft')
world.use_nodes = True
world.node_tree.nodes['Background'].inputs['Color'].default_value = (.72, .82, 1, 1)
world.node_tree.nodes['Background'].inputs['Strength'].default_value = .5
scene.world = world

def material(name, colour, roughness=.88):
    result = bpy.data.materials.new(name)
    result.use_nodes = True
    principled = result.node_tree.nodes['Principled BSDF']
    principled.inputs['Base Color'].default_value = (*colour, 1)
    principled.inputs['Metallic'].default_value = 0
    principled.inputs['Roughness'].default_value = roughness
    return result

flat = material('MAT_Terrain_Neutral_Flat', (.21, .25, .17))
normal = flat.copy()
normal.name = 'MAT_Terrain_Neutral_Normal'
tree = normal.node_tree
uv = tree.nodes.new('ShaderNodeTexCoord')
scale = tree.nodes.new('ShaderNodeVectorMath')
scale.operation = 'MULTIPLY'
scale.inputs[1].default_value = (6, 6, 6)
tree.links.new(uv.outputs['UV'], scale.inputs[0])
texture = tree.nodes.new('ShaderNodeTexImage')
texture.image = bpy.data.images.load(str(texture_path), check_existing=True)
texture.image.colorspace_settings.name = 'Non-Color'
texture.extension = 'REPEAT'
texture.interpolation = 'Linear'
tree.links.new(scale.outputs['Vector'], texture.inputs['Vector'])
normal_node = tree.nodes.new('ShaderNodeNormalMap')
normal_node.space = 'TANGENT'
normal_node.inputs['Strength'].default_value = .12
tree.links.new(texture.outputs['Color'], normal_node.inputs['Color'])
tree.links.new(normal_node.outputs['Normal'], tree.nodes['Principled BSDF'].inputs['Normal'])

plinth_material = material('MAT_Tile_Edge', (.16, .19, .13))
for x, shader, name in [(-1.05, flat, 'SM_Flat_Reference'), (1.05, normal, 'SM_Normal_Reference')]:
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, 0, .035))
    block = bpy.context.object
    block.name = name + '_Base'
    block.dimensions = (1.8, 2.4, .07)
    block.data.materials.append(plinth_material)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bevel = block.modifiers.new('Soft_Tile_Edge', 'BEVEL')
    bevel.width = .015
    bevel.segments = 2
    bpy.ops.mesh.primitive_plane_add(size=2, location=(x, 0, .071))
    surface = bpy.context.object
    surface.name = name
    surface.scale = (.899, 1.199, 1)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    surface.data.materials.append(shader)

floor_material = material('MAT_Neutral_Studio_Ground', (.36, .38, .39))
bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, -.005))
bpy.context.object.name = 'SM_Neutral_Studio_Ground'
bpy.context.object.data.materials.append(floor_material)

label_material = material('MAT_Label', (.07, .08, .08), .9)
for x, text in [(-1.05, 'FLAT'), (1.05, 'NORMAL 0.12')]:
    curve = bpy.data.curves.new('Label_' + text, 'FONT')
    curve.body = text
    curve.size = .19
    curve.align_x = 'CENTER'
    curve.align_y = 'CENTER'
    label = bpy.data.objects.new('TXT_' + text, curve)
    bpy.context.collection.objects.link(label)
    label.location = (x, -1.48, .003)
    label.data.materials.append(label_material)

light_data = bpy.data.lights.new('Key_Daylight', 'AREA')
light_data.energy = 650
light_data.shape = 'DISK'
light_data.size = 3
key = bpy.data.objects.new('Key_Daylight', light_data)
bpy.context.collection.objects.link(key)
key.location = (-3.5, -4, 4)
key.rotation_euler = (Vector((0, 0, 0)) - key.location).to_track_quat('-Z', 'Y').to_euler()

camera_data = bpy.data.cameras.new('Camera_Material_Reference')
camera = bpy.data.objects.new('Camera_Material_Reference', camera_data)
bpy.context.collection.objects.link(camera)
camera.location = (0, -5.8, 5.2)
target = Vector((0, -.1, .05))
camera.rotation_euler = (target - camera.location).to_track_quat('-Z', 'Y').to_euler()
camera_data.type = 'ORTHO'
camera_data.ortho_scale = 5.6
scene.camera = camera

bpy.ops.render.render(write_still=True)
assert hashlib.sha256(texture_path.read_bytes()).hexdigest() == texture_hash
result = {
    'date': '2026-11-25',
    'timezone': 'Asia/Bangkok',
    'purpose': 'Offline material lookdev, not browser/GPU website QA or approval',
    'blender': bpy.app.version_string,
    'engine': 'Cycles CPU',
    'samples': 8,
    'denoising': False,
    'renderSize': [512, 384],
    'actualElapsedSeconds': time.monotonic() - started,
    'image': str(SCRATCH / 'material-preview.png'),
    'imageSHA256': hashlib.sha256((SCRATCH / 'material-preview.png').read_bytes()).hexdigest(),
    'textureSHA256': texture_hash,
    'textureUnchanged': True,
    'comparison': {'left': 'same material flat normal', 'right': 'actual terrain-detail-normal.png, tangent strength0.12, UV6repeat'},
    'surface': {'baseColourLinearRGB': [.21, .25, .17], 'roughness': .88, 'metalness': 0},
    'lighting': {'worldLinearRGB': [.72, .82, 1], 'worldStrength': .5, 'areaEnergyW': 650, 'areaSizeM': 3},
    'viewTransform': 'AgX',
    'limits': ['No source terrain displacement or geographic data', 'No public asset modification',
               'No actual web scene/material import tested', 'Blender normal strength and Three normalScale are comparable intent, not guaranteed identical rendering'],
}
(EVIDENCE / 'terrain-material-preview-settings.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
print('MATERIAL_PREVIEW_COMPLETE ' + json.dumps(result))
