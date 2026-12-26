import React,{useId} from 'react';
import {formatTerrainNumber as fmt,terrainBounds,terrainColor,terrainTriangles,type TerrainData,type ContourSegment,type TerrainPoint,type TerrainRoute} from './terrainGeometry';

export function TerrainMap({data,contours,routes,a,b,showContours}:{data:TerrainData;contours:ContourSegment[];routes:TerrainRoute[];a:TerrainPoint;b:TerrainPoint;showContours:boolean}){
 const uid=useId(),bounds=terrainBounds(data),scale=360/Math.max(bounds.width,bounds.depth),x=(v:number)=>90+v*scale,y=(v:number)=>398-v*scale;
 const labels=[...new Set(contours.map(c=>c.level))].map(level=>contours.find(c=>c.level===level)!);
 return <svg className="ge-terrain-map" viewBox="0 0 580 454" role="img" aria-labelledby={`${uid}-title ${uid}-desc`}>
  <title id={`${uid}-title`}>{`Bản đồ địa hình giả định: ${data.name}`}</title><desc id={`${uid}-desc`}>Nhìn từ trên, phía bắc ở trên. Các tuyến có cùng A và B. Màu là cao độ; đường đồng mức có nhãn mét. Dùng bảng và bộ chọn mốc để đọc chính xác.</desc>
  {terrainTriangles(data).map((t,i)=><polygon key={i} points={t.map(p=>`${x(p.x)},${y(p.y)}`).join(' ')} fill={terrainColor(t.reduce((n,p)=>n+p.height,0)/3)} stroke="none"/>)}
  {Array.from({length:data.heights[0].length},(_,i)=><path key={`x${i}`} d={`M${x(i*data.spacing)} ${y(0)}V${y(bounds.depth)}`} stroke="#364b3e" opacity=".18"/>)}
  {Array.from({length:data.heights.length},(_,i)=><path key={`y${i}`} d={`M${x(0)} ${y(i*data.spacing)}H${x(bounds.width)}`} stroke="#364b3e" opacity=".18"/>)}
  {showContours&&<g stroke="#283a2e" fill="none" strokeWidth="1.6">{contours.map((c,i)=><path key={i} d={`M${x(c.a.x)} ${y(c.a.y)}L${x(c.b.x)} ${y(c.b.y)}`}/>)}</g>}
  {routes.map((route,i)=><polyline key={route.id} points={route.samples.map(p=>`${x(p.x)},${y(p.y)}`).join(' ')} fill="none" stroke={i===0?'#1c1c1b':'#7b3b18'} strokeWidth="4" strokeDasharray={i===0?undefined:'10 5'}/>)}
  {routes.map((route,i)=>route.horizontalLength>0&&<polyline className="ge-flow-trace ge-route-trace" key={'trace'+route.id}
   points={route.samples.map(p=>`${x(p.x)},${y(p.y)}`).join(' ')} fill="none" pathLength="100" stroke={i===0?'#28edef':'#ff952e'} strokeWidth="3.6" strokeLinecap="round" strokeDasharray="14 86"/>)}
  {showContours&&labels.map(c=>{const xx=x((c.a.x+c.b.x)/2),yy=y((c.a.y+c.b.y)/2);return <g key={c.level}><rect x={xx-30} y={yy-13} width="60" height="25" rx="2" fill="#f3f1e6"/><text x={xx} y={yy+5} fill="#1c1c1b" textAnchor="middle" fontSize="16">{c.level} m</text></g>;})}
  {([['A',a],['B',b]] as const).map(([label,p],i)=><g key={label}><circle cx={x(p.x)} cy={y(p.y)} r="9" fill={i===0?'#1c1c1b':'#7b3b18'} stroke="#f4f2e8" strokeWidth="2"/><rect x={x(p.x)-12} y={y(p.y)-34} width="24" height="21" fill="#f3f1e6"/><text x={x(p.x)} y={y(p.y)-18} textAnchor="middle" fill="#1c1c1b" fontWeight="700">{label}</text></g>)}
  <g fill="currentColor" fontSize="16"><text x={x(0)} y="428">X: Đông · 0 m</text><text x={x(bounds.width)} y="428" textAnchor="end">{bounds.width} m</text><text x="90" y="24">Y: Bắc ↑ · {bounds.depth} m</text><text x="43" y="402">0 m</text></g>
 </svg>;
}

export function TerrainProfiles({data,routes}:{data:TerrainData;routes:TerrainRoute[]}){
 const uid=useId(),bounds=terrainBounds(data),distance=Math.max(1,...routes.map(r=>r.horizontalLength)),low=Math.floor(bounds.min/100)*100-100,high=Math.ceil(bounds.max/100)*100+100;
 const x=(v:number)=>60+v/distance*470,y=(v:number)=>238-(v-low)/(high-low)*180;
 return <svg className="ge-terrain-profile" viewBox="0 0 580 300" role="img" aria-labelledby={`${uid}-title ${uid}-desc`}>
  <title id={`${uid}-title`}>Lát cắt của hai tuyến theo cự li ngang tích lũy</title><desc id={`${uid}-desc`}>Trục ngang là cự li ngang theo từng tuyến, mét. Trục đứng là cao độ, mét. Hai trục có thang riêng; các số liệu không đổi khi phóng đại cảnh 3D.</desc>
  {Array.from({length:Math.round((high-low)/100)+1},(_,i)=>low+i*100).map(h=><g key={h}><path d={`M60 ${y(h)}H530`} stroke="currentColor" opacity=".16"/><text x="52" y={y(h)+4} textAnchor="end" fontSize="16" fill="currentColor">{fmt(h)}</text></g>)}
  <path d="M60 48V238H540" fill="none" stroke="currentColor"/>
  {routes.map((r,i)=><polyline key={r.id} fill="none" stroke={i===0?'var(--color-text)':'var(--color-warning)'} strokeWidth="3" strokeDasharray={i===0?undefined:'9 5'} points={r.samples.map(p=>`${x(p.distance)},${y(p.height)}`).join(' ')}/>)}
  <g fill="currentColor" fontSize="16"><text x="60" y="30">Cao độ (m)</text><text x="60" y="261">0</text><text x="530" y="261" textAnchor="end">{fmt(distance)}</text><text x="295" y="286" textAnchor="middle">Cự li ngang tích lũy dọc từng tuyến (m)</text></g>
 </svg>;
}
