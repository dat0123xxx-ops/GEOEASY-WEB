import {BoundaryKind} from '../types/earthSystems';

export function globePoint(longitude:number,latitude:number,radius=2):[number,number,number]{
  if(![longitude,latitude,radius].every(Number.isFinite)||Math.abs(latitude)>90||radius<=0)throw new Error('Tọa độ cầu không hợp lệ.');
  const lon=longitude*Math.PI/180,lat=latitude*Math.PI/180;
  return [radius*Math.cos(lat)*Math.sin(lon),radius*Math.sin(lat),radius*Math.cos(lat)*Math.cos(lon)];
}
/** Interpolate over the short spherical arc, including across the date line. */
export function globeArc(a:number[],b:number[],radius=2,maxDegrees=1):[number,number,number][]{
  const pa=globePoint(a[0],a[1],1),pb=globePoint(b[0],b[1],1),dot=Math.min(1,Math.max(-1,pa.reduce((s,v,i)=>s+v*pb[i],0))),angle=Math.acos(dot);
  const count=Math.max(1,Math.ceil(angle*180/Math.PI/maxDegrees));
  if(angle<1e-8)return [pa.map(v=>v*radius) as [number,number,number],pb.map(v=>v*radius) as [number,number,number]];
  if(Math.PI-angle<1e-6)throw new Error('Cần chia đoạn đối cực trước khi nội suy.');
  return Array.from({length:count+1},(_,i)=>{const t=i/count,wa=Math.sin((1-t)*angle)/Math.sin(angle),wb=Math.sin(t*angle)/Math.sin(angle);return pa.map((v,j)=>(wa*v+wb*pb[j])*radius) as [number,number,number];});
}
export function boundaryPose(kind:BoundaryKind,progress:number){
  if(kind==='other')throw new Error('Không tự gán kiểu chuyển động cho ranh giới chưa phân loại.');
  const t=Math.max(0,Math.min(1,Number.isFinite(progress)?progress:0));
  if(kind==='divergent')return {leftX:-.85-t*.4,rightX:.85+t*.4,leftZ:0,rightZ:0,depth:0};
  if(kind==='transform')return {leftX:-.8,rightX:.8,leftZ:t*.55,rightZ:-t*.55,depth:0};
  return {leftX:-.95+t*.25,rightX:.95-t*.2,leftZ:0,rightZ:0,depth:.25+t*.65};
}
