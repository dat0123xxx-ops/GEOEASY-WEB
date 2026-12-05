import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {textbookBodySignature,resolveTextbookParts} from './textbookHierarchy';
import {getAllLessons,getGradeCurriculum} from './curriculum';
import {getLessonDetailContent} from '../content/lessonData';
import {LessonSectionView} from '../features/lessons/engine/LessonSectionView';
import {buildLessonNarration} from './lessonNarration';
import {GRADE_LEARNING_CONTENT} from '../content/learningContent';
import registry from '../content/textbookHierarchy.json';
import {getLessonOutline,getLessonReadingTargets,getActiveReadingSection,getOutlineSectionId} from './lessonOutline';

test('all 196 lessons retain their curriculum chapter, lesson number, official main labels and branch order',()=>{
  for(const item of getAllLessons()){
    const built=getLessonDetailContent(item.id)!;
    const authored=GRADE_LEARNING_CONTENT[item.grade].lessons.find(lesson=>lesson.lessonId===item.id)!;
    assert.equal(built.chapterTitle,item.group,item.id);
    assert.equal(built.lessonNumber,item.lessonNumber??undefined,item.id);
    assert(getGradeCurriculum(item.grade).groups.some(group=>group.id===built.chapterId&&group.lessons.some(lesson=>lesson.id===item.id)),item.id);
    assert.deepEqual(built.sections.filter(section=>!section.isApplication).map(section=>section.title),authored.topics.map(topic=>topic.headingLabel||topic.title),item.id);
    for(const [index,topic]of authored.topics.entries())assert.deepEqual((built.sections[index].subsections??[]).map(part=>part.title),(topic.subtopics??[]).map(part=>part.title),item.id);
  }
  assert.equal(getLessonDetailContent('geo6-mo-dau')!.lessonNumber,undefined);
  assert.equal(getLessonDetailContent('geo8-b05')!.sections[0].title,'Đọc biểu đồ khí hậu');
  assert.equal(getLessonDetailContent('geo9-chude-88')!.textbookAlignment!.status,'supplement');
});

test('paragraph indexing rejects stale, overlapping, empty or invalid partitions without dropping original prose',()=>{
  const points=['LỜI DẪN','NÔNG NGHIỆP','LÂM NGHIỆP','THUỶ SẢN'];
  const valid={bodySignature:textbookBodySignature(points),sourceIds:['source'],pages:'1–2',parts:[{title:'a) Nông nghiệp',pointIndices:[1]},{title:'b) Lâm nghiệp',pointIndices:[2]},{title:'c) Thuỷ sản',pointIndices:[3]}]};
  assert.deepEqual(resolveTextbookParts(points,valid),{introduction:['LỜI DẪN'],parts:valid.parts.map(part=>({title:part.title,points:part.pointIndices.map(index=>points[index])})),conclusion:[]});
  for(const invalid of [
    {...valid,bodySignature:'stale'},
    {...valid,parts:[]},
    {...valid,parts:[{title:'a)',pointIndices:[]}]},
    {...valid,parts:[{title:'',pointIndices:[1]}]},
    {...valid,parts:[{title:'a)',pointIndices:[1,1]}]},
    {...valid,parts:[{title:'a)',pointIndices:[1.5]}]},
    {...valid,parts:[{title:'a)',pointIndices:[9]}]},
  ])assert.equal(resolveTextbookParts(points,invalid),undefined);
});

test('restored source-backed branches cover each authored idea once and share reading order in UI and narration',()=>{
  assert(registry.length>0,'the restored outline must contain real source-backed branches');
  const keys=new Set<string>();
  let restored=0;
  for(const entry of registry){
    const key=`${entry.lessonId}:${entry.topicIndex}:${entry.subtopicIndex}`;
    assert(!keys.has(key),key);keys.add(key);
    const item=getAllLessons().find(item=>item.id===entry.lessonId)!;
    const lesson=getLessonDetailContent(item.id)!;
    const bank=GRADE_LEARNING_CONTENT[item.grade];
    const section=lesson.sections[entry.topicIndex];
    const part=section.subsections![entry.subtopicIndex];
    const hierarchy=part.textbookHierarchy!;
    assert(hierarchy.sourceIds.length&&hierarchy.sourceIds.every(id=>bank.sources.some(source=>source.id===id&&source.kind==='textbook')),key);
    assert(hierarchy.pages.trim(),key);
    const organized=resolveTextbookParts(part.paragraphs,hierarchy)!;
    assert(organized,key);
    assert.deepEqual([...organized.introduction,...organized.parts.flatMap(detail=>detail.points),...organized.conclusion].sort(),[...part.paragraphs].sort(),key);
    const html=renderToStaticMarkup(React.createElement(LessonSectionView,{section,isUnlocked:true,isCompleted:false,onToggleCompleted(){}}));
    const question=section.entryQuestion!;
    const audio=buildLessonNarration({...lesson,sections:[section]}, {[question.id]:question.answer}).map(segment=>segment.text).join(' ');
    let htmlIndex=-1,audioIndex=-1;
    for(const detail of organized.parts){
      const nextHtml=html.indexOf(`>${detail.title}</h4>`),nextAudio=audio.indexOf(detail.title);
      assert(nextHtml>htmlIndex&&nextAudio>audioIndex,key+': '+detail.title);
      htmlIndex=nextHtml;audioIndex=nextAudio;restored++;
    }
    const lockedAudio=buildLessonNarration({...lesson,sections:[section]},{}).map(segment=>segment.text).join(' ');
    for(const detail of organized.parts)assert(!lockedAudio.includes(detail.title),key+': locked narration');
  }
  assert(restored>=40,'check the substantial restored SGK hierarchy, not a token fixture');
});

