# Krishi Exhibition App (`krishi-exhibition-app`) — Development Task Tracker

> **Repository:** https://github.com/ozone170/CROP-DB.git  
> **Stack:** Vite + React + TypeScript + Tailwind CSS v4 + `onnxruntime-web` + `lucide-react`  
> **Target Deployment:** Vercel Hobby (`./` repo root) + Offline Exhibition Fallback (`npm run preview`)

---

## Architecture & Target Folder Structure

Single-folder Vite + React + TypeScript + Tailwind CSS v4 app at the repository root (`./`):

```text
CROP-DB/ (krishi-exhibition-app)
├── public/
│   ├── model/
│   │   ├── plant_disease.onnx     # Hugging Face MobileNetV2 ONNX (~9–15 MB)
│   │   └── model_meta.json        # id2label, input_size, image_mean, image_std, threshold
│   ├── ort/                       # Local onnxruntime-web .wasm / .mjs files
│   └── demo-leaves/               # 4–6 pre-tested sample leaf photos
├── src/
│   ├── components/
│   │   ├── DiseaseScanner.tsx     # Upload, webcam, Demo Leaves, solution tabs
│   │   ├── CropPlanBuilder.tsx    # Belagavi presets/sliders, crop grid, mode cards
│   │   ├── PrintablePlan.tsx      # 1-page A4 print / PDF farmer action sheet
│   │   ├── HistoryPanel.tsx       # localStorage scans & plans + Reprint / Clear
│   │   └── HowItWorks.tsx         # 3-step visual diagram for judges
│   ├── data/
│   │   ├── diseases.json          # Keyed 1:1 to id2label (EN + KN)
│   │   ├── crops.json             # 10 regional crops + optimum NPK/pH/climate ranges
│   │   ├── cropPlans.json         # Each crop × high_yield / organic / low_input
│   │   └── translations.ts        # EN | ಕನ್ನಡ UI string dictionary
│   ├── utils/
│   │   ├── diseasePredictor.ts    # Singleton ONNX session, NCHW canvas prep, softmax
│   │   ├── cropScorer.ts          # Weighted range suitability scorer
│   │   └── planGenerator.ts       # Merges crop + mode + soil readings + scan watch
│   ├── App.tsx
│   ├── index.css                  # @import "tailwindcss"; + @media print rules
│   └── main.tsx
├── DEV_TASK.md
├── test_results.md
├── vite.config.ts
├── vercel.json                    # SPA rewrite + cache headers for Vercel
├── tsconfig.json
├── package.json
└── README.md
```

---

## Phase Progress Tracker

### Phase 1: Model Preparation & Verification
**Goal:** Produce a tested, single-file ONNX disease classifier and metadata bundle (`plant_disease.onnx`, `model_meta.json`, `class_list.txt`) and verified sample demo images.

- [x] **1.1** Inspect `neghani/plantvillage-mobilenetv2` (Apache-2.0 license, base model `google/mobilenet_v2_1.0_224`, dataset `abdallahalidev/plantvillage-dataset`, 38 classes across 14 crops, PyTorch/safetensors only). Record credits for footer & A4 printout.
- [x] **1.2** Export single-file `plant_disease.onnx` (`external_data=False`, input `[1, 3, 224, 224]`), `model_meta.json` (`id2label`, `input_size: 224`, `image_mean: [0.5, 0.5, 0.5]`, `image_std: [0.5, 0.5, 0.5]`, `confidence_threshold: 0.50`), and `class_list.txt`.
- [x] **1.3** Run parity & sanity tests comparing PyTorch vs ONNX Runtime (`softmax`) on 5–6 images (clear single leaves, indoor phone-style photos, and non-leaf test). Save 4–6 working photos to `public/demo-leaves/` and log top-3 outputs in `test_results.md`.
- [x] **Git Sync:** Commit & push Phase 1 artifacts to `origin/main`.

### Phase 2: Project Scaffold, Offline Runtime & Static Data
**Goal:** Initialize the single-folder Vite app, lock down offline WebAssembly loading, and create local JSON datasets (`src/data/`).

