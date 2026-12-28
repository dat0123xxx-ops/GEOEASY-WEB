import {clamp,ease,mix,outcome,progress,span,type Experiment} from './model';

export type Point=[number,number,number];
export type XY=[number,number];
export type View={yaw:number;pitch:number};
export const initialView:View={yaw:-.155,pitch:.465};
export const orbit=(yaw:number,pitch:number):View=>({yaw:clamp(yaw,-.44,.42),pitch:clamp(pitch,.29,.75)});
export const D=2.28, edge=5.14, bed=-1.02, mouth=3.1, join=-2.19;
const {sin,cos}=Math;
export function noise(i:number){
  const u=sin(i*273.124+4.651)*45121.765;
  return u-Math.floor(u);
}
export function camera(w:number,h:number,view:View,map:boolean){
  const yaw=map?0:view.yaw,pitch=map?Math.PI/2:view.pitch;
  const sy=sin(yaw),cy=cos(yaw),sp=sin(pitch),cp=cos(pitch);
  const depth=D*cy+edge*Math.abs(sy);
  const below=depth*sp-bed*cp;
  const above=depth*sp+3.8*cp+(map?0:.31);
  const s=Math.min(w/11.65,h/(above+below+.96));
  const mid=h*.5+(above-below)*s*.5;
  const project=([x,y,z]:Point):XY=>[w*.5+s*(x*cy+z*sy),mid+s*(sp*(z*cy-x*sy)-cp*y)];
  return {s,mid,project,w,h,map,yaw,pitch,depth:([x,,z]:Point)=>z*cy-x*sy};
}
export type Camera=ReturnType<typeof camera>;
export const level=(x:number)=>.048*Math.max(0,mouth-x)+.055*Math.max(0,1.25-x)**2;
export const centre=(x:number)=>.32+.55*sin(1.74*x-.18)+.17*cos(2.42*x+.2);
export const width=(x:number)=>(.175+.15*span(x,-edge,.9)+.2*ease(span(x,1.6,mouth))+.38*span(x,mouth,edge))*clamp((x-join+.24)/.26);
export const along=(u:number)=>mix(join,4.85,u);
export function river(x:number,lane=0):Point{
  const z=x<=mouth?centre(x):centre(mouth)+(x-mouth)*.25;
  return [x,level(x),z+lane*width(x)];
}
// The surface is sampled in strips outward from each bank. A common centreline
// keeps the particles, edges of the mesh and current aligned at every rotation.
export function bank(x:number,z:number){
  const off=z-centre(x),d=Math.max(0,Math.abs(off)-width(x));
  const back=off<0,peak=(cx:number,cz:number,r:number)=>Math.max(0,1-Math.hypot(x-cx,z-cz)/r);
  const ridge=back?Math.max(
    1.58*peak(-2.55,-1.76,2.3),1.7*peak(-.37,-1.94,1.98),
    1.32*peak(.99,-1.48,1.54),1.04*peak(1.96,-1.93,1.51)
  ):.46*peak(-.7,2.24,1.5)+.11*peak(1.86,2.09,1.38);
  const detail=sin(6*x+z)*.038+cos(3*x-6*z)*.035+.017*sin(15*x+9*z);
  const bluff=back?.19:.13;
  const high=clamp((join-x)*1.45);
  const valley=mix(Math.min(1,Math.sqrt(d)*1.24),1,high);
  return level(x)+clamp((mouth-x)*2.4)*valley*
    (bluff+ridge*(1+detail)+detail+.14*clamp((-x-1)/2));
}
// Inclined rock face. Its toe coincides exactly with the start of river transport.
export function face(t:number,side=0):Point{
  const x=mix(-3.72,join,t), end=river(join);
  return [x+.64*side, mix(3.29,end[1],t)+side*.057, mix(centre(join)-1.04,end[2],t)-.72*side];
}
export const fissureT=.35;
export function slope(loss:number,lane=0):Point{
  const t=mix(fissureT,1,loss);
  return face(t,(.084*Math.sin(loss*Math.PI*2.45)+lane*.13)*Math.sin(loss*Math.PI));
}
export function destination(e:Experiment){
  return river(along(outcome(e).u),.44);
}
export function material(t:number,e:Experiment,index=0):Point{
  const offset=index===0?0:(noise(index*3)-.5)*.095;
  const p=progress(t,offset);
  const lane=index===0?0:noise(index*7)*2-1;
  if(p.loss<1)return slope(p.loss,lane);
  const delta=index===0?0:(noise(index*11)-.5)*.061;
  const u=p.travel*(outcome(e).u+delta);
  const drift=(lane*.37+.068*sin(12*u))*sin(Math.PI*p.travel)+(.44+lane*.283)*ease(span(p.travel,.72,1));
  const point=river(along(u),drift);
  const hop=e.grain==='fine'?.028:.087*Math.abs(sin(p.travel*43+lane));
  point[1]+=hop*sin(Math.PI*p.travel);
  return point;
}
export function stagePoints(e:Experiment):Point[]{
  return [slope(0),slope(.78),river(along(outcome(e).u*.49)),destination(e)];
}
// Separate four navigation targets from the tracked particle and each other.
export function pins(cam:Camera,e:Experiment){
  return stagePoints(e).map((pt,i)=>{
    const x=cam.w*[.134,.361,.596,.858][i];
    const [px,py]=cam.project(pt);
    const y=cam.h*(cam.map?.115:.083);
    return {x,y,px,py};
  });
}
