export const PROFILE = {
  fullName: 'Rasika Yadav Borle',
  brandMark: 'Rasika Borle',
  greeting: "Hello, I'm Rasika",
  tagline: 'Creative Mind. Thoughtful Designer. Future Problem Solver.',
  roles: 'BCA Student | Aspiring UI/UX Designer | Visual Design Enthusiast',
  lead: 'I enjoy transforming ideas into meaningful digital experiences through creativity, thoughtful design and problem-solving.',
  availability: 'Open to internship opportunities',
  location: 'Pimpri-Chinchwad, Maharashtra, India',
  email: 'brasika6060@gmail.com',
  phone: '+91 7558399889',
  phoneHref: 'tel:+917558399889',
  linkedin: 'https://linkedin.com/in/rasika-borle-567a65455',
  github: 'https://github.com/RasikaBorle29/comfy-services',
  portraitPath: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_21.24.11_a37633a1.jpeg',
} as const;

export const ABOUT_PARAGRAPHS = [
  "I'm Rasika, a Bachelor of Computer Applications student at Modern College of Commerce and Computer Studies, Nigdi.",
  "I'm passionate about UI/UX design, visual communication and creating digital experiences that are simple, useful and visually engaging.",
  'I enjoy exploring ideas, understanding how users interact with digital products and turning concepts into meaningful visual solutions.',
  'Alongside design, I have experience in student-team activities, event coordination, social media activities and collaborative project work.',
  "I'm continuously learning, experimenting and improving my skills through practical projects and new opportunities.",
] as const;

export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  summary: string;
  items: string[];
  accent: 'lavender' | 'steel' | 'brass' | 'navy';
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'tools',
    number: '01',
    title: 'Design Tools',
    summary: 'Primary tools I use to explore interfaces, layouts, and visual communication.',
    items: ['Figma', 'Canva'],
    accent: 'lavender',
  },
  {
    id: 'uiux',
    number: '02',
    title: 'UI/UX & Visual Design',
    summary: 'Foundational design principles focused on clarity, structure, and usability.',
    items: [
      'Interface Layouts',
      'Visual Hierarchy',
      'Typography',
      'Layout and Composition',
      'Visual Communication',
      'Basic UI Concepts',
    ],
    accent: 'steel',
  },
  {
    id: 'creative',
    number: '03',
    title: 'Creative Work',
    summary: 'Visual storytelling crafted for student teams, presentations, and events.',
    items: [
      'Social Media Creatives',
      'Digital Presentations',
      'Creative Problem Solving',
      'Visual Documentation',
    ],
    accent: 'brass',
  },
  {
    id: 'professional',
    number: '04',
    title: 'Professional Skills',
    summary: 'Collaborative habits built through campus coordination and team activities.',
    items: [
      'Team Coordination',
      'Event Coordination',
      'Communication',
      'Collaboration',
      'Time Management',
      'Attention to Detail',
      'Task Organisation',
      'Follow-up and Progress Updates',
    ],
    accent: 'navy',
  },
];

export const COMFY_PROJECT = {
  number: '01',
  title: 'Comfy Services',
  category: 'UI/UX · Local Home Services',
  description:
    'A digital home-services project designed to help users explore local home-service options and connect with service providers.',
  highlights: [
    'Service discovery',
    'Organised service information',
    'Clear presentation of user-facing content',
    'User-friendly digital experience',
  ],
  github: 'https://github.com/RasikaBorle29/comfy-services',
} as const;

export interface ExplorationStage {
  id: string;
  step: string;
  title: string;
  caption: string;
  focus: string;
  notes: string[];
}

export const EXPLORATION_STAGES: ExplorationStage[] = [
  {
    id: 'home',
    step: '01',
    title: 'Home Screen Concepts',
    caption: 'Exploring a calm entry screen that places everyday household needs within immediate reach.',
    focus: 'Visual Hierarchy',
    notes: [
      'Clear greeting and location context at the top of the screen.',
      'Direct visual grouping of common home-service categories.',
      'Uncluttered navigation keeping key actions obvious.',
    ],
  },
  {
    id: 'selection',
    step: '02',
    title: 'Service Selection',
    caption: 'Structuring service lists so users can scan what is included without reading dense paragraphs.',
    focus: 'Information Clarity',
    notes: [
      'Consistent card anatomy for title, scope summary, and action cue.',
      'Balanced whitespace to separate distinct household tasks.',
      'Clear typographic contrast between category headers and items.',
    ],
  },
  {
    id: 'discovery',
    step: '03',
    title: 'Provider Discovery',
    caption: 'Concept layouts presenting local service providers with straightforward, scannable profiles.',
    focus: 'Layout Composition',
    notes: [
      'Focused profile details: service specialty and availability cue.',
      'Calm visual rhythm designed to reduce decision fatigue.',
      'Accessible touch targets sized comfortably for mobile thumbs.',
    ],
  },
  {
    id: 'booking',
    step: '04',
    title: 'Booking Experience',
    caption: 'A guided step-by-step confirmation concept keeping service details visible before submitting.',
    focus: 'Flow Simplicity',
    notes: [
      'Logical sequence: choose service, pick preferred window, review.',
      'Summary card confirming selections before final confirmation.',
      'Clear labels and supportive copy at each step.',
    ],
  },
  {
    id: 'journey',
    step: '05',
    title: 'User Journey',
    caption: 'High-level conceptual path mapping how a resident moves from need to scheduling a service.',
    focus: 'Design Thinking',
    notes: [
      'Identify need → Browse category → Compare option → Review details.',
      'Designed as an early-stage conceptual exploration rather than final research.',
      'Created to practice end-to-end digital flow organisation.',
    ],
  },
];

