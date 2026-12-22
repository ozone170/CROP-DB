export type Lang = "en" | "kn";

export interface UIStrings {
  appName: string;
  appTagline: string;
  offlineBadge: string;
  demoPreviewBadge: string;
  navScanner: string;
  navPlanner: string;
  navHistory: string;
  navHowItWorks: string;
  navAbout: string;
  langToggleLabel: string;

  // Scanner
  scannerTitle: string;
  scannerSubtitle: string;
  uploadPhoto: string;
  useWebcam: string;
  stopWebcam: string;
  captureLeaf: string;
  framingHintTitle: string;
  framingHintBody: string;
  quickDemoLeaves: string;
  analyzingLeaf: string;
  confidentResult: string;
  uncertainTitle: string;
  uncertainBody: string;
  retakeChecklist: string[];
  topPredictions: string;
  confidenceLabel: string;
  healthyStatus: string;
  diseaseDetected: string;
  tabSymptoms: string;
  tabOrganic: string;
  tabPrevention: string;
  tabChemical: string;
  kvkDisclaimer: string;
  buildPlanForCrop: string;
  noMatchingCropHint: string;

  // Crop Planner
  plannerTitle: string;
  plannerSubtitle: string;
  entryPathSoil: string;
  entryPathDirect: string;
  belagaviPresetsTitle: string;
  soilSlidersTitle: string;
  topRankedCrops: string;
  suitabilityScore: string;
  matchingFactors: string;
  limitingFactors: string;
  farmingModeTitle: string;
  modeHighYield: string;
  modeHighYieldDesc: string;
  modeOrganic: string;
  modeOrganicDesc: string;
  modeLowInput: string;
  modeLowInputDesc: string;
  livePlanPreview: string;
  durationLabel: string;
  daysUnit: string;
  inputLevelLabel: string;
  seedTypeLabel: string;
  yieldNoteLabel: string;
  soilAdjustmentsTitle: string;
  diseaseWatchTitle: string;
  cultivationStagesTitle: string;
  printActionSheet: string;

  // Printable Plan
  printSheetTitle: string;
  generatedOn: string;
  languageLabel: string;
  farmerLocationNote: string;
  soilSnapshotTitle: string;
  diseasePreventionChecklist: string;
  modelCreditFooter: string;
  backToBuilder: string;

  // History
  historyTitle: string;
  historySubtitle: string;
  recentScans: string;
  savedPlans: string;
  noScansYet: string;
  noPlansYet: string;
  reprintPlan: string;
  clearHistory: string;
  openInPlanner: string;

  // How It Works
  howTitle: string;
  howSubtitle: string;
  step1Title: string;
  step1Body: string;
  step2Title: string;
  step2Body: string;
  step3Title: string;
  step3Body: string;
  architectureHighlights: string;
  modelAttributionTitle: string;

  // About Us & Contact Us
  aboutTitle: string;
  aboutSchoolBanner: string;
  aboutDescription: string;
  aboutStudentsTitle: string;
  aboutGuideTitle: string;
  contactTitle: string;
  contactSubtitle: string;
  contactPhoneLabel: string;
  contactCallNow: string;
  contactSchoolLabel: string;
}

