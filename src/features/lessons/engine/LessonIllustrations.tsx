import React, {useId, useState} from 'react';
import type {LessonIllustration} from '../../../types/lessonIllustration';

function CreditLink({url, children}: {url: string; children: React.ReactNode}) {
  return url
    ? <a href={url} target="_blank" rel="noopener noreferrer">{children}</a>
    : <>{children}</>;
}

function IllustrationFigure({figure}: {figure: LessonIllustration}) {
  const id = useId();
  const [failed, setFailed] = useState(false);
  return <figure className="ge-lesson-illustration" aria-labelledby={`${id}-title`}>
    <div className="ge-lesson-illustration-media">
      {failed ? <div className="ge-lesson-illustration-fallback" role="img" aria-label={figure.alt}>
        <p><strong>Chưa tải được hình minh họa.</strong></p>
        <p>{figure.alt}</p>
      </div> : <img
        src={figure.src}
        alt={figure.alt}
        width={figure.width}
        height={figure.height}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />}
    </div>
    <figcaption className="ge-lesson-illustration-caption">
      <p id={`${id}-title`} className="ge-lesson-illustration-title"><strong>{figure.title}</strong></p>
      {figure.kind === 'generated' && <p className="ge-lesson-illustration-kind">Ảnh minh họa tạo bằng AI</p>}
      {figure.kind === 'diagram' && <p className="ge-lesson-illustration-kind">Sơ đồ giản lược</p>}
      <p>{figure.caption}</p>
      {figure.observation && <p><strong>Quan sát: </strong>{figure.observation}</p>}
      {figure.scientificNote && <p className="ge-lesson-illustration-note"><strong>Quy ước và giới hạn: </strong>{figure.scientificNote}</p>}
      <p className="ge-lesson-illustration-credit">
        Nguồn: <CreditLink url={figure.credit.url}>{figure.credit.label}</CreditLink>
        {' · '}Tác giả: {figure.credit.author}
        {' · '}Giấy phép: <CreditLink url={figure.credit.licenseUrl}>{figure.credit.license}</CreditLink>
        {figure.credit.changes&&<> · {figure.credit.changes}</>}
      </p>
      {!failed&&<a className="ge-lesson-illustration-full" href={figure.src} target="_blank" rel="noopener noreferrer" aria-label={`Xem ảnh lớn: ${figure.title} (mở thẻ mới)`}>Xem ảnh lớn</a>}
    </figcaption>
  </figure>;
}

/** The parent mounts figures only after the section's entry question is answered correctly. */
export function LessonIllustrations({figures}: {figures?: LessonIllustration[]}) {
  if (!figures?.length) return null;
  return <div className="ge-lesson-illustrations" data-multiple={figures.length > 1 ? 'true' : undefined}>
    {figures.map(figure => <IllustrationFigure key={`${figure.id}:${figure.src}`} figure={figure}/>)}
  </div>;
}
