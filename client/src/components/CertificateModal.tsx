import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Certificate } from '../types';
import { assetUrl } from '../lib/api';

export default function CertificateModal({ cert, onClose }: { cert: Certificate; onClose: () => void }) {
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    btn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <motion.div className="fixed inset-0 z-[80] grid place-items-center bg-ink/90 p-4 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose} role="dialog" aria-modal="true" aria-label={cert.title}>
      <motion.div className="card relative max-h-[92vh] w-full max-w-3xl overflow-auto p-4 sm:p-6" initial={{ scale: 0.96, y: 12 }} animate={{ scale: 1, y: 0 }} onClick={(e) => e.stopPropagation()}>
        <button ref={btn} onClick={onClose} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close preview"><X size={16} /></button>
        <h3 className="mb-1 pr-10 font-display text-xl">{cert.title}</h3>
        <p className="mb-4 text-sm text-mute">{cert.issuer}{cert.issuedDate ? ` · ${cert.issuedDate}` : ''}</p>
        {cert.imageUrl && <img src={assetUrl(cert.imageUrl)} alt={`Scan of ${cert.title} from ${cert.issuer}`} className="mx-auto max-h-[68vh] w-auto rounded-xl" />}
      </motion.div>
    </motion.div>
  );
}
