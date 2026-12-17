import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { navItems, profile } from '../data/portfolio';
import { Logo } from './ui/Logo';

const FOOTER_LINKS = navItems.filter((item) =>
  ['about', 'skills', 'experience', 'projects', 'education', 'contact'].includes(item.id),
);

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-bg">
      <div className="wrap pb-24 pt-9 lg:pb-10 lg:pt-10">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xs">
            <Logo compact />
            <p className="mt-3 text-[0.82rem] leading-relaxed text-secondary">
              Software Engineering Student &amp; Full Stack Developer — turning real needs into
              clean, reliable digital products.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2.5">
            {FOOTER_LINKS.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="footer-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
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
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-5 text-[0.75rem] leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.fullName}. All rights reserved.
          </p>
          <p>Designed &amp; built with React, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
