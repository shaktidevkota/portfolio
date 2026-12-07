import { motion, useReducedMotion } from 'framer-motion';
import { useContent } from '../lib/content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

const order = ['Business & Operations', 'Communication & Collaboration', 'Research & Analytical', 'Digital & Technical'];

export default function Skills() {
  const { skills, profile } = useContent();
  const reduce = useReducedMotion();
  const groups = [...new Set(skills.map((s) => s.category))].sort((a, b) => (order.indexOf(a) + 99) % 99 - (order.indexOf(b) + 99) % 99);
  if (!groups.length) return null;
  return (
    <section id="skills" className="section">
      <SectionHeading comment="skills" title="What I bring to a team" intro="Drawn from my studies, internship work and training certificates." />
      <div className="grid gap-5 md:grid-cols-2">
        {groups.map((g, gi) => (
          <Reveal key={g} delay={gi * 0.05}>
            <div className="card h-full p-6">
              <h3 className="font-display text-lg">{g}</h3>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {skills.filter((s) => s.category === g).sort((a, b) => (a.order ?? 0) - (b.order ?? 0)).map((s) => (
                  <motion.span key={s.name} whileHover={reduce ? undefined : { y: -3 }} className="chip cursor-default text-sm transition hover:border-lav/50 hover:bg-lav/10">{s.name}</motion.span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-sm text-mute">
        {profile.languages.length > 0 && <p><span className="text-fog">Languages:</span> {profile.languages.join(', ')}</p>}
        {profile.interests.length > 0 && <p><span className="text-fog">Interests:</span> {profile.interests.join(', ')}</p>}
      </Reveal>
    </section>
  );
}
