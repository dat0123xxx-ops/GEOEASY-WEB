import * as THREE from 'three';
import {cloudPuffs,halo,atmosphereRim} from '../modelMotion/cinematicMaterials';
import {createGlobeGeometry} from '../earthSystems3d/geometry';
import {add,arrow,blue,clamp,ease,gold,grove,mix,pin,relief,rough,seed,streaks,trace,tracker,V,water,type World} from './land';
import {stageAt} from './guide';
import type {CaseId} from './navigation';

const {abs,sin,cos,PI}=Math;
// Match the four stops to the latitude and relief shown in the guidance.
export function latitudeAt(t:number,south=false){
  const degrees=t<.23?0:t<.5?mix(0,23.44,(t-.23)/.27):
    t<.795?mix(23.44,66.56,(t-.5)/.295):mix(66.56,85,(t-.795)/.205);
  return Math.round(degrees)*(south?-1:1)||0;
}
export const parallelAt=(t:number)=>t<.23?mix(-3.42,-2.73,t/.23):
  t<.5?mix(-2.73,-1.26,(t-.23)/.27):t<.795?mix(-1.26,1.26,(t-.5)/.295):mix(1.26,3.45,(t-.795)/.205);
function globe(scene:THREE.Scene):World{
  const r=2.65,cx=1.35;
  const earth=add(scene,createGlobeGeometry(r),new THREE.MeshBasicMaterial({color:0x2069a2}),cx,0,0);
  earth.rotation.y=-.87;
  earth.add(atmosphereRim(r));halo(earth,r);
  const sun=add(scene,new THREE.SphereGeometry(.75,32,20),new THREE.MeshBasicMaterial({color:0xffce56}),-4.01,0,0);
  halo(sun,.75,true);
  const rayEnd=(a:number)=>V(cx-r*cos(a),r*sin(a),0);
  const ray=(lat:number,u:number)=>rayEnd(lat).lerp(V(-2.96,r*sin(lat),0),1-u);
  for(let i=-3;i<=3;i++){
    const a=i*25*PI/180;
    arrow(scene,ray(a,0),ray(a,1),i===0?0xffcf54:0xffe2a2);
  }
  // Latitude circles share the Earth's axis. Tropics and polar circles are guides only.
  function circle(hex:number,width:number){
    const hoop=add(scene,new THREE.TorusGeometry(1,width,6,120),new THREE.MeshBasicMaterial({color:hex}),cx,0,0);
    hoop.rotation.x=PI/2;return hoop;
  }
  for(const lat of [-66.56,-23.44,0,23.44,66.56]){
    const angle=lat*PI/180,ring=circle(lat===0?0xfff5bd:abs(lat)<40?0xffb376:0x88edff,.006);
    ring.scale.set((r+.024)*cos(angle),(r+.024)*cos(angle),r);ring.position.y=r*sin(angle);
  }
  const ring=circle(0xffc645,.018),marker=tracker(scene);
  const beam=streaks(scene,35,0xfffae5);
  return {scene,earth,size:[4.87,2.84,1],center:0,pitch:.094,yaw:.08,frame(t,south){
    const lat=latitudeAt(t,south),a=lat*PI/180;
    const radius=(r+.048)*cos(a);
    ring.position.y=r*sin(a);ring.scale.set(radius,radius,r);
    const spot=marker(V(cx,r*sin(a),radius));
    beam(i=>{
      const angle=((i%7)-3)*25*PI/180,u=(t*11+Math.floor(i/7)/5)%1;
      return [ray(angle,u),ray(angle,Math.min(1,u+.066))];
    });
    return [
      pin(V(-4,.73,0),'Mặt Trời',gold),
      pin(spot,lat===0?'Xích đạo':abs(lat)+'°'+(south?'N':'B'),gold,south),
      pin(rayEnd((south?1:-1)*PI*.39),'Tia chiếu xiên',blue,!south),
    ];
  }};
}

export const coastalHeight=(x:number,z:number)=>.22+.2*rough(x,z)*Math.min(1,abs(z)/1.1)
  -.87*ease(abs(x)+.12*sin(3*z),3.48,4.03);
