import { MathFormula } from "./MathFormula";

type Locale = "pl" | "en";

type Metric = {
  code: string;
  title: string;
  description: string;
  formula?: string;
};

type FinancialMetricsCopy = {
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  backToBlog: string;
  category: string;
  title: string;
  date: string;
  lead: string;
  introTitle: string;
  introText: string;
  metricsTitle: string;
  metricsLead: string;
  metrics: Metric[];
  importanceTitle: string;
  importance: string[];
  summaryTitle: string;
  summaryText: string;
  calculatorTitle: string;
  calculatorText: string;
  calculatorLink: { label: string; href: string };
  tableTitle: string;
  summaryRows: Array<{ metric: string; meaning: string }>;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, FinancialMetricsCopy> = {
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
    otherLocale: { label: "EN", href: "/en/financial-metrics-key-indicators-of-company-health" },
    backToBlog: "Wróć do bloga",
    category: "Finanse i analiza",
    title: "Metryki finansowe - kluczowe wskaźniki oceny kondycji firmy",
    date: "04 września 2025",
    lead:
      "Metryki finansowe pomagają ocenić sytuację firmy, jej rentowność, płynność i efektywność wykorzystania zasobów. Dobrze zinterpretowane wskaźniki wspierają trafniejsze decyzje biznesowe.",
    introTitle: "Dlaczego metryki finansowe są ważne?",
    introText:
      "Menedżerowie, inwestorzy i analitycy używają metryk finansowych, aby zrozumieć, jak firma generuje przychody, kontroluje koszty i utrzymuje stabilność. Same liczby nie wystarczą - dopiero porównanie wskaźników w czasie, z planem albo z innymi firmami pokazuje realny obraz kondycji przedsiębiorstwa.",
    metricsTitle: "Najważniejsze metryki finansowe",
    metricsLead:
      "Poniżej znajdują się najczęściej używane wskaźniki wraz z krótką interpretacją i wzorami tam, gdzie są potrzebne.",
    metrics: [
      {
        code: "REV",
        title: "Przychody (Revenue)",
        description:
          "Całkowita wartość sprzedaży produktów lub usług w danym okresie. To punkt wyjścia do dalszej analizy wyników finansowych."
      },
      {
        code: "GP",
        title: "Zysk brutto (Gross Profit)",
        description:
          "Różnica między przychodami a kosztem sprzedanych towarów. Pokazuje, ile firma zarabia przed kosztami operacyjnymi.",
        formula: "Zysk brutto = Przychody - COGS"
      },
      {
        code: "OP",
        title: "Zysk operacyjny (Operating Profit)",
        description:
          "Zysk po odjęciu kosztów operacyjnych. Odzwierciedla efektywność codziennej działalności firmy.",
        formula: "Zysk operacyjny = Zysk brutto - Koszty operacyjne"
      },
      {
        code: "NP",
        title: "Zysk netto (Net Profit)",
        description:
          "Końcowy wynik finansowy po uwzględnieniu wszystkich kosztów, odsetek i podatków.",
        formula: "Zysk netto = Przychody - Wszystkie koszty"
      },
      {
        code: "NPM",
        title: "Marża zysku netto (Net Profit Margin)",
        description:
          "Pokazuje, ile firma faktycznie zarabia z każdej złotówki przychodu.",
        formula: "Marża zysku netto = Zysk netto / Przychody x 100%"
      },
      {
        code: "EBITDA",
        title: "EBITDA",
        description:
          "Zysk przed odsetkami, podatkami, amortyzacją i deprecjacją. Pomaga ocenić rentowność operacyjną niezależnie od struktury finansowania.",
        formula: "EBITDA = Zysk operacyjny + Amortyzacja + Deprecjacja"
      },
      {
        code: "ROA",
        title: "ROA (Return on Assets)",
        description:
          "Mierzy, jak efektywnie firma wykorzystuje swój majątek do generowania zysku.",
        formula: "ROA = Zysk netto / Aktywa ogółem x 100%"
      },
      {
        code: "ROE",
        title: "ROE (Return on Equity)",
        description:
          "Pokazuje, ile firma zarabia na kapitale dostarczonym przez właścicieli.",
        formula: "ROE = Zysk netto / Kapitał własny x 100%"
      },
      {
        code: "DR",
        title: "Wskaźnik zadłużenia (Debt Ratio)",
        description:
          "Określa, jaka część majątku firmy jest finansowana długiem.",
        formula: "Wskaźnik zadłużenia = Zobowiązania ogółem / Aktywa ogółem"
      },
      {
        code: "CR",
        title: "Wskaźnik bieżący (Current Ratio)",
        description:
          "Mierzy zdolność firmy do regulowania zobowiązań krótkoterminowych.",
        formula: "Wskaźnik bieżący = Aktywa bieżące / Zobowiązania bieżące"
      }
    ],
    importanceTitle: "Dlaczego warto je śledzić?",
    importance: [
      "Pomagają ocenić rentowność, stabilność i płynność firmy.",
      "Wspierają decyzje strategiczne oraz operacyjne.",
      "Ułatwiają porównywanie wyników między firmami lub okresami.",
      "Dostarczają twardych danych dla inwestorów i interesariuszy.",
      "Wskazują obszary wymagające optymalizacji albo kontroli."
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Metryki finansowe stanowią fundament skutecznego zarządzania firmą. Pozwalają ocenić efektywność operacyjną, zdolność do generowania zysku i ogólną kondycję finansową przedsiębiorstwa.",
    calculatorTitle: "Chcesz policzyć wskaźniki?",
    calculatorText:
      "Skorzystaj z kalkulatora metryk finansowych, aby szybko wyliczyć najważniejsze wartości i porównać kondycję firmy.",
    calculatorLink: { label: "Otwórz kalkulator metryk finansowych", href: "/pl/metryki-finansowe" },
    tableTitle: "Wskaźniki w pigułce",
    summaryRows: [
      { metric: "Przychody", meaning: "Skala sprzedaży w analizowanym okresie." },
      { metric: "Zysk brutto", meaning: "Rentowność po koszcie sprzedanych towarów." },
      { metric: "Zysk operacyjny", meaning: "Efektywność podstawowej działalności." },
      { metric: "Zysk netto", meaning: "Końcowy wynik po wszystkich kosztach." },
      { metric: "Marża netto", meaning: "Procent przychodów zostający jako zysk." },
      { metric: "EBITDA", meaning: "Rentowność operacyjna przed finansowaniem i amortyzacją." },
      { metric: "ROA / ROE", meaning: "Efektywność aktywów i kapitału własnego." },
      { metric: "Debt Ratio / Current Ratio", meaning: "Zadłużenie i płynność krótkoterminowa." }
    ],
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
    otherLocale: { label: "PL", href: "/pl/metryki-finansowe-kluczowe-wskazniki-oceny-kondycji-firmy" },
    backToBlog: "Back to blog",
    category: "Finance and analysis",
    title: "Financial metrics - key indicators of company health",
    date: "September 4, 2025",
    lead:
      "Financial metrics help evaluate a company's situation, profitability, liquidity, and efficiency in using resources. Properly interpreted indicators support better business decisions.",
    introTitle: "Why do financial metrics matter?",
    introText:
      "Managers, investors, and analysts use financial metrics to understand how a company generates revenue, controls costs, and maintains stability. Numbers alone are not enough - comparing indicators over time, against plan, or with other companies reveals the real picture of business health.",
    metricsTitle: "The most important financial metrics",
    metricsLead:
      "Below are the most commonly used indicators with short interpretations and formulas where they are needed.",
    metrics: [
      {
        code: "REV",
        title: "Revenue",
        description:
          "The total value of products or services sold in a given period. It is the starting point for further financial analysis."
      },
      {
        code: "GP",
        title: "Gross Profit",
        description:
          "Revenue minus cost of goods sold. It shows how much the company earns before operating expenses.",
        formula: "Gross Profit = Revenue - COGS"
      },
      {
        code: "OP",
        title: "Operating Profit",
        description:
          "Profit after deducting operating expenses. It reflects the efficiency of everyday business activity.",
        formula: "Operating Profit = Gross Profit - Operating Expenses"
      },
      {
        code: "NP",
        title: "Net Profit",
        description:
          "The final financial result after all costs, interest, and taxes are included.",
        formula: "Net Profit = Revenue - Total Costs"
      },
      {
        code: "NPM",
        title: "Net Profit Margin",
        description:
          "Shows how much the company actually earns from each unit of revenue.",
        formula: "Net Profit Margin = Net Profit / Revenue x 100%"
      },
      {
        code: "EBITDA",
        title: "EBITDA",
        description:
          "Earnings before interest, taxes, depreciation, and amortization. It helps assess operating profitability regardless of financing structure.",
        formula: "EBITDA = Operating Profit + Depreciation + Amortization"
      },
      {
        code: "ROA",
        title: "ROA (Return on Assets)",
        description:
          "Measures how efficiently the company uses its assets to generate profit.",
        formula: "ROA = Net Profit / Total Assets x 100%"
      },
      {
        code: "ROE",
        title: "ROE (Return on Equity)",
        description:
          "Shows how much profit the company generates from owners' equity.",
        formula: "ROE = Net Profit / Equity x 100%"
      },
      {
        code: "DR",
        title: "Debt Ratio",
        description:
          "Defines what share of company assets is financed with debt.",
        formula: "Debt Ratio = Total Liabilities / Total Assets"
      },
      {
        code: "CR",
        title: "Current Ratio",
        description:
          "Measures the company's ability to cover short-term liabilities.",
        formula: "Current Ratio = Current Assets / Current Liabilities"
      }
    ],
    importanceTitle: "Why track these metrics?",
    importance: [
      "They help assess profitability, stability, and liquidity.",
      "They support strategic and operational decisions.",
      "They make it easier to compare results across companies or periods.",
      "They provide hard data for investors and stakeholders.",
      "They reveal areas that require optimization or control."
    ],
    summaryTitle: "Summary",
    summaryText:
      "Financial metrics are a foundation of effective company management. They help assess operational efficiency, the ability to generate profit, and overall financial health.",
    calculatorTitle: "Want to calculate the indicators?",
    calculatorText:
      "Use the financial metrics calculator to quickly calculate key values and compare company health.",
    calculatorLink: { label: "Open the financial metrics calculator", href: "/en/financial-metrics" },
    tableTitle: "Metrics at a glance",
    summaryRows: [
      { metric: "Revenue", meaning: "Sales scale in the analyzed period." },
      { metric: "Gross Profit", meaning: "Profitability after cost of goods sold." },
      { metric: "Operating Profit", meaning: "Efficiency of core operations." },
      { metric: "Net Profit", meaning: "Final result after all costs." },
      { metric: "Net Margin", meaning: "Percentage of revenue retained as profit." },
      { metric: "EBITDA", meaning: "Operating profitability before financing and amortization." },
      { metric: "ROA / ROE", meaning: "Efficiency of assets and owners' equity." },
      { metric: "Debt Ratio / Current Ratio", meaning: "Leverage and short-term liquidity." }
    ],
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function FinancialMetricsArticlePage({ locale }: { locale: Locale }) {
  const t = copy[locale];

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

      <article className="article-shell">
        <header className="article-hero">
          <a className="article-back" href={`/${locale}/blog`}>
            {t.backToBlog}
          </a>
          <div className="article-hero-grid">
            <div>
              <p className="eyebrow">{t.category}</p>
              <h1>{t.title}</h1>
              <p className="article-date">{t.date}</p>
              <p className="lead">{t.lead}</p>
            </div>
            <img
              className="article-hero-image"
              src="/images/blog/financial-metrics.png"
              alt={locale === "pl" ? "Grafika przedstawiająca metryki finansowe" : "Graphic showing financial metrics"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.importanceTitle}</h2>
            <ul className="article-compact-list">
              {t.importance.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.metricsTitle}</h2>
            <p>{t.metricsLead}</p>
          </div>
          <div className="formula-grid">
            {t.metrics.map((metric) => (
              <section className="formula-card" key={metric.code}>
                <span>{metric.code}</span>
                <h3>{metric.title}</h3>
                <p>{metric.description}</p>
                {metric.formula ? <MathFormula value={metric.formula} /> : null}
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.summaryTitle}</h2>
            <p>{t.summaryText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.calculatorTitle}</h2>
            <p>{t.calculatorText}</p>
            <a className="button primary" href={t.calculatorLink.href}>
              {t.calculatorLink.label}
            </a>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.tableTitle}</h2>
          </div>
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  <th>{locale === "pl" ? "Wskaźnik" : "Metric"}</th>
                  <th>{locale === "pl" ? "Co pokazuje?" : "What does it show?"}</th>
                </tr>
              </thead>
              <tbody>
                {t.summaryRows.map((row) => (
                  <tr key={row.metric}>
                    <td>{row.metric}</td>
                    <td>{row.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </article>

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
