import { useRef, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { ActivityChoices, ActivityFeedback, ActivityStatus } from '../../../components/learning/ActivityUI';

export function NorthArrow({ x, y, angle = 0 }: { x: number; y: number; angle?: number }) {
  return <g className="ge-map-north" aria-hidden="true">
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d="M 0 19 V -23 M -8 -13 L 0 -23 L 8 -13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <text x={x} y={y + 39} textAnchor="middle">Bắc</text>
  </g>;
}

export function MapChoiceCheck({
  question, options, value, onChange, correct, explanation, buttonLabel,
}: {
  question: string;
  options: readonly { id: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  correct: string | null;
  explanation: string;
  buttonLabel: string;
}) {
  const choices = useRef<HTMLFieldSetElement>(null);
  const [checked, setChecked] = useState(false);
  const isCorrect = value === correct;
  const answer = options.find(option => option.id === correct)?.label;
  return <form className="ge-map-check ge-practice-question" onSubmit={event => {
    event.preventDefault();
    if (options.some(option => option.id === value) && correct !== null) setChecked(true);
  }}>
    <ActivityChoices inputRef={choices} question={question} options={options.map(option => ({ id: option.id, text: option.label }))}
      value={value} correct={checked ? correct : undefined} onChange={next => { onChange(next); setChecked(false); }}/>
    <div className="ge-activity-actions">
      <ActivityStatus answered={options.some(option => option.id === value) ? 1 : 0} checked={checked}/>
      <button className={`ge-button ${checked ? 'ge-button-quiet' : 'ge-button-primary'}`}
        type={checked ? 'button' : 'submit'} disabled={!options.some(option => option.id === value) || correct === null}
        onClick={checked ? event => {
          event.preventDefault();
          onChange(''); setChecked(false);
          choices.current?.querySelector<HTMLInputElement>('input[type="radio"]')?.focus({ preventScroll: true });
        } : undefined}>
        {checked ? <RotateCcw size={15} aria-hidden="true"/> : <CheckCircle2 size={15} aria-hidden="true"/>}
        {checked ? 'Làm lại câu này' : buttonLabel}
      </button>
    </div>
    {checked && <ActivityFeedback outcome={isCorrect ? 'correct' : 'incorrect'}
      title={isCorrect ? 'Đúng rồi!' : 'Chưa chính xác.'} answer={`Đáp án: ${answer}.`} explanation={explanation}/>}
  </form>;
}
