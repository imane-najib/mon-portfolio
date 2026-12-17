import {
  ArrowUp,
  Briefcase,
  CalendarDays,
  Check,
  FolderKanban,
  FolderOpen,
  LayoutDashboard,
  ListChecks,
  MessagesSquare,
  Mic,
  Sparkles,
  User,
} from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectVisualProps {
  variant: Project['visual'];
  featured?: boolean;
}

function WindowBar({
  url,
  badge,
  badgeIcon,
}: {
  url: string;
  badge?: string;
  badgeIcon?: 'sparkles' | 'ai';
}) {
  return (
    <div className="visual-window__bar">
      <div className="flex items-center gap-1" aria-hidden="true">
        <span className="visual-dot" />
        <span className="visual-dot" />
        <span className="visual-dot" />
      </div>
      <span className="visual-url">{url}</span>
      {badge ? (
        <span className="ml-auto hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-1.5 py-0.5 text-[0.43rem] font-medium text-[#c4b5fd] min-[420px]:inline-flex">
          {badgeIcon === 'sparkles' ? <Sparkles size={7} aria-hidden="true" /> : null}
          {badgeIcon === 'ai' ? (
            <span className="grid h-2.5 w-2.5 place-items-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#22D3EE] text-[0.32rem] font-bold text-white">
              AI
            </span>
          ) : null}
          {badge}
        </span>
      ) : null}
    </div>
  );
}

