import {terrainHeight,type TerrainData} from '../terrainLearning/terrainGeometry';

const valley=(x:number)=>x<=150?200-x*2/3:x<=300?100+(x-150)*2:x<=450?400-(x-300)*2:100+(x-450)*2/3;
export const WATERSHED_TERRAIN:TerrainData={id:'two-basins',name:'Hai lưu vực cạnh nhau',description:'Địa hình giả định 600 × 600 m; đường phân thủy ở giữa; hai cửa ra ở phía nam.',spacing:50,heights:Array.from({length:13},(_,r)=>Array.from({length:13},(_,c)=>valley(c*50)+r*20))};
export const CELL_SIZE=100,CELL_AREA=10000,GRID_SIZE=6;
export interface FlowCell {id:number;x:number;y:number;height:number;next:number|null;outlet:number;}
export function watershedCells():FlowCell[]{
 const cells:FlowCell[]=Array.from({length:GRID_SIZE*GRID_SIZE},(_,id)=>{const x=(id%GRID_SIZE+.5)*CELL_SIZE,y=(Math.floor(id/GRID_SIZE)+.5)*CELL_SIZE;return{id,x,y,height:terrainHeight(WATERSHED_TERRAIN,{x,y}),next:null,outlet:-1};});
 for(const cell of cells){
  const r=Math.floor(cell.id/GRID_SIZE),c=cell.id%GRID_SIZE;let best=0;
  for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
   const rr=r+dr,cc=c+dc;if((!dr&&!dc)||rr<0||cc<0||rr>=GRID_SIZE||cc>=GRID_SIZE)continue;
   const candidate=cells[rr*GRID_SIZE+cc],slope=(cell.height-candidate.height)/Math.hypot(candidate.x-cell.x,candidate.y-cell.y);
   if(slope>best+1e-10){best=slope;cell.next=candidate.id;}
  }
 }
 for(const cell of cells){let current=cell;const visited=new Set<number>();while(current.next!==null){if(visited.has(current.id))throw new Error('Drainage cycle');visited.add(current.id);current=cells[current.next];}cell.outlet=current.id;}
 return cells;
}
export const FLOW_CELLS=watershedCells();
export const OUTLETS=[...new Set(FLOW_CELLS.map(c=>c.outlet))].sort((a,b)=>a-b);
export type BasinId='west'|'east';
export const basinCells=(basin:BasinId)=>FLOW_CELLS.filter(c=>c.outlet===OUTLETS[basin==='west'?0:1]);
export const basinArea=(basin:BasinId)=>basinCells(basin).length*CELL_AREA;
export const COVERS={natural:{label:'Mặt phủ có khả năng thấm',capacity:24,storage:4},compacted:{label:'Đất bị nén chặt',capacity:8,storage:2},paved:{label:'Bề mặt không thấm',capacity:0,storage:1}} as const;
export const MEASURES={none:{label:'Chưa bổ sung giải pháp',cost:0,capacity:0,storage:0,tradeoff:'Mốc đối chiếu, không phải phương án bảo vệ.'},infiltration:{label:'A · Ô thấm và lớp phủ',cost:5,capacity:12,storage:2,tradeoff:'Cần quỹ đất và bảo dưỡng; phải kiểm khả năng thấm, chất lượng nước và sinh kế người dùng đất.'},retention:{label:'B · Không gian giữ nước tạm',cost:8,capacity:0,storage:10,tradeoff:'Cần vị trí, dung tích và vận hành; phải xem người dân chịu tác động khi giữ hoặc xả nước.'},combined:{label:'C · Phối hợp phân tán',cost:10,capacity:10,storage:6,tradeoff:'Cần phối hợp nhiều nhóm và kinh phí bảo trì; lợi ích không tự giống nhau ở thượng và hạ lưu.'}} as const;
export type WaterConfig={basin:BasinId;rainMm:number;durationMinutes:number;cover:keyof typeof COVERS;wetness:number;measure:keyof typeof MEASURES};
export const DEFAULT_WATER:Readonly<WaterConfig>=Object.freeze({basin:'west',rainMm:60,durationMinutes:60,cover:'natural',wetness:.3,measure:'none'});
const own=(object:object,key:PropertyKey)=>Object.prototype.hasOwnProperty.call(object,key);
const bounded=(n:number,low:number,high:number,fallback:number)=>Number.isFinite(n)?Math.max(low,Math.min(high,n)):fallback;
export function normalizeWater(c:WaterConfig):WaterConfig{return{basin:c.basin==='east'?'east':'west',rainMm:bounded(c.rainMm,0,120,60),durationMinutes:bounded(c.durationMinutes,30,120,60),cover:own(COVERS,c.cover)?c.cover:'natural',wetness:bounded(c.wetness,0,1,.3),measure:own(MEASURES,c.measure)?c.measure:'none'};}
export interface WaterStep {minute:number;rain:number;infiltration:number;stored:number;outflow:number;stepRain:number;stepOutflow:number;meanSurfaceOutflow:number;}
export function simulateWater(input:WaterConfig){
 const config=normalizeWater(input),area=basinArea(config.basin),dt=config.durationMinutes/6,cover=COVERS[config.cover],measure=MEASURES[config.measure],soilMax=80;
 let soil=soilMax*config.wetness,surface=0,rain=0,infiltration=0,outflow=0;
 const volume=(mm:number)=>mm*area/1000;
 const steps:WaterStep[]=[{minute:0,rain:0,infiltration:0,stored:0,outflow:0,stepRain:0,stepOutflow:0,meanSurfaceOutflow:0}];
 for(let i=1;i<=8;i++){
  const incoming=i<=6?config.rainMm/6:0,available=surface+incoming;
  const capacity=(cover.capacity+measure.capacity)*(1-.5*soil/soilMax)*dt/60;
  const entersSoil=Math.max(0,Math.min(available,soilMax-soil,capacity));soil+=entersSoil;
  const remaining=Math.max(0,available-entersSoil),held=Math.min(remaining,cover.storage+measure.storage),excess=Math.max(0,remaining-held);
  rain+=incoming;infiltration+=entersSoil;outflow+=excess;surface=held;
  steps.push({minute:i*dt,rain:volume(rain),infiltration:volume(infiltration),stored:volume(surface),outflow:volume(outflow),stepRain:volume(incoming),stepOutflow:volume(excess),meanSurfaceOutflow:volume(excess)/(dt*60)});
 }
 return{config,area,steps,final:steps.at(-1)!,soilInitialMm:soilMax*config.wetness,soilFinalMm:soil,dtMinutes:dt};
}
export type WaterResult=ReturnType<typeof simulateWater>;
export function captureWaterTrial(config:WaterConfig){const r=simulateWater(config);return Object.freeze({config:Object.freeze({...r.config}),area:r.area,final:Object.freeze({...r.final})});}
export type WaterTrial=ReturnType<typeof captureWaterTrial>;
export type TrialVariable='cover'|'wetness'|'measure';
export function compareWaterTrials(a:WaterTrial,b:WaterTrial,variable:TrialVariable){
 const labels:Record<keyof WaterConfig,string>={basin:'lưu vực',rainMm:'lượng mưa',durationMinutes:'thời gian mưa',cover:'mặt phủ',wetness:'độ ẩm ban đầu',measure:'giải pháp giữ nước'};
 const changed=(Object.keys(a.config) as (keyof WaterConfig)[]).filter(key=>key!==variable&&a.config[key]!==b.config[key]).map(key=>labels[key]);
 if(a.config[variable]===b.config[variable])changed.push(`hai giá trị ${labels[variable]} đang giống nhau`);
 return changed;
}
export function waterTrialPreset(config:WaterConfig,variable:TrialVariable,slot:'A'|'B'):WaterConfig{return{...config,...(variable==='cover'?{cover:slot==='A'?'natural':'paved'}:variable==='wetness'?{wetness:slot==='A'?0:.9}:{measure:slot==='A'?'none':'infiltration'})};}
export const waterNumber=(n:number)=>n.toLocaleString('vi-VN',{maximumFractionDigits:1});
export type CouncilMeasure=Exclude<keyof typeof MEASURES,'none'>;
export function councilOptions(config:WaterConfig,budget:number,reserve:boolean){
 const safeBudget=Math.floor(bounded(budget,0,12,10));
 return (['infiltration','retention','combined'] as const).map(id=>({id,...MEASURES[id],remaining:safeBudget-MEASURES[id].cost,feasible:safeBudget-MEASURES[id].cost>=(reserve?3:0),result:simulateWater({...config,measure:id}).final}));
}
