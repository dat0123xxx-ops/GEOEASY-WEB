import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

export function scrollToWork(id = 'gc-work') {
  requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
}
export function useLeaveWarning(dirty: boolean, message: string) {
  useEffect(() => {
    if (!dirty) return;
    function before(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = true;
    }
    function clicked(e: Event) {
      if (
        e.defaultPrevented ||
        (e instanceof MouseEvent && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) ||
        !(e.target instanceof Element)
      )
        return;
      const link = e.target.closest('a[href], [data-exit-class]');
      if (
        !link ||
        (e.type === 'change') !== link instanceof HTMLSelectElement ||
        link.hasAttribute('download') ||
        link.getAttribute('target') === '_blank' ||
        link.getAttribute('href')?.startsWith('#')
      )
        return;
      if (!confirm(message)) {
        e.preventDefault();
        e.stopPropagation();
        if (link instanceof HTMLSelectElement) link.value = link.dataset.previous || '';
      }
    }
    window.addEventListener('beforeunload', before);
    document.addEventListener('click', clicked, true);
    document.addEventListener('change', clicked, true);
    return () => {
      window.removeEventListener('beforeunload', before);
      document.removeEventListener('click', clicked, true);
      document.removeEventListener('change', clicked, true);
    };
  }, [dirty, message]);
}
export function Modal({ title, children, close }: { title: string; children: ReactNode; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = ref.current!;
    node.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      node.close();
      document.body.style.overflow = old;
    };
  }, []);
  return (
    <dialog
      aria-labelledby="gc-dialog-title"
      ref={ref}
      className="gc-panel gc-dialog"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <div className="gc-stack">
        <div className="gc-line spread">
          <h2 id="gc-dialog-title">{title}</h2>
          <button type="button" className="bare" aria-label="Đóng hộp thoại" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
