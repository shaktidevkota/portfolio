import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Phone, MapPin, Linkedin, Send } from 'lucide-react';
import { useContent } from '../lib/content';
import { api, ApiError } from '../lib/api';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(80),
  email: z.string().trim().email('Please enter a valid email'),
  subject: z.string().trim().min(3, 'Please add a subject').max(120),
  message: z.string().trim().min(10, 'Message should be at least 10 characters').max(3000),
  website: z.string().max(0).optional(),
});
type Form = z.infer<typeof schema>;

export default function Contact() {
  const { profile } = useContent();
  const c = profile.contact;
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const { register, handleSubmit, reset, getValues, formState: { errors, isSubmitting } } = useForm<Form>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: Form) => {
    setStatus(null);
    try {
      await api('/contact', { method: 'POST', body: data });
      setStatus({ kind: 'ok', text: 'Thank you, your message has been received.' });
      reset();
    } catch (e) {
      setStatus({ kind: 'err', text: e instanceof ApiError && e.status !== 0 && e.status < 500 ? e.message : 'The message service is unavailable right now. Please use the email button instead.' });
    }
  };

  const mailto = () => {
    const v = getValues();
    return `mailto:${c.email}?subject=${encodeURIComponent(v.subject || 'Hello from your portfolio')}&body=${encodeURIComponent(`${v.message || ''}\n\n${v.name || ''}`)}`;
  };

  return (
    <section id="contact" className="section">
      <SectionHeading comment="contact" title="Let's talk about opportunities" intro="I'm open to full-time roles in business development, management and operations." />
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="space-y-4">
          {c.email && <a href={`mailto:${c.email}`} className="card flex items-center gap-4 p-5 transition hover:border-lav/30"><Mail className="text-lav" size={20} /><span>Email me</span></a>}
          {c.phone && <a href={`tel:+977${c.phone}`} className="card flex items-center gap-4 p-5 transition hover:border-lav/30"><Phone className="text-sky" size={20} /><span>Call me</span></a>}
          {c.linkedin && <a href={c.linkedin} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-4 p-5 transition hover:border-lav/30"><Linkedin className="text-rose" size={20} /><span>LinkedIn</span></a>}
          {c.location && <div className="card flex items-center gap-4 p-5"><MapPin className="text-mute" size={20} /><span className="text-sm text-fog/85">{c.location}</span></div>}
        </Reveal>
        <Reveal>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="card space-y-4 p-6 sm:p-8" aria-label="Contact form">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label htmlFor="name" className="mb-2 block text-sm text-mute">Name</label><input id="name" className="field" autoComplete="name" {...register('name')} />{errors.name && <p className="mt-1 text-xs text-rose">{errors.name.message}</p>}</div>
              <div><label htmlFor="email" className="mb-2 block text-sm text-mute">Email</label><input id="email" type="email" className="field" autoComplete="email" {...register('email')} />{errors.email && <p className="mt-1 text-xs text-rose">{errors.email.message}</p>}</div>
            </div>
            <div><label htmlFor="subject" className="mb-2 block text-sm text-mute">Subject</label><input id="subject" className="field" {...register('subject')} />{errors.subject && <p className="mt-1 text-xs text-rose">{errors.subject.message}</p>}</div>
            <div><label htmlFor="message" className="mb-2 block text-sm text-mute">Message</label><textarea id="message" rows={5} className="field resize-y" {...register('message')} />{errors.message && <p className="mt-1 text-xs text-rose">{errors.message.message}</p>}</div>
            <div className="absolute -left-[9999px]" aria-hidden="true"><label>Leave empty<input tabIndex={-1} autoComplete="off" {...register('website')} /></label></div>
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" disabled={isSubmitting} className="btn-primary disabled:opacity-60"><Send size={15} />{isSubmitting ? 'Sending…' : 'Send message'}</button>
              {status && <p role="status" className={`text-sm ${status.kind === 'ok' ? 'text-emerald-300' : 'text-rose'}`}>{status.text}</p>}
            </div>
            {status?.kind === 'err' && c.email && <a href={mailto()} className="inline-block text-sm text-lav underline underline-offset-4">Open in my email app instead</a>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
