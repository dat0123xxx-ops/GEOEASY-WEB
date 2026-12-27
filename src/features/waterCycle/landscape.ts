import {altitude, bed, HALF_DEPTH as D, head, mouth, noise, riverLevel, riverZ, streamWidth, type Camera, type Point, type XY} from './cycleGeometry';

type Ctx = CanvasRenderingContext2D;
type Ink = string|CanvasGradient;
export function line(c:Ctx,points:XY[]){
  c.beginPath();
  for(let i=0;i<points.length;i++) {
    const [x,y]=points[i];
    if(!i)c.moveTo(x,y);else c.lineTo(x,y);
  }
}
function polygon(c:Ctx,p:XY[],ink:Ink,seam=0){
  line(c,p);c.closePath();c.fillStyle=ink;c.fill();
  if(seam){c.strokeStyle=ink;c.lineWidth=seam;c.stroke();}
}
export function ellipse(c:Ctx,x:number,y:number,a:number,b:number,ink:Ink){
  c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=ink;c.fill();
}
export function gradient(c:Ctx,y1:number,y2:number,...stops:string[]){
  const g=c.createLinearGradient(0,y1,0,y2);
  stops.forEach((color,i)=>g.addColorStop(i/(stops.length-1),color));
  return g;
}
function sky(c:Ctx,cam:Camera){
  const {width:w,height:h,scale:s,horizon,project}=cam;
  c.fillStyle=gradient(c,0,h,'#174b7e','#4398bf','#a7dce3','#e1eee4','#6da7b7','#1e516d','#0d3049');
  c.fillRect(0,0,w,h);
  const [sx,sy]=project([-4.44,4.06,-.45]);
  const glow=c.createRadialGradient(sx,sy,.29*s,sx,sy,2.7*s);
  ['#fff8d3ed','#ffd4955a','#ffe7bd16','#f6e2bb00'].forEach((col,i)=>glow.addColorStop([0,.23,.53,1][i],col));
  ellipse(c,sx,sy,2.7*s,2.7*s,glow);
  ellipse(c,sx,sy,.376*s,.376*s,gradient(c,sy-.4*s,sy+.4*s,'#ffffff','#fff7ce','#ffd676'));
  for(let j=0;j<3;j++){
    const pts:XY[]=[[0,h]];
    for(let i=0;i<=94;i++){
      const x=i/94*w,t=i/94;
      const y=horizon+s*(.11+.17*j-.84*t-.12*Math.sin(t*36+j*3)-.1*noise(i+81*j)-.2*Math.cos(16*t+j));
      pts.push([x,y]);
    }
    polygon(c,[...pts,[w,h]],['#649aa938','#44758a38','#20486444'][j]);
  }
  for(const [dx,dy,a] of [[-1.86,2.4,.09],[-1.54,2.52,.13],[-1.15,2.37,.074]]){
    const [x,y]=project([dx,dy,-1.1]);
    c.beginPath();c.moveTo(x-a*s,y-a*s*.29);c.quadraticCurveTo(x-.2*a*s,y-a*s*.3,x,y+.12*a*s);c.quadraticCurveTo(x+.3*a*s,y-.28*a*s,x+a*s,y-.45*a*s);
    c.strokeStyle='#1c506786';c.lineWidth=Math.max(1,s*.018);c.stroke();
  }
}
function soil(c:Ctx,cam:Camera,side:0|1|-1){
  const {project,scale:s}=cam;
  const count=side?48:150;
  const rows:XY[][]=Array.from({length:8},()=>[]);
  const strata:XY[][]=Array.from({length:12},()=>[]);
  for(let i=0;i<=count;i++){
    const x=side?5.1*side:-5.1+10.2*i/count,z=side?-D+2*D*i/count:D;
    const surface=altitude(x,z),floor=x<mouth?Math.max(-1.15,(x-mouth)*1.25):surface;
    const bend=Math.sin(x*2.2+z)*.062+Math.sin(x*3.91-z)*.032;
    const level=Math.min(floor-.13,-.72+x*.073+.036*z+bend*.5);
    const limits=[bed,Math.max(bed,level-.26),level,Math.min(floor-.03,level*.58+floor*.35),floor-.09,floor,Math.max(0,floor),surface];
    limits.forEach((y,j)=>rows[j].push(project([x,y,z])));
    strata.forEach((r,j)=>{
      const y=level+(floor-level)*(.14+j*.066)+bend*.27;
      r.push(project([x,y,z]));
    });
  }
  const colors=['#563b36','#39787c','#955b43','#c18759','#75533c','#127c9f'];
  for(let i=0;i<colors.length;i++){
    const fill=i===5?gradient(c,cam.horizon-.08*s,cam.horizon+s*1.88,'#42d5e2','#087ba5','#083e68'):
      i===1?gradient(c,cam.horizon,cam.horizon+s*1.82,'#2fcfb9','#2a998c','#204d57'):colors[i];
    polygon(c,[...rows[i],...rows[i+1].slice().reverse()],fill,.55);
  }
  c.save();
  line(c,[...rows[1],...rows[5].slice().reverse()]);c.closePath();c.clip();
  strata.forEach((path,i)=>{
    line(c,path);c.strokeStyle=i%2?'#ffdfac35':'#542f253d';c.lineWidth=s*(i%4===1?.028:.012);c.stroke();
  });
  for(let i=0;i<(side?210:635);i++){
    const x=side?side*5.1:-5.1+noise(i)*10.2,z=side?-D+noise(i)*2*D:D;
    const [px,py]=project([x,bed+(altitude(x,z)-bed)*noise(i+381),z]);
    const r=.006+noise(191+i)*.019;
    ellipse(c,px,py,s*r*1.8,s*r,i%3?'#f3cd9e6b':'#4e2f2955');
  }
  c.restore();
  if(side)polygon(c,[...rows[0],...rows[6].slice().reverse()],'#0f27364a');
}
// Triangulate a height field, shading each facet by its slope. No image assets,
// external textures or per-frame reconstruction of the terrain are needed.
function terrainMesh(){
  const nx=94,nz=46,dx=(5.1-mouth)/nx,dz=2*D/nz;
  const vertex=(i:number,j:number):Point=>{
    const x=mouth+dx*(i+(i===0||i===nx?0:noise(i+521*j)*.54-.27));
    const z=-D+dz*(j+(j===0||j===nz?0:noise(762*i+j)*.54-.27));
    return [x,altitude(x,z),z];
  };
  const faces:{pts:Point[];x:number;z:number;ink:string}[]=[];
  function triangle(a:Point,b:Point,d:Point){
    const h=(a[1]+b[1]+d[1])/3,x=(a[0]+b[0]+d[0])/3,z=(a[2]+b[2]+d[2])/3;
    const u=b[0]-a[0],v=b[1]-a[1],w=b[2]-a[2],l=d[0]-a[0],m=d[1]-a[1],n=d[2]-a[2];
    const ax=w*m-v*n,ay=u*n-w*l,az=v*l-u*m;
    const diff=(-ax*.63+ay*.69+az*.35)/Math.hypot(ax,ay,az);
    const r=noise(x*9+z*8);
    const snow=h>2.38+.12*Math.sin(z*6)+r*.27;
    const base=snow?[208,230,238]:h>1.82+r*.26?[109,125,129]:h>1.31+r*.28?[88,125,100]:
      x<mouth+.29+r*.06?[232,202,150]:z<-.1?[57,122,88]:[104,157,89];
    const tone=.8+diff*.35+r*.105;
    const shade=base.map((a,i)=>Math.round(a*tone+(1-diff)*(i===2?17:0)));
    faces.push({pts:[a,b,d],x,z,ink:'rgb('+shade.join(',')+')'});
  }
  let row=Array.from({length:nx+1},(_,i)=>vertex(i,0));
  for(let j=1;j<=nz;j++){
    const next=row.map((_,i)=>vertex(i,j));
    for(let i=0;i<nx;i++){
      triangle(row[i],row[i+1],next[i]);
      triangle(row[i+1],next[i+1],next[i]);
    }
    row=next;
  }
  return faces;
}
const surface=terrainMesh();
function land(c:Ctx,cam:Camera){
  const {project,scale:s,flat}=cam;
  const sin=Math.sin(cam.yaw),cos=Math.cos(cam.yaw);
  const faces=surface.map(f=>({pts:f.pts.map(project),depth:f.z*cos-f.x*sin,ink:f.ink}));
  faces.sort((a,b)=>a.depth-b.depth);
  for(const face of faces)polygon(c,face.pts,face.ink,.75);
  if(!flat){
    const edge=Array.from({length:90},(_,i)=>project([mouth+.034*Math.sin(i*.3),.009,-D+i*2*D/89]));
    line(c,edge);c.strokeStyle='#eaffeba8';c.lineWidth=.051*s;c.stroke();
  }
  const trees:{x:number;z:number;size:number;index:number}[]=[];
  for(let i=1;i<=340;i++){
    const x=mouth+.32+5.38*noise(i*3),z=-D+.17+noise(i*3+1)*(2*D-.36);
    if(altitude(x,z)>1.68||Math.abs(z-riverZ(x))<streamWidth(x)+.24||x>2.7&&z>.76)continue;
    if(noise(i*3+2)<.56&&x>1.5)continue;
    trees.push({x,z,size:.105+.28*noise(i*5.9),index:i});
  }
  trees.push({x:.08,z:-.52,size:.66,index:0});
  trees.sort((a,b)=>a.z-b.z-(a.x-b.x)*Math.tan(cam.yaw));
  for(const {x,z,size,index:i} of trees){
    const [tx,ty]=project([x,altitude(x,z),z]),u=s*size;
    ellipse(c,tx+.12*u,ty,.38*u,.081*u,'#092a2745');
    c.fillStyle='#624631';c.fillRect(tx-.042*u,ty-.43*u,.084*u,.44*u);
    if(i%4===0){
      ellipse(c,tx,ty-.63*u,u*.37,u*.41,'#164c40');
      ellipse(c,tx-.04*u,ty-.73*u,u*.334,u*.327,'#367952');
      ellipse(c,tx-.14*u,ty-.84*u,u*.185,u*.195,'#80ad57');
    }else{
      for(let k=0;k<2;k++){
        const y=ty-(.15+.27*k)*u,r=(.31-.085*k)*u;
        polygon(c,[[tx-r,y],[tx,y-.651*u],[tx+r,y]],i%3?'#1b5845':'#214e42');
        polygon(c,[[tx-r,y],[tx,y-.651*u],[tx-r*.1,y]],i%3?'#438750':'#4f9169');
      }
    }
  }
  const bank=(t:number,k:number)=>{
    const x=head-(head-mouth)*t;
    return project([x,riverLevel(x)+.025,riverZ(x)+k*streamWidth(x)]);
  };
  for(const k of [1.36,1]){
    const edge=Array.from({length:120},(_,i)=>bank(i/119,k));
    const other=edge.map((_,i)=>bank(1-i/119,-k));
    polygon(c,[...edge,...other],k>1?'#c6dab4':'#14aacc');
    line(c,edge);c.lineWidth=Math.max(1,k>1?s*.083:s*.056);
    c.strokeStyle=k>1?'#366857':'#21b4d7';c.stroke();
  }
}
export function drawLandscape(c:Ctx,cam:Camera){
  const {project,horizon,scale:s,flat,yaw}=cam;
  c.lineJoin='round';
  sky(c,cam);
  const shade:Point[]=[[-5.1,bed-.09,-D],[5.1,bed-.09,-D],[5.1,bed-.09,D],[-5.1,bed-.09,D]];
  polygon(c,shade.map(project),'#0d20343d');
  if(!flat)soil(c,cam,yaw>0?-1:1);
  soil(c,cam,0);
  const sea:Point[]=[[-5.1,0,-D],[mouth,0,-D],[mouth,0,D],[-5.1,0,D]];
  polygon(c,sea.map(project),gradient(c,horizon-s,horizon+s,'#2087ab','#23bfc9','#0384ae'),.65);
  if(!flat){
    for(let i=0;i<125;i++){
      const [x,y]=project([-4.94+noise(i)*3.82,.012,(noise(i+731)-.5)*D*1.94]);
      ellipse(c,x,y,s*(.025+.085*noise(900+i)),s*.007,i%2?'#baf5ee88':'#076e973d');
    }
  }
  land(c,cam);
}
