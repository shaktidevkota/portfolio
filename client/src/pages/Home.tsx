import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Education from '../sections/Education';
import Experience from '../sections/Experience';
import Skills from '../sections/Skills';
import Certifications from '../sections/Certifications';
import Research from '../sections/Research';
import Insights from '../sections/Insights';
import Contact from '../sections/Contact';
import { useSeo } from '../lib/useSeo';

export default function Home() {
  const { hash } = useLocation();
  useSeo('Minashree Adhikari | BBM Graduate · Business Development & Management', 'Portfolio of Minashree Adhikari, a Bachelor of Business Management graduate from Tribhuvan University, open to full-time opportunities.');
  useEffect(() => {
    if (!hash) { window.scrollTo({ top: 0 }); return; }
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60);
    return () => clearTimeout(t);
  }, [hash]);
  return <><Hero /><About /><Education /><Experience /><Skills /><Certifications /><Research /><Insights /><Contact /></>;
}
