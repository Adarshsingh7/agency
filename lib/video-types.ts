export interface VideoRequest {
  id: number;
  title: string;
  script: string;
  language: string;
  voice: string;
  audioUrl: string;
  status: 'pending' | 'done';
  score: number | null;
  claudeVerified: boolean;
  notes: string;
  videoUrl: string;
  views: number | null;
  watchSeconds: number | null;
  createdAt: string;
}

/** VIDEO_WORKFLOW.md: only a video rated above 9 is Claude verified. */
export const isVerified = (score: number | null) => score !== null && score > 9;
