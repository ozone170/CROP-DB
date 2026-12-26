# KrishiAI (`krishi-exhibition-app`) — Complete Project Architecture & Technical Details

> **Repository:** `https://github.com/ozone170/CROP-DB.git`  
> **Built By:** Students of **S M Kaluti Composite Sports School, Chandargi**  
> **Student Creators:** Alok Kamate, Veeresh Patted, Abhay Itnal · **Project Guide:** Aditya Sindhe · **Contact:** `8217076246`

---

## 1. Project Overview

**KrishiAI** is an offline-capable, mobile-friendly **Vite + React + TypeScript + Tailwind CSS v4** agricultural web application built for science exhibitions and field demonstrations in the Belagavi region of Karnataka.

It combines two core farmer workflows in **English and Kannada (`EN | ಕನ್ನಡ`)**:
1. **In-Browser Leaf Disease Diagnosis:** Runs a quantized/single-file **MobileNetV2** ONNX classifier (`9.10 MB`) completely inside the browser via **WebAssembly (`onnxruntime-web`)** with zero backend server and zero external CDN requests.
2. **Belagavi Soil Feasibility & 1-Page A4 Crop Action Planner:** Evaluates 7 soil/climate parameters against 10 regional crops, adapts cultivation schedules to `High Yield`, `Organic`, or `Low Input` strategies, injects soil pH/NPK corrections and recent disease scan alerts, and outputs a clean 1-page A4 printable handout.

---

## 2. Languages, Frameworks & Runtime Stack

### Primary Languages Used
| Language | Where Used | Purpose |
|---|---|---|
| **TypeScript (`.ts` / `.tsx`)** | `src/`, `vite.config.ts` | Strict-typed React UI components, ONNX tensor preprocessing, weighted soil scoring, plan synthesis, and `localStorage` persistence (`TS ~5.8.3`, `strict: true`) |
| **JSON (`.json`)** | `src/data/`, `public/model/`, root configs | Local static agricultural knowledge base (`diseases.json`, `crops.json`, `cropPlans.json`), model metadata (`model_meta.json`), and Vite/TS/Vercel configs |
| **CSS (Tailwind CSS v4)** | `src/index.css` | `@import "tailwindcss";` utility styling, mobile touch-target ergonomics, and `@page` / `@media print` A4 portrait rules |
| **HTML5** | `index.html`, Canvas & Video APIs | App entry shell, favicon/theme metadata, offscreen `<canvas>` pixel extraction, and `getUserMedia` camera capture |
| **WebAssembly (`.wasm` / `.mjs`)** | `public/ort/` | Precompiled `onnxruntime-web` WASM execution engine loaded locally from `/ort/` |
| **Python 3.13 (Build-Time Only)** | Scratch export/test scripts (not shipped in app runtime) | Exported `neghani/plantvillage-mobilenetv2` from PyTorch `2.7.1+cpu` to single-file ONNX and ran parity/sanity verification (`test_results.md`) |

### NPM Dependencies (`package.json`)
| Package | Version | Role |
|---|---|---|
| `react` / `react-dom` | `^19.1.0` | Component UI state and rendering |
| `onnxruntime-web` | `^1.31.1` (installed `1.31.1`) | Client-side neural network inference (`onnxruntime-web/wasm`) |
| `lucide-react` | `^0.511.0` | Crisp SVG icons across navigation, scanner, planner, and about views |
| `vite` | `^6.3.5` (built with `v6.4.6`) | Dev server, bundler, and static preview server |
| `@tailwindcss/vite` / `tailwindcss` | `^4.1.8` | Tailwind CSS v4 Vite plugin |
| `typescript` | `~5.8.3` | Static type checking (`tsc -b`) |

---

## 3. Complete File & Folder Inventory

### Root Configuration & Documentation
| File | Size | Purpose |
|---|---|---|
| `package.json` | 592 B | Scripts (`dev`, `build`, `preview`) and dependencies for `krishi-exhibition-app` |
| `vite.config.ts` | 1,364 B | Vite config: `servePublicOrtMjs()` dev middleware, `onnxruntime-web-use-extern-wasm` resolve condition, `optimizeDeps.exclude: ["onnxruntime-web"]` |
| `vercel.json` | 630 B | SPA rewrite (`/(.*) -> /index.html`), 1-year `immutable` caching on `/ort/*` and `/model/*.onnx`, and `must-revalidate` on `model_meta.json` |
| `tsconfig.json` / `tsconfig.app.json` / `tsconfig.node.json` | 931 B | Strict TypeScript project references (`noUnusedLocals`, `noUnusedParameters`) |
| `index.html` | 729 B | Mobile viewport (`viewport-fit=cover`), `#064e3b` theme color, `/images-Photoroom.png` favicon, root mount |
| `.gitignore` | 282 B | Excludes `node_modules/`, `dist/`, `*.tsbuildinfo`, logs, Python caches |
| `DEV_TASK.md` | 8,359 B | Phase 1–6 task tracker and target architecture checklist |
| `test_results.md` | 4,226 B | Phase 1 PyTorch vs. ONNX Runtime parity benchmarks and real-world threshold sanity checks |
| `README.md` | 3,216 B | Local startup guide, model swap instructions, and attribution |
| `DETAILS.md` | — | Full technical architecture, language stack, file map, and data flows (this document) |

