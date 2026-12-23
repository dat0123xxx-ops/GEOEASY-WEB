import React,{useEffect,useRef} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {RELEASE_NOTES,formatReleaseDate} from '../../content/releaseNotes';
import {CURRENT_WEB_VERSION} from '../../content/versionInfo';
import './releaseNotes.css';

export function ReleaseNotesPage(){
  const heading=useRef<HTMLHeadingElement>(null),{hash}=useLocation();
  useEffect(()=>{if(!hash)heading.current?.focus({preventScroll:true});},[hash]);
  return <div className="ge-release-page ge-mono-wrap">
    <header className="ge-release-heading">
      <p className="ge-eyebrow">GEOEASY · PHIÊN BẢN v{CURRENT_WEB_VERSION}</p>
      <h1 ref={heading} tabIndex={-1}>Ghi chú cập nhật</h1>
      <p>Xem những thay đổi giúp em học, luyện tập và ôn lại kiến thức thuận tiện hơn.</p>
      <Link className="ge-button ge-button-quiet" to="/">Về trang chủ</Link>
    </header>
    <ol className="ge-release-history" aria-label="Các phiên bản, từ mới nhất đến trước đó">
      {RELEASE_NOTES.map((release,index)=><li key={release.version} id={`phien-ban-${release.version}`}>
        <article aria-labelledby={`release-title-${release.version}`} className="ge-release-entry">
          <div className="ge-release-meta"><span>v{release.version}{index===0?' · Mới nhất':''}</span><time dateTime={release.date}>{formatReleaseDate(release.date)}</time></div>
          <h2 id={`release-title-${release.version}`}>{release.title}</h2>
          <ul>{release.changes.map(change=><li key={change}>{change}</li>)}</ul>
        </article>
      </li>)}
    </ol>
  </div>;
}
