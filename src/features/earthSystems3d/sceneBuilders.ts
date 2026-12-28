import * as THREE from 'three';
import {directionalFlow,straightLane,type FlowLane} from '../modelMotion/directionalFlow';
import {LineSegments2} from 'three/examples/jsm/lines/LineSegments2.js';
import {LineSegmentsGeometry} from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import {LineMaterial} from 'three/examples/jsm/lines/LineMaterial.js';
import {EARTH_LAYERS,NATURAL_SPHERES,PLATE_LABELS,BOUNDARY_TYPES} from '../../content/earthSystems';
import {BoundaryKind,EarthGeoData,EarthSceneState,SphereId} from '../../types/earthSystems';
import {globeArc,globePoint} from '../../utils/earthSystems';
import {createGlobeGeometry,createSectionCap,makeLandTexture} from './geometry';
import {habitat} from './habitat';
import {buildTectonicScene} from './tectonicScenes';
import {buildWeatherScene} from './weatherScenes';
import {halo,naturalMaterial,atmosphereRim,cloudPuffs} from '../modelMotion/cinematicMaterials';

export type {EarthSceneState} from '../../types/earthSystems';
export interface SceneLabel {
  id: string;
  name: string;
  point: THREE.Vector3;
  number?: number;
  onGlobe?: boolean;
  normal?: THREE.Vector3;
  caption?: string;
  color?: string;
  interactive?: boolean;
  selectionId?: string;
  visible?: boolean;
  offsetX?: number;
}
export interface BuiltScene {
  root: THREE.Group;
  labels: SceneLabel[];
  wideLines: LineMaterial[];
  advance?: (state: EarthSceneState) => void;
  animate?: (seconds:number)=>void;
  holdView?:boolean;
}
const material=(color:string)=>new THREE.MeshStandardMaterial({color,roughness:.72,metalness:.03});
function box(width:number,height:number,depth:number,color:string,x=0,y=0,z=0){const mesh=new THREE.Mesh(new THREE.BoxGeometry(width,height,depth,6,2,6),material(color));mesh.position.set(x,y,z);return mesh;}
function mark(group:THREE.Object3D,id:string){group.userData.selection=id;return group;}
function emphasize(root:THREE.Object3D,selected:string){root.traverse(object=>{const mesh=object as THREE.Mesh;if(!mesh.material)return;let part:THREE.Object3D|null=object,id:string|undefined;while(part&&!id){id=part.userData.selection;part=part.parent;}for(const m of Array.isArray(mesh.material)?mesh.material:[mesh.material]){const standard=m as THREE.MeshStandardMaterial;if(standard.emissive){standard.emissive.set(id===selected?'#5c4d2d':'#000000');standard.emissiveIntensity=.22;}}});}

function buildStructure(state:EarthSceneState,data:EarthGeoData,software:boolean):BuiltScene{
  const root=new THREE.Group(),labels:SceneLabel[]=[];
  // Radii are illustrative, with the crust exaggerated. Numeric depth is explained separately in the lesson.
  const radii=[2,1.91,1.09,.385,0],texture=software?null:makeLandTexture(data.land);
  EARTH_LAYERS.forEach((layer,index)=>{
    if(index<state.peel)return;
    const group=mark(new THREE.Group(),layer.id),outer=radii[index],inner=radii[index+1];
    const curvedMaterial=material(layer.color);if(index===0&&texture){curvedMaterial.map=texture;curvedMaterial.color.set('#ffffff');}
    const shell=new THREE.Mesh(createGlobeGeometry(outer,state.cutaway?50:-180,state.cutaway?310:180,software?64:96,software?32:48),
      index===0||software?curvedMaterial:naturalMaterial(layer.color,index===1?'rock':'metal'));
    if(shell.material!==curvedMaterial)curvedMaterial.dispose();
    if(index===0){shell.userData.earthAtlasSurface=true;}
    group.add(shell);
    if(state.cutaway){const capMaterial=software?material(layer.color):naturalMaterial(layer.color,index<2?'rock':'metal');capMaterial.side=THREE.DoubleSide;capMaterial.vertexColors=true;group.add(new THREE.Mesh(createSectionCap(inner,outer,50,software?32:64),capMaterial),new THREE.Mesh(createSectionCap(inner,outer,310,software?32:64),capMaterial));}
    root.add(group);
    if(state.cutaway||index===state.peel){const latitude=[39,12,-25,-8][index],radius=state.cutaway?(index===0?1.96:(outer+inner)/2):outer+.03,point=new THREE.Vector3(...globePoint(state.cutaway?50:0,latitude,radius));labels.push({id:layer.id,name:layer.name,number:index+1,point,normal:state.cutaway?new THREE.Vector3(-Math.cos(50*Math.PI/180),0,Math.sin(50*Math.PI/180)):point.clone().normalize()});}
  });
  if(state.peel>0)texture?.dispose();
  if(software&&state.peel===0)root.add(coastlines(data,state.cutaway));
  if(!state.cutaway&&state.peel===0)halo(root,2);
  if(!software&&!state.cutaway&&state.peel===0)root.add(atmosphereRim(2));
  emphasize(root,state.selected);
  // Only the selected material breathes. No displacement or fictional flow through solid rock.
  const selected:THREE.MeshStandardMaterial[]=[];
  root.children.find(group=>group.userData.selection===state.selected)?.traverse(object=>{
    const m=(object as THREE.Mesh<THREE.BufferGeometry,THREE.MeshStandardMaterial>).material;
    if(m?.emissive&&!selected.includes(m))selected.push(m);
  });
  let time=0;
  return {root,labels,wideLines:[],animate:seconds=>{
    time=(time+seconds)%3.5;
    const glow=.22+.64*Math.sin(Math.PI*time/3.5)**2;
    for(const m of selected)m.emissiveIntensity=glow;
  }};
}

