import test from 'node:test';
import assert from 'node:assert/strict';
import { readGlobeCalibration,writeGlobeCalibration } from './calibrationStorage';
import { DEFAULT_CALIBRATION_CONFIG } from './geoCoordinates';

test('personal calibration saves offsets without fabricating a verified model',()=>{
  let json='';const store={getItem:()=>json,setItem:(_key:string,value:string)=>{json=value;}};
  assert.ok(writeGlobeCalibration({...DEFAULT_CALIBRATION_CONFIG,longitudeOffsetDeg:88,longitudeDirection:-1,status:'verified'},store));
  const restored=readGlobeCalibration(store);assert.equal(restored.longitudeOffsetDeg,88);assert.equal(restored.longitudeDirection,-1);assert.equal(restored.status,'unverified');
  const invalid=JSON.parse(json);invalid.offset=999;assert.deepEqual(readGlobeCalibration({getItem:()=>JSON.stringify(invalid)}),DEFAULT_CALIBRATION_CONFIG);
  invalid.offset=90;invalid.frame='different-model';assert.deepEqual(readGlobeCalibration({getItem:()=>JSON.stringify(invalid)}),DEFAULT_CALIBRATION_CONFIG);
});
test('blocked storage or invalid JSON preserves a usable calibration default',()=>{
  assert.equal(writeGlobeCalibration(DEFAULT_CALIBRATION_CONFIG,{setItem:()=>{throw Error('blocked');}}),false);
  assert.deepEqual(readGlobeCalibration({getItem:()=>{throw Error('blocked');}}),DEFAULT_CALIBRATION_CONFIG);
  assert.deepEqual(readGlobeCalibration({getItem:()=>'{broken'}),DEFAULT_CALIBRATION_CONFIG);
});
