import { useId, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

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
  const name = useId();
  const [checked, setChecked] = useState(false);
  const isCorrect = value === correct;
  const answer = options.find(option => option.id === correct)?.label;
  return <form className="ge-map-check" onSubmit={event => {
    event.preventDefault();
    if (value) setChecked(true);
  }}>
    <fieldset className="ge-coordinate-options">
      <legend>{question}</legend>
      {options.map(option => <label key={option.id}>
        <input type="radio" name={name} checked={value === option.id} onChange={() => {
          onChange(option.id);
          setChecked(false);
        }}/>
        <strong>{option.label}</strong>
      </label>)}
    </fieldset>
    <button className="ge-button ge-button-primary" type="submit" disabled={!value}><CheckCircle2 size={15}/>{buttonLabel}</button>
    {checked && <div role="status" className={`ge-visual-feedback ${isCorrect ? 'is-correct' : ''}`}>
      <strong>{isCorrect ? 'Đúng rồi!' : `Chưa khớp. Đáp án là ${answer}.`}</strong>
      <p>{explanation}</p>
    </div>}
  </form>;
}
