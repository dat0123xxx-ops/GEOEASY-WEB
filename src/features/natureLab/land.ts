import * as THREE from 'three';
import {naturalMaterial} from '../modelMotion/cinematicMaterials';
import {clamp,mix,part,seed,smooth} from '../geology/geometry';

export {clamp,mix,part,seed};
export const ease=(t:number,a:number,b:number)=>smooth(part(t,a,b));
export const bell=(v:number)=>Math.exp(-v*v);
export const V=(x:number,y:number,z:number)=>new THREE.Vector3(x,y,z);
export const gold='#ffdb79',blue='#70f4ff',green='#b1f5a1';
export interface Pin {point:THREE.Vector3;text:string;ink:string;bottom:boolean}
export const pin=(point:THREE.Vector3,text:string,ink=blue,bottom=false):Pin=>({point,text,ink,bottom});
export interface World{
  scene:THREE.Scene;
  frame:(t:number,alternate:boolean)=>Pin[];
  size:[number,number,number]; // half extents, centred on the viewing target
  center:number;
  yaw:number;
  pitch:number;
  earth?:THREE.Mesh<THREE.BufferGeometry,THREE.MeshBasicMaterial>;
}
export const rough=(x:number,z:number)=>.46*Math.sin(2.6*x+1.2*z)+.32*Math.cos(3*z-3.9*x)
  +.17*Math.sin(7.2*x-5.1*z)+.06*Math.sin(14.3*x+11*z);
export type Height=(x:number,z:number)=>number;
export type Tint=(x:number,z:number,y:number)=>number;

const palette=new Map<number,THREE.Color>();
function rgb(hex:number){
  if(!palette.has(hex))palette.set(hex,new THREE.Color(hex));
  return palette.get(hex)!;
}
export function paint(attr:THREE.BufferAttribute,i:number,hex:number,k=1){
  const c=rgb(hex);
  attr.setXYZ(i,c.r*k,c.g*k,c.b*k);
}
export function add<M extends THREE.Material>(parent:THREE.Object3D,geom:THREE.BufferGeometry,material:M,x=0,y=0,z=0){
  const mesh=new THREE.Mesh(geom,material);
  mesh.position.set(x,y,z);
  parent.add(mesh);return mesh;
}
export function box(parent:THREE.Object3D,x:number,y:number,z:number,w:number,h:number,d:number,color:number){
  return add(parent,new THREE.BoxGeometry(w,h,d),naturalMaterial(color),x,y,z);
}
export function grid(cols:number,rows:number){
  const geometry=new THREE.BufferGeometry();
  const pos=new THREE.BufferAttribute(new Float32Array((cols+1)*(rows+1)*3),3);
  const color=new THREE.BufferAttribute(new Float32Array(pos.array.length),3);
  geometry.setAttribute('position',pos);geometry.setAttribute('color',color);
  const faces:number[]=[];
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const a=i+(cols+1)*j,b=a+cols+1;
    faces.push(a,b,a+1,a+1,b,b+1);
  }
  geometry.setIndex(faces);
  function commit(){
    color.needsUpdate=true;pos.needsUpdate=true;geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
  }
  return {geometry,pos,color,commit};
}

