import { Route, Routes, useLocation } from 'react-router-dom';
import { ContentProvider } from './lib/content';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import Home from './pages/Home';
import ResearchDetail from './pages/ResearchDetail';
import ArticlePage from './pages/ArticlePage';
import Admin from './pages/Admin';
import NotFound from './pages/NotFound';

export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');
  return (
    <ContentProvider>
      <Loader />
      <Cursor />
      {!isAdmin && <Navbar onHome={pathname === '/'} />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/research/:slug" element={<ResearchDetail />} />
        <Route path="/insights/:slug" element={<ArticlePage />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!isAdmin && <Footer />}
    </ContentProvider>
  );
}
