import * as THREE from 'three';
import {naturalMaterial} from '../modelMotion/cinematicMaterials';
import {add,arrow,bell,blue,box,clamp,ease,gold,grid,grove,mix,paint,pin,relief,rough,seed,streaks,V,water,type Height,type World} from './land';
import {stageAt} from './guide';
import type {CaseId} from './navigation';
const {abs,cos,hypot,sin}=Math;
const river=(x:number)=>.34*sin(x*1.36);
const volcanoR=(x:number,z:number)=>hypot(x,z)*(1+.045*rough(x,z));
const basinR=(x:number,z:number)=>hypot(x*.55,z*.97);
const axes=(x:number,z:number)=>hypot((x+.33)*.56,(z-.22*sin(x))*.98);
export function basin(id:CaseId,t:number){
  const opened=ease(t,.18,.485),fill=ease(t,id==='glacier'?.65:.48,.93);
  let ground:Height,level:number;
  if(id==='volcano'){
    ground=(x,z)=>{
      const r=volcanoR(x,z);
      const cone=.13+Math.max(0,3.12-.83*r)+.097*rough(x,z);
      const crater=.56+.7*(r/1.65)**3+.09*rough(x,z);
      return mix(cone,crater,opened*(1-ease(r,1.38,1.7)));
    };
    level=mix(.39,1.46,fill);
  }else if(id==='glacier'){
    ground=(x,z)=>{
      const v=axes(x,z),sides=Math.max(0,abs(z-.18*sin(x))-.76);
      return .42-.067*x+.48*sides**1.4+.34*bell((x+4.25)/1.1)
        +(.07+.15*clamp(sides))*rough(x,z)-1.27*opened*(1-ease(v,.3,1.58));
    };
    level=mix(-1.04,.135,fill);
  }else if(id==='dam'){
    ground=(x,z)=>{
      const r=abs(z-river(x));
      const gorge=.74*bell((x-2.18)/.88)*ease(r,0,1.05)*(1-ease(r,1.52,2.9));
      return -.344-.023*x+.72*r+gorge+.105*rough(x,z)*clamp(r)+.91*bell((x+4.93)/.61)*clamp(r*1.25);
    };
    level=mix(.006,1.13,fill);
  }else{
    ground=(x,z)=>{
      const v=basinR(x,z)+.048*rough(x,z);
      const slope=.58+.09*rough(x,z)+.16*cos(x*1.32+z)+.29*bell((abs(z)-2.18)/.63);
      return slope-1.55*opened*(1-ease(v,1.34,1.57));
    };
    level=mix(-1.32,.222,fill);
  }
  return {ground,level,opened,fill};
}

function tongue(scene:THREE.Scene){
  const ice=grid(32,18);
  const sheet=add(scene,ice.geometry,naturalMaterial(0xffffff,'rock',{vertexColors:true,side:THREE.DoubleSide}));
  const veins=streaks(scene,32,0xf5ffff);
  return (t:number,ground:Height)=>{
    const rest=1-ease(t,.46,.701);
    sheet.visible=rest>0;
    const point=(u:number,v:number)=>{
      const x=mix(-4.98,mix(-1.5,2.03,ease(t,0,.32)),u*rest);
      const z=(v*2-1)*(.9+.12*cos(x*2.6))*Math.sqrt(clamp(1-u**8));
      const y=mix(ground(x,z),1.025-.075*x+.16*rough(x,z),clamp((1-u**14)*sin(v*Math.PI)**.39));
      return V(x,y+.017,z);
    };
    if(sheet.visible){
      for(let k=0;k<ice.pos.count;k++){
        const p=point(k%33/32,Math.floor(k/33)/18);
        ice.pos.setXYZ(k,p.x,p.y,p.z);paint(ice.color,k,k%33%5===0?0x7bc8e9:0xd7fbff,.93+.15*seed(k));
      }
      ice.commit();
    }
    veins(i=>{
      if(!sheet.visible)return null;
      const u=(seed(i+9)+t*2.5)%1,v=.15+.69*seed(i+5);
      return [point(u,v).add(V(0,.04,0)),point(Math.min(1,u+.06),v).add(V(0,.04,0))];
    });
    return point(.83,.5);
  };
}

