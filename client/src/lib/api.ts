const BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') || '/api';

export const apiOrigin = (() => {
  try { return BASE.startsWith('http') ? new URL(BASE).origin : ''; } catch { return ''; }
})();

/** Uploaded images live on the API server; bundled images live on the client. */
export const assetUrl = (p?: string) => (p && p.startsWith('/uploads') ? apiOrigin + p : p || '');

export class ApiError extends Error {
  constructor(message: string, public status: number, public details?: { field: string; message: string }[]) { super(message); }
}

export async function api<T>(path: string, opts: { method?: string; body?: unknown; token?: string | null; form?: FormData } = {}): Promise<T> {
  const headers: Record<string, string> = {};
  if (opts.body) headers['Content-Type'] = 'application/json';
  if (opts.token) headers.Authorization = `Bearer ${opts.token}`;
  const res = await fetch(BASE + path, {
    method: opts.method || 'GET',
    headers,
    body: opts.form ?? (opts.body ? JSON.stringify(opts.body) : undefined),
  });
  const text = await res.text();
  let data: unknown = null;
  try { data = text ? JSON.parse(text) : null; } catch { /* non-JSON response */ }
  if (!res.ok || (data === null && text)) {
    const d = (data || {}) as { error?: string; details?: { field: string; message: string }[] };
    throw new ApiError(d.error || `Request failed (${res.status})`, res.status, d.details);
  }
  return data as T;
}
