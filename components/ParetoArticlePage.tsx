import { MathFormula } from "./MathFormula";

type Locale = "pl" | "en";

type ParetoArticleCopy = {
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  backToBlog: string;
  category: string;
  title: string;
  date: string;
  lead: string;
  calculatorLabel: string;
  calculatorHref: string;
  introTitle: string;
  introText: string;
  contextTitle: string;
  contextItems: string[];
  ruleTitle: string;
  ruleItems: string[];
  stepsTitle: string;
  steps: Array<{ code: string; title: string; text: string }>;
  formulaTitle: string;
  formula: string;
  dataTitle: string;
  tableHeaders: [string, string, string, string];
  dataRows: Array<{ problem: string; count: string; share: string; cumulative: string }>;
  chartTitle: string;
  chartItems: string[];
  benefitsTitle: string;
  benefits: string[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, ParetoArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/pareto-method-8020-rule-in-project-management-pmi" },
    backToBlog: "Wróć do bloga",
    category: "Analiza jakości",
    title: "Metoda Pareto - zasada 80/20 w zarządzaniu projektami (PMI)",
    date: "31 lipca 2025",
    lead:
      "Metoda Pareto to jedno z kluczowych narzędzi analitycznych wykorzystywanych w zarządzaniu projektami według PMI. Pomaga skoncentrować działania na przyczynach, które generują największy wpływ na projekt.",
    calculatorLabel: "Przejdź do kalkulatora Pareto",
    calculatorHref: "/pl/pareto",
    introTitle: "Na czym polega metoda Pareto?",
    introText:
      "Zasada 80/20 mówi, że znacząca część skutków wynika zwykle z niewielkiej liczby przyczyn. W praktyce projektowej wykres Pareto pozwala szybko wskazać problemy, których rozwiązanie przyniesie największą poprawę jakości, terminowości albo efektywności.",
    contextTitle: "Wykres Pareto w kontekście PMI",
    contextItems: ["zarządzanie jakością i kontrola jakości", "analiza ryzyka oraz ocena ryzyk", "analiza przyczyn i skutków, także obok diagramu Ishikawy"],
    ruleTitle: "Zasada 80/20",
    ruleItems: [
      "80% skutków pochodzi często z 20% przyczyn.",
      "Zespół projektowy może skupić energię na najważniejszych problemach.",
      "Metoda sprawdza się w analizie jakości, ryzyka i optymalizacji procesów."
    ],
    stepsTitle: "Jak stworzyć wykres Pareto?",
    steps: [
      { code: "01", title: "Zbierz dane", text: "Zidentyfikuj problemy, na przykład opóźnienia, błędy, przeciążenia albo problemy jakościowe." },
      { code: "02", title: "Policz wystąpienia", text: "Określ, ile razy pojawił się każdy problem w analizowanym okresie." },
      { code: "03", title: "Posortuj kategorie", text: "Ułóż problemy malejąco według liczby wystąpień." },
      { code: "04", title: "Oblicz procenty", text: "Dla każdej kategorii policz udział procentowy w łącznej liczbie problemów." },
      { code: "05", title: "Dodaj procent skumulowany", text: "Sumuj udziały procentowe kolejnych kategorii, aby zobaczyć, gdzie kończy się główny wpływ." },
      { code: "06", title: "Narysuj wykres", text: "Użyj słupków dla częstotliwości i linii dla procentu skumulowanego." }
    ],
    formulaTitle: "Wzór na udział procentowy",
    formula: "Procent (%) = (Liczba wystąpień / Łączna liczba problemów) x 100",
    dataTitle: "Przykład danych",
    tableHeaders: ["Problem", "Liczba wystąpień", "Udział", "Skumulowany procent"],
    dataRows: [
      { problem: "Opóźnienia w dostawach", count: "50", share: "45,45%", cumulative: "45,45%" },
      { problem: "Błędy w dokumentacji", count: "30", share: "27,27%", cumulative: "72,72%" },
      { problem: "Przeciążenie zasobów", count: "15", share: "13,64%", cumulative: "86,36%" },
      { problem: "Problemy z jakością", count: "10", share: "9,09%", cumulative: "95,45%" },
      { problem: "Inne", count: "5", share: "4,55%", cumulative: "100%" }
    ],
    chartTitle: "Budowa wykresu Pareto",
    chartItems: ["oś X: kategorie problemów", "lewa oś Y: liczba przypadków", "prawa oś Y: skumulowany procent"],
    benefitsTitle: "Korzyści z wykresu Pareto w PMI",
    benefits: [
      "identyfikacja kluczowych przyczyn problemów",
      "skupienie zasobów na tym, co najważniejsze",
      "zwiększenie efektywności i jakości działań",
      "lepsze decyzje dzięki prostej wizualizacji danych"
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Wykres Pareto to praktyczne narzędzie, które pomaga menedżerom projektów wybierać działania o największym wpływie. Zgodnie z zasadą 80/20 eliminacja kluczowych przyczyn może znacząco ograniczyć większość negatywnych skutków w projekcie.",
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
    otherLocale: { label: "PL", href: "/pl/metoda-pareto-zasada-8020-w-zarzadzaniu-projektami-pmi" },
    backToBlog: "Back to blog",
    category: "Quality analysis",
    title: "Pareto method - the 80/20 rule in project management (PMI)",
    date: "July 31, 2025",
    lead:
      "The Pareto method is one of the key analytical tools used in PMI project management. It helps focus action on the causes that create the greatest impact on a project.",
    calculatorLabel: "Go to the Pareto calculator",
    calculatorHref: "/en/pareto",
    introTitle: "What is the Pareto method?",
    introText:
      "The 80/20 rule says that a significant share of outcomes often comes from a small number of causes. In project practice, a Pareto chart helps quickly identify the problems whose resolution will bring the biggest improvement in quality, timeliness, or efficiency.",
    contextTitle: "Pareto chart in the PMI context",
    contextItems: ["quality management and quality control", "risk analysis and risk assessment", "cause-and-effect analysis, also alongside an Ishikawa diagram"],
    ruleTitle: "The 80/20 rule",
    ruleItems: [
      "80% of effects often come from 20% of causes.",
      "A project team can focus energy on the most important problems.",
      "The method works well in quality analysis, risk analysis, and process optimization."
    ],
    stepsTitle: "How to create a Pareto chart",
    steps: [
      { code: "01", title: "Collect data", text: "Identify issues such as delays, errors, overload, or quality problems." },
      { code: "02", title: "Count occurrences", text: "Determine how many times each problem appeared in the analyzed period." },
      { code: "03", title: "Sort categories", text: "Order problems from the highest to the lowest number of occurrences." },
      { code: "04", title: "Calculate percentages", text: "For each category, calculate its percentage share of all problems." },
      { code: "05", title: "Add cumulative percentage", text: "Sum the percentages across categories to see where the main impact ends." },
      { code: "06", title: "Draw the chart", text: "Use bars for frequency and a line for cumulative percentage." }
    ],
    formulaTitle: "Percentage share formula",
    formula: "Percentage (%) = (Number of occurrences / Total number of problems) x 100",
    dataTitle: "Example data",
    tableHeaders: ["Problem", "Occurrences", "Share", "Cumulative percentage"],
    dataRows: [
      { problem: "Delivery delays", count: "50", share: "45.45%", cumulative: "45.45%" },
      { problem: "Documentation errors", count: "30", share: "27.27%", cumulative: "72.72%" },
      { problem: "Resource overload", count: "15", share: "13.64%", cumulative: "86.36%" },
      { problem: "Quality problems", count: "10", share: "9.09%", cumulative: "95.45%" },
      { problem: "Other", count: "5", share: "4.55%", cumulative: "100%" }
    ],
    chartTitle: "Pareto chart structure",
    chartItems: ["X axis: problem categories", "left Y axis: number of cases", "right Y axis: cumulative percentage"],
    benefitsTitle: "Benefits of a Pareto chart in PMI",
    benefits: [
      "identifying the key causes of problems",
      "focusing resources on what matters most",
      "increasing efficiency and quality of actions",
      "better decisions through simple data visualization"
    ],
    summaryTitle: "Summary",
    summaryText:
      "A Pareto chart is a practical tool that helps project managers choose actions with the greatest impact. According to the 80/20 rule, eliminating key causes can significantly reduce most negative effects in a project.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function ParetoArticlePage({ locale }: { locale: Locale }) {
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
              <a className="button" href={t.calculatorHref}>
                {t.calculatorLabel}
              </a>
            </div>
            <img
              className="article-hero-image"
              src="/images/blog/pareto.png"
              alt={locale === "pl" ? "Grafika przedstawiająca metodę Pareto i zasadę 80/20" : "Graphic showing the Pareto method and the 80/20 rule"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.ruleTitle}</h2>
            <ul className="article-compact-list">
              {t.ruleItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.contextTitle}</h2>
            <ul className="plain-list">
              {t.contextItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="article-summary-box">
            <h2>{t.formulaTitle}</h2>
            <MathFormula value={t.formula} />
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.stepsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.steps.map((step) => (
              <section className="formula-card" key={step.code}>
                <span>{step.code}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.dataTitle}</h2>
          </div>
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
                {t.dataRows.map((row) => (
                  <tr key={row.problem}>
                    <td>{row.problem}</td>
                    <td>{row.count}</td>
                    <td>{row.share}</td>
                    <td>{row.cumulative}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.chartTitle}</h2>
            <ul className="plain-list">
              {t.chartItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="article-summary-box">
            <h2>{t.benefitsTitle}</h2>
            <ul className="article-compact-list">
              {t.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="article-summary-box wide">
            <h2>{t.summaryTitle}</h2>
            <p>{t.summaryText}</p>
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
