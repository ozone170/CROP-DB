import { useState } from "react";
import { BookOpen, History, Leaf, Sprout } from "lucide-react";
import { CropPlanBuilder } from "./components/CropPlanBuilder";
import { DiseaseScanner } from "./components/DiseaseScanner";
import { HistoryPanel } from "./components/HistoryPanel";
import { HowItWorks } from "./components/HowItWorks";
import { PrintablePlan } from "./components/PrintablePlan";
import { TRANSLATIONS } from "./data/translations";
import type { GeneratedCropPlan, Lang, ScanHistoryItem } from "./types";
import {
  clearAllHistory,
  getPlanHistory,
  getScanHistory,
  savePlanToHistory,
  saveScanToHistory,
} from "./utils/storage";

type ActiveTab = "scanner" | "planner" | "history" | "how";

export function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [activeTab, setActiveTab] = useState<ActiveTab>("scanner");
  const [isDemoPreview, setIsDemoPreview] = useState(false);
  const [selectedCropId, setSelectedCropId] = useState<string>("maize");
  const [scanHistory, setScanHistory] = useState<ScanHistoryItem[]>(() =>
    getScanHistory()
  );
  const [planHistory, setPlanHistory] = useState<GeneratedCropPlan[]>(() =>
    getPlanHistory()
  );
  const [printablePlan, setPrintablePlan] = useState<GeneratedCropPlan | null>(
    null
  );

  const t = TRANSLATIONS[lang];

  function handleScanComplete(item: ScanHistoryItem): void {
    const updated = saveScanToHistory(item);
    setScanHistory(updated);
  }

  function handleBuildPlanForCrop(cropId: string): void {
    setSelectedCropId(cropId);
    setPrintablePlan(null);
    setActiveTab("planner");
  }

  function handlePrintPlan(plan: GeneratedCropPlan): void {
    const updated = savePlanToHistory(plan);
    setPlanHistory(updated);
    setPrintablePlan(plan);
  }

  function handleClearHistory(): void {
    clearAllHistory();
    setScanHistory([]);
    setPlanHistory([]);
  }

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900">
      <header className="no-print border-b border-emerald-900/15 bg-emerald-900 text-white shadow-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-800 ring-1 ring-emerald-700">
              <Sprout className="h-6 w-6 text-lime-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight">{t.appName}</h1>
                <span className="rounded-full bg-emerald-800 px-2 py-0.5 text-[11px] font-medium text-lime-200 ring-1 ring-emerald-700">
                  {isDemoPreview ? t.demoPreviewBadge : t.offlineBadge}
                </span>
              </div>
              <p className="text-xs text-emerald-100">{t.appTagline}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "kn" : "en")}
            className="rounded-xl bg-emerald-800 px-3.5 py-2 text-xs font-bold text-lime-200 ring-1 ring-emerald-700 transition hover:bg-emerald-700"
          >
            {t.langToggleLabel}
          </button>
        </div>

        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 pb-2">
          {(
            [
              { id: "scanner", label: t.navScanner, icon: Leaf },
              { id: "planner", label: t.navPlanner, icon: Sprout },
              { id: "history", label: t.navHistory, icon: History },
              { id: "how", label: t.navHowItWorks, icon: BookOpen },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setPrintablePlan(null);
                setActiveTab(id);
              }}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === id
                  ? "bg-white text-emerald-950 shadow-sm"
                  : "text-emerald-100 hover:bg-emerald-800/80"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        {printablePlan ? (
          <PrintablePlan
            plan={printablePlan}
            lang={lang}
            onBack={() => setPrintablePlan(null)}
          />
        ) : activeTab === "scanner" ? (
          <DiseaseScanner
            lang={lang}
            onScanComplete={handleScanComplete}
            onBuildPlanForCrop={handleBuildPlanForCrop}
            onRuntimeModeDetected={setIsDemoPreview}
          />
        ) : activeTab === "planner" ? (
          <CropPlanBuilder
            lang={lang}
            selectedCropId={selectedCropId}
            onSelectCropId={setSelectedCropId}
            recentScans={scanHistory}
            onPrintPlan={handlePrintPlan}
          />
        ) : activeTab === "history" ? (
          <HistoryPanel
            lang={lang}
            scans={scanHistory}
            plans={planHistory}
            onReprintPlan={(plan) => setPrintablePlan(plan)}
            onOpenCropInPlanner={handleBuildPlanForCrop}
            onClearHistory={handleClearHistory}
          />
        ) : (
          <HowItWorks lang={lang} />
        )}
      </main>

      <footer className="no-print border-t border-stone-200 bg-white py-4 text-center text-xs text-stone-500">
        <div className="mx-auto max-w-6xl px-4">
          <p>{t.modelCreditFooter}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
