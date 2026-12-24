/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — single source of truth
 * ─────────────────────────────────────────────────────────────────────────────
 *  All information below comes from Imane Najib's CV (French version).
 *  Edit this file to update the website. Fields marked "EDIT" are optional
 *  items that were not available in the CV.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface NavItem {
  id: string;
  label: string;
}

export interface Skill {
  name: string;
  icon: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: Skill[];
  wide?: boolean;
}

export interface AboutCard {
  icon: string;
  title: string;
  text: string;
  tag: string;
}

export interface ExperienceApp {
  label: string;
  icon: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
  apps?: ExperienceApp[];
  stack?: Skill[];
  stackLabel?: string;
  focus?: string[];
  focusLabel?: string;
}

export interface Project {
  id: string;
  title: string;
  period: string;
  kind: string;
  featured?: boolean;
  description: string;
  problem: string;
  features: string[];
  tech: Skill[];
  /** EDIT: add a public GitHub URL here to display the "View on GitHub" link. */
  github?: string;
  visual: 'language' | 'teamstudy' | 'talentslink';
}

export interface EducationItem {
  id: string;
  school: string;
  credential: string;
  program: string;
  period: string;
  location: string;
  current?: boolean;
}

export interface Certification {
  title: string;
  category: string;
  icon: string;
}

/* ───────────────────────────── Profile ───────────────────────────── */

export const profile = {
  firstName: 'Imane',
  lastName: 'Najib',
  fullName: 'Imane Najib',
  initials: 'IN',
  greeting: "Hello, I'm",
  roles: ['Software Engineering Student', 'Full Stack Developer'],
  heroLead:
    'Software engineering student at ENSET Mohammedia, turning real-world needs into clean, reliable digital products — from business applications to AI-powered learning platforms.',
  availability: {
    label: 'Open to a PFE internship',
    start: 'February 2027',
    duration: '4–6 months',
    sentence: 'Seeking a 4–6 month PFE internship starting February 2027.',
  },
  email: 'najibimane093@gmail.com',
  phoneDisplay: '+212 615 897 656',
  phoneHref: 'tel:+212615897656',
  linkedin: 'https://www.linkedin.com/in/imane-najib-bb15b22a0/',
  linkedinDisplay: 'linkedin.com/in/imane-najib',
  github: 'https://github.com/imane-najib',
  githubDisplay: 'github.com/imane-najib',
  location: 'Morocco',
  // Préfixé par la base Vite pour que le lien reste valide même sous un sous-chemin (ex. GitHub Pages).
  cvUrl: `${import.meta.env.BASE_URL}mon-portfolio/cv/Imane_Najib_CV.pdf`,
  cvFileName: 'Imane_Najib_CV.pdf',
} as const;

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

/* ───────────────────────────── About ───────────────────────────── */

export const about = {
  paragraphs: [
    "I'm Imane, a software engineering student at ENSET Mohammedia, specializing in Software Engineering and Distributed Information Systems. I enjoy turning real-world needs into clean, reliable applications — from business platforms to AI-powered learning tools.",
    "Through internships and academic projects, I've built web applications, designed business workflows and paid particular attention to the people who use them. I'm now looking for a 4–6 month PFE internship starting February 2027 to contribute to a real engineering team and keep growing.",
  ],
  philosophy:
    'Great software starts with listening — to users, to context, and to the problem behind the request.',
  cards: [
    {
      icon: 'code',
      title: 'What I build',
      text: 'Full-stack web applications — from business workflows and dashboards to AI-powered learning experiences.',
      tag: 'Full Stack',
    },
    {
      icon: 'graduation',
      title: 'Where I study',
      text: 'Engineering student at ENSET Mohammedia, specializing in Software Engineering and Distributed Information Systems.',
      tag: 'ENSET · Since 2024',
    },
    {
      icon: 'lightbulb',
      title: 'How I work',
      text: 'Curious, rigorous and collaborative. I start with the user need, then choose the simplest structure that lasts.',
      tag: 'Mindset',
    },
    {
      icon: 'target',
      title: "What's next",
      text: 'A 4–6 month PFE internship starting February 2027, where I can contribute to real projects and grow alongside experienced engineers.',
      tag: 'PFE · Feb 2027',
    },
  ] satisfies AboutCard[],
};

