import {bedrock,bottom,edge,horizon,mineral,channel,channels,channelOrigin,seed,soil,solute,soluteCount,surface,type Camera,type Point} from './geometry';
import {across,face,fade,fill,front,line,path,rain,side,spot,type Pen} from './drawing';

const {cos,sin}=Math;
function cracks(c:Pen){
  for(let i=0;i<49;i++){
    const x0=seed(i)*990-505,y0=seed(i+31)*310+35;
    let x=x0,y=y0;
    const shape:Point[]=[[x,y]];
    for(let j=0;j<6;j++){
      x+=55*seed(i*41+j)-23;y+=9+23*seed(i*18+j);shape.push([x,y]);
    }
    line(c,shape,'#322e32ab',3);line(c,shape.map(([x,y])=>[x+2.5,y]),'#d9be995e',2);
  }
  for(let i=0;i<215;i++){
    const x=seed(i+43)*985-493,y=58+seed(i+14)*325;
    line(c,[[x,y],[x+17,y+4],[x+29+seed(i)*13,y+2]],'#ffedcf29',1.6);
  }
}
function rock(c:Pen,x:number,y:number,w:number,h:number,i:number){
  const shape:Point[]=Array.from({length:7},(_,j)=>{
    const a=(j+i*.6)*Math.PI*2/7,r=seed(j+i*13)*.39+.65;
    return [x+cos(a)*r*w,y+sin(a)*r*h];
  });
  fill(c,shape,fade(c,y-h,y+h,'#e6c8a4','#b08669','#775944'));
  fill(c,[shape[0],shape[1],shape[2],[x+.2*w,y-.3*h]],'#fff1bf42');
  fill(c,[shape[2],shape[3],shape[4],[x+.2*w,y-.3*h]],'#69605c77');
}
function roots(c:Pen){
  for(let j=0;j<8;j++){
    let x=-396+j*114+seed(j)*30,y=surface('feralit',x);
    const r=7+10*seed(j+547);
    for(let i=0;i<6;i++){
      const dir=seed(i+j*30)-.47;
      const u=x+dir*34,v=y+r*seed(i+j*12)+5;
      line(c,[[x,y],[u,v]],'#2e211c',5.5-i*.86);
      line(c,[[x-.6,y],[u-.6,v]],'#e3ac69',3.2-i*.55);
      line(c,[[u,v], [u+18*dir,v+3], [u+48*dir,v+19]],'#ebb36cbe',1.6);
      x=u;y=v;
    }
  }
}
export function drawSoil(c:Pen,cam:Camera,t:number,less:boolean){
  const {weathered:u,pigment}=soil(t,less);
  side(c,cam,u,pigment);
  c.save();face(c,cam);
  c.fillStyle=fade(c,90,bottom,'#998c7a','#8a7870','#51474b');c.fillRect(-edge,-50,2*edge,bottom+50);
  cracks(c);
  const above:Point[]=[[-edge,-90],[edge,-90]];
  const cover=(curve:Point[])=>[...above,...curve.reverse()];
  const broken=cover(across(x=>bedrock(x,u)));
  fill(c,broken,fade(c,60,bedrock(0,u),'#e6a762','#ba7943','#956347'));
  c.save();path(c,broken);c.clip();
  for(let i=0;i<181;i++){
    const x=seed(i*3)*902-451;
    const y=horizon(x,u)+(bedrock(x,u)-horizon(x,u))*seed(i*3+1);
    const w=4+17*seed(i*3+2);
    rock(c,x,y,w,w*.73,i);
  }
  c.restore();
  const main=cover(across(x=>horizon(x,u)));
  fill(c,main,fade(c,7,horizon(0,u),'#835337','#b67a49','#cf9150'));
  c.globalAlpha=pigment;
  fill(c,main,fade(c,10,horizon(0,u),'#922f1b','#cc4824','#df6021','#ed9b31'));
  c.globalAlpha=1;
  fill(c,cover(across(x=>surface('feralit',x)*.78+25+4*sin(x*.061))),fade(c,-10,37,'#392521','#67422b','#734126'));
  for(let i=0;i<1350;i++){
    const x=seed(i*4)*900-450,y=seed(i*4+1)*340-20,r=seed(i*4+2)*2.8+.4;
    spot(c,x,y,r,r*.75,i%3===1?'#fff0ac5e':'#34162440');
  }
  roots(c);
  line(c,front(cam),'#3e692e',12);line(c,front(cam),'#9fc866',4);
  // The dashed indicator is a reference boundary, not a fixed soil depth.
  if(t>.15){
    c.setLineDash([10,8]);line(c,across(x=>bedrock(x,.11)),'#fff0b197',2.4);c.setLineDash([]);
  }
  for(let i=0;i<channels(less);i++){
    const x=channelOrigin(i,less);
    const start=surface('feralit',x)+2;
    const length=Math.min(bottom-start,16+418*Math.min(t/.435,1));
    const at=(j:number):Point=>channel(i,start+j,less);
    const flow=Array.from({length:61},(_,n)=>at(length*n/60));
    line(c,flow,'#144b628c',8);
    c.setLineDash([13,17]);c.lineDashOffset=-t*1710-i*13;
    line(c,flow,'#80eeff',3.7);c.setLineDash([]);
    for(let j=0;j<3;j++){
      const dist=(t*1710+i*67+j*132)%396;
      if(dist>length-8||dist<8)continue;
      const [a,b]=at(dist);
      line(c,[[a-6,b-5],[a,b+3],[a+6,b-5]],'#cbfbff',3);
    }
  }
  // The same Fe/Al markers remain throughout. Only the mobile fraction leaves.
  for(let i=0;i<16;i++){
    const [x,y]=mineral(i);
    fill(c,[[x-7,y],[x,y-8],[x+7,y],[x,y+8]],'#64260f',2);
    fill(c,[[x-6,y],[x,y-7],[x+6,y],[x,y+7]],'#ffc440');
    fill(c,[[x-6,y],[x,y-7],[x+2,y]],'#fff2a1');
  }
  for(let i=0;i<soluteCount;i++){
    const [x,y]=solute(i,t,less);
    if(y>bottom)continue;
    spot(c,x,y,7.8,7.8,'#0e4763');spot(c,x,y,6.4,6.4,'#ddffff');spot(c,x,y,3.2,3.2,'#2894b2');
  }
  c.restore();rain(c,cam,t);
}
