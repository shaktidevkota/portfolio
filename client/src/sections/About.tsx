import { GraduationCap, Award, Briefcase, Compass } from 'lucide-react';
import { useContent } from '../lib/content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

const icons = [GraduationCap, Award, Briefcase, Compass];

export default function About() {
  const { profile } = useContent();
  return (
    <section id="about" className="section">
      <SectionHeading comment="about me" title="A business graduate who learns by doing" />
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal className="space-y-5 text-[1.05rem] leading-8 text-fog/85">
          {profile.about.map((p, i) => <p key={i}>{p}</p>)}
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {profile.highlights.map((h, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={h.label} delay={i * 0.06}>
                <div className="card flex items-start gap-4 p-5 transition hover:border-lav/30">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lav/10 text-lav"><Icon size={18} /></span>
                  <div><p className="text-xs text-mute">{h.label}</p><p className="mt-1 font-semibold">{h.value}</p></div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
