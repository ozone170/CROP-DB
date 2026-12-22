import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Printer,
  Sprout,
  Trash2,
} from "lucide-react";
import diseasesJson from "../data/diseases.json";
import { TRANSLATIONS } from "../data/translations";
import type {
  DiseaseInfo,
  GeneratedCropPlan,
  Lang,
  ScanHistoryItem,
} from "../types";

const DISEASES = diseasesJson as Record<string, DiseaseInfo>;

interface HistoryPanelProps {
  lang: Lang;
  scans: ScanHistoryItem[];
  plans: GeneratedCropPlan[];
  onReprintPlan: (plan: GeneratedCropPlan) => void;
  onOpenCropInPlanner: (cropId: string) => void;
  onClearHistory: () => void;
}

export function HistoryPanel({
  lang,
  scans,
  plans,
  onReprintPlan,
  onOpenCropInPlanner,
  onClearHistory,
}: HistoryPanelProps) {
  const t = TRANSLATIONS[lang];

  function formatTime(iso: string): string {
    return new Date(iso).toLocaleString(lang === "kn" ? "kn-IN" : "en-IN", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-stone-900">{t.historyTitle}</h2>
          <p className="mt-1 text-sm text-stone-600">{t.historySubtitle}</p>
        </div>
        {(scans.length > 0 || plans.length > 0) && (
          <button
            type="button"
            onClick={onClearHistory}
            className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-800 transition hover:bg-rose-100 sm:w-auto"
          >
            <Trash2 className="h-4 w-4" />
            {t.clearHistory}
          </button>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Scans */}
        <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-bold uppercase tracking-wider text-stone-600">
            {t.recentScans} ({scans.length})
          </h3>
          {scans.length === 0 ? (
            <p className="mt-4 rounded-xl bg-stone-50 p-4 text-sm text-stone-500">
              {t.noScansYet}
            </p>
          ) : (
            <div className="mt-3 space-y-3">
              {scans.map((scan) => {
                const info = DISEASES[scan.result.topPrediction.label];
                const pct = (scan.result.topPrediction.probability * 100).toFixed(1);
                return (
                  <div
                    key={scan.id}
                    className="flex items-start gap-3 rounded-xl border border-stone-200 p-3"
                  >
                    {scan.imageThumb ? (
                      <img
                        src={scan.imageThumb}
                        alt={scan.imageName}
                        className="h-14 w-14 shrink-0 rounded-lg border border-stone-200 object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                        <Sprout className="h-6 w-6" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {scan.result.status === "uncertain" ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                            <AlertTriangle className="h-3 w-3" />
                            Uncertain ({pct}%)
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                            <CheckCircle2 className="h-3 w-3" />
                            {pct}%
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 text-[11px] text-stone-400">
                          <Clock className="h-3 w-3" />
                          {formatTime(scan.timestamp)}
                        </span>
                      </div>
                      <div className="mt-1 truncate text-sm font-bold text-stone-900">
                        {info
                          ? `${info.cropName[lang]} — ${info.diseaseName[lang]}`
                          : scan.result.topPrediction.label}
                      </div>
                      <div className="mt-0.5 flex items-center justify-between gap-2">
                        <span className="truncate text-xs text-stone-500">
                          {scan.imageName}
                        </span>
                        {info?.cropId && scan.result.status === "confident" && (
                          <button
                            type="button"
                            onClick={() => onOpenCropInPlanner(info.cropId!)}
                            className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-900"
                          >
                            {t.openInPlanner}
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Saved Plans */}
        <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-bold uppercase tracking-wider text-stone-600">
            {t.savedPlans} ({plans.length})
          </h3>
          {plans.length === 0 ? (
            <p className="mt-4 rounded-xl bg-stone-50 p-4 text-sm text-stone-500">
              {t.noPlansYet}
            </p>
          ) : (
            <div className="mt-3 space-y-3">
              {plans.map((plan) => {
                const modeLabel =
                  plan.mode === "high_yield"
                    ? t.modeHighYield
                    : plan.mode === "organic"
                      ? t.modeOrganic
                      : t.modeLowInput;
                return (
                  <div
                    key={plan.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 p-3.5"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-stone-900">
                          {plan.crop.emoji} {plan.crop.name[lang]}
                        </span>
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                          {plan.suitabilityScore}%
                        </span>
                      </div>
                      <div className="mt-0.5 text-xs text-stone-600">
                        {modeLabel} · {plan.durationDays} {t.daysUnit}
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 text-[11px] text-stone-400">
                        <Clock className="h-3 w-3" />
                        {formatTime(plan.createdAt)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onReprintPlan(plan)}
                      className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-800 sm:w-auto"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      {t.reprintPlan}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
