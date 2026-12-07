import { Briefcase, MapPin, CalendarDays } from 'lucide-react';
import { useContent } from '../lib/content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

export default function Experience() {
  const { profile } = useContent();
  return (
    <section id="experience" className="section">
      <SectionHeading comment="experience" title="First steps in a corporate team" />
      <div className="space-y-6">
        {profile.experience.map((x) => (
          <Reveal key={x.role + x.organization}>
            <article className="card overflow-hidden p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sky/10 text-sky"><Briefcase size={20} /></span>
                  <div>
                    <h3 className="font-display text-2xl">{x.role}</h3>
                    <p className="mt-1 text-fog/90">{x.organization}{x.department ? ` · ${x.department} department` : ''}</p>
                  </div>
                </div>
                {x.duration && <span className="chip">{x.duration}</span>}
              </div>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mute">
                {x.location && <span className="inline-flex items-center gap-2"><MapPin size={14} />{x.location}</span>}
                {x.period && <span className="inline-flex items-center gap-2"><CalendarDays size={14} />{x.period}</span>}
              </div>
              {x.summary && <p className="mt-5 leading-7 text-mute">{x.summary}</p>}
              <ul className="mt-6 grid gap-3 md:grid-cols-2">
                {x.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3 rounded-2xl bg-white/[0.03] p-4 text-sm leading-6 text-fog/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lav" />{r}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
