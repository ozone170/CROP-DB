import {
  ArrowDown,
  ArrowRight,
  Award,
  Camera,
  Cpu,
  Database,
  FileText,
  Printer,
  ShieldCheck,
  WifiOff,
} from "lucide-react";
import { TRANSLATIONS } from "../data/translations";
import type { Lang } from "../types";

interface HowItWorksProps {
  lang: Lang;
}

export function HowItWorks({ lang }: HowItWorksProps) {
  const t = TRANSLATIONS[lang];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-stone-900 sm:text-2xl">
          {t.howTitle}
        </h2>
        <p className="mt-1 text-sm text-stone-600">{t.howSubtitle}</p>

        {/* 3-Step Visual Flow */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="relative rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-700 text-white shadow-sm">
              <Camera className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-bold text-stone-900">
              {t.step1Title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-700">
              {t.step1Body}
            </p>
            <ArrowDown className="mx-auto mt-3 block h-4 w-4 text-emerald-600 md:hidden" />
            <ArrowRight className="mt-3 hidden h-5 w-5 text-emerald-600 md:block" />
          </div>

          <div className="relative rounded-2xl border border-lime-300 bg-lime-50/60 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-800 text-lime-200 shadow-sm">
              <Cpu className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-bold text-stone-900">
              {t.step2Title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-700">
              {t.step2Body}
            </p>
            <ArrowDown className="mx-auto mt-3 block h-4 w-4 text-emerald-600 md:hidden" />
            <ArrowRight className="mt-3 hidden h-5 w-5 text-emerald-600 md:block" />
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-700 text-white shadow-sm">
              <Printer className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-bold text-stone-900">
              {t.step3Title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-700">
              {t.step3Body}
            </p>
          </div>
        </div>
      </section>

      {/* Highlights & Model Attribution */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-stone-700">
            <ShieldCheck className="h-4 w-4 text-emerald-700" />
            {t.architectureHighlights}
          </h3>
          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-stone-700">
            <li className="flex items-start gap-2">
              <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <span>
                <strong>Zero External CDN Dependencies:</strong> Both{" "}
                <code>plant_disease.onnx</code> (9.10 MB) and{" "}
                <code>onnxruntime-web</code> WASM files serve locally from{" "}
                <code>/model/</code> and <code>/ort/</code>.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <span>
                <strong>50% Safety Confidence Gate:</strong> Softmax top-1 predictions
                below <code>0.50</code> trigger an amber retake prompt instead of
                showing risky chemical advice.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Database className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <span>
                <strong>Belagavi Regional Soil &amp; Crop Database:</strong> 38
                bilingual disease guides, 10 regional crops × 3 strategies (30
                schedules), and KLE KVK Mattikoppa soil presets (Black 51%, Red 23%,
                Sandy 14%, Sandy loam 12%).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <span>
                <strong>1-Page A4 Farmer Handout:</strong> Print-ready{" "}
                <code>@media print</code> sheet merges soil pH/NPK adjustments +
                recent scan watch in English or ಕನ್ನಡ.
              </span>
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-stone-700">
            <Award className="h-4 w-4 text-emerald-700" />
            {t.modelAttributionTitle}
          </h3>
          <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-stone-700">
            <p>
              <strong>Disease Classifier:</strong>{" "}
              <code>neghani/plantvillage-mobilenetv2</code> (Apache-2.0 License,
              38 classes across 14 crops, 99.17% held-out PlantVillage test accuracy).
            </p>
            <p>
              <strong>Base Architecture:</strong>{" "}
              <code>google/mobilenet_v2_1.0_224</code> exported to single-file ONNX
              (<code>[1, 3, 224, 224]</code> RGB NCHW, max PyTorch parity diff{" "}
              <code>2.38e-05</code>).
            </p>
            <p>
              <strong>Training Datasets:</strong>{" "}
              <code>abdallahalidev/plantvillage-dataset</code> &amp; Cropped-PlantDoc
              (Singh et al., CC BY 4.0).
            </p>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-950">
              {t.kvkDisclaimer}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
