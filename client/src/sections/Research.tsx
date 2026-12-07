import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useContent } from '../lib/content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

export default function Research() {
  const { research } = useContent();
  return (
    <section id="research" className="section">
      <SectionHeading comment="research & academic work" title="Reports and case studies" intro="Academic work presented as readable summaries, not downloadable documents." />
      {research.length === 0 ? <p className="text-mute">Research entries will appear here as they are added.</p> : (
        <div className="grid gap-5">
          {research.map((r) => (
            <Reveal key={r.slug}>
              <Link to={`/research/${r.slug}`} className="card group block p-6 transition hover:-translate-y-1 hover:border-lav/30 sm:p-8">
                <div className="flex flex-wrap gap-2"><span className="chip">{r.category}</span>{r.authorship && <span className="chip">{r.authorship} work</span>}{r.period && <span className="chip">{r.period}</span>}</div>
                <h3 className="mt-5 max-w-3xl font-display text-2xl leading-snug">{r.title}</h3>
                {r.summary && <p className="mt-3 max-w-3xl leading-7 text-mute">{r.summary}</p>}
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-lav">Read the study <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
