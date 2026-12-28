import {along,edge,face,fissureT,join,material,mouth,noise,pins,river,slope,type Camera,type Point,type XY} from './geometry';
import {clamp,ease,mix,outcome,progress,span,stageAt,startErosion,type Experiment} from './model';
import {dot,line,poly,steps,type Pen} from './landscape';

function current(c:Pen,cam:Camera,t:number,e:Experiment){
  const {project:p,s}=cam;
  // Drift on separate lanes within the moving water. The initial stretch is
  // occluded by the bluff, so the animated highlights start at its foot.
  for(let i=0;i<108;i++){
    const phase=(noise(i*3)+t*(.74+noise(i*3+1)*.4)*(e.flow==='strong'?4.15:2.97))%1;
    const u=phase*(1.33-.33*phase);
    const x=mix(join,edge-.11,u);
    const lane=.95*(2*noise(i*3+2)-1);
    const a=p(river(x,lane)),b=p(river(Math.min(edge,x+.043+.14*noise(i+4)),lane));
    c.globalAlpha=clamp((1-phase)*9)*clamp(phase*26);
    line(c,[a,b],i%3?'#defffac5':'#005e84a6',Math.max(.85,.02*s));
  }
  c.globalAlpha=1;
  for(let i=0;i<17;i++){
    const u=(t*2+noise(i+3))%1;
    const [x,y]=p([mix(mouth+.17,edge-.19,noise(i)),.018,(noise(132+i)-.5)*4.23]);
    const d=.16*s*u;
    line(c,[[x-d,y],[x,y+.022*s*Math.sin(u*7)],[x+d,y]],'rgba(221,255,255,'+(1-u)*.69+')',1.4);
  }
}

