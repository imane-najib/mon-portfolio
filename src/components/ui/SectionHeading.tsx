import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  titleId?: string;
  description?: ReactNode;
  align?: 'split' | 'stacked' | 'center';
  /** Optional class names. When provided, they replace the default bottom spacing. */
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  titleId,
  description,
  align = 'split',
  className = '',
}: SectionHeadingProps) {
  const isSplit = align === 'split';
  const isCenter = align === 'center';
  const spacing = className || 'mb-12 lg:mb-16';

  return (
    <div
      className={[
        spacing,
        isSplit ? 'flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between' : '',
        isCenter ? 'mx-auto max-w-3xl text-center' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className={isSplit ? 'max-w-2xl' : isCenter ? 'mx-auto' : ''}>
        <Reveal>
          <p className={`eyebrow ${isCenter ? 'justify-center' : ''}`}>
            <span className="eyebrow__index">{index}</span>
            <span className="eyebrow__line" aria-hidden="true" />
            <span>{eyebrow}</span>
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 id={titleId} className="heading-xl mt-5">
            {title}
          </h2>
        </Reveal>
      </div>

      {description ? (
        <Reveal
          delay={0.16}
          className={
            isSplit
              ? 'max-w-md text-[0.95rem] leading-relaxed text-secondary lg:pb-1.5 lg:text-right'
              : 'mx-auto mt-5 max-w-2xl text-[0.97rem] leading-relaxed text-secondary'
          }
        >
          <p>{description}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