export const TRANSLATIONS: Record<Lang, UIStrings> = {
  en: {
    appName: "KrishiAI",
    appTagline: "Offline Leaf Disease AI & Belagavi Crop Action Planner",
    offlineBadge: "100% In-Browser ONNX AI",
    demoPreviewBadge: "Demo Preview Mode",
    navScanner: "Leaf Scanner",
    navPlanner: "Crop Plan",
    navHistory: "History",
    navHowItWorks: "How It Works",
    navAbout: "About Us",
    langToggleLabel: "EN | ಕನ್ನಡ",

    scannerTitle: "Plant Leaf Disease Scanner",
    scannerSubtitle:
      "Snap or upload a single leaf photo. Neural inference runs locally on your device via WebAssembly — zero cloud dependency.",
    uploadPhoto: "Upload Leaf Photo",
    useWebcam: "Live Camera",
    stopWebcam: "Stop Camera",
    captureLeaf: "Capture & Diagnose",
    framingHintTitle: "Best Photo Framing",
    framingHintBody:
      "Hold one leaf flat on a plain white A4 sheet in bright indoor or daylight without shadows.",
    quickDemoLeaves: "Quick Demo Leaves (Pre-Verified)",
    analyzingLeaf: "Running MobileNetV2 ONNX inference...",
    confidentResult: "Confident Diagnosis",
    uncertainTitle: "Uncertain — Please Retake Photo",
    uncertainBody:
      "Top prediction confidence is below the 50% safety cutoff. To avoid wrong treatment advice, place one clean leaf on a plain white sheet and capture again.",
    retakeChecklist: [
      "Place a single leaf against a plain white paper background",
      "Avoid dark shadows, blurred motion, or multiple overlapping leaves",
      "Fill 60–80% of the frame with the affected leaf",
    ],
    topPredictions: "Top-3 Model Probabilities",
    confidenceLabel: "Confidence",
    healthyStatus: "Healthy Leaf",
    diseaseDetected: "Disease / Stress Detected",
    tabSymptoms: "Symptoms",
    tabOrganic: "Organic / Home Remedies",
    tabPrevention: "Prevention",
    tabChemical: "Chemical Guidance",
    kvkDisclaimer:
      "Advisory Note: Confirm exact active-ingredient dosage and waiting period with your local Krishi Vigyan Kendra (KVK) or Agriculture Officer before spraying.",
    buildPlanForCrop: "Build Crop Plan for",
    noMatchingCropHint:
      "This PlantVillage crop is outside the 10 Belagavi regional plan crops, so you can explore our 10 regional crops in the Crop Plan tab.",

    plannerTitle: "Soil Feasibility & Crop Action Plan Builder",
    plannerSubtitle:
      "Match Belagavi soil readings to top crops or pick directly, choose your farming mode, and print a 1-page A4 farmer action sheet.",
    entryPathSoil: "1. Soil Feasibility Matcher",
    entryPathDirect: "2. Direct Crop Picker (10 Regional Crops)",
    belagaviPresetsTitle: "Belagavi District Soil Presets (KLE KVK Mattikoppa)",
    soilSlidersTitle: "Adjust Soil & Weather Readings",
    topRankedCrops: "Top Ranked Crops for Your Soil",
    suitabilityScore: "Suitability",
    matchingFactors: "Matching Factors",
    limitingFactors: "Limiting Factors & Fix Tips",
    farmingModeTitle: "Choose Farming Strategy Mode",
    modeHighYield: "High Yield",
    modeHighYieldDesc: "Precision NPK splits, hybrid seed, drip/timely irrigation & intensive protection.",
    modeOrganic: "Organic",
    modeOrganicDesc: "FYM/vermicompost, bio-fertilizers (Rhizobium/PSB), neem & Trichoderma biocontrol.",
    modeLowInput: "Low Input",
    modeLowInputDesc: "Drought-hardy varieties, minimal chemical cost, mulching & moisture conservation.",
    livePlanPreview: "Personalized Crop Action Plan Preview",
    durationLabel: "Duration",
    daysUnit: "days",
    inputLevelLabel: "Input Level",
    seedTypeLabel: "Recommended Seed / Variety",
    yieldNoteLabel: "Target Outcome",
    soilAdjustmentsTitle: "Your Soil Adjustments",
    diseaseWatchTitle: "Disease Watch & Recent Scan Alert",
    cultivationStagesTitle: "Stage-by-Stage Cultivation Schedule",
    printActionSheet: "Print / Save 1-Page A4 PDF",

    printSheetTitle: "Farmer Crop Action Sheet",
    generatedOn: "Generated",
    languageLabel: "Language",
    farmerLocationNote: "Belagavi Region Advisory · KLE KVK Soil Reference",
    soilSnapshotTitle: "Soil & Climate Snapshot",
    diseasePreventionChecklist: "Crop Disease Prevention Checklist",
    modelCreditFooter:
      "AI Model: neghani/plantvillage-mobilenetv2 (Apache-2.0, base google/mobilenet_v2_1.0_224) trained on PlantVillage (abdallahalidev/plantvillage-dataset). Confirm chemical dosages with local KVK / Agriculture Officer.",
    backToBuilder: "Back to Builder",

    historyTitle: "Recent Scans & Saved Crop Plans",
    historySubtitle: "Stored locally in browser localStorage for instant booth demo replay and reprinting.",
    recentScans: "Recent Leaf Scans",
    savedPlans: "Generated Crop Plans",
    noScansYet: "No leaf scans saved yet. Try a Demo Leaf or upload a photo in Leaf Scanner.",
    noPlansYet: "No crop plans saved yet. Print or generate a plan in Crop Plan.",
    reprintPlan: "Reprint A4 Plan",
    clearHistory: "Clear Demo History",
    openInPlanner: "Open Crop in Planner",

    howTitle: "How KrishiAI Works (3-Step Edge AI Architecture)",
    howSubtitle:
      "Built for zero-internet rural field demos and instant mobile exhibition access via HTTPS.",
    step1Title: "1. Capture Leaf Photo",
    step1Body:
      "Farmer uploads a photo, uses the mobile/laptop camera on a plain white A4 sheet, or taps a pre-verified Demo Leaf.",
    step2Title: "2. In-Browser ONNX AI",
    step2Body:
      "An offscreen HTML5 Canvas resizes the leaf to 224×224 RGB NCHW floats and runs MobileNetV2 (9.1 MB) locally via onnxruntime-web WASM with a 50% safety confidence gate.",
    step3Title: "3. Local Plan & A4 Printout",
    step3Body:
      "Weighted soil feasibility scoring merges local crop schedules, soil pH/NPK adjustments, and recent disease alerts into a clean 1-page A4 PDF sheet.",
    architectureHighlights: "Technical & Exhibition Highlights",
    modelAttributionTitle: "Open-Source Model & Dataset Attribution",

    aboutTitle: "About Us",
    aboutSchoolBanner: "Built by Students of S M Kaluti Composite Sports School, Chandargi",
    aboutDescription:
      "KrishiAI is a student-built agricultural science exhibition project designed to empower Belagavi and Karnataka farmers with offline AI leaf disease diagnosis and soil-tailored crop planning.",
    aboutStudentsTitle: "Student Creators",
    aboutGuideTitle: "Project Guide",
    contactTitle: "Contact Us",
    contactSubtitle:
      "Have questions, feedback, or want a demonstration for your school or farming community?",
    contactPhoneLabel: "Phone Number",
    contactCallNow: "Call Now",
    contactSchoolLabel: "Institution",
  },
  kn: {
    appName: "ಕೃಷಿAI",
    appTagline: "ಆಫ್‌ಲೈನ್ ಎಲೆ ರೋಗ AI ಮತ್ತು ಬೆಳಗಾವಿ ಬೆಳೆ ಕ್ರಿಯಾ ಯೋಜನೆ",
    offlineBadge: "100% ಬ್ರೌಸರ್‌ನಲ್ಲಿಯೇ ONNX AI",
    demoPreviewBadge: "ಡೆಮೋ ಪೂರ್ವವೀಕ್ಷಣೆ ಮೋಡ್",
    navScanner: "ಎಲೆ ಸ್ಕ್ಯಾನರ್",
    navPlanner: "ಬೆಳೆ ಯೋಜನೆ",
    navHistory: "ಇತಿಹಾಸ",
    navHowItWorks: "ಇದು ಹೇಗೆ",
    navAbout: "ನಮ್ಮ ಬಗ್ಗೆ",
    langToggleLabel: "EN | ಕನ್ನಡ",

    scannerTitle: "ಬೆಳೆ ಎಲೆ ರೋಗ ಪತ್ತೆ ಸ್ಕ್ಯಾನರ್",
    scannerSubtitle:
      "ಒಂದೇ ಎಲೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಕ್ಯಾಮೆರಾ ಬಳಸಿ. ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ AI ವಿಶ್ಲೇಷಣೆ ನಡೆಯುತ್ತದೆ.",
    uploadPhoto: "ಎಲೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    useWebcam: "ಲೈವ್ ಕ್ಯಾಮೆರಾ",
    stopWebcam: "ಕ್ಯಾಮೆರಾ ನಿಲ್ಲಿಸಿ",
    captureLeaf: "ಫೋಟೋ ತೆಗೆದು ಪರೀಕ್ಷಿಸಿ",
    framingHintTitle: "ಉತ್ತಮ ಫೋಟೋ ಮಾರ್ಗದರ್ಶಿ",
    framingHintBody:
      "ನೆರಳು ಇಲ್ಲದಂತೆ ಬಿಳಿ A4 ಹಾಳೆಯ ಮೇಲೆ ಒಂದೇ ಎಲೆಯನ್ನು ಸಮತಟ್ಟಾಗಿ ಇಟ್ಟು ಫೋಟೋ ತೆಗೆಯಿರಿ.",
    quickDemoLeaves: "ತ್ವರಿತ ಡೆಮೋ ಎಲೆಗಳು (ಪರೀಕ್ಷಿತ)",
    analyzingLeaf: "MobileNetV2 ONNX AI ವಿಶ್ಲೇಷಣೆ ನಡೆಯುತ್ತಿದೆ...",
    confidentResult: "ಖಚಿತ ರೋಗ ಪತ್ತೆ ಫಲಿತಾಂಶ",
    uncertainTitle: "ಅನಿಶ್ಚಿತ ಫಲಿತಾಂಶ — ದಯವಿಟ್ಟು ಮತ್ತೆ ಫೋಟೋ ತೆಗೆಯಿರಿ",
    uncertainBody:
      "ಮೊದಲ ಅಂದಾಜು 50% ಸುರಕ್ಷತಾ ಮಿತಿಗಿಂತ ಕಡಿಮೆಯಿದೆ. ತಪ್ಪು ಸಲಹೆ ತಪ್ಪಿಸಲು ಬಿಳಿ ಹಾಳೆಯ ಮೇಲೆ ಸ್ಪಷ್ಟವಾದ ಒಂದೇ ಎಲೆಯ ಫೋಟೋ ತೆಗೆಯಿರಿ.",
    retakeChecklist: [
      "ಬಿಳಿ ಕಾಗದದ ಹಿನ್ನೆಲೆಯಲ್ಲಿ ಒಂದೇ ಎಲೆಯನ್ನು ಇರಿಸಿ",
      "ಕತ್ತಲು, ನೆರಳು ಅಥವಾ ಮಸುಕಾದ ಫೋಟೋವನ್ನು ತಪ್ಪಿಸಿ",
      "ಫ್ರೇಮ್‌ನ 60–80% ಭಾಗ ಎಲೆಯಿಂದ ತುಂಬಿರಲಿ",
    ],
    topPredictions: "ಟಾಪ್-3 AI ಅಂದಾಜುಗಳು",
    confidenceLabel: "ವಿಶ್ವಾಸಾರ್ಹತೆ",
    healthyStatus: "ಆರೋಗ್ಯಕರ ಎಲೆ",
    diseaseDetected: "ರೋಗ / ಒತ್ತಡ ಪತ್ತೆಯಾಗಿದೆ",
    tabSymptoms: "ಲಕ್ಷಣಗಳು",
    tabOrganic: "ಸಾವಯವ / ಮನೆಮದ್ದು",
    tabPrevention: "ತಡೆಗಟ್ಟುವ ಕ್ರಮಗಳು",
    tabChemical: "ರಾಸಾಯನಿಕ ಮಾರ್ಗದರ್ಶನ",
    kvkDisclaimer:
      "ಸೂಚನೆ: ಯಾವುದೇ ರಾಸಾಯನಿಕ ಸಿಂಪಡಿಸುವ ಮೊದಲು ಸ್ಥಳೀಯ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರ (KVK) ಅಥವಾ ಕೃಷಿ ಅಧಿಕಾರಿಯೊಂದಿಗೆ ನಿಖರ ಪ್ರಮಾಣವನ್ನು ದೃಢೀಕರಿಸಿ.",
    buildPlanForCrop: "ಈ ಬೆಳೆಗೆ ಯೋಜನೆ ರೂಪಿಸಿ:",
    noMatchingCropHint:
      "ಈ ಬೆಳೆಯು ನಮ್ಮ 10 ಬೆಳಗಾವಿ ಪ್ರಾದೇಶಿಕ ಯೋಜನೆಗಳ ಪಟ್ಟಿಯಲ್ಲಿಲ್ಲ; ಬೆಳೆ ಯೋಜನೆ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಇತರ ಬೆಳೆಗಳನ್ನು ನೋಡಿ.",

    plannerTitle: "ಮಣ್ಣು ಹೊಂದಾಣಿಕೆ ಮತ್ತು ಬೆಳೆ ಕ್ರಿಯಾ ಯೋಜನೆ",
    plannerSubtitle:
      "ಬೆಳಗಾವಿ ಮಣ್ಣಿನ ಮಾದರಿಗೆ ಸೂಕ್ತ ಬೆಳೆ ಹುಡುಕಿ ಅಥವಾ ನೇರವಾಗಿ ಆಯ್ಕೆ ಮಾಡಿ, 1 ಪುಟದ A4 ರೈತ ಮಾರ್ಗದರ್ಶಿ ಮುದ್ರಿಸಿ.",
    entryPathSoil: "1. ಮಣ್ಣು ಸೂಕ್ತತೆ ಪರೀಕ್ಷಕ",
    entryPathDirect: "2. ನೇರ ಬೆಳೆ ಆಯ್ಕೆ (10 ಪ್ರಾದೇಶಿಕ ಬೆಳೆಗಳು)",
    belagaviPresetsTitle: "ಬೆಳಗಾವಿ ಜಿಲ್ಲಾ ಮಣ್ಣಿನ ಮಾದರಿಗಳು (KLE KVK ಮತ್ತಿಕೊಪ್ಪ)",
    soilSlidersTitle: "ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನ ಅಳತೆಗಳನ್ನು ಹೊಂದಿಸಿ",
    topRankedCrops: "ನಿಮ್ಮ ಮಣ್ಣಿಗೆ ಅತ್ಯುತ್ತಮ ಬೆಳೆಗಳು",
    suitabilityScore: "ಹೊಂದಾಣಿಕೆ",
    matchingFactors: "ಸೂಕ್ತ ಅಂಶಗಳು",
    limitingFactors: "ಕೊರತೆ ಅಂಶಗಳು ಮತ್ತು ಪರಿಹಾರ",
    farmingModeTitle: "ಕೃಷಿ ಪದ್ಧತಿ ಆಯ್ಕೆಮಾಡಿ",
    modeHighYield: "ಹೆಚ್ಚಿನ ಇಳುವರಿ (High Yield)",
    modeHighYieldDesc: "ಹಂತ ಹಂತದ NPK, ಹೈಬ್ರಿಡ್ ಬೀಜ, ಹನಿ ನೀರಾವರಿ ಮತ್ತು ಸಮಯೋಚಿತ ರಕ್ಷಣೆ.",
    modeOrganic: "ಸಾವಯವ (Organic)",
    modeOrganicDesc: "ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ/ಎರೆಹುಳು ಗೊಬ್ಬರ, ಜೈವಿಕ ಗೊಬ್ಬರ, ಬೇವಿನ ಎಣ್ಣೆ ಮತ್ತು ಟ್ರೈಕೋಡರ್ಮಾ.",
    modeLowInput: "ಕಡಿಮೆ ವೆಚ್ಚ (Low Input)",
    modeLowInputDesc: "ಬರ ಸಹಿಷ್ಣು ತಳಿಗಳು, ಕಡಿಮೆ ರಾಸಾಯನಿಕ ವೆಚ್ಚ, ಮಲ್ಚಿಂಗ್ ಮತ್ತು ತೇವಾಂಶ ರಕ್ಷಣೆ.",
    livePlanPreview: "ವೈಯಕ್ತಿಕ ಬೆಳೆ ಕ್ರಿಯಾ ಯೋಜನೆ ಪೂರ್ವವೀಕ್ಷಣೆ",
    durationLabel: "ಬೆಳೆ ಅವಧಿ",
    daysUnit: "ದಿನಗಳು",
    inputLevelLabel: "ವೆಚ್ಚ / ಒಳಹರಿವು ಮಟ್ಟ",
    seedTypeLabel: "ಶಿಫಾರಸು ಮಾಡಿದ ಬೀಜ / ತಳಿ",
    yieldNoteLabel: "ಗುರಿ ಫಲಿತಾಂಶ",
    soilAdjustmentsTitle: "ನಿಮ್ಮ ಮಣ್ಣಿನ ವಿಶೇಷ ಸುಧಾರಣೆಗಳು",
    diseaseWatchTitle: "ರೋಗ ಎಚ್ಚರಿಕೆ ಮತ್ತು ಸ್ಕ್ಯಾನ್ ಮಾಹಿತಿ",
    cultivationStagesTitle: "ಹಂತ-ಹಂತದ ಕೃಷಿ ವೇಳಾಪಟ್ಟಿ",
    printActionSheet: "1-ಪುಟದ A4 PDF / ಮುದ್ರಣ ಮಾಡಿ",

    printSheetTitle: "ರೈತ ಬೆಳೆ ಕ್ರಿಯಾ ಮಾರ್ಗದರ್ಶಿ",
    generatedOn: "ತಯಾರಿಸಿದ ದಿನಾಂಕ",
    languageLabel: "ಭಾಷೆ",
    farmerLocationNote: "ಬೆಳಗಾವಿ ಪ್ರದೇಶ ಸಲಹೆ · KLE KVK ಮಣ್ಣಿನ ಆಧಾರ",
    soilSnapshotTitle: "ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನ ಸಾರಾಂಶ",
    diseasePreventionChecklist: "ಬೆಳೆ ರೋಗ ತಡೆಗಟ್ಟುವ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ",
    modelCreditFooter:
      "AI ಮಾದರಿ: neghani/plantvillage-mobilenetv2 (Apache-2.0, google/mobilenet_v2_1.0_224) — PlantVillage ಡೇಟಾಸೆಟ್. ರಾಸಾಯನಿಕ ಪ್ರಮಾಣವನ್ನು ಸ್ಥಳೀಯ KVK / ಕೃಷಿ ಅಧಿಕಾರಿಯಿಂದ ದೃಢೀಕರಿಸಿ.",
    backToBuilder: "ಯೋಜನೆಗೆ ಹಿಂತಿರುಗಿ",

    historyTitle: "ಇತ್ತೀಚಿನ ಸ್ಕ್ಯಾನ್‌ಗಳು ಮತ್ತು ಉಳಿಸಿದ ಯೋಜನೆಗಳು",
    historySubtitle: "ಪ್ರದರ್ಶನ ಮಳಿಗೆಯಲ್ಲಿ ತಕ್ಷಣ ಮರುಮುದ್ರಣಕ್ಕಾಗಿ ಬ್ರೌಸರ್ localStorage ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.",
    recentScans: "ಇತ್ತೀಚಿನ ಎಲೆ ಸ್ಕ್ಯಾನ್‌ಗಳು",
    savedPlans: "ತಯಾರಿಸಿದ ಬೆಳೆ ಯೋಜನೆಗಳು",
    noScansYet: "ಇನ್ನೂ ಯಾವುದೇ ಎಲೆ ಸ್ಕ್ಯಾನ್ ಉಳಿಸಲಾಗಿಲ್ಲ. ಡೆಮೋ ಎಲೆಯನ್ನು ಪರೀಕ್ಷಿಸಿ.",
    noPlansYet: "ಇನ್ನೂ ಯಾವುದೇ ಬೆಳೆ ಯೋಜನೆ ಉಳಿಸಲಾಗಿಲ್ಲ. ಬೆಳೆ ಯೋಜನೆ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ರಚಿಸಿ.",
    reprintPlan: "A4 ಯೋಜನೆ ಮರುಮುದ್ರಿಸಿ",
    clearHistory: "ಡೆಮೋ ಇತಿಹಾಸ ಅಳಿಸಿ",
    openInPlanner: "ಯೋಜನೆಯಲ್ಲಿ ತೆರೆಯಿರಿ",

    howTitle: "ಕೃಷಿAI ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ (3-ಹಂತದ ಎಡ್ಜ್ AI)",
    howSubtitle:
      "ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದ ಗ್ರಾಮೀಣ ಪ್ರದರ್ಶನ ಮತ್ತು ಮೊಬೈಲ್ QR ಪ್ರವೇಶಕ್ಕಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ.",
    step1Title: "1. ಎಲೆಯ ಫೋಟೋ ಸೆರೆಹಿಡಿಯಿರಿ",
    step1Body:
      "ರೈತರು ಬಿಳಿ A4 ಹಾಳೆಯ ಮೇಲೆ ಎಲೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಬಹುದು, ಕ್ಯಾಮೆರಾ ಬಳಸಬಹುದು ಅಥವಾ ಡೆಮೋ ಎಲೆಯನ್ನು ಒತ್ತಬಹುದು.",
    step2Title: "2. ಬ್ರೌಸರ್‌ನಲ್ಲಿಯೇ ONNX AI",
    step2Body:
      "HTML5 ಕ್ಯಾನ್ವಾಸ್ ಎಲೆಯನ್ನು 224×224 RGB ರೂಪಕ್ಕೆ ಬದಲಾಯಿಸಿ MobileNetV2 (9.1 MB) ಅನ್ನು 50% ಸುರಕ್ಷತಾ ಮಿತಿಯೊಂದಿಗೆ ಸಾಧನದಲ್ಲೇ ಚಲಾಯಿಸುತ್ತದೆ.",
    step3Title: "3. ಸ್ಥಳೀಯ ಯೋಜನೆ ಮತ್ತು A4 ಮುದ್ರಣ",
    step3Body:
      "ಮಣ್ಣಿನ ಅಂಕಗಳು, ಬೆಳೆ ವೇಳಾಪಟ್ಟಿ, pH/NPK ಸಲಹೆಗಳು ಮತ್ತು ರೋಗ ಎಚ್ಚರಿಕೆಯನ್ನು ಒಂದೇ A4 ಹಾಳೆಯಲ್ಲಿ ಮುದ್ರಿಸಲು ಸಿದ್ಧಪಡಿಸುತ್ತದೆ.",
    architectureHighlights: "ತಾಂತ್ರಿಕ ಮತ್ತು ಪ್ರದರ್ಶನ ವಿಶೇಷತೆಗಳು",
    modelAttributionTitle: "ಮುಕ್ತ ಮೂಲ ಮಾದರಿ ಮತ್ತು ಡೇಟಾಸೆಟ್ ಕ್ರೆಡಿಟ್ಸ್",

    aboutTitle: "ನಮ್ಮ ಬಗ್ಗೆ (About Us)",
    aboutSchoolBanner: "ಎಸ್ ಎಂ ಕಲುಟಿ ಸಂಯುಕ್ತ ಕ್ರೀಡಾ ಶಾಲೆ, ಚಂದರಗಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಂದ ನಿರ್ಮಿತ",
    aboutDescription:
      "ಕೃಷಿAI ಎಂಬುದು ಬೆಳಗಾವಿ ಮತ್ತು ಕರ್ನಾಟಕದ ರೈತರಿಗೆ ಆಫ್‌ಲೈನ್ AI ಎಲೆ ರೋಗ ಪತ್ತೆ ಮತ್ತು ಮಣ್ಣು ಆಧಾರಿತ ಬೆಳೆ ಯೋಜನೆಯನ್ನು ಒದಗಿಸಲು ವಿದ್ಯಾರ್ಥಿಗಳು ನಿರ್ಮಿಸಿದ ಕೃಷಿ ವಿಜ್ಞಾನ ಪ್ರದರ್ಶನ ಯೋಜನೆಯಾಗಿದೆ.",
    aboutStudentsTitle: "ವಿದ್ಯಾರ್ಥಿ ನಿರ್ಮಾತೃಗಳು",
    aboutGuideTitle: "ಯೋಜನಾ ಮಾರ್ಗದರ್ಶಕರು",
    contactTitle: "ಸಂಪರ್ಕಿಸಿ (Contact Us)",
    contactSubtitle:
      "ಪ್ರಶ್ನೆಗಳು, ಸಲಹೆಗಳು ಅಥವಾ ಶಾಲೆ/ರೈತ ಸಮುದಾಯಕ್ಕೆ ಪ್ರದರ್ಶನ ಬೇಕಾದಲ್ಲಿ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ:",
    contactPhoneLabel: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",
    contactCallNow: "ಈಗಲೇ ಕರೆ ಮಾಡಿ",
    contactSchoolLabel: "ಶಾಲೆ / ಸಂಸ್ಥೆ",
  },
};
