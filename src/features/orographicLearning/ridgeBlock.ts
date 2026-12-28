import * as THREE from 'three';
import {naturalMaterial} from '../modelMotion/cinematicMaterials';
import {ORO_WIDTH,ORO_DEPTH} from './orographicModel';

/** A decorative exposed rock edge below the zero datum. The ridge and all wind observations
 * are still on the original mesh above it. No elevation is inferred from this base. */
export function ridgeBlock(parent:THREE.Group){
 const x=ORO_WIDTH/200,z=ORO_DEPTH/200;
 const points:number[]=[],colors:number[]=[];
 const corners=[[-x,z],[x,z],[x,-z],[-x,-z],[-x,z]];
 const palette=[0x6b5848,0xb9774c,0xdda268,0x854931,0xd2834e,0xf2bc86,0x794e30,0x5b8b46];
 const limits=[-3.7,-2.95,-2.38,-2.05,-1.63,-.97,-.81,-.31,0];
 for(let edge=0;edge<4;edge++){
  const [x0,z0]=corners[edge],[x1,z1]=corners[edge+1],n=edge%2===0?84:32;
  for(let i=0;i<n;i++)for(let k=0;k<palette.length;k++){
   const color=new THREE.Color(palette[k]);
   for(const [dx,dy]of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
    const t=(i+dx)/n,px=x0+(x1-x0)*t,pz=z0+(z1-z0)*t;
    const j=k+dy,v=(j/8)*(1-j/8),bend=.97*Math.sin(px*.43+pz*.54)+Math.cos(px*.68-pz*.3)*.4;
    points.push(px,limits[j]+v*bend,pz);
    const s=.76+.35*dy+.046*Math.sin(px*2.1+pz*.44);
    colors.push(color.r*s,color.g*s,color.b*s);
   }
  }
 }
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(points,3));g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.computeVertexNormals();
 const cut=new THREE.Mesh(g,naturalMaterial(0xffffff,'rock',{vertexColors:true,side:THREE.DoubleSide}));
 cut.name='illustrative-ridge-base';parent.add(cut);
}
