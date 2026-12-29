"use client";
import { CalculatorGuideLink } from "./CalculatorGuideLink";
import { diagnoseEvm, type MetricKey } from "@/lib/evm-diagnostics";
import { EvmInsights } from "./EvmInsights";
import { SiteNavigation } from "./SiteNavigation";


import { useMemo, useState } from "react";
import { calculateEvm } from "@/lib/evm";
import { trackEvent } from "@/lib/analytics";
import { evmFormulaValues, evmFormulaValuesEn, MathFormula } from "./MathFormula";

type Locale = "pl" | "en";

type FieldKey = "budget" | "planned" | "completed" | "spent";

type EvmCopy = {
  locale: Locale;
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  primaryCta: string;
  secondaryCta: string;
  formTitle: string;
  fields: Record<FieldKey, { label: string; helper: string; suffix: string }>;
  calculate: string;
  reset: string;
  resultsTitle: string;
  emptyResult: string;
  validation: {
    required: string;
    nonNegative: string;
    percent: string;
    duration: string;
    division: string;
  };
  groups: {
    base: string;
    cost: string;
    schedule: string;
    forecast: string;
  };
  formulasTitle: string;
  formulasText: string;
  interpretationTitle: string;
  interpretation: Array<{ label: string; text: string }>;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const defaults: Record<FieldKey, string> = {
  budget: "100000",
  planned: "50000",
  completed: "55",
  spent: "45000"
};

const copy: Record<Locale, EvmCopy> = {
  pl: {
    locale: "pl",
    brandLine: "Projekty, pasja, życie",
    nav: [
      { label: "Strona główna", href: "/pl" },
      { label: "O mnie", href: "/pl/o-mnie" },
      { label: "Portfolio", href: "/pl/portfolio" },
      { label: "Blog", href: "/pl/blog" },
      { label: "Kontakt", href: "/pl/kontakt" },
      { label: "Kalkulatory", href: "/pl/kalkulatory" }
    ],
    otherLocale: { label: "EN", href: "/en/evm" },
    heroEyebrow: "Earned Value Management",
    heroTitle: "Kalkulator EVM",
    heroText:
      "Oblicz wskaźniki EVM online: EV, PV, AC, CPI, SPI oraz odchylenia projektu. Sprawdź efektywność realizacji, kontroluj budżet i zobacz, czy harmonogram wymaga reakcji.",
    primaryCta: "Oblicz wskaźniki",
    secondaryCta: "Wróć do kalkulatorów",
    formTitle: "Dane wejściowe",
    fields: {
      budget: { label: "Budżet (BAC)", helper: "Całkowity budżet projektu.", suffix: "zł" },
      planned: { label: "Wartość planowana (PV)", helper: "Wartość pracy zaplanowanej do dnia pomiaru według planu bazowego, nie procent czasu.", suffix: "zł" },
      completed: { label: "Ukończono", helper: "Postęp ważony budżetem pakietów prac, zgodnie ze wzorem poniżej. Nie procent wykonanych zadań ani upływu czasu.", suffix: "%" },
      spent: { label: "Wydano do tej pory (AC)", helper: "Rzeczywisty koszt poniesiony do teraz.", suffix: "zł" }
    },
    calculate: "Oblicz",
    reset: "Reset",
    resultsTitle: "Wyniki",
    emptyResult: "Wprowadź dane i sprawdź kondycję projektu.",
    validation: {
      required: "Uzupełnij wszystkie pola.",
      nonNegative: "Wartości nie mogą być ujemne.",
      percent: "Wykonanie musi mieścić się w zakresie 0–100%.",
      duration: "Czas trwania projektu musi być większy od 0.",
      division: "Niektóre wskaźniki wymagają wartości większych od 0, aby uniknąć dzielenia przez zero."
    },
    groups: {
      base: "Wartości bazowe",
      cost: "Koszty",
      schedule: "Harmonogram",
      forecast: "Prognoza"
    },
    formulasTitle: "Wzory użyte w kalkulatorze",
    formulasText: "Kalkulator korzysta z klasycznych wzorów EVM:",
    interpretationTitle: "Jak interpretować wynik",
    interpretation: [
      { label: "CPI < 1", text: "Projekt zużywa budżet szybciej niż wytwarza wartość." },
      { label: "SPI < 1", text: "Projekt jest opóźniony względem planu." },
      { label: "VAC < 0", text: "Prognoza wskazuje ryzyko przekroczenia budżetu." }
    ],
    contactTitle: "Kontakt",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  },
  en: {
    locale: "en",
    brandLine: "Projects, passion, life",
    nav: [
      { label: "Home", href: "/en" },
      { label: "About me", href: "/en/o-mnie" },
      { label: "Portfolio", href: "/en/portfolio" },
      { label: "Blog", href: "/en/blog" },
      { label: "Contact", href: "/en/kontakt" },
      { label: "Calculators", href: "/en/kalkulatory" }
    ],
    otherLocale: { label: "PL", href: "/pl/evm" },
    heroEyebrow: "Earned Value Management",
    heroTitle: "EVM Calculator",
    heroText:
      "Calculate EVM indicators online: EV, PV, AC, CPI, SPI, and project variances. Check delivery efficiency, control the budget, and see whether the schedule needs attention.",
    primaryCta: "Calculate indicators",
    secondaryCta: "Back to calculators",
    formTitle: "Inputs",
    fields: {
      budget: { label: "Budget (BAC)", helper: "Total project budget.", suffix: "PLN" },
      planned: { label: "Planned value (PV)", helper: "Budgeted value of work scheduled by the measurement date, from your baseline.", suffix: "PLN" },
      completed: { label: "Completed", helper: "Budget-weighted completion, using the formula below. Not task count or elapsed time.", suffix: "%" },
      spent: { label: "Actual Cost to date (AC)", helper: "Actual cost incurred so far.", suffix: "PLN" }
    },
    calculate: "Calculate",
    reset: "Reset",
    resultsTitle: "Results",
    emptyResult: "Enter the data and check the project's health.",
    validation: {
      required: "Complete all fields.",
      nonNegative: "Values cannot be negative.",
      percent: "Completion must be between 0 and 100%.",
      duration: "Project duration must be greater than 0.",
      division: "Some indicators require values greater than 0 to avoid division by zero."
    },
    groups: {
      base: "Base values",
      cost: "Cost",
      schedule: "Schedule",
      forecast: "Forecast"
    },
    formulasTitle: "Formulas used by the calculator",
    formulasText: "The calculator uses standard EVM formulas:",
    interpretationTitle: "How to interpret the result",
    interpretation: [
      { label: "CPI < 1", text: "The project is spending budget faster than it is earning value." },
      { label: "SPI < 1", text: "The project is behind the planned schedule." },
      { label: "VAC < 0", text: "The forecast indicates a risk of exceeding the budget." }
    ],
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

function formatCurrency(value: number, locale: Locale) {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat(locale === "pl" ? "pl-PL" : "en-US", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2
  }).format(value);
}

function formatRatio(value: number, locale: Locale) {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat(locale === "pl" ? "pl-PL" : "en-US", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2
  }).format(value);
}

export function EvmPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [values, setValues] = useState(defaults);
  const [touched, setTouched] = useState(false);

  const parsed = useMemo(() => {
    const result = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [key, Number.parseFloat(value)])
    ) as Record<FieldKey, number>;
    return result;
  }, [values]);

  const errors = useMemo(() => {
    const next: string[] = [];
    const hasEmpty = Object.values(values).some((value) => value.trim() === "");
    const hasNegative = Object.values(parsed).some((value) => Number.isFinite(value) && value < 0);

    if (hasEmpty || Object.values(parsed).some((value) => !Number.isFinite(value))) next.push(t.validation.required);
    if (hasNegative) next.push(t.validation.nonNegative);
    if (parsed.budget <= 0) next.push(locale === "pl" ? "Budżet musi być większy od zera." : "Budget must be positive.");
    if (parsed.planned > parsed.budget) next.push(locale === "pl" ? "PV nie może przekraczać budżetu BAC." : "PV cannot exceed BAC.");
    if (parsed.completed > 100) next.push(t.validation.percent);

    return next;
  }, [parsed, t, values]);

  const results = useMemo(() => {
    if (errors.length) return null;

    return calculateEvm(parsed.budget, parsed.planned, parsed.completed, parsed.spent);
  }, [errors.length, parsed]);

  const resultGroups = results
    ? [
        {
          title: t.groups.base,
          items: [
            { label: "BAC", value: formatCurrency(results.BAC, locale), suffix: locale === "pl" ? "zł" : "PLN" },
            { label: "PV", value: formatCurrency(results.PV, locale), suffix: locale === "pl" ? "zł" : "PLN" },
            { label: "EV", value: formatCurrency(results.EV, locale), suffix: locale === "pl" ? "zł" : "PLN" },
            { label: "AC", value: formatCurrency(results.AC, locale), suffix: locale === "pl" ? "zł" : "PLN" }
          ]
        },
        {
          title: t.groups.cost,
          items: [
            {
              label: "CV",
              value: formatCurrency(results.CV, locale),
              suffix: locale === "pl" ? "zł" : "PLN",
              alert: results.CV < 0
            },
            { label: "CPI", value: formatRatio(results.CPI, locale), alert: results.CPI < 1 }
          ]
        },
        {
          title: t.groups.schedule,
          items: [
            {
              label: "SV",
              value: formatCurrency(results.SV, locale),
              suffix: locale === "pl" ? "zł" : "PLN",
              alert: results.SV < 0
            },
            { label: "SPI", value: formatRatio(results.SPI, locale), alert: results.SPI < 1 }
          ]
        },
        {
          title: t.groups.forecast,
          items: [
            { label: "EAC", value: formatCurrency(results.EAC, locale), suffix: locale === "pl" ? "zł" : "PLN" },
            { label: "ETC", value: formatCurrency(results.ETC, locale), suffix: locale === "pl" ? "zł" : "PLN" },
            {
              label: "VAC",
              value: formatCurrency(results.VAC, locale),
              suffix: locale === "pl" ? "zł" : "PLN",
              alert: results.VAC < 0
            },
            { label: "TCPI", value: formatRatio(results.TCPI, locale), alert: results.TCPI > 1 }
          ]
        }
      ]
    : [];

  return (
    <main className="site-shell">
      <SiteNavigation locale={locale} brandLine={t.brandLine} links={t.nav} otherLocale={t.otherLocale} />

      <section className="evm-hero">
        <div>
          <p className="eyebrow">{t.heroEyebrow}</p>
          <h1>{t.heroTitle}</h1>
          <p className="lead">{t.heroText}</p>
          <div className="hero-actions">
            <a className="button" href="#calculator">
              {t.primaryCta}
            </a>
            <a className="button secondary" href={`/${locale}/kalkulatory`}>
              {t.secondaryCta}
            </a>
          <CalculatorGuideLink tool="evm" locale={locale} />
          </div>
        </div>
        <div className="evm-metric-stack" aria-label={t.resultsTitle}>
          {["EV", "PV", "AC", "CPI", "SPI"].map((metric) => (
            <span key={metric}>{metric}</span>
          ))}
        </div>
      </section>

      <section className="section evm-layout" id="calculator">
        <form
          className="evm-form"
          onSubmit={(event) => {
            event.preventDefault();
            setTouched(true);
            trackEvent(errors.length ? "calculator_error" : "calculator_calculate", { tool: "evm", locale });
          }}
        >
          <h2>{t.formTitle}</h2><p>{locale === "pl" ? "PV wpisz z planu bazowego. Nie zakładamy liniowego rozkładu prac. Znak — oznacza wskaźnik, którego nie można wyznaczyć (np. brak kosztu, brak EV lub wyczerpany budżet)." : "Enter PV from your baseline. A linear schedule is not assumed. — marks an undefined indicator, for example when cost or EV is zero, or the budget is exhausted."}</p>
          {(Object.keys(t.fields) as FieldKey[]).map((key) => (
            <label className="evm-field" key={key}>
              <span>{t.fields[key].label}</span>
              <div>
                <input
                  min={0}
                  max={key === "completed" ? 100 : undefined}
                  type="number"
                  step="any"
                  required
                  value={values[key]}
                  onChange={(event) => setValues((current) => ({ ...current, [key]: event.target.value }))}
                />
                <strong>{t.fields[key].suffix}</strong>
              </div>
              <small>{t.fields[key].helper}</small>
              {key === "completed" && <MathFormula value={locale === "pl" ? "Postęp (%) = EV / BAC × 100%" : "Completion (%) = EV / BAC × 100%"}/>}
            </label>
          ))}
          <div className="evm-actions">
            <button type="submit">{t.calculate}</button>
            <button
              type="button"
              className="secondary-action"
              onClick={() => {
                setValues(defaults);
                setTouched(false);
              }}
            >
              {t.reset}
            </button>
          </div>
        </form>

        <aside className="evm-results" aria-live="polite">
          <h2>{t.resultsTitle}</h2><p className="evm-status-legend">{locale==='pl'?'Zielony: wskaźnik spełnia próg. Czerwony: niekorzystne odchylenie. Szary: dane bazowe lub brak podstaw do oceny. Progi dotyczą bieżącego pomiaru — nie zmieniaj historycznych kosztów ani planu bazowego dla koloru. Zmiana planu wymaga formalnej decyzji i nie usuwa wcześniejszego odchylenia.':'Green: indicator meets its threshold. Red: adverse variance. Grey: base data or cannot assess. Thresholds apply to this measurement. Do not change historical costs or the baseline to change the colour. Rebaselining requires a formal decision and does not erase earlier variance.'}</p>
          {touched && errors.length > 0 ? (
            <div className="evm-alert-list">
              {errors.map((error) => (
                <p key={error}>{error}</p>
              ))}
            </div>
          ) : null}
          {!touched ? <p className="evm-empty">{t.emptyResult}</p> : null}
          {touched && results ? (
            <div className="evm-result-groups">
              {resultGroups.map((group) => (
                <section className="evm-result-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="evm-result-grid">
                    {group.items.map((item) => {
                      const diagnostic=diagnoseEvm(item.label as MetricKey,results,locale);
                      return <div className={`evm-metric-card ${diagnostic.status==='bad'?'is-alert':diagnostic.status==='unavailable'?'is-unavailable':diagnostic.status==='reference'?'is-reference':'is-good'}`} data-metric={item.label} data-status={diagnostic.status} key={item.label}>
                        <span>{item.label}</span><strong>{item.value} {item.suffix ?? ""}</strong>
                        <span className="metric-status">{diagnostic.label}</span>
                        {evmFormulaValues.find(value=>value.startsWith(item.label+" =")) && !["PV","EV"].includes(item.label) && <MathFormula value={evmFormulaValues.find(value=>value.startsWith(item.label+" ="))!}/>}
                        {diagnostic.status!=='reference'&&<p className="metric-cause">{diagnostic.cause}</p>}
                        {diagnostic.recovery&&<p className="metric-recovery"><b>{locale==='pl'?'Warunek poprawy: ':'Recovery condition: '}</b>{diagnostic.recovery}</p>}
                      </div>;
                    })}
                  </div>
                </section>
              ))}
            </div>
          ) : null}
          {touched && results ? <EvmInsights result={results} locale={locale} /> : null}
        </aside>
      </section>

      <section className="section evm-knowledge">
        <article>
          <h2>{t.formulasTitle}</h2>
          <p>{t.formulasText}</p>
          <div className="inline-formula-list">
            {(locale === "pl" ? evmFormulaValues : evmFormulaValuesEn).map((formula) => (
              <MathFormula key={formula} value={formula} />
            ))}
          </div>
        </article>
        <article>
          <h2>{t.interpretationTitle}</h2>
          <div className="evm-interpretation-list">
            {t.interpretation.map((item) => (
              <div key={item.label}>
                <strong>{item.label}</strong>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="section" id="contact">
        <div className="contact-band compact">
          <h2>{t.contactTitle}</h2>
          <div className="contact-list">
            {t.contactDetails.map((item) => (
              <a className="contact-item" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

