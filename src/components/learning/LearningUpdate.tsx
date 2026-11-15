import { useEffect, useRef, type HTMLAttributes } from 'react';
import { useFeedback } from '../ui/InteractionFeedback';
import { createLearningCueController, playLearningCue } from '../../utils/learningMotion';
import './learningMotion.css';

/** Stable children preserve focus/inputs. Only the aria-hidden outline fades. */
export function LearningUpdate({ updateKey, className = '', children, ...props }: HTMLAttributes<HTMLDivElement> & {
  updateKey: string | number;
}) {
  const cue = useRef<HTMLSpanElement>(null);
  const controller = useRef<ReturnType<typeof createLearningCueController> | null>(null);
  if (controller.current === null) controller.current = createLearningCueController(() => playLearningCue(cue.current));
  const { reducedMotion } = useFeedback();
  useEffect(() => {
    const current = controller.current!;
    current.update(updateKey, reducedMotion);
    return current.stop;
  }, [updateKey, reducedMotion]);
  return <div {...props} className={`ge-learning-update ${className}`}>
    {children}
    <span ref={cue} className="ge-learning-update-cue" aria-hidden="true" />
  </div>;
}
