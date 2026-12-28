import {bottom,depth,edge,seed,surface,type Camera,type Point} from './geometry';

export type Pen=CanvasRenderingContext2D;
type Ink=string|CanvasGradient;
export const sample=(n:number,f:(u:number)=>Point)=>Array.from({length:n+1},(_,i)=>f(i/n));
export function line(c:Pen,points:Point[],ink:Ink,width:number){
  path(c,points);c.lineWidth=width;c.strokeStyle=ink;c.stroke();
}
export function path(c:Pen,points:Point[]){
  c.beginPath();c.moveTo(...points[0]);for(let i=1;i<points.length;i++)c.lineTo(...points[i]);
}
export function fill(c:Pen,points:Point[],ink:Ink,seam=0){
  path(c,points);c.closePath();c.fillStyle=ink;c.fill();
  if(seam){c.strokeStyle=ink;c.lineWidth=seam;c.stroke();}
}
export function spot(c:Pen,x:number,y:number,r:number,h:number,ink:Ink){
  c.beginPath();c.ellipse(x,y,r,h,0,0,Math.PI*2);c.fillStyle=ink;c.fill();
}
export function fade(c:Pen,y:number,yy:number,...colors:string[]){
  const g=c.createLinearGradient(0,y,0,yy);
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));
  return g;
}
export function glow(c:Pen,x:number,y:number,r:number,color:string){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,'rgba(0,0,0,0)');spot(c,x,y,r,r,g);
}
const {sin,cos}=Math;
export const across=(y:(x:number)=>number,n=109)=>sample(n,u=>{const x=(2*u-1)*edge;return [x,y(x)];});
export const front=(cam:Camera)=>across(x=>surface(cam.kind,x));
export function face(c:Pen,cam:Camera){
  const {a,b,c:cosPitch,d,s,ox,oy}=cam;
  c.transform(a*s,b*d*s,0,cosPitch*s,ox,oy);
  path(c,[...front(cam),[edge,bottom],[-edge,bottom]]);c.closePath();c.clip();
  c.lineCap='round';c.lineJoin='round';
}
function sky(c:Pen,cam:Camera){
  const {w,h}=cam;
  c.fillStyle=fade(c,0,h,'#29678a','#86c7cf','#f4d3a2','#7bb19e','#204554');
  c.fillRect(0,0,w,h);
  const x=w*.72,y=h*.19;
  glow(c,x,y,h*.35,'#fff4afce');spot(c,x,y,h*.046,h*.046,'#ffefb8');
  for(let j=0;j<4;j++){
    const ridge=sample(180,u=>[u*w,h*(.466+j*.072-.078*sin(u*9-j*.84)-.024*cos(u*26+j)-.013*seed(j*180+u*137)-.009*sin(u*74))]);
    fill(c,[...ridge,[w,h],[0,h]],['#497a8b70','#3d758280','#2763779e','#17495bce'][j]);
  }
  for(let i=0;i<14;i++){
    spot(c,w*seed(i),h*(.083+.23*seed(i+34)),w*(.018+seed(i+70)*.1),h*(.003+.009*seed(i+15)),'#fff9de38');
  }
  spot(c,w*.5,h*.88,w*.447,h*.059,'#041a2e38');
}
function tree(c:Pen,px:number,py:number,r:number,v:number){
  spot(c,px+r*.23,py,r*.58,r*.12,'#132e2457');
  line(c,[[px,py],[px-r*.03,py-.72*r]],'#533b28',r*.11);
  const tint=seed(v);
  for(let n=0;n<6;n++){
    const a=n*1.72,xx=px+.24*r*cos(a),yy=py-r*(.72+.2*sin(a)),rr=(.24+.1*seed(n+v))*r;
    spot(c,xx,yy,rr,.91*rr,fade(c,yy-rr,yy+rr,tint>.5?'#a3c652':'#65af65',tint>.5?'#468344':'#276a49','#15463d'));
  }
}
function top(c:Pen,cam:Camera){
  const {kind,p,s,b}=cam;
  const cols=82,rows=35;
  const cells:{order:number;corners:Point[];ink:string}[]=[];
  const pt=(i:number,j:number)=>{
    const x=edge*(2*i/cols-1),z=depth*j/rows;
    return {x,z,y:surface(kind,x,z)};
  };
  const mesh=Array.from({length:rows+1},(_,j)=>Array.from({length:cols+1},(_,i)=>pt(i,j)));
  for(let j=rows-1;j>=0;j--)for(let i=0;i<cols;i++){
    const a=mesh[j][i],v=mesh[j][i+1],u=mesh[j+1][i],q=mesh[j+1][i+1];
    const gx=(a.y+u.y-v.y-q.y)*.5/(v.x-a.x),gz=(a.y+v.y-u.y-q.y)*.5/(u.z-a.z);
    const slope=Math.hypot(gx,gz),vary=seed(i+j*cols),rock=slope>.73+vary*.75;
    const light=(.69+.54*gx-.37*gz)/Math.hypot(1,slope);
    const l=rock?41+light*27+vary*8:21+light*24+vary*8;
    const ink=rock?'hsl(177,11%,'+l+'%)':'hsl('+(132-l*.9+vary*12)+',39%,'+l+'%)';
    const corners=[a,v,q,u].map(r=>p(r.x,r.y,r.z));
    cells.push({order:j*depth/rows*cam.a-a.x*b,corners,ink});
    if(!rock&&vary>.58&&j>1&&j<rows-2&&i>1&&i<cols-1&&a.y>-102&&!(kind==='karst'&&Math.abs(a.x+208)<58)&&seed(i*3+17*j)<.115){
      cells.push({order:j*depth/rows*cam.a-a.x*b-.01,corners:[p(a.x,a.y,a.z)],ink:String(i*23+j)});
    }
  }
  cells.sort((a,b)=>b.order-a.order);
  for(const cell of cells){
    if(cell.corners.length===1){
      const n=+cell.ink;
      tree(c,...cell.corners[0],s*(11+seed(n+13)*24),n);
    }else fill(c,cell.corners,cell.ink,.83);
  }
}
export function backdrop(c:Pen,cam:Camera){
  const {p,w,h,mode,kind,s}=cam;
  if(mode==='inside'){c.fillStyle='#142438';c.fillRect(0,0,w,h);return;}
  sky(c,cam);
  if(mode==='block')top(c,cam);
  else {
    const rim=front(cam).map(([x,y])=>p(x,y));
    for(let i=0;i<45;i++){
      const x=seed(i)*810-405;
      if(kind==='karst'&&Math.abs(x+208)<60)continue;
      tree(c,...p(x,surface(kind,x)),(14+32*seed(i+30))*s,i+1);
    }
    line(c,rim,'#6d9941',s*7);
  }
}
// The side is another cut through the same volume, shaded away from the light.
export function side(c:Pen,cam:Camera,weathered:number,pigment:number){
  const {p,b,kind,mode}=cam;
  if(mode!=='block'||Math.abs(b)<.001)return;
  const x=b>0?edge:-edge;
  const wall=sample(38,u=>p(x,surface(kind,x,u*depth),u*depth));
  const low=[p(x,bottom,depth),p(x,bottom)];
  c.save();path(c,[...wall,...low]);c.clip();
  c.fillStyle=kind==='feralit'?'#5c5150':'#526469';c.fillRect(0,0,cam.w,cam.h);
  if(kind==='feralit'){
    const layer=(y:number,ink:string)=>{
      fill(c,[...wall,...sample(35,u=>p(x,y+5*sin(9*u+3),depth*(1-u)))],ink);
    };
    layer(105+213*weathered,'#966c4d');layer(55+171*weathered,'#97563b');
    c.globalAlpha=pigment;layer(55+171*weathered,'#b64319');c.globalAlpha=1;
    layer(28,'#544032');
  }
  for(let j=0;j<17;j++){
    const y=37+j*22;
    line(c,sample(18,u=>p(x,y+2*sin(u*9+j)+2*seed(j+u),depth*u)),j%2?'#fff8cb22':'#2c272e44',1.3);
  }
  c.fillStyle=b>0?'#171a2d5c':'#f8d28c16';c.fillRect(0,0,cam.w,cam.h);c.restore();
}
export function rain(c:Pen,cam:Camera,t:number){
  if(cam.mode==='inside')return;
  const {p,s,kind}=cam;
  c.save();c.lineCap='round';
  for(let i=0;i<65;i++){
    const x=842*seed(i+91)-421,z=cam.mode==='block'?depth*seed(i+541):0;
    const y=surface(kind,x,z),dy=(1-((t*29+seed(i+44))%1))*(kind==='feralit'?99:139);
    const from=p(x+3,y-dy-9,z),to=p(x,y-dy,z);
    if(from[1]<33)continue;
    line(c,[from,to],'#e3fbffd6',Math.max(1,1.9*s));
    if(dy<5)spot(c,...p(x,y,z),6*s,1.8*s,'#c1f7ff');
  }
  c.restore();
}
