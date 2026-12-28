import * as THREE from 'three';
import {directionalFlow} from '../modelMotion/directionalFlow';
import { EarthGeoData, EarthSceneState } from '../../types/earthSystems';
import { getMonsoonRegion, WEATHER_COLORS as color } from '../../content/atmosphere';
import { itczLatitude, pressureBelts, pressureSpiral, thermalColumns, weatherProgress } from '../../utils/atmosphere';
import { globeArc, globePoint } from '../../utils/earthSystems';
import { createGlobeGeometry, makeLandTexture } from './geometry';
import type { BuiltScene, SceneLabel } from './sceneBuilders';
import {halo,naturalMaterial,atmosphereRim} from '../modelMotion/cinematicMaterials';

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
  const geometry=new THREE.BoxGeometry(width,height,depth,12,3,9),paint=naturalMaterial(value,'soil',{vertexColors:true});
  const positions=geometry.getAttribute('position'),normals=geometry.getAttribute('normal'),tint:number[]=[];
  for(let i=0;i<positions.count;i++){
    const u=positions.getX(i),v=positions.getZ(i);
    const shade=normals.getY(i)>.5?.92+.22*Math.cos(u)*Math.cos(v):.78+.42*positions.getY(i)/height;
    tint.push(shade,shade,shade);
  }
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(tint,3));
  const mesh = new THREE.Mesh(geometry,paint);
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

type Motion = ReturnType<typeof directionalFlow>;

function windPath(root:THREE.Group,curve:THREE.Curve<THREE.Vector3>,value:string,id:string,motions:Motion[],software:boolean,opacity=1){
  const large=id==='monsoon-wind',selectedRoute=large||curve instanceof SpiralCurve;
  const main=new THREE.MeshBasicMaterial({color:value,transparent:true,opacity:opacity*.48,depthWrite:false,toneMapped:false});
  const spine=new THREE.TubeGeometry(curve,software?28:56,large?.016:.012,software?3:5,false);
  root.add(selectable(new THREE.Mesh(spine,main),id));
  // Retain an arrow for a paused picture. Ribbons alongside it follow the same tangent.
  const tip=large?.74:.70,head=selectable(new THREE.Mesh(new THREE.ConeGeometry(large?.065:.051,large?.16:.13,7),
    new THREE.MeshBasicMaterial({color:value,transparent:true,opacity,depthWrite:false,toneMapped:false})),id);
  head.position.copy(curve.getPointAt(tip));
  head.quaternion.setFromUnitVectors(vector(0,1,0),curve.getTangentAt(tip));
  root.add(head);
  const start=motions.length*.087;
  const lanes=(selectedRoute?[0,-1,1]:[0]).map((side,i)=>({
    at:(t:number)=>{
      const p=curve.getPointAt(t);
      if(side===0)return p;
      const normal=large?p.clone().normalize():vector(0,1,0);
      const lateral=normal.cross(curve.getTangentAt(t)).normalize();
      p.addScaledVector(lateral,side*(large?.064:.052)*(.6+.4*Math.sin(Math.PI*t)));
      return large?p.normalize().multiplyScalar(2.13):p;
    },
    radius:side===0?(large?.036:.028):(large?.017:.013),offset:start+i*.127+.08,
  }));
  const trail=directionalFlow(lanes,{name:'air-parcel',color:value,radius:.032,tail:selectedRoute?.145:.235,
    count:selectedRoute?3:2,opacity,software,selectable:true,followHead:true});
  root.add(selectable(trail.mesh,id));
  motions.push(trail);
}

