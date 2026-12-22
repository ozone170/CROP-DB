import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle2,
  FlaskConical,
  Leaf,
  Loader2,
  ShieldCheck,
  Sparkles,
  Sprout,
  Stethoscope,
  Upload,
  VideoOff,
} from "lucide-react";
import diseasesJson from "../data/diseases.json";
import { TRANSLATIONS } from "../data/translations";
import type {
  DiseaseInfo,
  Lang,
  ScanHistoryItem,
  ScanPredictionResult,
} from "../types";
import {
  createThumbnailDataUrl,
  getPredictorState,
  predictLeafDisease,
} from "../utils/diseasePredictor";

const DISEASES = diseasesJson as Record<string, DiseaseInfo>;

interface DemoLeafOption {
  id: string;
  src: string;
  label: { en: string; kn: string };
}

const DEMO_LEAVES: DemoLeafOption[] = [
  {
    id: "tomato-early-blight",
    src: "/demo-leaves/tomato-early-blight.jpg",
    label: { en: "Tomato Early Blight", kn: "ಟೊಮ್ಯಾಟೊ ಆರಂಭಿಕ ಅಂಗಮಾರಿ" },
  },
  {
    id: "tomato-healthy",
    src: "/demo-leaves/tomato-healthy.jpg",
    label: { en: "Tomato Healthy", kn: "ಆರೋಗ್ಯಕರ ಟೊಮ್ಯಾಟೊ" },
  },
  {
    id: "potato-late-blight",
    src: "/demo-leaves/potato-late-blight.jpg",
    label: { en: "Potato Late Blight", kn: "ಆಲೂಗಡ್ಡೆ ತಡವಾದ ಅಂಗಮಾರಿ" },
  },
  {
    id: "maize-common-rust",
    src: "/demo-leaves/maize-common-rust.jpg",
    label: { en: "Maize Common Rust", kn: "ಮೆಕ್ಕೆಜೋಳ ತುಕ್ಕು ರೋಗ" },
  },
  {
    id: "soybean-healthy",
    src: "/demo-leaves/soybean-healthy.jpg",
    label: { en: "Soybean Healthy", kn: "ಆರೋಗ್ಯಕರ ಸೋಯಾಬೀನ್" },
  },
  {
    id: "plantdoc-tomato-late-blight",
    src: "/demo-leaves/plantdoc-tomato-late-blight.jpg",
    label: { en: "Field Tomato Blight", kn: "ಹೊಲದ ಟೊಮ್ಯಾಟೊ ಅಂಗಮಾರಿ" },
  },
];

type SolutionTab = "symptoms" | "organic" | "prevention" | "chemical";

interface DiseaseScannerProps {
  lang: Lang;
  onScanComplete: (item: ScanHistoryItem) => void;
  onBuildPlanForCrop: (cropId: string) => void;
  onRuntimeModeDetected?: (isDemoPreview: boolean) => void;
}

