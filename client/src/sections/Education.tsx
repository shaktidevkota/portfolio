import { GraduationCap, BookOpen, School } from 'lucide-react';
import { useContent } from '../lib/content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

const icons = [GraduationCap, BookOpen, School];

export default function Education() {
  const { profile } = useContent();
  return (
    <section id="education" className="section">
      <SectionHeading comment="education" title="Academic path" />
      <ol className="relative ml-4 space-y-8 border-l border-lav/25 pl-8 sm:ml-6">
        {profile.education.map((e, i) => {
          const Icon = icons[i % icons.length];
          return (
            <li key={e.degree} className="relative">
              <span className="absolute -left-[3.25rem] top-1 grid h-10 w-10 place-items-center rounded-full border border-lav/30 bg-ink text-lav"><Icon size={17} /></span>
              <Reveal>
                <div className="card p-6 transition hover:border-lav/30">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl">{e.degree}</h3>
                    {e.period && <span className="chip">{e.period}</span>}
                  </div>
                  <p className="mt-2 text-fog/90">{e.institution}{e.college ? `, ${e.college}` : ''}{e.track ? ` · ${e.track}` : ''}</p>
                  {e.place && <p className="text-sm text-mute">{e.place}</p>}
                  {e.grade && <p className="mt-3 inline-block rounded-full bg-sky/10 px-3 py-1 text-sm font-semibold text-sky">{e.grade}</p>}
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