// A triangulated height field with continuous stratigraphy around the four exposed sides.
export function relief(parent:THREE.Object3D,w=10,d=6.1,base=-1.3,cols=84,rows=56){
  const top=grid(cols,rows);
  const land=naturalMaterial(0xffffff,'soil',{vertexColors:true,side:THREE.DoubleSide});
  add(parent,top.geometry,land);
  const wallMat=naturalMaterial(0xffffff,'rock',{vertexColors:true,side:THREE.DoubleSide});
  const sides=[cols,rows,cols,rows].map(n=>{
    const panel=grid(n,10);
    add(parent,panel.geometry,wallMat);
    return {n,...panel};
  });
  const beds=[0x514231,0x775031,0x9b673e,0xc28a57,0x945738,0xe4ac71,0xac6648,0x9a6652,0x825347,0x825347,0x573e3a];
  return (height:Height,tint:Tint,humus=.16)=>{
    for(let j=0,i=0;j<=rows;j++)for(let k=0;k<=cols;k++,i++){
      const x=w*(k/cols-.5),z=d*(j/rows-.5),y=height(x,z);
      top.pos.setXYZ(i,x,y,z);
      paint(top.color,i,tint(x,z,y),.98+.16*rough(x,z)+.23*(seed(i+49)-.5));
    }
    top.commit();
    sides.forEach(({n,pos,color,commit},s)=>{
      for(let i=0;i<=n;i++){
        const u=i/n-.5,x=[u*w,w/2,-u*w,-w/2][s],z=[-d/2,u*d,d/2,-u*d][s];
        const h=height(x,z),soil=Math.min(h-base,humus);
        for(let j=0;j<=10;j++){
          const t=(j-1)/9,k=i+j*(n+1),bend=Math.sin(t*Math.PI)*.052*Math.sin(2*x+2*z+3*t);
          pos.setXYZ(k,x,j===0?h:mix(h-soil,base,t)+bend,z);
          paint(color,k,beds[j],.84+.22*seed(k+68)+.08*rough(x,z));
        }
      }
      commit();
    });
  };
}

// The opaque surface intersects the basin mesh. It cannot flood ground above its elevation.
export function water(parent:THREE.Object3D,w:number,d:number,x=0,z=0,round=false){
  const sheet=grid(50,34),mesh=add(parent,sheet.geometry,naturalMaterial(0xffffff,'water',{vertexColors:true,side:THREE.DoubleSide,roughness:.42}),x,0,z);
  for(let i=0;i<sheet.pos.count;i++){
    const u=i%51/50,v=Math.floor(i/51)/34;
    // A crater lake must stop at the rim, even where the outer slopes fall below lake level.
    const a=u-.5,b=v-.5;
    sheet.pos.setXYZ(i,a*w*(round?Math.sqrt(1-2*b*b):1),0,b*d*(round?Math.sqrt(1-2*a*a):1));
  }
  sheet.commit();
  return (level:number,ground:Height)=>{
    mesh.position.y=level;
    for(let i=0;i<sheet.pos.count;i++){
      const a=sheet.pos.getX(i)+x,b=sheet.pos.getZ(i)+z,depth=level-ground(a,b);
      paint(sheet.color,i,depth<.07?0x9ef9e2:depth<.21?0x38d4ca:depth<.44?0x13acbf:0x107da7,1+.1*rough(a,b));
    }
    sheet.color.needsUpdate=true;
  };
}

