"""Verify the actual Blender-saved PNG using only the Python standard library."""
import hashlib
import json
import math
import re
import shutil
import struct
import zlib
from pathlib import Path

SCRATCH = Path('/workspace/work/blender-animation-20261125/asset')
ROOT = Path('/workspace/sites/geoeasy')
path = SCRATCH / 'terrain-detail-normal.png'
data = path.read_bytes()
assert data[:8] == b'\x89PNG\r\n\x1a\n'
offset = 8
compressed = bytearray()
while offset < len(data):
    length = struct.unpack('>I', data[offset:offset+4])[0]
    kind = data[offset+4:offset+8]
    chunk = data[offset+8:offset+8+length]
    if kind == b'IHDR':
        width, height, depth, colour, compression, filtering, interlace = struct.unpack('>IIBBBBB', chunk)
    if kind == b'IDAT':
        compressed.extend(chunk)
    offset += length + 12
assert (width, height, depth, colour, compression, filtering, interlace) == (256, 256, 8, 2, 0, 0, 0)
raw = zlib.decompress(compressed)
stride, channels = width * 3, 3
assert len(raw) == height * (stride+1)

def paeth(a, b, c):
    p = a+b-c
    pa, pb, pc = abs(p-a), abs(p-b), abs(p-c)
    return a if pa <= pb and pa <= pc else b if pb <= pc else c

rows = []
for row in range(height):
    begin = row * (stride+1)
    method = raw[begin]
    current = bytearray(raw[begin+1:begin+stride+1])
    previous = rows[-1] if rows else bytes(stride)
    for i in range(stride):
        left = current[i-channels] if i >= channels else 0
        up, upper_left = previous[i], previous[i-channels] if i >= channels else 0
        predictor = 0 if method == 0 else left if method == 1 else up if method == 2 else (left+up)//2 if method == 3 else paeth(left, up, upper_left)
        assert method in range(5)
        current[i] = (current[i] + predictor) & 255
    rows.append(current)
pixels = [[tuple(r[x:x+3]) for x in range(0, stride, 3)] for r in rows]
wrap_x = [abs(r[0][c] - r[-1][c]) for r in pixels for c in range(3)]
wrap_y = [abs(pixels[0][x][c] - pixels[-1][x][c]) for x in range(width) for c in range(3)]
neighbour = [abs(r[x][c] - r[x-1][c]) for r in pixels for x in range(1, width) for c in range(3)]
normal_lengths = [math.sqrt(sum((v/255*2-1)**2 for v in p)) for r in pixels for p in r]
unique = len({p for r in pixels for p in r})
assert unique > 500, 'Normal map must contain actual detail, not a flat blue placeholder'
assert max(wrap_x) <= 10 and max(wrap_y) <= 10
assert max(abs(n-1) for n in normal_lengths) < .012
assert min(p[2] for r in pixels for p in r) >= 245
metadata = json.loads((SCRATCH / 'blender-bake-parameters.json').read_text())

def derivative(x, y):
    dx = sum(a * 2*math.pi*kx * math.cos(2*math.pi*(kx*x+ky*y)+phase) for kx, ky, a, phase in metadata['periodicFrequencies'])
    dy = sum(a * 2*math.pi*ky * math.cos(2*math.pi*(kx*x+ky*y)+phase) for kx, ky, a, phase in metadata['periodicFrequencies'])
    return dx, dy

endpoint_error = max(abs(a-b) for v in [i/32 for i in range(33)]
                     for a, b in zip((*derivative(0, v), *derivative(v, 0)),
                                     (*derivative(1, v), *derivative(v, 1))))
