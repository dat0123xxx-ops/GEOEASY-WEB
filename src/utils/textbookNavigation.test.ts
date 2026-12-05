import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { getLessonDetailContent } from '../content/lessonData';
import { getEarthModulesForLesson } from '../content/earthSystems';
import { TableOfContents } from '../features/lessons/engine/TableOfContents';
import { LessonSectionView } from '../features/lessons/engine/LessonSectionView';
import { getAllLessons } from './curriculum';
import { getLessonOutline, getOutlineSectionId } from './lessonOutline';
import type { LessonOutlineChild } from './lessonOutline';
import { textbookBodySignature } from './textbookHierarchy';

const { create, act } = createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const noop = () => {};
const escapeText = (value: string) => renderToStaticMarkup(React.createElement('span', null, value)).slice(6, -7);
const toc = (entries: ReturnType<typeof getLessonOutline>, activeSectionId?: string) => renderToStaticMarkup(
  React.createElement(TableOfContents, { entries, activeSectionId, completedSectionIds: [], onNavigateTo: noop }),
);

// Read the rendered list nesting, so a flat sequence of correct links cannot satisfy the hierarchy check.
function renderedLinks(html: string) {
  let depth = 0;
  const stack: string[] = [];
  const links: { depth: number; href: string; title: string; current: boolean }[] = [];
  for (const match of html.matchAll(/<\/(?:ol|li)>|<(?:ol|li)\b[^>]*>|<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    if (match[0] === '</ol>') { assert.equal(stack.pop(), 'ol'); depth--; }
    else if (match[0] === '</li>') assert.equal(stack.pop(), 'li');
    else if (match[0].startsWith('<ol')) {
      if (depth) assert.equal(stack.at(-1), 'li', 'nested list belongs inside its parent list item');
      stack.push('ol'); depth++;
    } else if (match[0].startsWith('<li')) { assert.equal(stack.at(-1), 'ol'); stack.push('li'); }
    else {
      assert.equal(stack.at(-1), 'li', 'each navigation link belongs to a list item');
      links.push({
        depth,
        href: /href="([^"]+)"/.exec(match[1])![1],
        title: match[2].replace(/<[^>]*>/g, ''),
        current: /aria-current="location"/.test(match[1]),
      });
    }
  }
  assert.equal(depth, 0, 'balanced semantic ordered lists');
  assert.equal(stack.length, 0);
  return links;
}

const flattenChildren = (children: LessonOutlineChild[]): LessonOutlineChild[] => children.flatMap(child => [child, ...flattenChildren(child.children ?? [])]);
const expectedLinks = (children: LessonOutlineChild[], depth = 2): ReturnType<typeof renderedLinks> => children.flatMap(child => [
  { depth, href: `#${child.id}`, title: escapeText(child.title), current: false }, ...expectedLinks(child.children ?? [], depth + 1),
]);

test('all 196 lesson TOCs retain the source labels and nest each textbook branch under its own section', () => {
  const items = getAllLessons();
  assert.equal(items.length, 196);
  let branches = 0;
  for (const item of items) {
    const lesson = getLessonDetailContent(item.id)!;
    const entries = getLessonOutline(lesson, getEarthModulesForLesson(item.id).length > 0);
    const links = renderedLinks(toc(entries));
    assert.deepEqual(links.filter(link => link.depth === 1).map(link => link.href), entries.map(entry => `#${entry.id}`), item.id);
    assert.equal(links.length, new Set(links.map(link => link.href)).size, `${item.id}: unique TOC links`);
    const sourceBranchCount = lesson.sections.flatMap(section => section.subsections ?? []).filter(part => part.outlineRole !== 'editorial').length;
    assert.equal(links.filter(link => link.depth === 2).length, sourceBranchCount, item.id);
    for (const section of lesson.sections) {
      const entry = entries.find(entry => entry.sectionId === section.id)!;
      const sourceParts: LessonOutlineChild[] = (section.subsections ?? []).map((part, index) => {
        const id = `section-${section.id}-part-${index + 1}`;
        return { id, title: part.title, ...(part.textbookHierarchy ? { children: part.textbookHierarchy.parts.map((detail, detailIndex) => ({ id: `${id}-detail-${detailIndex + 1}`, title: detail.title })) } : {}) };
      });
      const expected = sourceParts.filter((_, index) => section.subsections![index].outlineRole !== 'editorial');
      assert.deepEqual(entry.children ?? [], expected, `${item.id}: ${section.title}`);
      assert.deepEqual(entry.subsectionIds ?? [], flattenChildren(sourceParts).map(child => child.id), `${item.id}: compatible child IDs`);
      const parentIndex = links.findIndex(link => link.href === `#${entry.id}`);
      const renderedChildren = links.slice(parentIndex + 1, parentIndex + 1 + flattenChildren(expected).length);
      assert.deepEqual(renderedChildren, expectedLinks(expected), `${item.id}: nested source labels`);
      assert.equal(links[parentIndex].title, escapeText(section.isApplication ? `Vận dụng: ${section.title}` : section.title), `${item.id}: unchanged parent label`);
      branches += expected.length;
    }
  }
  assert(branches > 600, 'exercise the actual multi-grade branch corpus');
});

