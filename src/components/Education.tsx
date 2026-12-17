import { Award, BadgeCheck, CalendarDays, GraduationCap, MapPin } from 'lucide-react';
import { certifications, education } from '../data/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { SpotlightCard } from './ui/SpotlightCard';
import { TechIcon } from './ui/TechIcon';

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="section">
      <div className="wrap">
        <SectionHeading
          titleId="education-heading"
          index="05"
          eyebrow="Education & certifications"
          title={
            <>
              A strong foundation, <span className="gradient-text">built step by step.</span>
            </>
          }
          description="Academic milestones and certifications that support my work in software engineering, cloud and networking."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Academic journey */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {education.map((item, index) => (
              <Reveal key={item.id} delay={0.05 + index * 0.07} className="h-full">
                <SpotlightCard as="article" className="relative h-full p-5 sm:p-6">
                  <span
                    className={`absolute bottom-5 left-0 top-5 w-[2.5px] rounded-full bg-gradient-to-b from-[var(--accent)] to-[var(--accent-3)] ${
                      item.current ? 'opacity-100' : 'opacity-50'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <span className="icon-tile hidden sm:grid">
                        <GraduationCap size={20} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-[1.06rem] font-semibold leading-snug tracking-[-0.015em] text-ink sm:text-[1.12rem]">
                            {item.school}
                          </h3>
                          {item.current ? (
                            <span className="tag-pill tag-pill--accent">
                              <span className="pulse-dot" aria-hidden="true" />
                              In progress
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1.5 text-[0.9rem] font-medium leading-snug text-highlight">
                          {item.program}
                        </p>
                        <p className="mt-1 text-[0.8rem] leading-relaxed text-secondary">
                          {item.credential}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pl-0 sm:flex-col sm:items-end sm:gap-1.5 sm:pl-4 sm:text-right">
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[0.65rem] font-medium tracking-[0.02em] text-secondary">
                        <CalendarDays size={12} aria-hidden="true" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[0.76rem] text-muted">
                        <MapPin size={12} aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          {/* Certifications */}
          <Reveal delay={0.14} className="h-full lg:col-span-5">
            <SpotlightCard className="relative flex h-full flex-col p-5 sm:p-7">
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[var(--accent-2)] opacity-[0.15] blur-3xl"
                aria-hidden="true"
              />

              <div className="flex items-center gap-4">
                <span className="icon-tile">
                  <Award size={21} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-[1.12rem] font-semibold tracking-[-0.02em] text-ink">
                    Certifications
                  </h3>
                  <p className="mt-1 font-mono text-[0.6rem] font-medium uppercase tracking-[0.14em] text-muted">
                    {String(certifications.length).padStart(2, '0')} credentials · Cloud, networks &amp; Linux
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-1 flex-col gap-2.5">
                {certifications.map((certification) => (
                  <div key={certification.title} className="cert-row">
                    <span className="cert-row__icon">
                      <TechIcon name={certification.icon} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.86rem] font-medium leading-snug text-ink">
                        {certification.title}
                      </p>
                      <p className="mt-1 font-mono text-[0.56rem] font-medium uppercase tracking-[0.14em] text-muted">
                        {certification.category}
                      </p>
                    </div>
                    <BadgeCheck
                      size={16}
                      className="flex-none text-[var(--highlight)] opacity-75"
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
