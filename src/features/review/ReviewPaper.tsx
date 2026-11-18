import { isMotionReduced } from '../../utils/motionPreference';
import React from 'react';
import { ArrowLeft, Award, CheckCircle2, Clock3, FileCheck2, RotateCcw, Shuffle } from 'lucide-react';
import { CaseStudy, GradeLearningContent, ReviewAttempt, ReviewMCQ } from '../../types/learning';
import { formatReviewTime, getAttemptQuestions, REVIEW_PERIODS, scoreReview } from '../../utils/review';
import { MCQCard, CaseStudyCard } from './QuestionCards';
import { getLessonById } from '../../utils/curriculum';
import { getReviewQuestionState } from '../../utils/reviewPresentation';
interface Props{attempt:ReviewAttempt;bank:GradeLearningContent;secondsLeft:number|null;storageFailed:boolean;onBack:()=>void;onAnswer:(key:string,value:ReviewAttempt['answers'][string])=>void;onCheck:(id:string)=>void;onReset:(q:ReviewMCQ|CaseStudy)=>void;onSubmit:()=>void;onRestart:(same:boolean)=>void;}
export function ReviewPaper({attempt,bank,secondsLeft,storageFailed,onBack,onAnswer,onCheck,onReset,onSubmit,onRestart}:Props){
  const questions=getAttemptQuestions(bank,attempt),result=scoreReview(questions.mcq,questions.cases,attempt.answers),submitted=attempt.submittedAt!==null,practice=attempt.settings.mode==='practice';
  const period=REVIEW_PERIODS.find(p=>p.id===attempt.settings.period);
  const focusedLesson=attempt.settings.lessonIds.length===1?getLessonById(attempt.settings.lessonIds[0]):undefined;
  const jump=(id:string)=>{document.getElementById(`question-${id}`)?.scrollIntoView({behavior:isMotionReduced()?'instant':'smooth',block:'start'});document.getElementById(`title-${id}`)?.focus({preventScroll:true});};
  const entries=[...questions.mcq.map((q,i)=>({q,label:`Câu ${i+1}`,short:String(i+1)})),...questions.cases.map((q,i)=>({q,label:`Dữ kiện ${i+1}`,short:`ĐS ${i+1}`}))]
    .map(entry=>({...entry,state:getReviewQuestionState(entry.q,attempt.answers,submitted)}));
  const firstPending=entries.find(entry=>submitted?entry.state.status!=='correct':entry.state.answered<entry.state.total);
  const stateText=(state:ReturnType<typeof getReviewQuestionState>)=>({unanswered:'Chưa trả lời',partial:`Đã trả lời ${state.answered}/${state.total} ý`,answered:'Đã trả lời đủ',correct:'Đúng toàn bộ',incorrect:'Cần xem lại'}[state.status]);
  const symbols={unanswered:'–',partial:'…',answered:'●',correct:'✓',incorrect:'↺'};
  return <div className="ge-review-paper">
    <div className="ge-paper-heading-row"><button type="button" className="ge-review-back" onClick={onBack}><ArrowLeft size={15}/>{submitted?'Về khu ôn tập':'Lưu và quay lại'}</button><span>BẢN TỰ LUYỆN · CHỜ GIÁO VIÊN DUYỆT</span></div>
    <header className="ge-paper-heading"><div><div className="ge-eyebrow">ĐỊA LÍ LỚP {attempt.settings.grade} · {focusedLesson?'ÔN THEO BÀI':period?.label.toUpperCase()}</div><h1 id="review-paper-heading" tabIndex={-1}>{submitted?'Nhìn lại để tiến bộ.':practice?'Cứ bình tĩnh, từng câu một.':'Sẵn sàng thử sức.'}</h1>{focusedLesson&&<p>{focusedLesson.title}</p>}<p>{questions.mcq.length} câu 4 lựa chọn · {questions.cases.length} cụm dữ kiện ({result.trueFalse.total} ý đúng – sai) · {attempt.settings.lessonIds.length} bài/chủ đề</p></div><div className="ge-paper-type"><FileCheck2 size={24}/><span>{practice?'Luyện tập':'Làm đề'}</span></div></header>
    {submitted&&<section className="ge-review-results ge-content-switch" aria-labelledby="review-result-title"><div className="ge-result-score"><Award size={23}/><span>ĐIỂM TỰ LUYỆN</span><strong>{result.score.toLocaleString('vi-VN',{minimumFractionDigits:1})}<small>/10</small></strong></div><div className="ge-result-detail"><h2 id="review-result-title">{attempt.reason==='timeout'?'Đã hết giờ. Lượt làm được nộp tự động.':'Bạn đã hoàn thành lượt làm.'}</h2><p><strong>{result.correct}/{result.total}</strong> câu/ý đúng · <strong>{result.unanswered}</strong> câu/ý chưa trả lời</p><div className="ge-result-breakdown"><span>4 lựa chọn: {result.mcq.correct}/{result.mcq.total}</span><span>Đúng – sai: {result.trueFalse.correct}/{result.trueFalse.total}</span><span>Thời gian: {formatReviewTime(Math.max(0,((attempt.submittedAt??attempt.startedAt)-attempt.startedAt)/1000))}</span></div><p className="ge-review-scoring-note">Mỗi câu hoặc từng ý được tính đều nhau. Chưa trả lời được tính là chưa đúng. Điểm dùng để tự theo dõi, không thay thế điểm kiểm tra ở trường.</p><div className="ge-result-actions"><button type="button" className="ge-button ge-button-primary" onClick={()=>onRestart(true)}><RotateCcw size={15}/>Làm lại bộ này</button><button type="button" className="ge-button ge-button-quiet" onClick={()=>onRestart(false)}><Shuffle size={15}/>Tạo bộ khác</button></div></div></section>}
    {storageFailed&&<div className="ge-storage-notice" role="status">Chưa thể lưu đầy đủ lượt làm hoặc lịch sử trên trình duyệt. Bạn vẫn có thể làm và xem kết quả; hãy giữ trang mở.</div>}
    {!submitted&&<div className="ge-paper-status"><div className="ge-paper-progress"><div><strong>Đã trả lời {result.answered}/{result.total} câu/ý</strong><span>{practice?'Kiểm tra từng câu khi đã chọn xong.':'Đáp án mở sau khi nộp đề.'}</span></div><progress max={result.total} value={result.answered} aria-label="Tiến độ trả lời"/></div>{secondsLeft!==null&&<div className={`ge-exam-timer ${secondsLeft<=60?'ge-exam-timer-ending':''}`} aria-label={`Thời gian còn lại ${formatReviewTime(secondsLeft)}`}><Clock3 size={18}/><strong>{formatReviewTime(secondsLeft)}</strong></div>}<button type="button" className="ge-button ge-button-primary" onClick={onSubmit}><CheckCircle2 size={16}/>{practice?'Kết thúc lượt luyện':'Nộp đề'}</button></div>}
    <div className="ge-paper-body"><div className="ge-paper-questions">
      {questions.mcq.length>0&&<div className="ge-paper-section-title"><span>PHẦN A</span><h2>Trắc nghiệm 4 lựa chọn</h2><p>Mỗi câu có một đáp án đúng.</p></div>}
      {questions.mcq.map((question,index)=><MCQCard key={question.id} question={question} index={index} answers={attempt.answers} reveal={submitted||practice&&attempt.checkedIds.includes(question.id)} canCheck={practice&&!submitted} sources={bank.sources} onAnswer={onAnswer} onCheck={()=>onCheck(question.id)} onReset={()=>onReset(question)}/>)}
      {questions.cases.length>0&&<div className="ge-paper-section-title"><span>PHẦN B</span><h2>Đúng – sai từ dữ kiện</h2><p>Đọc thông tin hoặc bảng số liệu rồi trả lời từng ý.</p></div>}
      {questions.cases.map((question,index)=><CaseStudyCard key={question.id} question={question} index={index} answers={attempt.answers} reveal={submitted||practice&&attempt.checkedIds.includes(question.id)} canCheck={practice&&!submitted} sources={bank.sources} onAnswer={onAnswer} onCheck={()=>onCheck(question.id)} onReset={()=>onReset(question)}/>)}
      {!submitted&&<div className="ge-paper-submit-panel"><div><strong>{result.unanswered?`Còn ${result.unanswered} câu/ý chưa trả lời.`:'Bạn đã trả lời đủ các câu và ý.'}</strong><p>{result.unanswered?'Bạn có thể quay lại làm tiếp, hoặc nộp để xem đáp án của toàn bộ đề.':'Nộp lượt làm để xem kết quả tổng hợp và lời giải.'}</p></div><button type="button" className="ge-button ge-button-primary" onClick={onSubmit}><FileCheck2 size={17}/>Nộp và xem kết quả</button></div>}
    </div><aside className="ge-question-navigator" aria-label="Điều hướng câu hỏi"><details className="ge-question-navigator-inner" open>
      <summary>{submitted?'Xem lại từng câu':'Bản đồ lượt làm'}</summary><p>Chọn số để đến câu và đưa tiêu điểm tới tiêu đề.</p>
      <div className="ge-palette-scroll" role="region" aria-label="Danh sách trạng thái câu hỏi" tabIndex={0}>
        <div className="ge-question-palette">{entries.map(entry=><button type="button" key={entry.q.id} onClick={()=>jump(entry.q.id)} data-state={entry.state.status} aria-label={`${entry.label}: ${stateText(entry.state)}`}>
          <span>{entry.short}</span><span className="ge-palette-symbol" aria-hidden="true">{symbols[entry.state.status]}</span>
        </button>)}</div>
      </div>
      <p className="ge-palette-status-legend">{submitted?'✓ Đúng · ↺ Cần xem lại · … Chưa đủ ý · – Chưa làm':'● Đã trả lời đủ · … Chưa đủ ý · – Chưa làm'}</p>
      {firstPending&&<button type="button" className="ge-button ge-button-quiet ge-palette-next" onClick={()=>jump(firstPending.q.id)}>{submitted?'Đến câu đầu cần xem lại':'Đến câu đầu chưa xong'}</button>}
      {!submitted&&attempt.deadline&&<p className="ge-timer-leave-note">Rời trang hoặc quay lại thiết lập không dừng đồng hồ.</p>}
    </details></aside></div>
  </div>;
}