assert endpoint_error < 1e-12
report = {
    'date': '2026-11-25',
    'timezone': 'Asia/Bangkok',
    'blenderVersion': metadata['blenderVersion'],
    'bakeExitCode': 0,
    'commandTimeoutSeconds': 115,
    'actualPNG': {'width': width, 'height': height, 'bitDepth': depth, 'channels': channels,
                  'sizeBytes': len(data), 'sha256': hashlib.sha256(data).hexdigest(),
                  'colourSpace': 'Non-Color tangent-space +Y normals', 'uniqueRGBValues': unique},
    'seam': {'analyticPeriodicEndpointDerivativeMaxError': endpoint_error,
             'actualFirstLastColumnRGBMaxDifference': max(wrap_x),
             'actualFirstLastColumnRGBMeanDifference': sum(wrap_x)/len(wrap_x),
             'actualFirstLastRowRGBMaxDifference': max(wrap_y),
             'actualFirstLastRowRGBMeanDifference': sum(wrap_y)/len(wrap_y),
             'interiorHorizontalNeighbourRGBMaxDifference': max(neighbour),
             'interiorHorizontalNeighbourRGBMeanDifference': sum(neighbour)/len(neighbour),
             'note': 'Periodic continuous surface. Pixel-centre samples at opposite borders are adjacent across wrap, not the same position; actual first/last PNG pixels are close rather than forced identical.'},
    'normalLength': {'min': min(normal_lengths), 'max': max(normal_lengths),
                     'largestDeviationFromUnit': max(abs(n-1) for n in normal_lengths)},
    'budgets': {'bakeSourceTriangles': metadata['sourceTriangles'], 'exportedMeshTriangles': 0,
                'productionTextureFiles': 1, 'additionalTextureSlotsPerTerrainMaterial': 1,
                'decodedRGBBytes': width*height*3,
                'typicalGPU_RGBA8BaseBytes': width*height*4,
                'typicalGPU_RGBA8FullMipChainBytes': sum((width//(2**m))**2*4 for m in range(9)),
                'blenderReportedPeakMB': max(float(n) for n in re.findall(r'Peak ([0-9.]+)M', (SCRATCH / 'blender-bake.log').read_text())),
                'memoryLimit': 'Blender log memory, not process RSS or measured browser GPU memory'},
    'application': {'normalScale': [.12, .12], 'roughnessReference': .88, 'metalnessReference': 0,
                    'wrap': 'RepeatWrapping both axes',
                    'geometryPolicy': 'Illustrative shading only; no vertex-height displacement and no source terrain/data/GLB replacement'},
    'license': 'New self-authored GEOEASY procedural asset, no third-party images/mesh or executable addon used',
    'sourceBlend': {'path': str(SCRATCH / 'terrain-normal-bake-source.blend'),
                    'sha256': hashlib.sha256((SCRATCH / 'terrain-normal-bake-source.blend').read_bytes()).hexdigest(),
                    'sizeBytes': (SCRATCH / 'terrain-normal-bake-source.blend').stat().st_size,
                    'tracked': False, 'reproducibleFromCommittedPython': True},
    'visualInspection': 'Baked PNG inspected: coherent subtle purple/blue tangent-normal field, no empty/black blocks. This is not target-scene or browser/GPU QA.',
    'targetEngineImport': 'Parent pending; do not label complete from this asset task',
    'skillScope': 'animation/materials/asset-optimization/realistic-style/export-pipeline read fully; no bundled scripts executed; no Blender MCP available/claimed',
}
evidence = ROOT / 'handoff/evidence/blender-animation-2026-11-25'
evidence.mkdir(parents=True, exist_ok=True)
destination = ROOT / 'public/assets/geoeasy/terrain-detail-normal.png'
destination.parent.mkdir(parents=True, exist_ok=True)
shutil.copyfile(path, destination)
assert destination.read_bytes() == data
for source, target in [('bake_terrain_normal.py', 'terrain-normal-bake.py'),
                       ('verify_terrain_normal.py', 'terrain-normal-verify.py'),
                       ('blender-bake-parameters.json', 'terrain-normal-parameters.json'),
                       ('blender-bake.log', 'terrain-normal-blender.log')]:
    shutil.copyfile(SCRATCH/source, evidence/target)
(evidence / 'terrain-normal-validation.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
print(json.dumps(report, ensure_ascii=False, indent=2))
