import { useEffect, useId, useRef, type ReactNode, type Ref } from 'react';
import { Check, CheckCircle2, Info, XCircle } from 'lucide-react';

export interface ActivityChoice {
  id: string;
  text: string;
  letter?: string;
}

/** Native radios keep arrow-key navigation and single-choice semantics. */
export function ActivityChoices({ question, options, value, onChange, locked = false, correct, incorrect = false, inputRef, legendHidden = false }: {
  question: string;
  options: readonly ActivityChoice[];
  value?: string;
  onChange: (value: string) => void;
  locked?: boolean;
  correct?: string | null;
  incorrect?: boolean;
  inputRef?: Ref<HTMLFieldSetElement>;
  legendHidden?: boolean;
}) {
  const name = useId();
  return <fieldset ref={inputRef} disabled={locked} className="ge-activity-choices">
    <legend className={legendHidden ? 'sr-only' : 'ge-activity-legend'}><span className="ge-activity-eyebrow">EM CHỌN ĐÁP ÁN</span>{question}</legend>
    {options.map((option, index) => {
      const selected = value === option.id;
      const right = correct != null && correct === option.id;
      const wrong = selected && !right && (incorrect || correct != null);
      return <label key={option.id} className="ge-activity-choice"
        data-selected={selected || undefined} data-result={right ? 'correct' : wrong ? 'incorrect' : undefined}>
        <input type="radio" className="sr-only" name={name} value={option.id} checked={selected}
          onChange={() => onChange(option.id)}/>
        <span className="ge-activity-letter">{option.letter ?? String.fromCharCode(65 + index)}</span>
        <span className="ge-activity-choice-text">{option.text}</span>
        <span className="ge-activity-choice-mark">
          {right ? <><CheckCircle2 size={17} aria-hidden="true"/><span>Đáp án đúng</span></>
            : wrong ? <><XCircle size={17} aria-hidden="true"/><span>Chọn chưa đúng</span></>
            : selected ? <><Check size={17} aria-hidden="true"/><span>Đã chọn</span></> : null}
        </span>
      </label>;
    })}
  </fieldset>;
}

export function ActivityStatus({ answered, total = 1, checked = false, solutionShown = true }: { answered: number; total?: number; checked?: boolean; solutionShown?:boolean }) {
  return <p className="ge-activity-status" data-checked={checked || undefined}>
    <span aria-hidden="true"/>{checked ? solutionShown?'Đã kiểm tra · đọc lời giải bên dưới':'Đã kiểm tra · xem gợi ý để thử lại'
      : answered === 0 ? 'Chọn đáp án để kiểm tra'
      : total === 1 ? 'Đã chọn · có thể đổi trước khi kiểm tra'
      : `Đã chọn ${answered}/${total} ý${answered === total ? ' · sẵn sàng kiểm tra' : ''}`}
  </p>;
}

export function ActivityFeedback({ outcome, title, answer, explanation, children }: {
  outcome: 'correct' | 'incorrect' | 'invalid';
  title: string;
  answer?: string;
  explanation?: string;
  children?: ReactNode;
}) {
  const heading = useId();
  const Icon = outcome === 'correct' ? CheckCircle2 : outcome === 'invalid' ? Info : XCircle;
  return <section className="ge-activity-feedback ge-content-switch" data-outcome={outcome} aria-labelledby={heading}>
    <p id={heading} className="ge-activity-result" role="status" aria-atomic="true">
      <Icon size={20} aria-hidden="true"/><strong>{title}</strong>
    </p>
    {answer && <p className="ge-activity-answer">{answer}</p>}
    {explanation && <div className="ge-activity-reason"><span>VÌ SAO?</span><p>{explanation}</p></div>}
    {children}
  </section>;
}

/** Only a reset initiated on this question restores its radio focus. */
export function useActivityResetFocus(checked: boolean) {
  const ref = useRef<HTMLFieldSetElement>(null);
  const requested = useRef(false);
  useEffect(() => {
    if (!checked && requested.current) {
      requested.current = false;
      ref.current?.querySelector<HTMLInputElement>('input[type="radio"]:not(:disabled)')?.focus({ preventScroll: true });
    }
  }, [checked]);
  return { ref, request: () => { requested.current = true; } };
}
