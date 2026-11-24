import React from 'react';
import { BookOpen, CheckCircle2, ChevronRight, Circle, Globe, HelpCircle, ListOrdered, MousePointer2, Sparkles } from 'lucide-react';
import type { LessonOutlineEntry, LessonOutlineKind } from '../../../utils/lessonOutline';

interface TableOfContentsProps {
  entries: LessonOutlineEntry[];
  completedSectionIds: string[];
  activeSectionId?: string;
  onNavigateTo: (elementId: string) => void;
}

const icons = {
  objectives: BookOpen, knowledge: Circle, visual: MousePointer2, earth: Globe,
  application: BookOpen, takeaways: Sparkles, simulation: Globe, 'self-check':HelpCircle, activities: HelpCircle, references: BookOpen,
} satisfies Record<LessonOutlineKind, typeof BookOpen>;

export const TableOfContents: React.FC<TableOfContentsProps> = ({ entries, completedSectionIds, activeSectionId, onNavigateTo }) => {
  const sections = entries.filter(entry => entry.sectionId);
  const completed = sections.filter(entry => completedSectionIds.includes(entry.sectionId!)).length;
  return <nav className="ge-lesson-toc" aria-label="Mục lục bài học">
    <div className="ge-lesson-toc-heading"><ListOrdered size={18} aria-hidden="true"/><h2>Mục lục bài học</h2></div>
    <div className="ge-lesson-toc-progress">
      <span>{completed}/{sections.length} mục đã đánh dấu hoàn thành</span>
      <progress value={completed} max={sections.length || 1} aria-label="Tiến độ các mục kiến thức và vận dụng"/>
    </div>
    <ol>
      {entries.map(entry => {
        const done = !!entry.sectionId && completedSectionIds.includes(entry.sectionId);
        const Icon = done ? CheckCircle2 : icons[entry.kind];
        return <li key={entry.id}>
          <a href={`#${entry.id}`} aria-current={activeSectionId === entry.id ? 'location' : undefined}
            className={done ? 'is-complete' : undefined}
            onClick={event => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onNavigateTo(entry.id);
            }}>
            <Icon size={16} aria-hidden="true"/>
            <span>{done && <span className="sr-only">Đã hoàn thành: </span>}{entry.title}</span>
            {entry.activityCount !== undefined ? <small>{entry.activityCount} câu</small> : <ChevronRight size={14} aria-hidden="true"/>}
          </a>
        </li>;
      })}
    </ol>
  </nav>;
};
