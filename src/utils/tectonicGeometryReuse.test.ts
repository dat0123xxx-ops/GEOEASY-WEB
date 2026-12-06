import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { buildTectonicScene } from '../features/earthSystems3d/tectonicScenes';
import { disposeObject } from '../features/earthSystems3d/geometry';
import { createEarthState } from './earthLearningSession';
import { tectonicFrame } from './tectonicProcesses';

// The original extrusion is an independent reference for the outline, winding,
// and changing lid triangulation of the scientific slab pose.
function referenceSlab(progress:number,software:boolean){
  const f=tectonicFrame('subduction',progress),shape=new THREE.Shape();
  shape.moveTo(-.125,.14);
  shape.quadraticCurveTo(.28,.02,f.slabReach,-f.slabDepth);
  shape.lineTo(f.slabReach,-f.slabDepth-.18);
  shape.quadraticCurveTo(.28,-.16,-.125,-.11);
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape,{depth:2.05,bevelEnabled:false,curveSegments:software?12:24});
}

test('subduction reuses GPU buffers while matching the original extrusion through forward and reverse scrubbing',()=>{
  for(const software of [true,false]){
    const state={...createEarthState('plates','subduction'),progress:.6};
    const scene=buildTectonicScene(state,software);
    const slab=scene.root.getObjectByName('descending-slab') as THREE.Mesh<THREE.BufferGeometry>;
    const geometry=slab.geometry,positions=geometry.getAttribute('position'),normals=geometry.getAttribute('normal');
    const positionArray=positions.array,normalArray=normals.array;
    let disposals=0;geometry.addEventListener('dispose',()=>disposals++);
    // Include the shallow initial poses where a fixed triangulation is unsafe.
    const progressValues=[0,.0001,.001,.002,.003,.004,.005,.01,.011,.012,.015,...Array.from({length:101},(_,i)=>i/100)];
    try{
      for(const progress of [...progressValues,...[...progressValues].reverse()]){
        scene.advance!({...state,progress});
        const reference=referenceSlab(progress,software);
        try{
          assert.equal(slab.geometry,geometry);
          assert.equal(geometry.getAttribute('position'),positions);
          assert.equal(geometry.getAttribute('normal'),normals);
          assert.equal(positions.array,positionArray);
          assert.equal(normals.array,normalArray);
          const active=geometry.drawRange.count;
          assert.equal(active,reference.getAttribute('position').count);
          assert.deepEqual(positions.array.slice(0,active*3),reference.getAttribute('position').array,`slab outline and faces at ${progress}`);
          assert.deepEqual(normals.array.slice(0,active*3),reference.getAttribute('normal').array,`slab normals at ${progress}`);
          assert.ok(positions.array.slice(active*3).every(value=>value===0),'Unused capacity is zero-area padding for the vector renderer');
          assert.ok(geometry.boundingSphere);
          for(let i=0;i<positions.count;i++){
            const point=new THREE.Vector3().fromBufferAttribute(positions as THREE.BufferAttribute,i);
            assert.ok(point.distanceTo(geometry.boundingSphere.center)<=geometry.boundingSphere.radius+1e-6);
          }
          assert.equal(disposals,0,'Playback keeps the active geometry alive');
        }finally{reference.dispose();}
      }
    }finally{disposeObject(scene.root);}
    assert.equal(disposals,1,'Scene cleanup releases the retained geometry');
  }
});
