export type G01SearchAction = { type: 'close' } | { type: 'move' | 'select'; index: number };

export function getG01SearchKeyAction(key: string, count: number, index: number, open: boolean): G01SearchAction | null {
  if (key === 'Escape') return open ? { type: 'close' } : null;
  if (count < 1) return null;
  const current = Math.max(0, Math.min(index, count - 1));
  if (key === 'ArrowDown') return { type: 'move', index: open ? (current + 1) % count : 0 };
  if (key === 'ArrowUp') return { type: 'move', index: open ? (current - 1 + count) % count : count - 1 };
  if (!open) return null;
  if (key === 'Home') return { type: 'move', index: 0 };
  if (key === 'End') return { type: 'move', index: count - 1 };
  if (key === 'Enter') return { type: 'select', index: current };
  return null;
}
