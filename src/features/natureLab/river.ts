import * as THREE from 'three';
import {blue,clamp,ease,gold,grove,mix,pin,relief,rough,seed,streaks,V,water,type World} from './land';
import {stageAt} from './guide';
const level=.05;
const trunkZ=(x:number)=>1.65+.43*Math.sin(x*1.15)*ease(Math.abs(x),1.32,3);
export function meander(t:number){
  const neck=1.37-.932*ease(t,.025,.515);
  const shortcut=ease(t,.49,.61);
  const plug=ease(t,.645,.867);
  function route(q:number){
    // Symmetric halves of a meander. Truncate both ends when sand plugs form.
    const u=clamp(q),s=u<.5?-1:1,v=Math.abs(2*u-1)*(1-.116*plug),a=v*Math.PI;
    const x=s*(2.12*Math.sin(a)*(1-ease(v,.52,1))+neck*v*v*(3-2*v));
    const z=-.73-1.46*Math.cos(a)+.22*v**8;
    return V(x,level+.014,z);
  }
  const bank=(s:number,k:number)=>{
    const u=clamp(k),x=neck+(5-neck)*u**1.61;
    return V(s*x,level+.014,mix(trunkZ(s*x),.95,(1-clamp(u/.34))**2));
  };
  return {neck,shortcut,plug,route,bank};
}
export function river(scene:THREE.Scene):World{
  const cols=120,rows=80;
  const land=relief(scene,10,6.1,-1,cols,rows);
  const pool=water(scene,10,6.1);
  const plants=grove(scene);
  for(let i=0;i<145;i++){
    const x=9.55*(seed(i*3)-.5),z=5.87*(seed(i*3+1)-.5);
    if(Math.abs(x)<1.05&&z> -1.62&&z< -.32){
      plants.plant(x,.142,z,.11+.24*seed(i+9),i%2?'grass':'shrub',i);
      continue;
    }
    if(Math.abs(x)<3.32||z>.32&&z<2.55)continue;
    plants.plant(x,.096,z,.24+.46*seed(i*3+2),i%3?'tree':'shrub',i);
  }
  plants.finish();
  const flow=streaks(scene,62,0xe4ffff,2.4),sand=streaks(scene,12,0xffde7a,2);
  let last=-1;
  const field=new Float32Array((cols+1)*(rows+1));
  const ground=(x:number,z:number)=>{
    const i=Math.round(cols*(x/10+.5)),j=Math.round(rows*(z/6.1+.5));
    return .169+.034*rough(x,z)-.34*clamp(1-field[i+j*(cols+1)]);
  };
  // Rasterise a narrow distance field at the mesh vertices, not at screen resolution.
  function hollow(p:THREE.Vector3,radius:number){
    const a=cols*(p.x/10+.5),b=rows*(p.z/6.1+.5);
    for(let j=Math.max(0,Math.floor(b)-6);j<=Math.min(rows,b+6);j++){
      for(let i=Math.max(0,Math.floor(a)-6);i<=Math.min(cols,a+6);i++){
        const index=i+(cols+1)*j;
        field[index]=Math.min(field[index],(((a-i)*10/cols)**2+((b-j)*6.1/rows)**2)/(radius*radius));
      }
    }
  }
  return {scene,size:[5,1,3.05],center:-.16,pitch:1.026,yaw:.07,frame(t){
    const state=meander(t),{route,bank,neck,shortcut,plug}=state,step=stageAt(t);
    const tick=Math.round(t*135);
    if(last!==tick){
      last=tick;field.fill(5);
      for(let i=0;i<=260;i++){
        const u=i/260;
        hollow(route(u),.37-.075*plug);
        if(i<=125){
          for(const s of [-1,1]){
            // Leave a sediment bar between the cut-off loop and the straight channel.
            const r=.358*(1-plug*(1-ease(i/125,.24,.34)));
            if(r>.02)hollow(bank(s,i/125),r);
          }
          if(shortcut>0){
            const x=(i/125-.5)*3.4;
            hollow(V(x,0,trunkZ(x)),.366*shortcut);
          }
        }
      }
      land(ground,(x,z,y)=>{
        if(y<.11)return 0xe0bb79;
        if(y<.132||Math.abs(Math.abs(x)-.58)<.425&&z>.83&&z<1.39&&plug>.56)return 0xffda84;
        return rough(x*1.2,z)>.14?0x93bf53:0x77ac4e;
      });
      pool(level,ground);
    }
    const current=(u:number)=>{
      if(shortcut>.56){
        const x=mix(-5,5,u);return V(x,level+.017,trunkZ(x));
      }
      if(u<.24)return bank(-1,1-u/.24);
      if(u>.76)return bank(1,(u-.76)/.24);
      return route((u-.24)/.52);
    };
    flow(i=>{
      const u=(t*3.6+seed(i+31))%1,drift=.25*(seed(i+3)-.5);
      const waves=(q:number)=>{
        const v=clamp(q);
        if(i>39&&shortcut>.56){
          const p=route((i-40+.26*Math.sin(t*16+i))/23);
          return p.add(V((v-u)*12,0,drift));
        }
        return current(v).add(V(drift*.54,0,drift));
      };
      return [waves(u),waves(u+.009)];
    });
    sand(i=>{
      if(plug===0)return null;
      const s=i%2?1:-1,p=V(s*(neck+.35*seed(i)),.162,1.04+.12*seed(i+5));
      return [p,p.clone().add(V(.06,0,.03))];
    });
    if(step===0)return [pin(V(-1.15,.17,-2.38),'Bờ lõm',gold),pin(V(.1,.17,-1.91),'Bờ lồi'),pin(bank(1,.68),'Dòng sông',blue,true)];
    if(step===1)return [pin(route(.51),'Khúc uốn'),pin(V(0,.18,.92),'Cổ khúc uốn',gold,true)];
    if(step===2)return [pin(route(.49),'Lòng sông cũ'),pin(V(0,.15,trunkZ(0)),shortcut>.5?'Dòng mới':'Đang cắt cổ',gold,true)];
    return [pin(route(.53),'Hồ móng ngựa'),pin(V(-.56,.18,1.11),'Bãi bồi',gold,true),pin(V(2.7,.08,trunkZ(2.7)),'Dòng chính',blue,true)];
  }};
}