export function basins(scene:THREE.Scene,id:CaseId):World{
  const tectonic=id==='tectonic',volcano=id==='volcano',dam=id==='dam',glacier=id==='glacier';
  const reliefMesh=relief(scene,10,6.1,-1.69);
  const lake=volcano?water(scene,3.4,3.4,0,0,true):dam?water(scene,7.16,6.09,-1.42):water(scene,7.4,4);
  const channel=dam?water(scene,10,2.12):null;
  const ice=glacier?tongue(scene):null;
  const flow=streaks(scene,42,0xf6ffff),rain=streaks(scene,52,0xc7fcff);
  const blast=streaks(scene,57,0xff962d,3);
  const pull=tectonic?[-1,1].map(s=>arrow(scene,V(s*2.33,1.45,.19),V(s*4.38,1.45,.19))):[];
  const wall=new THREE.Group();
  if(dam){
    scene.add(wall);wall.position.set(2.18,-.47,river(2.18));
    box(wall,0,.91,0,.32,1.82,2.94,0x99a8af);
    box(wall,0,1.82,0,.49,.1,3.05,0xdaded5);
    for(let i=-2;i<=2;i++)box(wall,.12,.86,i*.45,.36,1.78,.09,0x656d78);
    for(let i=-1;i<=1;i++)box(wall,.244,.52,i*.32,.145,.36,.18,0x153c50);
  }
  const future=basin(id,1),start=basin(id,0),trees=grove(scene);
  for(let i=0;i<246;i++){
    const x=9.8*(seed(i*3)-.5),z=5.91*(seed(i*3+1)-.5),h=future.ground(x,z);
    if((!volcano&&h<future.level+.06)||abs(h-start.ground(x,z))>.005||dam&&abs(x-2.18)<.38)continue;
    if(volcano&&volcanoR(x,z)<2.55||glacier&&(abs(z)<1.36||abs(z)>2.72))continue;
    const k=seed(i*3+2),type=glacier&&h>1.72||k<.165?'stone':glacier||dam?'pine':'tree';
    trees.plant(x,h-.045,z,type==='stone'?.11+k*.2:volcano?.17+.25*k:.245+.38*k,type,i);
  }
  trees.finish();
  let last=-1;
  return {scene,size:[5,volcano?2.68:2,3.05],center:volcano?.69:.13,yaw:dam?.22:.24,pitch:volcano?.71:dam?.975:.825,frame(t){
    const step=stageAt(t),state=basin(id,t),{ground,level,opened,fill}=state;
    const tick=Math.round(t*115);
    if(last!==tick){
      last=tick;
      reliefMesh(ground,(x,z,h)=>{
        if(volcano)return volcanoR(x,z)<2.24?(h<1.6?0x95583e:0x705552):h<.62?0x6d9c4a:0xa38e64;
        if(glacier)return h>1.98?0xeaf6f6:h>1.4?0x94a4a2:h<.25?0x93a798:0x81985c;
        if(tectonic&&h<.42&&basinR(x,z)<1.6)return h<-.45?0x9d805c:0xb38e6a;
        if(dam&&h<1.18&&x<2.18)return h<.13?0xb7946c:0xb0b44d;
        return rough(x,z)>.23?0x8fbc4d:0x629849;
      },glacier?.045:.17);
      channel?.(.001,ground);
      lake(level,ground);
    }
    const head=ice?.(t,ground);
    wall.scale.y=Math.max(.001,opened);wall.visible=opened>0;
    for(const a of pull){a.visible=t<.505;a.position.x=Math.sign(a.position.x)*(2.21+opened*.47);}
    rain(i=>{
      if(fill<=.01||fill>.93||dam)return null;
      const x=(seed(i*3+20)-.5)*(volcano?2.3:4.33),z=(seed(i+90)-.5)*1.88;
      const y=Math.max(ground(x,z),level)+((seed(i+4)+t*16)%1)*2.08;
      return [V(x,y,z),V(x+.038,y+.184,z)];
    });
    blast(i=>{
      if(!volcano||t>.282)return null;
      const u=(t*8+seed(i))%1,a=i*2.4;
      const puff=(v:number)=>V(1.9*v*cos(a),ground(0,0)+4.78*v*(1-v)-.42*v,1.9*v*sin(a));
      return [puff(u),puff(u+.043)];
    });
    flow(i=>{
      if(dam){
        const x=(seed(i)+t*1.53)%1*9.85-4.99;
        const z=river(x)+(seed(i+8)-.5)*(x<1.67?.25+fill*1.8:.26);
        if(abs(x-2.18)<.33)return null;
        const y=x<2.18?level+.022:.019;
        if(ground(x,z)>y-.02)return null;
        return [V(x,y,z),V(x+.14,y,z+.027*cos(x*1.36))];
      }
      if(!fill)return null;
      const x=(seed(i+1)-.5)*(volcano?2.6:4.8)+.08*sin(33*t+i),z=(seed(i+8)-.5)*2.34;
      if(level<ground(x,z)+.08)return null;
      return [V(x,level+.015,z),V(x+.115,level+.015,z)];
    });
    const center=V(0,Math.max(ground(0,0),level)+.05,0);
    if(tectonic)return [
      pin(V(-2.45,ground(-2.45,1)+.04,1),step===0?'Khối đá':'Đứt gãy',gold,true),
      pin(center,['Kéo giãn','Khối sụt','Nước tích lại','Hồ kiến tạo'][step])];
    if(volcano)return [
      pin(V(1.67,ground(1.67,0),0),step===0?'Sườn núi':'Vành núi',gold,true),
      pin(center,['Miệng phun','Lòng chảo','Nước mưa','Hồ núi lửa'][step])];
    if(glacier)return [
      t<.69?pin(head!,'Sông băng'):pin(V(1.66,ground(1.66,-2.14),-2.14),'Sườn thung lũng'),
      pin(t<.64?V(.45,ground(.45,1.23),1.23):center,
        step<2?'Nền đá':step===2?'Hố trũng':'Hồ băng hà',gold,true)];
    return [pin(V(-1.5,level+.03,river(-1.5)),step===3?'Hồ chứa':'Thượng lưu'),
      ...(opened>0?[pin(V(2.18,-.46+1.85*opened,river(2.18)),'Đập',gold)]:[]),
      pin(V(3.8,.04,river(3.8)),'Hạ lưu',blue,true)];
  }};
}
