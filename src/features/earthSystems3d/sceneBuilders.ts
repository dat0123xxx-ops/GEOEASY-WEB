import * as THREE from 'three';
import {LineSegments2} from 'three/examples/jsm/lines/LineSegments2.js';
import {LineSegmentsGeometry} from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import {LineMaterial} from 'three/examples/jsm/lines/LineMaterial.js';
import {EARTH_LAYERS,NATURAL_SPHERES,PLATE_LABELS,BOUNDARY_TYPES} from '../../content/earthSystems';
import {BoundaryKind,EarthGeoData,EarthModuleId,SphereId} from '../../types/earthSystems';
import {boundaryPose,globeArc,globePoint} from '../../utils/earthSystems';
import {createGlobeGeometry,createSectionCap,makeLandTexture} from './geometry';

export interface EarthSceneState {
  module:EarthModuleId; selected:string; cutaway:boolean; peel:number;
  spheres:SphereId[]; interaction:string; plateView:'globe'|'contact'; boundary:BoundaryKind|'all'; progress:number;
}
export interface SceneLabel {id:string;name:string;point:THREE.Vector3;number?:number;onGlobe?:boolean;normal?:THREE.Vector3;}
export interface BuiltScene {root:THREE.Group;labels:SceneLabel[];wideLines:LineMaterial[];}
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
    group.add(new THREE.Mesh(createGlobeGeometry(outer,state.cutaway?50:-180,state.cutaway?310:180,software?36:96,software?18:48),curvedMaterial));
    if(state.cutaway){const capMaterial=material(layer.color);capMaterial.side=THREE.DoubleSide;group.add(new THREE.Mesh(createSectionCap(inner,outer,50,software?32:64),capMaterial),new THREE.Mesh(createSectionCap(inner,outer,310,software?32:64),capMaterial));}
    root.add(group);
    if(state.cutaway||index===state.peel){const latitude=[39,12,-25,-8][index],radius=state.cutaway?(index===0?1.96:(outer+inner)/2):outer+.03,point=new THREE.Vector3(...globePoint(state.cutaway?50:0,latitude,radius));labels.push({id:layer.id,name:layer.name,number:index+1,point,normal:state.cutaway?new THREE.Vector3(-Math.cos(50*Math.PI/180),0,Math.sin(50*Math.PI/180)):point.clone().normalize()});}
  });
  if(state.peel>0)texture?.dispose();
  if(software&&state.peel===0)root.add(coastlines(data,state.cutaway));
  emphasize(root,state.selected);return {root,labels,wideLines:[]};
}

function cloud(x:number,y:number,z:number,software:boolean){const root=new THREE.Group();for(const [dx,dy,dz,r] of [[-.32,0,0,.23],[0,.09,0,.32],[.28,0,.05,.22],[.04,-.06,.18,.24]]){const mesh=new THREE.Mesh(new THREE.SphereGeometry(r,software?8:16,software?6:12),material('#dfedf4'));mesh.scale.y=.65;mesh.position.set(x+dx,y+dy,z+dz);root.add(mesh);}return root;}
function arrow(root:THREE.Group,from:THREE.Vector3,to:THREE.Vector3,color:string){const direction=to.clone().sub(from),length=direction.length();root.add(new THREE.ArrowHelper(direction.normalize(),from,length,color,.17,.09));}
function buildSpheres(state:EarthSceneState,software:boolean):BuiltScene{
  const root=new THREE.Group(),labels:SceneLabel[]=[];
  const groups=new Map<SphereId,THREE.Group>();for(const part of NATURAL_SPHERES){const group=mark(new THREE.Group(),part.id) as THREE.Group;groups.set(part.id,group);group.visible=state.spheres.includes(part.id);root.add(group);}
  const rock=groups.get('lithosphere')!,soil=groups.get('soil')!,water=groups.get('hydrosphere')!,air=groups.get('atmosphere')!,life=groups.get('biosphere')!;
  rock.add(box(3.4,.65,2.05,'#8d8178',0,-.55));
  rock.add(box(3.4,.10,2.05,'#a99785',0,-.2));
  soil.add(box(1.82,.19,2.05,'#a6784a',-.79,-.055),box(1.82,.025,2.05,'#997647',-.79,.053));
  const ocean=box(1.56,.225,2.05,'#3c96b9',.9,-.065);(ocean.material as THREE.MeshStandardMaterial).transparent=true;(ocean.material as THREE.MeshStandardMaterial).opacity=.84;water.add(ocean);
  for(let i=0;i<4;i++){const ripple=new THREE.Mesh(new THREE.TorusGeometry(.11+i*.065,.007,5,40),material('#9edbe2'));ripple.rotation.x=-Math.PI/2;ripple.scale.z=.6;ripple.position.set(.9,.054,-.15);water.add(ripple);}
  air.add(cloud(-.65,1.5,-.25,software),cloud(.8,1.17,-.7,software));
  const airVolume=new THREE.Mesh(new THREE.BoxGeometry(3.4,1.8,2.05),new THREE.MeshBasicMaterial({color:'#80c0de',transparent:true,opacity:.035,depthWrite:false,side:THREE.BackSide}));airVolume.position.y=.95;if(!software)air.add(airVolume);
  const edges=new THREE.LineSegments(new THREE.EdgesGeometry(airVolume.geometry),new THREE.LineBasicMaterial({color:'#80b4cf',transparent:true,opacity:.2}));edges.position.copy(airVolume.position);air.add(edges);
  for(const [x,z,scale] of [[-1.25,.45,1],[-.75,-.5,.85],[-.45,.5,.72],[-1.28,-.55,.68]]){
    const tree=new THREE.Group();tree.add(box(.055,.35,.055,'#785a3c',0,.23));const canopy=new THREE.Mesh(new THREE.ConeGeometry(.21,.55,10),material('#68a87c'));canopy.position.y=.65;tree.add(canopy);tree.scale.setScalar(scale);tree.position.set(x,.07,z);life.add(tree);
  }
  for(const [x,y,z] of [[.7,-.08,.65],[1.15,-.1,-.4]]){const fish=new THREE.Mesh(new THREE.SphereGeometry(.09,12,8),material('#a8cf7e'));fish.scale.set(1.8,.7,.65);fish.position.set(x,y,z);life.add(fish);const tail=new THREE.Mesh(new THREE.ConeGeometry(.08,.13,3),material('#a8cf7e'));tail.rotation.z=-Math.PI/2;tail.position.set(x-.19,y,z);life.add(tail);}
  const points:Record<SphereId,[number,number,number]>={lithosphere:[-.5,-.48,1.06],soil:[-.45,-.05,1.06],hydrosphere:[1.1,.08,.7],atmosphere:[-.8,1.7,-.25],biosphere:[-1.25,.92,.45]};
  NATURAL_SPHERES.forEach((part,i)=>{if(state.spheres.includes(part.id))labels.push({id:part.id,name:part.name,number:i+1,point:new THREE.Vector3(...points[part.id])});});
  const connections:Record<string,[[number,number,number],[number,number,number]]>={rain:[[-.5,1.2,.2],[-.5,.14,.2]],infiltration:[[-.3,.45,.8],[-.3,-.12,.8]],roots:[[-1.25,-.06,.45],[-1.25,.48,.45]],evaporation:[[1,.15,.25],[1,1.1,.25]]};
  const connection=connections[state.interaction];if(connection)arrow(root,new THREE.Vector3(...connection[0]),new THREE.Vector3(...connection[1]),'#f4d48b');
  if(software)for(const [group,order] of [[rock,-20],[soil,-10],[water,0],[life,2],[air,3]] as [THREE.Group,number][])group.traverse(object=>{object.renderOrder=order;});
  emphasize(root,state.selected);return {root,labels,wideLines:[]};
}