/* ───────────────────────────── Skills ───────────────────────────── */

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'code',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'java' },
      { name: 'C', icon: 'c' },
      { name: 'C++', icon: 'cpp' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'monitor',
    skills: [
      { name: 'HTML', icon: 'html5' },
      { name: 'CSS', icon: 'css3' },
      { name: 'React', icon: 'react' },
      { name: 'Angular', icon: 'angular' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'server',
    skills: [
      { name: 'Django', icon: 'django' },
      { name: 'Spring Boot', icon: 'springboot' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express', icon: 'express' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'database',
    skills: [
      { name: 'MySQL', icon: 'mysql' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'XML', icon: 'xml' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    icon: 'brain',
    skills: [
      { name: 'Artificial Intelligence', icon: 'ai' },
      { name: 'Machine Learning', icon: 'ml' },
      { name: 'Recommendation Systems', icon: 'recommendation' },
      { name: 'Text & Voice Chatbots', icon: 'chatbot' },
    ],
  },
  {
    id: 'software-engineering',
    title: 'Software Engineering',
    icon: 'blocks',
    skills: [
      { name: 'Microservices', icon: 'microservices' },
      { name: 'UML', icon: 'uml' },
      { name: 'Merise', icon: 'merise' },
      { name: 'Design Patterns', icon: 'patterns' },
    ],
  },
  {
    id: 'tools',
    title: 'Frameworks & Tools',
    icon: 'layers',
    wide: true,
    skills: [
      { name: 'AWS', icon: 'aws' },
      { name: 'Linux', icon: 'linux' },
      { name: 'Windows', icon: 'windows' },
      { name: 'Virtualization', icon: 'virtualization' },
      { name: 'Networking', icon: 'networking' },
      { name: 'Collaborative Tools', icon: 'collaboration' },
    ],
  },
];

/* ───────────────────────────── Experience ───────────────────────────── */

/**
 * Role titles were reformulated from the CV context (the CV lists companies,
 * dates and achievements). Adjust the `role` values below if needed.
 */
export const experiences: Experience[] = [
  {
    id: 'c3m',
    company: 'C3M SARL',
    role: 'Software Development Intern',
    period: 'Jul 2026 — Aug 2026',
    type: 'Internship',
    description:
      'Developed four business applications during this internship — covering quality management, document governance, operational monitoring and supplier evaluation.',
    apps: [
      { label: 'QSE Management', icon: 'shield' },
      { label: 'Document Management', icon: 'folder' },
      { label: 'App Monitoring', icon: 'monitor' },
      { label: 'Supplier Evaluation', icon: 'usercheck' },
    ],
    highlights: [
      'Developed four business applications: QSE management, electronic document management (EDM), application monitoring and supplier evaluation.',
      'Designed business workflows, roles and permissions, document traceability, notifications and dashboards.',
      'Built a monitoring platform with HTTP checks, CPU/RAM metrics, automatic incident detection and alert management.',
    ],
    // EDIT: stack observed in the C3M-related local repositories (ACP_FrontEnd, supplier-management).
    // Remove this block if you prefer not to display it.
    stackLabel: 'Core stack',
    stack: [
      { name: 'React', icon: 'react' },
      { name: 'Spring Boot', icon: 'springboot' },
      { name: 'MySQL', icon: 'mysql' },
    ],
  },
  {
    id: 'smartprog',
    company: 'SmartProg',
    role: 'Software Development Intern',
    period: 'Jul 2025',
    type: 'Internship',
    description:
      'Developed a digital platform for managing legal cases, centralizing client, case, procedure and financial information in a single workspace.',
    highlights: [
      'Centralized client records, legal files, procedures and financial data within one platform.',
      'Built dashboards, procedure tracking and financial management modules.',
      'Implemented role-based access control and improved the efficiency of day-to-day workflows.',
    ],
    focusLabel: 'Focus areas',
    focus: ['Web Platform', 'Dashboards', 'Financial Management', 'Role-Based Access'],
  },
  {
    id: 'enset-lexilearn',
    company: 'ENSET',
    role: 'Project Developer — Academic Project',
    period: 'Apr 2024 — May 2024',
    type: 'Academic',
    description:
      'Designed LexiLearn, an interactive vocabulary-learning application for primary school pupils, combining adaptive exercises with progress tracking for teachers.',
    highlights: [
      'Developed an interactive vocabulary learning experience for primary school pupils.',
      'Implemented assessment tests, personalized learning paths and adaptive exercises.',
      'Integrated progress-tracking tools so teachers could follow each pupil’s learning journey.',
    ],
    focusLabel: 'Focus areas',
    focus: ['Interactive Learning', 'Adaptive Exercises', 'Teacher Tracking'],
  },
  {
    id: 'ministry',
    company: 'Ministry of Health and Social Protection',
    role: 'Web Development Intern',
    period: 'May 2023',
    type: 'Internship',
    description:
      'Built a modern, interactive website and an attestation management application for the local delegation of the Ministry of Health and Social Protection.',
    highlights: [
      'Designed and developed an attestation management application with add, edit, delete and print features.',
      'Collaborated with staff to identify needs and improve the user experience.',
      'Researched and applied web design best practices for public-sector services.',
    ],
    focusLabel: 'Focus areas',
    focus: ['Web Development', 'Document Management', 'User Experience'],
  },
];

/* ───────────────────────────── Projects ───────────────────────────── */

export const projects: Project[] = [
  {
    id: 'language-platform',
    title: 'AI Language Learning Platform',
    period: 'Feb 2025 — Jun 2025',
    kind: 'AI learning platform',
    featured: true,
    description:
      'An AI-powered language-learning platform that combines personalized content recommendations, text and voice chatbots, vocabulary tools and automatic quizzes in one learning experience.',
    problem:
      'Language learners need accessible, personalized practice and regular feedback. The platform brings adaptive conversation, vocabulary and assessment tools together so learners can practice at their own pace.',
    features: [
      'Personalized content recommendations tailored to each learner',
      'Text and voice chatbots for adaptive conversation practice',
      'Vocabulary management and automatic quiz generation',
      'Messaging between learners',
    ],
    tech: [
      { name: 'React', icon: 'react' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express', icon: 'express' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'AI', icon: 'ai' },
    ],
    // EDIT: no public repository URL was provided in the CV.
    github: '',
    visual: 'language',
  },
  {
    id: 'teamstudy',
    title: 'TeamStudy',
    period: 'Sept 2023 — Jun 2024',
    kind: 'Collaborative platform',
    description:
      'A collaborative platform for managing student projects and keeping teams aligned through dashboards, communication tools and shared resources.',
    problem:
      'Student projects quickly become fragmented across tools. TeamStudy centralizes project tracking, communication and documents in one shared workspace.',
    features: [
      'Dashboards with project tracking, announcements and statistics',
      'Calendar, notifications, chat and meetings',
      'Document management and collaboration tools',
    ],
    tech: [
      { name: 'Django', icon: 'django' },
      { name: 'Web', icon: 'web' },
      { name: 'Collaborative Tools', icon: 'collaboration' },
    ],
    // EDIT: add a public repository URL here if available.
    github: '',
    visual: 'teamstudy',
  },
  {
    id: 'talentslink',
    title: 'TalentsLink',
    period: 'Sept 2023 — Jun 2024',
    kind: 'AI recruitment platform',
    description:
      'An AI-powered recruitment platform connecting candidates and recruiters through intelligent profile matching, CV management and job postings.',
    problem:
      'Candidates and recruiters needed a faster, smarter way to connect. TalentsLink centralizes CVs and job offers and surfaces relevant matches with AI.',
    features: [
      'CV management for candidates',
      'Job offer publishing for recruiters',
      'Intelligent candidate–recruiter matching',
    ],
    tech: [
      { name: 'Django', icon: 'django' },
      { name: 'AI', icon: 'ai' },
    ],
    // EDIT: add a public repository URL here if available.
    github: '',
    visual: 'talentslink',
  },
];

/* ───────────────────────────── Education ───────────────────────────── */

export const education: EducationItem[] = [
  {
    id: 'enset',
    school: 'ENSET Mohammedia',
    credential: 'Engineering Program',
    program: 'Software Engineering & Distributed Information Systems',
    period: 'Sept 2024 — Present',
    location: 'Mohammedia, Morocco',
    current: true,
  },
  {
    id: 'est',
    school: 'EST Khénifra',
    credential: 'University Diploma of Technology (DUT)',
    program: 'Computer Engineering',
    period: 'Sept 2022 — Jun 2024',
    location: 'Khénifra, Morocco',
  },
  {
    id: 'lycee',
    school: 'Lycée Qualifiant Tarik',
    credential: 'Baccalaureate',
    program: 'Physical Sciences',
    period: 'Sept 2021 — Jun 2022',
    location: 'Khénifra, Morocco',
  },
];

export const certifications: Certification[] = [
  { title: 'AWS Academy Cloud Foundations', category: 'Cloud', icon: 'cloud' },
  { title: 'AWS Academy Cloud Security Foundations', category: 'Cloud Security', icon: 'shield' },
  { title: 'CCNA: Introduction to Networks', category: 'Networking', icon: 'networking' },
  { title: 'Linux Essentials', category: 'Linux', icon: 'terminal' },
  { title: 'NDG Linux Unhatched', category: 'Linux', icon: 'terminal' },
];
