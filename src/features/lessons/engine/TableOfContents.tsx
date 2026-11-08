import React from 'react';
import { CheckCircle2, Circle, ListOrdered, Globe, HelpCircle, BookOpen, ChevronRight, MousePointer2 } from 'lucide-react';
import { LessonSection, LearningActivity } from '../../../types/lessonEngine';

interface TableOfContentsProps {
  sections: LessonSection[];
  activities: LearningActivity[];
  completedSectionIds: string[];
  activeSectionId?: string;
  hasSimulation?: boolean;
  hasVisual?: boolean;
  hasEarthSystems?: boolean;
  onNavigateTo: (elementId: string) => void;
  className?: string;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  sections,
  activities,
  completedSectionIds,
  activeSectionId,
  hasSimulation,
  hasVisual,
  hasEarthSystems,
  onNavigateTo,
  className = ''
}) => {
  return (
    <nav
      aria-label="Mục lục bài học"
      className={`p-5 rounded-2xl bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] shadow-[0_4px_20px_rgba(59,83,116,0.04)] space-y-4 ${className}`}
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#DDE6EA]/70 dark:border-[#315066]/70">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#367EC7] dark:text-[#79B9F2]">
          <ListOrdered size={15} />
          <span>Mục lục bài học</span>
        </div>
        <span className="text-[11px] font-semibold text-[#607284] dark:text-[#B1C6D6]">
          {completedSectionIds.length}/{sections.length} hoàn thành
        </span>
      </div>

      <ul className="space-y-1.5 text-xs">
        {/* Objectives */}
        <li>
          <button
            type="button"
            onClick={() => onNavigateTo('section-objectives')}
            className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-colors ${
              activeSectionId === 'section-objectives'
                ? 'bg-[#EBF5FB] dark:bg-[#1C3D5A] text-[#367EC7] dark:text-[#79B9F2] font-bold'
                : 'text-[#607284] dark:text-[#B1C6D6] hover:bg-[#F9FBFA] dark:hover:bg-[#0C1F31] hover:text-[#3B5374] dark:hover:text-[#E9F4FC]'
            }`}
          >
            <div className="flex items-center gap-2 truncate">
              <BookOpen size={14} className="shrink-0 text-[#367EC7]" />
              <span className="truncate">Bài này giúp em hiểu gì?</span>
            </div>
            <ChevronRight size={13} className="shrink-0 opacity-60" />
          </button>
        </li>

        {/* Knowledge Sections */}
        {sections.map((sec) => {
          const isDone = completedSectionIds.includes(sec.id);
          const isActive = activeSectionId === `section-${sec.id}`;

          return (
            <React.Fragment key={sec.id}>
            {hasVisual&&sec.isApplication&&<li><button type="button" className="ge-toc-visual" aria-current={activeSectionId==='section-visual-learning'?'location':undefined} onClick={()=>onNavigateTo('section-visual-learning')}><MousePointer2 size={14}/><span>Quan sát để hiểu</span><ChevronRight size={13}/></button></li>}
            {hasEarthSystems&&sec.isApplication&&<li><button type="button" className="ge-toc-visual" aria-current={activeSectionId==='section-earth-systems'?'location':undefined} onClick={()=>onNavigateTo('section-earth-systems')}><Globe size={14}/><span>Mô hình Trái Đất 3D</span><ChevronRight size={13}/></button></li>}
            <li>
              <button
                type="button"
                onClick={() => onNavigateTo(`section-${sec.id}`)}
                className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-colors ${
                  isActive
                    ? 'bg-[#EBF5FB] dark:bg-[#1C3D5A] text-[#367EC7] dark:text-[#79B9F2] font-bold'
                    : 'text-[#607284] dark:text-[#B1C6D6] hover:bg-[#F9FBFA] dark:hover:bg-[#0C1F31] hover:text-[#3B5374] dark:hover:text-[#E9F4FC]'
                }`}
              >
                <div className="flex items-start gap-2 min-w-0">
                  {isDone ? (
                    <CheckCircle2 size={14} className="shrink-0 text-emerald-500" />
                  ) : (
                    <Circle size={14} className="shrink-0 text-[#607284]/40" />
                  )}
                  <span className="leading-relaxed">{sec.isApplication?'Vận dụng: ':''}{sec.title}</span>
                </div>
                <ChevronRight size={13} className="shrink-0 opacity-60" />
              </button>
            </li>
            </React.Fragment>
          );
        })}

        {/* 3D Simulation link in TOC */}
        {hasSimulation && (
          <li>
            <button
              type="button"
              onClick={() => onNavigateTo('section-simulation')}
              className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-colors ${
                activeSectionId === 'section-simulation'
                  ? 'bg-[#EBF5FB] dark:bg-[#1C3D5A] text-[#367EC7] dark:text-[#79B9F2] font-bold'
                  : 'text-[#607284] dark:text-[#B1C6D6] hover:bg-[#F9FBFA] dark:hover:bg-[#0C1F31] hover:text-[#3B5374] dark:hover:text-[#E9F4FC]'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <Globe size={14} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span className="truncate font-semibold text-[#173859] dark:text-[#E9F4FC]">
                  Thực hành Địa cầu 3D
                </span>
              </div>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#B8FF70] text-[#0C1F31]">
                3D
              </span>
            </button>
          </li>
        )}

        {/* Practice Activities */}
        {activities.length > 0 && (
          <li>
            <button
              type="button"
              onClick={() => onNavigateTo('section-activities')}
              className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-colors ${
                activeSectionId === 'section-activities'
                  ? 'bg-[#EBF5FB] dark:bg-[#1C3D5A] text-[#367EC7] dark:text-[#79B9F2] font-bold'
                  : 'text-[#607284] dark:text-[#B1C6D6] hover:bg-[#F9FBFA] dark:hover:bg-[#0C1F31] hover:text-[#3B5374] dark:hover:text-[#E9F4FC]'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <HelpCircle size={14} className="shrink-0 text-amber-500" />
                <span className="truncate">Em tự kiểm tra</span>
              </div>
              <span className="text-[11px] font-semibold text-[#607284]">
                {activities.length} câu
              </span>
            </button>
          </li>
        )}

        {/* References */}
        <li>
          <button
            type="button"
            onClick={() => onNavigateTo('section-references')}
            className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-colors ${
              activeSectionId === 'section-references'
                ? 'bg-[#EBF5FB] dark:bg-[#1C3D5A] text-[#367EC7] dark:text-[#79B9F2] font-bold'
                : 'text-[#607284] dark:text-[#B1C6D6] hover:bg-[#F9FBFA] dark:hover:bg-[#0C1F31] hover:text-[#3B5374] dark:hover:text-[#E9F4FC]'
            }`}
          >
            <div className="flex items-center gap-2 truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-[#607284]" />
              <span className="truncate">Tài liệu tham khảo</span>
            </div>
            <ChevronRight size={13} className="shrink-0 opacity-60" />
          </button>
        </li>
      </ul>
    </nav>
  );
};
