/** Reel engine types and constants shared by the server and the dashboard. */

export const VOICES = {
  english: [
    { id: 'Puck', style: 'Upbeat' },
    { id: 'Charon', style: 'Informative' },
    { id: 'Kore', style: 'Firm' },
    { id: 'Aoede', style: 'Breezy' },
    { id: 'Achird', style: 'Friendly' },
    { id: 'Sadaltager', style: 'Knowledgeable' },
  ],
  hindi: [
    { id: 'Kore', style: 'Firm' },
    { id: 'Sulafat', style: 'Warm' },
    { id: 'Puck', style: 'Upbeat' },
    { id: 'Charon', style: 'Informative' },
    { id: 'Achird', style: 'Friendly' },
    { id: 'Laomedeia', style: 'Upbeat' },
  ],
} as const;

export type Language = keyof typeof VOICES;
export const LANGUAGES = Object.keys(VOICES) as Language[];
export const isLanguage = (v: string): v is Language => (LANGUAGES as string[]).includes(v);
export const isVoice = (language: Language, id: string) => VOICES[language].some((v) => v.id === id);

export const STATUS_LABELS = {
  pending: 'Pending',
  processing: 'Claude is working',
  review: 'Ready for review',
  approved: 'Approved',
  failed: 'Failed',
  needs_attention: 'Needs attention',
} as const;
export type ReelStatus = keyof typeof STATUS_LABELS;

export const REJECT_CATEGORIES = ['hook', 'visuals', 'on-screen text', 'voice', 'timing', 'caption', 'other'];
export const PLATFORMS = ['youtube', 'facebook', 'instagram'] as const;
export type Platform = (typeof PLATFORMS)[number];

/** VIDEO_WORKFLOW.md: only a video rated above 9 is Claude verified. */
export const isVerified = (score: number | null) => score !== null && score > 9;

export interface ReelRef {
  url: string;
  name: string;
  purpose: 'style' | 'include';
}

export interface ReelJob {
  id: number;
  title: string;
  script: string;
  addonPrompt: string;
  language: Language;
  voice: string;
  lockScript: boolean;
  refs: ReelRef[];
  status: ReelStatus;
  version: number;
  error: string;
  views: number | null;
  watchSeconds: number | null;
  createdAt: string;
  score: number | null;
  coverUrl: string;
}

export interface ReelVersion {
  n: number;
  videoUrl: string;
  coverUrl: string;
  caption: string;
  storyboard: Record<string, unknown>;
  voice: string;
  score: number | null;
  notes: string;
  driveUrl: string;
}

export interface ReelReview {
  id: number;
  version: number;
  decision: string;
  categories: string[];
  reason: string;
}

export interface ReelPublication {
  id: number;
  version: number;
  platform: string;
  status: string;
  url: string;
  error: string;
}

export interface ReelDetail extends ReelJob {
  versions: ReelVersion[];
  reviews: ReelReview[];
  publications: ReelPublication[];
}

export interface ReelSettings {
  default_language: Language;
  voice_english: string;
  voice_hindi: string;
  daily_limit: string;
  youtube_privacy: string;
  brand_handle: string;
  brand_cta: string;
  drive_folder_id: string;
  base_prompt: string;
}
