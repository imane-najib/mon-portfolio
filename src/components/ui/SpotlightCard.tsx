import type { MouseEvent, ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article';
}

/**
 * Glass card with a soft gradient spotlight that follows the pointer.
 * The effect is purely decorative and degrades gracefully on touch devices.
 */
export function SpotlightCard({ children, className = '', as = 'div' }: SpotlightCardProps) {
  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    element.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    element.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  if (as === 'article') {
    return (
      <article className={`spotlight-card ${className}`.trim()} onMouseMove={handleMouseMove}>
        {children}
      </article>
    );
  }

  return (
    <div className={`spotlight-card ${className}`.trim()} onMouseMove={handleMouseMove}>
      {children}
    </div>
  );
}