function weathering(c:Pen,cam:Camera,t:number){
  const {s,project:p}=cam;
  const a=progress(t);
  const flat=(q:number,v:number)=>p(face(q,v));
  const crack=steps(31,(u,i)=>flat(mix(.01,.69,u),.058*Math.sin(18*u)+.093*(noise(i)-.5)));
  const len=2+Math.round(30*a.fracture);
  line(c,crack.slice(0,len),'#ffe599',.018*s+.071*s*a.fracture);
  line(c,crack.slice(0,len),'#41272a',.012*s+.048*s*a.fracture);
  for(let j=0;j<4;j++){
    const k=j*5+3;
    if(len<=k)continue;
    const b=span(len,k,k+9),v=(j%2?-1:1)*b;
    line(c,[crack[k],flat(k*.022+b*.09,.14*v),flat(k*.022+b*.087,.29*v),flat(k*.022+b*.178,.44*v)],'#562929',.022*s*b+.6);
  }
  const water=ease(span(t,.213,.278))*(1-ease(span(t,.403,.552)));
  // Rain and the widening rill remove material only after the crack has opened.
  if(a.loss>0||water>0){
    const channel=steps(33,u=>p(slope(u*ease(span(t,.212,.31)))));
    line(c,channel,'#f4b672',(.06+.147*a.loss)*s);
    line(c,channel,'#723b30',(.02+.135*a.loss)*s);
    line(c,channel,'#482634',(.018+.072*a.loss)*s);
    if(water>0){
      c.save();c.globalAlpha=water;
      line(c,[flat(0,.03),...crack.slice(0,17),...channel],'#74e6f8',.079*s);
      for(let i=0;i<6;i++){
        const q=((t*24+i/6)%1)*ease(span(t,.212,.31));
        line(c,[p(slope(Math.max(0,q-.066))),p(slope(q))],'#ffffff',.035*s);
      }
      if(!cam.map){
        for(let i=0;i<65;i++){
          const q=(noise(i*3)+t*32)%1;
          const pt=face(.12+noise(i*3+1)*.67,(noise(i*3+2)-.5)*1.73);
          const [x,y]=p(pt);
          const u=x+q*s*.22,v=y-s*q*1.34;
          line(c,[[u,v],[u+.02*s,v-.14*s]],'#e2fbffb5',1.4);
        }
      }else{
        for(let i=0;i<13;i++){
          const [x,y]=flat(noise(11*i)*.81,(noise(i+3)-.5)*1.6),r=s*((t*11+noise(i))%1)*.14;
          c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.strokeStyle='#cbf7fc';c.lineWidth=1;c.stroke();
        }
      }
      c.restore();
    }
  }
  for(let i=0;i<28;i++){
    const [x,y]=flat(fissureT+noise(i+7)*.16-.08,(noise(i+10)-.5)*.39);
    const r=s*(.019+.041*noise(i))*(1-a.loss*.85)*a.fracture;
    if(r>.1)poly(c,[[x-r,y],[x-.24*r,y-.77*r],[x+r,y-.28*r],[x+.42*r,y+.59*r]],i%3?'#ffd587':'#642d22');
  }
}
function sandbar(c:Pen,cam:Camera,e:Experiment,amount:number,ghost=false){
  if(amount<=0)return;
  const {s,project:p}=cam;
  const X=along(outcome(e).u),L=Math.min(.46,edge-X-.08);
  const size=.13+.87*Math.sqrt(amount);
  const coords=(angle:number,r:number):Point=>{
    const u=Math.cos(angle),v=Math.sin(angle);
    const x=X+u*size*(u>0?L:.448)*r;
    const pt=river(x,.44+v*.468*(1-.32*u)*r*size);
    pt[1]+=(1-r)*.107*amount;
    return pt;
  };
  const rim=(r:number)=>steps(70,u=>p(coords(u*2*Math.PI,r)));
  if(ghost){
    c.save();c.setLineDash([5,4]);line(c,rim(1),'#163540',4);line(c,rim(1),'#fffefa',2);c.restore();return;
  }
  if(X>mouth){
    const plume=rim(1.35);
    poly(c,plume,'#dfbf6b75');
    line(c,plume,'#ffefc057',s*.035);
  }
  const stripe=['#ffe2a2','#9e5525','#eaa447','#ffce69','#ffdc92','#ffecb2'];
  stripe.forEach((ink,i)=>poly(c,rim(1.1-i*.15),ink));
  for(let i=0;i<98;i++){
    const [x,y]=p(coords(noise(i*3)*2*Math.PI,Math.sqrt(noise(i*3+1))));
    const r=s*size*(.006+.012*noise(i+2));
    dot(c,x,y,r,.66*r,i%2?'#a35f30c4':'#fff6d0');
  }
}
function arrow(c:Pen,cam:Camera,u:number,lane:number){
  const x=along(u);
  const [tx,ty]=cam.project(river(x,lane)),[ax,ay]=cam.project(river(x-.08,lane));
  const r=Math.max(4,cam.s*.087);
  c.save();c.translate(tx,ty);c.rotate(Math.atan2(ty-ay,tx-ax));
  poly(c,[[r,0],[-r,-.78*r],[-r*.44,0],[-r,r*.78]],'#f5fffe',.7);
  c.restore();
}
export function drawActivity(c:Pen,cam:Camera,t:number,e:Experiment,previous:Experiment|null,labels:boolean){
  const {w,h,s,project:p}=cam,index=stageAt(t),a=progress(t);
  c.clearRect(0,0,w,h);c.lineCap='round';c.lineJoin='round';
  current(c,cam,t,e);
  weathering(c,cam,t);
  const u=outcome(e).u;
  const where=steps(64,q=>p(river(along(q*u),.44*ease(span(q,.72,1)))));
  c.save();c.setLineDash([.066*s,.097*s]);
  line(c,where,'#fff7c2b5',Math.max(1.4,s*.023));
  c.restore();
  for(const k of [.16,.38,.64,.85])arrow(c,cam,k,-.47);
  sandbar(c,cam,e,a.settled);
  if(previous)sandbar(c,cam,previous,1,true);
  if(labels){
    // Leader lines stay behind the tracer and terminate on the actual feature.
    pins(cam,e).forEach(({x,y,px,py},j)=>{
      const active=j===index;
      const start=y+(w<=630?17:15),lng=py-start;
      const pts:XY[]=[[x,start],[x,start+.43*lng],[px,py]];
      line(c,pts,'#10263978',active?3.7:2.2);
      line(c,pts,active?'#fff9d6':'#fffdf0c2',active?2:1);
      dot(c,px,py,active?5:3.8,active?5:3.8,'#173340');
      dot(c,px,py,active?3.5:2.4,active?3.5:2.4,active?'#ffdc6d':'#fffce5');
    });
  }
  const count=e.grain==='fine'?46:30;
  if(t>startErosion){
    for(let i=1;i<count;i++){
      const [x,y]=p(material(t,e,i));
      const r=Math.max(.9,s*(.011+noise(i)*.014)*(e.grain==='fine'?1:1.73));
      dot(c,x,y,r*1.4,r*1.27,'#763814');
      dot(c,x,y-r*.14,r,r*.88,'#ffdb83');
    }
  }
  const [x,y]=p(material(t,e)),r=Math.max(s*.087,4)*(e.grain==='coarse'?1.33:1);
  const ring=r+5+.017*s*Math.cos(t*64);
  c.save();c.shadowColor='#ffbd16';c.shadowBlur=10;
  dot(c,x,y,r+1.8,r+1.8,'#542816');
  dot(c,x,y,r,r,'#ffb000');dot(c,x+.21*r,y-.29*r,r*.42,r*.42,'#fff1ac');
  c.shadowBlur=0;
  c.beginPath();c.arc(x,y,ring,0,Math.PI*2);
  c.strokeStyle='#17384bbd';c.lineWidth=4.7;c.stroke();
  c.strokeStyle='#fffded';c.lineWidth=2.3;c.stroke();
  c.restore();
}
