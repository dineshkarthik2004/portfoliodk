/**
 * Real edited video portfolio sourced directly from M Dinesh Karthik's
 * public Google Drive folder ("Edits" — 56 total videos across Digital marketing,
 * Event shoots, and Reels):
 * https://drive.google.com/drive/folders/1RQcO2rNqKWS70Uk98eJcSLZYhYRYtRRo
 *
 * The featured 16:9 reel (`night-ride-featured.mp4`) is downloaded locally in
 * `public/videos/` for instant native playback. All other Drive `.mov`/`.mp4`
 * reels stream directly via Google Drive's official `/preview` embed inside
 * CinemaModal.
 */

import { GOOGLE_DRIVE_FOLDER_URL } from './profile';

export type VideoCategory =
  | 'All'
  | 'Digital Marketing'
  | 'Event Reels'
  | 'Reels';

export type AspectRatio = '9:16' | '16:9';

export interface VideoProject {
  id: string;
  title: string;
  category: Exclude<VideoCategory, 'All'>;
  aspectRatio: AspectRatio;
  driveFileId: string;
  localVideoUrl?: string;
  thumbnailUrl: string;
  client: string;
  year: string;
  role: string;
  tools: string[];
  description: string;
  isShowreel?: boolean;
}

export const VIDEO_CATEGORIES: VideoCategory[] = [
  'All',
  'Digital Marketing',
  'Event Reels',
  'Reels',
];

export function getDrivePreviewUrl(fileId: string): string | null {
  if (!fileId) return null;
  return `https://drive.google.com/file/d/${fileId.trim()}/preview`;
}

export function getDriveViewUrl(fileId: string): string {
  if (!fileId) return GOOGLE_DRIVE_FOLDER_URL;
  return `https://drive.google.com/file/d/${fileId.trim()}/view`;
}

