"use client";

import { useMemo, useState } from "react";
import { MathFormula } from "./MathFormula";

type Locale = "pl" | "en";

type FieldKey =
  | "revenue"
  | "cogs"
  | "operatingExpenses"
  | "interest"
  | "taxes"
  | "depreciation"
  | "amortization"
  | "totalAssets"
  | "equity"
  | "totalLiabilities"
  | "currentAssets"
  | "currentLiabilities";

type FinancialMetricsCalculatorCopy = {
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  primaryCta: string;
  secondaryCta: string;
  formTitle: string;
  reset: string;
  fields: Record<FieldKey, { label: string; helper: string; suffix: string }>;
  resultsTitle: string;
  emptyResult: string;
  validation: {
    required: string;
    nonNegative: string;
    division: string;
  };
  groups: {
    profitability: string;
    returns: string;
    structure: string;
  };
  formulasTitle: string;
  formulasText: string;
  interpretationTitle: string;
  interpretation: Array<{ label: string; text: string }>;
  articleCta: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const defaults: Record<FieldKey, string> = {
  revenue: "1000000",
  cogs: "420000",
  operatingExpenses: "260000",
  interest: "30000",
  taxes: "55000",
  depreciation: "45000",
  amortization: "15000",
  totalAssets: "1500000",
  equity: "650000",
  totalLiabilities: "850000",
  currentAssets: "430000",
  currentLiabilities: "260000"
};

const fields: FieldKey[] = [
  "revenue",
  "cogs",
  "operatingExpenses",
  "interest",
  "taxes",
  "depreciation",
  "amortization",
  "totalAssets",
  "equity",
  "totalLiabilities",
  "currentAssets",
  "currentLiabilities"
];

const copy: Record<Locale, FinancialMetricsCalculatorCopy> = {
  pl: {
    brandLine: "Projekty, pasja, życie",
    nav: [
      { label: "Strona główna", href: "/pl" },
      { label: "O mnie", href: "/pl/o-mnie" },
      { label: "Portfolio", href: "/pl/portfolio" },
      { label: "Blog", href: "/pl/blog" },
      { label: "Kontakt", href: "/pl/kontakt" },
      { label: "Kalkulatory", href: "/pl/kalkulatory" }
    ],
    otherLocale: { label: "EN", href: "/en/financial-metrics" },
    heroEyebrow: "Finanse i analiza",
    heroTitle: "Kalkulator metryk finansowych",
    heroText:
      "Wprowadź dane finansowe firmy, a kalkulator policzy zysk brutto, zysk operacyjny, zysk netto, marżę netto, EBITDA, ROA, ROE, wskaźnik zadłużenia i wskaźnik bieżący.",
    primaryCta: "Przejdź do kalkulatora",
    secondaryCta: "Wróć do kalkulatorów",
    formTitle: "Dane wejściowe",
    reset: "Reset",
    fields: {
      revenue: { label: "Przychody", helper: "Całkowita sprzedaż w analizowanym okresie.", suffix: "zł" },
      cogs: { label: "COGS", helper: "Koszt sprzedanych towarów lub usług.", suffix: "zł" },
      operatingExpenses: { label: "Koszty operacyjne", helper: "Koszty sprzedaży, administracji i działalności bieżącej.", suffix: "zł" },
      interest: { label: "Odsetki", helper: "Koszty finansowania dłużnego.", suffix: "zł" },
      taxes: { label: "Podatki", helper: "Podatki uwzględniane w wyniku netto.", suffix: "zł" },
      depreciation: { label: "Amortyzacja", helper: "Amortyzacja środków trwałych.", suffix: "zł" },
      amortization: { label: "Deprecjacja / amortyzacja WNiP", helper: "Odpisy dla wartości niematerialnych lub dodatkowa deprecjacja.", suffix: "zł" },
      totalAssets: { label: "Aktywa ogółem", helper: "Łączna wartość aktywów firmy.", suffix: "zł" },
      equity: { label: "Kapitał własny", helper: "Kapitał przypisany właścicielom.", suffix: "zł" },
      totalLiabilities: { label: "Zobowiązania ogółem", helper: "Łączna wartość zobowiązań.", suffix: "zł" },
      currentAssets: { label: "Aktywa bieżące", helper: "Aktywa możliwe do upłynnienia w krótkim terminie.", suffix: "zł" },
      currentLiabilities: { label: "Zobowiązania bieżące", helper: "Zobowiązania krótkoterminowe.", suffix: "zł" }
    },
    resultsTitle: "Wyniki",
    emptyResult: "Uzupełnij dane, aby zobaczyć metryki finansowe.",
    validation: {
      required: "Uzupełnij wszystkie pola liczbami.",
      nonNegative: "Wartości nie mogą być ujemne.",
      division: "Przychody, aktywa, kapitał własny, aktywa bieżące i zobowiązania bieżące muszą być większe od 0."
    },
    groups: {
      profitability: "Rentowność",
      returns: "Zwrot i efektywność",
      structure: "Zadłużenie i płynność"
    },
    formulasTitle: "Wzory użyte w kalkulatorze",
    formulasText: "Kalkulator korzysta z podstawowych wzorów finansowych opisanych w artykule.",
    interpretationTitle: "Jak czytać wynik",
    interpretation: [
      { label: "Marża netto", text: "Pokazuje, jaka część przychodów zostaje w firmie jako zysk netto." },
      { label: "ROA i ROE", text: "Pomagają ocenić efektywność wykorzystania aktywów oraz kapitału własnego." },
      { label: "Current Ratio", text: "Wartość powyżej 1 oznacza, że aktywa bieżące przewyższają zobowiązania krótkoterminowe." }
    ],
    articleCta: "Przeczytaj artykuł o metrykach finansowych",
    contactTitle: "Kontakt",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  },
  en: {
    brandLine: "Projects, passion, life",
    nav: [
      { label: "Home", href: "/en" },
      { label: "About me", href: "/en/o-mnie" },
      { label: "Portfolio", href: "/en/portfolio" },
      { label: "Blog", href: "/en/blog" },
      { label: "Contact", href: "/en/kontakt" },
      { label: "Calculators", href: "/en/kalkulatory" }
    ],
    otherLocale: { label: "PL", href: "/pl/metryki-finansowe" },
    heroEyebrow: "Finance and analysis",
    heroTitle: "Financial Metrics Calculator",
    heroText:
      "Enter company financial data and the calculator will compute gross profit, operating profit, net profit, net margin, EBITDA, ROA, ROE, debt ratio, and current ratio.",
    primaryCta: "Go to calculator",
    secondaryCta: "Back to calculators",
    formTitle: "Inputs",
    reset: "Reset",
    fields: {
      revenue: { label: "Revenue", helper: "Total sales in the analyzed period.", suffix: "PLN" },
      cogs: { label: "COGS", helper: "Cost of goods or services sold.", suffix: "PLN" },
      operatingExpenses: { label: "Operating expenses", helper: "Sales, administrative, and day-to-day operating costs.", suffix: "PLN" },
      interest: { label: "Interest", helper: "Debt financing costs.", suffix: "PLN" },
      taxes: { label: "Taxes", helper: "Taxes included in net profit.", suffix: "PLN" },
      depreciation: { label: "Depreciation", helper: "Depreciation of fixed assets.", suffix: "PLN" },
      amortization: { label: "Amortization", helper: "Amortization of intangible assets.", suffix: "PLN" },
      totalAssets: { label: "Total assets", helper: "Total value of company assets.", suffix: "PLN" },
      equity: { label: "Equity", helper: "Owners' equity.", suffix: "PLN" },
      totalLiabilities: { label: "Total liabilities", helper: "Total value of liabilities.", suffix: "PLN" },
      currentAssets: { label: "Current assets", helper: "Assets available in the short term.", suffix: "PLN" },
      currentLiabilities: { label: "Current liabilities", helper: "Short-term liabilities.", suffix: "PLN" }
    },
    resultsTitle: "Results",
    emptyResult: "Complete the inputs to see financial metrics.",
    validation: {
      required: "Fill every field with a number.",
      nonNegative: "Values cannot be negative.",
      division: "Revenue, assets, equity, current assets, and current liabilities must be greater than 0."
    },
    groups: {
      profitability: "Profitability",
      returns: "Returns and efficiency",
      structure: "Debt and liquidity"
    },
    formulasTitle: "Formulas used by the calculator",
    formulasText: "The calculator uses the basic financial formulas described in the article.",
    interpretationTitle: "How to read the result",
    interpretation: [
      { label: "Net margin", text: "Shows what part of revenue remains in the company as net profit." },
      { label: "ROA and ROE", text: "Help assess the efficiency of assets and owners' equity." },
      { label: "Current Ratio", text: "A value above 1 means current assets exceed short-term liabilities." }
    ],
    articleCta: "Read the article about financial metrics",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

function formatNumber(value: number, locale: Locale, options?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat(locale === "pl" ? "pl-PL" : "en-US", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
    ...options
  }).format(value);
}

function parseInputs(values: Record<FieldKey, string>) {
  return Object.fromEntries(fields.map((key) => [key, Number.parseFloat(values[key])])) as Record<FieldKey, number>;
}

export function FinancialMetricsPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [values, setValues] = useState<Record<FieldKey, string>>(defaults);

  const analysis = useMemo(() => {
    const parsed = parseInputs(values);
    const allPresent = fields.every((key) => values[key].trim().length > 0 && Number.isFinite(parsed[key]));
    const nonNegative = fields.every((key) => parsed[key] >= 0);
    const canDivide =
      parsed.revenue > 0 &&
      parsed.totalAssets > 0 &&
      parsed.equity > 0 &&
      parsed.currentAssets > 0 &&
      parsed.currentLiabilities > 0;

    const errors: string[] = [];
    if (!allPresent) errors.push(t.validation.required);
    if (!nonNegative) errors.push(t.validation.nonNegative);
    if (!canDivide) errors.push(t.validation.division);

    const grossProfit = parsed.revenue - parsed.cogs;
    const operatingProfit = grossProfit - parsed.operatingExpenses;
    const netProfit = parsed.revenue - parsed.cogs - parsed.operatingExpenses - parsed.interest - parsed.taxes;
    const netMargin = (netProfit / parsed.revenue) * 100;
    const ebitda = operatingProfit + parsed.depreciation + parsed.amortization;
    const roa = (netProfit / parsed.totalAssets) * 100;
    const roe = (netProfit / parsed.equity) * 100;
    const debtRatio = parsed.totalLiabilities / parsed.totalAssets;
    const currentRatio = parsed.currentAssets / parsed.currentLiabilities;

    return {
      errors,
      result: errors.length
        ? null
        : {
            grossProfit,
            operatingProfit,
            netProfit,
            netMargin,
            ebitda,
            roa,
            roe,
            debtRatio,
            currentRatio
          }
    };
  }, [values, t]);

  const result = analysis.result;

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
        <img
          className="calculator-hero-image"
          src="/images/blog/financial-metrics.png"
          alt={locale === "pl" ? "Grafika przedstawiająca analizę metryk finansowych" : "Graphic showing financial metrics analysis"}
        />
      </section>

      <section className="section evm-layout" id="calculator">
        <form className="evm-form" onSubmit={(event) => event.preventDefault()}>
          <h2>{t.formTitle}</h2>
          {fields.map((key) => {
            const field = t.fields[key];
            return (
              <label className="evm-field" key={key}>
                <span>{field.label}</span>
                <div>
                  <input
                    min={0}
                    step="any"
                    type="number"
                    value={values[key]}
                    onChange={(event) => setValues((current) => ({ ...current, [key]: event.target.value }))}
                  />
                  <strong>{field.suffix}</strong>
                </div>
                <small>{field.helper}</small>
              </label>
            );
          })}
          <div className="evm-actions">
            <button type="button" className="secondary-action" onClick={() => setValues(defaults)}>
              {t.reset}
            </button>
          </div>
        </form>

        <aside className="evm-results" aria-live="polite">
          <h2>{t.resultsTitle}</h2>
          {analysis.errors.length > 0 ? (
            <>
              <div className="evm-alert-list">
                {analysis.errors.map((error) => (
                  <p key={error}>{error}</p>
                ))}
              </div>
              <p className="evm-empty">{t.emptyResult}</p>
            </>
          ) : result ? (
            <div className="evm-result-groups">
              <section className="evm-result-group">
                <h3>{t.groups.profitability}</h3>
                <div className="evm-result-grid">
                  <div>
                    <span>{locale === "pl" ? "Zysk brutto" : "Gross Profit"}</span>
                    <strong>{formatNumber(result.grossProfit, locale)}</strong>
                  </div>
                  <div>
                    <span>{locale === "pl" ? "Zysk operacyjny" : "Operating Profit"}</span>
                    <strong>{formatNumber(result.operatingProfit, locale)}</strong>
                  </div>
                  <div>
                    <span>{locale === "pl" ? "Zysk netto" : "Net Profit"}</span>
                    <strong>{formatNumber(result.netProfit, locale)}</strong>
                  </div>
                  <div>
                    <span>{locale === "pl" ? "Marża netto" : "Net Margin"}</span>
                    <strong>{formatNumber(result.netMargin, locale)}%</strong>
                  </div>
                </div>
              </section>
              <section className="evm-result-group">
                <h3>{t.groups.returns}</h3>
                <div className="evm-result-grid">
                  <div>
                    <span>EBITDA</span>
                    <strong>{formatNumber(result.ebitda, locale)}</strong>
                  </div>
                  <div>
                    <span>ROA</span>
                    <strong>{formatNumber(result.roa, locale)}%</strong>
                  </div>
                  <div>
                    <span>ROE</span>
                    <strong>{formatNumber(result.roe, locale)}%</strong>
                  </div>
                </div>
              </section>
              <section className="evm-result-group">
                <h3>{t.groups.structure}</h3>
                <div className="evm-result-grid">
                  <div>
                    <span>{locale === "pl" ? "Wskaźnik zadłużenia" : "Debt Ratio"}</span>
                    <strong>{formatNumber(result.debtRatio, locale)}</strong>
                  </div>
                  <div>
                    <span>{locale === "pl" ? "Wskaźnik bieżący" : "Current Ratio"}</span>
                    <strong>{formatNumber(result.currentRatio, locale)}</strong>
                  </div>
                </div>
              </section>
            </div>
          ) : null}
        </aside>
      </section>

      <section className="section evm-knowledge">
        <article>
          <h2>{t.formulasTitle}</h2>
          <p>{t.formulasText}</p>
          <div className="inline-formula-list">
            {(locale === "pl"
              ? [
                  "Marża zysku netto = Zysk netto / Przychody x 100%",
                  "ROA = Zysk netto / Aktywa ogółem x 100%",
                  "ROE = Zysk netto / Kapitał własny x 100%",
                  "Wskaźnik zadłużenia = Zobowiązania ogółem / Aktywa ogółem",
                  "Wskaźnik bieżący = Aktywa bieżące / Zobowiązania bieżące"
                ]
              : [
                  "Net Profit Margin = Net Profit / Revenue x 100%",
                  "ROA = Net Profit / Total Assets x 100%",
                  "ROE = Net Profit / Equity x 100%",
                  "Debt Ratio = Total Liabilities / Total Assets",
                  "Current Ratio = Current Assets / Current Liabilities"
                ]).map((formula) => (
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
          <div className="hero-actions">
            <a className="button secondary" href={`/${locale}/${locale === "pl" ? "metryki-finansowe-kluczowe-wskazniki-oceny-kondycji-firmy" : "financial-metrics-key-indicators-of-company-health"}`}>
              {t.articleCta}
            </a>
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
