import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { useContent } from '../lib/content';

const line = 'const ambition = "Growth";';

export default function Hero() {
  const { profile } = useContent();
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(reduce ? line : '');

  useEffect(() => {
    if (reduce) return;
    let i = 0;
    const t = setInterval(() => { i += 1; setTyped(line.slice(0, i)); if (i >= line.length) clearInterval(t); }, 70);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-lav/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sky/10 blur-3xl" />
      <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="font-mono text-sm tracking-widest text-lav">{profile.label || "HELLO, I'M"}</p>
          <h1 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">{profile.name}</h1>
          <p className="mt-5 text-lg font-semibold text-sky">{profile.designation}</p>
          <p className="mt-5 max-w-xl text-lg leading-8 text-mute">{profile.intro}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.06] px-4 py-2 text-sm text-emerald-100/90">
            <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300/70 motion-reduce:animate-none" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" /></span>
            {profile.availability}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/#about" className="btn-primary">Explore My Journey <ArrowDown size={16} /></Link>
            <Link to="/#contact" className="btn-ghost">Let's Connect</Link>
          </div>
          <div className="mt-10 hidden max-w-sm rounded-2xl border border-white/10 bg-slate2/80 p-4 font-mono text-xs sm:block" aria-hidden="true">
            <div className="mb-3 flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose/70" /><i className="h-2.5 w-2.5 rounded-full bg-lav/70" /><i className="h-2.5 w-2.5 rounded-full bg-sky/70" /></div>
            <p className="text-mute">minashree@portfolio:~$</p>
            <p className="mt-1 text-fog">{typed}<span className="caret" /></p>
          </div>
        </div>

        <motion.div className="relative mx-auto w-full max-w-md" initial={reduce ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <div className="absolute -inset-3 rounded-[2.2rem] bg-gradient-to-br from-lav/40 via-sky/20 to-rose/30 blur-xl" aria-hidden="true" />
          <div className="group relative rounded-[2rem] bg-gradient-to-br from-lav/60 via-white/10 to-sky/50 p-[1.5px]">
            <div className="overflow-hidden rounded-[calc(2rem-1.5px)] bg-ink">
              <img src="/images/minashree.jpg" alt="Portrait of Minashree Adhikari in a navy saree" width={562} height={645} className="aspect-[4/5] w-full origin-[50%_72%] scale-[1.22] object-cover object-top transition duration-700 group-hover:scale-[1.27]" />
            </div>
          </div>
          <span className="drift absolute -right-3 top-8 hidden rounded-full border border-white/10 bg-slate2/90 px-3 py-1.5 font-mono text-[11px] text-lav sm:block">{'// Turning ideas into opportunities'}</span>
          <Sparkles className="drift absolute -left-4 bottom-16 text-rose/80" size={22} aria-hidden="true" />
          <span className="absolute -bottom-4 left-6 rounded-full border border-white/10 bg-slate2/90 px-4 py-2 text-xs text-fog/90">BBM · CGPA 3.70</span>
        </motion.div>
      </div>
    </section>
  );
}
