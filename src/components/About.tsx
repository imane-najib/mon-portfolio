import { Code2, GraduationCap, Lightbulb, Target } from 'lucide-react';
import { FaQuoteLeft } from 'react-icons/fa6';
import { about } from '../data/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { SpotlightCard } from './ui/SpotlightCard';

const ABOUT_ICONS = {
  code: Code2,
  graduation: GraduationCap,
  lightbulb: Lightbulb,
  target: Target,
} as const;

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section">
      <div className="wrap">
        <SectionHeading
          titleId="about-heading"
          index="01"
          eyebrow="About me"
          title={
            <>
              Curious by nature. <span className="gradient-text">Rigorous by design.</span>
            </>
          }
          description="A solid engineering foundation, a practical mindset and a real appetite for learning — here is the person behind the code."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col lg:col-span-5">
            <Reveal className="space-y-5">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-[0.97rem] leading-[1.8] text-secondary">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.12} className="mt-8">
              <figure className="relative overflow-hidden rounded-2xl border border-border bg-[var(--surface)] p-5 backdrop-blur-xl sm:p-6">
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[var(--accent)] opacity-[0.13] blur-3xl"
                  aria-hidden="true"
                />
                <FaQuoteLeft
                  size={18}
                  className="text-[var(--highlight)] opacity-80"
                  aria-hidden="true"
                />
                <blockquote className="mt-3.5 font-display text-[1.02rem] font-medium leading-relaxed tracking-[-0.015em] text-ink sm:text-[1.08rem]">
                  {about.philosophy}
                </blockquote>
                <figcaption className="mt-4 font-mono text-[0.6rem] font-medium uppercase tracking-[0.16em] text-muted">
                  My approach to building software
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {about.cards.map((card, index) => {
              const Icon = ABOUT_ICONS[card.icon as keyof typeof ABOUT_ICONS] ?? Code2;

              return (
                <Reveal key={card.title} delay={0.08 + index * 0.07} className="h-full">
                  <SpotlightCard className="flex h-full flex-col p-6">
                    <div className="flex items-start justify-between gap-4">
                      <span className="icon-tile">
                        <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[0.62rem] tracking-[0.16em] text-muted">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-[1.12rem] font-semibold tracking-[-0.02em] text-ink">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-[0.88rem] leading-relaxed text-secondary">
                      {card.text}
                    </p>

                    <div className="mt-5 border-t border-border pt-4">
                      <span className="font-mono text-[0.6rem] font-medium uppercase tracking-[0.14em] text-highlight">
                        {card.tag}
                      </span>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
