import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Droplets,
  Leaf,
  Printer,
  SlidersHorizontal,
  Sparkles,
  Sprout,
  TrendingUp,
} from "lucide-react";
import cropsJson from "../data/crops.json";
import { TRANSLATIONS } from "../data/translations";
import type {
  CropInfo,
  FarmingMode,
  GeneratedCropPlan,
  Lang,
  ScanHistoryItem,
  SoilPreset,
  SoilReadings,
} from "../types";
import { rankAllCrops } from "../utils/cropScorer";
import { generatePersonalizedPlan } from "../utils/planGenerator";

const PRESETS = cropsJson.soilPresets as SoilPreset[];
const CROPS = cropsJson.crops as CropInfo[];

interface CropPlanBuilderProps {
  lang: Lang;
  selectedCropId: string;
  onSelectCropId: (cropId: string) => void;
  recentScans: ScanHistoryItem[];
  onPrintPlan: (plan: GeneratedCropPlan) => void;
}

export function CropPlanBuilder({
  lang,
  selectedCropId,
  onSelectCropId,
  recentScans,
  onPrintPlan,
}: CropPlanBuilderProps) {
  const t = TRANSLATIONS[lang];

  const [entryPath, setEntryPath] = useState<"soil" | "direct">("soil");
  const [activePresetId, setActivePresetId] = useState<string>(PRESETS[0].id);
  const [soil, setSoil] = useState<SoilReadings>(PRESETS[0].readings);
  const [mode, setMode] = useState<FarmingMode>("high_yield");

  const rankedCrops = useMemo(() => rankAllCrops(soil), [soil]);
  const top4Crops = rankedCrops.slice(0, 4);

  const activeCrop =
    CROPS.find((c) => c.id === selectedCropId) ?? top4Crops[0]?.crop ?? CROPS[0];

  const activePreset = PRESETS.find((p) => p.id === activePresetId);

  const generatedPlan = useMemo(
    () =>
      generatePersonalizedPlan({
        crop: activeCrop,
        mode,
        soil,
        preset: activePreset,
        recentScans,
      }),
    [activeCrop, mode, soil, activePreset, recentScans]
  );

  function applyPreset(preset: SoilPreset): void {
    setActivePresetId(preset.id);
    setSoil({ ...preset.readings });
    // Automatically highlight top matching crop when toggling Belagavi soil presets
    const topRanked = rankAllCrops(preset.readings)[0];
    if (topRanked) {
      onSelectCropId(topRanked.crop.id);
    }
  }

  function updateSlider(key: keyof SoilReadings, value: number): void {
    setActivePresetId("custom");
    setSoil((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="space-y-6">
      {/* Entry Path Switcher */}
      <section className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-bold text-stone-900 sm:text-2xl">
              {t.plannerTitle}
            </h2>
            <p className="mt-1 text-sm text-stone-600">{t.plannerSubtitle}</p>
          </div>

          <div className="grid w-full grid-cols-2 rounded-xl bg-stone-100 p-1 md:inline-flex md:w-auto">
            <button
              type="button"
              onClick={() => setEntryPath("soil")}
              className={`rounded-lg px-2.5 py-2 text-xs font-bold transition sm:px-3.5 ${
                entryPath === "soil"
                  ? "bg-emerald-700 text-white shadow-sm"
                  : "text-stone-700 hover:text-stone-950"
              }`}
            >
              {t.entryPathSoil}
            </button>
            <button
              type="button"
              onClick={() => setEntryPath("direct")}
              className={`rounded-lg px-2.5 py-2 text-xs font-bold transition sm:px-3.5 ${
                entryPath === "direct"
                  ? "bg-emerald-700 text-white shadow-sm"
                  : "text-stone-700 hover:text-stone-950"
              }`}
            >
              {t.entryPathDirect}
            </button>
          </div>
        </div>

        {/* Path 1: Soil Feasibility Matcher */}
        {entryPath === "soil" ? (
          <div className="mt-5 space-y-5">
            {/* Belagavi 1-Click Presets */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                {t.belagaviPresetsTitle}
              </h3>
              <div className="mt-2.5 flex snap-x gap-2.5 overflow-x-auto pb-1 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-5">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={`w-52 shrink-0 snap-start rounded-xl border p-3 text-left transition sm:w-auto ${
                      activePresetId === preset.id
                        ? "border-emerald-600 bg-emerald-50 ring-2 ring-emerald-500/25"
                        : preset.id === "acidic_demo"
                          ? "border-amber-200 bg-amber-50/40 hover:border-amber-400"
                          : "border-stone-200 hover:border-emerald-400"
                    }`}
                  >
                    <div className="text-xs font-bold text-stone-900">
                      {preset.name[lang]}
                    </div>
                    <div className="mt-1 line-clamp-2 text-[11px] text-stone-600">
                      {preset.subtitle[lang]}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders + Top 4 Ranked Crops */}
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Sliders */}
              <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 lg:col-span-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-600">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-700" />
                  {t.soilSlidersTitle}
                </div>
                <div className="mt-3 space-y-3">
                  {(
                    [
                      { key: "n", label: "Nitrogen (N)", min: 10, max: 150, step: 1, unit: "kg/ha" },
                      { key: "p", label: "Phosphorus (P)", min: 10, max: 90, step: 1, unit: "kg/ha" },
                      { key: "k", label: "Potassium (K)", min: 10, max: 130, step: 1, unit: "kg/ha" },
                      { key: "ph", label: "Soil pH", min: 4.5, max: 8.8, step: 0.1, unit: "pH" },
                      { key: "rainfall", label: "Rainfall", min: 300, max: 1800, step: 10, unit: "mm" },
                      { key: "temperature", label: "Temperature", min: 14, max: 38, step: 1, unit: "°C" },
                      { key: "humidity", label: "Humidity", min: 30, max: 95, step: 1, unit: "%" },
                    ] as const
                  ).map((s) => (
                    <label key={s.key} className="block text-xs">
                      <div className="flex justify-between font-medium text-stone-700">
                        <span>{s.label}</span>
                        <span className="font-bold text-emerald-900">
                          {s.key === "ph" ? soil[s.key].toFixed(1) : soil[s.key]} {s.unit}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={s.min}
                        max={s.max}
                        step={s.step}
                        value={soil[s.key]}
                        onChange={(e) => updateSlider(s.key, Number(e.target.value))}
                        className="mt-1 h-1.5 w-full cursor-pointer accent-emerald-700"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Top 4 Ranked Crops */}
              <div className="space-y-3 lg:col-span-7">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  {t.topRankedCrops}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {top4Crops.map((item, rankIdx) => {
                    const isSelected = item.crop.id === activeCrop.id;
                    return (
                      <button
                        key={item.crop.id}
                        type="button"
                        onClick={() => onSelectCropId(item.crop.id)}
                        className={`flex flex-col justify-between rounded-xl border p-4 text-left transition ${
                          isSelected
                            ? "border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-500/30"
                            : "border-stone-200 bg-white hover:border-emerald-400"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-stone-900">
                              #{rankIdx + 1} {item.crop.emoji} {item.crop.name[lang]}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                                item.score >= 80
                                  ? "bg-emerald-100 text-emerald-800"
                                  : item.score >= 60
                                    ? "bg-lime-100 text-lime-900"
                                    : "bg-amber-100 text-amber-900"
                              }`}
                            >
                              {item.score}%
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-stone-500">
                            {item.crop.season[lang]}
                          </p>

                          {/* Green matching */}
                          {item.matchingFactors.length > 0 && (
                            <div className="mt-2.5 flex flex-wrap gap-1">
                              {item.matchingFactors.slice(0, 4).map((f) => (
                                <span
                                  key={f.parameter}
                                  className="inline-flex items-center gap-1 rounded-md bg-emerald-100/80 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-900"
                                >
                                  <CheckCircle2 className="h-2.5 w-2.5" />
                                  {f.label[lang]}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Amber limiting */}
                          {item.limitingFactors.length > 0 && (
                            <div className="mt-2 space-y-1">
                              {item.limitingFactors.slice(0, 2).map((f) => (
                                <div
                                  key={f.parameter}
                                  className="flex items-start gap-1 text-[11px] text-amber-900"
                                >
                                  <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-amber-600" />
                                  <span>{f.tip?.[lang]}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Path 2: Direct Crop Grid (10 regional crops) */
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {rankedCrops.map((item) => {
              const isSelected = item.crop.id === activeCrop.id;
              return (
                <button
                  key={item.crop.id}
                  type="button"
                  onClick={() => onSelectCropId(item.crop.id)}
                  className={`rounded-xl border p-3.5 text-left transition ${
                    isSelected
                      ? "border-emerald-600 bg-emerald-50 ring-2 ring-emerald-500/30"
                      : "border-stone-200 hover:border-emerald-400"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{item.crop.emoji}</span>
                    <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[10px] font-bold text-stone-700">
                      {item.score}%
                    </span>
                  </div>
                  <div className="mt-2 text-sm font-bold text-stone-900">
                    {item.crop.name[lang]}
                  </div>
                  <div className="text-[11px] text-stone-500">
                    {item.crop.season[lang]}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Farming Mode Selector Cards */}
      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-bold uppercase tracking-wider text-stone-600">
          {t.farmingModeTitle}
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {(
            [
              {
                id: "high_yield",
                title: t.modeHighYield,
                desc: t.modeHighYieldDesc,
                icon: TrendingUp,
                activeClass: "border-emerald-600 bg-emerald-50 ring-2 ring-emerald-500/25",
              },
              {
                id: "organic",
                title: t.modeOrganic,
                desc: t.modeOrganicDesc,
                icon: Leaf,
                activeClass: "border-lime-600 bg-lime-50 ring-2 ring-lime-500/25",
              },
              {
                id: "low_input",
                title: t.modeLowInput,
                desc: t.modeLowInputDesc,
                icon: Droplets,
                activeClass: "border-amber-600 bg-amber-50 ring-2 ring-amber-500/25",
              },
            ] as const
          ).map(({ id, title, desc, icon: Icon, activeClass }) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`rounded-xl border p-4 text-left transition ${
                mode === id ? activeClass : "border-stone-200 hover:border-emerald-400"
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-stone-900">
                <Icon className="h-4 w-4 text-emerald-700" />
                <span>{title}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Live Plan Preview + Print Button */}
      <section className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
              <Sprout className="h-4 w-4" />
              {t.livePlanPreview}
            </div>
            <h3 className="mt-1 text-xl font-extrabold text-stone-900">
              {generatedPlan.crop.emoji} {generatedPlan.crop.name[lang]} ·{" "}
              <span className="text-emerald-700">
                {mode === "high_yield"
                  ? t.modeHighYield
                  : mode === "organic"
                    ? t.modeOrganic
                    : t.modeLowInput}
              </span>
            </h3>
          </div>

          <button
            type="button"
            onClick={() => onPrintPlan(generatedPlan)}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800 active:scale-[0.99] sm:w-auto"
          >
            <Printer className="h-4 w-4" />
            {t.printActionSheet}
          </button>
        </div>

        {/* Summary metrics */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-stone-50 p-3">
            <div className="text-[11px] font-bold uppercase text-stone-500">
              {t.durationLabel}
            </div>
            <div className="mt-0.5 text-base font-bold text-stone-900">
              {generatedPlan.durationDays} {t.daysUnit}
            </div>
          </div>
          <div className="rounded-xl bg-stone-50 p-3">
            <div className="text-[11px] font-bold uppercase text-stone-500">
              {t.inputLevelLabel}
            </div>
            <div className="mt-0.5 text-sm font-bold text-stone-900">
              {generatedPlan.inputLevel[lang]}
            </div>
          </div>
          <div className="rounded-xl bg-stone-50 p-3">
            <div className="text-[11px] font-bold uppercase text-stone-500">
              {t.seedTypeLabel}
            </div>
            <div className="mt-0.5 text-xs font-semibold text-stone-900">
              {generatedPlan.seedType[lang]}
            </div>
          </div>
          <div className="rounded-xl bg-stone-50 p-3">
            <div className="text-[11px] font-bold uppercase text-stone-500">
              {t.yieldNoteLabel}
            </div>
            <div className="mt-0.5 text-sm font-bold text-emerald-800">
              {generatedPlan.expectedYield[lang]}
            </div>
          </div>
        </div>

        {/* Soil Adjustments + Disease Watch */}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">
              <Sparkles className="h-3.5 w-3.5" />
              {t.soilAdjustmentsTitle}
            </h4>
            <ul className="mt-2 space-y-1.5 text-xs text-stone-800">
              {generatedPlan.soilAdjustments.map((adj, i) => (
                <li key={i}>• {adj[lang]}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4">
            <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-900">
              <AlertTriangle className="h-3.5 w-3.5" />
              {t.diseaseWatchTitle}
            </h4>
            <ul className="mt-2 space-y-1.5 text-xs text-stone-800">
              {generatedPlan.diseaseWatch.map((item, i) => (
                <li key={i}>• {item[lang]}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Stages */}
        <div className="mt-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
            {t.cultivationStagesTitle}
          </h4>
          <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
            {generatedPlan.stages.map((st, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-stone-200 bg-stone-50/50 p-3.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-stone-900">
                    {st.stage[lang]}
                  </span>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                    {st.window}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-stone-700">{st.tasks[lang]}</p>
                <p className="mt-1.5 text-[11px] font-semibold text-emerald-900">
                  {st.nutritionWater[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
