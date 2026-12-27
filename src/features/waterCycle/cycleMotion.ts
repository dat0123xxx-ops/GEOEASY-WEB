import {altitude,cap,cloudCenter,noise,snowmelt,track,type Camera,type Point,type XY} from './cycleGeometry';
import {processes,routes,type Loop,type Process} from './cycleModel';
import {ellipse,gradient,line} from './landscape';

type Ctx=CanvasRenderingContext2D;
type Stroke={id:Process; path:XY[]; tributary?:boolean};
export function prepareTracks(cam:Camera,loop:Loop):Stroke[]{
  const strokes:Stroke[]=routes[loop].map(id=>({id,path:Array.from({length:97},(_,i)=>cam.project(track(id,i/96,loop)))}));
  if(loop==='large')strokes.push({id:'runoff',tributary:true,path:Array.from({length:37},(_,i)=>cam.project(snowmelt(i/36)))});
  return strokes;
}
function sample(path:XY[],fraction:number):XY{
  const q=cap(fraction,0,1)*(path.length-1),i=Math.min(path.length-2,Math.floor(q)),u=q-i;
  return [path[i][0]*(1-u)+path[i+1][0]*u,path[i][1]*(1-u)+path[i+1][1]*u];
}
function arrow(c:Ctx,p:XY[],t:number,r:number,color:string){
  const [x,y]=sample(p,t),[a,b]=sample(p,t-.045);
  c.save();c.translate(x,y);c.rotate(Math.atan2(y-b,x-a));
  line(c,[[r,0],[-.78*r,-.68*r],[-.39*r,0],[-.78*r,.68*r]]);
  c.closePath();c.lineWidth=1.5;c.strokeStyle='#0b4469a6';c.stroke();
  c.fillStyle=color;c.fill();c.restore();
}
function cloud(c:Ctx,cam:Camera,at:Point,t:number,active:boolean){
  const [x,y]=cam.project(at),s=cam.scale;
  c.save();c.translate(x+Math.sin(t*.44)*s*.045,y);
  if(active){
    c.shadowColor='#f6feff';c.shadowBlur=16;
  }
  for(let i=0;i<19;i++){
    const q=(i*7)%19,u=q/18,base=(u-.5)*2.44*s;
    const r=s*(.186+.26*Math.sin(u*Math.PI)+.151*noise(q+90));
    const cy=-(.02+noise(q+5)*.14+.18*Math.sin(Math.PI*u))*s+s*.031*Math.sin(t+.7*q);
    const g=c.createRadialGradient(base-.28*r,cy-.63*r,.16*r,base,cy-.05*r,1.12*r);
    g.addColorStop(0,'#fff');g.addColorStop(.56,'#edf6fc');g.addColorStop(1,'#a2c2d7');
    ellipse(c,base,cy,r,r,g);
  }
  c.shadowBlur=0;
  const underside=gradient(c,-.35*s,.28*s,'#f8fbff00','#c5dcebe0','#89afc7cb');
  ellipse(c,0,.005*s,s*1.34,s*.297,underside);
  for(let i=0;i<13;i++){
    const px=(i/12-.5)*2.53*s;
    const r=s*(.097+noise(i+2)*.22);
    ellipse(c,px,.02*s,r,r*.89,gradient(c,-r*.95,r*.89,'#f3fbff','#bfd9e9','#91b9d0'));
  }
  c.restore();
}
function rainColumns(loop:Loop){
  const sea=loop==='small';
  const [cx,cy,cz]=cloudCenter(loop);
  return Array.from({length:90},(_,i)=>{
    const x=cx+(noise(i+6)-.5)*2.35,z=cz+.85*noise(i+104)-.16;
    const end=sea?0:altitude(x,z);
    const snow=!sea&&x>3.04&&end>2.12;
    const rate=snow?.26+noise(i)*.15:.75+noise(i+3)*.43;
    return {x,z,end,snow,rate,offset:noise(i+807),cy};
  });
}
const precipitationPaths={small:rainColumns('small'),large:rainColumns('large')};