function move(motions: Motion[], value:number){
  for(const motion of motions)motion.setPhase(weatherProgress(value));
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
    const volume=new THREE.Mesh(box,new THREE.MeshBasicMaterial({color:side.color,transparent:true,
      opacity:.12,depthWrite:false,side:THREE.BackSide,toneMapped:false}));
    volume.raycast=()=>{};outline.add(volume);
    outline.position.set(side.x, -.34 + side.height / 2, 0);
    group.add(outline);
    // A soft footprint separates the two columns, including when viewed from above.
    const foot=new THREE.Mesh(new THREE.CircleGeometry(.42,40),new THREE.MeshBasicMaterial({
      color:side.color,opacity:.32,transparent:true,depthWrite:false,side:THREE.DoubleSide}));
    foot.rotation.x=-Math.PI/2;foot.position.set(side.x,-.385,0);group.add(foot);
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
    const band=new THREE.Mesh(new THREE.RingGeometry(radius-.032,radius+.032,72),
      new THREE.MeshBasicMaterial({color:value,transparent:true,opacity:.17,depthWrite:false,side:THREE.DoubleSide}));
    band.rotation.x=-Math.PI/2;band.position.set(centerX,.004,0);band.raycast=()=>{};root.add(band);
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
  move(motions,state.progress);
  return { root, labels, wideLines: [], advance: next => move(motions, next.progress) };
}

function addGlobe(root: THREE.Group, data: EarthGeoData, software: boolean) {
  const surface = material(software ? '#173c56' : '#ffffff');
  if (!software && typeof document !== 'undefined') surface.map = makeLandTexture(data.land);
  const ball = new THREE.Mesh(createGlobeGeometry(2, -180, 180, software ? 64 : 96, software ? 32 : 48), surface);
  ball.userData.occluder = true;
  root.add(ball);
  halo(root,2);ball.userData.earthAtlasSurface=true;ball.userData.atlasTint=0xc0d1dc;if(!software){root.add(atmosphereRim(2,0x66baff,.32));}
  const positions: number[] = [];
  for (const ring of data.land) {
    for (let i = 1; i < ring.length; i++) {
      const points = globeArc(ring[i - 1], ring[i], 2.008, 4);
      for (let j = 1; j < points.length; j++) positions.push(...points[j - 1], ...points[j]);
    }
  }
  const coast = new THREE.BufferGeometry();
  coast.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const guide=new THREE.LineSegments(coast,new THREE.LineBasicMaterial({color:'#91bdaf',transparent:true,opacity:.83}));guide.name='atlas-coast-guide';root.add(guide);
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
    // Unit parallel: moving to another latitude only changes its height and radius.
    const points = Array.from({ length: 97 }, (_, i) => new THREE.Vector3(...globePoint(i / 96 * 360 - 180, 0, 1)));
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), new THREE.LineBasicMaterial({ color: value, linewidth: 2 }));
    rings.push(selectable(line, belt.id));
    root.add(line);
    const low = belt.kind === 'low';
    labels.push(label('belt-' + index, low ? 'Đai áp thấp' : 'Đai áp cao', new THREE.Vector3(...globePoint(15, belt.latitude, 2.09)), low ? 'L' : 'H', value, { onGlobe: true, selectionId: belt.id }));
  }
  const advance = (next: EarthSceneState) => {
    for (const [index, belt] of pressureBelts(next.weather.season).entries()) {
      const phi=THREE.MathUtils.degToRad(belt.latitude);
      rings[index].scale.setScalar(2.038*Math.cos(phi));
      rings[index].position.y=2.038*Math.sin(phi);
      labels[index].point.set(...globePoint(15, belt.latitude, 2.09));
    }
  };
  advance(state);
  return { root, labels, wideLines: [], advance };
}

class GlobeRoute extends THREE.Curve<THREE.Vector3> {
  private curve: THREE.CatmullRomCurve3;
  constructor(points: [number, number][]) {
    super();
    this.curve = new THREE.CatmullRomCurve3(points.map(([lon, lat]) => new THREE.Vector3(...globePoint(lon, lat, 2.13))));
  }
  getPoint(progress: number, target = new THREE.Vector3()) {
    return this.curve.getPoint(progress,target).normalize().multiplyScalar(2.13);
  }
}

