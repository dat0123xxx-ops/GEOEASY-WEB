import test from 'node:test';
import assert from 'node:assert/strict';
import {DirectionalLight,Vector3} from 'three';
import {DEFAULT_SOLAR_CONFIG,solarState} from '../features/solarLearning/solarGeometry';
import {createSolarObjects} from '../features/solarLearning/solarSceneObjects';

// Real Three world transforms and Lambert-light direction; no renderer/GPU is exercised.
test('Solar directional lighting agrees with the teaching Sun and numeric day/night at every orbit quadrant',()=>{
  const model=createSolarObjects();
  const light=model.group.children.find(object=>object instanceof DirectionalLight) as DirectionalLight;
  assert(light);
  try{
    for(const orbitDeg of [0,45,90,180,270,359])for(const tiltDeg of [0,23.5,30])for(const latitudeDeg of [-75,0,35,75])for(const solarHour of [0,6,12,18]){
      const config={...DEFAULT_SOLAR_CONFIG,orbitDeg,tiltDeg,latitudeDeg,solarHour};model.update(config);
      // WebGLLights subtracts the target world position from the light world position.
      const incoming=light.getWorldPosition(new Vector3()).sub(light.target.getWorldPosition(new Vector3())).normalize();
      const expected=solarState(config);
      assert(incoming.distanceTo(new Vector3(...expected.sunDirection))<1e-10,'The light must point from Earth toward the visible Sun');
      const normal=model.observer.getWorldPosition(new Vector3()).sub(model.earth.getWorldPosition(new Vector3())).normalize();
      assert(Math.abs(normal.dot(incoming)-Math.sin(expected.altitudeDeg*Math.PI/180))<1e-9,'The Lambert illumination and numeric solar altitude must use the same terminator');
      const axis=new Vector3(0,1,0).applyQuaternion(model.earth.quaternion);
      assert(axis.distanceTo(new Vector3(...expected.axis))<1e-10,'Lighting correction must preserve the fixed tilted axis');
    }
  }finally{model.dispose();}
});
