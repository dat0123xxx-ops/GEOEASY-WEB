import React from 'react';
import type {LessonSubsection} from '../../../types/lessonEngine';
import {readingPoints} from '../../../utils/lessonReadingContent';
import {resolveTextbookParts} from '../../../utils/textbookHierarchy';
import {LessonTheory} from './LessonTheory';

export function LessonSubsectionContent({part,id}:{part:LessonSubsection;id:string}){
  const points=readingPoints(part.paragraphs,part.summaryPoints);
  const organized=resolveTextbookParts(points,part.textbookHierarchy);
  if(!organized)return <LessonTheory points={points} groups={part.readingGroups} id={id}/>;
  return <>
    {organized.introduction.length>0&&<LessonTheory points={organized.introduction} id={id}/>}
    {organized.parts.map((detail,index)=>{
      const detailId=`${id}-detail-${index+1}`;
      return <section key={detailId} id={detailId} aria-labelledby={`heading-${detailId}`} className="ge-lesson-textbook-detail">
        <h4 id={`heading-${detailId}`}>{detail.title}</h4>
        <LessonTheory points={detail.points} id={detailId}/>
      </section>;
    })}
    {organized.conclusion.length>0&&<div className="ge-lesson-branch-conclusion"><LessonTheory points={organized.conclusion} id={`${id}-conclusion`}/></div>}
  </>;
}
