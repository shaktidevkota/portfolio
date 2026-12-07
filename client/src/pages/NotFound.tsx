import { Link } from 'react-router-dom';
import { useSeo } from '../lib/useSeo';

export default function NotFound() {
  useSeo('Page not found | Minashree Adhikari');
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div><p className="font-mono text-sm text-lav">404</p><h1 className="mt-3 font-display text-4xl">Page not found</h1><Link to="/" className="btn-primary mt-8">Back to home</Link></div>
    </main>
  );
}
