import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {buildLessonNarration} from './lessonNarration';
import {GRADE_LEARNING_CONTENT} from '../content/learningContent';
import {hasLessonText} from './fixtures/lessonVisibleText';
import { LearningTable } from '../components/learning/LearningTable';
import { LessonSectionView } from '../features/lessons/engine/LessonSectionView';
import { LessonReferences } from '../features/lessons/engine/LessonReferences';
import { getLessonDetailContent } from '../content/lessonData';
import { getLessonOutline, getLessonSubsections, getOutlineSectionId } from './lessonOutline';
import type { LessonReference } from '../types/lessonEngine';

test('multiple learning tables have unique accessible names, keyboard hints and real row headers', () => {
  const table = { title: 'GDP theo năm — tỉ USD', columns: ['Vùng', '2000', '2020'], rows: [['A', 1000, 2000], ['B', 300, 500]] };
  const html = renderToStaticMarkup(React.createElement(React.Fragment, null,
    React.createElement(LearningTable, table), React.createElement(LearningTable, table)));
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size);
  assert.equal((html.match(/role="region"/g) ?? []).length, 2);
  assert.equal((html.match(/tabindex="0"/g) ?? []).length, 2);
  for (const match of html.matchAll(/aria-labelledby="([^"]+)" aria-describedby="([^"]+)"/g)) {
    assert.ok(html.includes(`<caption id="${match[1]}">GDP theo năm — tỉ USD</caption>`));
    assert.ok(html.includes(`id="${match[2]}"`));
  }
  assert.equal((html.match(/scope="row"/g) ?? []).length, 4);
  assert.equal((html.match(/scope="col"/g) ?? []).length, 6);
  assert.match(html, /1\.000/);
  assert.match(html, /phím ← \/ →; nhấn Tab để đi tiếp/);
});

test('long section links reach the same labelled subsection in the unified lesson view without changing content', () => {
  const lesson = getLessonDetailContent('geo11-b20')!;
  const section = lesson.sections.find(section => (section.subsections?.length ?? 0) > 1)!;
  const before = JSON.stringify(section), targets = getLessonSubsections(section);
  {
    const html = renderToStaticMarkup(React.createElement(LessonSectionView, { section, isUnlocked: true, isCompleted: false, onToggleCompleted: () => {} }));
    for (const target of targets) {
      assert.ok(html.includes(`href="#${target.id}"`));
      assert.ok(html.includes(`id="${target.id}" aria-labelledby="heading-${target.id}"`));
      assert.ok(html.includes(`<h3 id="heading-${target.id}">${target.title}</h3>`));
    }
    assert.match(html, /Các phần trong/);
  }
  assert.equal(JSON.stringify(section), before);
});

test('subsection deep links activate their exact parent while unknown branches cannot change the outline', () => {
  const lesson = getLessonDetailContent('geo11-b20')!, entries = getLessonOutline(lesson, false);
  const section = lesson.sections.find(section => section.subsections?.length)!;
  const first = getLessonSubsections(section)[0];
  assert.equal(getOutlineSectionId(first.id, entries), `section-${section.id}`);
  assert.equal(getOutlineSectionId(`section-${section.id}-part-999`, entries), null);
  assert.equal(getOutlineSectionId(`${first.id}-extra`, entries), null);
  assert.equal(entries.filter(entry => entry.sectionId).length, lesson.sections.length);
  assert.equal(getOutlineSectionId('section-references', entries), 'section-references');
});

test('quick comparison tables have a caption and first-column headers within the main lesson', () => {
  const original = getLessonDetailContent('geo11-b20')!.sections[0];
  const section = { ...original, summaryContent: { summaryPoints: ['Ghi nhớ.'], quickTable: { headers: ['Tiêu chí', 'A', 'B'], rows: [['Đặc điểm', 'Cao', 'Thấp']] } } };
  const html = renderToStaticMarkup(React.createElement(LessonSectionView, { section, isUnlocked: true, isCompleted: false, onToggleCompleted: () => {} }));
  assert.match(html, /<caption[^>]*>Bảng so sánh — /);
  assert.ok(html.includes('<th scope="row">Đặc điểm</th>'));
  assert.match(html, /aria-describedby=/);
});

test('reference disclosure is a heading and external link names announce the new tab', () => {
  const references: LessonReference[] = [{ type: 'official_standard', title: 'Nguồn dữ liệu năm 2020', authorOrPublisher: 'Cơ quan thống kê', url: 'https://example.org/data', note: 'Đơn vị: tỉ USD; phạm vi năm 2020.' }, { type: 'textbook', title: 'Sách in', authorOrPublisher: 'Nhà xuất bản' }];
  const before = JSON.stringify(references);
  const html = renderToStaticMarkup(React.createElement(LessonReferences, { references, sources: [] }));
  assert.match(html, /<h2 id="heading-references">/);
  assert.match(html, /target="_blank" rel="noreferrer"/);
  assert.match(html, /Nguồn dữ liệu năm 2020/);
  assert.match(html, /mở trong thẻ mới/);
  assert.match(html, /Đơn vị: tỉ USD; phạm vi năm 2020/);
  assert.equal((html.match(/<a /g) ?? []).length, 1);
  assert.equal(JSON.stringify(references), before);
});


test('an empty old body falls back to its existing core points in both the main lesson and narration without bypassing gates',()=>{
  const lesson=getLessonDetailContent('geo6-b03')!;
  const section={...lesson.sections[0],entryQuestion:undefined,detailedContent:{paragraphs:[]},summaryContent:{summaryPoints:['Ý chính còn đầy đủ.']},subsections:[{title:'Nhánh học',paragraphs:[],summaryPoints:['Ý của nhánh còn đầy đủ.']}]};
  const html=renderToStaticMarkup(React.createElement(LessonSectionView,{section,isUnlocked:true,isCompleted:false,onToggleCompleted(){}}));
  assert.match(html,/Ý chính còn đầy đủ/);assert.match(html,/Ý của nhánh còn đầy đủ/);
  const text=buildLessonNarration({...lesson,sections:[section]},{}).map(s=>s.text).join(' ');
  assert.match(text,/Ý chính còn đầy đủ/);assert.match(text,/Ý của nhánh còn đầy đủ/);
  const locked={...section,entryQuestion:lesson.sections[0].entryQuestion!};
  assert.doesNotMatch(buildLessonNarration({...lesson,sections:[locked]},{}).map(s=>s.text).join(' '),/còn đầy đủ/);
});


test('all 196 lessons expose every authored main and branch point in the unified view with no quick-reading control',()=>{
  let lessons=0,headings=0,branches=0;
  for(const bank of Object.values(GRADE_LEARNING_CONTENT))for(const item of bank.lessons){
    lessons++;
    const lesson=getLessonDetailContent(item.lessonId)!;
    for(const section of lesson.sections){
      const html=renderToStaticMarkup(React.createElement(LessonSectionView,{section,isUnlocked:true,isCompleted:false,onToggleCompleted(){}}));
      assert.doesNotMatch(html,/Ghi nhớ nhanh|Học chi tiết|Tóm tắt ý chính cốt lõi/);
      if(!section.isApplication)headings++;
      for(const point of section.detailedContent?.paragraphs??[])assert(hasLessonText(html,point),item.lessonId+':'+section.id);
      for(const part of section.subsections??[]){branches++;for(const point of part.paragraphs)assert(hasLessonText(html,point),item.lessonId+':'+part.title);}
    }
  }
  assert.equal(lessons,196);assert.equal(headings,543);assert.equal(branches,645);
});
