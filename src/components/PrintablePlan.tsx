import { ArrowLeft, Printer } from "lucide-react";
import { TRANSLATIONS } from "../data/translations";
import type { GeneratedCropPlan, Lang } from "../types";

interface PrintablePlanProps {
  plan: GeneratedCropPlan;
  lang: Lang;
  onBack: () => void;
}

export function PrintablePlan({ plan, lang, onBack }: PrintablePlanProps) {
  const t = TRANSLATIONS[lang];

  const modeLabel =
    plan.mode === "high_yield"
      ? t.modeHighYield
      : plan.mode === "organic"
        ? t.modeOrganic
        : t.modeLowInput;

  const formattedDate = new Date(plan.createdAt).toLocaleDateString(
    lang === "kn" ? "kn-IN" : "en-IN",
    { year: "numeric", month: "short", day: "numeric" }
  );

  return (
    <div className="space-y-4">
      {/* Screen-only action bar */}
      <div className="no-print flex flex-col gap-2.5 rounded-2xl border border-emerald-200 bg-white p-3.5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-4 py-2 text-sm font-semibold text-stone-800 hover:bg-stone-100"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.backToBuilder}
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-800"
        >
          <Printer className="h-4 w-4" />
          {t.printActionSheet}
        </button>
      </div>

      {/* A4 Portrait 1-Page Sheet */}
      <article className="a4-sheet mx-auto max-w-[210mm] rounded-2xl border border-stone-300 bg-white p-4 text-stone-900 shadow-md sm:p-6 print:p-0">
        {/* Header */}
        <header className="flex flex-wrap items-start justify-between gap-2 border-b-2 border-emerald-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-emerald-200 bg-white p-0.5">
              <img
                src="/images-Photoroom.png"
                alt={t.appName}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h2 className="text-base font-extrabold tracking-tight text-emerald-950 sm:text-lg print:text-lg">
                {t.appName} — {t.printSheetTitle}
              </h2>
              <p className="text-[11px] font-medium text-stone-600">
                {t.farmerLocationNote}
              </p>
            </div>
          </div>
          <div className="text-left text-[11px] text-stone-600 sm:text-right print:text-right">
            <div>
              <span className="font-semibold">{t.generatedOn}:</span> {formattedDate}
            </div>
            <div>
              <span className="font-semibold">{t.languageLabel}:</span>{" "}
              {lang === "en" ? "English" : "ಕನ್ನಡ"}
            </div>
          </div>
        </header>

        {/* Crop & Strategy Summary */}
        <section className="mt-3 grid grid-cols-1 gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs sm:grid-cols-2 md:grid-cols-4 md:gap-2 print:grid-cols-4 print:gap-2">
          <div>
            <div className="text-[10px] font-bold uppercase text-emerald-800">
              Crop / ಬೆಳೆ
            </div>
            <div className="mt-0.5 text-sm font-extrabold text-stone-900">
              {plan.crop.emoji} {plan.crop.name[lang]}
            </div>
            <div className="text-[11px] text-stone-600">
              {plan.crop.season[lang]}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase text-emerald-800">
              {t.farmingModeTitle}
            </div>
            <div className="mt-0.5 font-bold text-stone-900">{modeLabel}</div>
            <div className="text-[11px] text-stone-600">
              {plan.inputLevel[lang]}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase text-emerald-800">
              {t.durationLabel} &amp; {t.suitabilityScore}
            </div>
            <div className="mt-0.5 font-bold text-stone-900">
              {plan.durationDays} {t.daysUnit} · {plan.suitabilityScore}%
            </div>
            <div className="text-[11px] text-stone-600">
              {plan.expectedYield[lang]}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase text-emerald-800">
              {t.seedTypeLabel}
            </div>
            <div className="mt-0.5 font-semibold leading-snug text-stone-900">
              {plan.seedType[lang]}
            </div>
          </div>
        </section>

        {/* Soil Snapshot + Adjustments */}
        <section className="mt-3 grid grid-cols-12 gap-3">
          <div className="col-span-12 rounded-xl border border-stone-200 p-2.5 md:col-span-5 print:col-span-5">
            <h3 className="text-[11px] font-bold uppercase tracking-wide text-stone-700">
              {t.soilSnapshotTitle}
            </h3>
            {plan.presetName && (
              <p className="mt-0.5 text-[11px] font-semibold text-emerald-800">
                {plan.presetName[lang]}
              </p>
            )}
            <div className="mt-1.5 grid grid-cols-2 gap-x-2 gap-y-1 text-[11px]">
              <div>N: <strong>{plan.soil.n}</strong> kg/ha</div>
              <div>P: <strong>{plan.soil.p}</strong> kg/ha</div>
              <div>K: <strong>{plan.soil.k}</strong> kg/ha</div>
              <div>pH: <strong>{plan.soil.ph.toFixed(1)}</strong></div>
              <div>Rain: <strong>{plan.soil.rainfall}</strong> mm</div>
              <div>Temp: <strong>{plan.soil.temperature}</strong>°C</div>
              <div className="col-span-2">
                Humidity: <strong>{plan.soil.humidity}%</strong>
              </div>
            </div>
          </div>

          <div className="col-span-12 rounded-xl border border-amber-200 bg-amber-50/50 p-2.5 md:col-span-7 print:col-span-7">
            <h3 className="text-[11px] font-bold uppercase tracking-wide text-amber-900">
              {t.soilAdjustmentsTitle}
            </h3>
            <ul className="mt-1 space-y-1 text-[11px] leading-snug text-stone-800">
              {plan.soilAdjustments.slice(0, 3).map((adj, idx) => (
                <li key={idx}>• {adj[lang]}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Stage-by-Stage Timeline */}
        <section className="mt-3">
          <h3 className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-emerald-900">
            {t.cultivationStagesTitle}
          </h3>
          <div className="overflow-x-auto print:overflow-visible">
            <table className="w-full min-w-[540px] border-collapse text-left text-[11px] print:min-w-0">
              <thead>
                <tr className="bg-emerald-900 text-white">
                  <th className="border border-emerald-800 px-2 py-1.5">Window</th>
                  <th className="border border-emerald-800 px-2 py-1.5">Stage</th>
                  <th className="border border-emerald-800 px-2 py-1.5">Field Operations</th>
                  <th className="border border-emerald-800 px-2 py-1.5">Nutrition &amp; Water</th>
                </tr>
              </thead>
              <tbody>
                {plan.stages.map((st, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-stone-50"}>
                    <td className="whitespace-nowrap border border-stone-200 px-2 py-1.5 font-bold text-emerald-900">
                      {st.window}
                    </td>
                    <td className="border border-stone-200 px-2 py-1.5 font-semibold text-stone-900">
                      {st.stage[lang]}
                    </td>
                    <td className="border border-stone-200 px-2 py-1.5 text-stone-700">
                      {st.tasks[lang]}
                    </td>
                    <td className="border border-stone-200 px-2 py-1.5 font-medium text-stone-800">
                      {st.nutritionWater[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Disease Watch & Prevention Checklist */}
        <section className="mt-3 grid grid-cols-12 gap-3">
          <div className="col-span-12 rounded-xl border border-stone-200 p-2.5 md:col-span-6 print:col-span-6">
            <h3 className="text-[11px] font-bold uppercase tracking-wide text-stone-700">
              {t.diseasePreventionChecklist}
            </h3>
            <ul className="mt-1 space-y-1 text-[11px] leading-snug text-stone-800">
              {plan.diseaseChecklist[lang].map((item, idx) => (
                <li key={idx}>☐ {item}</li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 rounded-xl border border-rose-200 bg-rose-50/40 p-2.5 md:col-span-6 print:col-span-6">
            <h3 className="text-[11px] font-bold uppercase tracking-wide text-rose-900">
              {t.diseaseWatchTitle}
            </h3>
            <ul className="mt-1 space-y-1 text-[11px] leading-snug text-stone-800">
              {plan.diseaseWatch.map((item, idx) => (
                <li key={idx}>• {item[lang]}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Footer Disclaimer & Open-Source Credits */}
        <footer className="mt-3 border-t border-stone-200 pt-2 text-[10px] leading-snug text-stone-600">
          <p className="font-semibold text-stone-800">{t.kvkDisclaimer}</p>
          <p className="mt-0.5">{t.modelCreditFooter}</p>
        </footer>
      </article>
    </div>
  );
}
