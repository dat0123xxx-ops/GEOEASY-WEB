import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, ZoomIn, ZoomOut } from 'lucide-react';
import { fileUrl, upload, type Controls } from './api';
import { weight } from './workflow';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import type { Task, Attempt, Question } from './types';
export type Attachment = { id: string; mime: string; name: string };
export function PickFile({
  change,
  run,
  word = false,
  disabled = false,
}: {
  change: (f: Attachment) => void;
  run: Controls['run'];
  word?: boolean;
  disabled?: boolean;
}) {
  return (
    <label>
      {word ? 'PDF, Word hoặc ảnh' : 'PDF hoặc ảnh'} · Tối đa 10 MB
      <input
        type="file"
        accept={'.pdf,.png,.jpg,.jpeg,.webp' + (word ? ',.doc,.docx' : '')}
        disabled={disabled}
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = '';
          if (f)
            run(async () => {
              if (f.size > 10485760) throw Error('Chọn tệp tối đa 10 MB.');
              change(await upload(f));
            }, 'Đã tải tệp lên.');
        }}
      />
    </label>
  );
}
function PDF({ src, onOpen }: { src: string; onOpen?: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [doc, setDoc] = useState<PDFDocumentProxy>(),
    [number, setNumber] = useState(1),
    [error, setError] = useState('');
  useEffect(() => {
    let live = true,
      dispose = () => {};
    (async () => {
      const [pdf, worker, response] = await Promise.all([
        import('pdfjs-dist'),
        import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
        fetch(src),
      ]);
      if (!response.ok) throw new Error();
      const data = await response.arrayBuffer();
      if (!live) return;
      pdf.GlobalWorkerOptions.workerSrc = worker.default;
      const load = pdf.getDocument({ data, isEvalSupported: false });
      dispose = () => {
        void load.destroy();
      };
      const result = await load.promise;
      if (live) {
        setDoc(result);
        onOpen?.();
      }
    })().catch(() => live && setError('Không xem trước được. Hãy mở tệp gốc.'));
    return () => {
      live = false;
      dispose();
    };
  }, [src]);
  useEffect(() => {
    let live = true,
      cancel = () => {};
    if (doc)
      doc
        .getPage(number)
        .then((page) => {
          if (!live || !canvas.current) return;
          const scale = Math.min(
            3,
            1900 / Math.max(page.getViewport({ scale: 1 }).height, page.getViewport({ scale: 1 }).width),
          );
          const viewport = page.getViewport({ scale });
          const c = canvas.current;
          c.width = viewport.width;
          c.height = viewport.height;
          const task = page.render({ canvas: c, canvasContext: c.getContext('2d')!, viewport });
          cancel = () => task.cancel();
          return task.promise;
        })
        .catch(() => live && setError('Không hiển thị được trang. Hãy mở tệp gốc.'));
    return () => {
      live = false;
      cancel();
    };
  }, [doc, number]);
  return (
    <>
      {error ? (
        <p>{error}</p>
      ) : !doc ? (
        <p>Đang mở đề…</p>
      ) : (
        <div className="gc-line">
          <button
            type="button"
            aria-label="Trang trước"
            disabled={number <= 1}
            onClick={() => setNumber(number - 1)}
          >
            <ChevronLeft />
          </button>
          {number} / {doc.numPages}
          <button
            type="button"
            aria-label="Trang sau"
            disabled={number >= doc.numPages}
            onClick={() => setNumber(number + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      )}
      <canvas aria-label={'Đề gốc trang ' + number} ref={canvas} />
    </>
  );
}
function useFileUrl(id: string) {
  const [source, setSource] = useState<{id:string; url:string}>();
  useEffect(() => {
    let live = true;
    let current = '';
    fileUrl(id).then(url => {
      if (!live) {URL.revokeObjectURL(url);return;}
      current=url;
      setSource({id,url});
    }).catch(()=>{if(live)setSource({id,url:''})});
    return () => {
      live=false;
      if(current) URL.revokeObjectURL(current);
    };
  },[id]);
  return source?.id === id ? source.url : undefined;
}
function AttachmentLink({id,name}:{id:string;name?:string}) {
  const src = useFileUrl(id);
  if(!src) return <small>{src === undefined ? 'Đang mở tệp…' : 'Tệp không còn trên trình duyệt này.'}</small>;
  return <a href={src} target="_blank" rel="noreferrer"><Download />{name || 'Tệp bài làm'}</a>
}
export function Paper({ file, onOpen }: { file: Attachment; onOpen?: () => void }) {
  const [zoom, setZoom] = useState(100),
    [fold, setFold] = useState(false);
  const src = useFileUrl(file.id);
  if(!src) return <aside className="gc-panel" role="status">{src === undefined ? 'Đang mở tệp…' : 'Tệp không còn trên trình duyệt này.'}</aside>;
  const view = file.mime.startsWith('image/') || file.mime === 'application/pdf';
  return (
    <aside className="gc-panel gc-stack gc-paper" key={file.id}>
      <div className="gc-line spread">
        <a href={src} onClick={onOpen} target="_blank" rel="noreferrer">
          <Download />
          {file.name}
        </a>
        {view && (
          <div className="gc-line">
            <button type="button" aria-expanded={!fold} onClick={() => setFold(!fold)}>
              {fold ? 'Hiện đề' : 'Thu gọn'}
            </button>
            {!fold && (
              <>
                <button
                  type="button"
                  aria-label="Thu nhỏ"
                  disabled={zoom <= 70}
                  onClick={() => setZoom(Math.max(70, zoom - 20))}
                >
                  <ZoomOut />
                </button>
                {zoom}%
                <button
                  type="button"
                  aria-label="Phóng to"
                  disabled={zoom >= 300}
                  onClick={() => setZoom(Math.min(300, zoom + 20))}
                >
                  <ZoomIn />
                </button>
              </>
            )}
          </div>
        )}
      </div>
      {view && (
        <div hidden={fold} className="gc-sheet" style={{ '--sheet': zoom + '%' } as React.CSSProperties}>
          {file.mime.startsWith('image/') ? (
            <img src={src} alt="Đề gốc" onLoad={onOpen} />
          ) : (
            <PDF src={src} key={src} onOpen={onOpen} />
          )}
        </div>
      )}
    </aside>
  );
}
export const displayAnswer = (q: Question, s?: string) =>
  q.type === 'tf' && s
    ? Array.from(s, (x) => (x === 'T' ? 'Đúng' : x === 'F' ? 'Sai' : '—')).join(' · ')
    : s?.replaceAll('|', ' hoặc ') || '—';
export function Review({
  t,
  a,
  teacher = false,
  only,
  showComment = true,
}: {
  t: Task;
  a: Attempt;
  teacher?: boolean;
  only?: number[];
  showComment?: boolean;
}) {
  return (
    <div className="gc-stack gc-review">
      {showComment && a.comment && <div className="gc-hint">Nhận xét của giáo viên · {a.comment}</div>}
      {t.questions.map(
        (q, i) =>
          (!only || only.includes(i)) && (
            <div className="gc-item gc-stack" key={i}>
              <strong className="pre">
                Câu {i + 1}
                {q.prompt === 'Theo đề gốc, câu ' + (i + 1) ? '' : ' · ' + q.prompt}
              </strong>
              {q.options.map(
                (o, k) =>
                  o && (
                    <span key={k}>
                      {(q.type === 'tf' ? 'abcd' : 'ABCD')[k]}. {o}
                    </span>
                  ),
              )}
              {q.type === 'file' && a.upload ? (
                <AttachmentLink id={a.upload} name={a.filename} />
              ) : (
                <div className="pre">
                  {teacher ? 'Bài làm' : 'Em trả lời'} · {displayAnswer(q, a.answers[i])}
                </div>
              )}
              {a.results?.[i] != null && (
                <strong className={a.results[i] ? 'gc-good' : 'gc-warn'}>
                  {a.results[i] ? 'Đúng' : 'Chưa đúng'} · {displayAnswer(q, q.answer)}
                </strong>
              )}
              {a.marks?.[i] != null && (
                <strong>
                  Giáo viên chấm · {a.marks[i]} / {weight(q)}
                </strong>
              )}
              {q.why && <p className="pre">{q.why}</p>}
            </div>
          ),
      )}
    </div>
  );
}
