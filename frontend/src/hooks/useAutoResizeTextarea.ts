import { useLayoutEffect, useRef } from 'react';

export function useAutoResizeTextarea(value: string) {
  const ref = useRef<HTMLTextAreaElement | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto'; // reset to shrink if needed
    el.style.height = el.scrollHeight + 'px'; // grow to fit content
  }, [value]);

  return ref;
}
