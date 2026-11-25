"""Self-authored Blender 4.3 CPU normal bake; no external textures or addons."""
import bpy
import math
import json
from pathlib import Path

OUT = Path('/workspace/work/blender-animation-20261125/asset')
OUT.mkdir(parents=True, exist_ok=True)
SIZE = 256
GRID = 256
FREQUENCIES = [(3, 2, .0034, .2), (5, -4, .0018, 1.3), (9, 7, .0009, .7), (13, -11, .00036, 2.1), (17, 3, .00012, 3.2), (4, 19, .0001, 4.1), (23, -7, .00007, 1.7)]

def height(x, y):
    return .012 + sum(a * math.sin(2 * math.pi * (kx*x + ky*y) + phase)
                     for kx, ky, a, phase in FREQUENCIES)

bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = 1
scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = 1
scene.cycles.use_denoising = False
scene.render.bake.use_selected_to_active = True
scene.render.bake.normal_space = 'TANGENT'
scene.render.bake.normal_r = 'POS_X'
scene.render.bake.normal_g = 'POS_Y'
scene.render.bake.normal_b = 'POS_Z'
scene.render.bake.cage_extrusion = .04
scene.render.bake.max_ray_distance = .1
scene.render.bake.margin = 0
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGB'
scene.render.image_settings.color_depth = '8'

material = bpy.data.materials.new('MAT_Terrain_Neutral_Master')
material.use_nodes = True
bsdf = material.node_tree.nodes.get('Principled BSDF')
bsdf.inputs['Base Color'].default_value = (.35, .35, .35, 1)
bsdf.inputs['Metallic'].default_value = 0
bsdf.inputs['Roughness'].default_value = .88

# One extra ring preserves periodic smooth vertex normals at the tile boundary.
vertices = []
for row in range(-1, GRID + 2):
    y = row / GRID
    for column in range(-1, GRID + 2):
        x = column / GRID
        vertices.append((x, y, height(x, y)))
width = GRID + 3
faces = []
for row in range(width - 1):
    for column in range(width - 1):
        i = row * width + column
        faces.append((i, i+1, i+width+1, i+width))
mesh = bpy.data.meshes.new('SM_Terrain_BakeSource_Mesh')
mesh.from_pydata(vertices, [], faces)
mesh.update()
source = bpy.data.objects.new('SM_Terrain_BakeSource', mesh)
bpy.context.collection.objects.link(source)
source.data.materials.append(material)
for polygon in mesh.polygons:
    polygon.use_smooth = True

bpy.ops.mesh.primitive_plane_add(size=1, location=(.5, .5, 0))
target = bpy.context.object
target.name = 'SM_Terrain_BakeTarget'
target.data.name = 'SM_Terrain_BakeTarget_Mesh'
target.data.materials.append(material.copy())
target.data.materials[0].name = 'MAT_Terrain_NormalBake_Target'
image = bpy.data.images.new('T_Terrain_Micro_Normal', width=SIZE, height=SIZE,
                            alpha=False, float_buffer=False, is_data=True)
image.colorspace_settings.name = 'Non-Color'
image.filepath_raw = str(OUT / 'terrain-detail-normal.png')
image.file_format = 'PNG'
nodes = target.data.materials[0].node_tree.nodes
destination = nodes.new('ShaderNodeTexImage')
destination.name = 'T_Terrain_Micro_Normal_BakeTarget'
destination.image = image
nodes.active = destination

bpy.ops.object.select_all(action='DESELECT')
source.select_set(True)
target.select_set(True)
bpy.context.view_layer.objects.active = target
bpy.ops.object.bake(type='NORMAL')
image.save()

metadata = {
    'generator': 'Blender CPU Cycles normal bake',
    'blenderVersion': bpy.app.version_string,
    'source': 'Self-authored periodic high-detail plane, not a photograph or geological sample',
    'size': [SIZE, SIZE],
    'format': 'PNG RGB8 tangent-space OpenGL +Y normal, Non-Color',
    'periodicFrequencies': FREQUENCIES,
    'modelUnits': '1 Blender unit = 1 metre for bake plane only; texture is illustrative, not terrain measurement',
    'sourceVertices': len(vertices),
    'sourceQuads': len(faces),
    'sourceTriangles': len(faces) * 2,
    'targetTriangles': 2,
    'targetUVBounds': [0, 1, 0, 1],
    'sourceMaterialCount': 1,
    'targetMaterialCount': 1,
    'roughnessReference': .88,
    'metalnessReference': 0,
    'recommendedWebNormalScale': [.12, .12],
    'recommendedWebWrap': 'RepeatWrapping S/T; preserve source terrain vertex heights and colour data',
    'estimatedDecodedRGBBytes': SIZE * SIZE * 3,
    'estimatedRGBWithMipmapsBytes': SIZE * SIZE * 3 * 4 // 3,
    'includesProductionMesh': False,
    'license': 'Self-authored GEOEASY asset; no third-party image/mesh input',
    'validationLimit': 'Browser/GPU target-lighting import remains for parent; Blender bake is not browser QA',
}
(OUT / 'blender-bake-parameters.json').write_text(json.dumps(metadata, indent=2) + '\n')
bpy.ops.wm.save_as_mainfile(filepath=str(OUT / 'terrain-normal-bake-source.blend'))
print('BAKE_COMPLETE ' + json.dumps({'size': [SIZE, SIZE], 'sourceTriangles': len(faces) * 2}))
