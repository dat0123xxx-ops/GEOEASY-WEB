import { useId } from 'react';

interface LearningTableProps {
  title: string;
  columns: readonly string[];
  rows: readonly (readonly (string | number)[])[];
  scrollClassName?: string;
}

/** One labelled scroll stop; native arrow keys scroll without trapping Tab. */
export function LearningTable({ title, columns, rows, scrollClassName = '' }: LearningTableProps) {
  const id = useId();
  const display = (value: string | number) => typeof value === 'number' ? value.toLocaleString('vi-VN') : value;
  return <div className="ge-learning-table">
    <p id={`${id}-hint`} className="ge-activity-table-hint">Nếu bảng rộng, cuộn ngang để đọc đủ cột. Khi bảng được chọn, dùng phím ← / →; nhấn Tab để đi tiếp.</p>
    <div className={`ge-activity-table-scroll ge-learning-table-scroll ${scrollClassName}`.trim()}
      role="region" aria-labelledby={`${id}-caption`} aria-describedby={`${id}-hint`} tabIndex={0}>
      <table className={columns.length > 4 ? 'ge-learning-table-wide' : undefined}>
        <caption id={`${id}-caption`}>{title}</caption>
        <thead><tr>{columns.map((column, index) => <th scope="col" key={index}>{column}</th>)}</tr></thead>
        <tbody>{rows.map((row, index) => <tr key={index}>{row.map((cell, column) => column === 0
          ? <th scope="row" key={column}>{display(cell)}</th>
          : <td key={column}>{display(cell)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  </div>;
}
