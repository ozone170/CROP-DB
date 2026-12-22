import cropsJson from "../data/crops.json";
import type {
  BilingualText,
  CropInfo,
  CropSuitabilityScore,
  FactorNote,
  NutrientRange,
  SoilReadings,
} from "../types";

const CROPS = cropsJson.crops as CropInfo[];

const PARAM_LABELS: Record<keyof SoilReadings, BilingualText> = {
  n: { en: "Nitrogen (N)", kn: "ಸಾರಜನಕ (N)" },
  p: { en: "Phosphorus (P)", kn: "ರಂಜಕ (P)" },
  k: { en: "Potassium (K)", kn: "ಪೊಟ್ಯಾಷ್ (K)" },
  ph: { en: "Soil pH", kn: "ಮಣ್ಣಿನ pH" },
  rainfall: { en: "Rainfall", kn: "ಮಳೆ" },
  temperature: { en: "Temperature", kn: "ತಾಪಮಾನ" },
  humidity: { en: "Humidity", kn: "ತೇವಾಂಶ" },
};

function scoreSingleParameter(value: number, range: NutrientRange): number {
  if (value >= range.min && value <= range.max) return 1;
  const span = Math.max(range.max - range.min, 0.5);
  const dist = value < range.min ? range.min - value : value - range.max;
  // Smooth falloff: up to 1.5x span outside ideal gradually drops to 0.05
  return Math.max(0.05, 1 - dist / (span * 1.4));
}

