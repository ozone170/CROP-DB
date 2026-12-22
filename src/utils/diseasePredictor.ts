import * as ort from "onnxruntime-web/wasm";
import type { PredictionItem, ScanPredictionResult } from "../types";

export interface ModelMeta {
  model_id: string;
  base_model: string;
  dataset: string;
  license: string;
  input_name: string;
  output_name: string;
  input_size: number;
  image_mean: [number, number, number];
  image_std: [number, number, number];
  confidence_threshold: number;
  num_classes: number;
  id2label: Record<string, string>;
}

interface PredictorState {
  meta: ModelMeta;
  session: ort.InferenceSession | null;
  isDemoPreview: boolean;
}

const FALLBACK_META: ModelMeta = {
  model_id: "neghani/plantvillage-mobilenetv2",
  base_model: "google/mobilenet_v2_1.0_224",
  dataset: "abdallahalidev/plantvillage-dataset",
  license: "Apache-2.0",
  input_name: "pixel_values",
  output_name: "logits",
  input_size: 224,
  image_mean: [0.5, 0.5, 0.5],
  image_std: [0.5, 0.5, 0.5],
  confidence_threshold: 0.5,
  num_classes: 38,
  id2label: {
    "10": "Corn_(maize)___healthy",
    "20": "Potato___Early_blight",
    "21": "Potato___Late_blight",
    "24": "Soybean___healthy",
    "29": "Tomato___Early_blight",
    "30": "Tomato___Late_blight",
    "37": "Tomato___healthy",
  },
};

let cachedState: PredictorState | null = null;
let loadingPromise: Promise<PredictorState> | null = null;

function configureOrtEnv(): void {
  ort.env.wasm.wasmPaths = "/ort/";
  ort.env.wasm.numThreads = 1;
}

export async function getPredictorState(): Promise<PredictorState> {
  if (cachedState) return cachedState;
  if (loadingPromise) return loadingPromise;

  loadingPromise = (async () => {
    configureOrtEnv();
    let meta = FALLBACK_META;

    try {
      const metaRes = await fetch("/model/model_meta.json");
      if (metaRes.ok) {
        meta = (await metaRes.json()) as ModelMeta;
      }
    } catch {
      // Fallback meta kept if fetch fails
    }

    try {
      const headRes = await fetch("/model/plant_disease.onnx", { method: "HEAD" });
      if (!headRes.ok) {
        throw new Error(`Model file unavailable (${headRes.status})`);
      }

      const session = await ort.InferenceSession.create("/model/plant_disease.onnx", {
        executionProviders: ["wasm"],
        graphOptimizationLevel: "all",
      });
      cachedState = { meta, session, isDemoPreview: false };
      return cachedState;
    } catch (err) {
      console.warn("ONNX model unavailable, using Demo Preview Mode fallback:", err);
      cachedState = { meta, session: null, isDemoPreview: true };
      return cachedState;
    } finally {
      loadingPromise = null;
    }
  })();

  return loadingPromise;
}

export function softmax(logits: Float32Array | number[]): number[] {
  let max = -Infinity;
  for (let i = 0; i < logits.length; i++) {
    if (logits[i] > max) max = logits[i];
  }
  const exps = new Array<number>(logits.length);
  let sum = 0;
  for (let i = 0; i < logits.length; i++) {
    const val = Math.exp(logits[i] - max);
    exps[i] = val;
    sum += val;
  }
  for (let i = 0; i < logits.length; i++) {
    exps[i] /= sum;
  }
  return exps;
}

function preprocessImageToNCHW(
  source: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement,
  size: number,
  mean: [number, number, number],
  std: [number, number, number]
): Float32Array {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Could not initialize 2D canvas context for preprocessing");
  }

  ctx.drawImage(source, 0, 0, size, size);
  const { data } = ctx.getImageData(0, 0, size, size);

  const area = size * size;
  const tensor = new Float32Array(3 * area);

  for (let i = 0; i < area; i++) {
    const offset = i * 4;
    const r = data[offset] / 255;
    const g = data[offset + 1] / 255;
    const b = data[offset + 2] / 255;

    tensor[i] = (r - mean[0]) / std[0];
    tensor[area + i] = (g - mean[1]) / std[1];
    tensor[2 * area + i] = (b - mean[2]) / std[2];
  }

  return tensor;
}

