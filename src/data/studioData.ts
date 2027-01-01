export type ServiceIconKey =
  | 'film'
  | 'pen-tool'
  | 'music'
  | 'megaphone'
  | 'layout-grid'
  | 'mountain'
  | 'git-branch'
  | 'sparkles';

export interface StudioConfig {
  name: string;
  tagline: string;
  location: string;
  websiteUrl: string;
  domainLabel: string;
  /**
   * Update this placeholder address before deploying live to mintesnotstudios.com.
   * Keep `isEmailPlaceholder` false once replaced with your live studio inbox.
   */
  contactEmail: string;
  contactPhone: string;
  isEmailPlaceholder: boolean;
  /**
   * Optional future backend note: to switch from mailto to a form endpoint
   * (such as Formspree or Web3Forms), configure an endpoint URL in your contact handler.
   */
  founder: {
    name: string;
    role: string;
    location: string;
    portraitImage: string;
    studioIllustrationImage: string;
    shortIntro: string;
    biography: string[];
  };
  featuredInterview: {
    title: string;
    outlet: string;
    description: string;
    embedUrl: string;
    watchUrl: string;
  };
  socials: {
    id: 'tiktok' | 'instagram' | 'youtube';
    label: string;
    handle: string;
    url: string;
  }[];
  year: number;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export type PortfolioCategory =
  | 'Long-form Films'
  | '2D Animated Music Videos'
  | 'Advertising & Commercials'
  | 'Short Animations'
  | 'Character Animation'
  | 'Creative Collaborations';

export interface PortfolioProject {
  id: string;
  title: string;
  category: PortfolioCategory;
  statusLabel: string;
  summary: string;
  conceptAmharic?: string;
  englishSummary?: string;
  frameLabel: string;
  aspectLayout: 'wide' | 'standard';
  /** Null renders the bespoke inline SVG storyboard frame. */
  imagePath: string | null;
  imageAlt: string;
  productionNote: string;
}

export const STUDIO_CONFIG: StudioConfig = {
  name: 'Mintesnot Studios',
  tagline: 'Imagination in Motion.',
  location: 'Ethiopia',
  websiteUrl: 'https://mintesnotstudios.com',
  domainLabel: 'mintesnotstudios.com',
  contactEmail: 'hello@mintesnotstudios.com',
  contactPhone: '+21940134880',
  isEmailPlaceholder: true,
  founder: {
    name: 'Mintesnot Yemsahsewa',
    role: 'Founder & 2D Animator',
    location: 'Ethiopia',
    portraitImage: '/assets/aistudio/Thoughtful_Portrait_in_Sunlit_Greenery_d5355a2a.jpg',
    studioIllustrationImage: '/assets/aistudio/file_0000000072d49211906c705d32ef9727_fc8b4f53.png',
    shortIntro:
      'Driven by curiosity, hand-drawn craft, and a belief that stories from Ethiopia belong on screens everywhere.',
    biography: [
      "Hello, I'm Mintesnot Yemsahsewa, an Ethiopian 2D animator and creative artist passionate about bringing stories to life.",
      'I work across character animation, music videos, visual storytelling, and creative production. I enjoy transforming ideas into expressive characters, engaging scenes, and entertaining animated experiences.',
      'My creative journey is driven by curiosity, imagination, and a love for animation. Through Mintesnot Studios, I aim to develop original stories, collaborate with creative people, and contribute to the growth of Ethiopian animation.',
      'I believe every great story deserves to be brought to life.',
    ],
  },
  featuredInterview: {
    title: 'Addis Network Television Interview',
    outlet: 'Addis Network Television',
    description:
      'Watch the television feature covering Mintesnot Yemsahsewa, his creative journey, and his 2D animation work in Ethiopia.',
    embedUrl: 'https://www.youtube.com/embed/3B36crpDjWI?si=pSjJW4s4QUZ10qac',
    watchUrl: 'https://www.youtube.com/watch?v=3B36crpDjWI',
  },
  socials: [
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: '@mint_snot',
      url: 'https://www.tiktok.com/@mint_snot',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@mint_snot_',
      url: 'https://www.instagram.com/mint_snot_/',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@mint_snot-yess',
      url: 'https://www.youtube.com/@mint_snot-yess',
    },
  ],
  year: 2026,
};

