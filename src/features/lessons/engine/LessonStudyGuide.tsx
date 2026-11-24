import React from 'react';
import {Link} from 'react-router-dom';
import type {StudyGuide} from '../../../types/learning';
import {solarModelHref} from '../../solarLearning/solarGeometry';

export function LessonStudyGuide({guide,lessonId}:{guide:StudyGuide;lessonId:string}){
 return <section id="section-self-check" className="ge-lesson-section" aria-labelledby="heading-self-check">
  <h2 id="heading-self-check" className="ge-lesson-section-title">Em thử giải thích</h2>
  <p><strong>Điểm dễ nhầm:</strong> {guide.misconception}</p>
  <p>Em tự trả lời trước, rồi mở gợi ý để đối chiếu cách giải thích.</p>
  {guide.selfChecks.map((check,index)=><div key={check.id}>
   <h3 className="text-base font-semibold">{index+1}. {check.prompt}</h3>
   <details className="ge-section-source-details"><summary>Gợi ý đối chiếu câu {index+1}</summary><p>{check.answer}</p></details>
  </div>)}
  <Link className="ge-button ge-button-primary" to={solarModelHref(lessonId)}>Thử với mô hình ngày đêm và mùa ↗</Link>
 </section>;
}
