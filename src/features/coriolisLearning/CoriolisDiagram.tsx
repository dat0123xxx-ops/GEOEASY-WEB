import React,{useId,useMemo} from 'react';
import {CORIOLIS_MAX_MINUTES,coriolisSample,coriolisTrace,coriolisSide,latitudeLabel,plotOrigin,PLOT_HALF_KM,EARTH_OMEGA,type CoriolisConfig} from './coriolisModel';
export const CORIOLIS_COLORS={path:'#36d9e9',reference:'#e6edf5',velocity:'#f8b66b',force:'#ed9cf0',north:'#71e5ff',south:'#ffbc82'};
const SIZE=340,LEFT=51,TOP=39,S=SIZE/(2*PLOT_HALF_KM);
export function CoriolisDiagram({config,minutes}:{config:CoriolisConfig;minutes:number}){
 const id=useId().replace(/:/g,''),origin=plotOrigin(config),s=coriolisSample(config,minutes);
 const all=useMemo(()=>coriolisTrace(config),[config]),end=all.at(-1)!,partial=all.slice(0,Math.ceil(s.minutes/CORIOLIS_MAX_MINUTES*(all.length-1)));
 partial.push(s);
 const X=(x:number)=>LEFT+SIZE/2+(x+origin.x)*S,Y=(y:number)=>TOP+SIZE/2-(y+origin.y)*S;
 const line=(samples:typeof all)=>samples.map((p,i)=>(i?'L':'M')+`${X(p.x).toFixed(2)} ${Y(p.y).toFixed(2)}`).join(' ');
 const heading=Math.atan2(s.v,s.u),arrowLen=22,ax=X(s.x)+Math.cos(heading)*arrowLen,ay=Y(s.y)-Math.sin(heading)*arrowLen;
 const forceLen=s.acceleration>1e-12?Math.max(7,30*s.acceleration/(2*EARTH_OMEGA*30)):0,fx=X(s.x)+(s.accelEast/(s.acceleration||1))*forceLen,fy=Y(s.y)-(s.accelNorth/(s.acceleration||1))*forceLen;
 return <svg className="ge-coriolis-diagram" viewBox="0 0 442 426" role="img" aria-label={`Đường chuyển động tại ${latitudeLabel(config.latitude)}: ${coriolisSide(config)==='không lệch'?'không lệch':('lệch '+coriolisSide(config))} so với hướng ban đầu. Nét đứt là đường thẳng tham chiếu, nét liền là đường theo mô hình.`}>
 <defs>
  <linearGradient id={id+'bg'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#102d40"/><stop offset="1" stopColor="#071b2c"/></linearGradient>
  <marker id={id+'arr'} markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill={CORIOLIS_COLORS.velocity}/></marker>
  <marker id={id+'force'} markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill={CORIOLIS_COLORS.force}/></marker>
 </defs>
 <rect width="442" height="426" rx="12" fill={`url(#${id}bg)`}/>
 <text x="20" y="23" fill="#b1cadd" fontSize="13" fontWeight="600">Mặt phẳng địa phương · Nhìn từ trên</text>
 <rect x={LEFT} y={TOP} width={SIZE} height={SIZE} fill="#0b2537" stroke="#466576"/>
 {[-120,-90,-60,-30,0,30,60,90,120].map(d=><g key={d} stroke={d===0?'#6e8c9a':'#2b4859'} strokeWidth={d===0?1.3:.8} opacity=".85"><line x1={LEFT+SIZE/2+d*S} y1={TOP} x2={LEFT+SIZE/2+d*S} y2={TOP+SIZE}/><line x1={LEFT} y1={TOP+SIZE/2+d*S} x2={LEFT+SIZE} y2={TOP+SIZE/2+d*S}/></g>)}
 <g fontSize="13" fill="#d5e9f1" fontWeight="650" textAnchor="middle"><text x="221" y="55">Bắc</text><text x="221" y="371">Nam</text><text x="27" y="213">Tây</text><text x="415" y="213">Đông</text></g>
 <path d={`M${X(0)} ${Y(0)}L${X(end.straightX)} ${Y(end.straightY)}`} stroke={CORIOLIS_COLORS.reference} strokeDasharray="6 6" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
 <path d={line(all)} stroke={CORIOLIS_COLORS.path} strokeWidth="2.4" opacity=".27" fill="none" strokeLinecap="round"/>
 <path d={line(partial)} stroke={CORIOLIS_COLORS.path} strokeWidth="4.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
 {minutes>0&&<path d={line(partial)} pathLength={100} stroke="#aeffff" strokeWidth="2" fill="none" strokeDasharray={`0 ${Math.max(0,100-22*CORIOLIS_MAX_MINUTES/minutes)} 100 0`} strokeLinecap="round"/>}
 {minutes>0&&Math.abs(s.sideKm)>.02&&<line x1={X(s.straightX)} y1={Y(s.straightY)} x2={X(s.x)} y2={Y(s.y)} stroke="#90a6b5" strokeWidth="1.2" strokeDasharray="3 5"/>}
 <circle cx={X(0)} cy={Y(0)} r="5" fill="#0b2537" stroke="#fff" strokeWidth="2"/>
 <circle cx={X(s.straightX)} cy={Y(s.straightY)} r="5" fill="#0b2537" stroke={CORIOLIS_COLORS.reference} strokeWidth="2"/>
 <circle cx={X(s.x)} cy={Y(s.y)} r="10" fill={CORIOLIS_COLORS.path} opacity=".18"/>
 <circle cx={X(s.x)} cy={Y(s.y)} r="4.8" fill={CORIOLIS_COLORS.path} stroke="#061e2c" strokeWidth="1.2"/>
 <line x1={X(s.x)} y1={Y(s.y)} x2={ax} y2={ay} stroke={CORIOLIS_COLORS.velocity} strokeWidth="2.6" markerEnd={`url(#${id}arr)`}/>
 {forceLen>3&&<line x1={X(s.x)} y1={Y(s.y)} x2={fx} y2={fy} stroke={CORIOLIS_COLORS.force} strokeWidth="2.6" markerEnd={`url(#${id}force)`}/> }
 <g stroke="#d0e4ee" fill="none" strokeWidth="1.5"><path d={`M60 395v7m0-3h${60*S}m0-4v7`}/></g><text x={60+30*S} y="416" fontSize="12" textAnchor="middle" fill="#c6dbe6">60 km</text>
 <text x="421" y="405" textAnchor="end" fill="#d5e9f1" fontSize="13">{latitudeLabel(config.latitude)}</text>
 </svg>;
}
