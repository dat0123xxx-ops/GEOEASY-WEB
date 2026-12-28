import {bank,centre,D,edge,bed,face,join,level,mouth,noise,river,width,type Camera,type Point,type XY} from './geometry';
import {clamp,mix} from './model';

export type Pen=CanvasRenderingContext2D;
type Ink=string|CanvasGradient;
export function path(c:Pen,pts:XY[]){
  c.beginPath();
  for(let i=0;i<pts.length;i++){
    if(i)c.lineTo(...pts[i]);else c.moveTo(...pts[i]);
  }
}
export function poly(c:Pen,pts:XY[],ink:Ink,seam=0){
  path(c,pts);c.closePath();c.fillStyle=ink;c.fill();
  if(seam){c.strokeStyle=ink;c.lineWidth=seam;c.stroke();}
}
export function line(c:Pen,pts:XY[],ink:Ink,weight:number){
  path(c,pts);c.strokeStyle=ink;c.lineWidth=weight;c.stroke();
}
export function dot(c:Pen,x:number,y:number,rx:number,ry:number,ink:Ink){
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*Math.PI);c.fillStyle=ink;c.fill();
}
export function wash(c:Pen,y:number,to:number,...colors:string[]){
  const g=c.createLinearGradient(0,y,0,to);
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g;
}
export function steps<T>(n:number,f:(u:number,i:number)=>T):T[]{
  return Array.from({length:n+1},(_,i)=>f(i/n,i));
}
function sky(c:Pen,cam:Camera){
  const {s,w,h,map}=cam;
  c.fillStyle=wash(c,0,h,'#254866','#78adb9','#ffdbab','#80abac','#113f55');c.fillRect(0,0,w,h);
  const x=.735*w,y=.277*h,R=s*.39;
  const sun=c.createRadialGradient(x,y,R*.67,x,y,R*5.2);
  sun.addColorStop(0,'#fff5bfed');sun.addColorStop(.26,'#ffd09087');sun.addColorStop(1,'#ffdda500');
  if(!map){
    dot(c,x,y,R*5.2,R*5.2,sun);
    dot(c,x,y,R,R,wash(c,y-R,y+R,'#fffde4','#ffdb86'));
    for(let i=0;i<17;i++){
      const a=(noise(i*3)-.5)*w*.84,b=h*(.18+noise(i+20)*.168);
      dot(c,.5*w+a,b,(.32+noise(i*7)*.85)*s,(.008+noise(i)*.035)*s,'#ffefcd36');
    }
    for(const [dx,dy,r] of [[-.172,.01,.12],[-.132,-.033,.089],[-.108,.019,.068]]){
      const u=x+dx*w,v=y+dy*h;
      c.beginPath();c.moveTo(u-r*s,v);c.quadraticCurveTo(u-.2*r*s,v,u,v+.37*r*s);
      c.quadraticCurveTo(u+.33*r*s,v-r*s*.33,u+r*s,v-.34*r*s);
      c.strokeStyle='#2a4b56bd';c.lineWidth=Math.max(1,s*.018);c.stroke();
    }
  }
  for(let i=0;i<4;i++){
    const ridge=steps(161,(u,j):XY=>{
      const v=.49+.064*i+.07*Math.sin(u*9+i)+.028*Math.cos(22*u+3*i)
        -.009*Math.cos(77*u+i)-.015*noise(7*i+j)-.095*Math.abs(Math.cos(4.9*u));
      return [u*w,h*v];
    });
    poly(c,[[0,h],...ridge,[w,h]],wash(c,h*.29,h*1.06,['#69919b78','#46798b9c','#295e6fc4','#1c5266c7'][i],'#113e56'));
  }
  dot(c,w*.5,h*.83,s*5.49,s*.58,'#142f423d');
}

