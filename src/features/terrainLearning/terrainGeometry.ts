export interface TerrainPoint {x:number;y:number;}
export interface TerrainSample extends TerrainPoint {height:number;}
export interface TerrainData {id:string;name:string;description:string;spacing:number;heights:readonly (readonly number[])[];}
export {TERRAIN_ROUTE,TERRAIN_LESSONS,terrainLessonHref,terrainModelHref} from './terrainNavigation';
const hill=[
 [100,100,100,100,100,100,100],
 [100,150,180,200,180,150,100],
 [100,180,250,300,250,180,100],
 [100,200,300,400,300,200,100],
 [100,180,250,300,250,180,100],
 [100,150,180,200,180,150,100],
 [100,100,100,100,100,100,100],
] as const;
export const TERRAIN_DATASETS:readonly TerrainData[]=[
 {id:'hill',name:'Đồi giữa ô đất',description:'Đỉnh giữa cao 400 m; rìa phía nam ở 100 m. Dữ liệu học tập giả định.',spacing:100,heights:hill},
 {id:'ridge',name:'Dải địa hình nâng cao',description:'Dải cao theo hướng bắc–nam; rìa phía nam cũng có chênh cao. Dữ liệu giả định.',spacing:100,heights:hill.map((row,r)=>row.map((h,c)=>100+(h-100)*.5+[0,30,80,140,80,30,0][c]+r*5))},
 {id:'flat',name:'Mặt phẳng cao 100 m',description:'Mọi điểm cùng cao 100 m: kiểm lại nhận xét về độ dốc và đồng mức.',spacing:100,heights:hill.map(row=>row.map(()=>100))},
];
export const terrainById=(id:string)=>TERRAIN_DATASETS.find(d=>d.id===id)??TERRAIN_DATASETS[0];
export function terrainBounds(d:TerrainData){return{width:(d.heights[0].length-1)*d.spacing,depth:(d.heights.length-1)*d.spacing,min:Math.min(...d.heights.flat()),max:Math.max(...d.heights.flat())};}
export function terrainNodes(d:TerrainData):TerrainSample[]{return d.heights.flatMap((row,r)=>row.map((height,c)=>({x:c*d.spacing,y:r*d.spacing,height})));}
export function terrainNode(d:TerrainData,index:number):TerrainSample{
 const nodes=terrainNodes(d),safe=Number.isInteger(index)&&index>=0&&index<nodes.length?index:0;return nodes[safe];
}
export function terrainTriangles(d:TerrainData):[TerrainSample,TerrainSample,TerrainSample][]{
 const result:[TerrainSample,TerrainSample,TerrainSample][]=[];
 for(let r=0;r<d.heights.length-1;r++)for(let c=0;c<d.heights[0].length-1;c++){
  const p=(rr:number,cc:number)=>({x:cc*d.spacing,y:rr*d.spacing,height:d.heights[rr][cc]});
  result.push([p(r,c),p(r,c+1),p(r+1,c+1)],[p(r,c),p(r+1,c+1),p(r+1,c)]);
 }
 return result;
}
/** Piecewise planar interpolation on the exact triangles used by both displays. */
export function terrainHeight(d:TerrainData,point:TerrainPoint){
 const b=terrainBounds(d),x=Math.max(0,Math.min(b.width,Number.isFinite(point.x)?point.x:0)),y=Math.max(0,Math.min(b.depth,Number.isFinite(point.y)?point.y:0));
 const c=Math.min(d.heights[0].length-2,Math.floor(x/d.spacing)),r=Math.min(d.heights.length-2,Math.floor(y/d.spacing));
 const u=x/d.spacing-c,v=y/d.spacing-r,h=d.heights;
 return v<=u?h[r][c]+(h[r][c+1]-h[r][c])*u+(h[r+1][c+1]-h[r][c+1])*v
  :h[r][c]+(h[r+1][c+1]-h[r+1][c])*u+(h[r+1][c]-h[r][c])*v;
}
export interface ContourSegment {level:number;a:TerrainPoint;b:TerrainPoint;}
export function terrainContours(d:TerrainData,interval:number):ContourSegment[]{
 if(!Number.isFinite(interval)||interval<=0)return[];
 const bounds=terrainBounds(d),segments:ContourSegment[]=[],seen=new Set<string>(),epsilon=1e-7;
 // Flat triangles have no unique isoline; adjoining non-flat triangles supply plateau boundaries.
 for(let level=Math.ceil(bounds.min/interval)*interval;level<=bounds.max;level+=interval){
  for(const triangle of terrainTriangles(d)){
   if(triangle.every(p=>Math.abs(p.height-level)<epsilon))continue;
   const intersections:TerrainPoint[]=[];
   const add=(p:TerrainPoint)=>{if(!intersections.some(q=>Math.hypot(p.x-q.x,p.y-q.y)<epsilon))intersections.push({x:p.x,y:p.y});};
   for(let i=0;i<3;i++){
    const a=triangle[i],b=triangle[(i+1)%3],da=a.height-level,db=b.height-level;
    if(Math.abs(da)<epsilon)add(a);
    if(da*db<0&&Math.abs(da)>=epsilon&&Math.abs(db)>=epsilon){const t=(level-a.height)/(b.height-a.height);add({x:a.x+t*(b.x-a.x),y:a.y+t*(b.y-a.y)});}
   }
   if(intersections.length!==2)continue;
   const [a,b]=intersections,key=[a,b].map(p=>`${p.x.toFixed(6)},${p.y.toFixed(6)}`).sort().join('|')+`:${level}`;
   if(!seen.has(key)){seen.add(key);segments.push({level,a,b});}
  }
 }
 return segments;
}
/** Split at grid lines and triangle diagonals, so each profile leg is exactly planar. */
export function terrainProfile(d:TerrainData,path:readonly TerrainPoint[]){
 const samples:(TerrainSample&{distance:number})[]=[];let distance=0;
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy);
  if(length<1e-9)continue;
  const cuts=[0,1],split=(start:number,delta:number,min:number,max:number)=>{
   if(Math.abs(delta)<1e-9)return;
   for(let k=min;k<=max;k++){const t=(k*d.spacing-start)/delta;if(t>1e-9&&t<1-1e-9)cuts.push(t);}
  };
  split(a.x,dx,0,d.heights[0].length-1);split(a.y,dy,0,d.heights.length-1);
  split(a.x-a.y,dx-dy,-d.heights.length+1,d.heights[0].length-1);
  const sorted=cuts.sort((x,y)=>x-y).filter((t,j,list)=>j===0||t-list[j-1]>1e-9);
  for(const t of sorted){
   if(samples.length&&t===0)continue;
   const point={x:a.x+t*dx,y:a.y+t*dy};samples.push({...point,height:terrainHeight(d,point),distance:distance+t*length});
  }
  distance+=length;
 }
 if(!samples.length&&path[0])samples.push({...path[0],height:terrainHeight(d,path[0]),distance:0});
 return samples;
}
export function terrainRoute(d:TerrainData,id:'direct'|'rim',a:TerrainPoint,b:TerrainPoint){
 const same=Math.hypot(a.x-b.x,a.y-b.y)<1e-9;
 const path=same?[a]:id==='direct'?[a,b]:[a,{x:a.x,y:0},{x:b.x,y:0},b],samples=terrainProfile(d,path);
 let surfaceLength=0,ascent=0,maxGrade=0;
 for(let i=1;i<samples.length;i++){
  const run=samples[i].distance-samples[i-1].distance,rise=samples[i].height-samples[i-1].height;
  surfaceLength+=Math.hypot(run,rise);ascent+=Math.max(0,rise);if(run>1e-9)maxGrade=Math.max(maxGrade,Math.abs(rise)/run*100);
 }
 return{id,label:id==='direct'?'Tuyến thẳng A–B':'Tuyến qua rìa phía nam',samples,horizontalLength:samples.at(-1)?.distance??0,surfaceLength,ascent,maxGrade};
}
export type TerrainRoute=ReturnType<typeof terrainRoute>;
export function routeFacts(routes:readonly TerrainRoute[]){
 return routes.flatMap(route=>([
  ['horizontalLength','Cự li ngang','m'],['surfaceLength','Dài trên bề mặt','m'],['ascent','Tổng đi lên','m'],['maxGrade','Dốc lớn nhất','%'],
 ] as const).map(([metric,label,unit])=>({id:`${route.id}:${metric}`,route:route.id,label:`${route.label} · ${label}: ${formatTerrainNumber(route[metric])} ${unit}`})));
}
export const formatTerrainNumber=(n:number)=>n.toLocaleString('vi-VN',{maximumFractionDigits:1});
export function terrainColor(height:number){const t=Math.max(0,Math.min(1,(height-100)/500));return `rgb(${Math.round(134+103*t)},${Math.round(189-35*t)},${Math.round(120-35*t)})`;}
