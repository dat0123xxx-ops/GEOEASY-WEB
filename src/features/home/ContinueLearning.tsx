import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, History } from 'lucide-react';
import { getStoredProgress } from '../../utils/learningProgress';
import { getMostRecentLesson, type RecentLesson } from '../../utils/studyNavigation';

export function ContinueLearningCard({ recent }: { recent: RecentLesson | null }) {
  if (!recent) return <div className="ge-continue-empty">
    <BookOpen size={18} aria-hidden="true"/>
    <p>Chọn lớp ở trên, rồi tìm bài trong mục lục để bắt đầu.</p>
  </div>;
  return <Link to={recent.to} className="ge-continue-link">
    <span className="ge-continue-icon"><History size={20} aria-hidden="true"/></span>
    <span className="ge-continue-copy">
      <span className="ge-continue-label">HỌC TIẾP · LỚP {recent.lesson.grade}</span>
      <strong>{recent.lesson.title}</strong>
      <span>Bài bạn mở gần nhất trên trình duyệt này.</span>
    </span>
    <ArrowRight size={19} aria-hidden="true"/>
  </Link>;
}

export function ContinueLearning() {
  const [recent, setRecent] = useState(() => getMostRecentLesson(getStoredProgress()));
  useEffect(() => {
    const refresh = () => setRecent(getMostRecentLesson(getStoredProgress()));
    window.addEventListener('storage', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, []);
  return <ContinueLearningCard recent={recent}/>;
}