function crossSection(c:Pen,cam:Camera,side:-1|0|1){
  const {project,s}=cam;
  const surface=steps(side?78:202,(u):Point=>{
    const x=side?side*edge:mix(-edge,edge,u),z=side?mix(-D,D,u):D;
    const y=x<=mouth?bank(x,z):-clamp((x-mouth)*1.21)*.78;
    return [x,y,z];
  });
  const layer=(v:number)=>surface.map(([x,y,z])=>project([x,mix(bed,y,v)+Math.sin(Math.PI*v)*
    (.083*Math.sin(1.73*x-z)+.051*Math.cos(3.6*x-1.2*z)+.013*Math.sin(11*x-z)),z]));
  const top=layer(1),base=layer(0),panel=[...top,...base.slice().reverse()];
  poly(c,panel,'#815241',.7);
  c.save();path(c,panel);c.clip();
  const colors=['#523b38','#704338','#996047','#ca8558','#915642','#e7ac6f','#813e32','#b36642','#d69758','#805138','#605133'];
  const bounds=[0,.09,.23,.28,.43,.53,.58,.64,.76,.92,.96,1];
  const layers=bounds.map(layer);
  colors.forEach((col,i)=>poly(c,[...layers[i],...layers[i+1].slice().reverse()],col,.8));
  for(let i=0;i<32;i++)line(c,layer(noise(i+26)*.96),i%3?'#ffddb137':'#432c2c4c',s*(.006+.014*noise(i*3)));
  for(let i=0;i<(side?110:720);i++){
    const [x,h,z]=surface[Math.floor(noise(4*i)*surface.length)];
    const [px,py]=project([x,mix(bed,h,noise(i*5+3)),z]);
    const r=(.004+.019*noise(i))*s;
    dot(c,px,py,r*1.8,r,i%3?'#ffd39762':'#441f2b58');
  }
  if(side)poly(c,panel,'#10293f48');c.restore();
  const water=surface.map(([x,y,z])=>project([x,Math.max(0,y),z]));
  poly(c,[...water,...top.slice().reverse()],wash(c,cam.mid-.8*s,cam.mid+s*2,'#27b0bb','#085d76','#113f60'),.5);
}

type Facet={v:Point[];center:Point;ink:string};
function mesh(){
  const faces:Facet[]=[];
  function add(a:Point,b:Point,d:Point,back:boolean){
    const x=(a[0]+b[0]+d[0])/3,y=(a[1]+b[1]+d[1])/3,z=(a[2]+b[2]+d[2])/3;
    const ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2],bx=d[0]-a[0],by=d[1]-a[1],bz=d[2]-a[2];
    const nx=az*by-ay*bz,ny=ax*bz-az*bx,nz=ay*bx-ax*by;
    const mag=Math.hypot(nx,ny,nz)||1;
    const sun=(nx*.55+ny*.85-nz*.18)*Math.sign(ny)/mag;
    const r=noise(x*714+z*114);
    const terrace=Math.abs(z-centre(x))-width(x);
    const rock=y>1.64+r*.26||Math.abs(ny)/mag<.66;
    const base=(x>=join&&terrace<.084+.036*r)||x>mouth-.16-r*.14?[233,185,111]:
      rock?(x<-1.9?[168,103,72]:[121,120,94]):
      back?[67,126,90]:x>.7?[154,166,82]:[121,147,73];
    const k=.75+.34*sun+.125*r;
    const ink='rgb('+base.map((q,i)=>Math.round(q*k+(i===2?15:0)*(1-sun))).join(',')+')';
    faces.push({v:[a,b,d],center:[x,y,z],ink});
  }
  const nx=106,nz=20;
  for(const dir of [-1,1]){
    function strip(i:number){
      return steps(nz,(u,j):Point=>{
        const jit=i===0||i===nx?0:(noise(j+71*i)-.5)*.51;
        const x=mix(-edge,mouth,(i+jit)/nx);
        const frac=u+(j===0||j===nz?0:(noise(i+777*j)-.5)*.53/nz);
        const z=mix(centre(x)+dir*width(x),dir*D,frac);
        return [x,bank(x,z),z];
      });
    }
    let a=strip(0);
    for(let i=1;i<=nx;i++){
      const b=strip(i);
      for(let j=0;j<nz;j++){
        add(a[j],b[j],a[j+1],dir<0);add(a[j+1],b[j],b[j+1],dir<0);
      }
      a=b;
    }
  }
  return faces;
}
const terrain=mesh();
const vegetation=steps(540,(_,i):Point=>{
    const x=mix(-edge+.15,mouth-.29,noise(i*4)),z=mix(-D+.1,D-.11,noise(i*4+1));
    return [x,bank(x,z),z];
  }).filter(([x,y,z])=>y<1.77&&Math.abs(z-centre(x))>width(x)+.25&&
    !(x<-1.8&&z<1.5)&&!(x>1.46&&z>1&&noise(x*5)>.24));