test('every textbook child deep link has one rendered target before and after its section unlocks across all 196 lessons', () => {
  for (const item of getAllLessons()) {
    const lesson = getLessonDetailContent(item.id)!;
    const entries = getLessonOutline(lesson, false);
    for (const unlocked of [false, true]) {
      const html = renderToStaticMarkup(React.createElement(React.Fragment, null, lesson.sections.map(section =>
        React.createElement(LessonSectionView, { key: section.id, section, isUnlocked: unlocked, isCompleted: false, onToggleCompleted: noop }),
      )));
      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
      assert.equal(ids.length, new Set(ids).size, `${item.id}: unique ${unlocked ? 'open' : 'locked'} targets`);
      for (const entry of entries) for (const child of flattenChildren(entry.children ?? [])) {
        assert.equal(ids.filter(id => id === child.id).length, 1, `${item.id}: #${child.id}`);
        assert.equal(getOutlineSectionId(child.id, entries), entry.id, `${item.id}: branch resolves to parent`);
      }
    }
  }
});

test('textbook names remain navigable while gated theory and editorial reading groups stay hidden', () => {
  const original = getLessonDetailContent('geo6-b03')!;
  const points = ['NỘI DUNG NHÁNH ĐƯỢC KHÓA', 'Ý THỨ HAI ĐƯỢC KHÓA'];
  const section = {
    ...original.sections[0], title: 'II. Đề mục SGK',
    detailedContent: { paragraphs: ['KIẾN THỨC CHỈ SAU MỞ KHÓA'], readingGroups: [{ title: 'NHÓM BIÊN TẬP PHẦN CHÍNH', points: ['KIẾN THỨC CHỈ SAU MỞ KHÓA'] }] },
    subsections: [{
      title: '1. Nhánh SGK', paragraphs: points, summaryPoints: [], readingGroups: [{ title: 'NHÓM BIÊN TẬP NHÁNH', points }],
      textbookHierarchy: { bodySignature: textbookBodySignature(points), sourceIds: ['fixture-sgk'], pages: '1', parts: [{ title: 'a) Mục con SGK', pointIndices: [0] }, { title: 'b) Mục con SGK', pointIndices: [1] }] },
    }, { title: 'Mục mở rộng tự biên soạn', paragraphs: ['THUYẾT MINH MỞ RỘNG KHÓA'], summaryPoints: [], outlineRole: 'editorial' as const }],
  };
  const entries = getLessonOutline({ ...original, sections: [section] }, false);
  const navigation = toc(entries);
  assert.deepEqual(renderedLinks(navigation).filter(link => link.depth > 1).map(({ depth, title }) => ({ depth, title })), [
    { depth: 2, title: '1. Nhánh SGK' }, { depth: 3, title: 'a) Mục con SGK' }, { depth: 3, title: 'b) Mục con SGK' },
  ]);
  assert.match(navigation, />II\. Đề mục SGK<\/span>/);
  assert.doesNotMatch(navigation, /NHÓM BIÊN TẬP|KIẾN THỨC CHỈ|NỘI DUNG NHÁNH|Ý THỨ HAI|Mục mở rộng/);
  const parent = entries.find(entry => entry.sectionId === section.id)!;
  const editorialId = `section-${section.id}-part-2`;
  assert.equal(getOutlineSectionId(editorialId, entries), parent.id, 'old editorial deep links still belong to their original section');
  assert.deepEqual(renderedLinks(toc(entries, editorialId)).filter(link => link.current).map(link => link.href), [`#${parent.id}`]);
  const locked = renderToStaticMarkup(React.createElement(LessonSectionView, { section, isUnlocked: false, isCompleted: false, onToggleCompleted: noop }));
  assert.match(locked, />1\. Nhánh SGK<\/h3>/);
  assert.match(locked, new RegExp(`<h4 id="section-${section.id}-part-1-detail-1">a\\) Mục con SGK<\\/h4>`));
  assert.match(locked, new RegExp(`<h4 id="section-${section.id}-part-1-detail-2">b\\) Mục con SGK<\\/h4>`));
  assert.match(locked, /<p id="[^"]+">Mục mở rộng tự biên soạn/);
  assert.doesNotMatch(locked, /NHÓM BIÊN TẬP|KIẾN THỨC CHỈ|NỘI DUNG NHÁNH|Ý THỨ HAI|THUYẾT MINH/);
  const unlocked = renderToStaticMarkup(React.createElement(LessonSectionView, { section, isUnlocked: true, isCompleted: false, onToggleCompleted: noop }));
  for (const child of flattenChildren(parent.children ?? [])) {
    assert.equal([...unlocked.matchAll(/\sid="([^"]+)"/g)].filter(match => match[1] === child.id).length, 1, child.id);
  }
  const stale = { ...section, subsections: section.subsections.map(part => part.textbookHierarchy ? { ...part, textbookHierarchy: { ...part.textbookHierarchy, bodySignature: 'stale' } } : part) };
  const staleOutline = getLessonOutline({ ...original, sections: [stale] }, false);
  assert.equal(renderedLinks(toc(staleOutline)).filter(link => link.depth > 2).length, 0, 'stale metadata never creates unreachable nested links');
});

test('only the exact active child is current; parent-based reading and old child ID contracts keep one current parent', () => {
  const lesson = getLessonDetailContent('geo7-b01')!;
  const entries = getLessonOutline(lesson, true);
  const parent = entries.find(entry => entry.children?.length)!;
  const child = parent.children![0];
  const detail = { id: `${child.id}-detail-1`, title: 'a) Tiểu mục SGK' };
  child.children = [detail]; parent.subsectionIds!.push(detail.id);
  for (const [active, current] of [[parent.id, parent.id], [child.id, child.id], [detail.id, detail.id], ['section-earth-model', 'section-earth-systems'], ['missing-target', undefined]] as const) {
    const links = renderedLinks(toc(entries, active)).filter(link => link.current);
    assert.deepEqual(links.map(link => link.href), current ? [`#${current}`] : [], active);
  }
  const oldEntries = entries.map(({ children, ...entry }) => entry);
  assert.deepEqual(renderedLinks(toc(oldEntries, child.id)).filter(link => link.current).map(link => link.href), [`#${parent.id}`]);
});

test('parent and child links navigate on ordinary activation and preserve modifier or secondary clicks', async () => {
  const entries = getLessonOutline(getLessonDetailContent('geo7-b01')!, false);
  const parent = entries.find(entry => entry.children?.length)!;
  const detail = { id: `${parent.children![0].id}-detail-1`, title: 'a) Tiểu mục SGK' };
  parent.children![0].children = [detail]; parent.subsectionIds!.push(detail.id);
  const navigated: string[] = [];
  let tree: any;
  try {
    await act(async () => { tree = create(React.createElement(TableOfContents, { entries, completedSectionIds: [parent.sectionId!], onNavigateTo: id => navigated.push(id) })); });
    const ids = [parent.id, parent.children![0].id, detail.id];
    for (const [index, id] of ids.entries()) {
      const link = tree.root.findByProps({ href: `#${id}` });
      let prevented = 0;
      const event = { button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, preventDefault() { prevented++; } };
      for (const modified of [{ button: 1 }, { button: 2 }, { metaKey: true }, { ctrlKey: true }, { shiftKey: true }, { altKey: true }]) {
        link.props.onClick({ ...event, ...modified });
        assert.equal(prevented, 0);
      }
      assert.deepEqual(navigated, ids.slice(0, index));
      link.props.onClick(event);
      assert.equal(prevented, 1);
    }
    assert.deepEqual(navigated, ids);
    const progress = tree.root.findByType('progress');
    assert.equal(progress.props.value, 1);
    assert.equal(progress.props.max, entries.filter(entry => entry.sectionId).length, 'completion counts parent sections once');
  } finally {
    if (tree) await act(async () => tree.unmount());
  }
});
