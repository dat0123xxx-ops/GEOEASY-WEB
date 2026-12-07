import React,{useEffect,useId,useRef,useState} from 'react';
import type {LessonVideo} from '../../../types/lessonVideo';

function ReferenceVideo({video}:{video:LessonVideo}) {
  const id=useId();
  const [loaded,setLoaded]=useState(false);
  const frame=useRef<HTMLIFrameElement>(null);
  useEffect(()=>{if(loaded)frame.current?.focus();},[loaded]);
  const validId=/^[A-Za-z0-9_-]{11}$/.test(video.youtubeId);
  const start=Number.isInteger(video.startSeconds)&&video.startSeconds!>=0?video.startSeconds:undefined;
  const end=start!==undefined&&Number.isInteger(video.endSeconds)&&video.endSeconds!>start?video.endSeconds:undefined;
  const seconds=(value:number)=>`${Math.floor(value/60).toString().padStart(2,'0')}:${(value%60).toString().padStart(2,'0')}`;
  const watchUrl=validId?`https://www.youtube.com/watch?v=${video.youtubeId}${start!==undefined?`&t=${start}s`:''}`:'https://www.youtube.com/';
  return <section className="ge-lesson-video" aria-labelledby={`${id}-title`}>
    <p className="ge-lesson-video-label">Video tham khảo · {video.channelTitle}</p>
    <p id={`${id}-title`} className="ge-lesson-video-title"><strong>{video.title}</strong></p>
    <p className="ge-lesson-video-meta">Tiếng Anh · Hướng dẫn quan sát bằng tiếng Việt · Tham khảo từ lớp {video.minGrade}{video.publishedAt&&<> · Phát hành: {video.publishedAt.split('-').reverse().join('/')}</>}</p>
    {start!==undefined&&end!==undefined&&<p className="ge-lesson-video-meta">Đoạn gợi xem khoảng {seconds(start)}–{seconds(end)}. Khi mở ở kênh gốc, video có thể phát tiếp ngoài đoạn này.</p>}
    <ul className="ge-lesson-video-summary">{video.summary.map(point=><li key={point}>{point}</li>)}</ul>
    <p><strong>Quan sát khi xem</strong></p>
    <ol>{video.observationQuestions.map(question=><li key={question}>{question}</li>)}</ol>
    <p className="ge-lesson-video-context">{video.contextNote}</p>
    {loaded&&validId?<>
      <div className="ge-lesson-video-player"><iframe ref={frame} tabIndex={0}
        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=0&rel=0&playsinline=1${start!==undefined?`&start=${start}`:''}${end!==undefined?`&end=${end}`:''}`}
        title={`${video.title} — ${video.channelTitle}`}
        loading="lazy" referrerPolicy="strict-origin-when-cross-origin"
        allow="encrypted-media; fullscreen; picture-in-picture" allowFullScreen
      /></div>
    </>:null}
    <div className="ge-lesson-video-actions">
      <button type="button" className="ge-lesson-video-control" disabled={!validId} aria-expanded={loaded} onClick={()=>setLoaded(value=>!value)}>{loaded?'Đóng trình phát':'Mở trình phát video'}</button>
      <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="ge-lesson-video-control" aria-label={`Xem ${video.title} trên kênh chính thức (mở thẻ mới)`}>Xem tại kênh chính thức</a>
    </div>
    <p className="ge-lesson-video-meta">Trình phát YouTube chỉ tải khi em bấm mở. Video và phụ đề phụ thuộc nền tảng; em có thể mở đường dẫn kênh nếu trình phát không hoạt động.</p>
    <details className="ge-lesson-video-sources"><summary>Nguồn đối chiếu và phạm vi sử dụng</summary>
      <p>Đối chiếu ngày {video.reviewedAt.split('-').reverse().join('/')}. {video.reviewScope}</p>
      <ul>{video.evidence.map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a></li>)}</ul>
      <p>Video do kênh gốc cung cấp. Hướng dẫn tiếng Việt do GEOEASY biên soạn; không phải phụ đề hay bản dịch chính thức của kênh.</p>
    </details>
  </section>;
}

/** Parent knowledge gate controls mounting, including all third-party resources. */
export function LessonVideos({videos,contextId=''}:{videos?:LessonVideo[];contextId?:string}) {
  if(!videos?.length)return null;
  return <div className="ge-lesson-videos">{videos.map(video=><ReferenceVideo key={`${contextId}:${video.id}`} video={video}/>)}</div>;
}
