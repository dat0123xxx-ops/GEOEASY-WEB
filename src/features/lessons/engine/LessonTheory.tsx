import React from 'react';
import type {ReadingGroup} from '../../../types/learning';
import {readingGroups} from '../../../utils/lessonReadingContent';
import {LessonStudyPoints} from './LessonStudyPoints';

export function LessonTheory({points,groups,id,headingLevel=3}:{points:string[];groups?:ReadingGroup[];id:string;headingLevel?:3|4}){
  const organized=readingGroups(points,groups);
  if(!organized)return <LessonStudyPoints items={points} preserveIdeas/>;
  const Heading=headingLevel===3?'h3':'h4';
  return <div className="ge-lesson-theory">{organized.map((group,index)=>{
    const headingId=`${id}-idea-${index+1}`;
    return <section key={headingId} className="ge-lesson-theory-group" aria-labelledby={headingId}>
      <Heading id={headingId}>{group.title}</Heading>
      <LessonStudyPoints items={group.points} preserveIdeas/>
    </section>;
  })}</div>;
}
