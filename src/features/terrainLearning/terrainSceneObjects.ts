import {annotate} from '../modelMotion/sceneGuides';
import * as THREE from 'three';
import {directionalFlow} from '../modelMotion/directionalFlow';
import {naturalMaterial,withSurfaceDetail} from '../modelMotion/cinematicMaterials';
import {terrainBounds,terrainColor,terrainTriangles,terrainHeight,type TerrainData,type ContourSegment,type TerrainRoute} from './terrainGeometry';

export function createTerrainObjects(data:TerrainData,contours:ContourSegment[],routes:TerrainRoute[]){
 const group=new THREE.Group(),b=terrainBounds(data),point=(x:number,y:number,h:number)=>new THREE.Vector3((x-b.width/2)/100,h/100,-(y-b.depth/2)/100);
 const positions:number[]=[],colors:number[]=[],uvs:number[]=[];
 for(const t of terrainTriangles(data)){
  for(const p of t){const color=new THREE.Color(terrainColor(p.height));positions.push(...point(p.x,p.y,p.height).toArray());colors.push(color.r,color.g,color.b);uvs.push(p.x/b.width*6,p.y/b.depth*6);}
 }
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geometry.computeVertexNormals();
 geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
 const surface=new THREE.Mesh(geometry,withSurfaceDetail(new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.88,metalness:0}),'soil'));group.add(surface);
 // Close the teaching block at the zero datum. Boundary heights remain exactly the source samples.
 const sideColors:number[]=[],sidePositions:number[]=[],perimeter:[number,number][]=[];
 for(let x=0;x<=b.width;x+=data.spacing)perimeter.push([x,0]);
 for(let y=data.spacing;y<=b.depth;y+=data.spacing)perimeter.push([b.width,y]);
 for(let x=b.width-data.spacing;x>=0;x-=data.spacing)perimeter.push([x,b.depth]);
 for(let y=b.depth-data.spacing;y>=0;y-=data.spacing)perimeter.push([0,y]);
 for(let i=1;i<perimeter.length;i++){
  const [x,y]=perimeter[i-1],[u,v]=perimeter[i],a=point(x,y,0),c=point(u,v,0),d=point(x,y,terrainHeight(data,{x,y})),e=point(u,v,terrainHeight(data,{x:u,y:v}));
  // Divide only the cut faces. A continuous boundary follows the exact source surface.
  const seams=[0,.22,.32,.54,.59,.82,.92,1];
  const palette=[0x54433e,0x996b53,0xc68959,0xf0c28a,0xa45e3c,0x5c4534,0x84934f];
  const edge=(base:THREE.Vector3,top:THREE.Vector3,j:number)=>{
   const t=seams[j],wave=t*(1-t)*.18*Math.sin(base.x*1.8+base.z*1.44+j*.35);
   return base.clone().lerp(top,t+wave);
  };
  for(let j=0;j<palette.length;j++){
   const l=edge(a,d,j),r=edge(c,e,j),u=edge(a,d,j+1),v=edge(c,e,j+1);
   const color=new THREE.Color(palette[j]);
   for(const pt of [l,r,u,r,v,u]){
    const light=pt===u||pt===v?1.15:.75;
    sidePositions.push(...pt.toArray());sideColors.push(color.r*light,color.g*light,color.b*light);
   }
  }
 }
 const sides=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(sidePositions,3));sides.setAttribute('color',new THREE.Float32BufferAttribute(sideColors,3));sides.computeVertexNormals();
 const skirt=new THREE.Mesh(sides,naturalMaterial(0xffffff,'rock',{side:THREE.DoubleSide,vertexColors:true}));skirt.name='illustrative-terrain-block-sides';group.add(skirt);
 const bottom=new THREE.Mesh(new THREE.PlaneGeometry(b.width/100,b.depth/100),naturalMaterial(0x554c42,'rock',{side:THREE.DoubleSide}));bottom.rotation.x=Math.PI/2;bottom.name='illustrative-zero-datum';group.add(bottom);
 const contourPositions=contours.flatMap(c=>[...point(c.a.x,c.a.y,c.level+1).toArray(),...point(c.b.x,c.b.y,c.level+1).toArray()]);
 const contourLines=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(contourPositions,3)),new THREE.LineBasicMaterial({color:0x263e2f}));group.add(contourLines);
 for(const [i,route]of routes.entries()){
  const material=i===0?new THREE.LineBasicMaterial({color:0x151a17}):new THREE.LineDashedMaterial({color:0x7b3b18,dashSize:.12,gapSize:.06});
  const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(route.samples.map(p=>point(p.x,p.y,p.height+3))),material);line.computeLineDistances();group.add(line);
 }
 // Follow the supplied planar legs in horizontal-distance order. Each trail
 // takes one loop to reach B, so it does not imply a walking speed.
 const highlights=routes.filter(route=>route.horizontalLength>0).map(route=>{
  const samples=route.samples;
  const at=(t:number)=>{
   const d=t*route.horizontalLength;
   let i=1;
   while(i<samples.length-1&&samples[i].distance<d)i++;
   const a=samples[i-1],b=samples[i],u=(d-a.distance)/(b.distance-a.distance);
   return point(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u,a.height+(b.height-a.height)*u+7);
  };
  // Grid endpoints are integral. The rim route runs along grid axes.
  const count=route.id==='rim'?Math.round(route.horizontalLength/data.spacing)*12:240;
  const trace=directionalFlow([{at,offset:.14}],{name:'terrain-'+route.id,color:route.id==='direct'?0x17dcec:0xff952e,
    radius:.052,tail:.17,samples:count});
  group.add(trace.mesh);return trace;
 });
 let elapsed=0;
 function advance(seconds:number){
  elapsed=(elapsed+seconds)%6;
  for(const trace of highlights)trace.setPhase(elapsed/6);
 }
 const first=routes[0]?.samples[0],last=routes[0]?.samples.at(-1);
 for(const [i,p]of [first,last].entries())if(p){
  const marker=new THREE.Mesh(new THREE.SphereGeometry(.087,16,10),new THREE.MeshBasicMaterial({color:i===0?0x151a17:0x7b3b18}));marker.position.copy(point(p.x,p.y,p.height+7));group.add(marker);annotate(group,marker.position,i===0?'Điểm A':'Điểm B',i===1);
 }
 if(routes.length&&b.min!==b.max){
  const row=data.heights.findIndex(r=>r.includes(b.max)),col=data.heights[row].indexOf(b.max);
  const summit=point(col*data.spacing,row*data.spacing,b.max);
  if([first,last].every(p=>!p||p.height!==b.max))annotate(group,summit,b.max+' m',true);
 }
 const corners=[[0,0],[b.width,0],[b.width,b.depth],[0,b.depth],[0,0]];
 group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(corners.map(([x,y])=>point(x,y,0))),new THREE.LineBasicMaterial({color:0x7c857b})));
 function dispose(){
  const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>();
  group.traverse(o=>{const m=o as THREE.Mesh;if(m.geometry)geometries.add(m.geometry);if(m.material)for(const v of Array.isArray(m.material)?m.material:[m.material])materials.add(v);});
  geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());
 }
 return{group,surface,contourLines,dispose,advance};
}
