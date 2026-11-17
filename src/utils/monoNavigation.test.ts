import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { InteractionFeedback } from '../components/ui/InteractionFeedback';
import { HomePage } from '../features/home/HomePage';
import { GradeCard } from '../components/ui/GradeCard';
import { GRADES_DATA } from '../content/curriculumData';

const home = () => renderToStaticMarkup(createElement(MemoryRouter, null,
  createElement(InteractionFeedback, null, createElement(HomePage))));

test('Mono home keeps seven real grade destinations, review and the class anchor', () => {
  const html = home();
  assert.equal((html.match(/class="ge-mono-poster"/g) ?? []).length, 8);
  for (const grade of [6, 7, 8, 9, 10, 11, 12]) {
    assert.ok(html.includes(`href="/lop/${grade}"`));
    assert.ok(html.includes(`aria-label="Mở Địa lí lớp ${grade}"`));
  }
  assert.ok(html.includes('id="chon-lop"'));
  assert.ok(html.includes('href="/#chon-lop"'));
  assert.ok(html.includes('href="/on-tap"'));
  assert.ok(html.includes('href="/lop/6/geo6-b18"'));
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert.match(html, /aria-label="GEOEASY"/);
});

test('all decorative poster and globe references resolve to unique SVG definitions', () => {
  const html = home();
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size);
  const references = [...html.matchAll(/url\(#([^\)]+)\)/g)].map(match => match[1]);
  assert.ok(references.length > 15);
  for (const reference of references) assert.ok(ids.includes(reference), reference);
});

test('level poster cards retain catalog titles, item counts and routes', () => {
  for (const grade of [6, 7, 8, 9, 10, 11, 12] as const) {
    const curriculum = GRADES_DATA[grade];
    const html = renderToStaticMarkup(createElement(MemoryRouter, null, createElement(GradeCard, { curriculum })));
    assert.ok(html.includes(`href="/lop/${grade}"`));
    assert.ok(html.includes(curriculum.title));
    assert.ok(html.includes(`${curriculum.totalLessons} MỤC HỌC`));
    assert.ok(html.includes('ge-mono-poster-frame'));
  }
});
