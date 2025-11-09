// TypeScript types for the Cloudflare AI Image Generator

export interface Model {
  id: string;
  name: string;
  cost: string; // "FREE" or "50-100 neurons"
  speed: string; // "⚡⚡⚡"
  quality: string; // "9/10"
  bestFor: string;
  isBeta: boolean;
}

export interface GenerateRequest {
  model: string;
  prompt: string;
  steps?: number;
  width?: number;
  height?: number;
  guidance?: number;
  seed?: number;
}

export interface GenerateResponse {
  success: boolean;
  image?: string; // Base64 encoded image
  contentType?: string; // MIME type of the image
  metadata?: {
    model: string;
    generationTime: number; // in ms
    cost: string; // "FREE" or "X neurons"
    dimensions: string; // "1024x1024"
  };
  error?: string;
}

export interface ModelsResponse {
  models: Model[];
}
