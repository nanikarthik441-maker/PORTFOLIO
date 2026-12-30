export interface ResumeService {
  number: string;
  name: string;
  description: string;
}

export interface ResumeProject {
  number: string;
  id:
    | 'svr-kitchen'
    | 'portfolio-website'
    | 'lms-system'
    | 'aetheris-weather'
    | 'jarvis-ai';
  category: string;
  name: string;
  summary: string;
  bullets: string[];
  tags: string[];
  /** Optional verified live deployment URL */
  url?: string;
  /** Optional GitHub project URL */
  githubUrl?: string;
}

export const RESUME_DATA = {
  fullName: 'Nakka Karthik',
  headlineLine: "Hi, i’m karthik",
  heroSubtitle:
    'aspiring web developer & ai enthusiast building responsive and interactive web projects',
  location: 'Hyderabad, Telangana',
  email: 'nanikarthik441@gmail.com',
  phoneDisplay: '+91 9160296393',
  phoneHref: 'tel:+919160296393',
  githubUrl: 'https://github.com/nanikarthik441-maker',
  githubLabel: 'github.com/nanikarthik441-maker',
  linkedinUrl: 'https://www.linkedin.com/in/nakka-karthik-63ba16378',
  linkedinLabel: 'linkedin.com/in/nakka-karthik-63ba16378',
  aboutParagraph:
    "Aspiring web developer and AI enthusiast pursuing a B.Tech in Electronics and Communication Engineering at Narsimha Reddy Engineering College, Hyderabad. With hands-on internship experience at UPTOSKILLS across frontend, backend, databases, and Git & GitHub, I focus on responsive web applications and AI-powered projects. Let's build something incredible together!",
  education: {
    degree: 'Bachelor of Technology (B.Tech) – Electronics and Communication Engineering',
    institution: 'Narsimha Reddy Engineering College, Hyderabad',
    status: 'Currently Pursuing – 3rd Year',
  },
  internship: {
    role: 'Web Development Intern',
    organization: 'UPTOSKILLS',
    bullets: [
      'Worked with HTML, CSS, Bootstrap, JavaScript, Python, SQL, and Git & GitHub.',
      'Gained practical exposure to web development and full-stack application concepts.',
      'Applied programming and problem-solving skills through hands-on development work.',
    ],
  },
  services: [
    {
      number: '01',
      name: 'Frontend Development',
      description:
        'HTML, CSS, JavaScript, React.js, and Bootstrap — building responsive layouts, clean UI, and interactive user interface elements.',
    },
    {
      number: '02',
      name: 'Backend Development',
      description:
        'Node.js, Express.js, and Python — foundational server-side development, API integration, and full-stack application concepts.',
    },
    {
      number: '03',
      name: 'Databases',
      description:
        'SQL and PostgreSQL — structured relational data storage and querying foundations supporting web applications.',
    },
    {
      number: '04',
      name: 'Tools & Workflow',
      description:
        'Git, GitHub, VS Code, and AI Productivity Tools — effectively leveraging AI assistants for prompt engineering, code generation, debugging, documentation, and accelerated development workflows.',
    },
    {
      number: '05',
      name: 'UPTOSKILLS Internship',
      description:
        'Web Development Intern — hands-on exposure to HTML, CSS, Bootstrap, JavaScript, Python, SQL, and Git & GitHub.',
    },
  ] as ResumeService[],
  projects: [
    {
      number: '01',
      id: 'svr-kitchen',
      category: 'Live Website · Cloudflare Workers',
      name: 'SVR Kitchen Equipments',
      summary:
        'A responsive business website for SVR Kitchen Equipments deployed live on Cloudflare Workers with clean product presentation and modern UI.',
      bullets: [
        'Built and deployed a live web showcase for SVR Kitchen Equipments.',
        'Focused on responsive design, clear product discovery, and fast edge delivery.',
      ],
      tags: ['Live Website', 'Cloudflare Workers'],
      url: 'https://svr-kitchen-equipments.nanikarthik441.workers.dev',
    },
    {
      number: '02',
      id: 'portfolio-website',
      category: 'Personal · Web Design',
      name: 'Portfolio Website',
      summary:
        'A modern personal portfolio website featuring responsive layouts, cursor-tracking visuals, and interactive user interface elements.',
      bullets: [
        'Designed and built a modern responsive personal portfolio website.',
        'Implemented interactive animations and smooth section navigation.',
      ],
      tags: ['Responsive UI', 'Interactive'],
    },
    {
      number: '03',
      id: 'lms-system',
      category: 'Learning Management',
      name: 'LMS System',
      summary:
        'A responsive Learning Management System focused on clean UI, usability, and organized course and student information presentation.',
      bullets: [
        'Built a responsive LMS System interface for organized learning workflows.',
        'Focused on clean UI, usability, and structured information presentation.',
      ],
      tags: ['LMS System', 'Clean UI'],
      githubUrl: 'https://github.com/nanikarthik441-maker?tab=repositories',
    },
    {
      number: '04',
      id: 'aetheris-weather',
      category: 'AI & API Integration',
      name: 'AETHERIS AI Weather',
      summary:
        'An intelligent weather forecasting application combining live API integration with a sleek AI-enhanced forecast interface.',
      bullets: [
        'Developed AETHERIS AI Weather using real-time weather API integration.',
        'Presented forecast data through a clean, modern responsive interface.',
      ],
      tags: ['AI Weather', 'API Integration'],
      githubUrl: 'https://github.com/nanikarthik441-maker?tab=repositories',
    },
    {
      number: '05',
      id: 'jarvis-ai',
      category: 'AI Assistant',
      name: 'Jarvis AI Intelligence',
      summary:
        'An AI assistant project exploring AI-powered interactions through an interactive assistant experience.',
      bullets: [
        'Developed Jarvis AI Intelligence as an AI assistant project.',
        'Explored AI-powered interactions through an interactive assistant experience.',
      ],
      tags: ['AI Assistant', 'Interactive'],
      githubUrl: 'https://github.com/nanikarthik441-maker?tab=repositories',
    },
  ] as ResumeProject[],
  certifications: [
    'Google Cloud powered by Simplilearn – Agentic AI Certificate',
    'Claude AI Tools & Workshop Certification',
    'JavaScript Full Stack Internship Certification – HTML & CSS, Bootstrap, JavaScript, Python, SQL, Git & GitHub',
    'Web Development Learning Certifications',
    'Frontend Development Training',
  ],
  strengths: [
    'Quick Learner',
    'Problem-Solving',
    'Self-Motivated',
    'Team Collaboration',
    'Adaptability',
    'Communication',
    'Continuous Learning',
  ],
  interests: [
    'Frontend Development',
    'Full Stack Development',
    'Artificial Intelligence',
    'Software Engineering',
    'Web Technologies',
    'UI/UX Design',
    'Technology Innovation',
  ],
} as const;

export const CORNER_ICONS = {
  moon: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  object: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  lego: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  group: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
} as const;
