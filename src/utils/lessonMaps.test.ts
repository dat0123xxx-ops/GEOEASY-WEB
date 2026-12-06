import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {gzipSync} from 'node:zlib';
import registry from '../content/lessonIllustrations.json';
import current from '../content/vietnamAdministrativeUnits.json';
import type {LessonIllustration} from '../types/lessonIllustration';
import {getLessonIllustrations} from '../content/lessonIllustrations';

const maps=(registry.figures as LessonIllustration[]).filter(figure=>figure.kind==='map');
const read=(figure:LessonIllustration)=>fs.readFileSync(path.resolve(import.meta.dirname,'../../public',figure.src.slice(1)),'utf8');

test('map illustrations identify their projection, source scope and date with safe self-contained SVGs',()=>{
  assert.equal(maps.length,15);let compressed=0;
  for(const figure of maps){
    const meta=figure.mapMeta!;assert(meta,figure.id);assert(meta.projection.trim()&&meta.scope.trim());
    assert.match(meta.dataAsOf,/^\d{4}-\d{2}-\d{2}$/);assert(meta.sources.length);
    for(const source of meta.sources){assert(source.title.trim());assert.match(source.url,/^https:\/\//);}
    const svg=read(figure);compressed+=gzipSync(svg,{level:9}).byteLength;
    assert.match(svg,/<title[\s>]/);assert.match(svg,/<desc[\s>]/);assert.match(svg,/Bắc|>B<|hướng Bắc/);
    assert.doesNotMatch(svg,/<script\b|<foreignObject\b|\son\w+\s*=|(?:href|src)\s*=\s*["'](?:https?:|javascript:|data:)/i);
    assert.match(figure.scientificNote!,/tỉ lệ|biến dạng/);
    if(meta.adminLevel==='none')assert.match(figure.scientificNote!,/không có ranh giới hành chính/);
  }
  assert(compressed<325_000,'all 15 maps must fit the retained deployment package');
  const world=maps.find(figure=>figure.id==='map-world-continents')!;
  assert.match(world.caption,/Châu Mỹ.*Bắc Mỹ.*Nam Mỹ/);
  for(const placement of registry.placements.filter(item=>item.figureId.startsWith('map-'))){
    const figure=maps.find(figure=>figure.id===placement.figureId)!;
    const built=getLessonIllustrations(placement.lessonId,placement.sectionId,placement.subtopicIndex)?.find(item=>item.id===figure.id)!;
    assert(built.scientificNote?.includes(figure.scientificNote!),placement.figureId+': retain map-wide scientific limits at each teaching position');
    if(placement.scientificNote)assert(built.scientificNote?.includes(placement.scientificNote));
  }
});

test('the national map retains every source component, actual offshore assignments and all 34 current names',()=>{
  const figure=maps.find(figure=>figure.id==='map-vn-admin34')!,svg=read(figure),meta=figure.mapMeta!;
  assert.equal(meta.dataAsOf,current.asOf);
  assert.deepEqual([...meta.unitCodes!].sort(),current.units.map(unit=>unit.code).sort());
  assert.equal([...svg.matchAll(/data-components="(\d+)"/g)].reduce((sum,match)=>sum+Number(match[1]),0),2703);
  // Six real source components have territory west of 110°E; a longitude-only filter would lose them.
  assert.deepEqual(meta.islandInsets,[{parentCode:'48',components:18},{parentCode:'56',components:310}]);
  assert.match(svg,/Đặc khu Hoàng Sa/);assert.match(svg,/Đặc khu Trường Sa/);assert.match(svg,/không biểu thị diện tích đất nổi/);
  for(const name of ['TP. Đồng Nai','TP. Quảng Ninh','TP. Bắc Ninh'])assert(svg.includes(name),name);
  assert.deepEqual(meta.administrativeReference!.units.map(unit=>unit.name),current.units.map(unit=>unit.legalName));
});

test('the six regional teaching maps cover each current unit once, including provinces whose old territories crossed regions',()=>{
  const expected:Record<string,string[]>={
    'trung-du-mien-nui-phia-bac':['04','08','11','12','14','15','19','20','25'],
    'dong-bang-song-hong':['01','22','24','31','33','37'],
    'bac-trung-bo':['38','40','42','44','46'],
    'duyen-hai-nam-trung-bo-tay-nguyen':['48','51','52','56','66','68'],
    'dong-nam-bo':['75','79','80'],
    'dong-bang-song-cuu-long':['82','86','91','92','96'],
  };
  const union:string[]=[];
  for(const [region,codes]of Object.entries(expected)){
    const figure=maps.find(figure=>figure.id==='map-vn-region-'+region)!;assert(figure,region);
    assert.deepEqual([...figure.mapMeta!.unitCodes!].sort(),codes.sort(),region);union.push(...codes);
    const visible=[...new Set([...read(figure).matchAll(/data-code="(\d+)"/g)].map(match=>match[1]))].sort();
    assert.deepEqual(visible,codes.sort(),region);
  }
  assert.equal(union.length,34);assert.equal(new Set(union).size,34);
});
