import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {LessonSectionView} from '../features/lessons/engine/LessonSectionView';
import {getLessonDetailContent} from '../content/lessonData';
import {buildLessonNarration} from './lessonNarration';
import {readingGroups} from './lessonReadingContent';
import {LessonObjectives} from '../features/lessons/engine/LessonObjectives';

const fixture=()=>{
  const lesson=getLessonDetailContent('geo6-b03')!;
  const main=['LUẬN ĐIỂM MỘT; vì có điều kiện nên có hệ quả.','LUẬN ĐIỂM HAI có đủ chủ thể.'];
  const child=['LUẬN ĐIỂM NHÁNH MỘT.','LUẬN ĐIỂM NHÁNH HAI.'];
  const section={...lesson.sections[0],detailedContent:{paragraphs:main,readingGroups:[{title:'Giải thích cơ chế',points:main}]},subsections:[{title:'Nhánh có cấu trúc',paragraphs:child,summaryPoints:[],readingGroups:[{title:'Ý nghĩa của kết quả',points:child}]}]};
  return {lesson:{...lesson,sections:[section],activities:[],keyTakeaways:[]},section};
};

test('editorial groups stay labelled but do not impersonate SGK headings, and preserve intact authored ideas',()=>{
  const {section}=fixture();
  const html=renderToStaticMarkup(React.createElement(LessonSectionView,{section,isUnlocked:true,isCompleted:false,onToggleCompleted(){}}));
  assert.match(html,/<p[^>]*><strong>Giải thích cơ chế<\/strong><\/p>/);
  assert.match(html,/<p[^>]*><strong>Ý nghĩa của kết quả<\/strong><\/p>/);
  assert.doesNotMatch(html,/<h[2-6][^>]*>(?:Giải thích cơ chế|Ý nghĩa của kết quả)<\/h[2-6]>/);
  assert.match(html,/<h3[^>]*>Nhánh có cấu trúc<\/h3>/);
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1]);assert.equal(ids.length,new Set(ids).size);
  assert.match(html,/<li>LUẬN ĐIỂM MỘT; vì có điều kiện nên có hệ quả\.<\/li>/);
  assert.equal((html.match(/LUẬN ĐIỂM MỘT/g)??[]).length,1);
});

test('group labels and their theory remain hidden until the gate is correct, in both rendering and speech',()=>{
  const {lesson,section}=fixture();
  const html=renderToStaticMarkup(React.createElement(LessonSectionView,{section,isUnlocked:false,isCompleted:false,onToggleCompleted(){}}));
  assert.doesNotMatch(html,/Giải thích cơ chế|Ý nghĩa của kết quả|LUẬN ĐIỂM/);
  const locked=buildLessonNarration(lesson,{}).map(segment=>segment.text).join(' ');
  assert.doesNotMatch(locked,/Giải thích cơ chế|Ý nghĩa của kết quả|LUẬN ĐIỂM/);
  const q=section.entryQuestion!;
  const opened=buildLessonNarration(lesson,{[q.id]:q.answer}).map(segment=>segment.text).join(' ');
  assert.match(opened,/Giải thích cơ chế.*LUẬN ĐIỂM MỘT.*LUẬN ĐIỂM HAI.*Ý nghĩa của kết quả.*LUẬN ĐIỂM NHÁNH MỘT/);
  assert.equal((opened.match(/LUẬN ĐIỂM MỘT/g)??[]).length,1);
});

test('stale, empty or reordered groups fall back to the current prose without dropping a word or reading stale content',()=>{
  const {lesson,section}=fixture();
  const paragraphs=section.detailedContent.paragraphs;
  for(const groups of [[],[{title:'',points:paragraphs}],[{title:'Nội dung lỗi',points:[...paragraphs].reverse()}],[{title:'Nội dung cũ',points:['LÝ THUYẾT CŨ SAI.']}]]){
    assert.equal(readingGroups(paragraphs,groups),undefined);
    const changed={...section,entryQuestion:undefined,detailedContent:{paragraphs,readingGroups:groups}};
    const html=renderToStaticMarkup(React.createElement(LessonSectionView,{section:changed,isUnlocked:true,isCompleted:false,onToggleCompleted(){}}));
    const audio=buildLessonNarration({...lesson,sections:[changed]},{}).map(segment=>segment.text).join(' ');
    assert.match(html,/LUẬN ĐIỂM MỘT/);assert.match(audio,/LUẬN ĐIỂM MỘT/);
    assert.doesNotMatch(html+audio,/LÝ THUYẾT CŨ SAI|Nội dung lỗi|Nội dung cũ/);
  }
});

test('a learning goal keeps its condition and result in the same authored idea',()=>{
  const objective='Giải thích được mối liên hệ; vì các điều kiện phối hợp nên cần xét chúng cùng nhau.';
  const html=renderToStaticMarkup(React.createElement(LessonObjectives,{objectives:[objective]}));
  assert.equal((html.match(/<li>/g)??[]).length,1);
  assert(html.includes(objective));
});