export interface CreativeSpecimen {
  id: string;
  title: string;
  format: string;
  context: string;
  summary: string;
  paletteLabel: string;
  aspect: 'portrait' | 'landscape' | 'square';
  variant: 'cultural' | 'social' | 'deck' | 'documentation';
}

export const CREATIVE_SPECIMENS: CreativeSpecimen[] = [
  {
    id: 'cultural-poster',
    title: 'Cultural Evening Poster Composition',
    format: 'Event Poster Layout',
    context: 'Cultural Club Visual Study',
    summary:
      'An editorial event poster concept balancing classical Indian rhythmic motifs with modern serif typography and clear date-venue hierarchy.',
    paletteLabel: 'Ivory · Deep Navy · Warm Brass',
    aspect: 'portrait',
    variant: 'cultural',
  },
  {
    id: 'social-carousel',
    title: 'Student Team Announcement Series',
    format: 'Social Media Creative Concept',
    context: 'Social Media Coordination',
    summary:
      'Modular announcement layout system built for campus feeds—keeping event headlines, key takeaways, and participation cues readable on mobile screens.',
    paletteLabel: 'Warm Ivory · Muted Lavender · Charcoal',
    aspect: 'square',
    variant: 'social',
  },
  {
    id: 'presentation-deck',
    title: 'Structured Concept Presentation Deck',
    format: 'Digital Presentation System',
    context: 'Academic & Project Decks',
    summary:
      'Clean slide composition exploring grid alignment, generous margins, and clear visual progression for academic and project walkthroughs.',
    paletteLabel: 'Paper White · Steel Blue · Slate',
    aspect: 'landscape',
    variant: 'deck',
  },
  {
    id: 'event-doc',
    title: 'Event Flow & Visual Documentation Sheet',
    format: 'Visual Documentation',
    context: 'Coordination Activities',
    summary:
      'Organised visual recap sheet designed to present event schedules, coordination checkpoints, and visual highlights in an accessible format.',
    paletteLabel: 'Soft Sand · Navy Ink · Lavender',
    aspect: 'square',
    variant: 'documentation',
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  category: string;
  description: string;
  detail: string;
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'avishkar',
    role: 'Participant — Zonal Level Research Competition',
    organization: 'Avishkar 2026',
    period: '9 October 2026',
    category: 'Engineering & Technology',
    description:
      'Participated in the Avishkar 2026 Zonal Level Research Competition under the Engineering & Technology category.',
    detail: 'Curiosity, structured presentation, and applying classroom thinking to practical ideas.',
  },
  {
    id: 'sm-lead',
    role: 'Social Media Team Lead',
    organization: 'Student Team Activities',
    period: 'Campus Leadership',
    category: 'Coordination & Communication',
    description: 'Supported student-team activities and coordination.',
    detail: 'Teamwork, clear follow-up, visual alignment, and keeping student peers informed.',
  },
  {
    id: 'kala-virasat',
    role: 'Volunteer',
    organization: 'Kala Virasat Cultural Club',
    period: 'Cultural Activities',
    category: 'Event Coordination',
    description: 'Contributed to collaborative cultural-event activities.',
    detail: 'Supporting event flow, cross-team collaboration, and attention to detail on event day.',
  },
];

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  status: string;
  period: string;
}

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Modern College of Commerce and Computer Studies, Nigdi',
    status: 'Third Year | Semester VI',
    period: 'Expected Graduation: 2027',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Shri Mahalsakant Vidyalay',
    status: 'Completed',
    period: 'March 2024',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Matru Vidyalaya',
    status: 'Completed',
    period: 'March 2022',
  },
];

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  duration?: string;
  date: string;
  index: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ai-essentials',
    index: '01',
    title: 'AI Essentials 2026',
    issuer: 'Canva Design School',
    date: '10 December 2026',
  },
  {
    id: 'canva-essentials',
    index: '02',
    title: 'Canva Essentials',
    issuer: 'Canva Design School',
    duration: '1-hour training',
    date: '10 December 2026',
  },
  {
    id: 'cybersecurity',
    index: '03',
    title: 'Cybersecurity',
    issuer: 'Tech Mahindra Foundation via Skill India Digital Hub',
    duration: '10 hours',
    date: '18 June 2025',
  },
];

export const CREATIVE_INTERESTS = [
  {
    title: 'Professional Classical Kathak',
    description:
      'Discipline, rhythm, storytelling, and graceful expression shaped through classical dance practice.',
  },
  {
    title: 'Event Coordination',
    description:
      'Bringing people, schedules, and creative details together so collaborative moments unfold smoothly.',
  },
  {
    title: 'Creative Design',
    description:
      'Translating everyday observations into thoughtful layouts, visual harmony, and clear digital concepts.',
  },
] as const;

export const MARQUEE_ITEMS = [
  'UI/UX Design',
  'Visual Communication',
  'Typography & Hierarchy',
  'Classical Kathak',
  'Event Coordination',
  'Comfy Services',
  'Creative Problem Solving',
  'Student Leadership',
] as const;
