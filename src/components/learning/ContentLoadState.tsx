export function ContentLoadState({label,failed,onRetry,onBack,headingId='content-loading-heading'}:{label:string;failed:boolean;onRetry:()=>void;onBack?:()=>void;headingId?:string}) {
  return <section className="max-w-3xl mx-auto px-6 py-16" aria-busy={!failed} role={failed?'alert':'status'}>
    <h1 id={headingId} tabIndex={-1} className="text-2xl font-bold text-[var(--color-heading)]">{failed?'Chưa mở được nội dung.':label}</h1>
    <p className="my-4 text-base text-[var(--color-text)]">{failed?'Kiểm tra kết nối rồi thử lại. Dữ liệu đã lưu của bạn vẫn được giữ.':'Đang chuẩn bị bài học và câu hỏi của lớp này.'}</p>
    {failed&&<button type="button" className="ge-button ge-button-primary" onClick={onRetry}>Thử lại</button>}
    {onBack&&<button type="button" className="ge-button ge-button-quiet mt-4" onClick={onBack}>Quay lại nội dung đã mở</button>}
  </section>;
}