- [x] **2.1** Scaffold Vite + React + TypeScript (`package.json` `"name": "krishi-exhibition-app"`) and install `tailwindcss`, `@tailwindcss/vite`, `onnxruntime-web`, `lucide-react`.
- [x] **2.2** Configure `vite.config.ts` (`base: "/"`, `tailwindcss()`, `optimizeDeps: { exclude: ["onnxruntime-web"] }`) and `src/index.css` (`@import "tailwindcss";` + `@media print` rules).
- [x] **2.3** Copy `ort-wasm-*.wasm` and `.mjs` from `node_modules/onnxruntime-web/dist/` to `public/ort/` and verify `public/model/` and `public/demo-leaves/`. Configure `ort.env.wasm.wasmPaths = "/ort/"` and `ort.env.wasm.numThreads = 1`.
- [x] **2.4** Author static datasets:
  - `src/data/diseases.json` (keyed 1:1 to all 38 `id2label` keys, EN + KN names, symptoms, organic/home remedies, prevention tips, chemical guidance + KVK dosage note)
  - `src/data/crops.json` (10 regional crops: Sugarcane, Maize, Jowar, Cotton, Soybean, Groundnut, Chickpea, Paddy, Potato, Tomato + Belagavi soil presets reflecting KLE KVK Mattikoppa: Black 51%, Red 23%, Sandy 14%, Sandy loam 12%)
  - `src/data/cropPlans.json` (10 crops × 3 modes: `high_yield`, `organic`, `low_input`)
  - `src/data/translations.ts` (EN | ಕನ್ನಡ UI string dictionary)
- [x] **Git Sync:** Commit & push Phase 2 to `origin/main`.

### Phase 3: Embedded AI Engine & Disease Scanner UI
**Goal:** Run leaf diagnosis directly inside the browser with a safe confidence gate and actionable treatment tabs.

- [x] **3.1** Build `src/utils/diseasePredictor.ts` (singleton ONNX session, offscreen canvas 224×224 RGB NCHW Float32 preprocessing, softmax, top-3 predictions, `uncertain` status below `0.50`, Demo Preview Mode fallback).
- [x] **3.2** Build `src/components/DiseaseScanner.tsx` (Upload Photo, Live Webcam with white-sheet framing hint, Quick Demo Leaves strip, confident result card vs amber "Uncertain — please retake" card, 4 tabbed solutions, "Build Plan for This Crop" shortcut).
- [x] **Git Sync:** Commit & push Phase 3 to `origin/main`.

### Phase 4: Soil Feasibility, Personalized Plan & A4 Printout
**Goal:** Match crops to soil or pick directly, choose farming mode, and print a single-page A4 farmer action sheet.

- [x] **4.1** Build `src/utils/cropScorer.ts` (weighted suitability scorer across N, P, K, pH, rainfall, temperature, humidity; green matching factors & amber limiting factors + fix tips).
- [x] **4.2** Build `src/utils/planGenerator.ts` (merge `cropPlans.json[cropId][mode]` with soil readings + recent `localStorage` disease scan for custom Soil Adjustments & Disease Watch).
- [x] **4.3** Build `src/components/CropPlanBuilder.tsx` (Soil Feasibility Matcher with sliders & 1-click presets + Direct Crop Grid, High Yield / Organic / Low Input mode cards, live plan preview + Print button).
- [x] **4.4** Build `src/components/PrintablePlan.tsx` (`window.print()`, `@page { size: A4 portrait; margin: 12mm; }`, clean 1-page A4 farmer action sheet with KVK disclaimer & model credits).
- [x] **Git Sync:** Commit & push Phase 4 to `origin/main`.

### Phase 5: History, Explainer Tab, i18n & Pre-Deploy QA
**Goal:** Polish exhibition UX, verify bilingual EN | ಕನ್ನಡ rendering, and pass offline/build gates.

- [x] **5.1** Build `src/components/HistoryPanel.tsx` (`localStorage` scans & plans, Reprint Plan, Clear Demo History) and `src/components/HowItWorks.tsx` (3-step visual diagram for judges).
- [x] **5.2** Verify EN | ಕನ್ನಡ toggle across navigation, labels, presets, treatments, and A4 printout.
- [x] **5.3** Run `npx tsc --noEmit && npm run build`, verify `npm run preview` offline asset loading (`/ort/`, `/model/`, zero CDN requests), check A4 print layout, and write `README.md`.
- [x] **Git Sync:** Commit & push Phase 5 to `origin/main`.

### Phase 6: Hosting & Deployment on Vercel
**Goal:** Ship Vercel config and prepare live HTTPS deployment + offline exhibition backup.

- [x] **6.1** Add `vercel.json` with SPA rewrite and immutable cache headers for `/ort/` and `/model/*.onnx` plus `must-revalidate` for `model_meta.json`.
- [x] **6.2** Verify file sizes (<50 MB per file), `.gitignore` (`node_modules/`, `dist/`), and push final clean repository to `https://github.com/ozone170/CROP-DB.git`.
- [ ] **6.3** Import `https://github.com/ozone170/CROP-DB.git` on Vercel Hobby (`Root Directory: ./`, `Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`) or run `npx vercel --prod`.
- [ ] **6.4** Live smoke test on `*.vercel.app` (laptop + smartphone camera + QR code for poster board) + keep `npm run preview` offline backup ready.
