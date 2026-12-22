# KrishiAI — Offline Leaf Disease Scanner & Belagavi Crop Action Planner

An offline-first Vite + React + TypeScript + Tailwind CSS v4 agricultural exhibition web application that runs plant leaf disease classification **100% inside the browser** using `onnxruntime-web` (WebAssembly) and pairs diagnoses with Belagavi soil feasibility scoring and printable 1-page A4 farmer action sheets in **English & Kannada (EN | ಕನ್ನಡ)**.

---

## Key Features

- **In-Browser ONNX AI (`public/model/plant_disease.onnx`)**
  - Powered by [`neghani/plantvillage-mobilenetv2`](https://huggingface.co/neghani/plantvillage-mobilenetv2) (Apache-2.0, base `google/mobilenet_v2_1.0_224`, trained on PlantVillage `abdallahalidev/plantvillage-dataset`, 38 classes across 14 crops).
  - Preprocesses leaf images to `[1, 3, 224, 224]` RGB NCHW floats via HTML5 `<canvas>` and applies `softmax()` with a **0.50 confidence safety gate** (`Uncertain — please retake` prompt below 50%).
  - All `onnxruntime-web` `.wasm` / `.mjs` assets live locally in `public/ort/` (`numThreads = 1`, zero external CDN fetches, no COOP/COEP headers required).
- **3 Leaf Input Modes:** Upload Photo (`JPG/PNG/WebP`), Live Camera (with plain white A4 sheet framing hint), and 6 pre-verified Quick Demo Leaves (`public/demo-leaves/`).
- **Belagavi Soil Feasibility Matcher & Crop Action Planner:**
  - 10 regional crops (`Sugarcane`, `Maize`, `Jowar`, `Cotton`, `Soybean`, `Groundnut`, `Chickpea`, `Paddy`, `Potato`, `Tomato`) × 3 farming modes (`High Yield`, `Organic`, `Low Input`).
  - 1-click Belagavi soil presets reflecting KLE KVK Mattikoppa soil distribution (Black 51%, Red 23%, Sandy 14%, Sandy Loam 12%) plus an Acidic Problem Soil demo.
  - Auto-injects custom Soil Adjustments (e.g., low-pH lime alert, mode-matched Nitrogen notes) and Disease Watch alerts from recent `localStorage` scans.
- **1-Page A4 Printable Farmer Sheet (`@media print`):** Clean portrait A4 action sheet with KVK consultation disclaimer and model credits.
- **Bilingual (`EN | ಕನ್ನಡ`) & Local Demo History:** Instant language toggle and `localStorage` scan/plan history with Reprint & Clear.

---

## Quick Local Startup

Requires **Node.js 20.19+ or 22.12+**.

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server
npm run dev

# 3. Typecheck, build production bundle, and preview offline
npx tsc --noEmit
npm run build
npm run preview
```

---

## Swapping / Updating the ONNX Model

1. Place your single-file ONNX model at `public/model/plant_disease.onnx` (input `[1, 3, H, W]`, `external_data=False`).
2. Update `public/model/model_meta.json` with matching `input_size`, `image_mean`, `image_std`, `confidence_threshold`, and `id2label`.
3. Ensure every key in `id2label` exists in `src/data/diseases.json`.

---

## Credits & Disclaimer

- **Model:** `neghani/plantvillage-mobilenetv2` (Apache-2.0) · Base: `google/mobilenet_v2_1.0_224`
- **Dataset:** PlantVillage (`abdallahalidev/plantvillage-dataset`) & Cropped-PlantDoc (Singh et al., CC BY 4.0)
- **Advisory Disclaimer:** Always confirm exact chemical dosages and waiting periods with your local Krishi Vigyan Kendra (KVK) or Agriculture Officer before spraying.
