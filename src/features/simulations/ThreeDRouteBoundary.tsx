import React, { Component, Suspense, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Box, RefreshCw } from 'lucide-react';
import './threeDLibrary.css';

export type ThreeDPageKind = 'library' | 'model' | 'globe';
const pageName: Record<ThreeDPageKind, string> = { library: 'thư viện 3D', model: 'mô hình Trái Đất', globe: 'địa cầu 3D' };
export function ThreeDPageStatus({ kind, failed = false }: { kind: ThreeDPageKind; failed?: boolean }) {
  return <section className="ge-3d-page-status" aria-labelledby="three-d-status-title" aria-busy={!failed} role={failed ? 'alert' : 'status'}>
    <Box size={32} aria-hidden="true"/><h1 id="three-d-status-title">{failed ? 'Chưa mở được' : 'Đang mở'} {pageName[kind]}…</h1>
    <p>{failed ? 'Em kiểm tra kết nối rồi thử tải lại trang. Các bài học vẫn có thể mở từ chương trình.' : 'Chờ một chút để chuẩn bị không gian quan sát. Khi mở xong, em đọc quy ước trước khi thực hành.'}</p>
    <div>{failed && <button type="button" className="ge-button ge-button-primary" onClick={() => window.location.reload()}><RefreshCw size={16} aria-hidden="true"/>Tải lại trang</button>}
      <Link className="ge-button ge-button-quiet" to={kind === 'library' ? '/cap-hoc/thcs' : '/thu-vien-3d'}><ArrowLeft size={16} aria-hidden="true"/>{kind === 'library' ? 'Mở chương trình học' : 'Về thư viện 3D'}</Link></div>
  </section>;
}
interface BoundaryProps { kind: ThreeDPageKind; resetKey: string; children: ReactNode; }
class ThreeDErrorBoundary extends Component<BoundaryProps, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidUpdate(previous: BoundaryProps) {
    if (this.state.failed && previous.resetKey !== this.props.resetKey) this.setState({ failed: false });
  }
  render() { return this.state.failed ? <ThreeDPageStatus kind={this.props.kind} failed/> : this.props.children; }
}
export function ThreeDRouteBoundary({ kind, children }: { kind: ThreeDPageKind; children: ReactNode }) {
  const location = useLocation();
  return <ThreeDErrorBoundary kind={kind} resetKey={location.pathname + location.search}>
    <Suspense fallback={<ThreeDPageStatus kind={kind}/>}>{children}</Suspense>
  </ThreeDErrorBoundary>;
}
