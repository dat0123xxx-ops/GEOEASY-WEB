/** Local horizontal f-plane experiment, not a globe-scale trajectory or weather forecast.
 * Coordinates: x east, y north, bearings clockwise from north. */
export const EARTH_OMEGA=7.292115e-5;
export const CORIOLIS_MAX_MINUTES=120;
export const CORIOLIS_SPEEDS=[10,15,20,25,30] as const;
export const CORIOLIS_DIRECTIONS=[{value:0,label:'Về Bắc'},{value:90,label:'Về Đông'},{value:180,label:'Về Nam'},{value:270,label:'Về Tây'}] as const;
export interface CoriolisConfig { latitude:number; bearing:number; speed:number; rotating:boolean }
export const DEFAULT_CORIOLIS:CoriolisConfig={latitude:45,bearing:0,speed:25,rotating:true};
export const PLOT_HALF_KM=135;
const radians=(degrees:number)=>degrees*Math.PI/180;
const clamp=(x:number,min:number,max:number)=>Math.max(min,Math.min(max,x));
export function normalizeCoriolis(c:CoriolisConfig):CoriolisConfig{
 return {latitude:clamp(Number.isFinite(c.latitude)?c.latitude:45,-90,90),bearing:((Number.isFinite(c.bearing)?c.bearing:0)%360+360)%360,speed:clamp(Number.isFinite(c.speed)?c.speed:25,10,30),rotating:!!c.rotating};
}
export function coriolisParameter(c:CoriolisConfig){return c.rotating?2*EARTH_OMEGA*Math.sin(radians(c.latitude)):0;}
export function coriolisSample(config:CoriolisConfig,minutes:number){
 const c=normalizeCoriolis(config),t=clamp(Number.isFinite(minutes)?minutes:0,0,CORIOLIS_MAX_MINUTES)*60;
 const f=coriolisParameter(c),a=f*t,b=radians(c.bearing),u0=c.speed*Math.sin(b),v0=c.speed*Math.cos(b);
 // Stable analytical integral even when f approaches zero.
 const sinc=Math.abs(a)<1e-8?1-a*a/6:Math.sin(a)/a;
 const cosc=Math.abs(a)<1e-8?a/2:2*Math.sin(a/2)**2/a;
 const x=(u0*sinc+v0*cosc)*t/1000,y=(v0*sinc-u0*cosc)*t/1000;
 const u=u0*Math.cos(a)+v0*Math.sin(a),v=v0*Math.cos(a)-u0*Math.sin(a);
 const straightX=u0*t/1000,straightY=v0*t/1000,sideKm=x*Math.cos(b)-y*Math.sin(b);
 return {x,y,u,v,accelEast:f*v,accelNorth:-f*u,acceleration:Math.abs(f)*Math.hypot(u,v),straightX,straightY,sideKm,turnDegrees:a*180/Math.PI,speed:Math.hypot(u,v),f,minutes:t/60};
}
export function coriolisSide(c:CoriolisConfig):'phải'|'trái'|'không lệch'{
 const f=coriolisParameter(normalizeCoriolis(c));return f>0?'phải':f<0?'trái':'không lệch';
}
export function latitudeLabel(latitude:number){return latitude===0?'0° · Xích đạo':Math.abs(latitude)+'° '+(latitude>0?'Bắc':'Nam');}
/** Offset the origin against the launch heading so both paths fit a common, equal scale. */
export function plotOrigin(c:CoriolisConfig){
 const b=radians(normalizeCoriolis(c).bearing),d=CORIOLIS_MAX_MINUTES*60*30/2000;
 return {x:-d*Math.sin(b),y:-d*Math.cos(b)};
}
export function coriolisTrace(c:CoriolisConfig,minutes=CORIOLIS_MAX_MINUTES,count=72){
 return Array.from({length:count+1},(_,i)=>coriolisSample(c,minutes*i/count));
}
