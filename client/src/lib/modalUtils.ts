// Utility functions to handle modal scrollbar compensation

let scrollbarWidth: number | null = null;

// Calculate scrollbar width
export function getScrollbarWidth(): number {
  if (scrollbarWidth !== null) return scrollbarWidth;

  // Create temporary div to measure scrollbar width
  const outer = document.createElement('div');
  outer.style.visibility = 'hidden';
  outer.style.overflow = 'scroll';
  (outer.style as any).msOverflowStyle = 'scrollbar'; // IE fallback
  document.body.appendChild(outer);

  const inner = document.createElement('div');
  outer.appendChild(inner);

  scrollbarWidth = outer.offsetWidth - inner.offsetWidth;
  outer.parentNode?.removeChild(outer);

  return scrollbarWidth || 0;
}

// Lock body scroll and compensate for scrollbar width
export function lockBodyScroll(): void {
  const scrollWidth = getScrollbarWidth();
  document.documentElement.style.setProperty('--scrollbar-width', `${scrollWidth}px`);
  document.body.classList.add('modal-open');
}

// Unlock body scroll and remove compensation
export function unlockBodyScroll(): void {
  document.documentElement.style.setProperty('--scrollbar-width', '0px');
  document.body.classList.remove('modal-open');
}

// Hook for React components
export function useModalScrollLock() {
  return {
    lockScroll: lockBodyScroll,
    unlockScroll: unlockBodyScroll,
  };
}