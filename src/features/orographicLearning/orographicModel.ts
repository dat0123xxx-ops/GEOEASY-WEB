import type {TerrainData} from '../terrainLearning/terrainGeometry';
export interface OrographicConfig {wind:'west-east'|'east-west';moisture:'limited'|'rich';height:500|1500|2500;precipitation:boolean;}
export const DEFAULT_OROGRAPHIC:Readonly<OrographicConfig>=Object.freeze({wind:'west-east',moisture:'rich',height:1500,precipitation:true});
export const normalizeOrographic=(c:OrographicConfig):OrographicConfig=>({wind:c.wind==='east-west'?'east-west':'west-east',moisture:c.moisture==='limited'?'limited':'rich',height:[500,1500,2500].includes(c.height)?c.height:1500,precipitation:c.precipitation===true});
export const ORO_WIDTH=4000,ORO_DEPTH=1500,ORO_CENTER=750,ORO_SPACING=50;
/** Interpolate the original nine heights with rounded feet and crest; the table stays unchanged. */
export function ridgeProfile(x:number){
 const v=Math.max(0,Math.min(4,(1-Math.abs(x-2000)/2000)*4)),i=Math.min(3,Math.floor(v)),t=v-i;
 const m0=i===0?0:1,m1=i===3?0:1;
 return (i+(-2*t*t*t+3*t*t)+(t*t*t-2*t*t+t)*m0+(t*t*t-t*t)*m1)/4;
}
/** Fictional mountain range, not a DEM: centerline exactly matches the original sample heights. */
export function orographicElevation(x:number,y:number,height:number){
 const z=(y-ORO_CENTER)/ORO_CENTER,edge=Math.max(0,1-z*z),profile=ridgeProfile(x);
 // Small ridges/gullies along the transverse direction, zero on the measured reference section.
 const folds=Math.sin(Math.PI*z)*Math.sin(4*Math.PI*(x/ORO_WIDTH)+2*z)
  +.45*Math.sin(2*Math.PI*z)*Math.cos(9*Math.PI*(x/ORO_WIDTH)-3*z);
 return height*profile*Math.pow(edge,.75)*(1-.12*z*z+.055*folds*z*z);
}
export function orographicTerrain(config:OrographicConfig):TerrainData{
 const c=normalizeOrographic(config);
 return{id:`mountain-${c.height}`,name:'Dãy núi minh họa',description:'Địa hình giả định 4.000 × 1.500 m; mặt cắt giữa giữ nguyên 9 mốc cao độ.',spacing:ORO_SPACING,
  heights:Array.from({length:ORO_DEPTH/ORO_SPACING+1},(_,r)=>Array.from({length:ORO_WIDTH/ORO_SPACING+1},(_,col)=>orographicElevation(col*ORO_SPACING,r*ORO_SPACING,c.height)))};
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
