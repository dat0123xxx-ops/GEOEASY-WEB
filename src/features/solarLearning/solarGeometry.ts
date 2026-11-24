export interface SolarConfig { orbitDeg:number; tiltDeg:number; latitudeDeg:number; solarHour:number; }
export const DEFAULT_SOLAR_CONFIG:Readonly<SolarConfig>=Object.freeze({orbitDeg:0,tiltDeg:23.5,latitudeDeg:35,solarHour:12});
export const SOLAR_ROUTE='/mo-hinh-3d/trai-dat-mat-troi';
export const SOLAR_LESSONS=['geo6-b07','geo6-b08','geo10-b05'] as const;
export function solarLessonHref(id:string){return SOLAR_LESSONS.includes(id as typeof SOLAR_LESSONS[number])?`/lop/${id.startsWith('geo6')?6:10}/${id}#section-self-check`:null;}
export function solarModelHref(id:string){return `${SOLAR_ROUTE}?from=${encodeURIComponent(id)}&che-do=${id==='geo6-b07'?'tu-quay':'mua'}`;}
const rad=Math.PI/180;
const finite=(n:number,fallback:number)=>Number.isFinite(n)?n:fallback;
const wrap=(n:number,period:number)=>((n%period)+period)%period;
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
export function normalizeSolar(c:SolarConfig):SolarConfig{return{
 orbitDeg:wrap(finite(c.orbitDeg,0),360),tiltDeg:clamp(finite(c.tiltDeg,23.5),0,30),
 latitudeDeg:clamp(finite(c.latitudeDeg,35),-90,90),solarHour:wrap(finite(c.solarHour,12),24),
};}
type Vector=[number,number,number];
const dot=(a:Vector,b:Vector)=>a.reduce((sum,v,i)=>sum+v*b[i],0);
const cross=(a:Vector,b:Vector):Vector=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=(v:Vector):Vector=>{const length=Math.hypot(...v);return v.map(x=>x/length) as Vector;};

/** Geometric centre of the Sun, circular orbit; excludes refraction and civil time. */
export function geometricDayHours(latitudeDeg:number,declinationDeg:number):number|null{
 const phi=latitudeDeg*rad,delta=declinationDeg*rad;
 const a=Math.sin(phi)*Math.sin(delta),b=Math.cos(phi)*Math.cos(delta);
 if(Math.abs(b)<1e-12)return a>1e-12?24:a< -1e-12?0:null;
 const limit=-a/b;
 if(limit<=-1)return 24;
 if(limit>=1)return 0;
 return 2*Math.acos(limit)/rad/15;
}
export function solarState(input:SolarConfig){
 const config=normalizeSolar(input),angle=config.orbitDeg*rad,epsilon=config.tiltDeg*rad;
 const sunDirection:Vector=[Math.cos(angle),0,-Math.sin(angle)];
 const axis:Vector=[Math.sin(epsilon),Math.cos(epsilon),0];
 const sinDelta=clamp(dot(axis,sunDirection),-1,1),declinationDeg=Math.asin(sinDelta)/rad;
 const noon=unit(sunDirection.map((v,i)=>v-sinDelta*axis[i]) as Vector);
 const east=cross(axis,noon),phi=config.latitudeDeg*rad,hourAngle=(config.solarHour-12)*15*rad;
 const observer:Vector=axis.map((v,i)=>Math.sin(phi)*v+Math.cos(phi)*(Math.cos(hourAngle)*noon[i]+Math.sin(hourAngle)*east[i])) as Vector;
 const cosineZenith=clamp(dot(observer,sunDirection),-1,1);
 const screenUp=unit(axis.map((v,i)=>v-sinDelta*sunDirection[i]) as Vector);
 return{config,axis,sunDirection,observer,declinationDeg,
  altitudeDeg:Math.asin(cosineZenith)/rad,
  illumination:cosineZenith>1e-10?'day':cosineZenith< -1e-10?'night':'horizon',
  dayHours:geometricDayHours(config.latitudeDeg,declinationDeg),
  northDayHours:geometricDayHours(Math.abs(config.latitudeDeg),declinationDeg),
  southDayHours:geometricDayHours(-Math.abs(config.latitudeDeg),declinationDeg),
  diagramPoint:{x:cosineZenith,y:dot(observer,screenUp)},
 };
}
export function captureSolarTrial(config:SolarConfig){
 const state=solarState(config);
 return Object.freeze({config:Object.freeze({...state.config}),northDayHours:state.northDayHours,southDayHours:state.southDayHours});
}
export type SolarTrial=ReturnType<typeof captureSolarTrial>;
export function compareSolarTrials(a:SolarTrial,b:SolarTrial):string[]{
 const changed:string[]=[];
 if(a.config.orbitDeg!==b.config.orbitDeg)changed.push('vị trí quỹ đạo');
 if(a.config.latitudeDeg!==b.config.latitudeDeg)changed.push('vĩ độ');
 if(a.config.solarHour!==b.config.solarHour)changed.push('giờ Mặt Trời');
 if(a.config.tiltDeg===b.config.tiltDeg)changed.push('hai độ nghiêng đang giống nhau');
 return changed;
}
export const latitudeLabel=(value:number)=>value===0?'Xích đạo (0°)':`${Math.abs(value)}° ${value>0?'Bắc':'Nam'}`;
export const dayHoursLabel=(hours:number|null)=>hours===null?'Sát chân trời':`${hours.toFixed(1)} giờ`;
