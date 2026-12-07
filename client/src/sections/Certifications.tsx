import { useState } from 'react';
import { Eye } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { useContent } from '../lib/content';
import { assetUrl } from '../lib/api';
import type { Certificate } from '../types';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import CertificateModal from '../components/CertificateModal';

export default function Certifications() {
  const { certificates } = useContent();
  const [open, setOpen] = useState<Certificate | null>(null);
  return (
    <section id="certifications" className="section">
      <SectionHeading comment="certifications" title="Certificates & recognition" intro="Each card opens the original document." />
      {certificates.length === 0 ? <p className="text-mute">Certificates will appear here as they are added.</p> : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.05}>
              <article className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:border-lav/30">
                {c.imageUrl && (
                  <button onClick={() => setOpen(c)} className="relative block aspect-[16/10] overflow-hidden bg-slate2" aria-label={`Preview ${c.title}`}>
                    <img src={assetUrl(c.imageUrl)} alt="" loading="lazy" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                    <span className="absolute inset-0 grid place-items-center bg-ink/60 opacity-0 transition group-hover:opacity-100"><span className="btn-ghost !py-2"><Eye size={15} /> Preview</span></span>
                  </button>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2"><span className="chip">{c.category || 'Certificate'}</span>{c.issuedDate && <span className="text-xs text-mute">{c.issuedDate}</span>}</div>
                  <h3 className="mt-4 font-display text-lg leading-snug">{c.title}</h3>
                  <p className="mt-1 text-sm text-sky">{c.issuer}</p>
                  {c.description && <p className="mt-3 text-sm leading-6 text-mute">{c.description}</p>}
                  {c.skills && c.skills.length > 0 && <div className="mt-auto flex flex-wrap gap-2 pt-4">{c.skills.map((s) => <span key={s} className="chip">{s}</span>)}</div>}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
      <AnimatePresence>{open && <CertificateModal cert={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
