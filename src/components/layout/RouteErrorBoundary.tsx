import React, { Component, useEffect, useRef, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, RefreshCw } from 'lucide-react';

export function RouteRecovery() {
  const title=useRef<HTMLHeadingElement>(null);
  useEffect(()=>{title.current?.focus({preventScroll:true});},[]);
  return <section className="ge-route-recovery" role="alert" aria-labelledby="ge-route-recovery-title">
    <h1 ref={title} id="ge-route-recovery-title" tabIndex={-1}>Chưa mở được trang học tập</h1>
    <p>Em kiểm tra kết nối rồi tải lại trang. Tiến độ và lượt ôn đã lưu trên trình duyệt vẫn được giữ.</p>
    <div>
      <button type="button" className="ge-button ge-button-primary" onClick={() => window.location.reload()}><RefreshCw size={16} aria-hidden="true"/>Tải lại trang</button>
      <Link to="/" className="ge-button ge-button-quiet"><ArrowLeft size={16} aria-hidden="true"/>Về trang chủ</Link>
    </div>
  </section>;
}

class PageErrorBoundary extends Component<{ children:ReactNode;resetKey:string },{failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError() { return {failed:true}; }
  componentDidUpdate(previous:Readonly<{children:ReactNode;resetKey:string}>) {
    if(this.state.failed&&previous.resetKey!==this.props.resetKey)this.setState({failed:false});
  }
  render() { return this.state.failed?<RouteRecovery/>:this.props.children; }
}

/** Retry failures on navigation while preserving healthy page state across query changes. */
export function RouteErrorBoundary({children}:{children:ReactNode}) {
  const location=useLocation();
  return <PageErrorBoundary resetKey={location.pathname+location.search}>{children}</PageErrorBoundary>;
}
