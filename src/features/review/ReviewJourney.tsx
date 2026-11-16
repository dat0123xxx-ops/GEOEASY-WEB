import React from 'react';

export type ReviewArea = 'setup' | 'paper' | 'results' | 'history';

interface Props {
  area: ReviewArea;
  hasAttempt: boolean;
  submitted: boolean;
  onSetup: () => void;
  onResume: () => void;
  onHistory: () => void;
}

export function ReviewJourney({ area, hasAttempt, submitted, onSetup, onResume, onHistory }: Props) {
  const steps = [
    { id: 'setup', label: 'Thiết lập đề', enabled: true, action: onSetup },
    { id: 'paper', label: 'Làm bài', enabled: hasAttempt && !submitted, action: onResume },
    { id: 'results', label: 'Kết quả', enabled: hasAttempt && submitted, action: onResume },
    { id: 'history', label: 'Lịch sử', enabled: true, action: onHistory },
  ];
  return <nav className="ge-review-journey" aria-label="Các khu vực ôn tập">
    <ol>{steps.map((step, index) => <li key={step.id}>
      <button type="button" aria-current={area === step.id ? 'step' : undefined}
        disabled={!step.enabled} onClick={step.action}>
        <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{step.label}
      </button>
    </li>)}</ol>
  </nav>;
}
