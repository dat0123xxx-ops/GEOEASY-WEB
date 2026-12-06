import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {createRequire} from 'node:module';
import {renderToStaticMarkup} from 'react-dom/server';
import type {LessonIllustration} from '../types/lessonIllustration';
import {LessonIllustrations} from '../features/lessons/engine/LessonIllustrations';

const {create, act} = createRequire(import.meta.url)('react-test-renderer');
(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT: boolean}).IS_REACT_ACT_ENVIRONMENT = true;
const textOf = (node: any): string => typeof node === 'string' ? node : (node.children ?? []).map(textOf).join('');
const figure: LessonIllustration = {
  id: 'coast', title: 'Bờ biển bị sóng bào mòn', src: '/assets/lessons/coast.webp',
  alt: 'Sóng vỗ vào chân vách đá ven biển; phần chân vách bị khoét lõm.',
  caption: 'Sóng tác động lâu ngày có thể làm lùi vách biển.',
  observation: 'Tìm phần vách đá tiếp xúc trực tiếp với sóng.',
  kind: 'photo', reviewStatus:'in_review', width: 1200, height: 800,
  credit: {author: 'Tác giả ảnh', label: 'Kho ảnh địa lí', url: 'https://example.org/coast', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'},
};

test('inline figures preserve the accessible description, source and license without changing textbook headings', () => {
  const html = renderToStaticMarkup(React.createElement(LessonIllustrations, {figures: [figure]}));
  assert.match(html, /<figure\b/); assert.match(html, /<figcaption\b/);
  assert.doesNotMatch(html, /<h[1-6]\b|role="heading"/);
  for (const text of [figure.title, figure.alt, figure.caption, figure.observation!, figure.credit.author, figure.credit.label, figure.credit.license]) assert(html.includes(text), text);
  assert.match(html, /width="1200"/); assert.match(html, /height="800"/);
  assert.match(html, /loading="lazy"/); assert.match(html, /decoding="async"/);
  assert.match(html, /href="https:\/\/example.org\/coast" target="_blank" rel="noopener noreferrer"/);
  assert.match(html, /href="https:\/\/creativecommons.org\/licenses\/by\/4.0\/" target="_blank" rel="noopener noreferrer"/);
  assert.doesNotMatch(html, /Ảnh minh họa tạo bằng AI|Sơ đồ giản lược/);
  assert.equal(renderToStaticMarkup(React.createElement(LessonIllustrations, {figures: []})), '');
  assert.equal(renderToStaticMarkup(React.createElement(LessonIllustrations)), '');
});

test('generated images and simplified diagrams identify their nature and state scientific limits separately from the caption', () => {
  const scientificNote = 'Sơ đồ không theo tỉ lệ; mũi tên biểu diễn hướng chuyển động.';
  const html = renderToStaticMarkup(React.createElement(LessonIllustrations, {figures: [
    {...figure, id: 'generated', kind: 'generated', scientificNote},
    {...figure, id: 'diagram', kind: 'diagram', scientificNote, credit: {...figure.credit, url: '', licenseUrl: ''}},
  ]}));
  assert.match(html, /data-multiple="true"/);
  assert.match(html, /<p class="ge-lesson-illustration-kind">Ảnh minh họa tạo bằng AI<\/p>/);
  assert.match(html, /<p class="ge-lesson-illustration-kind">Sơ đồ giản lược<\/p>/);
  assert(html.includes(scientificNote));
  assert.equal((html.match(/Tác giả: Tác giả ảnh/g) ?? []).length, 2);
  assert.equal((html.match(/Giấy phép:/g) ?? []).length, 2);
  assert.doesNotMatch(html, /href=""/);
});

test('administrative maps expose the dated current-name comparison as an accessible disclosure without adding SGK headings',()=>{
  const map:LessonIllustration={...figure,kind:'map',mapMeta:{
    projection:'Trụ cách đều',dataAsOf:'2026-12-06',scope:'Việt Nam',adminLevel:'province',
    sources:[{title:'Văn bản đối chiếu',url:'https://chinhphu.vn/'}],
    administrativeReference:{asOf:'2026-12-06',unitCount:34,provinceCount:25,cityCount:9,
      units:[{code:'75',name:'Thành phố Đồng Nai',previousNames:['Bình Phước','Đồng Nai']}]},
  }};
  const html=renderToStaticMarkup(React.createElement(LessonIllustrations,{figures:[map]}));
  assert.match(html,/<details class="ge-lesson-map-reference"><summary>/);
  assert.match(html,/06\/12\/2026/);assert.match(html,/25 tỉnh và 9 thành phố trực thuộc trung ương/);
  assert.match(html,/<th scope="col">Tên hiện hành/);assert.match(html,/<th scope="row">Thành phố Đồng Nai/);
  assert.match(html,/Bình Phước, Đồng Nai/);assert.match(html,/tabindex="0"/);
  assert.doesNotMatch(html,/<h[1-6]\b|role="heading"/);
});

// React mount/error events, not a browser download, responsive layout or screenreader test.
test('an unmounted figure has no image source; an image error retains its description, observation and readable credit', async () => {
  let tree: any;
  const content = (unlocked: boolean, current = figure) => React.createElement('div', null, unlocked ? React.createElement(LessonIllustrations, {figures: [current]}) : null);
  try {
    await act(async () => { tree = create(content(false)); });
    assert.equal(tree.root.findAllByType('img').length, 0);
    assert(!JSON.stringify(tree.toJSON()).includes(figure.src));
    await act(async () => tree.update(content(true)));
    assert.equal(tree.root.findByType('img').props.alt, figure.alt);
    assert.equal(tree.root.findByType('img').props.src, figure.src);
    await act(async () => tree.root.findByType('img').props.onError());
    assert.equal(tree.root.findAllByType('img').length, 0);
    assert.equal(tree.root.findByProps({role: 'img'}).props['aria-label'], figure.alt);
    for (const text of ['Chưa tải được hình minh họa.', figure.alt, figure.observation!, figure.credit.author, figure.credit.label, figure.credit.license]) assert(textOf(tree.root).includes(text), text);
    await act(async () => tree.update(content(true, {...figure, src: '/assets/lessons/replacement.webp'})));
    assert.equal(tree.root.findByType('img').props.src, '/assets/lessons/replacement.webp');
  } finally { if (tree) await act(async () => tree.unmount()); }
});
