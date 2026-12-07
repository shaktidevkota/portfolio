import { useEffect, useRef } from 'react';

/** A soft glow that trails the pointer. Disabled on touch devices and for reduced-motion users. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = ref.current;
    if (!fine || reduce || !el) return;
    el.style.opacity = '1';
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; };
    const loop = () => { cx += (x - cx) * 0.16; cy += (y - cy) * 0.16; el.style.transform = `translate(${cx - 14}px, ${cy - 14}px)`; raf = requestAnimationFrame(loop); };
    window.addEventListener('pointermove', move);
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[90] h-7 w-7 rounded-full border border-lav/60 opacity-0 mix-blend-screen" />;
}
