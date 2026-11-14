import { useState } from 'react';
import { EUROPE_STUDY_SCENARIOS } from '../../../content/grade7EuropeLearning';
import { Grade6StudyExercise } from './Grade6StudyExercise';
import './europeStudy.css';

export function EuropeStudyVisual({ lessonId }: { lessonId: string }) {
  const scenarios = EUROPE_STUDY_SCENARIOS[lessonId];
  const [selected, setSelected] = useState(0);
  if (!scenarios?.length) return null;
  const scenario = scenarios[selected] ?? scenarios[0];
  const chart = scenario.comparison;
  const maximum = chart ? Math.max(...chart.rows.map(row => row.value)) : 1;

  return <div className="ge-europe-study">
    <div className="ge-scenario-heading"><strong>Chọn tình huống để thực hành</strong><span>{selected + 1}/{scenarios.length} tình huống</span></div>
    <div className="ge-visual-choice ge-europe-scenarios" role="group" aria-label="Chọn tình huống thực hành">
      {scenarios.map((item, index) => <button type="button" key={item.id}
        aria-pressed={selected === index} onClick={() => setSelected(index)}>
        <span aria-hidden="true">{index + 1}</span>{item.title}{selected === index && <span className="sr-only"> · đang chọn</span>}
      </button>)}
    </div>
    <p className="ge-visual-note">Chọn tình huống khác sẽ bắt đầu câu hỏi của tình huống đó từ đầu.</p>
    <p className="ge-activity-scenario-status" role="status" aria-atomic="true">Đang học: {scenario.title}</p>
    <p className="ge-europe-source">{scenario.sourceNote}</p>
    {chart && <figure className="ge-europe-chart">
      <figcaption>{chart.title} · {chart.unit}</figcaption>
      <p>Các thanh có chung mốc 0; độ dài tỉ lệ với giá trị.</p>
      <dl>{chart.rows.map(row => <div key={row.label}>
        <dt>{row.label}</dt>
        <dd><span className="ge-europe-bar-track" aria-hidden="true">
          <span style={{ width: `${row.value / maximum * 100}%` }}/>
        </span><strong>{row.value.toLocaleString('vi-VN')} {chart.unit}</strong></dd>
      </div>)}</dl>
    </figure>}
    <Grade6StudyExercise key={scenario.id} exercise={scenario.exercise}/>
  </div>;
}