function buildFixTip(
  param: keyof SoilReadings,
  value: number,
  range: NutrientRange
): BilingualText {
  const low = value < range.min;
  switch (param) {
    case "ph":
      return low
        ? {
            en: `pH ${value.toFixed(1)} is acidic (< ${range.min}). Apply agricultural lime / dolomite based on KVK soil test.`,
            kn: `pH ${value.toFixed(1)} ಆಮ್ಲೀಯವಾಗಿದೆ (< ${range.min}). KVK ಮಣ್ಣು ಪರೀಕ್ಷೆಯಂತೆ ಕೃಷಿ ಸುಣ್ಣ / ಡಾಲೋಮೈಟ್ ಬಳಸಿ.`,
          }
        : {
            en: `pH ${value.toFixed(1)} is alkaline (> ${range.max}). Incorporate FYM, pressmud, or gypsum with good drainage.`,
            kn: `pH ${value.toFixed(1)} ಕ್ಷಾರೀಯವಾಗಿದೆ (> ${range.max}). ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ, ಪ್ರೆಸ್‌ಮಡ್ ಅಥವಾ ಜಿಪ್ಸಮ್ ಸೇರಿಸಿ.`,
          };
    case "n":
      return low
        ? {
            en: `Nitrogen is low (${value} vs ${range.min}–${range.max} kg/ha). Split N doses or add compost/Rhizobium.`,
            kn: `ಸಾರಜನಕ ಕಡಿಮೆಯಿದೆ (${value} vs ${range.min}–${range.max} kg/ha). ಹಂತ ಹಂತವಾಗಿ N ಅಥವಾ ಕಾಂಪೋಸ್ಟ್ ಕೊಡಿ.`,
          }
        : {
            en: `High Nitrogen (${value} kg/ha). Skip basal urea to avoid excessive leafy growth & lodging.`,
            kn: `ಸಾರಜನಕ ಹೆಚ್ಚಾಗಿದೆ (${value} kg/ha). ಆರಂಭಿಕ ಯೂರಿಯಾ ಕಡಿಮೆ ಮಾಡಿ.`,
          };
    case "p":
      return low
        ? {
            en: `Phosphorus is low (${value} vs ${range.min}–${range.max} kg/ha). Band-place basal P or PSB bio-fertilizer.`,
            kn: `ರಂಜಕ ಕಡಿಮೆಯಿದೆ (${value} vs ${range.min}–${range.max} kg/ha). ಮೂಲ ರಂಜಕ ಅಥವಾ PSB ಬಳಸಿ.`,
          }
        : {
            en: `High Phosphorus (${value} kg/ha). Reduce basal DAP and pair with zinc/organic matter.`,
            kn: `ರಂಜಕ ಹೆಚ್ಚಾಗಿದೆ (${value} kg/ha). ಮೂಲ DAP ಪ್ರಮಾಣ ಕಡಿಮೆ ಮಾಡಿ.`,
          };
    case "k":
      return low
        ? {
            en: `Potassium is low (${value} vs ${range.min}–${range.max} kg/ha). Add MOP / wood ash for stalk & disease strength.`,
            kn: `ಪೊಟ್ಯಾಷ್ ಕಡಿಮೆಯಿದೆ (${value} vs ${range.min}–${range.max} kg/ha). MOP ಅಥವಾ ಬೂದಿ ಬಳಸಿ.`,
          }
        : {
            en: `High Potassium (${value} kg/ha). Reduce extra K top-dressing.`,
            kn: `ಪೊಟ್ಯಾಷ್ ಹೆಚ್ಚಾಗಿದೆ (${value} kg/ha). ಹೆಚ್ಚುವರಿ ಪೊಟ್ಯಾಷ್ ತಪ್ಪಿಸಿ.`,
          };
    case "rainfall":
      return low
        ? {
            en: `Rainfall (${value} mm) is below ${range.min} mm. Plan drip/protective irrigation + straw mulching.`,
            kn: `ಮಳೆ (${value} mm) ಕಡಿಮೆಯಿದೆ (${range.min} mm ಗಿಂತ ಕಡಿಮೆ). ಹನಿ ನೀರಾವರಿ ಮತ್ತು ಮಲ್ಚಿಂಗ್ ಮಾಡಿ.`,
          }
        : {
            en: `High rainfall (${value} mm > ${range.max} mm). Use raised beds / BBF and open drainage channels.`,
            kn: `ಅಧಿಕ ಮಳೆ (${value} mm > ${range.max} mm). ಏರು ಮಡಿ ಮತ್ತು ನೀರು ಬಸಿದುಹೋಗುವ ಕಾಲುವೆ ಮಾಡಿ.`,
          };
    case "temperature":
      return low
        ? {
            en: `Cooler temp (${value}°C < ${range.min}°C). Expect slower germination; sow at warmer midday soil window.`,
            kn: `ತಾಪಮಾನ ಕಡಿಮೆಯಿದೆ (${value}°C < ${range.min}°C). ಮೊಳಕೆ ನಿಧಾನವಾಗಬಹುದು.`,
          }
        : {
            en: `Warm temp (${value}°C > ${range.max}°C). Mulch soil surface and irrigate early morning/evening.`,
            kn: `ಬಿಸಿ ತಾಪಮಾನ (${value}°C > ${range.max}°C). ಮಲ್ಚಿಂಗ್ ಮತ್ತು ಬೆಳಗ್ಗೆ/ಸಂಜೆ ನೀರಾವರಿ ಮಾಡಿ.`,
          };
    case "humidity":
      return low
        ? {
            en: `Dry air (${value}% < ${range.min}%). Watch for mites & moisture stress; maintain mulch.`,
            kn: `ಒಣ ಹವೆ (${value}% < ${range.min}%). ಜೇಡ ಹುಳು ಮತ್ತು ತೇವಾಂಶ ಕೊರತೆ ಗಮನಿಸಿ.`,
          }
        : {
            en: `High humidity (${value}% > ${range.max}%). Fungal blight risk rises—keep wider spacing & airflow.`,
            kn: `ಅಧಿಕ ತೇವಾಂಶ (${value}% > ${range.max}%). ಶಿಲೀಂಧ್ರ ರೋಗ ತಡೆಯಲು ಗಿಡಗಳ ನಡುವೆ ಅಂತರವಿಡಿ.`,
          };
  }
}

export function scoreCropSuitability(
  crop: CropInfo,
  soil: SoilReadings
): CropSuitabilityScore {
  const params = Object.keys(crop.ranges) as (keyof SoilReadings)[];
  let weightedSum = 0;
  let weightTotal = 0;
  const matchingFactors: FactorNote[] = [];
  const limitingFactors: FactorNote[] = [];

  for (const param of params) {
    const range = crop.ranges[param];
    const value = soil[param];
    const paramScore = scoreSingleParameter(value, range);
    weightedSum += paramScore * range.weight;
    weightTotal += range.weight;

    const note: FactorNote = {
      parameter: param,
      label: PARAM_LABELS[param],
      value,
      unit: range.unit,
      idealRange: `${range.min}–${range.max} ${range.unit}`,
    };

    if (value >= range.min && value <= range.max) {
      matchingFactors.push(note);
    } else {
      note.tip = buildFixTip(param, value, range);
      limitingFactors.push(note);
    }
  }

  const score = Math.round((weightedSum / (weightTotal || 1)) * 100);
  return {
    crop,
    score: Math.max(0, Math.min(100, score)),
    matchingFactors,
    limitingFactors,
  };
}

export function rankAllCrops(soil: SoilReadings): CropSuitabilityScore[] {
  return CROPS.map((crop) => scoreCropSuitability(crop, soil)).sort(
    (a, b) => b.score - a.score
  );
}
