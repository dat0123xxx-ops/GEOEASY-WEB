import { useId, useState } from 'react';
import type { VisualExercise } from '../../../types/visualLearning';
import { MapChoiceCheck } from './MapSkillControls';
import { LearningTable } from '../../../components/learning/LearningTable';

function StudyNotebook({ notebook }: { notebook: NonNullable<VisualExercise['notebook']> }) {
  const [notes, setNotes] = useState<Record<string, string>>({});
  const id = useId();
  const completed = notebook.fields.filter(field => notes[field.label]?.trim()).length;
  return <details className="ge-visual-question ge-study-notebook">
    <summary><span>EM TỰ GHI</span>{notebook.title}</summary>
    <div>
      <p>Ghi nháp trong lần học này. Em có thể chép phần cần lưu vào vở.</p>
      <div className="ge-study-fields">
        {notebook.fields.map((field, index) => {
          const fieldId = `${id}-${index}`;
          return <div key={field.label}>
            <label htmlFor={fieldId}>{field.label}</label>
            <span id={`${fieldId}-hint`}>{field.hint}</span>
            <textarea id={fieldId} aria-describedby={`${fieldId}-hint`} rows={2} maxLength={480}
              value={notes[field.label] ?? ''}
              onChange={event => setNotes({ ...notes, [field.label]: event.target.value })}/>
          </div>;
        })}
      </div>
      <p role="status" className="ge-study-count">Đã ghi {completed}/{notebook.fields.length} mục.</p>
    </div>
  </details>;
}

export function Grade6StudyExercise({ exercise }: { exercise: VisualExercise }) {
  const [value, setValue] = useState('');
  const id = useId();
  const choices = exercise.options.map((label, index) => ({ id: String(index), label }));
  const { table, evidence } = exercise;
  return <>
    <section className="ge-study-evidence" aria-labelledby={id}>
      <h3 id={id} className="ge-practice-evidence-heading"><span aria-hidden="true">01</span>Em đọc dữ kiện</h3>
      {evidence && <ul>{evidence.map(line => <li key={line}>{line}</li>)}</ul>}
      {table && <LearningTable {...table} scrollClassName="ge-visual-table ge-study-table"/>}
    </section>
    <MapChoiceCheck question={exercise.question} options={choices} value={value} onChange={setValue}
      correct={String(exercise.answer)} explanation={exercise.explanation} buttonLabel="Kiểm tra câu trả lời"/>
    {exercise.notebook && <StudyNotebook notebook={exercise.notebook}/>}
  </>;
}
