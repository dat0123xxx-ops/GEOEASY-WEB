import * as THREE from 'three';
import {add,blue,clamp,ease,gold,green,grove,mix,pin,relief,rough,seed,streaks,V,type World} from './land';
import type {CaseId} from './navigation';

export function landState(t:number,protect:boolean,short:boolean){
  const stress=ease(t,.125,.646),rain=short?ease(t,.505,.846):0;
  const exposure=ease(t,.18,.615)*(protect?.22:.91);
  // Soil loss is cumulative even if seasonal colour and leaf cover return.
  const loss=ease(t,.36,.88)*(protect?.09:.85)*(short?.44:1);
  return {
    moisture:clamp(1-stress*(protect?.68:.94)+rain*(protect?.64:.63)),
    cover:clamp(1-exposure+rain*(protect?.165:.446)),
    topsoil:.445-.39*loss,
    wind:clamp((1-rain*.81)*ease(t,.305,.59)*(protect?.074:1)),
    loss,
  };
}
export const dryGround=(x:number,z:number,loss:number)=>.22+.105*rough(x,z)+.12*Math.sin(.89*x-.5*z)-loss*(.39+.07*rough(x*1.8,z*1.8));

// The same flock starts on each pasture. In the rotation example it moves off the plot to rest it.
function grazing(parent:THREE.Group,width:number,protect:boolean){
  const shape=new THREE.SphereGeometry(1,10,7);
  const wool=new THREE.MeshStandardMaterial({color:0xfff4d8,flatShading:true});
  const dark=new THREE.MeshStandardMaterial({color:0x463325,flatShading:true});
  const sheep=Array.from({length:4},(_,i)=>{
    const body=new THREE.Group(),neck=new THREE.Group(),sign=i%2?1:-1;
    parent.add(body);
    body.rotation.y=sign===1?0:Math.PI;
    add(body,shape,wool,0,.241,0).scale.set(.207,.127,.122);
    add(body,shape,wool,-.192,.242,0).scale.set(.047,.077,.051);
    neck.position.set(.16,.243,0);body.add(neck);
    add(neck,shape,dark,.075,-.008,0).scale.set(.116,.085,.078);
    add(neck,shape,wool,.062,.044,0).scale.set(.089,.066,.087);
    for(const s of [-1,1])add(neck,shape,dark,.047,.013,.078*s).scale.set(.045,.022,.067);
    const legs=[-1,1].flatMap(a=>[-1,1].map(b=>{
      const leg=new THREE.Group();leg.position.set(a*.122,.178,b*.067);body.add(leg);
      add(leg,shape,dark,0,-.088,0).scale.set(.024,.107,.021);
      return {leg,phase:a*b};
    }));
    const z=[2.25,.76,-.77,-2.22][i],start=[.15,-.23,.215,-.14][i]*width;
    return (t:number,loss:number)=>{
      const distance=t*(width*.27)+(protect?ease(t,.23,.53)*width*.94:0);
      const x=start+distance*sign;
      body.visible=Math.abs(x)<width*.5-.29;
      if(!body.visible)return;
      body.position.set(x,dryGround(x,z,loss),z);
      const stride=distance*20+i;
      body.rotation.z=sign*Math.atan((dryGround(x+.12,z,loss)-dryGround(x-.12,z,loss))/.24);
      neck.rotation.z=-.695+.46*Math.sin(i+17*t)+.06*Math.sin(stride);
      for(const {leg,phase} of legs)leg.rotation.z=phase*.26*Math.sin(stride);
    };
  });
  return (t:number,loss:number)=>sheep.forEach(move=>move(t,loss));
}

