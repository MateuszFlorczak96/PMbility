"use client";

import { useMemo, useState } from "react";
import { MathFormula, pertFormulaValues } from "./MathFormula";

type Locale = "pl" | "en";
type FieldKey = "optimistic" | "realistic" | "pessimistic";

type PertCopy = {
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
  fields: Record<FieldKey, { label: string; helper: string }>;
  calculate: string;
  reset: string;
  resultsTitle: string;
  emptyResult: string;
  validation: {
    required: string;
    nonNegative: string;
    order: string;
  };
  groups: {
    pert: string;
    threePoint: string;
  };
  formulasTitle: string;
  formulasText: string;
  interpretationTitle: string;
  interpretation: Array<{ label: string; text: string }>;
  visualAlt: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const defaults: Record<FieldKey, string> = {
  optimistic: "8",
  realistic: "10",
  pessimistic: "15"
};

const copy: Record<Locale, PertCopy> = {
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
    otherLocale: { label: "EN", href: "/en/pert" },
    heroEyebrow: "Program Evaluation and Review Technique",
    heroTitle: "Kalkulator PERT",
    heroText:
      "Oszacuj oczekiwany czas trwania zadania lub projektu na podstawie scenariusza optymistycznego, realistycznego i pesymistycznego. Kalkulator pokazuje także niepewność estymacji.",
    primaryCta: "Oblicz PERT",
    secondaryCta: "Wróć do kalkulatorów",
    formTitle: "Dane wejściowe",
    fields: {
      optimistic: {
        label: "Czas optymistyczny (O)",
        helper: "Najkrótszy realistyczny czas wykonania, gdy warunki są korzystne."
      },
      realistic: {
        label: "Czas realistyczny (R)",
        helper: "Najbardziej prawdopodobny czas wykonania."
      },
      pessimistic: {
        label: "Czas pesymistyczny (P)",
        helper: "Najdłuższy realistyczny czas wykonania przy trudnych warunkach."
      }
    },
    calculate: "Oblicz",
    reset: "Reset",
    resultsTitle: "Wyniki",
    emptyResult: "Wprowadź trzy estymacje i sprawdź oczekiwany czas oraz rozrzut.",
    validation: {
      required: "Uzupełnij wszystkie pola.",
      nonNegative: "Wartości nie mogą być ujemne.",
      order: "Wartości muszą spełniać warunek O < R < P."
    },
    groups: {
      pert: "PERT",
      threePoint: "Estymacja trójpunktowa"
    },
    formulasTitle: "Wzory użyte w kalkulatorze",
    formulasText:
      "Klasyczny PERT liczy czas oczekiwany, odchylenie standardowe, wariancję i średnią trójpunktową według poniższych wzorów.",
    interpretationTitle: "Jak interpretować wynik",
    interpretation: [
      { label: "E", text: "Oczekiwany czas PERT, który mocniej waży scenariusz realistyczny." },
      { label: "SD", text: "Im większe odchylenie standardowe, tym większa niepewność estymacji." },
      { label: "T", text: "Prosta średnia trzech punktów, przydatna jako porównanie z wynikiem PERT." }
    ],
    visualAlt: "Grafika przedstawiająca estymaty O, R i P, krzywą niepewności oraz harmonogram projektu",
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
    otherLocale: { label: "PL", href: "/pl/pert" },
    heroEyebrow: "Program Evaluation and Review Technique",
    heroTitle: "PERT Calculator",
    heroText:
      "Estimate the expected duration of a task or project using optimistic, most likely, and pessimistic scenarios. The calculator also shows estimation uncertainty.",
    primaryCta: "Calculate PERT",
    secondaryCta: "Back to calculators",
    formTitle: "Inputs",
    fields: {
      optimistic: {
        label: "Optimistic time (O)",
        helper: "The shortest realistic duration when conditions are favorable."
      },
      realistic: {
        label: "Most likely time (R)",
        helper: "The most probable duration."
      },
      pessimistic: {
        label: "Pessimistic time (P)",
        helper: "The longest realistic duration under difficult conditions."
      }
    },
    calculate: "Calculate",
    reset: "Reset",
    resultsTitle: "Results",
    emptyResult: "Enter three estimates and check the expected time and spread.",
    validation: {
      required: "Complete all fields.",
      nonNegative: "Values cannot be negative.",
      order: "Values must satisfy O < R < P."
    },
    groups: {
      pert: "PERT",
      threePoint: "Three-point estimation"
    },
    formulasTitle: "Formulas used by the calculator",
    formulasText:
      "Classic PERT calculates expected time, standard deviation, variance, and the three-point mean with the formulas below.",
    interpretationTitle: "How to interpret the result",
    interpretation: [
      { label: "E", text: "The expected PERT duration, weighted toward the most likely scenario." },
      { label: "SD", text: "The higher the standard deviation, the higher the estimation uncertainty." },
      { label: "T", text: "A simple three-point mean, useful as a comparison with the PERT result." }
    ],
    visualAlt: "Graphic showing O, R, and P estimates, an uncertainty curve, and a project schedule",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

function formatNumber(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "pl" ? "pl-PL" : "en-US", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2
  }).format(value);
}

