import {routes,type Loop,type Process} from './cycleModel';

// Metres and elapsed time are intentionally not inferred from this teaching landscape.
// World: x points inland, y points up from sea level, z points towards the cut face.
export type Point = [number, number, number];
export type XY = [number,number];
export type View = {yaw:number;pitch:number};
export const DEFAULT_VIEW:View = {yaw:.14, pitch:.27};
export const HALF_DEPTH = 2.08;
export const bed = -1.4;
export const cap=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
export const orbit=(yaw:number,pitch:number):View=>({yaw:cap(yaw,-.54,.54),pitch:cap(pitch,.1,.48)});
export const riverZ=(x:number)=>.62+.54*Math.sin(2.2*x+.7)+.19*Math.sin(4*x-.17);
export const mouth=-.94;
export const head=3.84;
const square=(v:number)=>v*v;
export const riverLevel=(x:number)=>Math.max(0,(x-mouth)*.118+Math.max(0,Math.min(x,head)-1.5)**2*.105);
function peak(x:number,z:number,cx:number,cz:number,r:number){
  const a=Math.atan2(z-cz,x-cx);
  const d=Math.hypot(x-cx,(z-cz)*1.1)*(1+.118*Math.sin(a*5)+.064*Math.cos(8*a));
  return Math.max(0,1-d/r);
}
export function altitude(x:number,z:number){
  const t=x-mouth;
  if(t<=0)return 0;
  const highland=Math.max(
    peak(x,z,3.38,-.98,2.52)*2.04,peak(x,z,2.04,-1.55,1.76)*1.79,
    peak(x,z,4.62,-.65,1.44)*1.48,peak(x,z,1.32,-.38,1.5)*.86,
    peak(x,z,4.9,1.65,1.55)*.96,peak(x,z,.03,-1.5,1.26)*.63);
  const rough=.055*Math.sin(5*x+z*4)+.035*Math.sin(8*z-4*x)+.017*Math.sin(16*x-6*z);
  const erosion=Math.min(1,Math.abs(z-riverZ(x))*1.68);
  const shoulder=(.22+.085*Math.sin(x*2+z)+rough+highland*(1+rough))*Math.sqrt(erosion);
  return riverLevel(x)+Math.min(1,t*1.52)*shoulder;
}
export const streamWidth=(x:number)=>.064+.115*square((head-x)/(head-mouth));
export function river(t:number):Point{
  const x=head+(mouth-head)*t;
  return [x,riverLevel(x)+.025,riverZ(x)];
}
export function projection(width:number,height:number,view:View,flat:boolean){
  const yaw=flat?0:view.yaw,pitch=flat?0:view.pitch;
  const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
  // Fit the complete cut face and upper clouds even at the steepest rotation.
  const top=Math.max(5.13*cp+sp*(.6*cy+3.87*Math.abs(sy)),4.7*cp+sp*(.45*cy+4.86*Math.abs(sy)));
  const bottom=-bed*cp+sp*(HALF_DEPTH*cy+5.1*Math.abs(sy));
  const scale=Math.min(width/11.65,height/(top+bottom+.63));
  const horizon=height*.5+scale*(top-bottom)*.5;
  const project=([x,y,z]:Point):XY=>[width*.5+(x*cy+z*sy)*scale,horizon+(sp*(z*cy-x*sy)-cp*y)*scale];
  return {scale,project,horizon,width,height,flat,yaw,pitch};
}
export type Camera=ReturnType<typeof projection>;
export function smooth(path:Point[],t:number):Point{
  if(t<=0)return path[0];
  if(t>=1)return path[path.length-1];
  const p=t*(path.length-1),i=Math.floor(p),u=p-i;
  const a=path[Math.max(0,i-1)],b=path[i],c=path[i+1],d=path[Math.min(path.length-1,i+2)];
  const value=(k:number)=>b[k]+.5*u*((c[k]-a[k])+u*((2*a[k]-5*b[k]+4*c[k]-d[k])+u*(-a[k]+3*b[k]-3*c[k]+d[k])));
  return [value(0),value(1),value(2)];
}
export const cloudCenter=(loop:Loop):Point=>loop==='large'?[2.68,4.23,-.54]:[-2.67,3.83,-.2];
export const rootPoint:Point=[.08,altitude(.08,-.52)+.64,-.52];
const side=HALF_DEPTH+.02;
export function snowmelt(t:number):Point{
  // One narrow tributary on the visible mountain face joins the head of the river.
  const x=3.17+(head-3.17)*t-.21*Math.sin(Math.PI*t);
  const z=-.51+(riverZ(head)+.51)*t;
  return [x,altitude(x,z)+.025,z];
}
export function track(kind:Process,t:number,loop:Loop):Point{
  switch(kind){
    case 'evaporation':return smooth([[-3.68,.025,.65],[-3.48,1.1,.45],[-3.67,1.94,.16],[-3.18,loop==='large'?3.04:3.66,-.08]],t);
    case 'wind':return smooth([[-3.18,3.04,-.08],[-1.85,3.76,-.3],[-.1,4.1,-.5],[1.78,4.26,-.58]],t);
    case 'condensation':{
      const [x,y,z]=cloudCenter(loop);
      return [x-1.12+2.24*t,y+.34*Math.sin(t*Math.PI),z+.06];
    }
    case 'rain':return smooth([[2.51,4.17,-.16],[2.42,2.93,-.14],[2.33,altitude(2.33,-.12)+.02,-.12]],t);
    case 'seaRain':return smooth([[-1.98,3.75,-.05],[-2.04,1.9,.13],[-2.11,.025,.26]],t);
    case 'runoff':return river(t);
    case 'aquifer':return smooth([[2.35,altitude(2.35,HALF_DEPTH),side],[2.28,-.16,side],[2.02,-.54,side],[.79,-.69,side],[-.52,-.8,side],[-1.79,-.866,side]],t);
    case 'plants':return smooth([rootPoint,[.24,1.73,-.52],[.02,2.32,-.5],[.55,3.11,-.48],[1.39,3.78,-.54]],t);
  }
}
// Each tag is anchored to a physical feature, including on the front face.
export function anchor(kind:Process,loop:Loop):Point{
  switch(kind){
    case 'evaporation':return [-4.56,1.66,.6];
    case 'wind':return [-.99,4.67,-.4];
    case 'condensation':return loop==='large'?[3.56,4.65,-.38]:[-2.57,4.5,-.2];
    case 'rain':return [1.36,3.02,-.27];
    case 'seaRain':return [-.94,1.86,0];
    case 'plants':return [-1.01,2.03,-.32];
    case 'runoff':return [3.45,.7,1.78];
    case 'aquifer':return [.4,-1.163,side];
  }
}
export function noise(seed:number){
  // Deterministic framing: terrain and plant locations never jump between frames.
  const v=Math.sin(seed*64.987+2.11)*45361.861;
  return v-Math.floor(v);
}

// Keep tap targets disjoint when the projection compresses neighbouring stages.
export function pinLocations(cam:Camera,loop:Loop){
  const result:{id:Process;x:number;y:number;half:number}[]=[];
  const compact=cam.width<=680;
  for(const id of routes[loop]){
    const pos=cam.project(anchor(id,loop));
    const half=compact?21:(id==='wind'||id==='plants'?81:id==='seaRain'?72:62);
    const x=cap(pos[0],half+3,cam.width-half-3);
    let y=cap(pos[1],24,cam.height-24);
    for(let i=0;i<12;i++){
      const overlap=result.find(tag=>Math.abs(tag.x-x)<tag.half+half&&Math.abs(tag.y-y)<45);
      if(!overlap)break;
      const above=overlap.y-46,below=overlap.y+46;
      y=below>cam.height-24||(above>=24&&pos[1]<overlap.y)?above:below;
    }
    result.push({id,x,y,half});
  }
  return result;
}
