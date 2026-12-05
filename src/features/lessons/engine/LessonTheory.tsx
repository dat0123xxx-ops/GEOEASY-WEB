import React from 'react';
import type {ReadingGroup} from '../../../types/learning';
import {readingGroups} from '../../../utils/lessonReadingContent';
import {LessonStudyPoints} from './LessonStudyPoints';

/** Reading groups explain a textbook section; they are not additional SGK headings. */
export function LessonTheory({points,groups,id}:{points:string[];groups?:ReadingGroup[];id:string}){
  const organized=readingGroups(points,groups);
  if(!organized)return <LessonStudyPoints items={points} preserveIdeas/>;
  return <div className="ge-lesson-theory">{organized.map((group,index)=>{
    const headingId=`${id}-idea-${index+1}`;
    return <div key={headingId} role="group" className="ge-lesson-theory-group" aria-labelledby={headingId}>
      <p className="ge-lesson-idea-label" id={headingId}><strong>{group.title}</strong></p>
      <LessonStudyPoints items={group.points} preserveIdeas/>
    </div>;
  })}</div>;
}
