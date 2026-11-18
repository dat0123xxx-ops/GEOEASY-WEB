import React, { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

/** Native modal keeps background controls inert and supplies the keyboard focus loop. */
export function ModalDialog({title,onDismiss,children}:{title:string;onDismiss:()=>void;children:ReactNode}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const titleId=useId();
  useEffect(()=>{
    const element=dialog.current!;
    const trigger=document.activeElement;
    element.showModal();
    return ()=>{
      element.close();
      if(trigger instanceof HTMLElement&&trigger.isConnected&&trigger.getClientRects().length&&!trigger.closest('[hidden], [inert]')&&!trigger.matches(':disabled'))trigger.focus({preventScroll:true});
    };
  },[]);
  return <dialog ref={dialog} className="ge-modal-dialog" aria-labelledby={titleId} onCancel={event=>{event.preventDefault();onDismiss();}}>
    <div className="ge-modal-heading"><h2 id={titleId}>{title}</h2>
      <button type="button" className="ge-icon-button" autoFocus onClick={onDismiss} aria-label={`Đóng ${title.toLocaleLowerCase('vi')}`}><X size={20} aria-hidden="true"/></button>
    </div>
    {children}
  </dialog>;
}