function buildDemoPreviewPrediction(
  hintName: string,
  threshold: number
): PredictionItem[] {
  const lower = hintName.toLowerCase();
  if (lower.includes("early")) {
    return [
      { label: "Tomato___Early_blight", probability: 0.94 },
      { label: "Tomato___Septoria_leaf_spot", probability: 0.04 },
      { label: "Tomato___Late_blight", probability: 0.02 },
    ];
  }
  if (lower.includes("potato")) {
    return [
      { label: "Potato___Late_blight", probability: 0.78 },
      { label: "Tomato___Late_blight", probability: 0.19 },
      { label: "Potato___Early_blight", probability: 0.03 },
    ];
  }
  if (lower.includes("maize") || lower.includes("rust")) {
    return [
      { label: "Corn_(maize)___Common_rust_", probability: 0.96 },
      { label: "Corn_(maize)___Northern_Leaf_Blight", probability: 0.03 },
      { label: "Corn_(maize)___healthy", probability: 0.01 },
    ];
  }
  if (lower.includes("soybean")) {
    return [
      { label: "Soybean___healthy", probability: 0.97 },
      { label: "Tomato___healthy", probability: 0.02 },
      { label: "Potato___healthy", probability: 0.01 },
    ];
  }
  return [
    { label: "Tomato___healthy", probability: Math.max(threshold + 0.35, 0.85) },
    { label: "Tomato___Early_blight", probability: 0.1 },
    { label: "Potato___healthy", probability: 0.05 },
  ];
}

export async function predictLeafDisease(
  source: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement,
  hintName = ""
): Promise<ScanPredictionResult> {
  const t0 = performance.now();
  const state = await getPredictorState();
  const { meta, session, isDemoPreview } = state;

  if (!session || isDemoPreview) {
    const top3 = buildDemoPreviewPrediction(hintName, meta.confidence_threshold);
    return {
      status: top3[0].probability >= meta.confidence_threshold ? "confident" : "uncertain",
      topPrediction: top3[0],
      top3,
      threshold: meta.confidence_threshold,
      isDemoPreview: true,
      inferenceMs: Math.round(performance.now() - t0),
    };
  }

  const inputData = preprocessImageToNCHW(
    source,
    meta.input_size,
    meta.image_mean,
    meta.image_std
  );
  const inputName = session.inputNames[0] ?? meta.input_name;
  const outputName = session.outputNames[0] ?? meta.output_name;
  const tensor = new ort.Tensor("float32", inputData, [
    1,
    3,
    meta.input_size,
    meta.input_size,
  ]);

  const results = await session.run({ [inputName]: tensor });
  const rawLogits = results[outputName].data as Float32Array;
  const probs = softmax(rawLogits);

  const ranked = probs
    .map((probability, idx) => ({
      label: meta.id2label[String(idx)] ?? `Class_${idx}`,
      probability,
    }))
    .sort((a, b) => b.probability - a.probability);

  const top3 = ranked.slice(0, 3);
  const topPrediction = top3[0];
  const status =
    topPrediction.probability >= meta.confidence_threshold ? "confident" : "uncertain";

  return {
    status,
    topPrediction,
    top3,
    threshold: meta.confidence_threshold,
    isDemoPreview: false,
    inferenceMs: Math.round(performance.now() - t0),
  };
}

export function createThumbnailDataUrl(
  source: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement,
  size = 96
): string {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";
    ctx.drawImage(source, 0, 0, size, size);
    return canvas.toDataURL("image/jpeg", 0.75);
  } catch {
    return "";
  }
}
