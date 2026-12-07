import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';
import { api } from '../lib/api';
import { useContent } from '../lib/content';
import { useSeo } from '../lib/useSeo';
import type { Article } from '../types';
import NotFound from './NotFound';

export default function ArticlePage() {
  const { slug } = useParams();
  const { articles, research, loading } = useContent();
  const [item, setItem] = useState<Article | null | undefined>(undefined);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const local = articles.find((a) => a.slug === slug);
    api<Article>(`/articles/${slug}`).then(setItem).catch(() => setItem(local ?? null));
  }, [slug, articles]);

  useSeo(item ? `${item.title} | Minashree Adhikari` : 'Insights | Minashree Adhikari', item?.excerpt);
  if (item === undefined || loading) return <div className="grid min-h-screen place-items-center text-mute">Loading…</div>;
  if (!item) return <NotFound />;
  const rel = research.find((r) => r.slug === item.relatedResearch);

  return (
    <main className="mx-auto max-w-2xl px-5 pb-24 pt-28 sm:px-8">
      <Link to="/#insights" className="inline-flex items-center gap-2 text-sm text-mute hover:text-fog"><ArrowLeft size={15} /> Back to insights</Link>
      <div className="mt-8 flex items-center gap-3 text-xs text-mute"><span className="chip">{item.category}</span><span className="inline-flex items-center gap-1.5"><Clock size={13} />{item.readingMinutes ?? 3} min read</span>{item.publishedAt && <span>{new Date(item.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>}</div>
      <h1 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">{item.title}</h1>
      {item.excerpt && <p className="mt-4 text-lg leading-8 text-mute">{item.excerpt}</p>}
      <div className="article mt-10">
        {item.content.map((b, i) => {
          if (b.type === 'h2') return <h2 key={i}>{b.text}</h2>;
          if (b.type === 'ul') return <ul key={i}>{b.items?.map((li, j) => <li key={j}>{li}</li>)}</ul>;
          if (b.type === 'quote') return <blockquote key={i} className="mb-5 border-l-2 border-lav pl-5 italic text-fog/85">{b.text}</blockquote>;
          return <p key={i}>{b.text}</p>;
        })}
      </div>
      {item.sourceNote && <p className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-mute">{item.sourceNote}</p>}
      {rel && <Link to={`/research/${rel.slug}`} className="card mt-8 block p-5 transition hover:border-lav/30"><p className="text-xs text-mute">Related study</p><p className="mt-1 font-semibold">{rel.title}</p></Link>}
    </main>
  );
}