function buildMonsoon(state: EarthSceneState, data: EarthGeoData, software: boolean): BuiltScene {
  const root = new THREE.Group();
  const labels: SceneLabel[] = [];
  const region = getMonsoonRegion(state.weather.region)!;
  addGlobe(root, data, software);
  // Keep all static geography, wind geometry and selectable markers across month changes.
  const seasons = ([[region.january, color.january, '1'], [region.july, color.july, '7']] as const)
    .map(([pattern, value, month]) => {
      const group = new THREE.Group();
      group.name = 'monsoon-' + month;
      root.add(group);
      const motions: Motion[] = [];
      windPath(group, new GlobeRoute(pattern.route), value, 'monsoon-wind', motions, software);
      const fade: { mat: THREE.Material; opacity: number }[] = [];
      group.traverse(object => {
        if (object instanceof THREE.Mesh) fade.push({mat:object.material, opacity:object.material.opacity});
      });
      const pressure = ([['high', pattern.high], ['low', pattern.low]] as const).map(([kind, coordinates]) => {
        const name = kind === 'high' ? 'Áp cao' : 'Áp thấp';
        const caption = (kind === 'high' ? 'H' : 'L') + month;
        const selectionId = 'seasonal-' + kind;
        const at = new THREE.Vector3(...globePoint(...coordinates, 2.08));
        const symbol = selectable(marker(.085, color[kind], software), selectionId);
        symbol.position.copy(at);
        group.add(symbol);
        return label(month + '-' + kind, name + ' · tháng ' + month, at, caption, color[kind], { onGlobe: true, selectionId });
      });
      labels.push(...pressure);
      return { group, fade, pressure, motions };
    });
  const positions = new THREE.BufferAttribute(new Float32Array(145 * 3),3).setUsage(THREE.DynamicDrawUsage);
  const convergence = new THREE.BufferGeometry().setAttribute('position', positions);
  root.add(selectable(new THREE.Line(convergence, new THREE.LineBasicMaterial({ color: color.itcz, linewidth: 2 })), 'itcz'));
  const wind = label('wind-label', 'Hướng gió mùa', new THREE.Vector3(), 'Gió', color.air, { onGlobe: true, selectionId: 'monsoon-wind' });
  const itcz = label('itcz', 'Dải hội tụ nhiệt đới', new THREE.Vector3(), 'ITCZ', color.itcz, { onGlobe: true });
  labels.push(wind, itcz);
  let lastSeason = NaN;
  function advance(next: EarthSceneState) {
    const season = weatherProgress(next.weather.season);
    if (season !== lastSeason) {
      lastSeason = season;
      seasons.forEach(({ group, pressure, fade }, index) => {
        const weight = index === 0 ? 1 - season : season;
        group.visible = weight >= .08;
        for (const tag of pressure) tag.visible = group.visible;
        for (const {mat, opacity} of fade) mat.opacity = Math.max(.22, weight) * opacity;
      });
      for (let i = 0; i < positions.count; i++) {
        const lon = -180 + i * 360 / (positions.count - 1);
        positions.setXYZ(i, ...globePoint(lon, itczLatitude(lon, season), 2.045));
      }
      positions.needsUpdate = true;
      convergence.computeBoundingSphere();
      const route = (season < .5 ? region.january : region.july).route;
      const mid = route[Math.floor(route.length / 2)];
      wind.point.set(...globePoint(...mid, 2.17));
      wind.offsetX = (season < .5) !== (region.id === 'australia') ? 38 : -38;
      const lon = region.focus[0] + 35;
      itcz.point.set(...globePoint(lon, itczLatitude(lon, season), 2.085));
    }
    for (const {group, motions} of seasons) if (group.visible) move(motions, next.progress);
  }
  highlight(root, state.weather.feature);
  advance(state);
  return { root, labels, wideLines: [], advance };
}

export function buildWeatherScene(state: EarthSceneState, data: EarthGeoData, software: boolean): BuiltScene {
  switch (state.weather.view) {
    case 'circulation': return buildCirculation(state, software);
    case 'belts': return buildBelts(state, data, software);
    case 'monsoon': return buildMonsoon(state, data, software);
    default: return buildFormation(state, software);
  }
}
