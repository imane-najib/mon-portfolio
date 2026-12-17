import { useCallback, useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { navItems, profile } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { useTheme } from '../hooks/useTheme';
import { Logo } from './ui/Logo';

const SECTION_IDS = navItems.map((item) => item.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const onViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    desktopQuery.addEventListener('change', onViewportChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      desktopQuery.removeEventListener('change', onViewportChange);
    };
  }, [menuOpen]);

  const scrollToSection = useCallback(
    (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      setMenuOpen(false);

      // Wait for the menu (and the body scroll lock) to close before scrolling.
      window.setTimeout(() => {
        const target = document.getElementById(id);
        if (!target) return;
        target.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        });
        window.history.replaceState(null, '', `#${id}`);
      }, 70);
    },
    [reduceMotion],
  );

  const closeMenuOnDesktopNav = () => {
    if (menuOpen) setMenuOpen(false);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <motion.div
        className="scroll-progress fixed inset-x-0 top-0 z-[70] h-[2px]"
        style={{ scaleX: progressScale }}
        aria-hidden="true"
      />

      <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
        <div className="wrap relative">
          <div
            className="nav-shell flex h-14 items-center justify-between gap-3 rounded-2xl px-3 sm:h-16 sm:px-4 lg:px-5"
            data-scrolled={scrolled || menuOpen}
          >
            <Logo
              onClick={menuOpen ? scrollToSection('home') : undefined}
            />

            <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="nav-link"
                    data-active={isActive}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={closeMenuOnDesktopNav}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="icon-btn overflow-hidden"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    className="grid place-items-center"
                    initial={{ y: 14, opacity: 0, rotate: -35 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: -14, opacity: 0, rotate: 35 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                  >
                    {theme === 'dark' ? (
                      <Sun size={17} strokeWidth={1.9} aria-hidden="true" />
                    ) : (
                      <Moon size={17} strokeWidth={1.9} aria-hidden="true" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>

              <a
                href="#contact"
                className="btn btn-primary btn-sm hidden xl:inline-flex"
                onClick={closeMenuOnDesktopNav}
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </a>

              <button
                type="button"
                className="icon-btn lg:hidden"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              >
                {menuOpen ? (
                  <X size={19} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Menu size={19} strokeWidth={2} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen ? (
              <motion.div
                id="mobile-navigation"
                className="mobile-menu-panel absolute inset-x-0 top-full z-50 mt-2 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-3xl p-3 lg:hidden"
                initial={{ opacity: 0, y: -10, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.985 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center justify-between gap-3 px-2.5 pb-2 pt-1">
                  <span className="font-mono text-[0.58rem] font-medium uppercase tracking-[0.18em] text-muted">
                    Navigation
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-[0.58rem] font-medium uppercase tracking-[0.1em] text-highlight">
                    <span className="pulse-dot" aria-hidden="true" />
                    PFE · Feb 2027
                  </span>
                </div>

                <nav aria-label="Mobile" className="flex flex-col">
                  {navItems.map((item, index) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={scrollToSection(item.id)}
                        aria-current={isActive ? 'location' : undefined}
                        className={[
                          'flex items-center justify-between rounded-xl px-3 py-2.5 text-[0.95rem] font-medium transition-colors',
                          isActive
                            ? 'bg-[var(--accent-soft)] text-ink'
                            : 'text-secondary hover:bg-[var(--surface-2)] hover:text-ink',
                        ].join(' ')}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[0.62rem] tracking-widest text-muted">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </a>
                    );
                  })}
                </nav>

                <div className="mt-3 flex items-center gap-2 border-t border-border pt-3">
                  <a
                    href="#contact"
                    onClick={scrollToSection('contact')}
                    className="btn btn-primary min-w-0 flex-1"
                  >
                    <span>Let&apos;s talk</span>
                    <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn"
                    aria-label="LinkedIn profile (opens in a new tab)"
                  >
                    <FaLinkedinIn size={15} aria-hidden="true" />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn"
                    aria-label="GitHub profile (opens in a new tab)"
                  >
                    <FaGithub size={17} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.button
            type="button"
            className="fixed inset-0 z-40 cursor-default bg-[#02040c]/55 backdrop-blur-[3px] lg:hidden"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}
