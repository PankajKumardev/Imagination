// Model definitions and constants for Cloudflare Workers AI

import { Model } from '@/types';

export const MODELS: Model[] = [
  {
    id: '@cf/bytedance/stable-diffusion-xl-lightning',
    name: 'SDXL Lightning',
    cost: 'FREE',
    speed: '⚡⚡⚡',
    quality: '9/10',
    bestFor: 'General purpose, fast generation',
    isBeta: true,
  },
  {
    id: '@cf/lykon/dreamshaper-8-lcm',
    name: 'Dreamshaper 8 LCM',
    cost: 'FREE',
    speed: '⚡⚡',
    quality: '8/10',
    bestFor: 'Realistic photos, portraits, products',
    isBeta: true,
  },
  {
    id: '@cf/stabilityai/stable-diffusion-xl-base-1.0',
    name: 'SDXL Base 1.0',
    cost: 'FREE',
    speed: '⚡⚡',
    quality: '8/10',
    bestFor: 'General backup, variety',
    isBeta: true,
  },
  {
    id: '@cf/black-forest-labs/flux-1-schnell',
    name: 'FLUX.1 schnell',
    cost: '50-100 neurons',
    speed: '⚡⚡⚡',
    quality: '10/10',
    bestFor: 'Premium quality when needed',
    isBeta: false,
  },
];

export const DEFAULT_MODEL = MODELS[0];

export const DIMENSION_OPTIONS = [512, 768, 1024];

export const STEPS_RANGE = { min: 2, max: 8, default: 4 };

export const GUIDANCE_RANGE = { min: 1, max: 15, default: 7.5 };

export const MAX_PROMPT_LENGTH = 500;