### Public Static Assets (`public/`)
Served directly from `/` in both development and production builds (`dist/`):
| Path | Size | Purpose |
|---|---|---|
| `public/model/plant_disease.onnx` | 9,541,960 B (9.10 MB) | Single-file MobileNetV2 ONNX model (`external_data=False`, input `pixel_values` `[1,3,224,224]`, output `logits` `[1,38]`) |
| `public/model/model_meta.json` | 1,955 B | Exact preprocessing config (`input_size: 224`, `image_mean/std: [0.5,0.5,0.5]`, `confidence_threshold: 0.5`, 38 `id2label` classes) |
| `public/model/class_list.txt` | 1,126 B | Tab-separated index-to-label reference for all 38 PlantVillage classes |
| `public/ort/ort-wasm-simd-threaded.wasm` & `.mjs` | 14.85 MB + 24.7 KB | Primary local single-threaded SIMD WASM engine served from `/ort/` |
| `public/ort/ort-wasm-simd-threaded.{jsep,jspi,asyncify}.{wasm,mjs}` | 17.9–29.5 MB each | Companion ORT 1.31.1 WASM/MJS runtime variants (all `< 30 MB`, well under GitHub's 50 MB limit) |
| `public/demo-leaves/*.jpg` (6 files) | 11 KB – 169 KB | Pre-verified sample photos: `tomato-early-blight.jpg`, `tomato-healthy.jpg`, `potato-late-blight.jpg`, `maize-common-rust.jpg`, `soybean-healthy.jpg`, `plantdoc-tomato-late-blight.jpg` |
| `public/images-Photoroom.png` | 51,848 B | Official KrishiAI website logo, favicon, and A4 printout header logo |
| `public/slide_logo (1).png` | 206,254 B | School / exhibition banner logo displayed in the About Us view |

### Source Code (`src/`)
| File | Lines | Key Exports / Responsibilities |
|---|---|---|
| `src/main.tsx` | 10 | Mounts `<App />` in `React.StrictMode` and imports `index.css` |
| `src/index.css` | 48 | `@import "tailwindcss";`, `overflow-x: hidden`, touch slider sizing, `@page` A4 portrait & `@media print` rules |
| `src/types.ts` | 145 | Core TypeScript interfaces (`Lang`, `FarmingMode`, `SoilReadings`, `CropInfo`, `DiseaseInfo`, `ScanPredictionResult`, `GeneratedCropPlan`, etc.) |
| `src/App.tsx` | 208 | Top sticky header, EN/KN language state, desktop 5-tab bar + mobile fixed 5-tab bottom bar, shared `scanHistory` & `planHistory` orchestration, printable overlay |
| `src/components/DiseaseScanner.tsx` | 584 | Photo upload, live webcam (`facingMode: "environment"`), 6 Demo Leaves strip, Top-3 breakdown, `< 0.50` amber retake card, 4 treatment tabs, `"Build Plan for This Crop"` handoff |
| `src/components/CropPlanBuilder.tsx` | 483 | 2 entry paths (Soil Matcher vs. Direct Crop Grid), 5 Belagavi presets, 7 NPK/climate sliders, Top 4 ranked crops, 3 Farming Mode cards, live plan preview, Print trigger |
| `src/components/PrintablePlan.tsx` | 229 | Responsive screen preview + `@media print` 1-page A4 sheet (header, summary, soil snapshot & adjustments, stage table, disease checklist/watch, KVK & model credits) |
| `src/components/HistoryPanel.tsx` | 202 | Displays `localStorage` scans (with thumbnail & crop-planner shortcut) and saved plans (`Reprint A4 Plan`, `Clear Demo History`) |
| `src/components/HowItWorks.tsx` | 150 | 3-step visual architecture flow for exhibition judges + technical highlights & open-source credits |
| `src/components/AboutUs.tsx` | 164 | School banner (`S M Kaluti Composite Sports School, Chandargi`), Student Creators (`Alok Kamate`, `Veeresh Patted`, `Abhay Itnal`), Guide (`Aditya Sindhe`), and Contact Us (`tel:8217076246`) |
| `src/utils/diseasePredictor.ts` | 265 | Singleton `ort.InferenceSession`, canvas NCHW Float32 preprocessing, `softmax()`, `0.50` confidence threshold, Demo Preview Mode fallback, thumbnail generator |
| `src/utils/cropScorer.ts` | 157 | Weighted 7-parameter range suitability scorer (`scoreCropSuitability`, `rankAllCrops`) returning 0–100% score, green matching tags, and amber fix tips |
| `src/utils/planGenerator.ts` | 149 | `generatePersonalizedPlan()` merging `cropPlans.json[cropId][mode]`, soil pH/NPK/moisture alerts, and recent confident disease scans |
| `src/utils/storage.ts` | 55 | Type-safe `localStorage` persistence (`krishi_scan_history_v1`, `krishi_plan_history_v1`, capped at 12 items each) |
| `src/data/diseases.json` | 1,660 | 38 disease/healthy entries keyed 1:1 to `model_meta.json` `id2label` (EN + KN symptoms, organic remedies, prevention, active-ingredient chemical guidance) |
| `src/data/crops.json` | 291 | 5 Belagavi soil presets (KLE KVK Mattikoppa distribution) + 10 regional crops with weighted NPK, pH, rainfall, temp, humidity ranges |
| `src/data/cropPlans.json` | 2,522 | 10 regional crops × 3 modes (`high_yield`, `organic`, `low_input`) = 30 multi-stage cultivation schedules (EN + KN) |
| `src/data/translations.ts` | 366 | Complete `UIStrings` dictionary for English (`en`) and Kannada (`kn`) UI text |

---

## 4. End-to-End Application Flow

```mermaid
flowchart TD
    User["Farmer / Booth Visitor (Mobile or Desktop)"] --> App["App.tsx (EN / ಕನ್ನಡ State + 5 Tabs)"]

    App --> Scanner["1. DiseaseScanner.tsx"]
    App --> Planner["2. CropPlanBuilder.tsx"]
    App --> History["3. HistoryPanel.tsx"]
    App --> How["4. HowItWorks.tsx"]
    App --> About["5. AboutUs.tsx + Contact Us (8217076246)"]

    subgraph AI["In-Browser Edge AI Engine"]
        Inputs["Upload Photo / Live Camera / 6 Demo Leaves"] --> Canvas["HTML5 Canvas 224x224 RGB NCHW Float32"]
        Canvas --> ORT["diseasePredictor.ts (Singleton ORT WASM /ort/)"]
        Model["/model/plant_disease.onnx (9.10 MB) + model_meta.json"] --> ORT
        ORT --> Softmax["softmax() -> Top-3 + Threshold Gate (>= 0.50)"]
    end

    Scanner --> Inputs
    Softmax -->|"< 0.50"| Uncertain["Amber Retake Checklist Card"]
    Softmax -->|">= 0.50"| Confident["Diagnosis Card + 4 Solution Tabs (diseases.json)"]
    Confident -->|"Save Scan (Thumb + Result)"| Storage["storage.ts (localStorage)"]
    Confident -->|"Build Crop Plan Shortcut (cropId)"| Planner

    subgraph Plan["Belagavi Soil & Crop Plan Engine"]
        Presets["5 KLE KVK Presets / 7 Sliders / Direct 10-Crop Grid"] --> Scorer["cropScorer.ts (Weighted 0-100% Score)"]
        CropsDB["crops.json"] --> Scorer
        Scorer --> Mode["Select Mode: High Yield / Organic / Low Input"]
        Mode --> Gen["planGenerator.ts"]
        PlansDB["cropPlans.json (30 Schedules)"] --> Gen
        Storage -->|"Recent Confident Disease Watch"| Gen
    end

    Planner --> Presets
    Gen -->|"Save & Print"| Print["PrintablePlan.tsx (1-Page A4 @media print / PDF)"]
    Storage --> History
    History -->|"Reprint A4 Plan"| Print
```

### Detailed Step-by-Step Flows

1. **Navigation & Language Toggle (`src/App.tsx`):**
   - `App` manages global `lang` (`"en"` | `"kn"`), `activeTab` (`"scanner"` | `"planner"` | `"history"` | `"how"` | `"about"`), `selectedCropId` (default `"maize"`), `scanHistory`, `planHistory`, and `printablePlan`.
   - On `< md` mobile screens, navigation renders as a sticky 5-tab bottom bar; on `md+`, it renders as top header tabs. Toggling `EN | ಕನ್ನಡ` updates every label, preset, crop, treatment, history item, about page, and A4 sheet instantaneously.

2. **Leaf Disease Inference Pipeline (`DiseaseScanner.tsx` → `diseasePredictor.ts`):**
   - On mount, `getPredictorState()` configures `ort.env.wasm.wasmPaths = "/ort/"` and `ort.env.wasm.numThreads = 1`, fetches `/model/model_meta.json`, checks `/model/plant_disease.onnx` via `HEAD`, and creates one cached `ort.InferenceSession` (`executionProviders: ["wasm"]`). If unavailable, it falls back cleanly to Demo Preview Mode.
   - Any uploaded image, captured video frame, or Demo Leaf is drawn onto a `224×224` offscreen `<canvas>`, stripped of alpha, normalized by `(pixel/255 - 0.5) / 0.5`, and packed into a contiguous `Float32Array` of shape `[1, 3, 224, 224]` (NCHW).
   - `session.run()` yields `38` logits → `softmax()` produces probabilities → top-3 classes are extracted.
   - If `top1.probability < 0.50`, `status` is `"uncertain"` and the UI displays the amber retake checklist without chemical recommendations. If `>= 0.50`, it renders treatment tabs from `diseases.json`, saves a `96×96` JPEG thumbnail + prediction to `localStorage`, and exposes `"Build Plan for This Crop"` when `cropId` matches one of the 10 Belagavi crops (`maize`, `potato`, `soybean`, `tomato`).

3. **Soil Feasibility, Plan Personalization & A4 Print (`CropPlanBuilder.tsx` → `cropScorer.ts` → `planGenerator.ts` → `PrintablePlan.tsx`):**
   - Farmers either choose **Soil Feasibility Matcher** (selecting one of 5 Belagavi presets—Black Soil/Regur 51%, Red Loam 23%, Sandy 14%, Sandy Loam 12%, or Acidic Problem Soil Demo—or tuning 7 sliders: N, P, K, pH, rainfall, temperature, humidity) or **Direct Crop Picker** (all 10 crops).
   - `rankAllCrops()` evaluates weighted compliance per parameter (`1.0` inside `[min, max]`, smooth linear falloff outside), surfacing Top 4 crops with green matching badges and amber fix tips.
   - `generatePersonalizedPlan()` combines `cropPlans.json[cropId][mode]` (`high_yield`, `organic`, or `low_input`) with custom soil rules (e.g., low-pH agricultural lime alert, mode-specific N adjustment, moisture/BBF drainage warning) and any matching confident disease scan in `scanHistory`.
   - Clicking **Print / Save 1-Page A4 PDF** saves the plan to `localStorage` and opens `PrintablePlan.tsx`. On screen, cards stack responsively for phones; during `window.print()`, `@page { size: A4 portrait; margin: 12mm; }` and `.no-print` hide navigation/controls so the entire advisory fits cleanly on 1 A4 portrait sheet.

---

## 5. AI Model, Parity & Vite Bundling Details

- **Source Model:** `neghani/plantvillage-mobilenetv2` (`Apache-2.0`), fine-tuned from `google/mobilenet_v2_1.0_224` on `abdallahalidev/plantvillage-dataset` (38 classes across 14 crops; 99.17% held-out PlantVillage test accuracy).
- **ONNX Parity (`test_results.md`):** Exported with `dynamo=True, external_data=False`. Verified across 6 leaf photos (`tomato-early-blight.jpg` 99.61%, `tomato-healthy.jpg` 100.00%, `potato-late-blight.jpg` 60.14%, `maize-common-rust.jpg` 99.97%, `soybean-healthy.jpg` 100.00%, `plantdoc-tomato-late-blight.jpg` 97.03%) with `<= 2.38e-05` max absolute logit difference against PyTorch.
- **Why `vite.config.ts` has custom ORT handling:**
  - `resolve.conditions` sets `"onnxruntime-web-use-extern-wasm"` and imports `"onnxruntime-web/wasm"`, preventing Vite from bundling 29 MB of inline WASM into `dist/assets/`.
  - `servePublicOrtMjs()` intercepts `/ort/*.mjs` during `vite dev` and streams the files from `public/ort/` with `Content-Type: application/javascript; charset=utf-8`, avoiding Vite's `/public` ES-import transform error.
  - `numThreads = 1` runs single-threaded WASM so Vercel does not require `COOP`/`COEP` cross-origin isolation headers.

---

## 6. Build, Deployment & Verification Status

- **Typecheck & Production Build (`npx tsc --noEmit` + `npm run build`):** Passes with 0 errors (`dist/assets/index-*.js` ~539 kB, CSS ~38 kB; `/ort/` and `/model/` copied verbatim into `dist/`).
- **Dev & Preview Serving:** Verified HTTP `200` on `/`, `/ort/ort-wasm-simd-threaded.mjs`, `/ort/ort-wasm-simd-threaded.wasm`, `/model/plant_disease.onnx`, `/model/model_meta.json`, and `/demo-leaves/tomato-early-blight.jpg`.
- **GitHub & Vercel Ready (`vercel.json`):**
  - All tracked files are well under GitHub's 50 MB warning limit (largest file: `ort-wasm-simd-threaded.jsep.wasm` at `28.15 MB`).
  - Configured for Vercel Hobby import with Root Directory `./`, Framework Preset `Vite`, Build Command `npm run build`, Output Directory `dist`.
