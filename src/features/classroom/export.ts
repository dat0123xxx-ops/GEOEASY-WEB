import { strToU8, zipSync } from 'fflate';
import { classWork, roster, stamp, yearName } from './api';
import { kinds, rowState, type Snapshot, type Room } from './types';
import { getLessonById } from '../../utils/curriculum';

const sheet = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
function xml(s: string) {
  return s
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '')
    .slice(0, 32000)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
type Cell = string | number;
const col = (n: number): string =>
  (n >= 26 ? col(Math.floor(n / 26) - 1) : '') + String.fromCharCode(65 + (n % 26));
function worksheet(rows: Cell[][]) {
  const data = rows
    .map(
      (row, i) =>
        '<row r="' +
        (i + 1) +
        '">' +
        row
          .map((v, j) => {
            const ref = col(j) + (i + 1);
            return (
              '<c r="' +
              ref +
              '" ' +
              (typeof v === 'number'
                ? 't="n"><v>' + v + '</v>'
                : 't="inlineStr"><is><t xml:space="preserve">' + xml(v) + '</t></is>') +
              '</c>'
            );
          })
          .join('') +
        '</row>',
    )
    .join('');
  const widths = rows[0]
    .map(
      (_, i) =>
        '<col min="' +
        (i + 1) +
        '" max="' +
        (i + 1) +
        '" width="' +
        Math.min(54, Math.max(14, ...rows.slice(0, 200).map((r) => String(r[i]).length + 4))) +
        '" customWidth="1"/>',
    )
    .join('');
  return (
    '<worksheet xmlns="' +
    sheet +
    '"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen"/></sheetView></sheetViews><cols>' +
    widths +
    '</cols><sheetData>' +
    data +
    '</sheetData><autoFilter ref="A1:' +
    col(rows[0].length - 1) +
    rows.length +
    '"/></worksheet>'
  );
}
export function excel(db: Snapshot, r: Room) {
  const rows = classWork(db, r),
    people = roster(db, r);
  const full: Cell[][] = [
    [
      'Lớp',
      'Năm học',
      'Họ tên',
      'Tài khoản',
      'Bài được giao',
      'Loại',
      'Trạng thái',
      'Điểm / 10',
      'Hạn',
      'Lần nộp tính điểm',
      'Nộp trễ',
      'Số lượt nộp',
      'Câu sai',
      'Mục được giao',
      'Nhận xét',
    ],
  ];
  const missing: Cell[][] = [full[0]],
    late: Cell[][] = [full[0]];
  const summary: Cell[][] = [
    ['Lớp', 'Họ tên', 'Tài khoản', 'Hoàn thành', 'Được giao', ...rows.map((x) => x.task.title)],
  ];
  for (const p of people) {
    let assigned = 0,
      done = 0;
    const marks: Cell[] = rows.map(({ task: t, people: who }) => {
      if (!who.some((w) => w.id === p.id)) return '—';
      const a = rowState(t, p.id, db),
        mark = a.mark;
      const line = [
        r.title,
        yearName(r),
        p.name,
        p.username,
        t.title,
        kinds[t.kind],
        a.label,
        mark?.score ?? '',
        stamp(t.due),
        mark?.submitted ? stamp(mark.submitted) : '',
        a.late ? 'Có' : '',
        a.history.filter((x) => x.submitted).length,
        mark?.results?.flatMap((v, i) => (v === false ? [i + 1] : [])).join(', ') || '',
        t.settings.sectionTitle || t.settings.section || t.settings.model || '',
        mark?.comment || '',
      ];
      full.push(line);
      assigned++;
      if (t.kind === 'outline' ? a.tr?.opened : a.finished) done++;
      if (t.kind !== 'outline' && !mark) missing.push(line);
      if (a.late) late.push(line);
      return mark?.score ?? a.label;
    });
    summary.push([r.title, p.name, p.username, done, assigned, ...marks]);
  }
  const journal: Cell[][] = [
    ['Lớp', 'Ngày', 'Số tiết', 'Bài học', 'Mục', 'Kế hoạch', 'Thực dạy', 'Điều chỉnh', 'Tiết sau'],
    ...db.logs
      .filter((l) => l.room === r.id)
      .map((l) => [
        r.title,
        l.day,
        l.periods,
        getLessonById(l.lesson)?.title || l.lesson,
        l.section,
        l.plan,
        l.actual,
        l.reason,
        l.note,
      ]),
  ];
  const names = ['Bảng lớp', 'Chi tiết', 'Chưa nộp', 'Nộp trễ', 'Sổ dạy'];
  const files: Record<string, Uint8Array> = {};
  const put = (name: string, s: string) => {
    files[name] = strToU8(head + s);
  };
  const rels = (s: string) =>
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + s + '</Relationships>';
  put(
    '[Content_Types].xml',
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
      names
        .map(
          (n, i) =>
            '<Override PartName="/xl/worksheets/sheet' +
            (i + 1) +
            '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>',
        )
        .join('') +
      '</Types>',
  );
  put('_rels/.rels', rels('<Relationship Id="rId1" Type="' + rel + '/officeDocument" Target="xl/workbook.xml"/>'));
  put(
    'xl/workbook.xml',
    '<workbook xmlns="' +
      sheet +
      '" xmlns:r="' +
      rel +
      '"><sheets>' +
      names
        .map((n, i) => '<sheet name="' + n + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>')
        .join('') +
      '</sheets></workbook>',
  );
  put(
    'xl/_rels/workbook.xml.rels',
    rels(
      names
        .map(
          (n, i) =>
            '<Relationship Id="rId' +
            (i + 1) +
            '" Type="' +
            rel +
            '/worksheet" Target="worksheets/sheet' +
            (i + 1) +
            '.xml"/>',
        )
        .join(''),
    ),
  );
  [summary, full, missing, late, journal].forEach((rows, i) =>
    put('xl/worksheets/sheet' + (i + 1) + '.xml', worksheet(rows)),
  );
  return zipSync(files);
}
export function saveExcel(db: Snapshot, r: Room) {
  const url = URL.createObjectURL(
    new Blob([new Uint8Array(excel(db, r))], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    }),
  );
  const a = document.createElement('a');
  a.href = url;
  a.download = 'GEOEASY-' + r.title + '-' + yearName(r) + '.xlsx';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
