import type {Geology} from './navigation';

export type Point=[number,number];
export type View={yaw:number;pitch:number};
export type Mode='block'|'section'|'inside';
export const clamp=(v:number,a=0,b=1)=>Math.max(a,Math.min(v,b));
export const mix=(a:number,b:number,u:number)=>a+(b-a)*u;
export const part=(v:number,a:number,b:number)=>clamp((v-a)/(b-a));
export const smooth=(v:number)=>v*v*(3-2*v);
export const phaseAt=(t:number)=>t<.235?0:t<.5?1:t<.895?2:3;
export const seed=(n:number)=>{
  const f=Math.sin(276.28*n+18.13)*45817.412;
  return f-Math.floor(f);
};
export const startView:View={yaw:.34,pitch:.182};
export const rotate=(yaw:number,pitch:number):View=>({yaw:clamp(yaw,-.58,.58),pitch:clamp(pitch,.065,.32)});
export const edge=450,depth=260,bottom=385;

// Orthographic projection. x is across the cut, y is depth below ground, z points into the block.
export function camera(w:number,h:number,view:View,mode:Mode,kind:Geology){
  const block=mode==='block',inside=mode==='inside';
  const {sin,cos,abs}=Math;
  const yaw=block?view.yaw:0,pitch=block?view.pitch:0;
  const a=cos(yaw),b=sin(yaw),c=cos(pitch),d=sin(pitch);
  const z0=block?depth/2:0;
  const extent=z0*a+edge*abs(b);
  const headroom=inside?-69:block?(kind==='karst'?168:137):87;
  const base=inside?346:bottom;
  const sx=inside?698:2*(edge*a+z0*abs(b))+55;
  const sy=(headroom+base)*c+2*extent*d;
  const s=Math.min(w/sx,(h-62)/sy);
  const ox=w/2-z0*b*s,oy=h/2+(z0*a*d+(headroom-base)*c*.5)*s;
  const p=(x:number,y:number,z=0):Point=>[ox+s*(x*a+z*b),oy+s*(y*c+(x*b-z*a)*d)];
  return {p,s,w,h,a,b,c,d,ox,oy,mode,kind};
}
export type Camera=ReturnType<typeof camera>;

const {sin,cos,exp,pow}=Math;
const bell=(v:number)=>exp(-v*v);
export function surface(kind:Geology,x:number,z=0) {
  const hill=9*sin(x*.011+.004*z)+6*cos(x*.021+z*.017)+3*sin(x*.053-z*.03);
  if(kind==='feralit')return hill-30*bell((x+188)/190)*bell((z-140)/120);
  const dip=40*bell((x+208)/65)*(.75+.25*cos(z*.032));
  const peak=(cx:number,cz:number,r:number,height:number)=>
    height*exp(-pow(Math.hypot((x-cx)/r,(z-cz)/80),3.4));
  return hill+dip-peak(-339,147,71,116)-peak(158,179,96,141)-peak(304,136,60,84)-peak(-22,218,62,83);
}
export function soil(t:number,less:boolean){
  return {
    weathered:.11+.89*smooth(part(t,0,.64))*(less?.73:1),
    pigment:smooth(part(t,.27,.91))*(less?.34:1),
  };
}
export const bedrock=(x:number,u:number)=>102+u*217+9*cos(x*.029)+9*sin(x*.047)+5*cos(x*.068);
export const horizon=(x:number,u:number)=>51+u*172+8*sin(x*.018)+7*cos(x*.04);
export const mineral=(i:number):Point=>[-389+52*i+seed(82+i)*9,45+seed(i+12)*65];
export const soluteCount=24;
export const channels=(less:boolean)=>less?3:8;
export const channelOrigin=(i:number,less:boolean)=>-376+i*(less?376:106);
export function channel(i:number,y:number,less:boolean):Point{
  const x=channelOrigin(i,less);
  return [x+sin(.037*y+i)*8+4*sin(.082*y),y];
}
export function solute(i:number,t:number,less:boolean):Point{
  const x= -400+800*((i+.5)/soluteCount), y=55+seed(i+27)*63;
  const lane=less?Math.round((x+376)/376):Math.floor(i/3);
  const start=.232+.21*seed(i+7);
  const stationary=i%7===0||(less&&Math.abs(x-channelOrigin(lane,less))>39);
  const f=stationary?0:part(t,start,start+.285);
  const v=mix(y,bottom+15,f);
  const point=channel(lane,v,less);
  return f>=.12?point:[mix(x,point[0],smooth(part(f,0,.12))),v];
}
export function cave(t:number,retained:boolean){
  const opening=smooth(part(t,.08,.47));
  const drained=smooth(part(t,.39,.5));
  const growth=retained?0:smooth(part(t,.5,.97));
  return {opening,drained,growth};
}
export const chamberWidth=(open:number)=>52+335*open;
export const seam=(x:number)=>219+8*sin(x*.015)+3*sin(x*.04);
export function caveBounds(x:number,open:number):Point{
  const half=chamberWidth(open),v=clamp(Math.abs(x)/half);
  const weight=pow(1-pow(v,4),.56);
  const amplitude=weight*(4+open*(104+6*sin(x*.04)+4*sin(x*.105)+2*cos(x*.235)));
  return [seam(x)-amplitude*(1+.085*cos(.015*x)),seam(x)+amplitude*.93];
}
// Ceiling and floor grow towards each other. Only the central drip site closes.
export const vents=[-267,-160,-91,21,139,204,282];
export function calcite(i:number,growth:number){
  const x=vents[i], [top,base]=caveBounds(x,1);
  const main=i===3;
  const length=Math.min(1,growth*(main?1.075:[.54,.74,.32,1,.62,.35,.55][i]));
  const share=main?.54:.42+.27*seed(i+32);
  const tip=top+(base-top)*share*length;
  const mound=length>=1?tip:base-(base-top)*(1-share)*length;
  return {x,top,base,length,tip,mound,joined:length>=1};
}
export function drop(i:number,t:number,growth:number){
  const {x,tip,mound,joined}=calcite(i,growth);
  const u=(t*19+i*.362+.68)%1;
  return {x,y:mix(tip,mound,Math.min(1,u/.915)**2),u,visible:!joined&&mound-tip>=9};
}
export const fractX=(y:number)=>-204+8*sin(y*.048)+4*sin(y*.122);