function LanguageVisual() {
  const bars = ['h-[0.3rem]', 'h-[0.55rem]', 'h-[0.75rem]', 'h-[0.45rem]', 'h-[0.65rem]', 'h-[0.35rem]'];

  return (
    <>
      <div className="visual-dots" />
      <div className="visual-glow -left-10 -top-10 h-40 w-40 bg-[#8B5CF6]" />
      <div className="visual-glow -bottom-12 right-0 h-44 w-44 bg-[#22D3EE]" />

      <div className="visual-window absolute inset-x-[6%] top-[9%] bottom-[7%] flex flex-col">
        <WindowBar url="language-platform / practice" badge="AI Tutor" badgeIcon="ai" />

        <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 p-2.5 sm:grid-cols-[1.35fr_0.8fr] sm:gap-2.5 sm:p-3">
          {/* Chat panel */}
          <div className="flex min-h-0 flex-col justify-end gap-1.5 sm:justify-between">
            <div className="hidden items-center gap-1.5 sm:flex">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#22D3EE] text-[0.4rem] font-bold text-white">
                AI
              </span>
              <span className="text-[0.5rem] font-medium text-white/90 sm:text-[0.56rem]">
                Language coach
              </span>
              <span className="ml-auto inline-flex items-center gap-1 text-[0.42rem] text-[#34d399]">
                <span className="h-1 w-1 rounded-full bg-[#34d399]" />
                Voice ready
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="visual-bubble max-w-[88%] self-start border border-white/10 bg-white/[0.06] text-white/80">
                <span className="font-semibold text-[#c4b5fd]">AI ·</span> Ready to practise travel
                Spanish?
              </div>
              <div className="visual-bubble max-w-[86%] self-end bg-gradient-to-br from-[#7C3AED] to-[#2563EB] text-white shadow-[0_8px_18px_-8px_rgba(99,102,241,0.9)]">
                ¡Claro! Let&apos;s talk about my next trip.
              </div>
              <div className="hidden w-fit items-center gap-1.5 self-start rounded-full border border-white/10 bg-white/[0.05] px-2 py-1 sm:flex">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#2563EB] text-white">
                  <Mic size={7} aria-hidden="true" />
                </span>
                <span className="flex h-3 items-center gap-[2px]" aria-hidden="true">
                  {bars.map((height, index) => (
                    <span
                      key={index}
                      className={`w-[2px] rounded-full bg-[#67e8f9] ${height}`}
                      style={{ opacity: 1 - index * 0.08 }}
                    />
                  ))}
                </span>
                <span className="text-[0.42rem] text-white/45">0:08</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] py-1 pl-2 pr-1 text-[0.47rem] text-white/40">
              <span className="truncate">Type or hold to speak…</span>
              <span className="ml-auto grid h-[1.15rem] w-[1.15rem] flex-none place-items-center rounded-md bg-gradient-to-br from-[#8B5CF6] to-[#22D3EE] text-white">
                <ArrowUp size={8} aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Learning sidebar (hidden on narrow phones) */}
          <div className="hidden min-h-0 flex-col gap-1.5 sm:flex">
            <div className="rounded-lg border border-white/10 bg-white/[0.055] p-2">
              <div className="flex items-center justify-between text-[0.46rem]">
                <span className="font-medium text-white/85">Today&apos;s path</span>
                <span className="text-[#67e8f9]">72%</span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]" />
              </div>
              <p className="mt-1.5 text-[0.42rem] text-white/45">Travel essentials · B1</p>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.055] p-2">
              <span className="grid h-5 w-5 flex-none place-items-center rounded-md bg-[#8B5CF6]/20 text-[#c4b5fd]">
                <Sparkles size={9} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[0.46rem] font-medium text-white/85">Recommended</p>
                <p className="text-[0.4rem] text-white/45">Personalized for you</p>
              </div>
            </div>

            <div className="mt-auto flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.055] p-2">
              <span className="grid h-5 w-5 flex-none place-items-center rounded-md bg-[#22D3EE]/15 text-[#67e8f9]">
                <ListChecks size={9} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[0.46rem] font-medium text-white/85">Auto-generated quiz</p>
                <p className="text-[0.4rem] text-white/45">5 new questions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function TeamStudyVisual() {
  const railIcons = [
    { Icon: LayoutDashboard, active: true },
    { Icon: FolderKanban, active: false },
    { Icon: CalendarDays, active: false },
    { Icon: MessagesSquare, active: false },
  ];

  const projects = [
    { label: 'UI redesign', value: 68, color: '#A78BFA', avatars: ['A', 'B'] },
    { label: 'API integration', value: 45, color: '#67E8F9', avatars: ['C', 'D'] },
    { label: 'User testing', value: 82, color: '#6EE7B7', avatars: ['E', 'F'] },
  ];

  const stats = [
    { label: 'Projects', value: '04', Icon: FolderKanban, color: 'text-[#c4b5fd]' },
    { label: 'Tasks', value: '12', Icon: ListChecks, color: 'text-[#67e8f9]' },
    { label: 'Files', value: '16', Icon: FolderOpen, color: 'text-[#6ee7b7]' },
  ];

  return (
    <>
      <div className="visual-dots" />
      <div className="visual-glow -right-10 -top-10 h-40 w-40 bg-[#22D3EE]" />
      <div className="visual-glow -bottom-12 left-0 h-44 w-44 bg-[#3B82F6]" />

      <div className="visual-window absolute inset-x-[6%] top-[9%] bottom-[7%] flex flex-col">
        <WindowBar url="teamstudy / workspace" badge="Team space" />

        <div className="flex min-h-0 flex-1">
          {/* Icon rail */}
          <div className="hidden w-7 flex-none flex-col items-center gap-1.5 border-r border-white/[0.07] bg-white/[0.02] py-2.5 sm:flex">
            {railIcons.map(({ Icon, active }, index) => (
              <span
                key={index}
                className={`grid h-[1.15rem] w-[1.15rem] place-items-center rounded-md ${
                  active
                    ? 'bg-gradient-to-br from-[#7C3AED] to-[#2563EB] text-white'
                    : 'text-white/35'
                }`}
              >
                <Icon size={9} aria-hidden="true" />
              </span>
            ))}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-2 p-2.5 sm:p-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[0.54rem] font-semibold text-white/90 sm:text-[0.6rem]">
                  Project workspace
                </p>
                <p className="text-[0.42rem] text-white/40">Collaborate, track and deliver together</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#2563EB] px-1.5 py-[0.18rem] text-[0.43rem] font-medium text-white">
                + New project
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {stats.map(({ label, value, Icon, color }) => (
                <div
                  key={label}
                  className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1.5"
                >
                  <Icon size={11} className={`hidden flex-none min-[420px]:block ${color}`} aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[0.42rem] uppercase tracking-wide text-white/40">{label}</p>
                    <p className="font-mono text-[0.58rem] font-semibold leading-tight text-white/90">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-[1.3fr_0.82fr]">
              {/* Project tracker */}
              <div className="flex min-h-0 flex-col rounded-lg border border-white/10 bg-white/[0.05] p-2">
                <div className="flex items-center justify-between">
                  <span className="text-[0.48rem] font-medium text-white/85">Project tracker</span>
                  <span className="inline-flex items-center gap-1 text-[0.4rem] text-[#6ee7b7]">
                    <span className="h-1 w-1 rounded-full bg-[#6ee7b7]" />
                    On track
                  </span>
                </div>
                <div className="mt-1.5 flex flex-col gap-1.5">
                  {projects.map((project, index) => (
                    <div key={project.label} className={index === 2 ? 'hidden sm:block' : ''}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[0.44rem] text-white/70 sm:text-[0.47rem]">
                          {project.label}
                        </span>
                        <span className="font-mono text-[0.4rem] text-white/40">{project.value}%</span>
                      </div>
                      <div className="mt-1 flex items-center gap-1.5">
                        <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${project.value}%`, backgroundColor: project.color }}
                          />
                        </div>
                        <div className="flex -space-x-1">
                          {project.avatars.map((avatar) => (
                            <span
                              key={avatar}
                              className="grid h-3 w-3 place-items-center rounded-full border border-[#0B1226] bg-white/15 text-[0.28rem] font-semibold text-white/75"
                            >
                              {avatar}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Meeting + chat (hidden on narrow phones) */}
              <div className="hidden min-h-0 flex-col gap-1.5 sm:flex">
                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.055] p-2">
                  <span className="grid h-6 w-6 flex-none flex-col place-items-center rounded-md bg-[#8B5CF6]/20 leading-none text-[#c4b5fd]">
                    <CalendarDays size={8} aria-hidden="true" />
                    <span className="mt-0.5 font-mono text-[0.36rem] font-semibold">24</span>
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[0.46rem] font-medium text-white/85">Design review</p>
                    <p className="text-[0.4rem] text-white/45">Team sync · 14:00</p>
                  </div>
                </div>
                <div className="flex min-h-0 flex-1 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.055] p-2">
                  <MessagesSquare size={12} className="flex-none text-[#67e8f9]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[0.46rem] font-medium text-white/85">Team chat</p>
                    <div className="mt-1 flex items-center gap-1">
                      <span className="h-1 w-8 rounded-full bg-white/20" />
                      <span className="h-1 w-5 rounded-full bg-white/10" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function TalentsLinkVisual() {
  const candidates = [
    { id: '01', score: 94, skills: 'Python · React · Django', top: true },
    { id: '02', score: 86, skills: 'Java · Spring Boot · SQL', top: false },
  ];

  return (
    <>
      <div className="visual-dots" />
      <div className="visual-glow -left-10 -top-10 h-40 w-40 bg-[#6366F1]" />
      <div className="visual-glow -bottom-12 right-0 h-44 w-44 bg-[#06B6D4]" />

      <div className="visual-window absolute inset-x-[6%] top-[9%] bottom-[7%] flex flex-col">
        <WindowBar url="talentslink / matches" badge="Smart matching" badgeIcon="sparkles" />

        <div className="flex min-h-0 flex-1 gap-2.5 p-2.5 sm:p-3">
          <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[0.46rem] font-medium uppercase tracking-[0.12em] text-white/40">
                Open position
              </span>
              <span className="inline-flex items-center gap-1 text-[0.42rem] text-[#c4b5fd]">
                <Sparkles size={7} aria-hidden="true" />
                AI-powered matching
              </span>
            </div>

            {/* Job offer */}
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.06] p-2">
              <span className="grid h-6 w-6 flex-none place-items-center rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#2563EB] text-white">
                <Briefcase size={11} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[0.52rem] font-semibold leading-tight text-white/90">
                  Software Engineer
                </p>
                <p className="mt-0.5 text-[0.4rem] text-white/45">Full-time · Tech</p>
              </div>
              <div className="hidden gap-1 min-[420px]:flex">
                <span className="rounded-md border border-white/10 bg-white/[0.06] px-1.5 py-0.5 text-[0.4rem] text-white/65">
                  React
                </span>
                <span className="rounded-md border border-white/10 bg-white/[0.06] px-1.5 py-0.5 text-[0.4rem] text-white/65">
                  Django
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              {candidates.map((candidate) => (
                <div
                  key={candidate.id}
                  className={[
                    'flex items-center gap-2 rounded-lg border p-2',
                    candidate.top
                      ? 'border-[#8B5CF6]/40 bg-[#8B5CF6]/[0.12]'
                      : 'hidden border-white/10 bg-white/[0.04] sm:flex',
                  ].join(' ')}
                >
                  <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-white/10 text-white/60">
                    <User size={11} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[0.48rem] font-medium text-white/85">
                        Candidate {candidate.id}
                      </span>
                      <span
                        className={`font-mono text-[0.5rem] font-semibold ${
                          candidate.top ? 'text-[#6ee7b7]' : 'text-white/55'
                        }`}
                      >
                        {candidate.score}% match
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[0.4rem] text-white/45">{candidate.skills}</p>
                    <div className="mt-1.5 h-[3px] overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full ${
                          candidate.top
                            ? 'bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#22D3EE]'
                            : 'bg-white/30'
                        }`}
                        style={{ width: `${candidate.score}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto hidden items-center gap-2 text-[0.42rem] text-white/45 sm:flex">
              <Check size={9} className="text-[#6ee7b7]" aria-hidden="true" />
              CV parsed · Skills aligned · Relevant profiles surfaced
            </div>
          </div>

          {/* Match score sidebar */}
          <div className="hidden w-[31%] flex-none flex-col items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.05] p-2.5 sm:flex">
            <span className="text-[0.43rem] font-medium uppercase tracking-[0.12em] text-white/40">
              Top match
            </span>
            <div className="relative grid h-14 w-14 place-items-center">
              <svg viewBox="0 0 56 56" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
                <circle cx="28" cy="28" r="23" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
                <circle
                  cx="28"
                  cy="28"
                  r="23"
                  fill="none"
                  stroke="url(#match-gradient)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="144.5"
                  strokeDashoffset="8.7"
                />
                <defs>
                  <linearGradient id="match-gradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#A78BFA" />
                    <stop offset="55%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="font-mono text-[0.72rem] font-semibold text-white">94%</span>
            </div>
            <span className="text-[0.46rem] font-medium text-white/80">AI match score</span>
            <div className="mt-1 flex flex-col gap-1 text-[0.4rem] text-white/45">
              <span className="inline-flex items-center gap-1">
                <Check size={8} className="text-[#6ee7b7]" aria-hidden="true" />
                CV analyzed
              </span>
              <span className="inline-flex items-center gap-1">
                <Check size={8} className="text-[#6ee7b7]" aria-hidden="true" />
                Skills aligned
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function ProjectVisual({ variant, featured = false }: ProjectVisualProps) {
  return (
    <div
      className={`project-visual visual-${variant} ${featured ? 'project-visual--featured' : ''}`.trim()}
      aria-hidden="true"
    >
      <div className="project-visual__inner">
        {variant === 'language' ? <LanguageVisual /> : null}
        {variant === 'teamstudy' ? <TeamStudyVisual /> : null}
        {variant === 'talentslink' ? <TalentsLinkVisual /> : null}
      </div>
    </div>
  );
}
