import {
  CalendarDays,
  Check,
  FolderOpen,
  MonitorSmartphone,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { experiences, type Experience } from '../data/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { SpotlightCard } from './ui/SpotlightCard';
import { TechIcon } from './ui/TechIcon';

const APP_ICONS = {
  shield: ShieldCheck,
  folder: FolderOpen,
  monitor: MonitorSmartphone,
  usercheck: UserCheck,
} as const;

const COMPANY_MARKS: Record<string, string> = {
  c3m: 'C3',
  smartprog: 'SP',
  'enset-lexilearn': 'EN',
  ministry: 'MH',
};

interface ExperienceCardProps {
  experience: Experience;
  isLatest: boolean;
}

function ExperienceCard({ experience, isLatest }: ExperienceCardProps) {
  return (
    <li className="timeline-item pb-6 last:pb-0 sm:pb-7">
      <span
        className={`timeline-node ${isLatest ? 'timeline-node--active' : ''}`}
        aria-hidden="true"
      />

      <Reveal delay={0.05}>
        <SpotlightCard as="article" className="p-5 sm:p-7">
          <header className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="company-mark" aria-hidden="true">
                {COMPANY_MARKS[experience.id] ?? experience.company.slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-[1.12rem]">
                  {experience.company}
                </h3>
                <p className="mt-1 text-[0.82rem] font-medium leading-snug text-highlight">
                  {experience.role}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] font-medium tracking-[0.04em] text-secondary">
                <CalendarDays size={12} aria-hidden="true" />
                {experience.period}
              </span>
              <span className={`tag-pill ${isLatest ? 'tag-pill--accent' : ''}`}>
                {isLatest ? <span className="pulse-dot" aria-hidden="true" /> : null}
                {experience.type}
              </span>
            </div>
          </header>

          <p className="mt-5 text-[0.91rem] leading-relaxed text-secondary">
            {experience.description}
          </p>

          {experience.apps?.length ? (
            <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4" aria-label="Applications delivered">
              {experience.apps.map((app) => {
                const AppIcon = APP_ICONS[app.icon as keyof typeof APP_ICONS] ?? MonitorSmartphone;
                return (
                  <li key={app.label} className="app-tile">
                    <span className="app-tile__icon" aria-hidden="true">
                      <AppIcon size={15} strokeWidth={1.9} />
                    </span>
                    <span>{app.label}</span>
                  </li>
                );
              })}
            </ul>
          ) : null}

          <ul className="mt-5 space-y-2.5">
            {experience.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-[0.86rem] leading-relaxed text-secondary"
              >
                <span
                  className="mt-0.5 grid h-4 w-4 flex-none place-items-center rounded-full bg-[var(--accent-soft)] text-highlight"
                  aria-hidden="true"
                >
                  <Check size={10} strokeWidth={3} />
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          {experience.stack?.length ? (
            <div className="mt-6 border-t border-border pt-4">
              <p className="font-mono text-[0.58rem] font-medium uppercase tracking-[0.16em] text-muted">
                {experience.stackLabel ?? 'Stack'}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {experience.stack.map((item) => (
                  <span key={item.name} className="skill-badge skill-badge--sm">
                    <TechIcon name={item.icon} />
                    <span>{item.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {experience.focus?.length ? (
            <div className="mt-6 border-t border-border pt-4">
              <p className="font-mono text-[0.58rem] font-medium uppercase tracking-[0.16em] text-muted">
                {experience.focusLabel ?? 'Focus areas'}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {experience.focus.map((item) => (
                  <span key={item} className="tag-pill tag-pill--plain">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </SpotlightCard>
      </Reveal>
    </li>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                titleId="experience-heading"
                align="stacked"
                className="mb-7"
                index="03"
                eyebrow="Experience"
                title={
                  <>
                    Learning by <span className="gradient-text">building.</span>
                  </>
                }
                description="Internships and academic projects where I turned requirements into working software — with real users, real constraints and real teamwork."
              />

              <Reveal delay={0.12}>
                <div className="flex flex-wrap gap-2">
                  <span className="tag-pill tag-pill--accent">2023 — 2026</span>
                  <span className="tag-pill">
                    {String(experiences.length).padStart(2, '0')} experiences
                  </span>
                  <span className="tag-pill">4 business apps at C3M</span>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="timeline m-0 list-none p-0">
              {experiences.map((experience, index) => (
                <ExperienceCard
                  key={experience.id}
                  experience={experience}
                  isLatest={index === 0}
                />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
