export interface GearItem {
  name: string;
  category: 'Capture' | 'Stabilization' | 'Audio' | 'Edit & Grade';
  spec: string;
  purpose: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  timeline: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  icon: 'smartphone' | 'scissors' | 'palette' | 'zap';
}

export interface ExperienceItem {
  title: string;
  focus: string;
  count: string;
  summary: string;
  highlights: string[];
}

export interface ShortFilmItem {
  id: string;
  title: string;
  banner: string;
  award: string;
  role: string;
  posterUrl: string;
  credits: string;
  description: string;
}

export interface TeamPhotoItem {
  id: string;
  title: string;
  location: string;
  imageUrl: string;
  caption: string;
}

export interface StatItem {
  value: string;
  label: string;
  note?: string;
}

export const GOOGLE_DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1RQcO2rNqKWS70Uk98eJcSLZYhYRYtRRo';

export const DRIVE_SUBFOLDERS = [
  {
    label: 'Digital Marketing Reels',
    count: '29 videos',
    href: 'https://drive.google.com/drive/folders/1k4M3oYacMGUsFv1HnkCUKi3q8q00hjn8',
  },
  {
    label: 'Event Shoots',
    count: '15 videos',
    href: 'https://drive.google.com/drive/folders/1Bdc5tq6XRi-xnmu1QWJN_3Mx5gOZaGyL',
  },
  {
    label: 'Creative Reels',
    count: '12 videos',
    href: 'https://drive.google.com/drive/folders/1Y702nzR6QBE3HY1nFUZg1EEWqKsRHflu',
  },
];

