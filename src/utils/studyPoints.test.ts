import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {beforeContentRefinementV101} from './fixtures/contentRefinementV101';
import {beforeTheoryReview} from './fixtures/lessonTheoryReview20261209';
import {GRADE_LEARNING_CONTENT} from '../content/learningContent';
import breaks from '../content/studyPointBreaks.json';
import {getStudyPoints} from './studyPoints';
import {LessonStudyPoints} from '../features/lessons/engine/LessonStudyPoints';
import {hasLessonText,lessonVisibleText} from './fixtures/lessonVisibleText';

test('study points preserve abbreviations, numbered headings, dates and numerical values rather than breaking inside them',()=>{
  assert.deepEqual(getStudyPoints('TP. Hồ Chí Minh là đầu mối. Năm 2020 đạt 2.723,3 tỉ USD.'),['TP. Hồ Chí Minh là đầu mối.','Năm 2020 đạt 2.723,3 tỉ USD.']);
  assert.deepEqual(getStudyPoints('1. Thương mại. Ph. Ma-gien-lăng là tên trong SGK.'),['1. Thương mại.','Ph. Ma-gien-lăng là tên trong SGK.']);
  assert.deepEqual(getStudyPoints('Ví dụ: 1 cm ứng với 1 km; đây là dữ kiện giả định.'),['Ví dụ: 1 cm ứng với 1 km;','đây là dữ kiện giả định.']);
  assert.deepEqual(getStudyPoints('Các mốc: 13,5; 13,1; 11,1 tỉ USD.'),['Các mốc: 13,5; 13,1; 11,1 tỉ USD.']);
  assert.deepEqual(getStudyPoints('Nguồn (năm 2020; đơn vị tỉ USD) phải đọc cùng số liệu.'),['Nguồn (năm 2020; đơn vị tỉ USD) phải đọc cùng số liệu.']);
  assert.deepEqual(getStudyPoints('Cụm “khai thác; nuôi trồng” cần đọc nguyên nghĩa.'),['Cụm “khai thác; nuôi trồng” cần đọc nguyên nghĩa.']);
  assert.deepEqual(getStudyPoints('  \n '),[]);
  assert.deepEqual(getStudyPoints('Dân số tăng thêm.\n\n101,3 triệu là dân số trung bình năm 2024.'),['Dân số tăng thêm.','101,3 triệu là dân số trung bình năm 2024.']);
});

test('every visible knowledge text across 196 lessons retains its words, scope and numbers, with no study point over 45 words',()=>{
  let lessons=0,main=0,branches=0,points=0;
  const allTexts:string[]=[];
  for(const bank of Object.values(GRADE_LEARNING_CONTENT))for(const lesson of bank.lessons){
    lessons++;main+=lesson.topics.length;
    const texts=[...lesson.takeaways,...lesson.objectives,lesson.application.text];
    for(const topic of lesson.topics){texts.push(topic.body);for(const part of topic.subtopics??[]){branches++;texts.push(part.body);}}
    for(const section of lesson.inquiryPath!.sections)texts.push(...section.keyIdeas,...(section.example?[section.example]:[]));
    for(const text of texts){
      const result=getStudyPoints(text);points+=result.length;allTexts.push(text.replace(/\s+/g,' ').trim());
      assert.equal(result.join(' '),text.replace(/\s+/g,' ').trim(),`${lesson.lessonId}:dropped/reordered source text`);
      assert(result.every(point=>point.trim().split(/\s+/).length<=45),`${lesson.lessonId}:long point`);
    }
  }
  assert.equal(lessons,196);assert.equal(main,543);assert.equal(branches,645);assert(points>main+branches);
  // Legacy break overrides remain valid for the exact v99 prose they were authored for.
  const earlierTexts=Object.values(GRADE_LEARNING_CONTENT).flatMap(bank=>beforeTheoryReview(beforeContentRefinementV101(bank)).lessons.flatMap(lesson=>[...lesson.takeaways,...lesson.objectives,lesson.application.text,...lesson.topics.flatMap(topic=>[topic.body,...(topic.subtopics??[]).map(part=>part.body)]),...lesson.inquiryPath!.sections.flatMap(section=>[...section.keyIdeas,...(section.example?[section.example]:[])])])).map(text=>text.replace(/\s+/g,' ').trim());
  for(const [source,parts]of Object.entries(breaks)){
    assert(allTexts.some(text=>text.includes(source))||earlierTexts.some(text=>text.includes(source)),source);
    assert.equal(parts.join(' '),source);
  }
});

test('knowledge renders as native short list items, keeps label emphasis and literal text safe, without duplicating authored list markers',()=>{
  const html=renderToStaticMarkup(React.createElement(LessonStudyPoints,{items:['Khái niệm: mô hình thu nhỏ. Có biến dạng; cần đọc chú giải.','- Không bỏ mốc năm.','Ví dụ: <script> là văn bản, không chạy mã.']}));
  assert.match(html,/^<ul class="ge-study-points">/);assert.equal((html.match(/<li>/g)??[]).length,5);
  assert.match(html,/<strong>Khái niệm:<\/strong>/);assert.doesNotMatch(html,/<p>|<script>|<li>- /);
  assert.match(lessonVisibleText(html),/Không bỏ mốc năm/);assert.match(lessonVisibleText(html),/<script> là văn bản/);
  assert(hasLessonText(html,'- Không bỏ mốc năm.'));
});
