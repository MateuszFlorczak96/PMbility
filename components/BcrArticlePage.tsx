import { MathFormula } from "./MathFormula";

type Locale = "pl" | "en";

type Interpretation = {
  value: string;
  meaning: string;
};

type UseCase = {
  title: string;
  text: string;
};

type RelatedMetric = {
  name: string;
  description: string;
};

type BcrArticleCopy = {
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
  formulaTitle: string;
  formulaLead: string;
  formula: string;
  benefitLabel: string;
  benefitText: string;
  costLabel: string;
  costText: string;
  interpretationTitle: string;
  interpretation: Interpretation[];
  exampleTitle: string;
  exampleFormula: string;
  exampleText: string;
  useTitle: string;
  useCases: UseCase[];
  metricsTitle: string;
  metricsLead: string;
  relatedMetrics: RelatedMetric[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, BcrArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/bcr-benefit-cost-ratio" },
    backToBlog: "Wróć do bloga",
    category: "Finanse i analiza",
    title: "Wskaźnik BCR - Benefit-Cost Ratio",
    date: "03 października 2025",
    lead:
      "BCR pomaga szybko ocenić, czy korzyści z projektu przewyższają koszty jego realizacji.",
    introTitle: "Czym jest BCR?",
    introText:
      "Wskaźnik korzyści do kosztów (BCR, ang. Benefit-Cost Ratio) to jedno z podstawowych narzędzi oceny opłacalności projektów. Pozwala określić, czy planowane korzyści przewyższają koszty realizacji przedsięwzięcia. Jest używany w analizie finansowej, ekonomicznej i w zarządzaniu portfelem projektów.",
    formulaTitle: "Definicja i wzór",
    formulaLead: "W najprostszym ujęciu BCR porównuje całkowite korzyści z całkowitymi kosztami projektu.",
    formula: "BCR = Całkowite korzyści / Całkowite koszty",
    benefitLabel: "Korzyści (Benefit)",
    benefitText:
      "Wszystkie pozytywne efekty wynikające z projektu: wzrost przychodów, oszczędności, poprawa jakości, wyższa satysfakcja klienta lub ograniczenie ryzyka.",
    costLabel: "Koszty (Cost)",
    costText:
      "Wszystkie nakłady potrzebne do realizacji projektu: koszty finansowe, czasowe, materiałowe, organizacyjne i utrzymaniowe.",
    interpretationTitle: "Jak interpretować wynik?",
    interpretation: [
      { value: "BCR > 1", meaning: "Projekt jest opłacalny, bo korzyści przewyższają koszty." },
      { value: "BCR = 1", meaning: "Projekt ma neutralną wartość ekonomiczną." },
      { value: "BCR < 1", meaning: "Projekt jest nieopłacalny w analizowanym wariancie." }
    ],
    exampleTitle: "Przykład obliczenia",
    exampleFormula: "BCR = 200 000 / 100 000 = 2,0",
    exampleText:
      "Jeśli projekt przyniesie 200 000 zł korzyści i kosztuje 100 000 zł, BCR wynosi 2,0. Oznacza to, że każda wydana złotówka przynosi 2 zł korzyści.",
    useTitle: "Zastosowanie BCR w praktyce",
    useCases: [
      {
        title: "Analiza inwestycji",
        text: "Pomaga wybrać projekty, które powinny być realizowane, gdy zasoby są ograniczone."
      },
      {
        title: "Porównywanie wariantów",
        text: "Ułatwia zestawienie kilku opcji i wskazanie tej, która daje najlepszą relację korzyści do kosztów."
      },
      {
        title: "Priorytetyzacja portfela",
        text: "Wspiera decyzje o kolejności finansowania projektów i programów."
      }
    ],
    metricsTitle: "BCR a inne wskaźniki",
    metricsLead:
      "BCR jest prosty i intuicyjny, ale najlepiej działa jako część szerszej analizy efektywności finansowej.",
    relatedMetrics: [
      { name: "NPV (Net Present Value)", description: "Wartość bieżąca netto, czyli różnica między zdyskontowanymi korzyściami i kosztami." },
      { name: "IRR (Internal Rate of Return)", description: "Wewnętrzna stopa zwrotu pokazująca rentowność inwestycji." },
      { name: "Payback Period", description: "Okres, po którym inwestycja zwraca poniesione nakłady." }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "BCR to użyteczne narzędzie do oceny efektywności inwestycji i projektów. Jego prostota sprawia, że jest wygodny dla menedżerów i analityków, ale wynik warto interpretować razem z innymi miarami oraz jakością przyjętych założeń.",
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
    otherLocale: { label: "PL", href: "/pl/wskaznik-bcr-benefit-cost-ratio" },
    backToBlog: "Back to blog",
    category: "Finance and analysis",
    title: "BCR - Benefit-Cost Ratio",
    date: "October 3, 2025",
    lead:
      "BCR helps quickly assess whether the benefits of a project exceed the cost of delivery.",
    introTitle: "What is BCR?",
    introText:
      "Benefit-Cost Ratio (BCR) is one of the basic tools for assessing project viability. It shows whether planned benefits exceed the costs required to deliver an initiative. It is used in financial analysis, economic analysis, and project portfolio management.",
    formulaTitle: "Definition and formula",
    formulaLead: "In its simplest form, BCR compares total benefits with total project costs.",
    formula: "BCR = Total benefits / Total costs",
    benefitLabel: "Benefits",
    benefitText:
      "All positive effects from the project: revenue growth, savings, quality improvement, higher customer satisfaction, or risk reduction.",
    costLabel: "Costs",
    costText:
      "All inputs required to deliver the project: financial, time, material, organizational, and maintenance costs.",
    interpretationTitle: "How to interpret the result",
    interpretation: [
      { value: "BCR > 1", meaning: "The project is viable because benefits exceed costs." },
      { value: "BCR = 1", meaning: "The project has neutral economic value." },
      { value: "BCR < 1", meaning: "The project is not viable in the analyzed scenario." }
    ],
    exampleTitle: "Calculation example",
    exampleFormula: "BCR = 200,000 / 100,000 = 2.0",
    exampleText:
      "If a project generates 200,000 in benefits and costs 100,000, its BCR equals 2.0. This means every unit spent returns 2 units of benefit.",
    useTitle: "BCR in practice",
    useCases: [
      {
        title: "Investment analysis",
        text: "Helps decide which projects should be delivered when resources are limited."
      },
      {
        title: "Option comparison",
        text: "Makes it easier to compare several alternatives and identify the best benefit-cost relationship."
      },
      {
        title: "Portfolio prioritization",
        text: "Supports decisions about the order in which projects and programs receive funding."
      }
    ],
    metricsTitle: "BCR and other indicators",
    metricsLead:
      "BCR is simple and intuitive, but it works best as part of a broader financial effectiveness analysis.",
    relatedMetrics: [
      { name: "NPV (Net Present Value)", description: "Net present value: the difference between discounted benefits and costs." },
      { name: "IRR (Internal Rate of Return)", description: "The internal rate of return showing investment profitability." },
      { name: "Payback Period", description: "The time after which the investment recovers its costs." }
    ],
    summaryTitle: "Summary",
    summaryText:
      "BCR is a useful tool for assessing the effectiveness of investments and projects. Its simplicity makes it convenient for managers and analysts, but the result should be interpreted together with other measures and the quality of underlying assumptions.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function BcrArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/bcr.png"
              alt={locale === "pl" ? "Grafika o wskaźniku BCR" : "Graphic about the BCR indicator"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.summaryTitle}</h2>
            <p>{t.summaryText}</p>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.formulaTitle}</h2>
            <p>{t.formulaLead}</p>
          </div>
          <div className="formula-grid">
            <section className="formula-card">
              <span>BCR</span>
              <h3>{locale === "pl" ? "Wzór" : "Formula"}</h3>
              <MathFormula value={t.formula} />
            </section>
            <section className="formula-card">
              <span>01</span>
              <h3>{t.benefitLabel}</h3>
              <p>{t.benefitText}</p>
            </section>
            <section className="formula-card">
              <span>02</span>
              <h3>{t.costLabel}</h3>
              <p>{t.costText}</p>
            </section>
          </div>
        </section>

        <section className="article-section article-two-column">
          <div className="article-summary-box">
            <h2>{t.interpretationTitle}</h2>
            <ul className="article-compact-list">
              {t.interpretation.map((item) => (
                <li key={item.value}>
                  <strong>{item.value}</strong> - {item.meaning}
                </li>
              ))}
            </ul>
          </div>
          <div className="article-summary-box">
            <h2>{t.exampleTitle}</h2>
            <MathFormula value={t.exampleFormula} />
            <p>{t.exampleText}</p>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.useTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.useCases.map((item, index) => (
              <section className="formula-card" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.metricsTitle}</h2>
            <p>{t.metricsLead}</p>
          </div>
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  <th>{locale === "pl" ? "Wskaźnik" : "Indicator"}</th>
                  <th>{locale === "pl" ? "Znaczenie" : "Meaning"}</th>
                </tr>
              </thead>
              <tbody>
                {t.relatedMetrics.map((metric) => (
                  <tr key={metric.name}>
                    <td>{metric.name}</td>
                    <td>{metric.description}</td>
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
