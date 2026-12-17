import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FileJson2, GraduationCap, MapPin } from 'lucide-react';
import { TechIcon } from './ui/TechIcon';

const CODE_LINES: ReactNode[] = [
  <>
    <span className="tok-punc">{'{'}</span>
  </>,
  <>
    {'  '}
    <span className="tok-key">&quot;name&quot;</span>
    <span className="tok-punc">: </span>
    <span className="tok-str">&quot;Imane Najib&quot;</span>
    <span className="tok-punc">,</span>
  </>,
  <>
    {'  '}
    <span className="tok-key">&quot;degree&quot;</span>
    <span className="tok-punc">: </span>
    <span className="tok-str">&quot;Software Engineering&quot;</span>
    <span className="tok-punc">,</span>
  </>,
  <>
    {'  '}
    <span className="tok-key">&quot;status&quot;</span>
    <span className="tok-punc">: </span>
    <span className="tok-str">&quot;Engineering Student&quot;</span>
    <span className="tok-punc">,</span>
  </>,
  <>
    {'  '}
    <span className="tok-key">&quot;school&quot;</span>
    <span className="tok-punc">: </span>
    <span className="tok-str">&quot;ENSET Mohammedia&quot;</span>
    <span className="tok-punc">,</span>
  </>,
  <>
    {'  '}
    <span className="tok-key">&quot;focus&quot;</span>
    <span className="tok-punc">: [</span>
  </>,
  <>
    {'    '}
    <span className="tok-str">&quot;Full Stack&quot;</span>
    <span className="tok-punc">, </span>
    <span className="tok-str">&quot;Distributed Systems&quot;</span>
  </>,
  <>
    {'  '}
    <span className="tok-punc">],</span>
  </>,
  <>
    {'  '}
    <span className="tok-key">&quot;internship&quot;</span>
    <span className="tok-punc">: {'{'}</span>
  </>,
  <>
    {'    '}
    <span className="tok-key">&quot;start&quot;</span>
    <span className="tok-punc">: </span>
    <span className="tok-accent">&quot;Feb 2027&quot;</span>
    <span className="tok-punc">,</span>
  </>,
  <>
    {'    '}
    <span className="tok-key">&quot;duration&quot;</span>
    <span className="tok-punc">: </span>
    <span className="tok-str">&quot;4–6 months&quot;</span>
  </>,
  <>
    {'  '}
    <span className="tok-punc">{'},'}</span>
  </>,
  <>
    {'  '}
    <span className="tok-key">&quot;open_to_work&quot;</span>
    <span className="tok-punc">: </span>
    <span className="tok-bool">true</span>
  </>,
  <>
    <span className="tok-punc">{'}'}</span>
    <span className="terminal-cursor" aria-hidden="true" />
  </>,
];

interface FloatChipProps {
  icon: string;
  label: string;
  value: string;
  className?: string;
  delay: number;
  duration: number;
  offset?: number;
}

function FloatChip({ icon, label, value, className = '', delay, duration, offset = 8 }: FloatChipProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`float-chip absolute ${className}`}
      animate={reduceMotion ? undefined : { y: [0, -offset, 0] }}
      transition={
        reduceMotion
          ? undefined
          : { duration, repeat: Infinity, ease: 'easeInOut', delay }
      }
    >
      <span className="float-chip__icon">
        <TechIcon name={icon} />
      </span>
      <span>
        <span className="float-chip__label block">{label}</span>
        <span className="float-chip__value block">{value}</span>
      </span>
    </motion.div>
  );
}

export function HeroVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[570px]">
      <div className="hero-stage">
        <div className="hero-visual-glow" aria-hidden="true" />

        {/* Rotating orbit lines and nodes behind the code window */}
        <svg className="hero-orbit" viewBox="0 0 560 560" fill="none" aria-hidden="true">
          <circle cx="280" cy="280" r="252" stroke="currentColor" strokeDasharray="2 9" strokeOpacity="0.6" />
          <circle cx="280" cy="280" r="210" stroke="currentColor" />
          <path
            d="M280 70 A210 210 0 0 1 462 175"
            stroke="var(--accent-2)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.75"
          />
          <path
            d="M70 310 A210 210 0 0 1 130 150"
            stroke="var(--accent-3)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="280" cy="70" r="4" fill="var(--accent-3)" />
          <circle cx="462" cy="175" r="3" fill="var(--accent-2)" />
          <circle cx="70" cy="310" r="3" fill="var(--accent)" />
          <circle cx="280" cy="490" r="5" fill="var(--accent-3)" opacity="0.7" />
        </svg>

        {/* Floating "profile.json" editor */}
        <motion.div
          className="absolute left-1/2 top-1/2 z-[2] w-[94%] -translate-x-1/2 -translate-y-1/2 sm:w-[88%] xl:w-[86%]"
          animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 7.5, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <div className="code-window transition-transform duration-700 ease-out lg:rotate-[1.25deg] lg:hover:rotate-0">
            <div className="code-chrome">
              <div className="code-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="code-title inline-flex items-center gap-1.5">
                <FileJson2 size={11} aria-hidden="true" />
                <span>imane-najib / profile.json</span>
              </div>
              <span className="hidden rounded-md border border-[#22d3ee]/25 bg-[#22d3ee]/10 px-1.5 py-0.5 font-mono text-[0.54rem] font-medium tracking-[0.08em] text-[#67e8f9] sm:inline-block">
                PFE · 2027
              </span>
            </div>

            <div className="code-body" aria-hidden="true">
              {CODE_LINES.map((line, index) => (
                <div className="code-line" key={index}>
                  <span className="code-line__no">{index + 1}</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>

            <div className="code-status">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="h-1.5 w-1.5 flex-none rounded-full bg-[#34d399]"
                  style={{ boxShadow: '0 0 8px #34d399' }}
                  aria-hidden="true"
                />
                Available for PFE · Feb 2027
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={10} aria-hidden="true" />
                Morocco
              </span>
            </div>
          </div>
        </motion.div>

        {/* Floating context chips (kept out of the way on very small screens) */}
        <FloatChip
          icon="react"
          label="Frontend"
          value="React"
          delay={0.3}
          duration={6.2}
          className="right-[-1%] top-[1%] hidden min-[420px]:flex sm:right-[-1%] sm:top-[4%]"
        />
        <FloatChip
          icon="springboot"
          label="Backend"
          value="Spring Boot"
          delay={0.9}
          duration={7}
          className="left-[-3%] top-[25%] hidden sm:flex lg:left-[-4%]"
        />
        <FloatChip
          icon="django"
          label="Web"
          value="Django"
          delay={0.1}
          duration={6.6}
          className="bottom-[5%] right-[-1%] hidden min-[420px]:flex sm:bottom-[7%] sm:right-[-2%]"
        />

        <motion.div
          className="float-chip absolute bottom-[1%] left-[-1%] z-[3] hidden md:flex lg:left-[0%]"
          animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 7.4, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }
          }
        >
          <span className="float-chip__icon">
            <GraduationCap size={17} className="text-[var(--highlight)]" aria-hidden="true" />
          </span>
          <span>
            <span className="float-chip__label block">Currently</span>
            <span className="float-chip__value block">Engineering student @ ENSET</span>
          </span>
        </motion.div>
      </div>
    </div>
  );
}
