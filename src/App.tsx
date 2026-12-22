import { useState } from "react";
import { BookOpen, History, Info, Leaf, Sprout } from "lucide-react";
import { AboutUs } from "./components/AboutUs";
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

type ActiveTab = "scanner" | "planner" | "history" | "how" | "about";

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

  const navItems = [
    { id: "scanner", label: t.navScanner, icon: Leaf },
    { id: "planner", label: t.navPlanner, icon: Sprout },
    { id: "history", label: t.navHistory, icon: History },
    { id: "how", label: t.navHowItWorks, icon: BookOpen },
    { id: "about", label: t.navAbout, icon: Info },
  ] as const;

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 pb-20 text-stone-900 md:pb-0 print:pb-0">
      <header className="no-print sticky top-0 z-30 border-b border-emerald-900/15 bg-emerald-900 text-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-4 sm:py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/95 p-0.5 ring-1 ring-emerald-700 sm:h-10 sm:w-10">
              <img
                src="/images-Photoroom.png"
                alt={t.appName}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <h1 className="text-base font-bold tracking-tight sm:text-lg">
                  {t.appName}
                </h1>
                <span className="truncate rounded-full bg-emerald-800 px-2 py-0.5 text-[10px] font-medium text-lime-200 ring-1 ring-emerald-700 sm:text-[11px]">
                  {isDemoPreview ? t.demoPreviewBadge : t.offlineBadge}
                </span>
              </div>
              <p className="hidden truncate text-xs text-emerald-100 sm:block">
                {t.appTagline}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "kn" : "en")}
            className="shrink-0 rounded-xl bg-emerald-800 px-3 py-2 text-xs font-bold text-lime-200 ring-1 ring-emerald-700 transition hover:bg-emerald-700 active:scale-95 sm:px-3.5"
          >
            {t.langToggleLabel}
          </button>
        </div>

        {/* Desktop & tablet top navigation */}
        <nav className="mx-auto hidden max-w-6xl gap-1 px-4 pb-2 md:flex">
          {navItems.map(({ id, label, icon: Icon }) => (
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

      <main className="mx-auto w-full max-w-6xl flex-1 px-3 py-4 sm:px-4 sm:py-6">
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
        ) : activeTab === "how" ? (
          <HowItWorks lang={lang} />
        ) : (
          <AboutUs lang={lang} />
        )}
      </main>

      <footer className="no-print border-t border-stone-200 bg-white py-4 text-center text-xs text-stone-500">
        <div className="mx-auto max-w-6xl px-4">
          <p>{t.modelCreditFooter}</p>
        </div>
      </footer>

      {/* Mobile bottom tab bar */}
      <nav
        aria-label="Mobile Navigation"
        className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-emerald-900/15 bg-white/95 backdrop-blur md:hidden"
      >
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setPrintablePlan(null);
                setActiveTab(id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`flex min-h-14 flex-col items-center justify-center gap-1 px-1 py-1.5 text-[11px] font-semibold transition active:bg-emerald-50 ${
                isActive ? "text-emerald-800" : "text-stone-500"
              }`}
            >
              <span
                className={`flex h-7 w-11 items-center justify-center rounded-full transition ${
                  isActive ? "bg-emerald-100 text-emerald-800" : ""
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="max-w-full truncate">{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;
