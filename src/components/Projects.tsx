import { ArrowUpRight, Check } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { profile, projects, type Project } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisuals';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { SpotlightCard } from './ui/SpotlightCard';
import { TechIcon } from './ui/TechIcon';

interface ProjectContentProps {
  project: Project;
  index: number;
}

function ProjectContent({ project, index }: ProjectContentProps) {
  const featured = Boolean(project.featured);

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className={`tag-pill ${featured ? 'tag-pill--accent' : ''}`}>
          {featured ? 'Featured project' : project.kind}
        </span>
        <span className="font-mono text-[0.64rem] font-medium tracking-[0.05em] text-muted">
          {project.period}
        </span>
      </div>

      <h3
        className={`mt-3.5 font-display font-semibold leading-[1.08] tracking-[-0.032em] text-ink ${
          featured ? 'text-[1.75rem] sm:text-[2rem]' : 'text-[1.5rem] sm:text-[1.7rem]'
        }`}
      >
        {project.title}
      </h3>

      <p className="mt-3 text-[0.91rem] leading-relaxed text-secondary">
        {project.description}
      </p>

      <div className="mt-5 rounded-xl border border-border bg-[var(--surface-2)] p-4">
        <p className="font-mono text-[0.58rem] font-medium uppercase tracking-[0.16em] text-highlight">
          Problem solved
        </p>
        <p className="mt-2 text-[0.84rem] leading-relaxed text-secondary">{project.problem}</p>
      </div>

      <div className="mt-5">
        <p className="font-mono text-[0.58rem] font-medium uppercase tracking-[0.16em] text-muted">
          Key features
        </p>
        <ul className="mt-2.5 space-y-1.5">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-[0.84rem] leading-relaxed text-secondary"
            >
              <span
                className="mt-0.5 grid h-4 w-4 flex-none place-items-center rounded-full bg-[var(--accent-soft)] text-highlight"
                aria-hidden="true"
              >
                <Check size={10} strokeWidth={3} />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <span key={tech.name} className="skill-badge skill-badge--sm">
              <TechIcon name={tech.icon} />
              <span>{tech.name}</span>
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
          <span className="font-mono text-[0.6rem] font-medium uppercase tracking-[0.14em] text-muted">
            Project {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>

          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
              aria-label={`View ${project.title} on GitHub (opens in a new tab)`}
            >
              View on GitHub
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="section section-band">
      <div className="wrap">
        <SectionHeading
          titleId="projects-heading"
          index="04"
          eyebrow="Featured projects"
          title={
            <>
              Selected work, <span className="gradient-text">built to solve real problems.</span>
            </>
          }
          description="From AI-powered learning to collaborative platforms, these projects show how I turn an idea into a working, usable product."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {projects.map((project, index) => {
            const featured = Boolean(project.featured);

            return (
              <Reveal
                key={project.id}
                delay={featured ? 0.04 : 0.08 + index * 0.06}
                className={featured ? 'h-full lg:col-span-12' : 'h-full lg:col-span-6'}
              >
                <SpotlightCard as="article" className="project-card h-full">
                  <div className={featured ? 'grid h-full lg:grid-cols-12' : 'flex h-full flex-col'}>
                    <div
                      className={
                        featured
                          ? 'project-card__visual flex items-center p-4 pb-0 sm:p-5 sm:pb-0 lg:col-span-7 lg:p-7 lg:pr-0'
                          : 'project-card__visual p-4 pb-0 sm:p-5 sm:pb-0'
                      }
                    >
                      <div className="w-full">
                        <ProjectVisual variant={project.visual} featured={featured} />
                      </div>
                    </div>

                    <div
                      className={
                        featured
                          ? 'flex flex-1 flex-col p-5 pt-5 sm:p-7 sm:pt-6 lg:col-span-5 lg:justify-center lg:py-8 lg:pl-3 lg:pr-8'
                          : 'flex flex-1 flex-col p-5 pt-5 sm:p-7 sm:pt-6'
                      }
                    >
                      <ProjectContent project={project} index={index} />
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="projects-cta">
            <div>
              <p className="font-display text-[1.02rem] font-semibold tracking-[-0.015em] text-ink">
                Want to see more of my code?
              </p>
              <p className="mt-1 text-[0.86rem] leading-relaxed text-secondary">
                Explore my repositories and ongoing learning projects on GitHub.
              </p>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <FaGithub size={16} aria-hidden="true" />
              <span>
                Visit my GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
              <ArrowUpRight size={14} className="btn-arrow" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
