import * as THREE from 'three';
import { EarthGeoData, EarthSceneState } from '../../types/earthSystems';
import { getMonsoonRegion, WEATHER_COLORS as color } from '../../content/atmosphere';
import { itczLatitude, pressureBelts, pressureSpiral, thermalColumns, weatherProgress } from '../../utils/atmosphere';
import { globeArc, globePoint } from '../../utils/earthSystems';
import { createGlobeGeometry, makeLandTexture } from './geometry';
import type { BuiltScene, SceneLabel } from './sceneBuilders';
import {naturalMaterial,atmosphereRim} from '../modelMotion/cinematicMaterials';

const material = (value: string) => new THREE.MeshStandardMaterial({ color: value, roughness: .8, flatShading: true });
const vector = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

function selectable<T extends THREE.Object3D>(object: T, id: string) {
  object.userData.selection = id;
  return object;
}

function marker(radius: number, value: string, software: boolean) {
  return new THREE.Mesh(new THREE.SphereGeometry(radius, software ? 6 : 20, software ? 4 : 12), material(value));
}

function tile(width: number, height: number, depth: number, value: string, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), naturalMaterial(value,'soil'));
  mesh.position.set(x, y, z);
  return mesh;
}

function arrow(group: THREE.Group, from: THREE.Vector3, to: THREE.Vector3, value: string) {
  const delta = to.clone().sub(from);
  group.add(new THREE.ArrowHelper(delta.clone().normalize(), from, delta.length(), value, .14, .075));
}

function highlight(root: THREE.Object3D, id: string) {
  if (!id) return;
  root.traverse(object => {
    const mesh = object as THREE.Mesh;
    if (!mesh.material) return;
    let parent: THREE.Object3D | null = mesh;
    while (parent && !parent.userData.selection) parent = parent.parent;
    if (parent?.userData.selection !== id) return;
    for (const mat of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
      const standard = mat as THREE.MeshStandardMaterial;
      if (standard.emissive) {
        standard.emissive.set('#5f643d');
        standard.emissiveIntensity = .35;
      }
    }
  });
}

type Motion = { mesh: THREE.Mesh; curve: THREE.Curve<THREE.Vector3>; offset: number };

function windPath(root: THREE.Group, curve: THREE.Curve<THREE.Vector3>, value: string, id: string, motions: Motion[], software: boolean, opacity = 1) {
  const mat = material(value);mat.emissive.set(value);mat.emissiveIntensity=.32;
  mat.transparent = opacity < 1;
  mat.opacity = opacity;
  const tube = new THREE.TubeGeometry(curve, software ? 22 : 48, .018, software ? 4 : 6, false);
  root.add(selectable(new THREE.Mesh(tube, mat), id));
  for (const point of [.48, .83]) {
    const head = selectable(new THREE.Mesh(new THREE.ConeGeometry(.062, .16, 7), mat), id);
    head.position.copy(curve.getPoint(point));
    head.quaternion.setFromUnitVectors(vector(0, 1, 0), curve.getTangent(point).normalize());
    root.add(head);
  }
  for (const offset of [.08, .58]) {
    const parcel = selectable(marker(.038, '#f4f1d8', software), id);
    parcel.name = 'air-parcel';
    parcel.material.transparent = opacity < 1;
    parcel.material.opacity = opacity;
    root.add(parcel);
    motions.push({ mesh: parcel, curve, offset });
  }
}

function move(motions: Motion[], value: number) {
  for (const motion of motions) {
    motion.mesh.position.copy(motion.curve.getPoint((weatherProgress(value) + motion.offset) % 1));
  }
}

function label(id: string, name: string, point: THREE.Vector3, caption: string, value: string, extra: Partial<SceneLabel> = {}): SceneLabel {
  return { id, name, point, caption, color: value, ...extra };
}

