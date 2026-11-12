import test from 'node:test';
import assert from 'node:assert/strict';
import {CLIMATE_SAMPLES,climateStatistics,coordinateLabel,coordinatePoint,hemisphereLabel,pointCoordinate,populationDensity,proportionalRadius,sameGridCoordinate,SECTOR_A,SECTOR_B,shareChanges,snapToCoordinateGrid} from './visualLearning';

test('coordinate grid round trips across quadrants and keeps boundary/pole meanings',()=>{
  for(const [longitude,latitude] of [[105,20],[-30,-15],[0,0],[-180,0],[180,60],[-120,89]])assert.deepEqual(pointCoordinate(...Object.values(coordinatePoint(longitude,latitude)) as [number,number]),{longitude,latitude});
  assert.equal(coordinateLabel(-30,-15),'(15°N, 30°T)');
  assert.equal(hemisphereLabel(-30,-15),'Bán cầu Tây · bán cầu Nam.');
  assert.match(hemisphereLabel(0,0),/kinh tuyến gốc · trên Xích đạo/);
  assert.match(hemisphereLabel(180,15),/kinh tuyến 180°/);assert.doesNotMatch(hemisphereLabel(180,15),/bán cầu Đông/i);
  assert.equal(coordinateLabel(105,90),'90°B · cực Bắc');
  assert.deepEqual(coordinatePoint(-180,90),coordinatePoint(180,90));
  assert.match(hemisphereLabel(105,-90),/kinh độ không xác định duy nhất/);
  assert.deepEqual(pointCoordinate(-999,999),{longitude:-180,latitude:-90});
});
test('practice selects the nearest grid intersection and accepts either edge of the 180° meridian', () => {
  assert.deepEqual(snapToCoordinateGrid(-74, 22), [-60, 30]);
  assert.deepEqual(snapToCoordinateGrid(-179, -32), [-180, -30]);
  assert.deepEqual(snapToCoordinateGrid(2, -1), [0, 0]);
  assert.equal(coordinateLabel(-180, -30), '(30°N, 180°)');
  assert.equal(coordinateLabel(180, -30), coordinateLabel(-180, -30));
  assert.ok(sameGridCoordinate([-180, -30], [180, -30]));
  assert.ok(!sameGridCoordinate([-180, 30], [180, -30]));
  assert.ok(!sameGridCoordinate([-60, -30], [60, -30]));
});
test('climate measures use all 12 months and report all tied extremes',()=>{
  const a=climateStatistics(CLIMATE_SAMPLES[0].temperature,CLIMATE_SAMPLES[0].rainfall);
  assert.equal(a.amplitude,13);assert.equal(a.totalRain,1350);assert.deepEqual(a.hotMonths,[6]);assert.deepEqual(a.coldMonths,[1]);
  const b=climateStatistics(CLIMATE_SAMPLES[1].temperature,CLIMATE_SAMPLES[1].rainfall);
  assert.equal(b.amplitude,3);assert.deepEqual(b.hotMonths,[4,5]);assert.deepEqual(b.coldMonths,[1,11,12]);
  assert.throws(()=>climateStatistics([20],Array(12).fill(1)));
  assert.throws(()=>climateStatistics(Array(12).fill(20),Array(12).fill(-1)));
  assert.throws(()=>climateStatistics(Array(12).fill(NaN),Array(12).fill(1)));
});
test('population density uses people divided by square kilometres',()=>{
  assert.equal(populationDensity(200000,100),2000);assert.equal(populationDensity(200000,200),1000);assert.equal(populationDensity(0,100),0);
  assert.equal(populationDensity(300000,300)/populationDensity(150000,300),2);
  for(const [population,area] of [[-1,20],[50,0],[50,-1],[Infinity,50],[50,NaN]])assert.throws(()=>populationDensity(population,area));
});
test('symbol area scales with quantity instead of circle radius',()=>{
  const small=proportionalRadius(400),large=proportionalRadius(1200);
  assert.ok(Math.abs(large**2/small**2-3)<1e-10);assert.equal(proportionalRadius(0),0);
  assert.throws(()=>proportionalRadius(-1));assert.throws(()=>proportionalRadius(400,0));
});
test('sector changes are percentage point differences and preserve a complete composition',()=>{
  assert.deepEqual(shareChanges(SECTOR_A,SECTOR_B),[-15,5,10]);
  assert.equal(shareChanges(SECTOR_A,SECTOR_B).reduce((sum,v)=>sum+v,0),0);
  assert.deepEqual(shareChanges([0,100],[100,0]),[100,-100]);
  for(const [a,b] of [[[30,30,30],SECTOR_B],[[100],[50,50]],[[-1,101],[40,60]],[[NaN,100],[30,70]]])assert.throws(()=>shareChanges(a,b));
});
