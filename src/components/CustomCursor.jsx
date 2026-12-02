import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursor = useRef(null);
  useEffect(() => {
    const media = matchMedia('(hover: hover) and (pointer: fine)');
    const dot = cursor.current;
    const hide = () => { dot.classList.remove('visible'); document.documentElement.classList.remove('custom-cursor-active'); };
    function move(e) {
      const target = e.target instanceof Element ? e.target : null;
      // Keep native cursors for editing text, embedded players and PDF viewers.
      if (!media.matches || e.pointerType !== 'mouse' || !target || target.closest('input, textarea, select, [contenteditable], audio, video, iframe, embed, object')) { hide(); return; }
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      dot.classList.toggle('hovered', Boolean(target.closest('a, button, [role="button"]')));
      dot.classList.add('visible');
      document.documentElement.classList.add('custom-cursor-active');
    }
    document.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    document.addEventListener('visibilitychange', hide);
    media.addEventListener('change', hide);
    return () => {
      hide();
      document.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      document.removeEventListener('visibilitychange', hide);
      media.removeEventListener('change', hide);
    };
  }, []);
  return <div className="custom-cursor" ref={cursor} aria-hidden="true"/>;
}
