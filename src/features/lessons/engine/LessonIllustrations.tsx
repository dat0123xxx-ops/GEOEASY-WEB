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
      {figure.kind === 'map' && <p className="ge-lesson-illustration-kind">Bản đồ minh họa · {figure.mapMeta?.scope}</p>}
      <p>{figure.caption}</p>
      {figure.observation && <p><strong>Quan sát: </strong>{figure.observation}</p>}
      {figure.scientificNote && <p className="ge-lesson-illustration-note"><strong>Quy ước và giới hạn: </strong>{figure.scientificNote}</p>}
      {figure.mapMeta?.administrativeReference && <details className="ge-lesson-map-reference">
        <summary>Đối chiếu tên đơn vị hành chính sau sắp xếp</summary>
        <p>Mốc đối chiếu: {figure.mapMeta.administrativeReference.asOf.split('-').reverse().join('/')}.
          {' '}{figure.mapMeta.administrativeReference.unitCount} đơn vị cấp tỉnh, gồm {figure.mapMeta.administrativeReference.provinceCount} tỉnh và {figure.mapMeta.administrativeReference.cityCount} thành phố trực thuộc trung ương.</p>
        <p>Cột địa bàn trước sắp xếp dùng tên đơn vị cấp tỉnh trước đợt sắp xếp năm 2025. Địa danh lịch sử và số liệu trong SGK cần đọc theo mốc năm riêng.</p>
        <div className="ge-lesson-map-table-scroll" role="region" aria-label="Bảng đối chiếu đơn vị hành chính" tabIndex={0}>
          <table>
            <thead><tr><th scope="col">Mã</th><th scope="col">Tên hiện hành</th><th scope="col">Địa bàn trước sắp xếp</th></tr></thead>
            <tbody>{figure.mapMeta.administrativeReference.units.map(unit => <tr key={unit.code}>
              <td>{unit.code}</td><th scope="row">{unit.name}</th><td>{unit.previousNames.join(', ')}</td>
            </tr>)}</tbody>
          </table>
        </div>
      </details>}
      {figure.mapMeta && <p className="ge-lesson-illustration-credit">Nguồn đối chiếu bản đồ:{' '}
        {figure.mapMeta.sources.map((source, index) => <React.Fragment key={source.url}>
          {index > 0 && ' · '}<CreditLink url={source.url}>{source.title}</CreditLink>
        </React.Fragment>)}
      </p>}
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
