import React from 'react';
import {getStudyPoints,withoutListMarker} from '../../../utils/studyPoints';

export function LessonStudyPoints({items,className='',preserveIdeas=false}:{items:readonly string[];className?:string;preserveIdeas?:boolean}){
  const points=preserveIdeas?items.map(point=>point.replace(/\s+/g,' ').trim()).filter(Boolean):items.flatMap(getStudyPoints);
  return <ul className={`ge-study-points ${className}`.trim()}>{points.map((point,index)=>{
    const text=withoutListMarker(point),label=/^([^:]{2,70}:)(\s+)(.+)$/u.exec(text);
    return <li key={index}>{label&&label[1].split(/\s+/).length<=10?<><strong>{label[1]}</strong>{label[2]}{label[3]}</>:text}</li>;
  })}</ul>;
}