function buildFormation(state: EarthSceneState, software: boolean): BuiltScene {
  const root = new THREE.Group();
  const labels: SceneLabel[] = [];
  const motions: Motion[] = [];
  const columns = thermalColumns(state.progress);
  root.add(selectable(tile(2.03, .17, 2, '#ad8265', -1.035, -.48), 'warm-column'));
  root.add(selectable(tile(2.03, .17, 2, '#6c9cab', 1.035, -.48), 'cold-column'));
  const pools:{outline:THREE.LineSegments;parcels:THREE.Mesh[];x:number;baseHeight:number}[]=[];
  const parcelGeometry=new THREE.SphereGeometry(.044,software?6:12,software?4:8);
  const sides = [
    { x: -1.05, height: columns.warmHeight, count: columns.warmCount, color: color.low, id: 'warm-column' },
    { x: 1.05, height: columns.coldHeight, count: columns.coldCount, color: color.high, id: 'cold-column' },
  ];
  for (const side of sides) {
    const group = selectable(new THREE.Group(), side.id);
    const box = new THREE.BoxGeometry(.78, side.height, .8);
    const outline = new THREE.LineSegments(new THREE.EdgesGeometry(box), new THREE.LineBasicMaterial({ color: side.color, transparent: true, opacity: .55 }));
    box.dispose();
    outline.position.set(side.x, -.34 + side.height / 2, 0);
    group.add(outline);
    const rows = Math.ceil(side.count / 4);
    const parcels:THREE.Mesh[]=[],parcelMaterial=material(side.color);
    for (let i = 0; i < 20; i++) {
      const parcel = new THREE.Mesh(parcelGeometry,parcelMaterial);parcel.visible=i<side.count;parcels.push(parcel);
      parcel.position.set(side.x + (i % 2 - .5) * .35, -.29 + (Math.floor(i / 4) + .5) / rows * side.height, (Math.floor(i / 2) % 2 - .5) * .35);
      group.add(parcel);
    }
    pools.push({outline,parcels,x:side.x,baseHeight:side.height});root.add(group);
  }
  if (state.progress >= .25) {
    const up = selectable(new THREE.Group(), 'warm-column');
    const down = selectable(new THREE.Group(), 'cold-column');
    arrow(up, vector(-1.62, -.12, .1), vector(-1.62, 1.3, .1), color.low);
    arrow(down, vector(1.62, 1.02, .1), vector(1.62, -.12, .1), color.high);
    root.add(up, down);
  }
  labels.push(label('warm-column', 'Cột khí ấm', vector(-1.05, .45, .48), columns.developed ? 'L' : 'A', color.low));
  labels.push(label('cold-column', 'Cột khí lạnh', vector(1.05, .45, .48), columns.developed ? 'H' : 'B', color.high));
  if (state.progress >= .5) {
    const upper = new THREE.CatmullRomCurve3([vector(-1.05, 1.36, 0), vector(0, 1.7, 0), vector(1.05, 1.05, 0)]);
    windPath(root, upper, color.air, 'upper-flow', motions, software);
    labels.push(label('upper-flow', 'Dòng trên cao', vector(0, 1.7, 0), '→', color.air));
  }
  if (columns.returnFlow) {
    const surface = new THREE.CatmullRomCurve3([vector(1.05, -.19, .52), vector(0, -.17, .52), vector(-1.05, -.19, .52)]);
    windPath(root, surface, color.july, 'surface-flow', motions, software);
    labels.push(label('surface-flow', 'Gió gần mặt đất', vector(0, -.14, .55), '←', color.july));
  }
  highlight(root, state.weather.thermal === 'warm' ? 'warm-column' : 'cold-column');
  highlight(root, state.weather.feature);
  move(motions, state.progress);
  return { root, labels, wideLines: [],advance:next=>{
   const c=thermalColumns(next.progress);pools.forEach((pool,i)=>{const height=i===0?c.warmHeight:c.coldHeight,count=i===0?c.warmCount:c.coldCount,rows=Math.ceil(count/4);pool.outline.scale.y=height/pool.baseHeight;pool.outline.position.y=-.34+height/2;pool.parcels.forEach((parcel,j)=>{parcel.visible=j<count;parcel.position.set(pool.x+(j%2-.5)*.35,-.29+(Math.floor(j/4)+.5)/rows*height,(Math.floor(j/2)%2-.5)*.35);});});move(motions,next.progress);
  }};
}