function plot(scene:THREE.Scene,protect:boolean,side:number){
  const scenePart=new THREE.Group(),w=side?4.83:10;
  scenePart.position.x=side*2.6;scene.add(scenePart);
  const land=relief(scenePart,w,6,-1.44,side?41:82,50);
  const flock=grazing(scenePart,w,protect);
  const groups:THREE.Group[]=[],n=18;
  for(let j=0;j<n;j++){
    const group=new THREE.Group(),plants=grove(group);groups.push(group);scenePart.add(group);
    for(let i=0;i<(side?19:38);i++){
      const k=j*143+i;
      const x=(w-.51)*(seed(k*3+17)-.5),z=5.69*(seed(k*3+18)-.5);
      if(i<4&&Math.abs(Math.abs(z)%1.5-.75)<.32)continue;
      const h=dryGround(x,z,0),size=seed(k*3+19);
      plants.plant(x,h-.025,z,i<1?.52+.51*size:i<4?.23+.27*size:.12+.22*size,
        i<1?'tree':i<4?'shrub':'grass',k);
    }
    plants.finish();
  }
  // Low, contour-following barriers retain runoff and sediment on the protected plot.
  const strips=new THREE.Group(),stones=grove(strips);scenePart.add(strips);
  for(let i=0;i<3;i++)for(let j=0;j<(side?24:50);j++){
    const x=(j/(side?23:49)-.5)*(w-.5),z=i*1.55-1.44+.25*Math.sin(1.6*x);
    stones.plant(x,dryGround(x,z,0)-.008,z,.122+seed(i*55+j)*.062,'stone',i*55+j);
  }
  stones.finish();
  const sand=streaks(scenePart,113,0xffd88a),rain=streaks(scenePart,46,0xbffaff);
  const cracks=streaks(scenePart,130,0x713d1f,1.3);
  const center=scenePart.position.x;
  // Each arrow of dust is short and skims the soil before sinking.
  let prev='';
  function frame(t:number,short:boolean){
    const model=landState(t,protect,short);
    const {moisture,cover,topsoil,loss,wind}=model;
    const ground=(x:number,z:number)=>dryGround(x,z,loss);
    flock(t,loss);
    const key=Math.round(t*85)+'-'+short;
    if(prev!==key){
      prev=key;
      land(ground,(x,z)=>{
        const patch=rough(x*.75,z*.94)+.37*rough(x*2.3,z*2.3);
        const value=cover*.58+moisture*.42+.27*patch;
        return value>.98?0x6a9e4c:value>.85?0x8cae46:value>.72?0xadb74f:value>.54?0xb2a653:value>.36?0xc8984e:value>.15?0xd89b54:0xedae67;
      },topsoil);
      groups.forEach((g,j)=>{
        g.visible=j+.54<n*cover;g.position.y=-loss*.39;
        const mat=(g.children[0] as THREE.Mesh<THREE.BufferGeometry,THREE.MeshStandardMaterial>).material;
        mat.color.setRGB(1,mix(.61,1,moisture),mix(.48,1,moisture));
      });
      strips.visible=protect&&t>.195;strips.position.y=-loss*.39;
    }
    sand(i=>{
      if(seed(i*4+22)>wind)return null;
      const u=(seed(i+19)+t*(6+2*seed(i*2)))%1;
      const x=mix(-w*.5,w*.5-.29,u),z=(seed(i*6)-.5)*5.75;
      const y=ground(x,z)+.08+(.12+.75*seed(i+4))*Math.sin(u*Math.PI);
      return [V(x,y,z),V(x+.1+.18*seed(i+15),y+.057*Math.cos(u*Math.PI),z+.03)];
    });
    rain(i=>{
      if(!short||t<.502||t>.78)return null;
      const x=(w-.3)*(seed(i*4+1)-.5),z=(seed(i*4)-.5)*5.64;
      const y=ground(x,z)+2.06*(1-((seed(i)+t*28)%1));
      return [V(x,y,z),V(x+.06,y+.18,z)];
    });
    cracks(i=>{
      if(i/130>loss*(1-.6*moisture))return null;
      const k=Math.floor(i/3),x=(seed(k+4)-.5)*(w-.55),z=(seed(k+81)-.5)*5.48;
      const a=i*2.09,d=.14+.17*seed(i),b=x+Math.sin(a)*d,c=z+Math.cos(a)*d;
      return [V(x,ground(x,z)+.016,z),V(b,ground(b,c)+.016,c)];
    });
    return [
      pin(V(center,ground(0,-1.19)+.16,-1.19),protect?'Bảo vệ đất':'Chăn thả quá mức',protect?green:gold),
      pin(V(center,ground(0,3)-topsoil*.5,3),t<.32?'Đất mặt':loss>.6?'Mất đất mặt':loss>.18?'Đất mặt mỏng':'Còn đất mặt',protect?blue:gold,true),
    ];
  }
  return frame;
}
export function drylands(scene:THREE.Scene,id:CaseId):World{
  const plots=id==='compare'?[plot(scene,false,-1),plot(scene,true,1)]:[plot(scene,id==='protect',0)];
  return {scene,size:[5.03,1.56,3],center:0,yaw:.125,pitch:.508,
    frame:(t,short)=>plots.flatMap(render=>render(t,short))};
}
