import * as THREE from 'three';
import {directionalFlow,straightLane,type FlowLane} from '../modelMotion/directionalFlow';
import {EarthSceneState} from '../../types/earthSystems';
import {getTectonicScenario} from '../../content/tectonicProcesses';
import {collisionSection,tectonicFrame} from '../../utils/tectonicProcesses';
import type {BuiltScene,SceneLabel} from './sceneBuilders';
import {withSurfaceDetail} from '../modelMotion/cinematicMaterials';

const mat=(color:string)=>withSurfaceDetail(new THREE.MeshStandardMaterial({color,roughness:color==='#e99558'?.62:.92,metalness:0,flatShading:true}),color==='#e99558'?'metal':'rock');
// Shade the exposed sides separately from the upper face, using local coordinates
// so the bands travel with the moving plate through all four stages.
function block(w:number,h:number,d:number,color:string,x=0,y=0,z=0){
 const bed=h>.16&&w>1;
 const g=new THREE.BoxGeometry(w,h,d,bed?14:1,bed?12:1,bed?8:1),paint=mat(color);
 if(bed){
  const p=g.getAttribute('position'),n=g.getAttribute('normal'),tint:number[]=[];
  for(let i=0;i<p.count;i++){
   const u=p.getX(i),v=p.getY(i)/h+.5,w=p.getZ(i);
   const rough=.07*Math.cos(u*8+w*2)*Math.sin(w*7+u);
   const side=.72+.16*v+.14*Math.sin(v*24+.42*Math.cos(u*4+w))+.12*Math.cos(v*14);
   const shade=(n.getY(i)>.5?1.06:side)+rough;
   tint.push(shade,shade,shade*.95);
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(tint,3));paint.vertexColors=true;
 }
 const mesh=new THREE.Mesh(g,paint);mesh.position.set(x,y,z);return mesh;
}
function feature<T extends THREE.Object3D>(object:T,id:string,name=id):T{object.userData.selection=id;object.name=name;return object;}
function arrow(root:THREE.Group,from:[number,number,number],to:[number,number,number],color:string){const start=new THREE.Vector3(...from),delta=new THREE.Vector3(...to).sub(start);root.add(new THREE.ArrowHelper(delta.clone().normalize(),start,delta.length(),color,.19,.12));}

