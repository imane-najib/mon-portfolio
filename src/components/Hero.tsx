import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Mail, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import {
  certifications,
  experiences,
  profile,
  projects,
} from '../data/portfolio';
import { HeroVisual } from './HeroVisual';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stats = [
  { value: String(experiences.length).padStart(2, '0'), label: 'Experiences' },
  { value: String(projects.length).padStart(2, '0'), label: 'Projects' },
  { value: String(certifications.length).padStart(2, '0'), label: 'Certifications' },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : delay, ease: EASE },
  });

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="hero-section flex min-h-[100svh] items-center pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-36"
    >
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-noise" aria-hidden="true" />
      <div className="orb orb--violet right-[-9rem] top-[-8rem] h-[28rem] w-[28rem] sm:h-[38rem] sm:w-[38rem]" aria-hidden="true" />
      <div className="orb orb--blue bottom-[-14rem] left-[-12rem] h-[28rem] w-[28rem] sm:h-[34rem] sm:w-[34rem]" aria-hidden="true" />
      <div className="orb orb--cyan bottom-[-16rem] right-[10%] h-[22rem] w-[22rem] sm:h-[30rem] sm:w-[30rem]" aria-hidden="true" />

      <div className="wrap relative z-10 grid items-center gap-12 py-4 lg:grid-cols-[1.06fr_0.94fr] lg:gap-8 xl:gap-12">
        <div className="max-w-[640px]">
          <motion.div {...fadeUp(0.05)}>
            <span className="availability-pill">
              <span className="pulse-dot" aria-hidden="true" />
              Open to a PFE internship · Feb 2027
            </span>
          </motion.div>

          <motion.p {...fadeUp(0.12)} className="hero-greeting mt-6">
            <span className="hero-greeting__line" aria-hidden="true" />
            {profile.greeting}
          </motion.p>

          <motion.h1 id="hero-title" {...fadeUp(0.18)} className="hero-name">
            <span className="block">{profile.firstName}</span>
            <span className="block">
              <span className="gradient-text">{profile.lastName}</span>
              <span className="text-accent-3">.</span>
            </span>
          </motion.h1>

          <motion.p {...fadeUp(0.25)} className="hero-role">
            <span>{profile.roles[0]}</span>
            <span className="hero-role__sep" aria-hidden="true">
              |
            </span>
            <span>{profile.roles[1]}</span>
          </motion.p>

          <motion.p
            {...fadeUp(0.31)}
            className="mt-5 max-w-[35rem] text-[0.98rem] leading-relaxed text-secondary sm:text-[1.04rem]"
          >
            {profile.heroLead}
          </motion.p>

          <motion.p
            {...fadeUp(0.37)}
            className="mt-4 flex items-start gap-2.5 text-[0.86rem] leading-relaxed text-secondary sm:text-[0.9rem]"
          >
            <span
              className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-md bg-[var(--accent-soft)] text-highlight"
              aria-hidden="true"
            >
              <Sparkles size={12} strokeWidth={2} />
            </span>
            <span>
              <strong className="font-semibold text-ink">
                Seeking a 4–6 month PFE internship
              </strong>{' '}
              starting February 2027.
            </span>
          </motion.p>

          <motion.div
            {...fadeUp(0.43)}
            className="mt-8 flex flex-col gap-3 min-[430px]:flex-row min-[430px]:flex-wrap"
          >
            <a href="#projects" className="btn btn-primary">
              <span>View My Projects</span>
              <ArrowRight size={17} strokeWidth={2.2} className="btn-arrow" aria-hidden="true" />
            </a>
            <a
              href={profile.cvUrl}
              download={profile.cvFileName}
              className="btn btn-secondary"
              aria-label="Download CV as PDF"
            >
              <Download size={17} strokeWidth={2} className="btn-arrow-down" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(0.5)}
            className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5 border-t border-border pt-6"
          >
            <dl className="flex items-center gap-6 sm:gap-9">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="hero-stat__label">{stat.label}</dt>
                  <dd className="hero-stat__value">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex items-center gap-2 sm:ml-auto">
              <span className="mr-1 hidden font-mono text-[0.58rem] font-medium uppercase tracking-[0.16em] text-muted xl:inline">
                Find me on
              </span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="LinkedIn profile (opens in a new tab)"
                title="LinkedIn"
              >
                <FaLinkedinIn size={15} aria-hidden="true" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="GitHub profile (opens in a new tab)"
                title="GitHub"
              >
                <FaGithub size={17} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="icon-btn"
                aria-label="Send an email to Imane Najib"
                title="Email"
              >
                <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.85, delay: reduceMotion ? 0 : 0.2, ease: EASE }}
        >
          <HeroVisual />
        </motion.div>
      </div>

      <a
        href="#about"
        className="scroll-hint flex-col items-center gap-2 rounded-full px-2 py-1"
        aria-label="Scroll to the About section"
      >
        <span className="scroll-hint__mouse" aria-hidden="true">
          <span className="scroll-hint__wheel" />
        </span>
        <span className="font-mono text-[0.54rem] uppercase tracking-[0.22em]">Scroll</span>
      </a>
    </section>
  );
}
