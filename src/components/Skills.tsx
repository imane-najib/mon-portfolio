import {
  Blocks,
  BrainCircuit,
  Code2,
  Database,
  Layers,
  MonitorSmartphone,
  Server,
} from 'lucide-react';
import { skillCategories } from '../data/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { SpotlightCard } from './ui/SpotlightCard';
import { TechIcon } from './ui/TechIcon';

const CATEGORY_ICONS = {
  code: Code2,
  monitor: MonitorSmartphone,
  server: Server,
  database: Database,
  brain: BrainCircuit,
  blocks: Blocks,
  layers: Layers,
} as const;

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section section-band">
      <div className="wrap">
        <SectionHeading
          titleId="skills-heading"
          index="02"
          eyebrow="Technical skills"
          title={
            <>
              A toolkit for building <span className="gradient-text">end to end.</span>
            </>
          }
          description="The languages, frameworks and engineering methods I use to design and build reliable web applications."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.icon as keyof typeof CATEGORY_ICONS] ?? Code2;
            const isWide = Boolean(category.wide);

            return (
              <Reveal
                key={category.id}
                delay={0.05 + index * 0.06}
                className={isWide ? 'h-full md:col-span-2 lg:col-span-3' : 'h-full'}
              >
                <SpotlightCard className="h-full p-6 sm:p-7">
                  {isWide ? (
                    <div className="flex h-full flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
                      <div className="flex items-center gap-4">
                        <span className="icon-tile">
                          <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-[1.08rem] font-semibold tracking-[-0.02em] text-ink">
                            {category.title}
                          </h3>
                          <p className="mt-1 font-mono text-[0.6rem] font-medium uppercase tracking-[0.15em] text-muted">
                            {String(category.skills.length).padStart(2, '0')} tools &amp; platforms
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2.5 lg:justify-end">
                        {category.skills.map((skill) => (
                          <span key={skill.name} className="skill-badge skill-badge--lg">
                            <TechIcon name={skill.icon} />
                            <span>{skill.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-4">
                        <span className="icon-tile">
                          <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-[1.08rem] font-semibold tracking-[-0.02em] text-ink">
                            {category.title}
                          </h3>
                          <p className="mt-1 font-mono text-[0.6rem] font-medium uppercase tracking-[0.15em] text-muted">
                            {String(category.skills.length).padStart(2, '0')} skills
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <span key={skill.name} className="skill-badge">
                            <TechIcon name={skill.icon} />
                            <span>{skill.name}</span>
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
