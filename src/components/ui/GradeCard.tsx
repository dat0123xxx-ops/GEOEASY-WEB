import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { GradeCurriculum } from '../../types';
import { GeographyArtwork } from './GeographyArtwork';

export const GradeCard: React.FC<{ curriculum: GradeCurriculum; className?: string }> = ({ curriculum, className = '' }) => <Link to={`/lop/${curriculum.grade}`} aria-label={`Xem chi tiết ${curriculum.title}`} className={`ge-mono-poster ${className}`}>
  <div className="ge-mono-poster-frame"><GeographyArtwork variant={curriculum.grade - 6}/><div className="ge-mono-poster-type"><span>GEOEASY / {curriculum.level === 'thcs' ? 'THCS' : 'THPT'}</span><strong>Lớp {curriculum.grade}</strong><span>{curriculum.totalLessons} MỤC HỌC</span></div></div>
  <div className="ge-mono-poster-caption"><span>{String(curriculum.grade).padStart(2, '0')}</span><div><h3>{curriculum.title}</h3><p>{curriculum.totalLessons} MỤC HỌC · KẾT NỐI TRI THỨC</p></div><ArrowUpRight size={17} aria-hidden="true"/></div>
  <p className="ge-mono-grade-description">{curriculum.description}</p>
</Link>;
