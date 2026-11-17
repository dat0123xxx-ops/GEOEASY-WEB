import type { ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';

export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer">{children}<ExternalLink size={13} aria-hidden="true"/><span className="sr-only"> (mở trong thẻ mới)</span></a>;
}