export const PROFILE = {
  name: 'M Dinesh Karthik',
  shortMark: 'DK',
  role: 'Video Editor & Mobile Filmmaker',
  tagline: 'Event Reels & Digital Marketing Reels',
  location: 'Hyderabad, India',
  email: 'molletidinesh@gmail.com',
  phoneDisplay: '+91 63051 22260',
  whatsappNumber: '916305122260',
  whatsappUrl:
    'https://wa.me/916305122260?text=Hi%20Dinesh%2C%20I%27d%20love%20to%20discuss%20a%20video%20project%20for%20our%20brand.',
  availability: 'Available for Event & Brand Reel Projects',
  shortBio:
    'Passionate about creating content and video editing—specializing in Event Reels and Digital Marketing Reels shot and edited on iPhone.',
  extendedBio: [
    'I’m M Dinesh Karthik — a Hyderabad-based video editor, mobile filmmaker, and 2× award-winning short film director (IIITDM Kancheepuram). My hands-on work spans Event Reels for weddings, traditional ceremonies, and live celebrations, alongside Digital Marketing Reels for growing local brands and businesses.',
    'Working with an agile iPhone 15 Pro setup, gimbal stabilization, wireless audio, CapCut Pro, DaVinci Resolve, and VN, I bring narrative directing instincts together with platform-native editing built to hold attention and deliver fast.',
  ],
  shortFilms: [
    {
      id: 'mad-x-808',
      title: 'MAD x 808',
      banner: 'Team Skibidi Squad Presents',
      award: 'Award Winner · IIITDM',
      role: 'Story · Screenplay · Direction — Dinesh Karthik',
      posterUrl: './images/achievements/mad-x-808-poster.jpg',
      credits:
        'Writer & Asst. Director: Yashwanth · Cinematography & Editing: Chaithanya Vamsi',
      description:
        'High-tension campus short film written and directed at IIITDM Kancheepuram, blending sharp visual mood, atmospheric pacing, and collaborative team storytelling.',
    },
    {
      id: 'the-destiny',
      title: 'The DESTINY',
      banner: 'Skibidi Squad · Yash & Billa',
      award: 'Award Winner · IIITDM',
      role: 'Written & Directed by Dinesh Karthik',
      posterUrl: './images/achievements/the-destiny-poster.jpg',
      credits: 'Cast: Yash & Billa · Banner: Skibidi Squad',
      description:
        'Character-driven award-winning short film created at IIITDM Kancheepuram—showcasing narrative direction, comedic timing, and dynamic framing.',
    },
  ] satisfies ShortFilmItem[],
  teamPhotos: [
    {
      id: 'award-stage',
      title: 'Receiving the Award Trophy',
      location: 'IIITDM Kancheepuram · Stage',
      imageUrl: './images/achievements/team-award-stage.jpg',
      caption: 'Team Skibidi Squad accepting the short-film award on stage.',
    },
    {
      id: 'award-night',
      title: 'Celebration With Cast & Crew',
      location: 'IIITDM Kancheepuram · Campus',
      imageUrl: './images/achievements/team-award-night.jpg',
      caption: 'Celebrating the trophy win together after the screening night.',
    },
    {
      id: 'beach-bts',
      title: 'On-Location Team Moments',
      location: 'Behind the Scenes · Crew',
      imageUrl: './images/achievements/team-beach-bts.jpg',
      caption: 'The creative crew behind the cameras during outdoor shooting.',
    },
  ] satisfies TeamPhotoItem[],
  portraitUrl: './images/portrait-placeholder.jpg',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/', handle: '@dineshkarthik' },
    { label: 'YouTube', href: 'https://youtube.com/', handle: 'M Dinesh Karthik' },
    { label: 'Google Drive', href: GOOGLE_DRIVE_FOLDER_URL, handle: '56+ Real Edits' },
  ],
  experience: [
    {
      title: 'Digital Marketing Reels',
      focus: 'Brand Promos · Social Growth · Telugu & English Captions',
      count: '29+ Edits',
      summary:
        'Hands-on reel production and editing for local restaurants, tech/IT companies, healthcare clinics, and outdoor Hyderabad presenter campaigns.',
      highlights: [
        'Old Spice Biryani brand promos & founder story reels',
        'IKEA Hyderabad & Raidurg Metro outdoor presenter edits',
        'JAY IT Solutions & healthcare clinic educational reels',
      ],
    },
    {
      title: 'Event Reels',
      focus: 'Weddings · Pellikuthuru · Haldi · Mehndi · Cultural Shows',
      count: '15+ Edits',
      summary:
        'Fast-turnaround vertical event highlights capturing raw emotion, decor details, ceremonies, and stage energy right from the venue.',
      highlights: [
        'Traditional Telugu Pellikuthuru & Haldi ceremony cuts',
        'Wedding couple & Team Bride Mehndi highlight reels',
        'Live cultural & festival performance edits',
      ],
    },
  ] satisfies ExperienceItem[],
  stats: [
    { value: '56+', label: 'Edited Videos', note: 'Live on Google Drive' },
    { value: '2×', label: 'Award-Winning Films', note: 'IIITDM Kancheepuram' },
    { value: '29', label: 'Marketing Reels', note: 'Brands, clinics & IT' },
    { value: '15', label: 'Event Reels', note: 'Weddings & ceremonies' },
  ] satisfies StatItem[],
  services: [
    {
      number: '01',
      title: 'Digital Marketing Reels',
      tagline: 'Hook-First · Captions · Brand Growth',
      description:
        'Scroll-stopping vertical promos for restaurants, clinics, startups, and local brands—built with crisp Telugu/English subtitles, tight pacing, and clear calls to action.',
      deliverables: ['9:16 social masters', 'Dynamic captions', 'Founder & presenter cuts'],
      icon: 'scissors',
    },
    {
      number: '02',
      title: 'Event Reels & Highlights',
      tagline: 'Weddings · Ceremonies · Live Venues',
      description:
        'Agile mobile coverage and rhythmic editing for weddings, Pellikuthuru, Haldi, Mehndi, and brand events—capturing atmosphere and emotion while moving discreetly.',
      deliverables: ['On-site iPhone shoot', 'Beat-synced highlights', 'Quick event turnaround'],
      icon: 'smartphone',
    },
    {
      number: '03',
      title: 'Color Grading & Sound Design',
      tagline: 'Clean Exposure · Crisp Dialogue',
      description:
        'Balanced skin tones, warm filmic contrast in DaVinci Resolve, wireless-mic voice clarity, and subtle SFX layers that elevate mobile footage into polished edits.',
      deliverables: ['DaVinci Resolve grade', 'Clean voice mix', 'SFX & music sync'],
      icon: 'palette',
    },
    {
      number: '04',
      title: 'Fast 24–48h Turnaround',
      tagline: 'Launch-Ready · Consistent Delivery',
      description:
        'Built for active social calendars and event deadlines. Get review-ready edits fast via Google Drive so your brand or family shares highlights while the buzz is peak.',
      deliverables: ['Priority draft delivery', 'Fast revision rounds', 'Drive master handoff'],
      icon: 'zap',
    },
  ] satisfies ServiceItem[],
  gear: [
    {
      name: 'iPhone 15 Pro',
      category: 'Capture',
      spec: '4K · Mobile Cinema',
      purpose: 'Discreet, sharp handheld and gimbal capture for outdoor shoots, venues, and events.',
    },
    {
      name: '3-Axis Gimbal',
      category: 'Stabilization',
      spec: 'Smooth Motion Rig',
      purpose: 'Steady tracking shots, decor reveals, and fluid venue walkthroughs.',
    },
    {
      name: 'Wireless Mic System',
      category: 'Audio',
      spec: 'Crisp Presenter Voice',
      purpose: 'Clean dialogue for outdoor Hyderabad marketing reels, founder talks, and clinic clips.',
    },
    {
      name: 'DaVinci Resolve',
      category: 'Edit & Grade',
      spec: 'Color & Finishing',
      purpose: 'Balanced skin tones, filmic contrast, noise control, and master exports.',
    },
    {
      name: 'CapCut Pro',
      category: 'Edit & Grade',
      spec: 'Short-Form Velocity',
      purpose: 'High-retention Reels pacing, dynamic captions, speed ramps, and trending cuts.',
    },
    {
      name: 'VN Video Editor',
      category: 'Edit & Grade',
      spec: 'Rapid Field Cuts',
      purpose: 'Fast mobile assemblies and quick event reel turnarounds right after shooting.',
    },
  ] satisfies GearItem[],
  workflow: [
    {
      step: '01',
      title: 'Brief',
      description:
        'Share your event date or brand goal, reference mood, language/caption needs, and deadline so every shot has a clear purpose.',
      timeline: 'Day 0',
    },
    {
      step: '02',
      title: 'Shoot',
      description:
        'Agile on-site capture with iPhone 15 Pro, gimbal, and wireless mic—or send over your raw clips via Google Drive.',
      timeline: 'Event / Shoot Day',
    },
    {
      step: '03',
      title: 'Edit',
      description:
        'Retention-focused pacing, dynamic subtitles, DaVinci Resolve color balancing, clean audio, and music sync.',
      timeline: '24–48 Hours',
    },
    {
      step: '04',
      title: 'Deliver',
      description:
        'Ready-to-post 9:16 Reels or 16:9 highlights delivered cleanly via Google Drive for Instagram, YouTube Shorts, and ads.',
      timeline: 'Ready to Post',
    },
  ] satisfies WorkflowStep[],
};