export function PertPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [values, setValues] = useState(defaults);
  const [touched, setTouched] = useState(false);

  const parsed = useMemo(() => {
    return Object.fromEntries(
      Object.entries(values).map(([key, value]) => [key, Number.parseFloat(value)])
    ) as Record<FieldKey, number>;
  }, [values]);

  const errors = useMemo(() => {
    const next: string[] = [];
    const hasEmpty = Object.values(values).some((value) => value.trim() === "");
    const hasNaN = Object.values(parsed).some((value) => Number.isNaN(value));
    const hasNegative = Object.values(parsed).some((value) => Number.isFinite(value) && value < 0);

    if (hasEmpty || hasNaN) next.push(t.validation.required);
    if (hasNegative) next.push(t.validation.nonNegative);
    if (!(parsed.optimistic < parsed.realistic && parsed.realistic < parsed.pessimistic)) {
      next.push(t.validation.order);
    }

    return next;
  }, [parsed, t, values]);

  const results = useMemo(() => {
    if (errors.length) return null;

    const O = parsed.optimistic;
    const R = parsed.realistic;
    const P = parsed.pessimistic;
    const expected = (O + 4 * R + P) / 6;
    const standardDeviation = (P - O) / 6;
    const variance = standardDeviation ** 2;
    const threePointMean = (O + R + P) / 3;
    const triangularVariance = (O ** 2 + R ** 2 + P ** 2 - O * R - O * P - R * P) / 18;
    const triangularDeviation = Math.sqrt(triangularVariance);

    return { expected, standardDeviation, variance, threePointMean, triangularDeviation };
  }, [errors.length, parsed]);

  const resultGroups = results
    ? [
        {
          title: t.groups.pert,
          items: [
            { label: "E", value: formatNumber(results.expected, locale) },
            { label: "SD", value: formatNumber(results.standardDeviation, locale) },
            { label: "V", value: formatNumber(results.variance, locale) }
          ]
        },
        {
          title: t.groups.threePoint,
          items: [
            { label: "T", value: formatNumber(results.threePointMean, locale) },
            { label: "SD", value: formatNumber(results.triangularDeviation, locale) }
          ]
        }
      ]
    : [];

  return (
    <main className="site-shell">
      <nav className="nav" aria-label="Primary navigation">
        <div className="nav-inner">
          <a className="brand" href={`/${locale}`}>
            PMbility
            <span>{t.brandLine}</span>
          </a>
          <div className="nav-links">
            {t.nav.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="lang-switch" aria-label="Language switcher">
            <span className="active">{locale.toUpperCase()}</span>
            <span>/</span>
            <a href={t.otherLocale.href}>{t.otherLocale.label}</a>
          </div>
        </div>
      </nav>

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
          </div>
        </div>
        <img className="calculator-hero-image" src="/images/calculators/pert-estimation.png" alt={t.visualAlt} />
      </section>

      <section className="section evm-layout" id="calculator">
        <form
          className="evm-form"
          onSubmit={(event) => {
            event.preventDefault();
            setTouched(true);
          }}
        >
          <h2>{t.formTitle}</h2>
          {(Object.keys(t.fields) as FieldKey[]).map((key) => (
            <label className="evm-field" key={key}>
              <span>{t.fields[key].label}</span>
              <div>
                <input
                  min={0}
                  step="any"
                  type="number"
                  value={values[key]}
                  onChange={(event) => setValues((current) => ({ ...current, [key]: event.target.value }))}
                />
                <strong>{locale === "pl" ? "j." : "u."}</strong>
              </div>
              <small>{t.fields[key].helper}</small>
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
          <h2>{t.resultsTitle}</h2>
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
                    {group.items.map((item) => (
                      <div key={`${group.title}-${item.label}`}>
                        <span>{item.label}</span>
                        <strong>{item.value}</strong>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : null}
        </aside>
      </section>

      <section className="section evm-knowledge">
        <article>
          <h2>{t.formulasTitle}</h2>
          <p>{t.formulasText}</p>
          <div className="inline-formula-list">
            {pertFormulaValues.map((formula) => (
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
