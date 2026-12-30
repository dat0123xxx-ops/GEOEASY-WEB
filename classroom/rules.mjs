import { kinds, formats, mastery } from '../src/features/classroom/types.ts';
export class Invalid extends Error {
  constructor(message, code = 400) {
    super(message);
    this.code = code;
  }
}
export function check(ok, message = 'Dữ liệu chưa hợp lệ.', code = 400) {
  if (!ok) throw new Invalid(message, code);
}
export const str = (x, max = 140, min = 0) => {
  check(typeof x === 'string' && x.trim().length >= min && x.trim().length <= max, 'Kiểm tra lại độ dài nội dung.');
  return x.trim();
};
export const num = (v, min = 0, max = 1000) => {
  check(typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max, 'Số không hợp lệ.');
  return v;
};
export const ids = (x) => {
  check(Array.isArray(x) && x.length > 0 && x.length <= 200);
  return [...new Set(x.map((s) => str(s, 64, 1)))];
};
export function taskContent(t, now, grade) {
  const { kind, questions: q, settings: s } = t;
  check(Object.hasOwn(kinds, kind) && Array.isArray(q) && s);
  const due = num(t.due, now + 1000, now + 366 * 86400000);
  const title = str(t.title, 150, 1),
    instructions = str(t.instructions, 4500);
  const link = str(t.link || '', 1500);
  if (link)
    check(
      /^https:\/\//i.test(link) && URL.canParse(link) && !new URL(link).username && !new URL(link).password,
      'Đường dẫn phải dùng https://',
    );
  if (kind === 'outline') check(t.material || link, 'Cần tệp hoặc đường dẫn của đề cương.');
  check(kind === 'outline' ? q.length === 0 : q.length > 0 && q.length <= 120, 'Kiểm tra số câu hỏi.');
  const lesson = str(s.lesson || '', 70),
    section = str(s.section || '', 140),
    model = str(s.model || '', 170);
  if (lesson)
    check(
      lesson.startsWith('geo' + grade + '-') && /^geo\d+-[a-z0-9-]+$/.test(lesson),
      'Bài không thuộc khối đã chọn.',
    );
  if (model) check(/^\/(mo-hinh-3d\/[a-z0-9-]+|trai-dat-3d|atlat\/g01)(\?[a-zA-Z0-9=&_-]+)?$/.test(model));
  if (section) check(lesson && section.startsWith(lesson + '-'));
  if (mastery(kind))
    check(
      (kind === 'model' ? model : lesson) && q.length === 1 && q[0].type === 'short',
      'Hãy chọn nội dung và soạn một câu ngắn.',
    );
  const questions = q.map((o) => {
    check(
      Object.hasOwn(formats, o.type) && Number.isFinite(o.points) && o.points > 0 && o.points <= 10,
      'Điểm của mỗi câu phải lớn hơn 0.',
    );
    const prompt = str(o.prompt, 4800, 1),
      why = str(o.why || '', 2400),
      answer = str(o.answer || '', 640);
    const options = Array.isArray(o.options) ? o.options.map((v) => str(v, 950)) : [];
    check(options.length <= 4);
    if (o.type === 'choice')
      check(
        /^[ABCD]$/.test(answer) && ((options.length === 4 && options.every(Boolean)) || t.material),
        'Câu trắc nghiệm cần 4 lựa chọn và đáp án.',
      );
    if (o.type === 'tf')
      check(
        /^[TF]{4}$/.test(answer) && ((options.length === 4 && options.every(Boolean)) || t.material),
        'Mỗi cụm có 4 ý đúng hoặc sai.',
      );
    if (o.type === 'short')
      check(
        answer.split('|').some((v) => v.trim()),
        'Điền ít nhất một đáp án ngắn.',
      );
    return { type: o.type, prompt, why, options, answer, points: o.points };
  });
  check(questions.filter((q) => q.type === 'file').length <= 1, 'Mỗi phiếu có một chỗ nộp tệp.');
  check(
    kind === 'outline' || Math.abs(questions.reduce((n, q) => n + q.points, 0) - 10) < 0.0001,
    'Tổng điểm các phần phải bằng 10.',
  );
  check(['best', 'first', 'last'].includes(s.policy) && ['even', 'scale'].includes(s.tf));
  const settings = {
    lesson,
    section,
    sectionTitle: str(s.sectionTitle || '', 400),
    model,
    tf: s.tf,
    policy: s.policy,
    limit: kind === 'exam' ? num(s.limit, 1, 10) : kind === 'practice' ? num(s.limit, 0, 10) : 0,
    opens: kind === 'exam' && s.opens ? num(s.opens, 0, due - 1) : now,
    late: kind !== 'exam' && !!s.late,
  };
  return { kind, title, questions, settings, instructions, due, link };
}
const norm = (value) => {
  const v = value.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('vi');
  if (/^[+-]?\d+(?:[.,]\d+)?$/.test(v)) {
    const [int, dec = ''] = v.replace(',', '.').replace(/^\+/, '').split('.');
    const full = int.replace(/^(-?)0+(?=\d)/, '$1') + '.' + dec.replace(/0+$/, '');
    return full === '-0.' ? '0.' : full;
  }
  return v;
};
export function evaluate(t, values) {
  let score = 0,
    review = false;
  const results = t.questions.map((q, i) => {
    const a = values[i] || '';
    if (q.type === 'file' || q.type === 'essay') {
      review = true;
      return null;
    }
    if (q.type === 'tf') {
      const count = Array.from(q.answer).filter((x, k) => x === a[k]).length;
      score += q.points * (t.settings.tf === 'scale' ? [0, 0.1, 0.25, 0.5, 1][count] : count / 4);
      return count === 4;
    }
    const right =
      !!a.trim() && (q.type === 'short' ? q.answer.split('|').some((v) => norm(v) === norm(a)) : a === q.answer);
    if (right) score += q.points;
    return right;
  });
  const subtotal = Math.round(score * 100) / 100;
  return { score: review ? null : subtotal, subtotal, results };
}
export function studentTask(t, done, now) {
  const disclose = t.kind === 'exam' ? !!t.closed || now >= t.due : done;
  return {
    ...t,
    rooms: [],
    questions: disclose ? t.questions : t.questions.map(({ answer, why, ...rest }) => rest),
  };
}
