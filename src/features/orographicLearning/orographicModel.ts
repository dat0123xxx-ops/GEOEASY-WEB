import type {TerrainData} from '../terrainLearning/terrainGeometry';
export interface OrographicConfig {wind:'west-east'|'east-west';moisture:'limited'|'rich';height:500|1500|2500;precipitation:boolean;}
export const DEFAULT_OROGRAPHIC:Readonly<OrographicConfig>=Object.freeze({wind:'west-east',moisture:'rich',height:1500,precipitation:true});
export const normalizeOrographic=(c:OrographicConfig):OrographicConfig=>({wind:c.wind==='east-west'?'east-west':'west-east',moisture:c.moisture==='limited'?'limited':'rich',height:[500,1500,2500].includes(c.height)?c.height:1500,precipitation:c.precipitation===true});
export function orographicTerrain(config:OrographicConfig):TerrainData{
 const c=normalizeOrographic(config),profile=[0,.25,.5,.75,1,.75,.5,.25,0].map(n=>n*c.height);
 return{id:`mountain-${c.height}`,name:'Dải núi giả định',description:'Mặt cắt tây–đông 4.000 m; dải núi đồng nhất theo chiều bắc–nam.',spacing:500,heights:Array.from({length:4},()=>profile)};
}
export function orographicRun(config:OrographicConfig){
 const c=normalizeOrographic(config),threshold=c.moisture==='rich'?800:4000,windward=c.wind==='west-east'?'tây':'đông',leeward=windward==='tây'?'đông':'tây';
 const steps=Array.from({length:9},(_,index)=>{
  const x=(c.wind==='west-east'?index:8-index)*500,lift=c.height*(1-Math.abs(index-4)/4),ascending=index>0&&index<=4;
  // shortcut: the descending branch has no cloud microphysics; extend only with a reviewed thermodynamic model.
  const cloud=index>4?null:ascending&&lift>=threshold;
  return{index,x,height:lift+100,lift,phase:index===0?'đầu vào':index<4?'đang nâng':index===4?'đỉnh':'đang hạ',cloud,rain:cloud===null?null:cloud&&c.precipitation,tendency:index===0?'chưa đổi':index<=4?'lạnh đi khi nâng':'ấm lên khi hạ'};
 });
 return{config:c,threshold,windward,leeward,steps,cloudSteps:steps.filter(s=>s.cloud).length,rainSteps:steps.filter(s=>s.rain).length};
}
export type OrographicRun=ReturnType<typeof orographicRun>;
export const cloudLabel=(cloud:boolean|null)=>cloud===null?'Chưa đánh giá ở nhánh hạ':cloud?'Đạt ngưỡng ngưng tụ giả định':'Chưa đạt ngưỡng ngưng tụ';
export const rainLabel=(rain:boolean|null)=>rain===null?'Chưa đánh giá ở nhánh hạ':rain?'Đủ giả định cho mưa':'Chưa đủ giả định cho mưa';
export const captureOrographic=(c:OrographicConfig)=>{const r=orographicRun(c);return Object.freeze({config:Object.freeze({...r.config}),windward:r.windward,threshold:r.threshold,cloudSteps:r.cloudSteps,rainSteps:r.rainSteps});};
export type OrographicTrial=ReturnType<typeof captureOrographic>;
export function compareOrographic(a:OrographicTrial,b:OrographicTrial,variable:keyof OrographicConfig){
 const labels={wind:'hướng gió',moisture:'nguồn ẩm',height:'độ cao núi',precipitation:'điều kiện tạo mưa'};
 const mismatches=(Object.keys(labels) as (keyof OrographicConfig)[]).filter(k=>k!==variable&&a.config[k]!==b.config[k]).map(k=>labels[k]);
 if(a.config[variable]===b.config[variable])mismatches.push('biến thử đang giống nhau');return mismatches;
}
