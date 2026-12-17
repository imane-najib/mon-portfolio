import type { MouseEvent } from 'react';
import { profile } from '../../data/portfolio';

interface LogoProps {
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  compact?: boolean;
}

export function Logo({ onClick, compact = false }: LogoProps) {
  return (
    <a
      href="#home"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-offset-4"
      title="Back to top"
    >
      <span className="logo-mark" aria-hidden="true">
        {profile.initials}
        <span className="logo-dot" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[0.95rem] font-semibold tracking-[-0.02em] text-ink sm:text-base">
          {profile.fullName}
        </span>
        {!compact ? (
          <span className="mt-1 hidden font-mono text-[0.56rem] font-medium uppercase tracking-[0.2em] text-muted md:block">
            Software Engineer
          </span>
        ) : null}
      </span>
    </a>
  );
}
