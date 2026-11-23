import React, { useEffect, useState } from 'react';
import { useParams, Navigate, useLocation } from 'react-router-dom';
import { loadLessonDetailContent } from '../../content/lessonLoader';
import type { LessonDetailContent } from '../../types/lessonEngine';
import { ContentLoadState } from '../../components/learning/ContentLoadState';
import { LessonEngine } from './engine/LessonEngine';
import { getLessonById, parseGradeParam } from '../../utils/curriculum';
import { canonicalLessonTarget } from '../../utils/studyNavigation';
import './lesson.css';
import './lessonLayout.css';

export const LessonDetailPage: React.FC = () => {
  const location=useLocation();
  const { grade: gradeParam, lessonId: paramLessonId } = useParams<{
    grade?: string;
    lessonId?: string;
  }>();

  // If accessed via /bai-hoc/:lessonId, paramLessonId might be in gradeParam or paramLessonId
  const lessonId = paramLessonId || gradeParam;
  const item = lessonId ? getLessonById(lessonId.toLowerCase()) : null;
  const [loaded,setLoaded]=useState<{id:string;content:LessonDetailContent|null}|null>(null);
  const [failed,setFailed]=useState(false),[retry,setRetry]=useState(0);
  const redirect = !!item && !!gradeParam && parseGradeParam(gradeParam)!==item.grade;
  useEffect(()=>{
    let active=true;setFailed(false);
    if(item&&!redirect)loadLessonDetailContent(item.id).then(content=>{if(active)setLoaded({id:item.id,content});}).catch(()=>{if(active)setFailed(true);});
    return()=>{active=false;};
  },[item?.id,redirect,retry]);

  if (!item) {
    return <Navigate to="/404" replace />;
  }

  if (redirect) return <Navigate to={canonicalLessonTarget(item.id,location)!} state={location.state} replace />;
  if(loaded?.id!==item.id||failed)return <ContentLoadState label={`Đang mở bài học Lớp ${item.grade}…`} failed={failed} onRetry={()=>setRetry(n=>n+1)}/>;
  return loaded.content ? <LessonEngine lesson={loaded.content} /> : <Navigate to="/404" replace />;
};