export const VIDEOS: VideoProject[] = [
  // ── FEATURED WIDESCREEN (16:9) — REAL LOCAL MP4 + DRIVE ──────────────────
  {
    id: 'night-ride-cinema',
    title: 'Night Ride Cinematic Edit',
    category: 'Reels',
    aspectRatio: '16:9',
    driveFileId: '16z8q2E7XJEXfcZfEK1ZnZpTI4HltHY7m',
    localVideoUrl: './videos/night-ride-featured.mp4',
    thumbnailUrl: './images/drive-thumbs/16z8q2E7XJEXfcZfEK1ZnZpTI4HltHY7m.jpg',
    client: 'Personal Edit · Drive Archive',
    year: '2026',
    role: 'Mobile Cinematography & Edit',
    tools: ['iPhone 15 Pro', 'CapCut Pro', 'DaVinci Resolve'],
    description:
      'Moody widescreen night-ride sequence downloaded straight from the Google Drive portfolio—warm tungsten instrument lighting, road motion, and rhythmic pacing.',
    isShowreel: true,
  },

  // ── DIGITAL MARKETING REELS (9:16) — REAL CLIENT WORK ────────────────────
  {
    id: 'ikea-hyderabad-marketing',
    title: 'IKEA Hyderabad Presenter Reel',
    category: 'Digital Marketing',
    aspectRatio: '9:16',
    driveFileId: '11esWDbN-6s4XoVI6S_x2pLExhT8VSZkM',
    thumbnailUrl: './images/drive-thumbs/11esWDbN-6s4XoVI6S_x2pLExhT8VSZkM.jpg',
    client: 'Digital Marketing · Outdoor Campaign',
    year: '2026',
    role: 'On-Site Shoot, Wireless Audio & Caption Edit',
    tools: ['iPhone 15 Pro', 'Wireless Mic', 'CapCut Pro'],
    description:
      'Location-based Telugu digital marketing reel shot outside IKEA Hyderabad featuring crisp wireless-mic audio and bold, scroll-stopping subtitle styling.',
  },
  {
    id: 'old-spice-biryani-signage',
    title: 'Old Spice Biryani — Brand Promo',
    category: 'Digital Marketing',
    aspectRatio: '9:16',
    driveFileId: '1tix9NPXexvNrjcesvZawhZ2vjiX13Vy9',
    thumbnailUrl: './images/drive-thumbs/1tix9NPXexvNrjcesvZawhZ2vjiX13Vy9.jpg',
    client: 'Old Spice Biryani · Hyderabad',
    year: '2026',
    role: 'Mobile Shooting & Brand Reel Editing',
    tools: ['iPhone 15 Pro', 'Gimbal', 'CapCut Pro'],
    description:
      'Promotional restaurant reel highlighting storefront branding and local appeal—part of an ongoing series of digital marketing edits for Old Spice Biryani.',
  },
  {
    id: 'dm-selected-reel-c281',
    title: 'Digital Marketing Promo Reel',
    category: 'Digital Marketing',
    aspectRatio: '9:16',
    driveFileId: '1YrHJE8TMx9bfc2CSJfmgkqidEAXn15L1',
    // Auto-extracted 0:00 Drive frame is a blur-in transition; slate renders cleanly until a custom cover is added
    thumbnailUrl: '',
    client: 'Digital Marketing · Selected Edit',
    year: '2026',
    role: 'Mobile Shoot & Social Reel Editing',
    tools: ['iPhone 15 Pro', 'Wireless Mic', 'CapCut Pro'],
    description:
      'Selected digital marketing edit (`copy_C281F820`) from the Google Drive portfolio—click to stream the full vertical reel directly from Drive.',
  },
  {
    id: 'clinic-educational-reel',
    title: 'Healthcare Clinic — Doctor Talk Reel',
    category: 'Digital Marketing',
    aspectRatio: '9:16',
    driveFileId: '1oLVDx9ADsvYuf64ndsZ5XfRdwBns2EI0',
    thumbnailUrl: './images/drive-thumbs/1oLVDx9ADsvYuf64ndsZ5XfRdwBns2EI0.jpg',
    client: 'Digital Marketing · Healthcare Client',
    year: '2026',
    role: 'Talking-Head Edit & Brand Packaging',
    tools: ['CapCut Pro', 'DaVinci Resolve'],
    description:
      'Clean, trust-building medical reel cut for clarity and viewer retention with balanced skin tones, tight pacing, and branded logo overlay.',
  },
  {
    id: 'old-spice-founder-story',
    title: 'Old Spice Biryani — Founder Promise',
    category: 'Digital Marketing',
    aspectRatio: '9:16',
    driveFileId: '12uo_leLmcTIOV99XLEUiybdXayjM7J1y',
    thumbnailUrl: './images/drive-thumbs/12uo_leLmcTIOV99XLEUiybdXayjM7J1y.jpg',
    client: 'Old Spice Biryani · Hyderabad',
    year: '2026',
    role: 'Shoot, Edit & Brand Trust Packaging',
    tools: ['iPhone 15 Pro', 'Wireless Mic', 'CapCut Pro'],
    description:
      'Founder-led marketing reel focusing on ingredient quality and brand authenticity (wood-fire cooking, zero artificial colors), formatted for Instagram Reels.',
  },

  // ── EVENT REELS (9:16) — REAL WEDDING & CELEBRATION COVERAGE ────────────
  {
    id: 'pellikuthuru-selected-1bb4',
    title: 'Pellikuthuru & Haldi Ceremony',
    category: 'Event Reels',
    aspectRatio: '9:16',
    driveFileId: '10Zb8zKqGWQLDUfPm9FrbOi_uBINQFYJw',
    // Auto-extracted 0:00 Drive frame is a dark fade-in; slate renders cleanly until a custom cover is added
    thumbnailUrl: '',
    client: 'Event Shoot · Ceremony Highlight',
    year: '2026',
    role: 'On-Site Mobile Videography & Edit',
    tools: ['iPhone 15 Pro', 'Gimbal', 'CapCut Pro'],
    description:
      'Selected ceremony highlight reel (`copy_1BB43C95`) from the Event Shoots folder—click to watch the full vertical cut directly from Google Drive.',
  },
  {
    id: 'pellikuthuru-welcome-3341',
    title: 'Pellikuthuru Ceremony — Welcome Reel',
    category: 'Event Reels',
    aspectRatio: '9:16',
    driveFileId: '1y-z0kk2jPvYXVR7NKbujFhzK5GbfZxwv',
    thumbnailUrl: './images/drive-thumbs/1y-z0kk2jPvYXVR7NKbujFhzK5GbfZxwv.jpg',
    client: 'Event Shoot · Traditional Ceremony',
    year: '2026',
    role: 'Event Reel Shoot & Edit',
    tools: ['iPhone 15 Pro', 'Gimbal', 'CapCut Pro'],
    description:
      'Traditional Pellikuthuru ceremony reel (`copy_3341FB55`) opening on floral welcome decor and celebration highlights—edited for fast Instagram sharing.',
  },
  {
    id: 'bridal-floral-0ecf',
    title: 'Bridal & Floral Portrait Reel',
    category: 'Event Reels',
    aspectRatio: '9:16',
    driveFileId: '1ryWhjvBFzCwu93Vh8W0Inwst-ZPIMZUf',
    thumbnailUrl: './images/drive-thumbs/1ryWhjvBFzCwu93Vh8W0Inwst-ZPIMZUf.jpg',
    client: 'Event Shoot · Bridal Highlight',
    year: '2026',
    role: 'Mobile Shoot & Fast-Turnaround Edit',
    tools: ['iPhone 15 Pro', 'CapCut Pro'],
    description:
      'Bright floral bridal portrait reel (`copy_0ECF8449`) capturing intricate marigold & daisy staging details and expressive ceremony moments.',
  },
  {
    id: 'forever-starts-wedding',
    title: 'Wedding Couple Highlight Reel',
    category: 'Event Reels',
    aspectRatio: '9:16',
    driveFileId: '1-wOzuseRcergNlnRRq2JiGeNZkuoYZgx',
    thumbnailUrl: './images/drive-thumbs/1-wOzuseRcergNlnRRq2JiGeNZkuoYZgx.jpg',
    client: 'Event Shoot · Wedding Coverage',
    year: '2026',
    role: 'Event Reel Editor',
    tools: ['CapCut Pro', 'DaVinci Resolve', 'VN'],
    description:
      'Warm celebratory wedding highlight reel featuring clean typography overlays, smooth transitions, and music-synced emotional moments.',
  },
  {
    id: 'haldi-decor-showcase',
    title: 'Haldi Mandap & Decor Showcase',
    category: 'Event Reels',
    aspectRatio: '9:16',
    driveFileId: '14wbKMTuqnH1OxTHH3TLwDmy0tzOpQzuf',
    thumbnailUrl: './images/drive-thumbs/14wbKMTuqnH1OxTHH3TLwDmy0tzOpQzuf.jpg',
    client: 'Event Shoot · Decor Highlight',
    year: '2026',
    role: 'Gimbal Walkthrough & Color Polish',
    tools: ['iPhone 15 Pro', 'Gimbal', 'VN'],
    description:
      'Smooth stabilized event decor walkthrough capturing brass vessels, marigold florals, and bright yellow ceremony styling.',
  },

  // ── CREATIVE REELS (9:16) — PERSONAL & CULTURAL EDITS ───────────────────
  {
    id: 'cultural-performance-reel',
    title: 'Cultural Festival Performance Reel',
    category: 'Reels',
    aspectRatio: '9:16',
    driveFileId: '1VI0JjYvFqCKb5kCcNa-RyNh--mDxNv7j',
    thumbnailUrl: './images/drive-thumbs/1VI0JjYvFqCKb5kCcNa-RyNh--mDxNv7j.jpg',
    client: 'Festival & Cultural Edit',
    year: '2026',
    role: 'Reel Editor & Rhythm Cuts',
    tools: ['CapCut Pro', 'VN'],
    description:
      'High-energy festival stage edit driven by bold reds, expressive close-ups, and beat-matched cuts built for maximum short-form engagement.',
  },
  {
    id: 'skillor-alpha-68fd',
    title: 'Skillor Alpha — Selected Reel',
    category: 'Reels',
    aspectRatio: '9:16',
    driveFileId: '1fmorcdVmLXfwOmthOAs7NRqQZuAXzXxV',
    thumbnailUrl: './images/drive-thumbs/1fmorcdVmLXfwOmthOAs7NRqQZuAXzXxV.jpg',
    client: 'Creative Reel · Drive Archive',
    year: '2026',
    role: 'Shot & Edited on iPhone',
    tools: ['iPhone 15 Pro', 'CapCut Pro', 'VN'],
    description:
      'Selected vertical reel (`copy_68FDB63E`) from the Reels archive featuring Skillor Alpha branding—click to watch the full cut directly from Drive.',
  },
];
