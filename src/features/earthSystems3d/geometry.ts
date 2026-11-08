import * as THREE from 'three';
import {globePoint} from '../../utils/earthSystems';

/** Longitude is east-positive, north is +Y, (0°,0°) faces +Z. UVs use the same coordinates as the vectors. */
export function createGlobeGeometry(radius:number,start=-180,end=180,columns=96,rows=48){
  const positions:number[]=[],uvs:number[]=[],indices:number[]=[];
  for(let row=0;row<=rows;row++)for(let col=0;col<=columns;col++){
    const lat=-90+row/rows*180,lon=start+col/columns*(end-start);
    positions.push(...globePoint(lon,lat,radius));uvs.push((lon+180)/360,(lat+90)/180);
  }
  for(let row=0;row<rows;row++)for(let col=0;col<columns;col++){
    const a=row*(columns+1)+col,b=a+1,c=a+columns+1,d=c+1;
    indices.push(a,b,c,b,d,c);
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));geometry.setIndex(indices);geometry.computeVertexNormals();return geometry;
}
export function createSectionCap(inner:number,outer:number,longitude:number,steps=64){
  if(inner<0||outer<=inner)throw new Error('Bán kính mặt cắt không hợp lệ.');
  const positions:number[]=[],indices:number[]=[];
  for(let i=0;i<=steps;i++){
    const latitude=-90+i/steps*180;
    const point=globePoint(longitude,latitude,outer);positions.push(...point.map(v=>v*inner/outer),...point);
    if(i<steps){const a=i*2;indices.push(a,a+1,a+2,a+1,a+3,a+2);}
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setIndex(indices);geometry.computeVertexNormals();return geometry;
}
export function makeLandTexture(rings:number[][][]){
  const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=1024;
  const context=canvas.getContext('2d');if(!context)return null;
  context.fillStyle='#183c5b';context.fillRect(0,0,2048,1024);context.fillStyle='#4a807a';context.strokeStyle='#83aca0';context.lineWidth=1.2;
  for(const ring of rings){context.beginPath();ring.forEach(([lon,lat],i)=>{const x=(lon+180)/360*2048,y=(90-lat)/180*1024;if(i===0)context.moveTo(x,y);else context.lineTo(x,y);});context.closePath();context.fill();context.stroke();}
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;texture.wrapS=THREE.RepeatWrapping;return texture;
}
export function disposeObject(root:THREE.Object3D){
  const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>(),textures=new Set<THREE.Texture>();
  root.traverse(object=>{const mesh=object as THREE.Mesh;if(mesh.geometry)geometries.add(mesh.geometry);if(mesh.material)for(const material of Array.isArray(mesh.material)?mesh.material:[mesh.material]){materials.add(material);const map=(material as THREE.MeshStandardMaterial).map;if(map)textures.add(map);}});
  geometries.forEach(item=>item.dispose());materials.forEach(item=>item.dispose());textures.forEach(item=>item.dispose());
}
