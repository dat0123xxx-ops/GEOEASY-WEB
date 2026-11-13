import React from 'react';
import { CheckCircle2, X } from 'lucide-react';

export function FeedbackNotice({ id, message, containerRef, onDismiss, onPause, onResume }: {
  id: number;
  message: string;
  containerRef?: React.Ref<HTMLDivElement>;
  onDismiss: () => void;
  onPause: (reason: 'pointer' | 'focus') => void;
  onResume: (reason: 'pointer' | 'focus') => void;
}) {
  return <div ref={containerRef} className="ge-toast"
    onPointerEnter={() => onPause('pointer')} onPointerLeave={() => onResume('pointer')}
    onFocusCapture={() => onPause('focus')}
    onBlurCapture={event => {
      if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) onResume('focus');
    }}>
    <CheckCircle2 size={19} aria-hidden="true"/>
    <span key={id}>{message}</span>
    <button type="button" className="ge-icon-button" onClick={onDismiss} aria-label="Đóng thông báo"><X size={16} aria-hidden="true"/></button>
  </div>;
}
