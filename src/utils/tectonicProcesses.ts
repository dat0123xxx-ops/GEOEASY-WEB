import {TectonicScenarioId} from '../types/earthSystems';

export const boundedProgress=(value:number)=>Number.isFinite(value)?Math.max(0,Math.min(1,value)):0;
export const tectonicStage=(value:number)=>Math.min(3,Math.floor(boundedProgress(value)*4));
/** Dimensionless teaching parameters, never measurements or a geodynamic forecast. */
export function tectonicFrame(id:TectonicScenarioId,value:number){
  const p=boundedProgress(value),slip=id==='transform'?Math.min(1,Math.max(0,(p-.5)/.18)):0;
  return {p,stage:tectonicStage(p),halfWidth:2.05-.48*p,uplift:.95*p,rootDepth:.8*p,slabDepth:.22+.95*p,slabReach:.25+1.05*p,volcano:Math.max(0,(p-.5)*2),gapHalf:.10+.45*p,ridgeHeight:.08+.4*p,leftZ:.62*slip,rightZ:-.62*slip,release:slip>0};
}
export function collisionSection(u:number,z:number,value:number){
  const frame=tectonicFrame('collision',value),envelope=Math.exp(-u*u/0.22);
  const folds=.38+.62*Math.pow(Math.cos(3*Math.PI*u),2),along=.92+.08*Math.cos(z*4);
  return {x:u*frame.halfWidth,top:.18+frame.uplift*envelope*folds*along,bottom:-.36-frame.rootDepth*envelope};
}