function woods(c:Pen,cam:Camera){
  const {project,s,map}=cam;
  const plants=vegetation.slice().sort((a,b)=>cam.depth(a)-cam.depth(b));
  for(const pt of plants){
    const [x,y]=project(pt),i=pt[0]*23+pt[2]*11,a=noise(i);
    const r=(.095+.32*a)*s;
    const dark=a>.45?'#184f43':'#336744',light=a>.45?'#458553':'#84a84b';
    dot(c,x-.16*r,y+.02*r,.5*r,.119*r,'#102d284b');
    if(map||noise(i+7)>.61){
      const b=map?y:y-.31*r;
      dot(c,x,b,.37*r,.36*r,dark);
      dot(c,x+.033*r,b-.09*r,.33*r,.32*r,light);
      dot(c,x+.11*r,b-.16*r,.198*r,.196*r,a>.45?'#6a9c50':'#b3c065');
    }else{
      c.fillStyle='#553728';c.fillRect(x-.036*r,y-.62*r,.072*r,.62*r);
      for(let k=0;k<3;k++){
        const v=y-(.14+.18*k)*r,u=(.335-.065*k)*r;
        poly(c,[[x-u,v],[x,v-.54*r],[x+u,v]],dark);
        poly(c,[[x+.006*r,v],[x,v-.54*r],[x+u,v]],light);
      }
    }
  }
}
function escarpment(c:Pen,cam:Camera){
  const {project:p,s}=cam;
  // Stratified cliff bordering the small chute. Its top and flanks rotate with the terrain.
  const a=face(0,-.96),b=face(0,.99),toe=face(1);
  const cap:Point[]=[a,[-4.73,3.31,-1.17],[-4.07,3.53,-1.67],[-3.34,3.47,-1.57],b];
  const foot:Point[]=[[-4.45,2.18,1.15],[-4.16,1.99,1.47],[-3.06,1.27,1.54],toe,[-1.79,1.1,.21],[-2.45,2.11,-.89]];
  const rim:Point[]=[a,face(0,-.48),face(0,-.21),face(0,.29),face(0,.57),b];
  const row=(v:number)=>foot.map((pt,i)=>{
    const u=v+Math.sin(v*Math.PI)*noise(i)*.14;
    const r=rim[i];
    return p([mix(pt[0],r[0],u),mix(pt[1],r[1],u),mix(pt[2],r[2],u)]);
  });
  const colors=['#945233','#ca7444','#9e5233','#e8a360','#a85233','#d9854b','#bc5f34','#e29a60'];
  const layers=[0,.18,.28,.32,.47,.52,.77,.89,1].map(row);
  for(let j=0;j<layers.length-1;j++){
    const lower=layers[j],upper=layers[j+1];
    for(let i=0;i<5;i++){
      const points=[lower[i],upper[i],upper[i+1],lower[i+1]];
      poly(c,points,colors[j],.7);
      poly(c,points,['#471d325c','#35122483','#48213930','#fff2bb36','#39162a60'][i]);
      line(c,[upper[i],upper[i+1]],'#ffe4a653',.016*s);
    }
  }
  poly(c,cap.map(p),'#f0b872',.8);
  poly(c,[cap[1],cap[2],cap[3],face(0,-.07)].map(p),'#ffd493');
  c.save();
  path(c,cap.map(p));c.clip();
  for(let i=0;i<185;i++){
    const [x,y]=p([-4.74+1.83*noise(i*3),3.44,-1.7+2.2*noise(i*3+1)]);
    const a=(.006+.032*noise(i*3+2))*s;
    dot(c,x,y,a,a*.51,i%3?'#b45f354f':'#ffefb79e');
  }
  for(let i=0;i<6;i++){
    const [x,y]=p(face(.019,noise(i+4)*1.81-.83));
    line(c,[[x,y],[x-.066*s,y-.175*s],[x+.022*s,y-.28*s],[x-.085*s,y-.42*s]],'#a6573c69',s*.018);
  }
  c.restore();
  for(const v of [.9,.72,.225,.66,.645,.445,.113])line(c,row(v),'#5527316b',.018*s);
  for(let i=0;i<5;i++)line(c,layers.map(layer=>layer[i]),i%2?'#59293366':'#fdd99870',.019*s);
  for(let i=0;i<244;i++){
    const k=i%5,j=noise(i+5),u=noise(i*6+1),r=s*(.006+noise(i*6+2)*.025);
    const a=row(j);
    dot(c,mix(a[k][0],a[k+1][0],u),mix(a[k][1],a[k+1][1],u),r,r*.64,i%3?'#fbc68559':'#612f3085');
  }
  // Faceted exposures at the stream source and near the toe.
  for(let i=0;i<28;i++){
    const xx=i<13?-4.24+.86*noise(i):join+.48*noise(i+31);
    const zz=i<13?1.03+.67*noise(i*17):centre(xx)-width(xx)-.29*noise(i+3);
    const [x,y]=p([xx,bank(xx,zz),zz]);
    const r=s*(.041+noise(i+41)*.119);
    poly(c,[[x-r,y],[x-.5*r,y-.94*r],[x+.36*r,y-r],[x+.8*r,y-.4*r],[x+.61*r,y+.23*r],[x-r*.65,y+.25*r]],'#78483b');
    poly(c,[[x-r,y],[x-.5*r,y-.94*r],[x+.36*r,y-r],[x+.8*r,y-.4*r],[x-.1*r,y-.16*r]],'#edb071');
  }
}
export function drawTerrain(c:Pen,cam:Camera){
  const {project:p,s,mid,map}=cam;
  c.lineJoin='round';c.lineCap='round';
  sky(c,cam);
  if(!map){crossSection(c,cam,cam.yaw>0?-1:1);crossSection(c,cam,0);}
  const sea:Point[]=[[mouth,0,-D],[edge,0,-D],[edge,0,D],[mouth,0,D]];
  poly(c,sea.map(p),wash(c,mid-1.8*s,mid+s*2,'#1b80a1','#2bc9c4','#067996'),.7);
  for(let i=0;i<126;i++){
    const [x,y]=p([mouth+.14+1.75*noise(3*i),0,(noise(3*i+1)-.5)*4.41]);
    dot(c,x,y,(.016+.086*noise(i+9))*s,.008*s,i%4?'#edffe870':'#03678a8c');
  }
  const sorted=terrain.map(f=>({f,d:cam.depth(f.center)})).sort((a,b)=>a.d-b.d);
  for(const {f} of sorted)poly(c,f.v.map(p),f.ink,.76);
  const shoreline=steps(140,(t,i)=>p([mouth+.04*noise(i),0,mix(-D,D,t)]));
  line(c,shoreline,'#dbfff991',.049*s);
  woods(c,cam);
  const ribbon=(side:number)=>steps(176,u=>p(river(mix(join-.076,mouth,u),side)));
  const left=ribbon(-1),right=ribbon(1);
  poly(c,[...left,...right.slice().reverse()],wash(c,mid-s*2,mid+s,'#11839c','#37c3cd','#0987a2'),1);
  line(c,left,'#004d609e',.033*s);line(c,right,'#fffbc780',.038*s);
  for(const k of [-.8,-.69,.77,.3])line(c,ribbon(k),k<0?'#08587755':'#baffec66',.022*s);
  escarpment(c,cam);
}
