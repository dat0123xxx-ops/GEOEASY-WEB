import {type TerrainData} from '../terrainLearning/terrainGeometry';
import {ORO_WIDTH,ORO_DEPTH,ORO_CENTER,ridgeProfile,orographicRun,type OrographicConfig} from './orographicModel';
export interface AirPoint {x:number;y:number;z:number;}
export interface AirLane {cross:number;clearance:number;lift:number;}
/** Illustrative streamlines, in model metres, not a numerical atmospheric simulation. */
export const ORO_LANES:readonly AirLane[]=[
 ...[260,505,750,995,1240].map(cross=>({cross,clearance:175,lift:1})),
 ...[320,535,750,965,1180].map(cross=>({cross,clearance:425,lift:.86})),
 ...[410,750,1090].map(cross=>({cross,clearance:725,lift:.66})),
];
export const FLOW_STREAKS_PER_LANE=4;
export const REFERENCE_LANE:AirLane={cross:ORO_CENTER,clearance:100,lift:1};
/** Same triangles as terrainHeight, without scanning all min/max heights on every animation sample. */
export function orographicGround(data:TerrainData,x:number,y:number){
 const n=data.heights[0].length-1,m=data.heights.length-1;
 const xx=Math.max(0,Math.min(n,x/data.spacing)),yy=Math.max(0,Math.min(m,y/data.spacing));
 const col=Math.min(n-1,Math.floor(xx)),row=Math.min(m-1,Math.floor(yy)),u=xx-col,v=yy-row,h=data.heights;
 return v<=u?h[row][col]+(h[row][col+1]-h[row][col])*u+(h[row+1][col+1]-h[row][col+1])*v
  :h[row][col]+(h[row+1][col+1]-h[row+1][col])*u+(h[row+1][col]-h[row][col])*v;
}
/** All reference and illustrative paths clear the triangulated mountain. Higher flows bend less. */
export function airPoint(data:TerrainData,config:OrographicConfig,t:number,lane:AirLane):AirPoint{
 const safe=Math.max(0,Math.min(1,t)),x=ORO_WIDTH*(config.wind==='west-east'?safe:1-safe);
 const ground=orographicGround(data,x,lane.cross),center=orographicGround(data,x,ORO_CENTER);
 const h=Math.max(ground,center*lane.lift)+lane.clearance;
 return {x:(x-ORO_WIDTH/2)/100,y:h/100,z:(ORO_DEPTH/2-lane.cross)/100};
}
/** Stationary windward condensation zone, evaluated only on the rising branch. */
export function weatherZone(config:OrographicConfig){
 const r=orographicRun(config);
 if(r.cloudSteps===0)return null;
 // Invert the rounded reference profile, preserving the original threshold condition.
 let lo=0,hi=.5;
 for(let i=0;i<30;i++){const mid=(lo+hi)/2;if(ridgeProfile(mid*ORO_WIDTH)*r.config.height>=r.threshold)hi=mid;else lo=mid;}
 return {start:hi,end:.5,rain:r.config.precipitation};
}
export function displayColor(t:number):[number,number,number]{
 // Blue and amber distinguish rising/cooling and descending/warming; not measured temperature.
 const f=Math.max(0,Math.min(1,(t-.48)/.12));
 return [.17+.76*f,.79-.25*f,.96-.71*f];
}
export const flowProgress=(value:number)=>((value%1)+1)%1;