export const mountain=(x:number,z:number)=>{
  const d=Math.hypot((x-.82)*.82,(z+.46)*1.26);
  const skirt=clamp(1-d/4.26);
  return .08+3.7*skirt**1.36+(.09+.19*skirt)*rough(x,z)
    +.85*Math.exp(-((x+1.72)**2+(z+1.64)**2)*.88);
};
export const summitPath=(u:number)=>{
  const x=mix(-4.24,.82,u),z=mix(1.1,-.46,u)+.19*sin(2*PI*u);
  return V(x,mountain(x,z)+.115,z);
};
function landscape(scene:THREE.Scene,high:boolean):World{
  const ground=high?mountain:coastalHeight;
  const sculpt=relief(scene);
  sculpt(ground,(x,z,y)=>{
    if(high){
      const band=y+.105*rough(x*2,z);
      return band>2.84?0xf5fafb:band>2.38?0x94a4a6:band>1.78?0x9eaf57:band>.88?0x40815c:0x81b745;
    }
    const b=abs(x)+.26*rough(x,z);
    return y<.05?0xefd48b:b<1.29?0xe6ac5c:b<2.15?0xb9b753:b<2.6?0x8cb83e:0x48a458;
  });
  const forest=grove(scene);
  for(let i=0;i<590;i++){
    const x=9.76*seed(31+i*3)-4.88,z=5.93*seed(i*3+32)-2.965,y=ground(x,z),k=seed(33+i*3);
    if(high){
      if(Math.abs(z-(1.1-(x+4.24)*.307))<.43&&x<1.12)continue;
      if(y>2.91)continue;
      const type=y<.88?'tree':y<1.8?'pine':y<2.37?'grass':'stone';
      const size=y<1.8?.21+k*.31:.085+k*.115;
      forest.plant(x,y-.017,z,size,type,i);
    }else if(y>.072&&Math.abs(z)>.24){
      const b=abs(x);
      if(k>.24+.77*b/3.6)continue;
      const type=b<1.2?'shrub':b<2.16?'grass':b<2.73?'shrub':'tree';
      forest.plant(x,y-.02,z,(b<2.2?.095:.26)*(1+.9*seed(101+i)),type,i);
    }
  }
  forest.finish();
  const path=high?summitPath:(u:number)=>V(parallelAt(u),.33,0);
  trace(scene,path,0x4b3725,.052);trace(scene,u=>path(u).add(V(0,.035,0)),0xffdc63,.035);
  const marker=tracker(scene),wind=streaks(scene,38,0xf2ffff);
  if(!high)water(scene,10,6.1)(.01,ground);
  const sky=high?[]:[-1,1].map(side=>{
    const cloud=cloudPuffs(true,.56);scene.add(cloud);return {side,cloud};
  });
  return {scene,size:[5,high?2.92:1.65,3.05],center:high?1.32:.17,pitch:high?.46:.56,yaw:high?-.26:.14,frame(t){
    const step=stageAt(t),bounds=[0,.23,.5,.795,1],points=[0,.37,.55,.801,1];
    const u=(t-bounds[step])/(bounds[step+1]-bounds[step]);
    const dot=marker(path(high?mix(points[step],points[step+1],u):t));
    if(high)return [
      pin(path(.045),'Chân núi',blue,true),pin(path(.99),'Đỉnh núi',blue),
      pin(dot,dot.y<.99?'Lá rộng':dot.y<1.89?'Lá kim':dot.y<2.5?'Cỏ núi cao':dot.y<2.95?'Đá trơ':'Băng tuyết',gold,step>=2),
    ].filter((_,i)=>i===2||i===0&&step!==0||i===1&&step!==3);
    for(const {side,cloud} of sky)cloud.position.set(side*(4.08-.4*sin(t*PI*4)),1.56+.1*sin(t*PI*6),-.88);
    wind(i=>{
      const side=i%2?1:-1,u=(seed(i+18)+t*6)%1;
      const air=(k:number)=>V(side*(4.86-2.49*k),.74+.56*seed(i)+.105*sin(k*6+i),-1.97+3.94*seed(i+27));
      return [air(u),air(u+.071)];
    });
    return [pin(V(-4.2,.02,.25),'Biển phía tây'),pin(V(4.3,.02,.25),'Biển phía đông'),
      pin(dot,abs(dot.x)<1.28?'Nội địa khô':abs(dot.x)<2.16?'Đồng cỏ':abs(dot.x)<2.73?'Cây bụi':'Ven biển',gold,true)];
  }};
}
export function zones(scene:THREE.Scene,id:CaseId){
  return id==='latitude'?globe(scene):landscape(scene,id==='height');
}