export const ABOUT_COPY = {
  title: 'A Studio Built on Imagination.',
  paragraphs: [
    'Mintesnot Studios is an independent animation and creative production studio founded by Mintesnot, an Ethiopian 2D animator with a passion for storytelling, character design, and bringing ideas to life through animation.',
    'What started as a personal creative journey is growing into a studio dedicated to producing original animated stories, music videos, commercial animations, and creative visual content.',
    'Our goal is to create meaningful, entertaining, and visually unique experiences while bringing Ethiopian creativity to a wider audience.',
  ],
  pillars: [
    {
      index: '01',
      title: 'Studio Introduction',
      body: 'An independent Ethiopian production space focused on expressive 2D animation, clean art direction, and thoughtful visual craft across film, music, and commercial work.',
    },
    {
      index: '02',
      title: 'Founder Introduction',
      body: 'Founded and led by Mintesnot—a 2D animator and visual storyteller dedicated to building character-driven worlds from the ground up.',
    },
    {
      index: '03',
      title: 'Creative Philosophy',
      body: 'Story comes before spectacle. Every frame, silhouette, and movement is designed to serve emotion, rhythm, and memorable character performance.',
    },
    {
      index: '04',
      title: 'Studio Vision',
      body: 'To produce original animated films and collaborations that celebrate imagination and bring Ethiopian animation to audiences around the world.',
    },
  ],
};

export const STUDIO_SERVICES: ServiceItem[] = [
  {
    id: '2d-animation-production',
    index: '01',
    title: '2D Animation Production',
    description:
      'End-to-end 2D animation crafted from early concept through rough animation, clean-up, coloring, and final compositing.',
    icon: 'film',
  },
  {
    id: 'character-design',
    index: '02',
    title: 'Character Design',
    description:
      'Distinctive, expressive characters built with clear silhouettes, strong personality, and production-ready model sheets.',
    icon: 'pen-tool',
  },
  {
    id: 'animated-music-videos',
    index: '03',
    title: 'Animated Music Videos',
    description:
      'Rhythm-driven visual storytelling synced closely to sound, atmosphere, and the emotional arc of your music.',
    icon: 'music',
  },
  {
    id: 'commercial-advertising',
    index: '04',
    title: 'Commercial & Advertising Animation',
    description:
      'Clear, memorable animated spots designed to communicate brand ideas and stand out across digital and broadcast platforms.',
    icon: 'megaphone',
  },
  {
    id: 'storyboarding',
    index: '05',
    title: 'Storyboarding',
    description:
      'Structured visual scripts, camera blocking, and animatics that lock down pacing and narrative clarity before production begins.',
    icon: 'layout-grid',
  },
  {
    id: 'background-design',
    index: '06',
    title: 'Background Design',
    description:
      'Atmospheric painted environments, lighting keys, and color scripts that ground animated characters in believable worlds.',
    icon: 'mountain',
  },
  {
    id: 'animation-rigging',
    index: '07',
    title: 'Animation Rigging',
    description:
      'Flexible, clean 2D character rigs engineered for smooth motion, expressive acting, and efficient series or campaign production.',
    icon: 'git-branch',
  },
  {
    id: 'visual-storytelling',
    index: '08',
    title: 'Visual Storytelling',
    description:
      'Creative direction and narrative development that turns raw concepts into engaging visual experiences audiences remember.',
    icon: 'sparkles',
  },
];

export type AnimationToolIconKey = 'layers' | 'bone' | 'paintbrush' | 'box' | 'smartphone';

export interface AnimationToolItem {
  id: string;
  index: string;
  name: string;
  tier: 'primary' | 'secondary' | 'occasional';
  usageLabel: string;
  platform: string;
  description: string;
  icon: AnimationToolIconKey;
  logoPath?: string;
  logoPadded?: boolean;
}

export const ANIMATION_TOOLS: AnimationToolItem[] = [
  {
    id: 'adobe-animate',
    index: '01',
    name: 'Adobe Animate',
    tier: 'primary',
    usageLabel: 'Primary · Most Used',
    platform: 'Desktop',
    description:
      'My main animation software for day-to-day 2D character animation, timing, clean-up, and expressive scenes.',
    icon: 'layers',
    logoPath: '/assets/aistudio/image_2e3f3958.png',
    logoPadded: false,
  },
  {
    id: 'moho',
    index: '02',
    name: 'Moho',
    tier: 'secondary',
    usageLabel: 'Secondary · Select Projects',
    platform: 'Desktop',
    description:
      'My second choice for specific projects that benefit from 2D rigging and bone-driven character motion.',
    icon: 'bone',
    logoPath: '/assets/aistudio/image_8106c279.png',
    logoPadded: true,
  },
  {
    id: 'krita',
    index: '03',
    name: 'Krita',
    tier: 'occasional',
    usageLabel: 'Sometimes',
    platform: 'Desktop',
    description:
      'Used occasionally for hand-drawn sketches, frame-by-frame tests, and painted background work.',
    icon: 'paintbrush',
    logoPath: '/assets/aistudio/image_0d0a6693.png',
    logoPadded: true,
  },
  {
    id: 'blender',
    index: '04',
    name: 'Blender',
    tier: 'occasional',
    usageLabel: 'Sometimes',
    platform: 'Desktop',
    description:
      'Used occasionally for 3D scene references, camera planning, and extra visual depth.',
    icon: 'box',
    logoPath: '/assets/aistudio/image_c7c087e0.png',
    logoPadded: true,
  },
  {
    id: 'flipaclip',
    index: '05',
    name: 'FlipaClip',
    tier: 'occasional',
    usageLabel: 'Sometimes · On Phone',
    platform: 'Mobile',
    description:
      'Used on mobile for quick frame-by-frame ideas, rough animation tests, and sketching on the go.',
    icon: 'smartphone',
  },
];