// Deterministic, batched vegetation. Both rendering paths see the same crowns, grass and stems.
type Plant='pine'|'tree'|'shrub'|'grass'|'stone';
export function grove(parent:THREE.Object3D){
  const pos:number[]=[],colors:number[]=[];
  function tri(a:number[],b:number[],c:number[],hex:number,light:number){
    pos.push(...a,...b,...c);
    const col=rgb(hex);
    for(let i=0;i<3;i++)colors.push(col.r*light,col.g*light,col.b*light);
  }
  function plant(x:number,y:number,z:number,s:number,type:Plant,i:number){
    const tint=seed(i+14),trunk=0x714021;
    function cone(px:number,h:number,pz:number,r:number,height:number,ink:number,n=6){
      const ring=Array.from({length:n},(_,k)=>{
        const v=6.283185*k/n+i,b=r*(.84+.26*seed(i+k));
        return [x+s*(px+Math.cos(v)*b),y+s*h,z+s*(pz+Math.sin(v)*b)];
      });
      const tip=[x+px*s,y+(h+height)*s,z+pz*s];
      for(let j=0;j<n;j++)tri(ring[j],tip,ring[(j+1)%n],ink,.76+.4*seed(47+i+j));
    }
    if(type==='grass'){
      for(let k=0;k<4;k++){
        const a=k*2.4+i,l=.52+seed(i+k+31)*.64,dx=s*.6*Math.cos(a),dz=s*.6*Math.sin(a);
        tri([x-.26*dz,y,z+.26*dx],[x+.26*dz,y,z-.26*dx],[x+dx,y+s*l,z+dz],tint>.5?0xd9c858:0x8fae42,.88+.24*seed(k+i));
      }
    }else if(type==='stone'){
      cone(0,-.23,0,.85,1,tint>.5?0x98968c:0x7b796c,5);
    }else if(type==='pine'){
      cone(0,-.1,0,.074,.78,trunk,4);
      cone(0,.17,0,.36,.49,0x124b42);
      cone(0,.37,0,.31,.48,0x1d6950);
      cone(0,.58,0,.225,.46,tint>.6?0x45944a:0x2d8362);
    }else{
      const low=type==='shrub';
      if(!low)cone(0,-.16,0,.073,.99,trunk,5);
      for(let j=0;j<3;j++){
        const a=i+j*2.1,px=.21*Math.sin(a),pz=.2*Math.cos(a),h=(low?.21:.55)+.085*j;
        const color=low?(tint>.5?0xa9b546:0x799637):tint>.61?0x73aa37:tint>.34?0x228253:0x498f3d;
        cone(px,h,pz,.34,.32,color);
        cone(px,h,pz,.34,-.24,0x245c38);
      }
    }
  }
  function finish(){
    if(!pos.length)return;
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.computeVertexNormals();
    add(parent,g,new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,flatShading:true}));
  }
  return {plant,finish};
}
export type Route=(u:number)=>THREE.Vector3;
export function trace(parent:THREE.Object3D,path:Route,ink:number,radius=.02,count=72){
  const curve=new THREE.CatmullRomCurve3(Array.from({length:count+1},(_,i)=>path(i/count)));
  return add(parent,new THREE.TubeGeometry(curve,count,radius,5),new THREE.MeshBasicMaterial({color:ink}));
}
export function tracker(parent:THREE.Object3D){
  const marker=new THREE.Group();parent.add(marker);
  add(marker,new THREE.SphereGeometry(.105,16,10),new THREE.MeshBasicMaterial({color:0xfff6a2}));
  const halo=add(marker,new THREE.TorusGeometry(.166,.025,6,30),new THREE.MeshBasicMaterial({color:0xf89d28}));
  halo.rotation.x=Math.PI*.45;
  return (p:THREE.Vector3)=>{marker.position.copy(p);return p;};
}
// Single buffer for moving streaks of rain, wind, light, dust or water.
export function streaks(parent:THREE.Object3D,n:number,ink:number,width=2){
  const position=new THREE.BufferAttribute(new Float32Array(n*6),3);
  const g=new THREE.BufferGeometry();g.setAttribute('position',position);
  const lines=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:ink,linewidth:width}));
  lines.frustumCulled=false;parent.add(lines);
  return (path:(i:number)=>[THREE.Vector3,THREE.Vector3]|null)=>{
    let k=0;
    for(let i=0;i<n;i++){
      const pair=path(i);if(!pair)continue;
      for(const point of pair)position.setXYZ(k++,point.x,point.y,point.z);
    }
    g.setDrawRange(0,k);position.needsUpdate=true;
  };
}
export function arrow(parent:THREE.Object3D,from:THREE.Vector3,to:THREE.Vector3,ink=0xffce55){
  const axis=to.clone().sub(from),len=axis.length();
  const group=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:ink});
  group.position.copy(from);group.quaternion.setFromUnitVectors(V(0,1,0),axis.normalize());
  add(group,new THREE.CylinderGeometry(.039,.039,len-.25,10),m,0,(len-.25)/2,0);
  add(group,new THREE.ConeGeometry(.14,.32,10),m,0,len-.16,0);parent.add(group);return group;
}
