import assert from 'node:assert/strict';
import test from 'node:test';
import { GRADE_LEARNING_CONTENT } from './learningContent';
import { getVisualLesson } from './visualLearning';

const bank = GRADE_LEARNING_CONTENT[11];
const exercise = (id: string) => getVisualLesson(id)!.exercise!;
const number = (value: string | number) => Number(String(value).replaceAll(' ', '').replace(',', '.'));

test('Russia uses the four textbook economic regions and subtracts imports to compare trade balances', () => {
  const regions = bank.lessons.find(l => l.lessonId === 'geo11-b21')!.topics[1];
  assert.match(regions.body, /12 vùng kinh tế[^.]*2020[^.]*bốn vùng: Trung ương, Trung tâm đất đen, U-ran(?:,| và) Viễn Đông/);
  const q = exercise('geo11-b21');
  const balances = q.table!.rows.map(row => number(row[1]) - number(row[2]));
  assert.deepEqual(balances.map(value => value.toFixed(1)), ['52.0', '76.4']);
  assert.equal((balances[1] - balances[0]).toFixed(1), '24.4');
  assert.match(q.options[q.answer], /24,4/);
});

test('Russian oil and gas export ratios use separate matching physical units', () => {
  const q = exercise('geo11-b22'), rows = q.table!.rows;
  assert.match(rows[0][0], /triệu tấn/);
  assert.match(rows[1][0], /tỉ m³/);
  assert.deepEqual(rows.map(row => (number(row[2]) / number(row[1]) * 100).toFixed(1)), ['45.5', '43.0']);
  assert.match(q.options[q.answer], /45,5%.*43,0%/);
  assert.equal(q.notebook!.fields.length, 4);
});

test('age structures distinguish ratios between age groups from percentage-point changes', () => {
  const japan = exercise('geo11-b23'), rows = japan.table!.rows;
  assert.equal(rows.reduce((sum, row) => sum + number(row[1]), 0), 100);
  assert.equal((number(rows[2][1]) / number(rows[1][1]) * 100).toFixed(1), '49.2');
  assert.match(japan.options[japan.answer], /49,2/);
  const china = exercise('geo11-b26'), elderly = china.table!.rows[2];
  assert.equal((number(elderly[2]) - number(elderly[1])).toFixed(1), '7.4');
  assert.match(china.options[china.answer], /7,4 điểm phần trăm/);
});

test('Japan trade balances and the fictional report keep trade, FDI, ODA and time periods separate', () => {
  const q = exercise('geo11-b24');
  const balances = q.table!.rows.map(row => (number(row[1]) - number(row[2])).toFixed(1));
  assert.deepEqual(balances, ['77.1', '-0.8']);
  assert.match(q.options[q.answer], /77,1.*0,8/);
  const report = exercise('geo11-b25'), rows = report.table!.rows;
  assert.equal(number(rows[0][2]) + number(rows[1][2]), 500);
  assert.equal(number(rows[0][2]) - number(rows[1][2]), -20);
  assert.match(rows[2][1], /FDI.*2023/);
  assert.match(rows[3][1], /ODA.*năm tài chính 2024/);
  assert.match(getVisualLesson('geo11-b25')!.syntheticLabel!, /giả định/);
  assert.equal(report.notebook!.fields.length, 4);
});

test('coastal China sums exactly eleven localities and labels nominal GDP comparisons', () => {
  const spec = getVisualLesson('geo11-b28')!, q = spec.exercise!, rows = q.table!.rows;
  assert.equal(rows.length, 12);
  const totals = [1, 2].map(column => rows.slice(0, -1).reduce((sum, row) => sum + number(row[column]), 0));
  assert.deepEqual(totals, [4410, 9500]);
  assert.deepEqual(rows.at(-1)!.slice(1).map(number), totals);
  assert.equal(totals[1] - totals[0], 5090);
  assert.equal(((totals[1] - totals[0]) / totals[0] * 100).toFixed(1), '115.4');
  assert.equal((totals[1] / totals[0] * 100).toFixed(1), '215.4');
  assert.match(spec.syntheticLabel!, /giá hiện hành/);
  assert.match(q.options[q.answer], /5090.*2,154.*tăng trưởng thực/);
});

test('Australia GDP retains net product taxes while the separate fictional case has exactly three sectors', () => {
  const q = exercise('geo11-b29'), rows = q.table!.rows;
  assert.equal(rows.length, 5);
  assert.match(rows[3][0], /Thuế sản phẩm trừ trợ cấp/);
  assert.equal(number(rows[3][2]), 6.2);
  for (const column of [1, 2]) assert.ok(Math.abs(rows.slice(0, 4).reduce((sum, row) => sum + number(row[column]), 0) - 100) < 1e-9);
  assert.equal(rows.slice(0, 3).reduce((sum, row) => sum + number(row[2]), 0).toFixed(1), '93.8');
  assert.match(q.options[q.answer], /66,3%.*6,2%.*100%/);
  const model = bank.caseStudies.find(q => q.id === 'geo11-case-final2-1')!;
  assert.equal(model.table!.rows.length, 3);
  assert.deepEqual([1, 2].map(column => model.table!.rows.reduce((sum, row) => sum + number(row[column]), 0)), [100, 200]);
});

test('shared cases distinguish absolute values from shares and processing from guaranteed profit', () => {
  const model = bank.caseStudies.find(q => q.id === 'geo11-case-final2-1')!;
  const rows = model.table!.rows, industry = rows[1], services = rows[2];
  assert.ok(number(industry[2]) > number(industry[1]));
  assert.equal(number(industry[1]) / 100 * 100, 50);
  assert.equal(number(industry[2]) / 200 * 100, 45);
  assert.equal(number(services[2]) / 200 * 100 - number(services[1]) / 100 * 100, 10);
  assert.equal(model.statements[2].answer, false);
  assert.match(model.statements[2].explanation, /tỉ trọng giảm.*giá trị tuyệt đối giảm/s);
  const mining = bank.caseStudies.find(q => q.id === 'geo11-case-final2-2')!;
  assert.equal(mining.statements[1].answer, false);
  assert.match(mining.statements[1].explanation, /Thiếu giá bán, chi phí và nhu cầu/);
  assert.equal(mining.statements[3].answer, false);
});
