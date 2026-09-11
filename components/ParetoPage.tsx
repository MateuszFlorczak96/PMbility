"use client";

import { useMemo, useState } from "react";
import { MathFormula } from "./MathFormula";

type Locale = "pl" | "en";

type ParetoRow = {
  id: string;
  problem: string;
  count: string;
};

type ParetoResult = {
  id: string;
  problem: string;
  count: number;
  share: number;
  cumulative: number;
  vital: boolean;
};

type ParetoCopy = {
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
  problemLabel: string;
  countLabel: string;
  addRow: string;
  removeRow: string;
  reset: string;
  resultsTitle: string;
  emptyResult: string;
  validation: {
    minimum: string;
    required: string;
    positiveTotal: string;
  };
  summaryLabels: {
    total: string;
    vitalCount: string;
    vitalShare: string;
  };
  tableHeaders: [string, string, string, string, string];
  chartTitle: string;
  vitalLabel: string;
  normalLabel: string;
  formulasTitle: string;
  formulasText: string;
  interpretationTitle: string;
  interpretation: Array<{ label: string; text: string }>;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const defaultRows: Record<Locale, ParetoRow[]> = {
  pl: [
    { id: "delivery", problem: "Opóźnienia w dostawach", count: "50" },
    { id: "docs", problem: "Błędy w dokumentacji", count: "30" },
    { id: "resources", problem: "Przeciążenie zasobów", count: "15" },
    { id: "quality", problem: "Problemy z jakością", count: "10" },
    { id: "other", problem: "Inne", count: "5" }
  ],
  en: [
    { id: "delivery", problem: "Delivery delays", count: "50" },
    { id: "docs", problem: "Documentation errors", count: "30" },
    { id: "resources", problem: "Resource overload", count: "15" },
    { id: "quality", problem: "Quality problems", count: "10" },
    { id: "other", problem: "Other", count: "5" }
  ]
};

const copy: Record<Locale, ParetoCopy> = {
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
    otherLocale: { label: "EN", href: "/en/pareto" },
    heroEyebrow: "Analiza 80/20",
    heroTitle: "Kalkulator Pareto",
    heroText:
      "Wprowadź problemy i liczbę ich wystąpień, a kalkulator automatycznie posortuje dane, policzy udział procentowy, procent skumulowany i wskaże kluczowe przyczyny do działania.",
    primaryCta: "Przejdź do kalkulatora",
    secondaryCta: "Wróć do kalkulatorów",
    formTitle: "Dane wejściowe",
    problemLabel: "Problem lub przyczyna",
    countLabel: "Liczba wystąpień",
    addRow: "Dodaj wiersz",
    removeRow: "Usuń",
    reset: "Reset",
    resultsTitle: "Wyniki analizy",
    emptyResult: "Wprowadź co najmniej dwa problemy i dodatnią liczbę wystąpień.",
    validation: {
      minimum: "Dodaj co najmniej dwa kompletne wiersze.",
      required: "Każdy analizowany wiersz musi mieć nazwę i poprawną liczbę.",
      positiveTotal: "Łączna liczba wystąpień musi być większa od 0."
    },
    summaryLabels: {
      total: "łącznie",
      vitalCount: "kluczowych przyczyn",
      vitalShare: "udział kluczowych przyczyn"
    },
    tableHeaders: ["Problem", "Wystąpienia", "Udział", "Skumulowany %", "Priorytet"],
    chartTitle: "Wykres Pareto",
    vitalLabel: "kluczowe 80%",
    normalLabel: "pozostałe",
    formulasTitle: "Wzór użyty w kalkulatorze",
    formulasText: "Udział każdej kategorii liczony jest jako odsetek wszystkich wystąpień.",
    interpretationTitle: "Jak czytać wynik",
    interpretation: [
      { label: "Najwyższe słupki", text: "To problemy pojawiające się najczęściej. Od nich zwykle warto zacząć analizę." },
      { label: "Skumulowany procent", text: "Pokazuje, ile łącznego wpływu obejmują kolejne kategorie po posortowaniu." },
      { label: "Próg 80%", text: "Kategorie oznaczone jako kluczowe wskazują obszar, który prawdopodobnie da największy efekt poprawy." }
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
    otherLocale: { label: "PL", href: "/pl/pareto" },
    heroEyebrow: "80/20 analysis",
    heroTitle: "Pareto Calculator",
    heroText:
      "Enter problems and their occurrence counts. The calculator will sort the data, calculate percentage share, cumulative percentage, and identify the key causes to address first.",
    primaryCta: "Go to calculator",
    secondaryCta: "Back to calculators",
    formTitle: "Inputs",
    problemLabel: "Problem or cause",
    countLabel: "Occurrences",
    addRow: "Add row",
    removeRow: "Remove",
    reset: "Reset",
    resultsTitle: "Analysis results",
    emptyResult: "Enter at least two problems and a positive number of occurrences.",
    validation: {
      minimum: "Add at least two complete rows.",
      required: "Every analyzed row needs a name and a valid number.",
      positiveTotal: "The total number of occurrences must be greater than 0."
    },
    summaryLabels: {
      total: "total",
      vitalCount: "key causes",
      vitalShare: "key-cause share"
    },
    tableHeaders: ["Problem", "Occurrences", "Share", "Cumulative %", "Priority"],
    chartTitle: "Pareto chart",
    vitalLabel: "key 80%",
    normalLabel: "remaining",
    formulasTitle: "Formula used by the calculator",
    formulasText: "Each category share is calculated as a percentage of all occurrences.",
    interpretationTitle: "How to read the result",
    interpretation: [
      { label: "Highest bars", text: "These are the problems that occur most often. They are usually the best starting point." },
      { label: "Cumulative percentage", text: "Shows how much total impact is covered by consecutive sorted categories." },
      { label: "80% threshold", text: "Categories marked as key indicate the area likely to produce the strongest improvement effect." }
    ],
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

function makeRow(locale: Locale): ParetoRow {
  const id = `row-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return {
    id,
    problem: locale === "pl" ? "Nowy problem" : "New problem",
    count: "0"
  };
}

export function ParetoPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [rows, setRows] = useState<ParetoRow[]>(defaultRows[locale]);

  const analysis = useMemo(() => {
    const completeRows = rows
      .map((row) => ({
        ...row,
        problem: row.problem.trim(),
        countValue: Number.parseFloat(row.count)
      }))
      .filter((row) => row.problem.length > 0 || row.count.trim().length > 0);

    const errors: string[] = [];
    if (completeRows.length < 2) errors.push(t.validation.minimum);
    if (completeRows.some((row) => row.problem.length === 0 || Number.isNaN(row.countValue) || row.countValue < 0)) {
      errors.push(t.validation.required);
    }

    const validRows = completeRows.filter((row) => row.problem.length > 0 && Number.isFinite(row.countValue) && row.countValue >= 0);
    const total = validRows.reduce((sum, row) => sum + row.countValue, 0);
    if (total <= 0) errors.push(t.validation.positiveTotal);

    let cumulative = 0;
    let thresholdReached = false;
    const sorted: ParetoResult[] = validRows
      .sort((a, b) => b.countValue - a.countValue)
      .map((row) => {
        const share = (row.countValue / total) * 100;
        cumulative += share;
        const vital = !thresholdReached;
        if (cumulative >= 80) thresholdReached = true;
        return {
          id: row.id,
          problem: row.problem,
          count: row.countValue,
          share,
          cumulative,
          vital
        };
      });

    const vitalRows = sorted.filter((row) => row.vital);
    const vitalShare = vitalRows.reduce((sum, row) => sum + row.share, 0);

    return {
      errors: Array.from(new Set(errors)),
      results: errors.length ? [] : sorted,
      total,
      vitalRows,
      vitalShare
    };
  }, [rows, t]);

  const maxCount = Math.max(...analysis.results.map((row) => row.count), 1);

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
        <div className="pareto-hero-card" aria-label={t.chartTitle}>
          <strong>80/20</strong>
          <span>Pareto</span>
          <div>
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      </section>

      <section className="section pareto-layout" id="calculator">
        <form className="evm-form pareto-form" onSubmit={(event) => event.preventDefault()}>
          <h2>{t.formTitle}</h2>
          <div className="pareto-input-list">
            {rows.map((row, index) => (
              <div className="pareto-input-row" key={row.id}>
                <label>
                  <span>{t.problemLabel}</span>
                  <input
                    type="text"
                    value={row.problem}
                    onChange={(event) =>
                      setRows((current) =>
                        current.map((item) => (item.id === row.id ? { ...item, problem: event.target.value } : item))
                      )
                    }
                  />
                </label>
                <label>
                  <span>{t.countLabel}</span>
                  <input
                    min={0}
                    step="any"
                    type="number"
                    value={row.count}
                    onChange={(event) =>
                      setRows((current) =>
                        current.map((item) => (item.id === row.id ? { ...item, count: event.target.value } : item))
                      )
                    }
                  />
                </label>
                <button
                  aria-label={`${t.removeRow}: ${row.problem || index + 1}`}
                  className="pareto-remove"
                  disabled={rows.length <= 2}
                  type="button"
                  onClick={() => setRows((current) => current.filter((item) => item.id !== row.id))}
                >
                  {t.removeRow}
                </button>
              </div>
            ))}
          </div>
          <div className="evm-actions">
            <button type="button" onClick={() => setRows((current) => [...current, makeRow(locale)])}>
              {t.addRow}
            </button>
            <button type="button" className="secondary-action" onClick={() => setRows(defaultRows[locale])}>
              {t.reset}
            </button>
          </div>
        </form>

        <aside className="evm-results pareto-results" aria-live="polite">
          <h2>{t.resultsTitle}</h2>
          {analysis.errors.length > 0 ? (
            <div className="evm-alert-list">
              {analysis.errors.map((error) => (
                <p key={error}>{error}</p>
              ))}
            </div>
          ) : (
            <>
              <div className="evm-result-grid pareto-summary">
                <div>
                  <span>{t.summaryLabels.total}</span>
                  <strong>{formatNumber(analysis.total, locale)}</strong>
                </div>
                <div>
                  <span>{t.summaryLabels.vitalCount}</span>
                  <strong>{analysis.vitalRows.length}</strong>
                </div>
                <div>
                  <span>{t.summaryLabels.vitalShare}</span>
                  <strong>{formatNumber(analysis.vitalShare, locale)}%</strong>
                </div>
              </div>
              <div className="pareto-chart">
                <h3>{t.chartTitle}</h3>
                {analysis.results.map((row) => (
                  <div className={row.vital ? "pareto-bar-row is-vital" : "pareto-bar-row"} key={row.id}>
                    <span>{row.problem}</span>
                    <div>
                      <i style={{ width: `${Math.max(5, (row.count / maxCount) * 100)}%` }} />
                    </div>
                    <strong>{formatNumber(row.cumulative, locale)}%</strong>
                  </div>
                ))}
              </div>
            </>
          )}
          {analysis.errors.length > 0 ? <p className="evm-empty">{t.emptyResult}</p> : null}
        </aside>
      </section>

      {analysis.results.length > 0 ? (
        <section className="section">
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  {t.tableHeaders.map((header) => (
                    <th key={header}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {analysis.results.map((row) => (
                  <tr key={row.id}>
                    <td>{row.problem}</td>
                    <td>{formatNumber(row.count, locale)}</td>
                    <td>{formatNumber(row.share, locale)}%</td>
                    <td>{formatNumber(row.cumulative, locale)}%</td>
                    <td>{row.vital ? t.vitalLabel : t.normalLabel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <section className="section evm-knowledge">
        <article>
          <h2>{t.formulasTitle}</h2>
          <p>{t.formulasText}</p>
          <div className="inline-formula-list">
            <MathFormula
              value={
                locale === "pl"
                  ? "Procent (%) = (Liczba wystąpień / Łączna liczba problemów) x 100"
                  : "Percentage (%) = (Number of occurrences / Total number of problems) x 100"
              }
            />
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