class SpiralCurve extends THREE.Curve<THREE.Vector3> {
  constructor(private weather: EarthSceneState['weather'], private arm: number) { super(); }
  getPoint(progress: number, target = new THREE.Vector3()) {
    const { pressure, hemisphere, centerShift } = this.weather;
    return target.set(...pressureSpiral(pressure, hemisphere, this.arm, progress, centerShift));
  }
}

function buildCirculation(state: EarthSceneState, software: boolean): BuiltScene {
  const root = new THREE.Group();
  const motions: Motion[] = [];
  const weather = state.weather;
  const value = color[weather.pressure];
  const centerX = weather.centerShift * .7;
  root.add(tile(5, .12, 4, '#365b66', 0, -.1));
  for (const radius of [.55, 1, 1.5]) {
    const points = Array.from({ length: 65 }, (_, index) => {
      const angle = index / 64 * Math.PI * 2;
      return vector(centerX + radius * Math.cos(angle), .006, radius * Math.sin(angle));
    });
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), new THREE.LineBasicMaterial({ color: value, transparent: true, opacity: .55 }));
    root.add(selectable(line, 'pressure-center'));
  }
  root.add(selectable(tile(.15, .025, .15, value, centerX, .02), 'pressure-center'));
  for (let arm = 0; arm < 4; arm++) windPath(root, new SpiralCurve(weather, arm), color.july, 'surface-flow', motions, software);
  const low = weather.pressure === 'low';
  const labels = [
    label('pressure-center', low ? 'Tâm áp thấp' : 'Tâm áp cao', vector(centerX, .07, 0), low ? 'L' : 'H', value),
    label('compass-n', 'Bắc', vector(0, .04, -1.85), 'Bắc', color.air, { interactive: false }),
    label('compass-e', 'Đông', vector(2.15, .04, 0), 'Đông', color.air, { interactive: false }),
  ];
  highlight(root, weather.feature);
  return { root, labels, wideLines: [], advance: next => move(motions, next.progress) };
}

function addGlobe(root: THREE.Group, data: EarthGeoData, software: boolean) {
  const surface = material(software ? '#173c56' : '#ffffff');
  if (!software && typeof document !== 'undefined') surface.map = makeLandTexture(data.land);
  const ball = new THREE.Mesh(createGlobeGeometry(2, -180, 180, software ? 40 : 96, software ? 20 : 48), surface);
  ball.userData.occluder = true;
  root.add(ball);
  if(!software){ball.userData.earthAtlasSurface=true;ball.userData.atlasTint=0xa6b3c2;root.add(atmosphereRim(2,0x66baff,.32));}
  const positions: number[] = [];
  for (const ring of data.land) {
    for (let i = 1; i < ring.length; i++) {
      const points = globeArc(ring[i - 1], ring[i], 2.008, 4);
      for (let j = 1; j < points.length; j++) positions.push(...points[j - 1], ...points[j]);
    }
  }
  const coast = new THREE.BufferGeometry();
  coast.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  root.add(new THREE.LineSegments(coast, new THREE.LineBasicMaterial({ color: '#91bdaf', transparent: true, opacity: software ? .9 : .35 })));
  const equator = Array.from({ length: 121 }, (_, index) => new THREE.Vector3(...globePoint(-180 + index * 3, 0, 2.012)));
  root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(equator), new THREE.LineBasicMaterial({ color: '#d8e4e5', transparent: true, opacity: .4 })));
}

function buildBelts(state: EarthSceneState, data: EarthGeoData, software: boolean): BuiltScene {
  const root = new THREE.Group();
  const labels: SceneLabel[] = [];
  const rings: THREE.Line[] = [];
  addGlobe(root, data, software);
  for (const [index, belt] of pressureBelts(state.weather.season).entries()) {
    const value = color[belt.kind];
    const points = Array.from({ length: 97 }, (_, i) => new THREE.Vector3(...globePoint(i / 96 * 360 - 180, belt.latitude, 2.038)));
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), new THREE.LineBasicMaterial({ color: value, linewidth: 2 }));
    rings.push(selectable(line, belt.id));
    root.add(line);
    const low = belt.kind === 'low';
    labels.push(label('belt-' + index, low ? 'Đai áp thấp' : 'Đai áp cao', new THREE.Vector3(...globePoint(15, belt.latitude, 2.09)), low ? 'L' : 'H', value, { onGlobe: true, selectionId: belt.id }));
  }
  const advance = (next: EarthSceneState) => {
    for (const [index, belt] of pressureBelts(next.weather.season).entries()) {
      const positions = rings[index].geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < positions.count; i++) {
        positions.setXYZ(i, ...globePoint(i / (positions.count - 1) * 360 - 180, belt.latitude, 2.038));
      }
      positions.needsUpdate = true;
      rings[index].geometry.computeBoundingSphere();
      labels[index].point.set(...globePoint(15, belt.latitude, 2.09));
    }
  };
  return { root, labels, wideLines: [], advance };
}