test('parent introductions and closing explanations keep their place around the official branches',()=>{
  const points=['MỞ ĐẦU','Ý a','Ý b','Các hoạt động này cần được phối hợp.'];
  const hierarchy={bodySignature:textbookBodySignature(points),sourceIds:['sgk'],pages:'1',parts:[{title:'a) Hoạt động thứ nhất',pointIndices:[1]},{title:'b) Hoạt động thứ hai',pointIndices:[2]}]};
  const organized=resolveTextbookParts(points,hierarchy)!;
  assert.deepEqual(organized.introduction,['MỞ ĐẦU']);assert.deepEqual(organized.conclusion,[points[3]]);
  const lesson=getLessonDetailContent('geo11-b19')!,section=lesson.sections[1];
  const html=renderToStaticMarkup(React.createElement(LessonSectionView,{section,isUnlocked:true,isCompleted:false,onToggleCompleted(){}}));
  const closing='Các hoạt động này cần quản lí nguồn lợi';
  assert(html.indexOf(closing)>html.indexOf('c) Thuỷ sản'));
  const audio=buildLessonNarration({...lesson,sections:[section]},{[section.entryQuestion!.id]:section.entryQuestion!.answer}).map(segment=>segment.text).join(' ');
  assert(audio.indexOf(closing)>audio.indexOf('c) Thuỷ sản'));
  assert.equal(resolveTextbookParts(['Ý a','KHÔNG RÕ VỊ TRÍ','Ý b'],{...hierarchy,bodySignature:textbookBodySignature(['Ý a','KHÔNG RÕ VỊ TRÍ','Ý b']),parts:[{title:'a',pointIndices:[0]},{title:'b',pointIndices:[2]}]}),undefined);
});

test('reading position can select an actual a/b heading while its unlock gate still resolves to the main section',()=>{
  const lesson=getLessonDetailContent('geo11-b04')!,section=lesson.sections[1];
  const outline=getLessonOutline(lesson,false),targets=getLessonReadingTargets(outline);
  const id=`section-${section.id}-part-1-detail-2`;
  const index=targets.findIndex(target=>target.id===id);
  assert(index>=0);
  assert.equal(targets[index].title,'b) An ninh năng lượng');
  assert.equal(getActiveReadingSection(targets.map((target,i)=>({id:target.id,top:(i-index)*200})),108),id);
  assert.equal(getOutlineSectionId(id,outline),`section-${section.id}`);
});

test('the Japan practice report retains its numbered and lettered SGK template inside the gated report section',()=>{
  const lesson=getLessonDetailContent('geo11-b25')!;
  const section=lesson.sections[2],template=section.reportOutline!;
  assert.equal(lesson.sections.filter(part=>!part.isApplication).length,4);
  assert.deepEqual(template.items.map(item=>item.title),['1. Khái quát về hoạt động kinh tế đối ngoại','2. Một số hoạt động kinh tế đối ngoại của Nhật Bản']);
  assert.equal(template.items[1].children!.length,3);
  for(const unlocked of [false,true]){
    const html=renderToStaticMarkup(React.createElement(LessonSectionView,{section,isUnlocked:unlocked,isCompleted:false,onToggleCompleted(){}}));
    const audio=buildLessonNarration({...lesson,sections:[section]},unlocked?{[section.entryQuestion!.id]:section.entryQuestion!.answer}:{}).map(segment=>segment.text).join(' ');
    assert.equal(html.includes('Khung báo cáo gợi ý trong SGK'),unlocked);
    for(const item of template.items[1].children!){assert.equal(html.includes(item.title),unlocked);assert.equal(audio.includes(item.title),unlocked);}
  }
});
