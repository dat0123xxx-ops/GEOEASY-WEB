import { useEffect, useState, type RefObject } from 'react';
import { getActiveReadingSection, getOutlineSectionId, getLessonReadingTargets, type LessonOutlineEntry } from '../../../utils/lessonOutline';
import { SECTION_NAVIGATED } from '../../../utils/sectionNavigation';

export function useActiveLessonSection(root: RefObject<HTMLElement | null>, entries: LessonOutlineEntry[]) {
  const [activeSectionId, setActiveSectionId] = useState(entries[0]?.id ?? '');
  useEffect(() => {
    if (!root.current) return;
    const targets=getLessonReadingTargets(entries);
    let frame: number | undefined;
    const update = () => {
      frame = undefined;
      if (!root.current) return;
      const offset = parseFloat(getComputedStyle(root.current).getPropertyValue('--ge-lesson-scroll-offset')) || 108;
      const positions = targets.flatMap(entry => {
        const element = document.getElementById(entry.id);
        return element ? [{ id: entry.id, top: element.getBoundingClientRect().top }] : [];
      });
      const id = getActiveReadingSection(positions, offset);
      if (id) setActiveSectionId(id);
    };
    const schedule = () => { if (frame === undefined) frame = requestAnimationFrame(update); };
    const navigated = (event: Event) => {
      const targetId=(event as CustomEvent<{id:string}>).detail?.id??'';
      const id=targets.some(target=>target.id===targetId)?targetId:getOutlineSectionId(targetId,entries);
      if (id) setActiveSectionId(id);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener(SECTION_NAVIGATED, navigated);
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    observer?.observe(root.current);
    schedule();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener(SECTION_NAVIGATED, navigated);
      observer?.disconnect();
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [entries, root]);
  return [activeSectionId, setActiveSectionId] as const;
}