export function DiseaseScanner({
  lang,
  onScanComplete,
  onBuildPlanForCrop,
  onRuntimeModeDetected,
}: DiseaseScannerProps) {
  const t = TRANSLATIONS[lang];

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [activeImageName, setActiveImageName] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<ScanPredictionResult | null>(null);
  const [activeTab, setActiveTab] = useState<SolutionTab>("symptoms");

  const [webcamActive, setWebcamActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Warm up singleton ONNX model once on scanner mount
  useEffect(() => {
    let active = true;
    getPredictorState()
      .then((state) => {
        if (active && onRuntimeModeDetected) {
          onRuntimeModeDetected(state.isDemoPreview);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
      stopWebcamStream();
    };
  }, []);

  function stopWebcamStream(): void {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setWebcamActive(false);
  }

  async function startWebcam(): Promise<void> {
    setErrorMsg(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      streamRef.current = stream;
      setWebcamActive(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      });
    } catch {
      setErrorMsg(
        lang === "en"
          ? "Camera permission denied or unavailable. Please upload a leaf photo or click a Demo Leaf."
          : "ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ ಅಥವಾ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಡೆಮೋ ಎಲೆಯನ್ನು ಆರಿಸಿ."
      );
    }
  }

  async function runInferenceOnElement(
    element: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement,
    displayUrl: string,
    imageName: string
  ): Promise<void> {
    setErrorMsg(null);
    setPreviewUrl(displayUrl);
    setActiveImageName(imageName);
    setIsAnalyzing(true);
    setActiveTab("symptoms");

    try {
      const pred = await predictLeafDisease(element, imageName);
      setResult(pred);
      if (onRuntimeModeDetected) {
        onRuntimeModeDetected(pred.isDemoPreview);
      }
      const thumb = createThumbnailDataUrl(element);
      onScanComplete({
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toISOString(),
        imageName,
        imageThumb: thumb,
        result: pred,
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to run leaf diagnosis."
      );
    } finally {
      setIsAnalyzing(false);
    }
  }

  function loadAndPredictUrl(url: string, label: string, revokeAfterLoad = false): void {
    stopWebcamStream();
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      void runInferenceOnElement(img, url, label);
      if (revokeAfterLoad) {
        // Keep previewUrl valid while displayed; object URLs stay light in memory
      }
    };
    img.onerror = () => {
      setErrorMsg(`Could not load image: ${label}`);
    };
    img.src = url;
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>): void {
    const file = e.target.files?.[0];
    if (!file) return;
    const objUrl = URL.createObjectURL(file);
    loadAndPredictUrl(objUrl, file.name, true);
    e.target.value = "";
  }

  function handleCaptureWebcam(): void {
    const video = videoRef.current;
    if (!video || video.readyState < 2) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
    stopWebcamStream();
    void runInferenceOnElement(canvas, dataUrl, "Camera Capture");
  }

  const topDisease: DiseaseInfo | undefined = result
    ? DISEASES[result.topPrediction.label]
    : undefined;

  return (
    <div className="space-y-6">
      {/* Intro & Controls Card */}
      <section className="rounded-2xl border border-emerald-200/80 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              <Leaf className="h-3.5 w-3.5" />
              {t.offlineBadge}
            </div>
            <h2 className="mt-2 text-xl font-bold text-stone-900 sm:text-2xl">
              {t.scannerTitle}
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-stone-600">
              {t.scannerSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 active:scale-[0.99] sm:w-auto"
            >
              <Upload className="h-4 w-4" />
              {t.uploadPhoto}
            </button>

            {!webcamActive ? (
              <button
                type="button"
                onClick={() => void startWebcam()}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100 active:scale-[0.99] sm:w-auto"
              >
                <Camera className="h-4 w-4" />
                {t.useWebcam}
              </button>
            ) : (
              <button
                type="button"
                onClick={stopWebcamStream}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-800 transition hover:bg-rose-100 active:scale-[0.99] sm:w-auto"
              >
                <VideoOff className="h-4 w-4" />
                {t.stopWebcam}
              </button>
            )}
          </div>
        </div>

        {/* White-sheet framing hint */}
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm text-amber-950">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <div>
            <span className="font-semibold">{t.framingHintTitle}: </span>
            <span className="text-amber-900">{t.framingHintBody}</span>
          </div>
        </div>

        {/* Quick Demo Leaves Strip */}
        <div className="mt-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
            {t.quickDemoLeaves}
          </h3>
          <div className="mt-2.5 flex snap-x gap-2.5 overflow-x-auto pb-1 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0 lg:grid-cols-6">
            {DEMO_LEAVES.map((leaf) => (
              <button
                key={leaf.id}
                type="button"
                onClick={() => loadAndPredictUrl(leaf.src, leaf.label[lang])}
                className={`group flex w-28 shrink-0 snap-start flex-col overflow-hidden rounded-xl border text-left transition sm:w-auto ${
                  activeImageName === leaf.label[lang]
                    ? "border-emerald-600 ring-2 ring-emerald-500/30"
                    : "border-stone-200 hover:border-emerald-400"
                }`}
              >
                <div className="aspect-square w-full overflow-hidden bg-stone-100">
                  <img
                    src={leaf.src}
                    alt={leaf.label[lang]}
                    className="h-full w-full object-cover transition duration-200 group-hover:scale-105"
                  />
                </div>
                <span className="line-clamp-2 px-2 py-1.5 text-[11px] font-medium text-stone-800 sm:text-xs">
                  {leaf.label[lang]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {errorMsg && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
          {errorMsg}
        </div>
      )}

      {/* Webcam Live Feed */}
      {webcamActive && (
        <section className="rounded-2xl border border-emerald-300 bg-stone-900 p-4 text-white shadow-md">
          <div className="relative mx-auto max-w-lg overflow-hidden rounded-xl bg-black">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full rounded-xl object-cover"
            />
            <div className="pointer-events-none absolute inset-4 rounded-lg border-2 border-dashed border-lime-300/70" />
          </div>
          <div className="mt-3 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
            <p className="text-xs text-stone-300">{t.framingHintBody}</p>
            <button
              type="button"
              onClick={handleCaptureWebcam}
              className="inline-flex items-center gap-2 rounded-xl bg-lime-400 px-5 py-2.5 text-sm font-bold text-stone-950 transition hover:bg-lime-300"
            >
              <Camera className="h-4 w-4" />
              {t.captureLeaf}
            </button>
          </div>
        </section>
      )}

      {/* Preview + Diagnosis Output */}
      {(previewUrl || isAnalyzing) && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Leaf Preview + Top-3 */}
          <div className="space-y-4 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white p-3.5 shadow-sm sm:p-4">
              {previewUrl && (
                <div className="aspect-square max-h-64 w-full overflow-hidden rounded-xl bg-stone-100 sm:max-h-none">
                  <img
                    src={previewUrl}
                    alt={activeImageName}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
              <div className="mt-3 flex items-center justify-between text-xs text-stone-500">
                <span className="truncate font-medium text-stone-700">
                  {activeImageName}
                </span>
                {result && (
                  <span>
                    {result.inferenceMs} ms ·{" "}
                    {result.isDemoPreview ? t.demoPreviewBadge : "ONNX WASM"}
                  </span>
                )}
              </div>
            </div>

            {result && (
              <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  {t.topPredictions}
                </h4>
                <div className="mt-3 space-y-2.5">
                  {result.top3.map((item, idx) => {
                    const info = DISEASES[item.label];
                    const pct = Math.round(item.probability * 1000) / 10;
                    const displayLabel = info
                      ? `${info.cropName[lang]} — ${info.diseaseName[lang]}`
                      : item.label.replaceAll("___", " · ").replaceAll("_", " ");
                    return (
                      <div key={item.label} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-stone-800">
                            #{idx + 1} {displayLabel}
                          </span>
                          <span className="font-bold text-stone-900">{pct}%</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100">
                          <div
                            className={`h-full rounded-full ${
                              idx === 0 && result.status === "uncertain"
                                ? "bg-amber-500"
                                : idx === 0
                                  ? "bg-emerald-600"
                                  : "bg-stone-400"
                            }`}
                            style={{ width: `${Math.min(100, pct)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right: Diagnosis Card & Solutions */}
          <div className="lg:col-span-7">
            {isAnalyzing ? (
              <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
                <Loader2 className="h-10 w-10 animate-spin text-emerald-700" />
                <p className="mt-3 text-sm font-semibold text-stone-700">
                  {t.analyzingLeaf}
                </p>
              </div>
            ) : result && result.status === "uncertain" ? (
              <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-7 w-7 shrink-0 text-amber-600" />
                  <div>
                    <span className="inline-block rounded-full bg-amber-200/80 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                      {t.confidenceLabel}:{" "}
                      {(result.topPrediction.probability * 100).toFixed(1)}% &lt;{" "}
                      {(result.threshold * 100).toFixed(0)}%
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-amber-950">
                      {t.uncertainTitle}
                    </h3>
                    <p className="mt-1 text-sm text-amber-900">{t.uncertainBody}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2 rounded-xl bg-white/80 p-4 text-sm text-stone-800">
                  {t.retakeChecklist.map((tip) => (
                    <li key={tip} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : result && topDisease ? (
              <div className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm sm:p-6">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          topDisease.isHealthy
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {topDisease.isHealthy ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : (
                          <AlertTriangle className="h-3.5 w-3.5" />
                        )}
                        {topDisease.isHealthy ? t.healthyStatus : t.diseaseDetected}
                      </span>
                      <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-700">
                        {t.confidenceLabel}:{" "}
                        {(result.topPrediction.probability * 100).toFixed(1)}%
                      </span>
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-stone-900">
                      {topDisease.diseaseName[lang]}
                    </h3>
                    <p className="text-sm font-medium text-emerald-800">
                      {topDisease.cropName[lang]}
                    </p>
                  </div>

                  {topDisease.cropId ? (
                    <button
                      type="button"
                      onClick={() => onBuildPlanForCrop(topDisease.cropId!)}
                      className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-800 sm:w-auto"
                    >
                      <Sprout className="h-4 w-4" />
                      {t.buildPlanForCrop} {topDisease.cropName[lang]}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : null}
                </div>

                {/* Solution Tabs */}
                <div className="mt-4 grid grid-cols-2 gap-1.5 border-b border-stone-200 pb-3 sm:flex sm:flex-wrap">
                  {(
                    [
                      { id: "symptoms", label: t.tabSymptoms, icon: Stethoscope },
                      { id: "organic", label: t.tabOrganic, icon: Sprout },
                      { id: "prevention", label: t.tabPrevention, icon: ShieldCheck },
                      { id: "chemical", label: t.tabChemical, icon: FlaskConical },
                    ] as const
                  ).map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveTab(id)}
                      className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition sm:justify-start sm:px-3 ${
                        activeTab === id
                          ? "bg-emerald-700 text-white shadow-sm"
                          : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{label}</span>
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <div className="mt-4 min-h-36 text-sm text-stone-800">
                  {activeTab === "symptoms" && (
                    <p className="leading-relaxed text-stone-700">
                      {topDisease.symptoms[lang]}
                    </p>
                  )}

                  {activeTab === "organic" && (
                    <ul className="space-y-2">
                      {topDisease.organicRemedies[lang].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {activeTab === "prevention" && (
                    <ul className="space-y-2">
                      {topDisease.preventionTips[lang].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {activeTab === "chemical" && (
                    <div className="space-y-3">
                      <p className="leading-relaxed text-stone-800">
                        {topDisease.chemicalGuidance[lang]}
                      </p>
                      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-950">
                        {t.kvkDisclaimer}
                      </div>
                    </div>
                  )}
                </div>

                {!topDisease.cropId && (
                  <p className="mt-4 rounded-xl bg-stone-100 px-3 py-2 text-xs text-stone-600">
                    {t.noMatchingCropHint}
                  </p>
                )}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
