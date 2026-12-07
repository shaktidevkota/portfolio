import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { useContent } from '../lib/content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

export default function Insights() {
  const { articles } = useContent();
  return (
    <section id="insights" className="section">
      <SectionHeading comment="insights & journal" title="Reflections from the work" intro="Short articles on what I learned, written from my internship and studies." />
      {articles.length === 0 ? <p className="text-mute">Articles will appear here as they are published.</p> : (
        <div className="grid gap-5 md:grid-cols-2">
          {articles.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.05}>
              <Link to={`/insights/${a.slug}`} className="card group flex h-full flex-col p-7 transition hover:-translate-y-1 hover:border-lav/30">
                <div className="flex items-center justify-between text-xs text-mute">
                  <span className="chip">{a.category}</span>
                  <span className="inline-flex items-center gap-1.5">{a.publishedAt && <span>{new Date(a.publishedAt).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })} ·</span>}<Clock size={13} />{a.readingMinutes ?? 3} min</span>
                </div>
                <h3 className="mt-5 font-display text-2xl leading-snug">{a.title}</h3>
                <p className="mt-3 flex-1 leading-7 text-mute">{a.excerpt}</p>
                <span className="mt-6 text-sm font-semibold text-lav">Read Article</span>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