function precipitation(c:Ctx,cam:Camera,t:number,loop:Loop,selected:Process|null){
  const {scale:s,project}=cam;
  const sea=loop==='small';
  const emphasis=selected===(sea?'seaRain':'rain');
  c.save();
  c.globalAlpha=selected&&!emphasis?.31:1;
  const paths=precipitationPaths[loop];
  for(let i=0;i<paths.length;i++){
    const {x,z,end,snow,rate,offset,cy}=paths[i];
    const q=(t*rate+offset)%1;
    const at=(u:number)=>project([x+(snow?.04*Math.sin(10*u+i):.12)*(1-u),cy-.07-(cy-.07-end)*u,z]);
    const [a,b]=at(q);
    if(snow){
      ellipse(c,a,b,s*(.015+.015*noise(i+430)),s*.023,'#ffffff');
    }else{
      line(c,[[a,b],at(Math.max(0,q-.18/(cy-end)))]);
      c.strokeStyle=i%3===0?'#f5feffdf':'#b3ebffc9';
      c.lineWidth=Math.max(1,s*(emphasis?.029:.021));c.stroke();
    }
    if(q>.91&&!snow){
      const [x1,y1]=at(1);
      c.beginPath();c.ellipse(x1,y1,(q-.91)*s*1.17,(q-.91)*s*.3,0,0,Math.PI*2);
      c.lineWidth=1;c.strokeStyle='#ebffffb0';c.stroke();
    }
  }
  c.restore();
}
function waves(c:Ctx,cam:Camera,t:number){
  const {scale:s,project,flat}=cam;
  for(let i=0;i<(flat?13:45);i++){
    const at:Point=[-4.9+noise(i*7)*3.57,.018,flat?0:-1.89+noise(712+i)*3.8];
    const [x,y]=project(at);
    const f=t*1.32+i*9.2,r=s*(.037+.066*(.5+.5*Math.sin(f)));
    c.beginPath();c.moveTo(x-r,y);c.quadraticCurveTo(x,y+Math.cos(f)*r*.37,x+r,y);
    c.strokeStyle='rgba(225,255,247,'+(.44+.34*Math.cos(f))+')';c.lineWidth=1.35;c.stroke();
  }
}
function motion(c:Ctx,cam:Camera,stroke:Stroke,t:number,selected:Process|null){
  const {path,id}=stroke, s=cam.scale,focus=id===selected;
  const melt=stroke.tributary;
  const color=melt?'#bef1ff':processes[id].color;
  const rain=id==='rain'||id==='seaRain';
  if(id==='condensation'){
    if(focus){
      for(let i=0;i<13;i++){
        const at=(noise(i+74)+t*.41)%1,[x,y]=sample(path,at),size=(.013+.045*at)*s;
        ellipse(c,x,y+Math.sin(7*at+i)*s*.17,size,size,'#52a9d8');
        ellipse(c,x-size*.26,y-size*.26,.35*size,.35*size,'#f2ffff');
      }
    }
    return;
  }
  const speed=rain?.79:id==='wind'?.204:id==='aquifer'?.122:id==='runoff'?.228:.225;
  const count=melt?2:id==='runoff'||id==='wind'?4:3;
  c.save();
  c.globalAlpha=selected&&!focus?.24:1;
  c.lineJoin='round';c.lineCap='round';
  const width=Math.max(1.6,s*(focus?.069:.042)*(melt?.72:1));
  const vapor=id==='plants'||id==='evaporation';
  // Arrowheads keep direction readable when time is stopped or reduced motion is on.
  line(c,path);
  c.lineWidth=width+2.4;c.strokeStyle='#062e5052';c.stroke();
  if(vapor||id==='wind')c.setLineDash([.09*s,.095*s]);
  c.lineWidth=width;c.strokeStyle=color+'c2';c.stroke();c.setLineDash([]);
  if(focus){c.shadowColor=color;c.shadowBlur=9;}
  const lanes=vapor||id==='wind'?3:1;
  for(let lane=0;lane<lanes;lane++)for(let k=0;k<count;k++){
    const phase=(t*speed+k/count+.07*lane+.16)%1;
    const head=sample(path,phase);
    const tail=sample(path,Math.max(0,phase-.15));
    const tint=c.createLinearGradient(...tail,...head);
    tint.addColorStop(0,color+'00');tint.addColorStop(.7,color);tint.addColorStop(1,'#ffffff');
    c.beginPath();
    for(let i=0;i<=9;i++){
      const q=Math.max(0,phase-.145*(1-i/9)),[x,y]=sample(path,q);
      const drift=(lane===0?0:lane===1?1:-1)*s*(.12+.07*Math.sin(q*8+lane))*Math.sin(q*Math.PI);
      const px=x+(vapor?drift:0),py=y+(vapor?0:drift);
      if(i)c.lineTo(px,py);else c.moveTo(px,py);
    }
    c.strokeStyle=tint;c.lineWidth=(lane?.56:1.06)*width;c.stroke();
  }
  c.shadowBlur=0;
  arrow(c,path,id==='runoff'?.82:.64,Math.max(5,s*(focus?.157:.119)),color);
  if(id==='aquifer'||(id==='runoff'&&!melt))arrow(c,path,.25,Math.max(4,s*.096),color);
  c.restore();
}
export function drawMotion(c:Ctx,cam:Camera,loop:Loop,strokes:Stroke[],t:number,selected:Process|null){
  c.lineCap='round';
  waves(c,cam,t);
  precipitation(c,cam,t,loop,selected);
  for(const path of strokes)if(path.id!=='condensation')motion(c,cam,path,t,selected);
  cloud(c,cam,cloudCenter(loop),t,selected==='condensation');
  const cloudStroke=strokes.find(stroke=>stroke.id==='condensation');
  if(cloudStroke)motion(c,cam,cloudStroke,t,selected);
}
