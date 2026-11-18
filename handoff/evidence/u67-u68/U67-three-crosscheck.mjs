// Geometry-only check with the installed Three.js; no GLTF texture decoder,
// browser, renderer, artificial globe, app mutation, or asset mutation.
// Run: node /workspace/work/u67-u68/U67-three-crosscheck.mjs
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import * as THREE from '/workspace/sites/geoeasy/node_modules/three/build/three.module.js';

const source = '/workspace/sites/geoeasy/public/assets/geoeasy/earth.glb';
const data = fs.readFileSync(source);
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
let json, binary;
for (let offset = 12; offset < data.length;) {
  const length = data.readUInt32LE(offset), type = data.readUInt32LE(offset + 4);
  const payload = data.subarray(offset + 8, offset + 8 + length);
  if (type === 0x4e4f534a) json = JSON.parse(payload.toString());
  if (type === 0x004e4942) binary = payload;
  offset += length + 8;
}

function accessor(index) {
  const def = json.accessors[index], view = json.bufferViews[def.bufferView];
  const width = { VEC2: 2, VEC3: 3, SCALAR: 1 }[def.type];
  const Ctor = { 5126: Float32Array, 5125: Uint32Array }[def.componentType];
  const result = new Ctor(def.count * width);
  const start = (view.byteOffset ?? 0) + (def.byteOffset ?? 0);
  const stride = view.byteStride ?? width * 4;
  for (let row = 0; row < def.count; row++) {
    for (let col = 0; col < width; col++) {
      const offset = start + row * stride + col * 4;
      result[row * width + col] = def.componentType === 5126
        ? binary.readFloatLE(offset) : binary.readUInt32LE(offset);
    }
  }
  return new THREE.BufferAttribute(result, width);
}

const primitive = json.meshes[0].primitives[0];
const geometry = new THREE.BufferGeometry();
geometry.setAttribute('position', accessor(primitive.attributes.POSITION));
geometry.setAttribute('normal', accessor(primitive.attributes.NORMAL));
geometry.setAttribute('uv', accessor(primitive.attributes.TEXCOORD_0));
geometry.setIndex(accessor(primitive.indices));
// Material provides the source's double-sided intersection behavior only.
const material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
const mesh = new THREE.Mesh(geometry, material);
const nodes = json.nodes.map(def => {
  const object = def.mesh === undefined ? new THREE.Group() : mesh;
  object.name = def.name;
  if (def.matrix) object.applyMatrix4(new THREE.Matrix4().fromArray(def.matrix));
  return object;
});
json.nodes.forEach((def, i) => (def.children ?? []).forEach(child => nodes[i].add(nodes[child])));
const nativeScene = new THREE.Group();
json.scenes[json.scene ?? 0].nodes.forEach(index => nativeScene.add(nodes[index]));
const box = new THREE.Box3().setFromObject(nativeScene);
const center = box.getCenter(new THREE.Vector3());
const size = box.getSize(new THREE.Vector3());
const rawRadius = Math.max(size.x, size.y, size.z) / 2;
const scale = 2.5 / rawRadius;
const root = new THREE.Group(), wrapper = new THREE.Group(), inner = new THREE.Group();
wrapper.scale.setScalar(scale);
inner.position.copy(center).negate();
inner.add(nativeScene); wrapper.add(inner); root.add(wrapper);
root.updateMatrixWorld(true);
const meshToRoot = new THREE.Matrix4().copy(root.matrixWorld).invert().multiply(mesh.matrixWorld);
const probes = [
  ['hanoi', 21.0285, 105.8542], ['london', 51.5074, -0.1278],
  ['newyork', 40.7128, -74.006], ['sydney', -33.8688, 151.2093], ['prime_equator', 0, 0],
];
function expectedRoot(lat, lon, radius = 2.5) {
  const phi = THREE.MathUtils.degToRad(lat), theta = THREE.MathUtils.degToRad(lon + 90);
  return new THREE.Vector3(radius * Math.cos(phi) * Math.sin(theta), radius * Math.sin(phi), radius * Math.cos(phi) * Math.cos(theta));
}
function expectedMesh(lat, lon, radius = 1) {
  const phi = THREE.MathUtils.degToRad(lat), theta = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(radius * Math.cos(phi) * Math.cos(theta), radius * Math.cos(phi) * Math.sin(theta), radius * Math.sin(phi));
}
const results = [];
for (const [name, lat, lon] of probes) {
  const localError = expectedMesh(lat, lon).applyMatrix4(meshToRoot).distanceTo(expectedRoot(lat, lon));
  assert(localError < 2e-6, `${name}: mesh/root mapping error ${localError}`);
  for (const rotation of [[0, 0, 0], [0.31, 0.77, -0.19], [-1.11, 2.43, 0.83]]) {
    root.rotation.set(...rotation);
    root.updateMatrixWorld(true);
    const worldSurface = expectedRoot(lat, lon).applyMatrix4(root.matrixWorld);
    const worldCenter = new THREE.Vector3().applyMatrix4(root.matrixWorld);
    const outward = worldSurface.clone().sub(worldCenter).normalize();
    const raycaster = new THREE.Raycaster(worldSurface.clone().addScaledVector(outward, 5), outward.clone().negate());
    const hits = raycaster.intersectObject(mesh, false);
    assert(hits.length > 0, `${name}: no real mesh hit`);
    const hit = hits[0];
    const local = root.worldToLocal(hit.point.clone());
    const roundtripLat = THREE.MathUtils.radToDeg(Math.asin(local.y / local.length()));
    const roundtripLon = ((THREE.MathUtils.radToDeg(Math.atan2(local.x, local.z)) - 90 + 540) % 360) - 180;
    assert(Math.abs(roundtripLat - lat) < 1e-8);
    assert(Math.abs(roundtripLon - lon) < 1e-8);
    results.push({ name, rotation, local_mapping_distance_error: localError,
      hit_root_radius: local.length(), hit_uv: hit.uv.toArray(),
      inverse_latitude: roundtripLat, inverse_longitude: roundtripLon });
  }
}
const output = {
  type: 'Three geometry-only crosscheck; mathematical validation, not texture/browser verification',
  source, three_revision: THREE.REVISION, sha256: sha(data),
  raw_box: { min: box.min.toArray(), max: box.max.toArray(), center: center.toArray(), radius: rawRadius },
  scale, mesh_to_root_matrix_column_major: meshToRoot.toArray(),
  result_count: results.length, results,
  source_asset_unchanged: sha(fs.readFileSync(source)) === sha(data),
};
assert(output.source_asset_unchanged);
fs.writeFileSync('/workspace/work/u67-u68/U67-three-crosscheck.json', JSON.stringify(output, null, 2) + '\n');
console.log(JSON.stringify({ three_revision: THREE.REVISION, rawRadius, scale,
  max_local_mapping_error: Math.max(...results.map(x => x.local_mapping_distance_error)),
  checks: results.length, asset_unchanged: output.source_asset_unchanged }, null, 2));
geometry.dispose(); material.dispose();
