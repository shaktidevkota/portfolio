import Reveal from './Reveal';

export default function SectionHeading({ comment, title, intro }: { comment: string; title: string; intro?: string }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-3 font-mono text-sm text-lav/80">{`// ${comment}`}</p>
      <h2 className="font-display text-3xl leading-tight sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 leading-7 text-mute">{intro}</p>}
    </Reveal>
  );
}
