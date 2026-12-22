export type Lang = "en" | "kn";
export type FarmingMode = "high_yield" | "organic" | "low_input";

export interface BilingualText {
  en: string;
  kn: string;
}

export interface BilingualList {
  en: string[];
  kn: string[];
}

export interface SoilReadings {
  n: number;
  p: number;
  k: number;
  ph: number;
  rainfall: number;
  temperature: number;
  humidity: number;
}

export interface SoilPreset {
  id: string;
  name: BilingualText;
  subtitle: BilingualText;
  sharePercent: number;
  readings: SoilReadings;
}

export interface NutrientRange {
  min: number;
  max: number;
  unit: string;
  weight: number;
}

export interface CropInfo {
  id: string;
  name: BilingualText;
  season: BilingualText;
  emoji: string;
  plantVillageKeys: string[];
  ranges: {
    n: NutrientRange;
    p: NutrientRange;
    k: NutrientRange;
    ph: NutrientRange;
    rainfall: NutrientRange;
    temperature: NutrientRange;
    humidity: NutrientRange;
  };
}

export interface DiseaseInfo {
  id: string;
  cropId: string | null;
  isHealthy: boolean;
  cropName: BilingualText;
  diseaseName: BilingualText;
  symptoms: BilingualText;
  organicRemedies: BilingualList;
  preventionTips: BilingualList;
  chemicalGuidance: BilingualText;
}

export interface PlanStage {
  stage: BilingualText;
  window: string;
  tasks: BilingualText;
  nutritionWater: BilingualText;
}

export interface ModePlan {
  mode: FarmingMode;
  seedType: BilingualText;
  durationDays: number;
  inputLevel: BilingualText;
  expectedYield: BilingualText;
  stages: PlanStage[];
}

export interface CropPlanData {
  cropId: string;
  durationDays: number;
  diseaseChecklist: BilingualList;
  modes: Record<FarmingMode, ModePlan>;
}

export interface PredictionItem {
  label: string;
  probability: number;
}

export interface ScanPredictionResult {
  status: "confident" | "uncertain";
  topPrediction: PredictionItem;
  top3: PredictionItem[];
  threshold: number;
  isDemoPreview: boolean;
  inferenceMs: number;
}

export interface ScanHistoryItem {
  id: string;
  timestamp: string;
  imageName: string;
  imageThumb?: string;
  result: ScanPredictionResult;
}

export interface FactorNote {
  parameter: keyof SoilReadings;
  label: BilingualText;
  value: number;
  unit: string;
  idealRange: string;
  tip?: BilingualText;
}

export interface CropSuitabilityScore {
  crop: CropInfo;
  score: number;
  matchingFactors: FactorNote[];
  limitingFactors: FactorNote[];
}

export interface GeneratedCropPlan {
  id: string;
  createdAt: string;
  crop: CropInfo;
  mode: FarmingMode;
  soil: SoilReadings;
  presetName?: BilingualText;
  suitabilityScore: number;
  seedType: BilingualText;
  durationDays: number;
  inputLevel: BilingualText;
  expectedYield: BilingualText;
  soilAdjustments: BilingualText[];
  diseaseWatch: BilingualText[];
  diseaseChecklist: BilingualList;
  stages: PlanStage[];
}
