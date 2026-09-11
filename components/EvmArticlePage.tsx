import { MathFormula } from "./MathFormula";

type Locale = "pl" | "en";

type Formula = {
  code: string;
  name: string;
  formula?: string;
  description: string;
  interpretation?: string;
};

type ArticleCopy = {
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
  introPoints: string[];
  formulasTitle: string;
  formulasLead: string;
  formulas: Formula[];
  benefitsTitle: string;
  benefits: string[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const articleCopy: Record<Locale, ArticleCopy> = {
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
    otherLocale: {
      label: "EN",
      href: "/en/earned-value-management-what-it-is-and-how-it-helps-project-management"
    },
    backToBlog: "Wróć do bloga",
    category: "Earned Value Management",
    title: "Earned Value Management (EVM) - czym jest i jak pomaga w zarządzaniu projektami?",
    date: "09 lipca 2025",
    lead:
      "Zarządzanie projektami to nie tylko planowanie zadań i terminów, ale przede wszystkim kontrolowanie postępów oraz budżetu. Earned Value Management łączy zakres, koszty i czas, pomagając ocenić rzeczywistą kondycję projektu.",
    calculatorLabel: "Przejdź do kalkulatora EVM",
    calculatorHref: "/pl/evm",
    introTitle: "Czym jest Earned Value Management?",
    introText:
      "EVM to technika pomiaru postępu projektu w sposób ilościowy i obiektywny. Pozwala sprawdzić, co było zaplanowane, co rzeczywiście wykonano i ile wydano na realizację prac.",
    introPoints: ["ile zaplanowano", "ile wykonano", "ile wydano"],
    formulasTitle: "Kluczowe wskaźniki i wzory EVM",
    formulasLead: "Poniżej znajdują się najważniejsze pojęcia oraz formuły stosowane w analizie Earned Value Management.",
    formulas: [
      {
        code: "BAC",
        name: "Budget at Completion",
        description: "Całkowity budżet projektu, czyli planowany koszt zakończenia projektu."
      },
      {
        code: "PV",
        name: "Planned Value",
        formula: "PV = % zaplanowanego czasu x BAC",
        description: "Wartość zaplanowana, czyli ile prac powinno być wykonane na danym etapie według planu."
      },
      {
        code: "EV",
        name: "Earned Value",
        formula: "EV = % zrealizowanych prac x BAC",
        description: "Wartość wypracowana, czyli wartość prac faktycznie wykonanych do tej pory."
      },
      {
        code: "AC",
        name: "Actual Cost",
        formula: "AC = rzeczywiście poniesione koszty",
        description: "Koszt rzeczywisty, czyli suma wydatków poniesionych na wykonane zadania."
      },
      {
        code: "CV",
        name: "Cost Variance",
        formula: "CV = EV - AC",
        description: "Odchylenie kosztów, czyli różnica między wartością wypracowaną a rzeczywistym kosztem.",
        interpretation: "CV > 0 oznacza oszczędność."
      },
      {
        code: "CPI",
        name: "Cost Performance Index",
        formula: "CPI = EV / AC",
        description: "Wskaźnik wydajności kosztowej pokazujący, ile wartości uzyskano z każdego wydanego złotego.",
        interpretation: "CPI > 1 oznacza efektywną realizację kosztową."
      },
      {
        code: "SV",
        name: "Schedule Variance",
        formula: "SV = EV - PV",
        description: "Odchylenie harmonogramu, czyli różnica między wykonanymi a zaplanowanymi pracami.",
        interpretation: "SV > 0 oznacza wyprzedzenie harmonogramu."
      },
      {
        code: "SPI",
        name: "Schedule Performance Index",
        formula: "SPI = EV / PV",
        description: "Wskaźnik wydajności harmonogramu opisujący tempo realizacji względem planu.",
        interpretation: "SPI > 1 oznacza szybszą realizację niż planowano."
      },
      {
        code: "EAC",
        name: "Estimate at Completion",
        formula: "EAC = BAC / CPI",
        description: "Szacowany całkowity koszt zakończenia projektu przy obecnym poziomie wydajności."
      },
      {
        code: "ETC",
        name: "Estimate to Complete",
        formula: "ETC = EAC - AC",
        description: "Szacowany koszt dokończenia pozostałych prac w projekcie."
      },
      {
        code: "VAC",
        name: "Variance at Completion",
        formula: "VAC = BAC - EAC",
        description: "Odchylenie na zakończenie, czyli różnica między budżetem a prognozowanym kosztem.",
        interpretation: "VAC > 0 oznacza możliwą oszczędność."
      },
      {
        code: "TCPI",
        name: "To-Complete Performance Index",
        formula: "TCPI = (BAC - EV) / (BAC - AC)",
        description: "Wskaźnik wymaganej wydajności do zakończenia projektu w ramach budżetu.",
        interpretation: "TCPI > 1 oznacza potrzebę lepszej wydajności."
      }
    ],
    benefitsTitle: "Dlaczego warto korzystać z EVM?",
    benefits: [
      "Dokładnie oceniasz, gdzie jesteś z projektem.",
      "Wcześnie wykrywasz ryzyka budżetowe i czasowe.",
      "Podejmujesz lepsze decyzje na podstawie realnych danych.",
      "Przewidujesz końcowy koszt i czas realizacji projektu."
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Earned Value Management to nie tylko narzędzie kontroli. To system wczesnego ostrzegania, który pozwala prowadzić projekty bardziej świadomie i profesjonalnie, także w mniejszych inicjatywach.",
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
    otherLocale: {
      label: "PL",
      href: "/pl/earned-value-management-czym-jest-i-jak-pomaga-w-zarzadzaniu-projektami"
    },
    backToBlog: "Back to blog",
    category: "Earned Value Management",
    title: "Earned Value Management (EVM) - what it is and how it helps project management",
    date: "July 9, 2025",
    lead:
      "Project management is not only about planning tasks and deadlines, but also about controlling progress and budget. Earned Value Management connects scope, cost, and time to help assess the actual health of a project.",
    calculatorLabel: "Go to the EVM calculator",
    calculatorHref: "/en/evm",
    introTitle: "What is Earned Value Management?",
    introText:
      "EVM is a quantitative and objective technique for measuring project progress. It helps compare what was planned, what has actually been completed, and how much has been spent.",
    introPoints: ["what was planned", "what was completed", "what was spent"],
    formulasTitle: "Key EVM indicators and formulas",
    formulasLead: "These are the most important concepts and formulas used in Earned Value Management analysis.",
    formulas: [
      {
        code: "BAC",
        name: "Budget at Completion",
        description: "The total project budget, or the planned cost of completing the project."
      },
      {
        code: "PV",
        name: "Planned Value",
        formula: "PV = % of planned time x BAC",
        description: "The planned value, meaning how much work should have been completed at a given point."
      },
      {
        code: "EV",
        name: "Earned Value",
        formula: "EV = % of completed work x BAC",
        description: "The earned value, meaning the value of work actually completed so far."
      },
      {
        code: "AC",
        name: "Actual Cost",
        formula: "AC = actual costs incurred",
        description: "The actual cost, meaning the sum of expenses incurred for completed tasks."
      },
      {
        code: "CV",
        name: "Cost Variance",
        formula: "CV = EV - AC",
        description: "Cost variance, or the difference between earned value and actual cost.",
        interpretation: "CV > 0 means a cost saving."
      },
      {
        code: "CPI",
        name: "Cost Performance Index",
        formula: "CPI = EV / AC",
        description: "A cost efficiency indicator showing how much value was earned for each unit spent.",
        interpretation: "CPI > 1 means cost-efficient delivery."
      },
      {
        code: "SV",
        name: "Schedule Variance",
        formula: "SV = EV - PV",
        description: "Schedule variance, or the difference between completed and planned work.",
        interpretation: "SV > 0 means the project is ahead of schedule."
      },
      {
        code: "SPI",
        name: "Schedule Performance Index",
        formula: "SPI = EV / PV",
        description: "A schedule efficiency indicator describing delivery pace against the plan.",
        interpretation: "SPI > 1 means delivery is faster than planned."
      },
      {
        code: "EAC",
        name: "Estimate at Completion",
        formula: "EAC = BAC / CPI",
        description: "The estimated total cost of completing the project at the current performance level."
      },
      {
        code: "ETC",
        name: "Estimate to Complete",
        formula: "ETC = EAC - AC",
        description: "The estimated cost required to complete the remaining work."
      },
      {
        code: "VAC",
        name: "Variance at Completion",
        formula: "VAC = BAC - EAC",
        description: "Variance at completion, or the difference between the budget and forecasted cost.",
        interpretation: "VAC > 0 means a possible saving."
      },
      {
        code: "TCPI",
        name: "To-Complete Performance Index",
        formula: "TCPI = (BAC - EV) / (BAC - AC)",
        description: "The performance required to complete the project within the budget.",
        interpretation: "TCPI > 1 means better efficiency is needed."
      }
    ],
    benefitsTitle: "Why use EVM?",
    benefits: [
      "You can assess exactly where the project stands.",
      "You detect budget and schedule risks earlier.",
      "You make better decisions based on real data.",
      "You forecast the final project cost and delivery time."
    ],
    summaryTitle: "Summary",
    summaryText:
      "Earned Value Management is more than a control tool. It is an early warning system that helps run projects more consciously and professionally, including smaller initiatives.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function EvmArticlePage({ locale }: { locale: Locale }) {
  const t = articleCopy[locale];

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
              src="/images/blog/earned-value-management.png"
              alt={locale === "pl" ? "Grafika przedstawiająca wskaźniki PV, EV i AC w Earned Value Management" : "Graphic showing PV, EV, and AC indicators in Earned Value Management"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <ul className="article-key-points">
            {t.introPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.formulasTitle}</h2>
            <p>{t.formulasLead}</p>
          </div>
          <div className="formula-grid">
            {t.formulas.map((item) => (
              <section className="formula-card" key={item.code}>
                <span>{item.code}</span>
                <h3>{item.name}</h3>
                {item.formula ? <MathFormula value={item.formula} /> : null}
                <p>{item.description}</p>
                {item.interpretation ? <strong>{item.interpretation}</strong> : null}
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.benefitsTitle}</h2>
            <ul className="plain-list">
              {t.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
          <div className="article-summary-box">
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
