import React from 'react';
import {Link} from 'react-router-dom';
import type {StudyGuide} from '../../../types/learning';
import {SOLAR_LESSONS,solarModelHref} from '../../solarLearning/solarGeometry';
import {getLessonLink} from '../../atlas/maps/G01/g01.lessonLink';
import {TERRAIN_LESSONS,terrainModelHref} from '../../terrainLearning/terrainNavigation';
import {WATER_LESSONS,waterModelHref} from '../../waterLearning/waterNavigation';
import {natureLinks} from '../../natureLab/navigation';
import {geologyLinks} from '../../geology/navigation';
import {erosionLesson,erosionModelHref,EROSION_TITLE} from '../../erosion/navigation';
import {isCycleLesson,cycleModelHref} from '../../waterCycle/cycleNavigation';
import {isCoriolisLesson,coriolisModelHref} from '../../coriolisLearning/coriolisNavigation';
import {isOrographicLesson,orographicModelHref} from '../../orographicLearning/orographicNavigation';
import {TRANSFER_LESSONS,isReasoningLesson,reasoningHref} from '../../reasoningLearning/reasoningNavigation';

export function LessonStudyGuide({guide,lessonId}:{guide:StudyGuide;lessonId:string}){
 const isSolar=SOLAR_LESSONS.includes(lessonId as typeof SOLAR_LESSONS[number]);
 const atlas=getLessonLink(lessonId);
 const isTerrain=TERRAIN_LESSONS.includes(lessonId as typeof TERRAIN_LESSONS[number]);
 const isWater=WATER_LESSONS.includes(lessonId as typeof WATER_LESSONS[number]);
 const isTransfer=TRANSFER_LESSONS.includes(lessonId as typeof TRANSFER_LESSONS[number]);
 return <section id="section-self-check" className="ge-lesson-section" aria-labelledby="heading-self-check">
  <h2 id="heading-self-check" className="ge-lesson-section-title">Em thử giải thích</h2>
  <p><strong>Điểm dễ nhầm:</strong> {guide.misconception}</p>
  <p>Em tự trả lời trước, rồi mở gợi ý để đối chiếu cách giải thích.</p>
  {guide.selfChecks.map((check,index)=><div key={check.id}>
   <h3 className="text-base font-semibold">{index+1}. {check.prompt}</h3>
   <details className="ge-section-source-details"><summary>Gợi ý đối chiếu câu {index+1}</summary><p>{check.answer}</p></details>
  </div>)}
  <div className="flex flex-wrap gap-3 mt-4">{isSolar?<Link className="ge-button ge-button-primary" to={solarModelHref(lessonId)}>Thử với mô hình ngày đêm và mùa ↗</Link>
   :isTerrain?<Link className="ge-button ge-button-primary" to={terrainModelHref(lessonId)}>Khám phá địa hình, đồng mức và lát cắt ↗</Link>
   :isWater?<Link className="ge-button ge-button-primary" to={waterModelHref(lessonId)}>Thử với lưu vực và cân bằng nước ↗</Link>
   :isOrographicLesson(lessonId)?<Link className="ge-button ge-button-primary" to={orographicModelHref(lessonId)}>Thử với gió vượt núi ↗</Link>
   :isReasoningLesson(lessonId)?<Link className="ge-button ge-button-primary" to={reasoningHref(lessonId)}>{isTransfer?'Tự làm và chuyển giao':'Thực hành dữ liệu và lập luận'} ↗</Link>
   :atlas?<Link className="ge-button ge-button-primary" to={`/atlat?lessonId=${lessonId}&from=${lessonId}`}>{atlas.buttonLabelVi} ↗</Link>
   :<a className="ge-button ge-button-primary" href="#section-visual-learning">Xem minh họa và dữ kiện của bài ↑</a>}
   {[...natureLinks(lessonId),...geologyLinks(lessonId)].map(m=><Link key={m.id} className="ge-button ge-button-quiet" to={m.href}>{m.title}</Link>)}
   {erosionLesson(lessonId)&&<Link className="ge-button ge-button-quiet" to={erosionModelHref(lessonId)}>{EROSION_TITLE}</Link>}
   {isCycleLesson(lessonId)&&<Link className="ge-button ge-button-quiet" to={cycleModelHref(lessonId)}>Khám phá vòng tuần hoàn của nước</Link>}
   {isCoriolisLesson(lessonId)&&<Link className="ge-button ge-button-quiet" to={coriolisModelHref(lessonId)}>Thử với lực Coriolis</Link>}
   {isTransfer&&isWater&&<Link className="ge-button ge-button-quiet" to={reasoningHref(lessonId)}>Tự làm và chuyển giao ↗</Link>}
   {(isTerrain||isWater||isOrographicLesson(lessonId)||isReasoningLesson(lessonId))&&<><a className="ge-button ge-button-quiet" href="#section-visual-learning">Minh họa trong bài ↑</a>{atlas&&<Link className="ge-button ge-button-quiet" to={`/atlat?lessonId=${lessonId}&from=${lessonId}`}>{atlas.buttonLabelVi} ↗</Link>}</>}
  </div>
 </section>;
}
