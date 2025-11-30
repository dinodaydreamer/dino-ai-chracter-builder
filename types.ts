
export interface ReferenceImage {
  id: string;
  url: string; // Object URL for preview
  base64: string; // Clean base64 data for API
  mimeType: string;
  name: string;
}

export interface Scene {
  id: string;
  description: string;
  imageUrl?: string;
  status: 'idle' | 'loading' | 'success' | 'error';
  errorMsg?: string;
}

export enum AspectRatio {
  SQUARE = '1:1',
  PORTRAIT = '3:4',
  LANDSCAPE = '4:3',
  MOBILE = '9:16',
  CINEMATIC = '16:9',
}

export enum Resolution {
  RES_1K = '1K',
  RES_2K = '2K',
  RES_4K = '4K',
}

export enum ModelTier {
  BANANA = 'gemini-2.5-flash-image',
  PRO = 'gemini-3-pro-image-preview',
}

export enum StyleCategory {
  REALISTIC = 'Realistic / Live-Action',
  CINEMATIC = 'Cinematic Film',
  ANIMATION_3D = '3D Animation',
  ANIMATION_2D = '2D Animation / Anime',
  STYLIZED = 'Stylized / Art',
  GAME = 'Game / Unreal Style',
  EXPERIMENTAL = 'Experimental / Creative',
}

export interface GenConfig {
  aspectRatio: AspectRatio;
  resolution: Resolution;
  modelTier: ModelTier;
  styleCategory: StyleCategory;
  stylePreset: string;
  customStyle?: string;
}

export interface Translations {
  appSubtitle: string;
  apiKeyPlaceholder: string;
  apiKeyRequired: string;
  verifying: string;
  systemOnline: string;
  authFailed: string;
  productionConfig: string;
  modelEngine: string;
  productionType: string;
  visualStyle: string;
  customStyleLabel: string;
  customStylePlaceholder: string;
  frameRatio: string;
  resolution: string;
  castAssets: string;
  active: string;
  characterNameLabel: string;
  namePlaceholder: string;
  addReference: string;
  scriptStoryboard: string;
  shotsDetected: string;
  importTxt: string;
  scriptPlaceholder: string;
  initializeScenes: string;
  boardTimeline: string;
  addShot: string;
  renderingQueue: string;
  stopRender: string;
  batchRender: string;
  timelineEmpty: string;
  createFirstShot: string;
  processing: string;
  action: string;
  generatingFrame: string;
  noSignal: string;
  enterPrompt: string;
  error: string;
  guideTitle: string;
  close: string;
}