function buildContacts(state:EarthSceneState):BuiltScene{
  const root=new THREE.Group(),kind=state.boundary==='all'||state.boundary==='other'?'convergent':state.boundary,p=boundaryPose(kind,state.progress);
  root.add(box(4,.6,2.1,'#966b57',0,-.7));
  if(kind==='convergent'){
    root.add(box(1.6,.28,2,'#4b9cba',p.leftX,.03),box(1.7,.38,2,'#77956e',p.rightX,.1));
    const shape=new THREE.Shape();shape.moveTo(-.12,.02);shape.lineTo(.08,.02);shape.lineTo(.95,-p.depth);shape.lineTo(.78,-p.depth-.12);shape.closePath();
    const slab=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:2,bevelEnabled:false}),material('#4b9cba'));slab.position.z=-1;root.add(slab);
    const hill=new THREE.Mesh(new THREE.ConeGeometry(.32,.4,5),material('#a4af92'));hill.position.set(.65,.49,0);root.add(hill);
    arrow(root,new THREE.Vector3(-1.55,.65,0),new THREE.Vector3(-.5,.65,0),'#a4e5e1');arrow(root,new THREE.Vector3(1.65,.75,0),new THREE.Vector3(.65,.75,0),'#d5e5bc');
  }else{
    root.add(box(1.5,.3,1.8,'#4b9cba',p.leftX,.04,p.leftZ),box(1.5,.3,1.8,'#77956e',p.rightX,.04,p.rightZ));
    if(kind==='divergent'){arrow(root,new THREE.Vector3(-.45,.58,0),new THREE.Vector3(-1.45,.58,0),'#a4e5e1');arrow(root,new THREE.Vector3(.45,.58,0),new THREE.Vector3(1.45,.58,0),'#d5e5bc');arrow(root,new THREE.Vector3(0,-.48,0),new THREE.Vector3(0,.25,0),'#f2bb79');}
    else{arrow(root,new THREE.Vector3(-.8,.58,-.5),new THREE.Vector3(-.8,.58,.6),'#a4e5e1');arrow(root,new THREE.Vector3(.8,.58,.5),new THREE.Vector3(.8,.58,-.6),'#d5e5bc');}
  }
  return {root,labels:[],wideLines:[]};
}
function coastlines(data:EarthGeoData,cutaway=false){
  const positions:number[]=[];
  for(const ring of data.land)for(let i=1;i<ring.length;i++){
    if(cutaway&&[ring[i-1],ring[i]].some(point=>{const longitude=(point[0]+360)%360;return longitude<50||longitude>310;}))continue;
    const points=globeArc(ring[i-1],ring[i],2.009,3);for(let j=1;j<points.length;j++)positions.push(...points[j-1],...points[j]);
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));return new THREE.LineSegments(geometry,new THREE.LineBasicMaterial({color:'#8ab4a5',linewidth:1,transparent:true,opacity:.7}));
}
function buildPlates(state:EarthSceneState,data:EarthGeoData,software:boolean):BuiltScene{
  if(state.plateView==='contact')return buildContacts(state);
  const root=new THREE.Group(),wideLines:LineMaterial[]=[],labels:SceneLabel[]=[],texture=software?null:makeLandTexture(data.land),surface=material(software?'#173c56':'#ffffff');surface.map=texture;const globe=new THREE.Mesh(createGlobeGeometry(2,-180,180,software?48:96,software?24:48),surface);globe.userData.occluder=true;root.add(globe);if(software)root.add(coastlines(data));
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
  if(state.module==='structure')return buildStructure(state,data,software);
  if(state.module==='spheres')return buildSpheres(state,software);
  return buildPlates(state,data,software);
}
