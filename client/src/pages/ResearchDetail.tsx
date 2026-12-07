import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { api } from '../lib/api';
import { useContent } from '../lib/content';
import { useSeo } from '../lib/useSeo';
import type { Research } from '../types';
import NotFound from './NotFound';

export default function ResearchDetail() {
  const { slug } = useParams();
  const { research, articles, loading } = useContent();
  const [item, setItem] = useState<Research | null | undefined>(undefined);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const local = research.find((r) => r.slug === slug);
    api<Research>(`/research/${slug}`).then(setItem).catch(() => setItem(local ?? null));
  }, [slug, research]);

  useSeo(item ? `${item.title} | Minashree Adhikari` : 'Research | Minashree Adhikari', item?.summary);
  if (item === undefined || loading) return <div className="grid min-h-screen place-items-center text-mute">Loading…</div>;
  if (!item) return <NotFound />;

  const related = articles.filter((a) => item.relatedArticles?.includes(a.slug));
  const max = item.chart?.max || 5;

  return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:px-8">
      <Link to="/#research" className="inline-flex items-center gap-2 text-sm text-mute hover:text-fog"><ArrowLeft size={15} /> Back to research</Link>
      <div className="mt-8 flex flex-wrap gap-2"><span className="chip">{item.category}</span>{item.authorship && <span className="chip">{item.authorship} work</span>}{item.period && <span className="chip">{item.period}</span>}</div>
      <h1 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">{item.title}</h1>
      {item.summary && <p className="mt-5 text-lg leading-8 text-mute">{item.summary}</p>}
      <p className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-mute">This is a summary written for the web. It is a student internship report, not a formally published paper.</p>

      <div className="article mt-10">
        {item.sections.map((s) => (
          <section key={s.heading}>
            {s.heading && <h2>{s.heading}</h2>}
            {s.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
            {s.bullets && <ul>{s.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>}
            {s.heading === 'Key findings' && item.chart && item.chart.items.length > 0 && (
              <figure className="card mb-6 p-6" aria-label={item.chart.title}>
                <figcaption className="mb-5 font-display text-lg">{item.chart.title}</figcaption>
                <div className="space-y-4">
                  {item.chart.items.map((c) => (
                    <div key={c.label}>
                      <div className="mb-1.5 flex justify-between text-sm"><span>{c.label}</span><span className="font-mono text-lav">{c.value} / {max}</span></div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.07]" role="img" aria-label={`${c.label}: ${c.value} out of ${max}`}>
                        <div className="h-full rounded-full bg-gradient-to-r from-lav to-sky" style={{ width: `${(c.value / max) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                {item.chart.note && <p className="mt-5 text-xs leading-5 text-mute">{item.chart.note}</p>}
              </figure>
            )}
          </section>
        ))}
      </div>

      {item.skills && item.skills.length > 0 && (
        <div className="mt-10"><h2 className="font-display text-2xl">Skills demonstrated</h2><div className="mt-4 flex flex-wrap gap-2">{item.skills.map((s) => <span key={s} className="chip">{s}</span>)}</div></div>
      )}
      {related.length > 0 && (
        <div className="mt-12"><h2 className="font-display text-2xl">Related articles</h2>
          <div className="mt-4 grid gap-3">{related.map((a) => <Link key={a.slug} to={`/insights/${a.slug}`} className="card p-5 transition hover:border-lav/30"><p className="font-semibold">{a.title}</p><p className="mt-1 text-sm text-mute">{a.excerpt}</p></Link>)}</div></div>
      )}
    </main>
  );
}
