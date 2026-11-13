import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { getLessonDetailContent } from '../../content/lessonData';
import { LessonEngine } from './engine/LessonEngine';
import { parseGradeParam } from '../../utils/curriculum';
import './lesson.css';
import './lessonLayout.css';

export const LessonDetailPage: React.FC = () => {
  const { grade: gradeParam, lessonId: paramLessonId } = useParams<{
    grade?: string;
    lessonId?: string;
  }>();

  // If accessed via /bai-hoc/:lessonId, paramLessonId might be in gradeParam or paramLessonId
  const lessonId = paramLessonId || gradeParam;
  const lessonDetail = getLessonDetailContent(lessonId);

  if (!lessonDetail) {
    return <Navigate to="/404" replace />;
  }

  if (gradeParam && parseGradeParam(gradeParam) !== lessonDetail.grade) return <Navigate to={`/lop/${lessonDetail.grade}/${lessonDetail.lessonId}`} replace />;
  return <LessonEngine lesson={lessonDetail} />;
};
