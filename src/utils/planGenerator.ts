import cropPlansJson from "../data/cropPlans.json";
import diseasesJson from "../data/diseases.json";
import type {
  BilingualText,
  CropInfo,
  CropPlanData,
  DiseaseInfo,
  FarmingMode,
  GeneratedCropPlan,
  ScanHistoryItem,
  SoilPreset,
  SoilReadings,
} from "../types";
import { scoreCropSuitability } from "./cropScorer";

const CROP_PLANS = cropPlansJson as Record<string, CropPlanData>;
const DISEASES = diseasesJson as Record<string, DiseaseInfo>;

export function generatePersonalizedPlan(params: {
  crop: CropInfo;
  mode: FarmingMode;
  soil: SoilReadings;
  preset?: SoilPreset;
  recentScans?: ScanHistoryItem[];
}): GeneratedCropPlan {
  const { crop, mode, soil, preset, recentScans = [] } = params;
  const suitability = scoreCropSuitability(crop, soil);
  const planData = CROP_PLANS[crop.id];
  const modePlan = planData.modes[mode];

  const soilAdjustments: BilingualText[] = [];

  // pH alerts
  if (soil.ph < 5.8) {
    soilAdjustments.push({
      en: `Low soil pH (${soil.ph.toFixed(1)}): Apply agricultural lime (250–400 kg/ha depending on buffer test) 2–3 weeks before sowing to unlock P and Ca.`,
      kn: `ಕಡಿಮೆ ಮಣ್ಣಿನ pH (${soil.ph.toFixed(1)}): ಬಿತ್ತನೆಗೆ 2–3 ವಾರ ಮುನ್ನ ಕೃಷಿ ಸುಣ್ಣ (250–400 ಕೆಜಿ/ಹೆ) ಸೇರಿಸಿ ಪೋಷಕಾಂಶ ಲಭ್ಯತೆ ಹೆಚ್ಚಿಸಿ.`,
    });
  } else if (soil.ph > 7.9) {
    soilAdjustments.push({
      en: `Alkaline pH (${soil.ph.toFixed(1)}): Add FYM/compost + gypsum (250 kg/ha) and chelated Fe/Zn to prevent micronutrient lockup.`,
      kn: `ಕ್ಷಾರೀಯ pH (${soil.ph.toFixed(1)}): ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ + ಜಿಪ್ಸಮ್ (250 ಕೆಜಿ/ಹೆ) ಮತ್ತು ಕಬ್ಬಿಣ/ಜಿಂಕ್ ನೀಡಿ.`,
    });
  }

  // Mode-matched Nitrogen note
  if (soil.n < crop.ranges.n.min) {
    if (mode === "organic") {
      soilAdjustments.push({
        en: `Nitrogen deficit (${soil.n} vs ${crop.ranges.n.min}+ kg/ha): Enrich FYM with Rhizobium/Azospirillum bio-fertilizers and apply Jeevamrutha / vermicompost splits.`,
        kn: `ಸಾರಜನಕ ಕೊರತೆ (${soil.n} vs ${crop.ranges.n.min}+ kg/ha): ಸಾವಯವ ಪದ್ಧತಿಯಲ್ಲಿ ರೈಜೋಬಿಯಂ/ಅಜೋಸ್ಪೈರಿಲಮ್ ಮತ್ತು ಎರೆಹುಳು ಗೊಬ್ಬರ ಹೆಚ್ಚಿಸಿ.`,
      });
    } else if (mode === "low_input") {
      soilAdjustments.push({
        en: `Low Nitrogen (${soil.n} kg/ha): Intercrop a legume (greengram/soybean) or use a single timed Urea split at 25–30 days after good rain.`,
        kn: `ಕಡಿಮೆ ಸಾರಜನಕ (${soil.n} kg/ha): ದ್ವಿದಳ ಧಾನ್ಯ ಅಂತರಬೆಳೆ ಅಥವಾ 25–30ನೇ ದಿನ ಮಳೆಯ ನಂತರ ಒಮ್ಮೆ ಯೂರಿಯಾ ಕೊಡಿ.`,
      });
    } else {
      soilAdjustments.push({
        en: `Nitrogen below target (${soil.n} vs ${crop.ranges.n.min}–${crop.ranges.n.max} kg/ha): Increase split N top-dressing at vegetative and pre-flowering stages.`,
        kn: `ಸಾರಜನಕ ಗುರಿಗಿಂತ ಕಡಿಮೆ (${soil.n} vs ${crop.ranges.n.min}–${crop.ranges.n.max} kg/ha): ಬೆಳವಣಿಗೆ ಮತ್ತು ಹೂವು ಹಂತದಲ್ಲಿ ಸಾರಜನಕ ಹೆಚ್ಚಿಸಿ.`,
      });
    }
  } else if (soil.n > crop.ranges.n.max) {
    soilAdjustments.push({
      en: `High soil Nitrogen (${soil.n} kg/ha): Cut basal N by 25–30% to prevent soft succulent foliage that attracts pests and fungal blights.`,
      kn: `ಮಣ್ಣಿನಲ್ಲಿ ಸಾರಜನಕ ಹೆಚ್ಚಾಗಿದೆ (${soil.n} kg/ha): ಆರಂಭಿಕ ಸಾರಜನಕವನ್ನು 25–30% ಕಡಿಮೆ ಮಾಡಿ ಕೀಟ/ರೋಗ ತಡೆಯಿರಿ.`,
    });
  }

  // P & K adjustments
  if (soil.p < crop.ranges.p.min) {
    soilAdjustments.push({
      en: `Low Phosphorus (${soil.p} kg/ha): Place basal P (or rock phosphate + PSB in organic mode) 5 cm below seed row for stronger early roots.`,
      kn: `ರಂಜಕ ಕೊರತೆ (${soil.p} kg/ha): ಬೇರು ಬಲಪಡಿಸಲು ಬಿತ್ತನೆ ಸಾಲಿನ ಕೆಳಗೆ ರಂಜಕ (ಅಥವಾ PSB) ನೀಡಿ.`,
    });
  }
  if (soil.k < crop.ranges.k.min) {
    soilAdjustments.push({
      en: `Low Potassium (${soil.k} kg/ha): Supplement Potash / wood ash / banana pseudostem ash to improve drought tolerance & disease resistance.`,
      kn: `ಪೊಟ್ಯಾಷ್ ಕೊರತೆ (${soil.k} kg/ha): ಬರ ಮತ್ತು ರೋಗ ನಿರೋಧಕತೆಗೆ ಪೊಟ್ಯಾಷ್ ಅಥವಾ ಬೂದಿ ಸೇರಿಸಿ.`,
    });
  }

  // Rainfall / humidity adjustments
  if (soil.rainfall > crop.ranges.rainfall.max || soil.humidity > 75) {
    soilAdjustments.push({
      en: `High moisture alert (${soil.rainfall} mm rain, ${soil.humidity}% humidity): Sow on raised beds / BBF with field drains and maintain wide row spacing.`,
      kn: `ಅಧಿಕ ತೇವಾಂಶ ಎಚ್ಚರಿಕೆ (${soil.rainfall} mm ಮಳೆ, ${soil.humidity}% ತೇವಾಂಶ): ಏರು ಮಡಿ, ಬಸಿದುಹೋಗುವ ಕಾಲುವೆ ಮತ್ತು ಅಗಲ ಸಾಲು ಬಳಸಿ.`,
    });
  } else if (soil.rainfall < crop.ranges.rainfall.min) {
    soilAdjustments.push({
      en: `Low rainfall (${soil.rainfall} mm): Adopt alternate-furrow irrigation or drip + dry straw mulch to reduce soil evaporation by 30%.`,
      kn: `ಕಡಿಮೆ ಮಳೆ (${soil.rainfall} mm): ಹನಿ ಅಥವಾ ಪರ್ಯಾಯ ಸಾಲು ನೀರಾವರಿ ಹಾಗೂ ಹುಲ್ಲಿನ ಮಲ್ಚಿಂಗ್ ಮಾಡಿ.`,
    });
  }

  if (soilAdjustments.length === 0) {
    soilAdjustments.push({
      en: "Your soil NPK, pH, and climate readings match this crop well — follow the standard stage schedule below.",
      kn: "ನಿಮ್ಮ ಮಣ್ಣಿನ NPK, pH ಮತ್ತು ಹವಾಮಾನ ಈ ಬೆಳೆಗೆ ಉತ್ತಮವಾಗಿ ಹೊಂದುತ್ತದೆ — ಕೆಳಗಿನ ಹಂತದ ವೇಳಾಪಟ್ಟಿ ಅನುಸರಿಸಿ.",
    });
  }

  // Disease Watch from recent localStorage scans
  const diseaseWatch: BilingualText[] = [];
  const matchingScan = recentScans.find((scan) => {
    if (scan.result.status !== "confident") return false;
    const info = DISEASES[scan.result.topPrediction.label];
    return info && info.cropId === crop.id && !info.isHealthy;
  });

  if (matchingScan) {
    const info = DISEASES[matchingScan.result.topPrediction.label];
    const confPct = (matchingScan.result.topPrediction.probability * 100).toFixed(0);
    diseaseWatch.push({
      en: `Recent Scan Alert (${confPct}% match): ${info.diseaseName.en} detected on ${crop.name.en}. Action: ${info.organicRemedies.en[0]}`,
      kn: `ಇತ್ತೀಚಿನ ಸ್ಕ್ಯಾನ್ ಎಚ್ಚರಿಕೆ (${confPct}%): ${crop.name.kn} ಬೆಳೆಯಲ್ಲಿ ${info.diseaseName.kn} ಪತ್ತೆಯಾಗಿದೆ. ಕ್ರಮ: ${info.organicRemedies.kn[0]}`,
    });
  } else if (soil.humidity >= 72) {
    diseaseWatch.push({
      en: `High Humidity (${soil.humidity}%): Scout lower leaves weekly for fungal blight/rust and apply preventive Trichoderma or neem spray.`,
      kn: `ಅಧಿಕ ತೇವಾಂಶ (${soil.humidity}%): ಪ್ರತಿ ವಾರ ಎಲೆ ಕಮರು/ತುಕ್ಕು ರೋಗ ಪರಿಶೀಲಿಸಿ ಟ್ರೈಕೋಡರ್ಮಾ ಅಥವಾ ಬೇವು ಸಿಂಪಡಿಸಿ.`,
    });
  } else {
    diseaseWatch.push({
      en: `Routine Watch: Inspect leaf undersides every 7–10 days and confirm any chemical spray dosage with your local KVK.`,
      kn: `ನಿಯಮಿತ ಎಚ್ಚರಿಕೆ: ಪ್ರತಿ 7–10 ದಿನಕ್ಕೊಮ್ಮೆ ಎಲೆಯ ಕೆಳಭಾಗ ಪರೀಕ್ಷಿಸಿ; ರಾಸಾಯನಿಕ ಪ್ರಮಾಣವನ್ನು KVK ಯಿಂದ ಖಚಿತಪಡಿಸಿ.`,
    });
  }

  return {
    id: `${crop.id}_${mode}_${Date.now()}`,
    createdAt: new Date().toISOString(),
    crop,
    mode,
    soil: { ...soil },
    presetName: preset?.name,
    suitabilityScore: suitability.score,
    seedType: modePlan.seedType,
    durationDays: modePlan.durationDays,
    inputLevel: modePlan.inputLevel,
    expectedYield: modePlan.expectedYield,
    soilAdjustments,
    diseaseWatch,
    diseaseChecklist: planData.diseaseChecklist,
    stages: modePlan.stages,
  };
}
