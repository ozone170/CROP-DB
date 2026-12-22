import { useState } from "react";
import { Sprout } from "lucide-react";
import { TRANSLATIONS } from "./data/translations";
import type { Lang } from "./types";
import cropsRaw from "./data/crops.json";
import diseasesRaw from "./data/diseases.json";
import cropPlansRaw from "./data/cropPlans.json";

export function App() {
  const [lang, setLang] = useState<Lang>("en");
  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-emerald-900/10 bg-emerald-900 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <Sprout className="h-6 w-6 text-lime-300" />
            <div>
              <h1 className="text-lg font-bold tracking-tight">{t.appName}</h1>
              <p className="text-xs text-emerald-100">{t.appTagline}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "kn" : "en")}
            className="rounded-lg bg-emerald-800 px-3 py-1.5 text-xs font-semibold text-lime-200 ring-1 ring-emerald-700 hover:bg-emerald-700"
          >
            {t.langToggleLabel}
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-stone-700">
            Datasets loaded: {cropsRaw.crops.length} crops,{" "}
            {Object.keys(diseasesRaw).length} disease classes,{" "}
            {Object.keys(cropPlansRaw).length} crop plans.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