/** Closed layered volumes show actual folding in 3D, including the front cross section. */
export function layeredVolume(width:number,depth:number,top:(u:number,z:number)=>number,bottom:(u:number,z:number)=>number,nx=40,nz=6){
  const positions:number[]=[],indices:number[]=[],row=nx+1,offset=row*(nz+1);
  for(const surface of [top,bottom])for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const u=i/nx*2-1,z=(j/nz-.5)*depth;positions.push(u*width/2,surface(u,z),z);}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*row+i,b=a+1,c=a+row,d=c+1;indices.push(a,c,b,b,c,d,offset+a,offset+b,offset+c,offset+b,offset+d,offset+c);}
  const side=(a:number,b:number)=>indices.push(a,b,b+offset,a,b+offset,a+offset);
  for(let i=0;i<nx;i++){side(i,i+1);side(nz*row+i+1,nz*row+i);}
  for(let j=0;j<nz;j++){side((j+1)*row,j*row);side(j*row+nx,(j+1)*row+nx);}
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setIndex(indices);geometry.computeVertexNormals();geometry.userData.grid={nx,nz};return geometry;
}
function updateLayered(geometry:THREE.BufferGeometry,width:number,depth:number,top:(u:number,z:number)=>number,bottom:(u:number,z:number)=>number){
 const {nx,nz}=geometry.userData.grid,positions=geometry.getAttribute('position');let index=0;
 for(const surface of [top,bottom])for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const u=i/nx*2-1,z=(j/nz-.5)*depth;positions.setXYZ(index++,u*width/2,surface(u,z),z);}
 positions.needsUpdate=true;geometry.computeVertexNormals();geometry.computeBoundingSphere();
}
function base(root:THREE.Group,width=4.7,depth=2.25,top=-1.2){
  const floor=-1.52;
  const mantle=block(width,top-floor,depth,'#536974',0,(top+floor)/2);
  mantle.name='solid-mantle-context';root.add(mantle);
}
function highlight(root:THREE.Object3D,id:string){root.traverse(object=>{const mesh=object as THREE.Mesh;if(!mesh.material)return;let parent:THREE.Object3D|null=mesh;while(parent&&!parent.userData.selection)parent=parent.parent;if(parent?.userData.selection===id)for(const m of Array.isArray(mesh.material)?mesh.material:[mesh.material]){const standard=m as THREE.MeshStandardMaterial;if(standard.emissive){standard.emissive.set('#6b552f');standard.emissiveIntensity=.35;}}});}
function slabShape(reach:number,depth:number){
  const shape=new THREE.Shape();shape.moveTo(-.125,.14);shape.quadraticCurveTo(.28,.02,reach,-depth);shape.lineTo(reach,-depth-.18);shape.quadraticCurveTo(.28,-.16,-.125,-.11);shape.closePath();return shape;
}
/** Refill the untextured extrusion without replacing its GPU attributes. */
function updateSlabGeometry(geometry:THREE.BufferGeometry,reach:number,depth:number,segments:number){
  const contour=slabShape(reach,depth).extractPoints(segments).shape;
  if(!THREE.ShapeUtils.isClockWise(contour))contour.reverse();
  // Match ExtrudeGeometry's removal of the repeated closing point, including
  // its choice of starting vertex for the contour and lid triangulation.
  if(contour[0].equals(contour[contour.length-1]))contour.shift();
  // Earcut can change the lid triangulation near the initial shallow pose.
  // Re-triangulate its small outline rather than morphing a fixed triangle list.
  const faces=THREE.ShapeUtils.triangulateShape(contour,[]),positions=geometry.getAttribute('position') as THREE.BufferAttribute;
  let vertex=0;
  const put=(index:number,z:number)=>{const point=contour[index];positions.setXYZ(vertex++,point.x,point.y,z);};
  for(const face of faces){put(face[2],0);put(face[1],0);put(face[0],0);}
  for(const face of faces){put(face[0],2.05);put(face[1],2.05);put(face[2],2.05);}
  for(let j=contour.length-1;j>=0;j--){const k=(j+contour.length-1)%contour.length;put(j,0);put(k,0);put(j,2.05);put(k,0);put(k,2.05);put(j,2.05);}
  geometry.setDrawRange(0,vertex);
  // A collinear outline point can omit a lid triangle in the shallow pose.
  // Keep fixed capacity; zero-area padding also stays invisible in SVGRenderer.
  for(let i=vertex;i<positions.count;i++)positions.setXYZ(i,0,0,0);
  positions.needsUpdate=true;geometry.computeVertexNormals();geometry.computeBoundingSphere();
}
function collision(state:EarthSceneState,software:boolean):BuiltScene{
  const root=new THREE.Group(),labels:SceneLabel[]=[],f=tectonicFrame('collision',state.progress),colors=['#78615a','#c27245','#eab97b','#937348','#8aba61'];
  const layers:THREE.BufferGeometry[]=[];
  const nx=software?36:64,nz=software?5:12,stride=nx+1;
  const floor=new Float64Array(stride*(nz+1)),thickness=new Float64Array(floor.length);
  const bandHeight=(portion:number)=>(u:number,z:number)=>{
    const index=Math.round((z/2.05+.5)*nz)*stride+Math.round((u+1)*.5*nx);
    return floor[index]+thickness[index]*portion;
  };
  const heights=Array.from({length:colors.length+1},(_,i)=>bandHeight(i/colors.length));
  const mantle=new THREE.Mesh(layeredVolume(f.halfWidth*2,2.05,(u,z)=>collisionSection(u,z,f.p).bottom-.01,()=>-1.65,software?36:64,software?5:12),mat('#625865'));
  const mantleColor:number[]=[];
  for(let i=0;i<2*floor.length;i++){
   const w=.065*Math.sin((i%stride)*.85);
   const bright=i<floor.length?1.38+w:.57+w;
   mantleColor.push(bright,bright*.93,bright*.91);
  }
  mantle.geometry.setAttribute('color',new THREE.Float32BufferAttribute(mantleColor,3));
  mantle.material.vertexColors=true;mantle.name='solid-mantle-context';root.add(mantle);layers.push(mantle.geometry);
  for(let band=0;band<colors.length;band++){
    const surface=(portion:number)=>(u:number,z:number)=>{const section=collisionSection(u,z,f.p);return section.bottom+(section.top-section.bottom)*portion;};
    const geometry=layeredVolume(f.halfWidth*2,2.05,surface((band+1)/colors.length),surface(band/colors.length),software?36:64,software?5:12);
    const tint:number[]=[];
    // Use the same parametric grid as the fold. The shading follows each bed through deformation.
    for(const bottom of [false,true])for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
      const s=(bottom?.62:1.12)+.065*Math.sin(i*1.7+band)+.08*Math.sin(i*.6+j*.82);
      tint.push(s,s,band===4?s*.84:s);
    }
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(tint,3));
    const rock=mat(colors[band]);rock.vertexColors=true;
    layers.push(geometry);const id=band===0?'crustal-root':band===colors.length-1?'folded-range':'continental-crust';root.add(feature(new THREE.Mesh(geometry,rock),id,`folded-rock-band-${band}`));
  }
  arrow(root,[-2.05,.65,0],[-1.15,.65,0],'#b7e1dc');arrow(root,[2.05,.65,0],[1.15,.65,0],'#dce9b6');
  labels.push({id:'continental-crust',name:'Vỏ lục địa',number:1,point:new THREE.Vector3(-f.halfWidth*.77,.12,1.04)},
    {id:'folded-range',name:'Nếp uốn và dãy núi',number:2,point:new THREE.Vector3(0,collisionSection(0,.1,f.p).top+.05,.1)},
    {id:'crustal-root',name:'Phần vỏ dày lên',number:3,point:new THREE.Vector3(0,collisionSection(0,1,f.p).bottom+.12,1.055)});
  highlight(root,state.tectonicFeature);return {root,labels,wideLines:[],advance:next=>{
   const f=tectonicFrame('collision',next.progress);
   for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
     const index=j*stride+i,section=collisionSection(i/nx*2-1,(j/nz-.5)*2.05,f.p);
     floor[index]=section.bottom;thickness[index]=section.top-section.bottom;
   }
   updateLayered(layers[0],f.halfWidth*2,2.05,(u,z)=>heights[0](u,z)-.01,()=>-1.65);
   for(let band=0;band<colors.length;band++)updateLayered(layers[band+1],f.halfWidth*2,2.05,heights[band+1],heights[band]);
   labels[0].point.x=-f.halfWidth*.77;labels[1].point.y=collisionSection(0,.1,f.p).top+.05;labels[2].point.y=collisionSection(0,1,f.p).bottom+.12;
  }};
}
function subduction(state:EarthSceneState,software:boolean):BuiltScene{
  const root=new THREE.Group(),labels:SceneLabel[]=[],f=tectonicFrame('subduction',state.progress);base(root,4.16,2.016,-.11);
  root.add(feature(block(1.95,.25,2.05,'#639eb6',-1.1,.015),'subducting-slab'));
  const curveSegments=software?12:24;
  const slabGeometry=new THREE.BufferGeometry(),capacity=curveSegments*24+12;
  slabGeometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(capacity*3),3).setUsage(THREE.DynamicDrawUsage));
  slabGeometry.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(capacity*3),3).setUsage(THREE.DynamicDrawUsage));
  updateSlabGeometry(slabGeometry,f.slabReach,f.slabDepth,curveSegments);
  const slab=feature(new THREE.Mesh(slabGeometry,mat('#639eb6')),'subducting-slab','descending-slab');slab.position.z=-1.025;root.add(slab);
  root.add(block(1.96,.35,2.05,'#92aa7d',1.12,.13));
  // The open cut face exposes only a local melt zone ABOVE the descending slab.
  if(f.volcano>0){
    const magma=new THREE.Mesh(new THREE.SphereGeometry(.16,software?10:18,8),mat('#e99558'));magma.material.emissive.set('#ff4f14');magma.material.emissiveIntensity=.43;magma.scale.set(.7,1.05,1);magma.position.set(.75,-.34,1.035);magma.name='local-melt-above-slab';root.add(magma);
    const conduit=block(.055,.68, .055,'#e99558',.75,-.03,1.04);root.add(conduit);
    for(const z of [-.68,0,.68]){const h=.08+f.volcano*.66,volcano=feature(new THREE.Group(),'volcanic-arc','volcanic-mountain');const geometry=new THREE.CylinderGeometry(.045,.31,h,software?18:48,4);{const p=geometry.getAttribute('position');for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=Math.hypot(x,z),theta=Math.atan2(z,x);if(r<.001&&y>0)p.setY(i,h*.42);else if(r>.06){const scale=1+.08*Math.sin(theta*5)+.035*Math.cos(theta*9);p.setX(i,x*scale);p.setZ(i,z*scale);}}geometry.computeVertexNormals();}
      const pos=geometry.getAttribute('position'),tone:number[]=[];
      for(let j=0;j<pos.count;j++){
        const y=pos.getY(j)/h+.5,ridge=.1*Math.cos(8*Math.atan2(pos.getZ(j),pos.getX(j)));
        const color=new THREE.Color(0x695140).lerp(new THREE.Color(0xb78a69),y).multiplyScalar(.93+ridge);
        tone.push(color.r,color.g,color.b);
      }
      geometry.setAttribute('color',new THREE.Float32BufferAttribute(tone,3));
      const cliff=mat('#ffffff');cliff.vertexColors=true;
      const cone=new THREE.Mesh(geometry,cliff);cone.position.set(.75,.305+h/2,z);volcano.add(cone);const crater=new THREE.Mesh(new THREE.TorusGeometry(.045,.012,5,16),mat('#e99558'));crater.material.emissive.set('#ff660b');crater.material.emissiveIntensity=.6;crater.rotation.x=Math.PI/2;crater.position.set(.75,.31+h,z);volcano.add(crater);root.add(volcano);}
  }
  const trench=feature(block(.095,.06,2.07,'#35596a',-.04,.08),'trench','ocean-trench');root.add(trench);
  arrow(root,[-1.9,.65,0],[-.8,.65,0],'#b7e1dc');arrow(root,[1.95,1.18,0],[1.25,1.18,0],'#dce9b6');
  labels.push({id:'subducting-slab',name:'Phần mảng hút chìm',number:1,point:new THREE.Vector3(f.slabReach*.72,-f.slabDepth*.66,1.055)},
    {id:'trench',name:'Rãnh sâu',number:2,point:new THREE.Vector3(-.04,.16,1.04)});
  if(f.volcano>0)labels.push({id:'volcanic-arc',name:'Dãy núi lửa',number:3,point:new THREE.Vector3(.75,.47+f.volcano*.66,.68)});
  highlight(root,state.tectonicFeature);return {root,labels,wideLines:[],advance:next=>{
   const f=tectonicFrame('subduction',next.progress);updateSlabGeometry(slab.geometry,f.slabReach,f.slabDepth,curveSegments);
   root.traverse(o=>{if(o.name==='volcanic-mountain'){const cone=o.children[0] as THREE.Mesh<THREE.CylinderGeometry>,crater=o.children[1],h=.08+f.volcano*.66;cone.scale.y=h/cone.geometry.parameters.height;cone.position.y=.305+h/2;crater.position.y=.31+h;}});
   labels[0].point.set(f.slabReach*.72,-f.slabDepth*.66,1.055);if(labels[2])labels[2].point.y=.47+f.volcano*.66;
  }};
}
function divergent(state:EarthSceneState,software:boolean):BuiltScene{
  const root=new THREE.Group(),f=tectonicFrame('divergent',state.progress);base(root,3.4+2*f.gapHalf,2.016,-.265);
  root.add(block(1.7,.43,2.05,'#639eb6',-f.gapHalf-.85,-.05),block(1.7,.43,2.05,'#639eb6',f.gapHalf+.85,-.05));
  const top=(u:number)=>.165+f.ridgeHeight*Math.exp(-u*u*7)*(1-.27*Math.exp(-u*u*160));
  const fresh=feature(new THREE.Mesh(layeredVolume(f.gapHalf*2,2.05,top,()=>-.27,software?28:48,software?4:8),mat('#b8b983')),'new-crust','new-oceanic-crust');root.add(fresh);
  const ridge=feature(new THREE.Group(),'ocean-ridge');for(const sign of [-1,1]){const stripe=block(.035,.035,2.07,'#d5d5a6',sign*f.gapHalf*.25,top(.25)+.01);ridge.add(stripe);}root.add(ridge);
  arrow(root,[-.65,.9,0],[-1.65,.9,0],'#b7e1dc');arrow(root,[.65,.9,0],[1.65,.9,0],'#dce9b6');
  const rise=new THREE.Group();arrow(rise,[0,-1.05,1.055],[0,-.27,1.055],'#e99558');root.add(feature(rise,'upwelling'));
  const labels:SceneLabel[]=[{id:'new-crust',name:'Vỏ đại dương mới',number:1,point:new THREE.Vector3(f.gapHalf*.75,top(.75)+.04,1.04)},
    {id:'ocean-ridge',name:'Sống núi giữa đại dương',number:2,point:new THREE.Vector3(-f.gapHalf*.2,top(.2)+.07,-.15)},
    {id:'upwelling',name:'Vật chất đi lên',number:3,point:new THREE.Vector3(0,-.7,1.06)}];
  highlight(root,state.tectonicFeature);return {root,labels,wideLines:[],advance:next=>{
   const f=tectonicFrame('divergent',next.progress),top=(u:number)=>.165+f.ridgeHeight*Math.exp(-u*u*7)*(1-.27*Math.exp(-u*u*160));
   const mantle=root.children[0] as THREE.Mesh<THREE.BoxGeometry>;
   mantle.scale.x=(3.4+2*f.gapHalf)/mantle.geometry.parameters.width;
   root.children[1].position.x=-f.gapHalf-.85;root.children[2].position.x=f.gapHalf+.85;updateLayered(fresh.geometry,f.gapHalf*2,2.05,top,()=>-.27);
   ridge.children.forEach((stripe,i)=>{stripe.position.x=(i===0?-1:1)*f.gapHalf*.25;stripe.position.y=top(.25)+.01;});labels[0].point.set(f.gapHalf*.75,top(.75)+.04,1.04);labels[1].point.set(-f.gapHalf*.2,top(.2)+.07,-.15);
  }};
}
function transform(state:EarthSceneState):BuiltScene{
  const root=new THREE.Group(),f=tectonicFrame('transform',state.progress);base(root,3.34,3.14,-.31);
  root.add(block(1.65,.48,1.9,'#639eb6',-.85,-.07,f.leftZ),block(1.65,.48,1.9,'#92aa7d',.85,-.07,f.rightZ));
  for(const [x,z] of [[-.85,f.leftZ],[.85,f.rightZ]])root.add(feature(block(1.65,.022,.10,'#e7e0b1',x,.182,z),'offset-marker','offset-reference-line'));
  root.add(feature(block(.035,.50,3.15,'#de9272',0,-.065),'fault','transform-fault'));
  arrow(root,[-1.15,.68,-.7],[-1.15,.68,.6],'#b7e1dc');arrow(root,[1.15,.68,.7],[1.15,.68,-.6],'#dce9b6');
  if(f.release){const pulse=feature(new THREE.Group(),'earthquake','energy-release-symbol');for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(.13+i*.13,.012,5,36),mat('#f0b67b'));ring.rotation.x=-Math.PI/2;ring.position.set(0,.205,.38);pulse.add(ring);}root.add(pulse);}
  const labels:SceneLabel[]=[{id:'fault',name:'Đứt gãy',number:1,point:new THREE.Vector3(0,.2,-.6)},
    {id:'offset-marker',name:'Dấu mốc lệch',number:2,point:new THREE.Vector3(-.88,.21,f.leftZ)}];
  if(f.release)labels.push({id:'earthquake',name:'Giải phóng năng lượng',number:3,point:new THREE.Vector3(.17,.23,.38)});
  highlight(root,state.tectonicFeature);return {root,labels,wideLines:[],advance:next=>{const f=tectonicFrame('transform',next.progress);for(const i of [1,3])root.children[i].position.z=f.leftZ;for(const i of [2,4])root.children[i].position.z=f.rightZ;labels[1].point.z=f.leftZ;}};
}
export function buildTectonicScene(state:EarthSceneState,software:boolean):BuiltScene{
  const id=getTectonicScenario(state.tectonicScenario)?.id??'collision';
  const scene=id==='subduction'?subduction(state,software):id==='divergent'?divergent(state,software):
    id==='transform'?transform(state):collision(state,software);
  // Read the authoritative arrows once. This also includes divergent upwelling.
  const lanes:FlowLane[]=[];
  scene.root.traverse(object=>{
    if(!(object instanceof THREE.ArrowHelper))return;
    const from=object.position,to=object.cone.position.clone().applyQuaternion(object.quaternion).add(from);
    lanes.push({...straightLane(from,to,.27),color:(object.cone.material as THREE.MeshBasicMaterial).color});
  });
  const motion=directionalFlow(lanes,{name:'tectonic-directions',color:0xc2efea,radius:.05,tail:.32,count:2,software,samples:4});
  scene.root.add(motion.mesh);
  const rings=scene.root.getObjectByName('energy-release-symbol')?.children;
  const advance=scene.advance!;
  function cues(p:number){
    // At a transform fault the blocks only slip in the release stage.
    const slip=THREE.MathUtils.clamp((p-.5)/.18,0,1);
    motion.setPhase(id==='transform'?slip:p*2);
    motion.mesh.visible=id!=='transform'||(slip>0&&slip<1);
    rings?.forEach((ring,i)=>{
      const u=THREE.MathUtils.clamp((p-.5-i*.045)/.4,0,1);
      ring.scale.setScalar(.22+1.7*u);
      const m=(ring as THREE.Mesh<THREE.BufferGeometry,THREE.MeshStandardMaterial>).material;
      m.transparent=true;m.depthWrite=false;m.opacity=.12+.88*Math.sin(Math.PI*u);
    });
  }
  cues(state.progress);
  scene.advance=next=>{advance(next);cues(next.progress);};
  return scene;
}
