import test from 'node:test';
import assert from 'node:assert/strict';
import {Vector3,Mesh} from 'three';
import {solarState,geometricDayHours,normalizeSolar,captureSolarTrial,compareSolarTrials,solarLessonHref,solarModelHref,DEFAULT_SOLAR_CONFIG} from '../features/solarLearning/solarGeometry';
import {createSolarObjects} from '../features/solarLearning/solarSceneObjects';
const near=(a:number,b:number,tolerance=1e-9)=>assert(Math.abs(a-b)<tolerance,`${a} vs ${b}`);

test('geometric day length respects equinox, equator and polar limits without refraction',()=>{
 for(const latitude of [-75,-45,0,45,75])near(geometricDayHours(latitude,0)!,12);
 for(const delta of [-23.5,0,23.5])near(geometricDayHours(0,delta)!,12);
 assert.equal(geometricDayHours(75,23.5),24);assert.equal(geometricDayHours(-75,23.5),0);
 assert.equal(geometricDayHours(90,0),null);assert.equal(geometricDayHours(-90,0),null);
 assert.equal(geometricDayHours(90,23.5),24);assert.equal(geometricDayHours(90,-23.5),0);
 // Solving the geometric horizon equation at 45° with declination 23.5°, not NOAA's 90.833° apparent horizon.
 near(geometricDayHours(45,23.5)!,15.4364474144,1e-8);
});
test('a fixed axis yields opposite hemispheres and swaps seasons halfway around the circular orbit',()=>{
 const june=solarState({...DEFAULT_SOLAR_CONFIG,latitudeDeg:45}),december=solarState({...DEFAULT_SOLAR_CONFIG,latitudeDeg:45,orbitDeg:180});
 assert.deepEqual(june.axis,december.axis);near(june.declinationDeg,23.5);near(december.declinationDeg,-23.5);
 near(june.northDayHours!,december.southDayHours!);near(june.northDayHours!+june.southDayHours!,24);
 assert(june.northDayHours!>june.southDayHours!);assert(december.northDayHours!<december.southDayHours!);
 for(const orbitDeg of [0,45,90,180,270])near(solarState({...DEFAULT_SOLAR_CONFIG,orbitDeg,tiltDeg:0}).dayHours!,12);
});
test('solar hour drives day, night and the geometric horizon, separately from civil time',()=>{
 const c={...DEFAULT_SOLAR_CONFIG,latitudeDeg:0,tiltDeg:0};
 assert.equal(solarState({...c,solarHour:12}).illumination,'day');near(solarState({...c,solarHour:12}).altitudeDeg,90);
 assert.equal(solarState({...c,solarHour:0}).illumination,'night');near(solarState({...c,solarHour:0}).altitudeDeg,-90);
 for(const solarHour of [6,18])assert.equal(solarState({...c,solarHour}).illumination,'horizon');
 assert.deepEqual(normalizeSolar({...c,solarHour:24,orbitDeg:360}),normalizeSolar({...c,solarHour:0,orbitDeg:0}));
 const repaired=normalizeSolar({orbitDeg:NaN,tiltDeg:Infinity,latitudeDeg:-300,solarHour:NaN});
 assert.deepEqual(repaired,{orbitDeg:0,tiltDeg:23.5,latitudeDeg:-90,solarHour:12});
});
test('captured trials remain frozen and comparison rejects uncontrolled variables or identical tilts',()=>{
 const config={...DEFAULT_SOLAR_CONFIG,tiltDeg:0},a=captureSolarTrial(config);
 config.tiltDeg=23.5;const b=captureSolarTrial(config);
 assert.equal(a.config.tiltDeg,0);assert.equal(a.northDayHours,12);assert(Object.isFrozen(a.config));
 assert.deepEqual(compareSolarTrials(a,b),[]);
 assert.deepEqual(compareSolarTrials(a,captureSolarTrial({...config,latitudeDeg:40,solarHour:1,orbitDeg:90})),['vị trí quỹ đạo','vĩ độ','giờ Mặt Trời']);
 assert.deepEqual(compareSolarTrials(a,a),['hai độ nghiêng đang giống nhau']);
});
test('Three geometry places the observer consistently with solar illumination and disposes owned resources once',()=>{
 const model=createSolarObjects();const disposals:number[]=[];
 model.group.traverse(object=>{const mesh=object as Mesh;if(mesh.geometry){const i=disposals.push(0)-1;mesh.geometry.addEventListener('dispose',()=>disposals[i]++);}});
 for(const orbitDeg of [0,90,180,270])for(const latitudeDeg of [-75,0,35,75])for(const solarHour of [0,6,12,18]){
  const c={...DEFAULT_SOLAR_CONFIG,orbitDeg,latitudeDeg,solarHour};model.update(c);
  const normal=model.observer.getWorldPosition(new Vector3()).sub(model.earth.position).normalize();
  const expected=solarState(c),direction=new Vector3(...expected.sunDirection);
  near(normal.dot(direction),Math.sin(expected.altitudeDeg*Math.PI/180),1e-8);
  near(model.earth.getWorldDirection(new Vector3()).length(),1);
 }
 model.dispose();assert(disposals.length>15);assert(disposals.every(x=>x===1));
});
test('solar lesson navigation accepts only the three supported lesson return destinations',()=>{
 for(const id of ['geo6-b07','geo6-b08','geo10-b05']){
  const back=new URL(solarLessonHref(id)!,'https://test.local');assert(back.pathname.endsWith(id));assert.equal(back.hash,'#section-self-check');const u=new URL(solarModelHref(id),'https://test.local');assert.equal(u.searchParams.get('from'),id);
 }
 for(const id of ['https://evil.test','//evil.test','geo6-b01',''])assert.equal(solarLessonHref(id),null);
});
