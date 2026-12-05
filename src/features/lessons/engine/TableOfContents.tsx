import React from 'react';
import { BookOpen, CheckCircle2, ChevronRight, Circle, Globe, HelpCircle, ListOrdered, MousePointer2, Sparkles } from 'lucide-react';
import type { LessonOutlineChild, LessonOutlineEntry, LessonOutlineKind } from '../../../utils/lessonOutline';
import { getOutlineSectionId } from '../../../utils/lessonOutline';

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
  const hasActiveChild = (children?: LessonOutlineChild[]): boolean => !!children?.some(child => child.id === activeSectionId || hasActiveChild(child.children));
  const currentId = entries.some(entry => hasActiveChild(entry.children))
    ? activeSectionId
    : getOutlineSectionId(activeSectionId ?? '', entries);
  const navigate = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigateTo(id);
  };
  const renderChildren = (children: LessonOutlineChild[]): React.ReactNode => <ol className="ge-lesson-toc-children">
    {children.map(child => <li key={child.id}>
      <a href={`#${child.id}`} aria-current={currentId === child.id ? 'location' : undefined}
        onClick={event => navigate(event, child.id)}><span>{child.title}</span></a>
      {!!child.children?.length && renderChildren(child.children)}
    </li>)}
  </ol>;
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
          <a href={`#${entry.id}`} aria-current={currentId === entry.id ? 'location' : undefined}
            className={done ? 'is-complete' : undefined}
            onClick={event => navigate(event, entry.id)}>
            <Icon size={16} aria-hidden="true"/>
            <span>{done && <span className="sr-only">Đã hoàn thành: </span>}{entry.title}</span>
            {entry.activityCount !== undefined ? <small>{entry.activityCount} câu</small> : <ChevronRight size={14} aria-hidden="true"/>}
          </a>
          {!!entry.children?.length && renderChildren(entry.children)}
        </li>;
      })}
    </ol>
  </nav>;
};
