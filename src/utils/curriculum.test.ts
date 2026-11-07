import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidGrade,
  parseGradeParam,
  getGradeCurriculum,
  getGradesForLevel,
  isGradeInLevel,
  getLevelFromGrade,
  formatGradeTitle,
  getAllLessons,
  getLessonsByGrade,
  getChapterGroupsByGrade,
  getGradeNotice,
  getLessonById
} from './curriculum';
import { GradeNumber } from '../types';

test('isValidGrade accepts grades 6 through 12', () => {
  for (let g = 6; g <= 12; g++) {
    assert.equal(isValidGrade(g), true);
    assert.equal(isValidGrade(String(g)), true);
  }
  assert.equal(isValidGrade(5), false);
  assert.equal(isValidGrade(13), false);
  assert.equal(isValidGrade('abc'), false);
  assert.equal(isValidGrade(null), false);
});

test('parseGradeParam handles raw numbers and prefixed grade slugs', () => {
  assert.equal(parseGradeParam('6'), 6);
  assert.equal(parseGradeParam('12'), 12);
  assert.equal(parseGradeParam('lop-7'), 7);
  assert.equal(parseGradeParam('lop10'), 10);
  assert.equal(parseGradeParam('lop-99'), null);
  assert.equal(parseGradeParam(undefined), null);
});

test('getGradesForLevel returns correct grade lists for THCS and THPT', () => {
  assert.deepEqual(getGradesForLevel('thcs'), [6, 7, 8, 9]);
  assert.deepEqual(getGradesForLevel('thpt'), [10, 11, 12]);
});

test('isGradeInLevel correctly identifies level membership', () => {
  assert.equal(isGradeInLevel(6, 'thcs'), true);
  assert.equal(isGradeInLevel(9, 'thcs'), true);
  assert.equal(isGradeInLevel(10, 'thcs'), false);
  assert.equal(isGradeInLevel(10, 'thpt'), true);
  assert.equal(isGradeInLevel(12, 'thpt'), true);
  assert.equal(isGradeInLevel(7, 'thpt'), false);
});

test('getLevelFromGrade maps grade to correct tier', () => {
  assert.equal(getLevelFromGrade(6), 'thcs');
  assert.equal(getLevelFromGrade(9), 'thcs');
  assert.equal(getLevelFromGrade(10), 'thpt');
  assert.equal(getLevelFromGrade(12), 'thpt');
});

test('getGradeCurriculum returns verified data with bookSeries and status notice', () => {
  const c6 = getGradeCurriculum(6);
  assert.ok(c6);
  assert.equal(c6.grade, 6);
  assert.equal(c6.bookSeries, 'Kết nối tri thức với cuộc sống');
  assert.ok(c6.statusNotice.includes('Kết nối tri thức'));
  assert.equal(Array.isArray(c6.chapters), true);
  assert.equal(formatGradeTitle(6), 'Địa lí Lớp 6');
});

test('curriculum dataset has exactly 194 lessons with correct distribution across grades', () => {
  const allLessons = getAllLessons();
  assert.equal(allLessons.length, 194, 'Total lessons must be exactly 194');

  const expectedCounts = { 6: 31, 7: 20, 8: 14, 9: 23, 10: 40, 11: 31, 12: 35 };
  for (const [gradeStr, expected] of Object.entries(expectedCounts)) {
    const g = Number(gradeStr) as GradeNumber;
    const lessons = getLessonsByGrade(g);
    assert.equal(lessons.length, expected, `Grade ${g} must have exactly ${expected} items`);
  }

  // Grade 10 neutral group test
  const g10Groups = getChapterGroupsByGrade(10);
  assert.equal(g10Groups.length, 1);
  assert.equal(g10Groups[0].title, 'Danh sách bài học');
  assert.equal(g10Groups[0].isNeutralGroup, true);

  // Grade 11 notice test
  const notice11 = getGradeNotice(11);
  assert.ok(notice11);
  assert.equal(notice11.shortLabel, 'Đang tinh chỉnh nội dung');
  assert.equal(notice11.title, 'Thông báo cập nhật nội dung');
  assert.equal(
    notice11.content,
    'Nội dung Địa lí lớp 11 đang được rà soát, đối chiếu với sách giáo khoa và tiếp tục tinh chỉnh. Bạn có thể tham khảo danh sách bài học; các phần kiến thức chi tiết sẽ được cập nhật sau khi kiểm duyệt.'
  );

  // Grade 12 notice test
  const notice12 = getGradeNotice(12);
  assert.ok(notice12);
  assert.equal(notice12.shortLabel, 'Đang tinh chỉnh nội dung');
  assert.equal(notice12.title, 'Thông báo cập nhật nội dung');
  assert.equal(
    notice12.content,
    'Danh mục và nội dung Địa lí lớp 12 đang được tiếp tục đối chiếu, tinh chỉnh theo SGK hiện hành. Một số tên bài, nội dung hoặc dữ liệu địa lí có thể được cập nhật trong quá trình hoàn thiện.'
  );

  // Grades 6-10 must NOT have mandatory grade notices
  for (let g = 6; g <= 10; g++) {
    assert.equal(getGradeNotice(g as GradeNumber), undefined, `Grade ${g} must not have refinement notice`);
  }

  // Lesson ID retrieval test
  const l1 = getLessonById('geo6-b01');
  assert.ok(l1);
  assert.equal(l1.title, 'Hệ thống kinh, vĩ tuyến. Tọa độ địa lí');
  assert.equal(l1.simulationId, 'trai-dat-3d');

  const l12Last = getLessonById('geo12-b35');
  assert.ok(l12Last);
  assert.equal(l12Last.title, 'Thực hành: Tìm hiểu địa lí địa phương');

  // Verify ONLY geo6-b01 has simulationId === 'trai-dat-3d'
  const simulationLessons = allLessons.filter((l) => l.simulationId !== undefined);
  assert.equal(simulationLessons.length, 1);
  assert.equal(simulationLessons[0].id, 'geo6-b01');
  assert.equal(simulationLessons[0].simulationId, 'trai-dat-3d');

  // Verify all 194 IDs are unique
  const idSet = new Set(allLessons.map((l) => l.id));
  assert.equal(idSet.size, 194, 'All 194 IDs must be strictly unique');

  // Verify general topics in Grades 7, 8, 9 (1 in Grade 7, 2 in Grade 8, 2 in Grade 9)
  const generalTopics = allLessons.filter((l) => l.contentType === 'general_topic');
  assert.equal(generalTopics.length, 5, 'There are 5 general topics across grades 7, 8, 9');
  for (const gt of generalTopics) {
    assert.ok([7, 8, 9].includes(gt.grade));
    assert.equal(gt.lessonNumber, null);
  }
});

