import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {EarthGrid} from '/workspace/sites/geoeasy/src/features/earth3d/EarthGrid.ts';
import {EarthMarkers} from '/workspace/sites/geoeasy/src/features/earth3d/EarthMarkers.ts';
import {DEFAULT_CALIBRATION_CONFIG} from '/workspace/sites/geoeasy/src/features/earth3d/geoCoordinates.ts';

// Real Three.js geometries/materials and their disposal events. No DOM/WebGL/GPU.
let constructed=0,disposed=0,rebuilds=0;
const watch=(owner:any)=>{
  const items=[...owner.disposables];
  const events=new Map<any,number>();
  for(const item of items){constructed++;events.set(item,0);item.addEventListener('dispose',()=>{disposed++;events.set(item,events.get(item)!+1);});}
  return ()=>{for(const item of items)assert.equal(events.get(item),1,'Every owned object must receive exactly one dispose');};
};
for(let viewer=0;viewer<25;viewer++){
  const grid=new EarthGrid({...DEFAULT_CALIBRATION_CONFIG});
  const markers=new EarthMarkers({...DEFAULT_CALIBRATION_CONFIG});
  for(let update=0;update<3;update++){
    const checkGrid=watch(grid),checkMarkers=watch(markers);
    const next={...DEFAULT_CALIBRATION_CONFIG,longitudeOffsetDeg:90+update};
    grid.updateCalibration(next,{showPolarAxis:update%2===0});
    markers.updateCalibration(next);
    checkGrid();checkMarkers();rebuilds++;
  }
  const checkGrid=watch(grid),checkMarkers=watch(markers);
  grid.dispose();markers.dispose();grid.dispose();markers.dispose();
  checkGrid();checkMarkers();
  assert.equal(grid.group.children.length,0);
  assert.equal(markers.group.children.length,0);
  assert.equal(markers.interactiveMeshes.length,0);
}
assert.equal(constructed,disposed);
const result={method:'Actual EarthGrid/EarthMarkers classes with real Three.js dispose events in CPU; no renderer/GPU',viewers:25,calibrationRebuildPairs:rebuilds,ownedResourcesObserved:constructed,disposeEventsObserved:disposed,eachOwnedResourceDisposedExactlyOnce:true,groupsAndPickingListsEmpty:true,doesNotProve:'GPU release, WebGL context or device memory consumption'};
writeFileSync('/workspace/work/u72-3d-2026-11-24/research-dispose-result.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));
