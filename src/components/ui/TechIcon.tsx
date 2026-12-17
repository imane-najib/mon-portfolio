import type { CSSProperties } from 'react';
import type { IconType } from 'react-icons';
import {
  FaAws,
  FaJava,
  FaWindows,
} from 'react-icons/fa6';
import {
  SiAngular,
  SiC,
  SiCplusplus,
  SiCss,
  SiDjango,
  SiExpress,
  SiHtml5,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSpringboot,
  SiXml,
} from 'react-icons/si';
import {
  Blocks,
  Bot,
  Boxes,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
  Waypoints,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

interface IconSpec {
  Icon: IconType | LucideIcon;
  color: string;
  lightColor?: string;
}

/**
 * Official technology marks (Simple Icons / Font Awesome brands) and
 * consistent Lucide icons for conceptual skills.
 */
const icons: Record<string, IconSpec> = {
  // Languages
  python: { Icon: SiPython, color: '#4B8BBE', lightColor: '#2B5B84' },
  java: { Icon: FaJava, color: '#F89820', lightColor: '#C2620A' },
  c: { Icon: SiC, color: '#A8B9CC', lightColor: '#5B6B82' },
  cpp: { Icon: SiCplusplus, color: '#4E9BD8', lightColor: '#00599C' },

  // Frontend
  html5: { Icon: SiHtml5, color: '#E34F26', lightColor: '#C2410C' },
  css3: { Icon: SiCss, color: '#4B9FE1', lightColor: '#1572B6' },
  react: { Icon: SiReact, color: '#61DAFB', lightColor: '#087EA4' },
  angular: { Icon: SiAngular, color: '#F0506E', lightColor: '#C3002F' },

  // Backend
  django: { Icon: SiDjango, color: '#44B78B', lightColor: '#0F766E' },
  springboot: { Icon: SiSpringboot, color: '#6DB33F', lightColor: '#3F7D20' },
  nodejs: { Icon: SiNodedotjs, color: '#5FA04E', lightColor: '#3D7A32' },
  express: { Icon: SiExpress, color: '#F4F4F5', lightColor: '#111827' },

  // Databases
  mysql: { Icon: SiMysql, color: '#5B9BD5', lightColor: '#00618A' },
  postgresql: { Icon: SiPostgresql, color: '#6C8EEF', lightColor: '#336791' },
  mongodb: { Icon: SiMongodb, color: '#47A248', lightColor: '#2F7D32' },
  xml: { Icon: SiXml, color: '#F59E0B', lightColor: '#B45309' },

  // Cloud, systems & tools
  aws: { Icon: FaAws, color: '#FF9900', lightColor: '#D97706' },
  linux: { Icon: SiLinux, color: '#FCC624', lightColor: '#A16207' },
  windows: { Icon: FaWindows, color: '#38BDF8', lightColor: '#0078D4' },
  virtualization: { Icon: Server, color: 'var(--accent-2)' },
  networking: { Icon: Network, color: 'var(--accent-3)', lightColor: '#0E7490' },
  collaboration: { Icon: Users, color: 'var(--accent)' },

  // AI & Machine Learning
  ai: { Icon: BrainCircuit, color: 'var(--accent)' },
  ml: { Icon: Cpu, color: 'var(--accent-2)' },
  recommendation: { Icon: Sparkles, color: 'var(--accent-3)', lightColor: '#0E7490' },
  chatbot: { Icon: Bot, color: 'var(--accent)' },

  // Software engineering
  microservices: { Icon: Boxes, color: 'var(--accent-2)' },
  uml: { Icon: Workflow, color: 'var(--accent)' },
  merise: { Icon: Waypoints, color: 'var(--accent-3)', lightColor: '#0E7490' },
  patterns: { Icon: Blocks, color: 'var(--accent-2)' },

  // Misc
  web: { Icon: Globe, color: 'var(--accent-3)', lightColor: '#0E7490' },
  cloud: { Icon: Cloud, color: 'var(--accent-2)' },
  shield: { Icon: ShieldCheck, color: 'var(--accent)' },
  terminal: { Icon: Terminal, color: 'var(--accent-2)' },
  code: { Icon: Code2, color: 'var(--accent)' },
};

interface TechIconProps {
  name: string;
  className?: string;
}

export function TechIcon({ name, className = '' }: TechIconProps) {
  const spec = icons[name] ?? { Icon: Code2, color: 'var(--accent)' };
  const { Icon } = spec;
  const style = {
    '--brand': spec.color,
    '--brand-light': spec.lightColor ?? spec.color,
  } as CSSProperties;

  return (
    <span className={`tech-icon ${className}`.trim()} style={style} aria-hidden="true">
      <Icon focusable="false" />
    </span>
  );
}