function cloud(x:number,y:number,z:number,software:boolean){const root=cloudPuffs(software,.58);root.position.set(x,y,z);return root;}
function arrow(root:THREE.Group,from:THREE.Vector3,to:THREE.Vector3,color:string){const direction=to.clone().sub(from),length=direction.length();root.add(new THREE.ArrowHelper(direction.normalize(),from,length,color,.17,.09));}
function buildSpheres(state:EarthSceneState,software:boolean):BuiltScene{
  const root=new THREE.Group(),labels:SceneLabel[]=[];
  const groups=new Map<SphereId,THREE.Group>();for(const part of NATURAL_SPHERES){const group=mark(new THREE.Group(),part.id) as THREE.Group;groups.set(part.id,group);group.visible=state.spheres.includes(part.id);root.add(group);}
  const rock=groups.get('lithosphere')!,soil=groups.get('soil')!,water=groups.get('hydrosphere')!,air=groups.get('atmosphere')!,life=groups.get('biosphere')!;
  rock.add(box(3.4,.65,2.05,'#8d8178',0,-.55));
  rock.add(box(3.4,.10,2.05,'#a99785',0,-.2));
  soil.add(box(1.82,.19,2.05,'#a6784a',-.79,-.055),box(1.82,.025,2.05,'#73a347',-.79,.053));
  const ocean=box(1.56,.225,2.05,'#168db5',.9,-.065);(ocean.material as THREE.MeshStandardMaterial).transparent=true;(ocean.material as THREE.MeshStandardMaterial).opacity=.84;water.add(ocean);
  for(let i=0;i<4;i++){const ripple=new THREE.Mesh(new THREE.TorusGeometry(.11+i*.065,.007,5,40),material('#9edbe2'));ripple.rotation.x=-Math.PI/2;ripple.scale.z=.6;ripple.position.set(.9,.054,-.15);water.add(ripple);}
  air.add(cloud(-.65,1.5,-.25,software),cloud(.8,1.17,-.7,software));
  const airGeometry=new THREE.BoxGeometry(3.4,1.8,2.05);
  if(!software){const airVolume=new THREE.Mesh(airGeometry,new THREE.MeshBasicMaterial({color:'#80c0de',transparent:true,opacity:.035,depthWrite:false,side:THREE.BackSide}));airVolume.position.y=.95;air.add(airVolume);}
  const edges=new THREE.LineSegments(new THREE.EdgesGeometry(airGeometry),new THREE.LineBasicMaterial({color:'#80b4cf',transparent:true,opacity:.2}));edges.position.y=.95;air.add(edges);
  if(software)airGeometry.dispose();
  for(const [x,z,scale] of [[-1.25,.45,1],[-.75,-.5,.85],[-.45,.5,.72],[-1.28,-.55,.68]]){
    const tree=new THREE.Group();tree.add(box(.055,.35,.055,'#785a3c',0,.23));const canopy=new THREE.Mesh(new THREE.ConeGeometry(.21,.55,10),material('#68a87c'));canopy.position.y=.65;tree.add(canopy);tree.scale.setScalar(scale);tree.position.set(x,.07,z);life.add(tree);
  }
  for(const [x,y,z] of [[.7,-.08,.65],[1.15,-.1,-.4]]){const fish=new THREE.Mesh(new THREE.SphereGeometry(.09,12,8),material('#a8cf7e'));fish.scale.set(1.8,.7,.65);fish.position.set(x,y,z);life.add(fish);const tail=new THREE.Mesh(new THREE.ConeGeometry(.08,.13,3),material('#a8cf7e'));tail.rotation.z=-Math.PI/2;tail.position.set(x-.19,y,z);life.add(tail);}
  {
    for(const [part,style] of [[rock,'rock'],[soil,'soil'],[water,'water']] as const){
      part.traverse(o=>{const mesh=o as THREE.Mesh<THREE.BufferGeometry,THREE.MeshStandardMaterial>;if(!mesh.isMesh) return;
        const old=mesh.material;mesh.material=naturalMaterial(old.color,style,{transparent:old.transparent,opacity:old.opacity});old.dispose();});
    }
    // Layered crowns, not new biological distributions; each stays in its original tree group.
    for(const tree of life.children.filter(o=>o instanceof THREE.Group)){
      const trunk=tree.children[0] as THREE.Mesh;const old=trunk.material as THREE.Material;trunk.material=naturalMaterial('#785a3c','rock');old.dispose();
      const crown=tree.children[1] as THREE.Mesh;const oldG=crown.geometry,oldM=crown.material as THREE.Material;
      crown.geometry=new THREE.IcosahedronGeometry(.24,software?1:2);crown.material=naturalMaterial('#4d8657','cloud');crown.scale.set(1,1.35,1);oldG.dispose();oldM.dispose();
      for(const [x,y,z,r] of [[-.14,.51,.06,.13],[.13,.56,-.05,.15],[0,.8,.02,.15]]){const leaf=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),naturalMaterial('#6b9c58','cloud'));leaf.position.set(x,y,z);tree.add(leaf);}
    }
  }
  const points:Record<SphereId,[number,number,number]>={lithosphere:[-.5,-.48,1.06],soil:[-.45,-.05,1.06],hydrosphere:[1.1,.08,.7],atmosphere:[-.8,1.7,-.25],biosphere:[-1.25,.92,.45]};
  NATURAL_SPHERES.forEach((part,i)=>{if(state.spheres.includes(part.id))labels.push({id:part.id,name:part.name,number:i+1,point:new THREE.Vector3(...points[part.id])});});
  const interaction=state.interaction;
  const lanes:FlowLane[]=[];
  const rain=interaction==='rain',evap=interaction==='evaporation';
  const throughSoil=interaction==='infiltration'||interaction==='roots';
  const tint=interaction==='roots'?0xb2f080:evap?0xe0fbff:0x5edfff;
  if(rain){
    // Rain descends from the cloud banks, with staggered starts over land and sea.
    for(let i=0;i<18;i++){
      const west=i<10,x=(west?-.65:.8)+.40*Math.cos(i*2.4),z=(west?-.25:-.7)+.23*Math.sin(i*2.4);
      lanes.push(straightLane(new THREE.Vector3(x,west?1.43:1.12,z),new THREE.Vector3(x,.07,z),i*.381));
    }
  }else if(evap){
    for(let i=0;i<5;i++)lanes.push({offset:i*.381,at:t=>new THREE.Vector3(.46+i*.21+.066*Math.sin(7*t+i),.06+1.08*t,-.14-.52*t+.1*Math.cos(i))});
  }else if(interaction==='roots'){
    for(const dx of [-.18,0,.18])lanes.push({offset:.28+dx,at:t=>new THREE.Vector3(-1.25+dx*(1-t)**4,-.115+.63*t,.48)});
  }else if(interaction==='infiltration'){
    for(let i=0;i<6;i++){
      const x=-1.46+i*.259;
      lanes.push(straightLane(new THREE.Vector3(x,.17,1.04),new THREE.Vector3(x,-.137,1.04),i*.37));
    }
  }
  const flow=lanes.length?directionalFlow(lanes,{name:'sphere-'+interaction,color:tint,software,
    radius:rain?.015:.023,count:throughSoil?1:2,tail:rain?.12:throughSoil?.48:.29,samples:24}):null;
  if(flow){
    if(interaction==='roots'){flow.mesh.material.depthTest=false;flow.mesh.renderOrder=8;}
    root.add(flow.mesh);
    const guide=lanes[Math.floor(lanes.length/2)];
    const a=guide.at(0),b=guide.at(1);
    const shift=new THREE.Vector3(throughSoil?.19:.24,0,.04);
    arrow(root,a.add(shift),b.add(shift),'#ffe2a0');
  }
  const ripples=water.children.slice(1) as THREE.Mesh<THREE.BufferGeometry,THREE.MeshStandardMaterial>[];
  habitat(rock,soil,water,life);
  ripples.forEach(r=>{r.material.transparent=true;r.material.depthWrite=false;if(rain)r.position.set(.8,.056,-.69);});
  if(software)for(const [group,order] of [[rock,-20],[soil,-10],[water,0],[life,2],[air,3]] as [THREE.Group,number][])group.traverse(object=>{object.renderOrder=order;});
  emphasize(root,state.selected);
  let time=0;
  function animate(seconds:number){
    time=(time+seconds)%120;
    flow?.setPhase(time*(rain?.75:evap?.25:.5));
    for(let i=0;i<ripples.length;i++){
      const r=ripples[i],phase=(i/4+time*(rain?.75:.25))%1;
      const radius=(rain?.065:.085)+(rain?.23:.32)*phase;
      r.scale.setScalar(radius/(.11+i*.065));
      r.material.opacity=.12+.76*Math.sin(Math.PI*phase);
    }
  }
  animate(0);
  return {root,labels,wideLines:[],animate,holdView:!!flow};
}

