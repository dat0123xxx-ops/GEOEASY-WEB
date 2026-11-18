import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Clock3 } from 'lucide-react';
import { ReviewAttempt, ReviewHistoryEntry } from '../../types/learning';
import { formatReviewTime, REVIEW_PERIODS } from '../../utils/review';

interface Props {
  history: ReviewHistoryEntry[];
  current: ReviewAttempt | null;
  onSetup: () => void;
  onResume: () => void;
  storageFailed?: boolean;
}

export function ReviewHistory({ history, current, onSetup, onResume, storageFailed=false }: Props) {
  const [grade, setGrade] = useState('all');
  const [mode, setMode] = useState('all');
  const entries = history.filter(entry => (grade === 'all' || String(entry.grade) === grade)
    && (mode === 'all' || entry.mode === mode)).sort((a, b) => b.submittedAt - a.submittedAt);
  return <section className="ge-review-history-page" aria-labelledby="review-history-heading">
    <button type="button" className="ge-review-back" onClick={onSetup}><ArrowLeft size={15} aria-hidden="true"/>Về thiết lập đề</button>
    <header className="ge-review-history-heading">
      <div className="ge-eyebrow"><Clock3 size={15} aria-hidden="true"/>LỊCH SỬ TRÊN THIẾT BỊ</div>
      <h1 id="review-history-heading" tabIndex={-1}>Nhìn lại những lần đã thử.</h1>
      <p>Lưu tóm tắt tối đa 12 lượt đã nộp trên trình duyệt này. Lượt còn giữ đề có nút xem kết quả và lời giải.</p>
    </header>
    {storageFailed&&<div className="ge-storage-notice" role="status">Lịch sử mới chỉ đang giữ trong trang này. Trình duyệt chưa lưu được; tải lại hoặc đóng trang có thể làm mất các lượt mới.</div>}
    <div className="ge-review-history-toolbar">
      <label htmlFor="history-grade">Khối lớp<select id="history-grade" value={grade} onChange={e => setGrade(e.target.value)}>
        <option value="all">Tất cả khối lớp</option>{[6, 7, 8, 9, 10, 11, 12].map(n => <option key={n} value={n}>Lớp {n}</option>)}
      </select></label>
      <label htmlFor="history-mode">Cách ôn tập<select id="history-mode" value={mode} onChange={e => setMode(e.target.value)}>
        <option value="all">Tất cả cách ôn</option><option value="practice">Luyện từng câu</option><option value="exam">Làm đề kiểm tra</option>
      </select></label>
      <p role="status">Đang hiển thị <strong>{entries.length}</strong>/{history.length} lượt</p>
    </div>
    {entries.length ? <ol className="ge-history-list">{entries.map(entry => {
      const date = new Date(entry.submittedAt);
      const validDate = Number.isFinite(date.getTime());
      const canResume = current?.id === entry.id && current.submittedAt !== null;
      return <li key={entry.id} className="ge-history-record">
        <div className="ge-history-record-main">
          <span className="ge-eyebrow">{entry.mode === 'practice' ? 'LUYỆN TỪNG CÂU' : entry.mode === 'exam' ? 'LÀM ĐỀ KIỂM TRA' : 'LƯỢT ĐÃ LƯU'}</span>
          <h2>Lớp {entry.grade} · {entry.lessonCount === 1 ? 'Ôn theo bài' : REVIEW_PERIODS.find(p => p.id === entry.period)?.short ?? 'Ôn tập'}</h2>
          <time dateTime={validDate ? date.toISOString() : undefined}>{validDate ? date.toLocaleString('vi-VN', { dateStyle: 'medium', timeStyle: 'short' }) : 'Không rõ thời điểm'}</time>
          <dl className="ge-history-record-details">
            <div><dt>Đúng</dt><dd>{Number.isFinite(entry.correct) ? entry.correct : '—'}/{entry.total} câu/ý</dd></div>
            <div><dt>Chưa trả lời</dt><dd>{Number.isFinite(entry.unanswered) ? entry.unanswered : '—'}</dd></div>
            {Number.isFinite(entry.elapsedSeconds) && <div><dt>Thời gian</dt><dd>{formatReviewTime(entry.elapsedSeconds)}</dd></div>}
          </dl>
        </div>
        <div className="ge-history-record-result"><strong>{entry.score.toLocaleString('vi-VN', { minimumFractionDigits: 1 })}<small>/10</small></strong>
          {canResume ? <button type="button" className="ge-review-back" onClick={onResume}>Xem kết quả<ArrowRight size={14} aria-hidden="true"/></button> : <span>Tóm tắt lượt làm</span>}
        </div>
      </li>;
    })}</ol> : <div className="ge-history-empty">
      <Clock3 size={28} aria-hidden="true"/><h2>{history.length ? 'Chưa có lượt khớp bộ lọc.' : 'Chưa có lượt đã hoàn thành.'}</h2>
      <p>{history.length ? 'Đổi khối lớp hoặc cách ôn để xem các lượt đã lưu.' : 'Sau khi nộp lượt làm, kết quả sẽ xuất hiện ở đây nếu trình duyệt cho phép lưu.'}</p>
      {history.length ? <button type="button" className="ge-button ge-button-quiet" onClick={() => { setGrade('all'); setMode('all'); }}>Xem tất cả lượt</button>
        : <button type="button" className="ge-button ge-button-primary" onClick={onSetup}>Thiết lập lượt đầu tiên<ArrowRight size={16} aria-hidden="true"/></button>}
    </div>}
  </section>;
}
