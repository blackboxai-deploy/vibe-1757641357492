// TypeScript definitions for AI Video Generation App

export interface VideoGenerationRequest {
  prompt: string;
  duration?: number;
  aspectRatio?: string;
  style?: string;
}

export interface VideoGenerationResponse {
  success: boolean;
  videoUrl?: string;
  error?: string;
  jobId?: string;
  status?: 'processing' | 'completed' | 'failed';
  message?: string;
}

export interface GeneratedVideo {
  id: string;
  prompt: string;
  videoUrl: string;
  thumbnail?: string;
  createdAt: string;
  duration?: number;
  aspectRatio?: string;
  style?: string;
  status: 'completed' | 'processing' | 'failed';
}

export interface GenerationProgress {
  jobId: string;
  status: 'processing' | 'completed' | 'failed';
  progress?: number;
  message?: string;
  estimatedTime?: number;
}

export interface AppSettings {
  systemPrompt: string;
  defaultDuration: number;
  defaultAspectRatio: string;
  maxHistoryItems: number;
}

export type VideoAspectRatio = '16:9' | '9:16' | '1:1' | '4:3' | '21:9';
export type VideoDuration = 5 | 10 | 15 | 30;