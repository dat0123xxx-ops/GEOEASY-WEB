import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { InteractionFeedback } from '../components/ui/InteractionFeedback';
import { HomePage } from '../features/home/HomePage';
import { GradeCard } from '../components/ui/GradeCard';
import { GRADES_DATA } from '../content/curriculumData';
import { GeographyArtwork } from '../components/ui/GeographyArtwork';
import { GRADE_POSTER_THEMES } from '../components/ui/gradePosterThemes';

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
  assert.ok(html.includes('id="dong-ho-kiem-tra"'));
  assert.ok(!html.includes('Đi xa hơn trang sách'));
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

test('each grade keeps the same curriculum artwork and live subtitle on home and level pages', () => {
  const html = home();
  const expectedTopics = ['earth', 'continents', 'vietnam-nature', 'vietnam-economy', 'geography-systems', 'world-connections', 'vietnam-regions'];
  const homeScenes = [...html.matchAll(/data-poster-scene="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(homeScenes, [...expectedTopics, 'review']);
  for (const [index, grade] of ([6, 7, 8, 9, 10, 11, 12] as const).entries()) {
    const card = renderToStaticMarkup(createElement(MemoryRouter, null, createElement(GradeCard, { curriculum: GRADES_DATA[grade] })));
    assert.ok(card.includes(`data-poster-scene="${expectedTopics[index]}"`));
    const subtitle = GRADE_POSTER_THEMES[grade].subtitle.replace(/&/g, '&amp;');
    assert.ok(html.includes(`<span>${subtitle}</span>`));
    assert.ok(card.includes(`<span>${subtitle}</span>`));
  }
});

test('all eight posters have distinct geometry rather than cycling four motifs through different colors', () => {
  const topics = [...Object.values(GRADE_POSTER_THEMES).map(theme => theme.topic), 'review' as const];
  const geometry = topics.map(topic => {
    const svg = renderToStaticMarkup(createElement(GeographyArtwork, { topic }));
    assert.ok(svg.includes('viewBox="0 0 300 450"'));
    assert.ok(svg.includes('aria-hidden="true"'));
    assert.ok(!svg.includes('<text'), 'titles remain live HTML, outside the decorative SVG');
    const scene = svg.slice(svg.indexOf('<g data-poster-scene='));
    return scene.replace(/data-poster-scene="[^"]+"|(?:fill|stroke|opacity|fill-opacity|stroke-opacity)="[^"]+"/g, '');
  });
  assert.equal(new Set(geometry).size, 8);
});
