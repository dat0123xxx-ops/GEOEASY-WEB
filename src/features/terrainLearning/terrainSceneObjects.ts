import * as THREE from 'three';
import {terrainBounds,terrainColor,terrainTriangles,type TerrainData,type ContourSegment,type TerrainRoute} from './terrainGeometry';

export function createTerrainObjects(data:TerrainData,contours:ContourSegment[],routes:TerrainRoute[]){
 const group=new THREE.Group(),b=terrainBounds(data),point=(x:number,y:number,h:number)=>new THREE.Vector3((x-b.width/2)/100,h/100,-(y-b.depth/2)/100);
 const positions:number[]=[],colors:number[]=[],uvs:number[]=[];
 for(const t of terrainTriangles(data)){
  const color=new THREE.Color(terrainColor(t.reduce((n,p)=>n+p.height,0)/3));
  for(const p of t){positions.push(...point(p.x,p.y,p.height).toArray());colors.push(color.r,color.g,color.b);uvs.push(p.x/b.width*6,p.y/b.depth*6);}
 }
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geometry.computeVertexNormals();
 geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
 const surface=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.88,metalness:0}));group.add(surface);
 const contourPositions=contours.flatMap(c=>[...point(c.a.x,c.a.y,c.level+1).toArray(),...point(c.b.x,c.b.y,c.level+1).toArray()]);
 const contourLines=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(contourPositions,3)),new THREE.LineBasicMaterial({color:0x263e2f}));group.add(contourLines);
 for(const [i,route]of routes.entries()){
  const material=i===0?new THREE.LineBasicMaterial({color:0x151a17}):new THREE.LineDashedMaterial({color:0x7b3b18,dashSize:.12,gapSize:.06});
  const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(route.samples.map(p=>point(p.x,p.y,p.height+3))),material);line.computeLineDistances();group.add(line);
 }
 const first=routes[0]?.samples[0],last=routes[0]?.samples.at(-1);
 for(const [i,p]of [first,last].entries())if(p){
  const marker=new THREE.Mesh(new THREE.SphereGeometry(.075,12,8),new THREE.MeshBasicMaterial({color:i===0?0x151a17:0x7b3b18}));marker.position.copy(point(p.x,p.y,p.height+7));group.add(marker);
 }
 const corners=[[0,0],[b.width,0],[b.width,b.depth],[0,b.depth],[0,0]];
 group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(corners.map(([x,y])=>point(x,y,0))),new THREE.LineBasicMaterial({color:0x7c857b})));
 function dispose(){
  const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>();
  group.traverse(o=>{const m=o as THREE.Mesh;if(m.geometry)geometries.add(m.geometry);if(m.material)for(const v of Array.isArray(m.material)?m.material:[m.material])materials.add(v);});
  geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());
 }
 return{group,surface,contourLines,dispose};
}