class GlobeRoute extends THREE.Curve<THREE.Vector3> {
  private curve: THREE.CatmullRomCurve3;
  constructor(points: [number, number][]) {
    super();
    this.curve = new THREE.CatmullRomCurve3(points.map(([lon, lat]) => new THREE.Vector3(...globePoint(lon, lat, 2.13))));
  }
  getPoint(progress: number, target = new THREE.Vector3()) {
    return target.copy(this.curve.getPoint(progress)).normalize().multiplyScalar(2.13);
  }
}

function buildMonsoon(state: EarthSceneState, data: EarthGeoData, software: boolean): BuiltScene {
  const root = new THREE.Group();
  const labels: SceneLabel[] = [];
  const motions: Motion[] = [];
  const region = getMonsoonRegion(state.weather.region)!;
  const season = weatherProgress(state.weather.season);
  addGlobe(root, data, software);
  const patterns = [[region.january, 1 - season, color.january, '1'], [region.july, season, color.july, '7']] as const;
  for (const [pattern, weight, value, month] of patterns) {
    if (weight < .08) continue;
    windPath(root, new GlobeRoute(pattern.route), value, 'monsoon-wind', motions, software, Math.max(.22, weight));
    for (const [kind, coordinates] of [['high', pattern.high], ['low', pattern.low]] as const) {
      const name = kind === 'high' ? 'Áp cao' : 'Áp thấp';
      const caption = (kind === 'high' ? 'H' : 'L') + month;
      const selectionId = 'seasonal-' + kind;
      const at = new THREE.Vector3(...globePoint(...coordinates, 2.08));
      const symbol = selectable(marker(.085, color[kind], software), selectionId);
      symbol.position.copy(at);
      root.add(symbol);
      labels.push(label(month + '-' + kind, name + ' · tháng ' + month, at, caption, color[kind], { onGlobe: true, selectionId }));
    }
  }
  const itcz = Array.from({ length: 145 }, (_, i) => {
    const lon = -180 + i / 144 * 360;
    return new THREE.Vector3(...globePoint(lon, itczLatitude(lon, season), 2.045));
  });
  root.add(selectable(new THREE.Line(new THREE.BufferGeometry().setFromPoints(itcz), new THREE.LineBasicMaterial({ color: color.itcz, linewidth: 2 })), 'itcz'));
  const dominant = season < .5 ? region.january : region.july;
  const mid = dominant.route[Math.floor(dominant.route.length / 2)];
  labels.push(label('wind-label', 'Hướng gió mùa', new THREE.Vector3(...globePoint(...mid, 2.17)), 'Gió', color.air, { onGlobe: true, selectionId: 'monsoon-wind' }));
  const longitude = region.focus[0] + 10;
  labels.push(label('itcz', 'Dải hội tụ nhiệt đới', new THREE.Vector3(...globePoint(longitude, itczLatitude(longitude, season), 2.085)), 'ITCZ', color.itcz, { onGlobe: true }));
  highlight(root, state.weather.feature);
  return { root, labels, wideLines: [], advance: next => move(motions, next.progress) };
}

export function buildWeatherScene(state: EarthSceneState, data: EarthGeoData, software: boolean): BuiltScene {
  switch (state.weather.view) {
    case 'circulation': return buildCirculation(state, software);
    case 'belts': return buildBelts(state, data, software);
    case 'monsoon': return buildMonsoon(state, data, software);
    default: return buildFormation(state, software);
  }
}