function coastlines(data:EarthGeoData,cutaway=false){
  const positions:number[]=[];
  for(const ring of data.land)for(let i=1;i<ring.length;i++){
    if(cutaway&&[ring[i-1],ring[i]].some(point=>{const longitude=(point[0]+360)%360;return longitude<50||longitude>310;}))continue;
    const points=globeArc(ring[i-1],ring[i],2.009,3);for(let j=1;j<points.length;j++)positions.push(...points[j-1],...points[j]);
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));const guide=new THREE.LineSegments(geometry,new THREE.LineBasicMaterial({color:'#8ab4a5',linewidth:1,transparent:true,opacity:.7}));guide.name='atlas-coast-guide';return guide;
}
function buildPlates(state:EarthSceneState,data:EarthGeoData,software:boolean):BuiltScene{
  if(state.plateView==='contact')return buildTectonicScene(state,software);
  const root=new THREE.Group(),wideLines:LineMaterial[]=[],labels:SceneLabel[]=[],texture=software?null:makeLandTexture(data.land),surface=material(software?'#173c56':'#ffffff');surface.map=texture;const globe=new THREE.Mesh(createGlobeGeometry(2,-180,180,software?72:96,software?36:48),surface);globe.userData.occluder=true;root.add(globe);halo(root,2);globe.userData.earthAtlasSurface=true;globe.userData.atlasTint=0xc7d2da;if(software)root.add(coastlines(data));else {root.add(atmosphereRim(2,0x65baff,.38));}
  const selected=PLATE_LABELS.find(plate=>plate.id===state.selected),grouped=new Map<string,number[]>();
  for(const boundary of data.boundaries){
    if(state.boundary!=='all'&&boundary.kind!==state.boundary)continue;
    const related=selected&&boundary.plates.some(name=>selected.aliases.includes(name));
    const key=`${boundary.kind}:${related?'selected':'base'}`,positions=grouped.get(key)??[];
    for(const line of boundary.lines)for(let i=1;i<line.length;i++){const points=globeArc(line[i-1],line[i],2.018);for(let j=1;j<points.length;j++)positions.push(...points[j-1],...points[j]);}
    grouped.set(key,positions);
  }
  for(const [key,positions] of grouped){if(!positions.length)continue;const [kind,isSelected]=key.split(':'),type=BOUNDARY_TYPES.find(item=>item.id===kind)!;
    if(software){const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));const lines=new THREE.LineSegments(geometry,new THREE.LineBasicMaterial({color:isSelected==='selected'?'#ffffff':type.color,linewidth:isSelected==='selected'?3:1.8,transparent:true,opacity:selected&&isSelected!=='selected'?.45:1}));lines.userData.boundary=kind;root.add(lines);continue;}
    const geometry=new LineSegmentsGeometry().setPositions(positions),lineMaterial=new LineMaterial({color:isSelected==='selected'?'#ffffff':type.color,linewidth:isSelected==='selected'?4:2.1,transparent:true,opacity:selected&&isSelected!=='selected'?.5:1,depthTest:true});
    wideLines.push(lineMaterial);const lines=new LineSegments2(geometry,lineMaterial);lines.userData.boundary=kind;lines.computeLineDistances();root.add(lines);
  }
  for(const plate of PLATE_LABELS)labels.push({id:plate.id,name:plate.name,point:new THREE.Vector3(...globePoint(plate.longitude,plate.latitude,2.05)),onGlobe:true});
  return {root,labels,wideLines};
}
export function buildEarthScene(state:EarthSceneState,data:EarthGeoData,software=false):BuiltScene{
  if(state.module==='atmosphere')return buildWeatherScene(state,data,software);
  if(state.module==='structure')return buildStructure(state,data,software);
  if(state.module==='spheres')return buildSpheres(state,software);
  return buildPlates(state,data,software);
}
