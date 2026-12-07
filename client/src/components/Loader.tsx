import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function Loader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => !reduce && !sessionStorage.getItem('seen'));
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => { setShow(false); try { sessionStorage.setItem('seen', '1'); } catch { /* storage unavailable */ } }, 1300);
    return () => clearTimeout(t);
  }, [show]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 z-[100] grid place-items-center bg-ink" exit={{ opacity: 0 }} transition={{ duration: 0.4 }} aria-hidden="true">
          <p className="caret font-mono text-sm text-lav">minashree@portfolio:~$ loading</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
