import React from 'react';
import { ChevronDown, Target } from 'lucide-react';

export const LessonObjectives: React.FC<{objectives:string[]}> = ({objectives}) => (
  <details id="section-objectives" className="ge-lesson-goals">
    <summary><span><Target size={17}/>Bài này giúp em hiểu gì?</span><ChevronDown size={16}/></summary>
    <ul>{objectives.map((objective,index)=><li key={index}>{objective}</li>)}</ul>
  </details>
);
