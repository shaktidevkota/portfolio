import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

const links = [
  ['home', 'Home'], ['about', 'About'], ['education', 'Education'], ['experience', 'Experience'], ['skills', 'Skills'],
  ['certifications', 'Certifications'], ['research', 'Research'], ['insights', 'Insights'], ['contact', 'Contact'],
] as const;

export default function Navbar({ onHome }: { onHome: boolean }) {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!onHome) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [onHome]);

  const href = (id: string) => (id === 'home' ? '/' : `/#${id}`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-ink/75 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Primary">
        <Link to="/" className="font-display text-lg">Minashree<span className="text-lav">.</span></Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <Link to={href(id)} className={`relative rounded-full px-3 py-2 text-[13px] transition ${active === id && onHome ? 'text-fog' : 'text-mute hover:text-fog'}`}>
                {active === id && onHome && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]" />}
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Link to="/#contact" className="btn-primary hidden !px-5 !py-2 sm:inline-flex">Let's Connect</Link>
          <button className="grid h-10 w-10 place-items-center rounded-full border border-white/10 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-white/[0.06] bg-ink px-5 pb-5 lg:hidden">
          <ul className="grid grid-cols-2 gap-1 pt-3">
            {links.map(([id, label]) => (
              <li key={id}><Link onClick={() => setOpen(false)} to={href(id)} className="block rounded-xl px-3 py-3 text-sm text-fog/90 hover:bg-white/[0.05]">{label}</Link></li>
            ))}
          </ul>
          <Link onClick={() => setOpen(false)} to="/#contact" className="btn-primary mt-3 w-full">Let's Connect</Link>
        </div>
      )}
    </header>
  );
}
