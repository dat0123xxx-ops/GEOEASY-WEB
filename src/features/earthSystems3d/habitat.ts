import * as THREE from 'three';
import {naturalMaterial} from '../modelMotion/cinematicMaterials';

/** Small illustrative details are parented to their sphere, so hiding a layer hides its details.
 * Batch triangles in local coordinates instead of making an object for every pebble or leaf. */
export function habitat(rock:THREE.Group,soil:THREE.Group,water:THREE.Group,life:THREE.Group){
 const noise=(key:number)=>{const n=Math.sin(key*17.39+5.7)*740.12;return n-Math.floor(n);};
 const positions:number[]=[],colors:number[]=[];
 function vertex(x:number,y:number,z:number,color:number,shade=1){
  const ink=new THREE.Color(color).multiplyScalar(shade);
  positions.push(x,y,z);colors.push(ink.r,ink.g,ink.b);
 }
 function flush(parent:THREE.Group,style:'rock'|'water'|'soil'|'cloud'){
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.computeVertexNormals();
  const detail=new THREE.Mesh(g,naturalMaterial(0xffffff,style,{vertexColors:true,side:THREE.DoubleSide}));
  detail.name='habitat-'+style;parent.add(detail);
  positions.length=0;colors.length=0;
 }
 // Discontinuous weathered bands on the cut sides.
 const palette=[0x756353,0xad8160,0xd6aa7f,0x88634c,0xbb9373,0x785b49];
 for(const back of [-1,1]){
  const z=1.026*back;
  const edge=(i:number,j:number)=>-.872+j*.103+(j===0?0:.02*Math.sin(i*.35+j*.73)+.008*noise(i+j*233));
  for(let i=0;i<40;i++)for(let j=0;j<6;j++){
   for(const [a,b]of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
    vertex(-1.7+.085*(i+a),edge(i+a,j+b),z,palette[j],.74+b*.44);
   }
  }
 }
 flush(rock,'rock');
 // The thin green cover belongs to life. The darker humus edge belongs to soil.
 for(let i=0;i<22;i++){
  for(const [a,b]of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
   vertex(-1.7+1.82*(i+a)/22,b?.061:-.004-.05*noise(i+a),1.028,0x713f21,b?1.5:.78);
  }
 }
 flush(soil,'soil');
 for(let i=0;i<40;i++){
  const x=.17+noise(i)*1.11,z=-.98+1.96*noise(i+101),length=Math.min(.2,1.66-x)*(.4+noise(i+431));
  vertex(x,.051,z,0x8beaea);vertex(x+length*.52,.055,z+.018,0xe6ffff);vertex(x+length,.051,z,0x6cd3db);
 }
 flush(water,'water');
 for(let i=0;i<300;i++){
  const x=-1.68+1.76*noise(i),z=-.985+1.97*noise(i+644),size=.028+.063*noise(i+112);
  const light=i%3?0x93c348:0xc6da67;
  vertex(x-.017,.066,z,0x396938);vertex(x+.017,.066,z,0x53853d);vertex(x+size*.4,.066+size,z+.012,light);
 }
 const shape=new THREE.IcosahedronGeometry(1,0),crown=shape.getAttribute('position');
 for(let i=0;i<46;i++){
  const x=-1.6+1.62*noise(i+17),z=-.89+1.78*noise(i+82),r=.047+.05*noise(i+47);
  for(let j=0;j<crown.count;j++){
   const y=crown.getY(j);
   vertex(x+r*crown.getX(j),.085+r*y*.86,z+r*crown.getZ(j),i%2?0x6cac48:0x468d52,.84+.44*y);
  }
 }
 shape.dispose();flush(life,'cloud');
}
