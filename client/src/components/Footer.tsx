import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10 text-center text-sm text-mute">
      <p className="font-mono text-xs text-lav/70">{'// Turning ideas into opportunities'}</p>
      <p className="mt-3">© {new Date().getFullYear()} Minashree Adhikari</p>
      <Link to="/admin" className="mt-2 inline-block text-xs text-mute/50 hover:text-mute">Admin</Link>
    </footer>
  );
}
