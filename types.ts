export interface BodyMeasurements {
  height: number;
  weight: number;
  chest: number;
  waist: number;
  hips: number;
  shoulder: number;
  armLength: number;
  inseam: number;
  date?: string; // For history
}

export interface MeasurementHistory {
  date: string;
  measurements: BodyMeasurements;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  category: 'top' | 'bottom' | 'full';
  fitType: 'slim' | 'regular' | 'oversized';
  measurements: {
    chest?: number;
    waist?: number;
    hips?: number;
    length?: number;
  };
}

export interface SizeConversion {
  br: string;
  us: string;
  eu: string;
  numeric: string; // 36-58
}

export interface FitRecommendation {
  recommendedSize: string; // Base recommendation
  sizeConversions: SizeConversion;
  fitScore: number; // 0-100
  analysis: string; // The "Salesperson" text
  fitMap: {
    chest: 'tight' | 'perfect' | 'loose';
    waist: 'tight' | 'perfect' | 'loose';
    hips: 'tight' | 'perfect' | 'loose';
  };
}

export interface QualityCheckResult {
  isGood: boolean;
  checks: {
    lighting: 'ok' | 'bad';
    posture: 'ok' | 'bad';
    clothing: 'ok' | 'bad';
    background: 'ok' | 'bad';
  };
  feedback: string[];
}

export type ViewState = 'home' | 'camera-measure' | 'manual-measure' | 'fitting-room' | 'dashboard' | 'profile' | 'pricing';
