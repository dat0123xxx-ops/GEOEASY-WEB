// Insert only synthetic records into a new private workspace on the teacher's explicit action.
export async function sample(ctx) {
  const { stmt, batch, now, one } = ctx;
  if (await one('SELECT id FROM classrooms LIMIT 1')) return;
  const rows = [],
    year = 2026;
  const courses = [
    ['10A1', 10, '18', '1. Quy luật địa đới'],
    ['10A2', 10, '18', '2. Quy luật phi địa đới'],
    ['6A1', 6, '20', '1. Sông, hồ'],
    ['6A2', 6, '21', '1. Đại dương thế giới'],
    ['7A1', 7, '14', '1. Địa hình'],
    ['7A2', 7, '14', '2. Khí hậu'],
    ['8A1', 8, '09', '2. Các nhóm đất chính'],
    ['8A2', 8, '10', '1. Sự đa dạng của sinh vật ở Việt Nam'],
    ['12A1', 12, '25', 'I. Khái quát'],
  ];
  for (const [i, [title, grade, num, section]] of courses.entries()) {
    const room = 'room' + i,
      lesson = 'geo' + grade + '-b' + num;
    rows.push(stmt('INSERT INTO classrooms VALUES(?,?,?,?,?,0)', room, title, grade, year, ctx.code()));
    rows.push(
      stmt(
        'INSERT INTO journal VALUES(?,?,?,?,?,?,?,?,?,?,?)',
        'log' + i,
        room,
        '2026-12-' + (25 + (i % 4)),
        1,
        lesson,
        section,
        section,
        section,
        i === 0 ? 'Tiết sau mở mô hình địa ô.' : 'Ôn nhanh trước khi vào mục mới.',
        i === 1 ? 'Đã bù một tiết.' : '',
        now - i * 300000,
      ),
    );
  }
  const people = Array.from({ length: 152 }, (_, i) => [
    'hs' + (i + 1),
    'mau' + (i + 1),
    'Học sinh mẫu ' + String(i + 1).padStart(3, '0'),
    i >= 150 ? i - 150 : i % 9,
    i >= 150 ? 'pending' : 'active',
  ]);
  const json = JSON.stringify(people);
  rows.push(
    stmt(
      'INSERT INTO pupils(id,username,name,created,demo) SELECT value->>0,value->>1,value->>2,?,1 FROM json_each(?)',
      now,
      json,
    ),
  );
  rows.push(
    stmt(
      "INSERT INTO roster SELECT value->>0,'room'||(value->>3),?,value->>4,? FROM json_each(?)",
      year,
      now,
      json,
    ),
  );
  for (const kind of ['model', 'practice', 'outline']) {
    const questions =
      kind === 'model'
        ? [
            {
              type: 'short',
              prompt: 'Sự phân hóa thiên nhiên theo kinh độ gọi là gì?',
              options: [],
              answer: 'Địa ô|Quy luật địa ô|Phân hóa địa ô',
              why: 'Đi dọc một vĩ tuyến, ảnh hưởng của biển thay đổi theo kinh độ.',
              points: 10,
            },
          ]
        : kind === 'practice'
          ? [
              {
                type: 'choice',
                prompt: 'Từ Xích đạo về cực, thiên nhiên phân hóa theo quy luật nào?',
                options: ['Đai cao', 'Địa đới', 'Địa ô', 'Thống nhất'],
                answer: 'B',
                why: 'Năng lượng bức xạ thay đổi theo vĩ độ.',
                points: 5,
              },
              {
                type: 'essay',
                prompt: 'Giải thích sự thay đổi thảm thực vật trên một sườn núi.',
                answer: '',
                options: [],
                why: '',
                points: 5,
              },
            ]
          : [];
    const title = {
      model: 'Khám phá địa ô và đai cao',
      practice: 'Phân hóa thiên nhiên',
      outline: 'Đề cương ôn tập Bài 18',
    }[kind];
    const s = {
      lesson: 'geo10-b18',
      section: '',
      model: kind === 'model' ? '/mo-hinh-3d/dia-doi-va-phi-dia-doi?canh=longitude' : '',
      whole: true,
      opens: 0,
      limit: 0,
      tf: 'even',
      policy: 'best',
      late: true,
    };
    rows.push(
      stmt(
        'INSERT INTO tasks(id,title,kind,instructions,year,rooms,created,due,settings,questions,link) VALUES(?,?,?,?,?,?,?,?,?,?,?)',
        kind,
        title,
        kind,
        'Bài 18 · Địa lí 10',
        year,
        '["room0","room1"]',
        now - 259200000,
        now + { model: 2, practice: -1, outline: 5 }[kind] * 86400000,
        JSON.stringify(s),
        JSON.stringify(questions),
        kind === 'outline' ? '/lop/10/geo10-b18' : '',
      ),
    );
    rows.push(
      stmt(
        "INSERT INTO targets(task,pupil,room,opened) SELECT ?,pupil,room,CASE WHEN CAST(substr(pupil,3) AS INTEGER) BETWEEN 2 AND 90 THEN ? END FROM roster WHERE room IN ('room0','room1') AND status='active'",
        kind,
        now - 179000000,
      ),
    );
    if (kind === 'outline') continue;
    rows.push(
      stmt(
        "INSERT INTO attempts(id,task,pupil,seq,start,saved,answers,submitted,score) SELECT ?||pupil,task,pupil,1,?,?,CASE WHEN task='model' THEN ? ELSE ? END,?,CASE WHEN task='model' THEN 10 ELSE NULL END FROM targets WHERE task=? AND opened IS NOT NULL AND CAST(substr(pupil,3) AS INTEGER)<?",
        kind,
        now - 173000000,
        now - 172000000,
        '["Địa ô"]',
        '["B","Càng lên cao nhiệt độ thường giảm nên cây cối thay đổi."]',
        now - 172000000,
        kind,
        kind === 'model' ? 81 : 40,
      ),
    );
  }
  const pdf =
    typeof GEO_DEMO === 'string' ? Uint8Array.from(atob(GEO_DEMO), (c) => c.charCodeAt(0)) : ctx.env.DEMO_PDF;
  const material = crypto.randomUUID();
  await ctx.env.BUCKET.put('work/' + material, pdf, { httpMetadata: { contentType: 'application/pdf' } });
  const key = [
    ['choice', 'B', 2, 'Bức xạ Mặt Trời thay đổi theo vĩ độ.'],
    ['tf', 'FTTF', 4, 'Cùng vĩ độ vẫn có thể khác độ ẩm do ảnh hưởng biển. Địa ô và đai cao có thể cùng tác động.'],
    ['short', '1200|1 200', 2, '1 650 − 450 = 1 200 m.'],
    ['essay', '', 2, 'Liên hệ độ cao với sự biến đổi nhiệt độ, độ ẩm và điều kiện sống của thực vật.'],
  ].map(([type, answer, points, why], i) => ({
    type,
    answer,
    points,
    why,
    prompt: 'Theo đề gốc, câu ' + (i + 1),
    options: [],
  }));
  const options = {
    opens: now - 60000,
    limit: 1,
    policy: 'first',
    tf: 'even',
    whole: true,
    late: false,
    section: '',
    lesson: '',
    model: '',
  };
  rows.push(
    stmt("INSERT INTO media VALUES (?,'teacher','De-mau-10.pdf','application/pdf',?,?)", material, pdf.length, now),
  );
  rows.push(
    stmt(
      "INSERT INTO tasks(id,title,kind,instructions,year,rooms,created,due,settings,questions,material) VALUES('paper',?,'exam',?,?,?,?,?,?,?,?)",
      'Đề PDF · Sự phân hóa thiên nhiên',
      'Đọc đề gốc và trả lời bốn câu trên phiếu. Câu 4 do giáo viên chấm.',
      year,
      '["room0","room1"]',
      now,
      now + 7 * 86400000,
      JSON.stringify(options),
      JSON.stringify(key),
      material,
    ),
  );
  rows.push(
    stmt(
      "INSERT INTO targets(task,pupil,room) SELECT 'paper',pupil,room FROM roster WHERE room IN ('room0','room1') AND status='active'",
    ),
  );
  rows.push(
    stmt(
      "INSERT INTO notices SELECT 'sample-'||pupil,pupil,'paper','new','Em có bài kiểm tra mẫu mới.',?,NULL FROM targets WHERE task='paper'",
      now,
    ),
  );
  rows.push(
    stmt(
      "UPDATE attempts SET submitted=?,saved=? WHERE task='practice' AND pupil='hs10'",
      now - 60000,
      now - 60000,
    ),
  );
  try {
    await batch(rows);
  } catch (error) {
    await ctx.env.BUCKET.delete('work/' + material);
    throw error;
  }
}
