import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, ApiError } from '../lib/api';
import { useSeo } from '../lib/useSeo';

type Tab = 'profile' | 'certificates' | 'research' | 'articles' | 'skills' | 'messages';
const tabs: Tab[] = ['profile', 'certificates', 'research', 'articles', 'skills', 'messages'];
type Doc = Record<string, unknown> & { _id?: string };

const templates: Record<string, Doc> = {
  certificates: { title: '', issuer: '', category: 'Certificate', issuedDate: '', description: '', skills: [], imageUrl: '', order: 0, published: true },
  research: { slug: 'my-study', title: '', category: 'Business & Management Research', authorship: 'Individual', summary: '', sections: [{ heading: 'Background', paragraphs: [''] }], skills: [], published: true },
  articles: { slug: 'my-article', title: '', excerpt: '', category: 'Business & Management', content: [{ type: 'p', text: '' }], readingMinutes: 3, published: true },
  skills: { name: '', category: 'Business & Operations', order: 0 },
};

export default function Admin() {
  useSeo('Admin | Minashree Adhikari');
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem('admin-token'));
  const [tab, setTab] = useState<Tab>('profile');
  const [items, setItems] = useState<Doc[]>([]);
  const [editing, setEditing] = useState<string>('');
  const [editId, setEditId] = useState<string | null | undefined>(undefined);
  const [msg, setMsg] = useState('');
  const [login, setLogin] = useState({ email: '', password: '' });

  const flash = (m: string) => { setMsg(m); setTimeout(() => setMsg(''), 4000); };
  const fail = (e: unknown) => {
    if (e instanceof ApiError && e.status === 401) { sessionStorage.removeItem('admin-token'); setToken(null); }
    flash(e instanceof Error ? e.message : 'Something went wrong');
  };

  const load = async (t: Tab, tk = token) => {
    try {
      if (t === 'profile') { const p = await api<Doc>('/admin/profile', { token: tk }); setItems(p ? [p] : []); }
      else setItems(await api<Doc[]>(`/admin/${t}`, { token: tk }));
      setEditId(undefined);
    } catch (e) { fail(e); }
  };
  useEffect(() => { if (token) load(tab); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [tab, token]);

  const doLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const r = await api<{ token: string }>('/auth/login', { method: 'POST', body: login });
      sessionStorage.setItem('admin-token', r.token); setToken(r.token);
    } catch (err) { fail(err); }
  };

  const startEdit = (d: Doc | null) => {
    const base = d ?? templates[tab] ?? {};
    setEditId(d?._id ?? null);
    const { _id, __v, createdAt, updatedAt, ...rest } = base as Doc & { __v?: unknown; createdAt?: unknown; updatedAt?: unknown };
    void _id; void __v; void createdAt; void updatedAt;
    setEditing(JSON.stringify(rest, null, 2));
  };

  const save = async () => {
    let body: unknown;
    try { body = JSON.parse(editing); } catch { return flash('That is not valid JSON. Check commas and quotes.'); }
    try {
      if (tab === 'profile') await api('/admin/profile', { method: 'PUT', body, token });
      else if (editId) await api(`/admin/${tab}/${editId}`, { method: 'PUT', body, token });
      else await api(`/admin/${tab}`, { method: 'POST', body, token });
      flash('Saved'); load(tab);
    } catch (e) { fail(e); }
  };
  const del = async (id?: string) => {
    if (!id || !window.confirm('Delete this item permanently?')) return;
    try { await api(`/admin/${tab}/${id}`, { method: 'DELETE', token }); flash('Deleted'); load(tab); } catch (e) { fail(e); }
  };
  const upload = async (file?: File) => {
    if (!file) return;
    const form = new FormData(); form.append('image', file);
    try { const r = await api<{ url: string }>('/admin/upload', { method: 'POST', form, token }); await navigator.clipboard?.writeText(r.url).catch(() => undefined); flash(`Uploaded. Use "${r.url}" as imageUrl (copied to clipboard).`); } catch (e) { fail(e); }
  };

  if (!token) {
    return (
      <main className="grid min-h-screen place-items-center px-5">
        <form onSubmit={doLogin} className="card w-full max-w-sm space-y-4 p-8">
          <h1 className="font-display text-2xl">Admin sign in</h1>
          <div><label htmlFor="ae" className="mb-2 block text-sm text-mute">Email</label><input id="ae" type="email" className="field" value={login.email} onChange={(e) => setLogin({ ...login, email: e.target.value })} required /></div>
          <div><label htmlFor="ap" className="mb-2 block text-sm text-mute">Password</label><input id="ap" type="password" className="field" value={login.password} onChange={(e) => setLogin({ ...login, password: e.target.value })} required /></div>
          <button className="btn-primary w-full">Sign in</button>
          {msg && <p role="alert" className="text-sm text-rose">{msg}</p>}
          <Link to="/" className="block text-center text-sm text-mute hover:text-fog">Back to site</Link>
        </form>
      </main>
    );
  }

  const label = (d: Doc) => String(d.title || d.name || d.subject || d.email || 'Item');
  return (
    <main className="mx-auto max-w-5xl px-5 pb-20 pt-24 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl">Content manager</h1>
        <div className="flex gap-3"><Link to="/" className="btn-ghost !py-2">View site</Link><button className="btn-ghost !py-2" onClick={() => { sessionStorage.removeItem('admin-token'); setToken(null); }}>Sign out</button></div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2" role="tablist">{tabs.map((t) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`chip capitalize ${tab === t ? '!border-lav !bg-lav/15' : ''}`}>{t}</button>)}</div>
      {msg && <p role="status" className="mt-4 rounded-xl bg-white/[0.05] p-3 text-sm">{msg}</p>}

      {tab === 'messages' ? (
        <div className="mt-6 space-y-3">{items.length === 0 && <p className="text-mute">No messages yet.</p>}{items.map((m) => <div key={String(m._id)} className="card p-5"><p className="font-semibold">{String(m.subject)}</p><p className="text-sm text-mute">{String(m.name)} · {String(m.email)} · {new Date(String(m.createdAt)).toLocaleString()}</p><p className="mt-3 whitespace-pre-wrap text-sm">{String(m.message)}</p></div>)}</div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-2">
            {tab !== 'profile' && <button className="btn-primary w-full !py-2" onClick={() => startEdit(null)}>+ New {tab.replace(/s$/, '')}</button>}
            {items.map((d) => (
              <div key={String(d._id)} className="card flex items-center justify-between gap-2 p-3">
                <button className="flex-1 truncate text-left text-sm hover:text-lav" onClick={() => startEdit(d)}>{label(d)}</button>
                {tab !== 'profile' && <button className="text-xs text-rose" onClick={() => del(d._id)}>Delete</button>}
              </div>
            ))}
            {tab === 'certificates' && <label className="btn-ghost mt-3 w-full cursor-pointer !py-2 text-xs">Upload certificate image<input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} /></label>}
          </div>
          <div>
            {editId === undefined ? <p className="text-mute">Select an item to edit, or create a new one. Content is edited as JSON; fields match the structure of the existing entries.</p> : (
              <>
                <label htmlFor="json" className="sr-only">Item JSON</label>
                <textarea id="json" value={editing} onChange={(e) => setEditing(e.target.value)} spellCheck={false} className="field h-[28rem] font-mono text-xs leading-5" />
                <button className="btn-primary mt-3" onClick={save}>Save changes</button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
