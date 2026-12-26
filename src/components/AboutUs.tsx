import {
  Award,
  GraduationCap,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { TRANSLATIONS } from "../data/translations";
import type { Lang } from "../types";

interface AboutUsProps {
  lang: Lang;
}

export function AboutUs({ lang }: AboutUsProps) {
  const t = TRANSLATIONS[lang];

  const students = [
    {
      name: lang === "en" ? "Alok Kamate" : "ಅಲೋಕ್ ಕಾಮತೆ",
      role: lang === "en" ? "Student Creator" : "ವಿದ್ಯಾರ್ಥಿ ನಿರ್ಮಾತೃ",
    },
    {
      name: lang === "en" ? "Veeresh Patted" : "ವೀರೇಶ ಪಟ್ಟೇದ",
      role: lang === "en" ? "Student Creator" : "ವಿದ್ಯಾರ್ಥಿ ನಿರ್ಮಾತೃ",
    },
    {
      name: lang === "en" ? "Abhay Itnal" : "ಅಭಯ ಇಟ್ನಾಳ",
      role: lang === "en" ? "Student Creator" : "ವಿದ್ಯಾರ್ಥಿ ನಿರ್ಮಾತೃ",
    },
  ];

  const guideName = lang === "en" ? "Aditya Sindhe" : "ಆದಿತ್ಯ ಶಿಂಧೆ";
  const schoolName =
    lang === "en"
      ? "S M Kaluti Composite Sports School, Chandargi"
      : "ಎಸ್ ಎಂ ಕಲೂತಿ ಸಂಯುಕ್ತ ಕ್ರೀಡಾ ಶಾಲೆ, ಚಂದರಗಿ";

  return (
    <div className="space-y-6">
      {/* About Us Hero Card */}
      <section className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm sm:p-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
          {/* School / About Us Banner Logo + App Logo */}
          <div className="flex w-full shrink-0 flex-col items-center gap-3 rounded-2xl border border-emerald-100 bg-stone-50 p-4 md:w-64">
            <img
              src="/slide_logo%20(1).png"
              alt={schoolName}
              className="max-h-36 w-auto object-contain"
            />
            <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1 shadow-xs">
              <img
                src="/images-Photoroom.png"
                alt={t.appName}
                className="h-6 w-6 object-contain"
              />
              <span className="text-xs font-bold text-emerald-900">
                {t.appName}
              </span>
            </div>
          </div>

          {/* School & Team Info */}
          <div className="flex-1 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900">
              <GraduationCap className="h-3.5 w-3.5" />
              {t.aboutTitle}
            </span>

            <h2 className="mt-3 text-xl font-extrabold tracking-tight text-stone-900 sm:text-2xl">
              {t.aboutSchoolBanner}
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
              {t.aboutDescription}
            </p>

            {/* Students & Guide Grid */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 text-left">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-900">
                  <Users className="h-4 w-4" />
                  {t.aboutStudentsTitle}
                </div>
                <ul className="mt-2.5 space-y-2">
                  {students.map((st) => (
                    <li
                      key={st.name}
                      className="rounded-lg bg-white px-3 py-2 shadow-2xs ring-1 ring-emerald-100"
                    >
                      <div className="text-sm font-extrabold text-stone-900">
                        {st.name}
                      </div>
                      <div className="text-[11px] font-medium text-emerald-800">
                        {st.role}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-left">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">
                  <Award className="h-4 w-4" />
                  {t.aboutGuideTitle}
                </div>
                <div className="mt-2.5 rounded-lg bg-white px-3.5 py-3 shadow-2xs ring-1 ring-amber-100">
                  <div className="text-base font-extrabold text-stone-900">
                    {guideName}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-amber-900">
                    {t.aboutGuideTitle}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section
        id="contact-us"
        className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-900 to-emerald-950 p-5 text-white shadow-sm sm:p-7"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-extrabold tracking-tight sm:text-xl">
              {t.contactTitle}
            </h3>
            <p className="mt-1 max-w-xl text-xs leading-relaxed text-emerald-100 sm:text-sm">
              {t.contactSubtitle}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-emerald-100">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-lime-300" />
                <strong className="text-white">{t.contactSchoolLabel}:</strong>{" "}
                {schoolName}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-4 w-4 text-lime-300" />
                <strong className="text-white">{t.contactPhoneLabel}:</strong>{" "}
                <a
                  href="tel:8217076246"
                  className="font-bold text-lime-200 underline decoration-lime-300/60 underline-offset-2"
                >
                  8217076246
                </a>
              </span>
            </div>
          </div>

          <a
            href="tel:8217076246"
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-lime-400 px-5 py-3 text-sm font-extrabold text-emerald-950 shadow-sm transition hover:bg-lime-300 active:scale-[0.99] sm:w-auto"
          >
            <Phone className="h-4 w-4" />
            {t.contactCallNow}: 8217076246
          </a>
        </div>
      </section>
    </div>
  );
}
