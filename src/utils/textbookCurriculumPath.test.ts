import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import React from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { GradePage } from '../features/lessons/GradePage';
import { getChapterGroupsByGrade } from './curriculum';
import { getTextbookCurriculumPath } from './textbookCurriculumPath';

const { create, act } = createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const grade10Parts = ['Phần một. Một số vấn đề chung', 'Phần hai. Địa lí tự nhiên', 'Phần ba. Địa lí kinh tế – xã hội'];
const page = (grade: number) => React.createElement(MemoryRouter, { initialEntries: [`/lop/${grade}`] },
  React.createElement(Routes, null, React.createElement(Route, { path: '/lop/:grade', element: React.createElement(GradePage) })),
);
const textOf = (node: any): string => typeof node === 'string' ? node : (node.children ?? []).map(textOf).join('');
const hasClass = (node: any, name: string) => typeof node.type === 'string' && node.props.className?.split(/\s+/).includes(name);

test('curriculum paths follow the primary grade 10 part ranges and separate grade 11 parts from regions', () => {
  const chapter = 'CHƯƠNG SGK';
  assert.deepEqual(getTextbookCurriculumPath(10, 'MỘT SỐ VẤN ĐỀ CHUNG', 1), [grade10Parts[0]]);
  for (const number of [2, 3]) assert.deepEqual(getTextbookCurriculumPath(10, chapter, number), [grade10Parts[0], chapter]);
  for (const number of [4, 18]) assert.deepEqual(getTextbookCurriculumPath(10, chapter, number), [grade10Parts[1], chapter]);
  for (const number of [19, 40]) assert.deepEqual(getTextbookCurriculumPath(10, chapter, number), [grade10Parts[2], chapter]);
  assert.deepEqual(getTextbookCurriculumPath(11, 'Phần 1. Một số vấn đề về kinh tế – xã hội thế giới', 1), ['Phần 1. Một số vấn đề về kinh tế – xã hội thế giới']);
  assert.deepEqual(getTextbookCurriculumPath(11, 'Phần 2. Địa lí khu vực và quốc gia / Nhật Bản', 23), ['Phần 2. Địa lí khu vực và quốc gia', 'Nhật Bản']);
  for (const grade of [6, 7, 8, 9, 12]) assert.deepEqual(getTextbookCurriculumPath(grade, 'Tên nhóm SGK', 1), ['Tên nhóm SGK']);
});

test('all 196 grade cards retain their links and follow the visible textbook heading levels without duplicate part labels', async () => {
  let cards = 0;
  for (const grade of [6, 7, 8, 9, 10, 11, 12] as const) {
    const groups = getChapterGroupsByGrade(grade);
    let tree: any;
    try {
      await act(async () => { tree = create(page(grade)); });
      const catalogue = tree.root.findAll((node: any) => hasClass(node, 'ge-grade-catalogue'))[0];
      const headings = catalogue.findAll((node: any) => ['h3', 'h4', 'h5'].includes(node.type)).map((node: any) => ({ level: Number(node.type.slice(1)), title: textOf(node) }));
      const expected: typeof headings = [];
      let previousPart: string | undefined;
      for (const group of groups) {
        let part: string | undefined;
        let child: string | undefined = group.title;
        if (grade === 10) {
          const first = group.lessons[0].lessonNumber!;
          part = grade10Parts[first <= 3 ? 0 : first <= 18 ? 1 : 2];
          child = first === 1 ? undefined : group.title;
        } else if (grade === 11) {
          [part, child] = group.title.split(' / ');
        }
        if (part && part !== previousPart) expected.push({ level: 3, title: part });
        if (child) expected.push({ level: part ? 4 : 3, title: child });
        for (const lesson of group.lessons) {
          expected.push({ level: part && child ? 5 : 4, title: lesson.title });
          assert.equal(tree.root.findAllByType('a').filter((node: any) => node.props.href === `/lop/${grade}/${lesson.id}`).length, 1, lesson.id);
          cards++;
        }
        previousPart = part;
      }
      assert.deepEqual(headings, expected, `grade ${grade}: true part / chapter / lesson levels`);
      assert.equal(tree.root.findAll((node: any) => hasClass(node, 'ge-grade-chapter')).length, groups.length, `grade ${grade}: same chapter containers`);
      assert.equal(tree.root.findAll((node: any) => hasClass(node, 'ge-grade-lesson-card')).length, groups.reduce((count, group) => count + group.lessons.length, 0));
      if (grade === 10) assert.equal(tree.root.findAll((node: any) => hasClass(node, 'ge-grade-part-heading')).length, 3);
      if (grade === 11) assert.equal(tree.root.findAll((node: any) => hasClass(node, 'ge-grade-part-heading')).length, 2);
    } finally {
      if (tree) await act(async () => tree.unmount());
    }
  }
  assert.equal(cards, 196);
});

test('search shows a part once before its first visible chapter or region, and clearing restores the complete hierarchy', async () => {
  for (const { grade, queries } of [
    { grade: 10, queries: [{ query: 'Thạch quyển', part: grade10Parts[1], children: ['CHƯƠNG 3. THẠCH QUYỂN'] }, { query: '19', part: grade10Parts[2], children: ['CHƯƠNG 8. ĐỊA LÍ DÂN CƯ'] }] },
    { grade: 11, queries: [{ query: 'Nhật Bản', part: 'Phần 2. Địa lí khu vực và quốc gia', children: ['Nhật Bản'] }, { query: 'liên', part: 'Phần 2. Địa lí khu vực và quốc gia', children: ['Khu vực Mỹ La-tinh', 'Liên minh châu Âu', 'Liên bang Nga'] }] },
  ]) {
    let tree: any;
    try {
      await act(async () => { tree = create(page(grade)); });
      const allCards = tree.root.findAll((node: any) => hasClass(node, 'ge-grade-lesson-card')).length;
      for (const { query, part, children } of queries) {
        await act(async () => tree.root.findByType('input').props.onChange({ target: { value: query } }));
        const partHeadings = tree.root.findAll((node: any) => hasClass(node, 'ge-grade-part-heading'));
        assert.deepEqual(partHeadings.map(textOf), [part], `${grade}: ${query}`);
        assert.equal(partHeadings[0].type, 'h3');
        const groupHeadings = tree.root.findAllByType('h4').filter((node: any) => hasClass(node, 'ge-chip-label'));
        assert.deepEqual(groupHeadings.map(textOf), children);
        const cards = tree.root.findAll((node: any) => hasClass(node, 'ge-grade-lesson-card'));
        assert(cards.length > 0);
        for (const card of cards) assert.equal(card.findAllByType('h5').length, 1, 'lesson stays below its visible region/chapter');
        await act(async () => tree.root.findByProps({ 'aria-label': 'Xóa từ khóa tìm kiếm' }).props.onClick());
        assert.equal(tree.root.findAll((node: any) => hasClass(node, 'ge-grade-lesson-card')).length, allCards);
        assert.equal(tree.root.findAll((node: any) => hasClass(node, 'ge-grade-part-heading')).length, grade === 10 ? 3 : 2);
      }
    } finally {
      if (tree) await act(async () => tree.unmount());
    }
  }
});