export const PORTFOLIO_CATEGORIES: ('All' | PortfolioCategory)[] = [
  'All',
  'Long-form Films',
  '2D Animated Music Videos',
  'Advertising & Commercials',
  'Short Animations',
  'Character Animation',
  'Creative Collaborations',
];

/**
 * Upcoming slate — add or edit entries here as new projects enter production.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'upcoming-short-movie',
    title: 'Upcoming Short Movie',
    category: 'Short Animations',
    statusLabel: 'In Development',
    conceptAmharic:
      'አንድ ሽምገል ያለ ሁሌ ያልተፈተረ ነገር የምያወሩ ሲሆን እንዲሁም ባለቤታቸው ደግሞ ወገሻ ናቸው ለመታሸት የመጣ ሰው ሁሉ ስለ እርሳቸው ያልተፈጠረ ነገር እየሰሙ ይሄዳሉ',
    summary:
      'አንድ ሽምገል ያለ ሁሌ ያልተፈተረ ነገር የምያወሩ ሲሆን እንዲሁም ባለቤታቸው ደግሞ ወገሻ ናቸው ለመታሸት የመጣ ሰው ሁሉ ስለ እርሳቸው ያልተፈጠረ ነገር እየሰሙ ይሄዳሉ',
    englishSummary:
      'An elderly man constantly makes up unbelievable stories—while his wife, a traditional bone-setter and healer (Wogesha), treats visitors who end up leaving every time with tall tales about him.',
    frameLabel: 'Short Movie · Concept Stage',
    aspectLayout: 'wide',
    imagePath: '/src/assets/images/slate_short_animations_1798463744167.jpg',
    imageAlt:
      'Illustrated animator drafting desk with translucent cel sheets representing the upcoming animated short movie at Mintesnot Studios',
    productionNote:
      'Official title, character designs, storyboard stills, and release updates will be shared here as production moves forward.',
  },
];

export interface TikTokVideoItem {
  id: string;
  title: string;
  viewsLabel: string;
  highlight?: boolean;
  caption: string;
  videoUrl: string;
  platformUrl: string;
}

export const TOP_TIKTOK_VIDEOS: TikTokVideoItem[] = [
  {
    id: 'tiktok-bus-rush',
    title: 'Anbessa Bus Rush',
    viewsLabel: '1M+ Views',
    caption: 'Original 2D animated street comedy short from Addis Ababa.',
    videoUrl: '/assets/aistudio/SSSTikTok.dev_7655017380157885717_95c82187.mp4',
    platformUrl: 'https://www.tiktok.com/@mint_snot',
  },
  {
    id: 'tiktok-phone-twist',
    title: 'Street Comedy Twist',
    viewsLabel: '1M+ Views',
    caption: 'Character-driven 2D comedy sketch featuring an unexpected phone call twist.',
    videoUrl: '/assets/aistudio/SSSTikTok.dev_7668789710898122004_60d0db41.mp4',
    platformUrl: 'https://www.tiktok.com/@mint_snot',
  },
  {
    id: 'tiktok-minibus-taxi',
    title: 'Minibus Taxi Comedy',
    viewsLabel: '6.4M Views',
    highlight: true,
    caption: 'Fan-favorite Ethiopian minibus taxi short that reached 6.4M views on TikTok.',
    videoUrl: '/assets/aistudio/SSSTikTok.dev_7641546995152342293_4aa8e9de.mp4',
    platformUrl: 'https://www.tiktok.com/@mint_snot',
  },
];

export const PROJECT_TYPE_OPTIONS = [
  '2D Animation Production',
  'Animated Music Video',
  'Advertising & Commercial',
  'Short Animation',
  'Character Design / Animation',
  'Storyboarding & Background Design',
  'Creative Collaboration',
  'General Inquiry',
];
