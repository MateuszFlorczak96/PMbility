type Locale = "pl" | "en";

type CalculatorsCopy = {
  locale: Locale;
  metaTitle: string;
  metaDescription: string;
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  primaryCta: string;
  secondaryCta: string;
  summary: Array<{ value: string; label: string }>;
  sectionTitle: string;
  sectionText: string;
  categories: Array<{
    title: string;
    description: string;
    tools: Array<{
      name: string;
      href: string;
      label: string;
      description: string;
    }>;
  }>;
  noteTitle: string;
  noteText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

export const calculatorsCopy: Record<Locale, CalculatorsCopy> = {
  pl: {
    locale: "pl",
    metaTitle: "Calc-Manager - kalkulatory dla Project Managerów | PMbility",
    metaDescription:
      "Calc-Manager to katalog praktycznych kalkulatorów i narzędzi dla Project Managerów: EVM, PERT, Pareto, kanały komunikacji, RACI, Ishikawa i CPM.",
    brandLine: "Projekty, pasja, życie",
    nav: [
      { label: "Strona główna", href: "/pl" },
      { label: "O mnie", href: "/pl/o-mnie" },
      { label: "Portfolio", href: "/pl/portfolio" },
      { label: "Blog", href: "/pl/blog" },
      { label: "Kontakt", href: "/pl/kontakt" },
      { label: "Kalkulatory", href: "/pl/kalkulatory" }
    ],
    otherLocale: { label: "EN", href: "/en/kalkulatory" },
    heroEyebrow: "Witaj w Calc-Manager",
    heroTitle: "Kalkulatory, narzędzia i techniki dla Project Managerów",
    heroText:
      "Odkryj najlepsze kalkulatory do zarządzania projektami w jednym miejscu. Calc-Manager porządkuje narzędzia, które pomagają planować, szacować, analizować koszty, komunikację, odpowiedzialności i przyczyny problemów.",
    primaryCta: "Przejdź do narzędzi",
    secondaryCta: "Zobacz blog",
    summary: [
      { value: "8", label: "narzędzi projektowych" },
      { value: "4", label: "obszary pracy PM-a" },
      { value: "PL + EN", label: "spójna baza wiedzy" }
    ],
    sectionTitle: "Wybierz narzędzie",
    sectionText:
      "Strona pełni rolę centrum nawigacyjnego. Konkretne kalkulatory i diagramy będą rozwijane jako osobne moduły, zgodnie z kolejnymi pozycjami migracji.",
    categories: [
      {
        title: "Kalkulatory finansowe",
        description: "Ocena postępu, kosztów i kondycji projektu.",
        tools: [
          {
            name: "EVM",
            href: "/pl/evm",
            label: "Earned Value Management",
            description: "Analiza wartości wypracowanej, odchyleń kosztowych i harmonogramowych."
          },
          {
            name: "Metryki finansowe",
            href: "/pl/metryki-finansowe",
            label: "Financial metrics",
            description: "Zysk brutto, zysk netto, marża netto, EBITDA, ROA, ROE, zadłużenie i płynność."
          }
        ]
      },
      {
        title: "Kalkulatory probabilistyczne",
        description: "Szacowanie czasu i niepewności w harmonogramie.",
        tools: [
          {
            name: "PERT",
            href: "/pl/pert",
            label: "Program Evaluation and Review Technique",
            description: "Estymacja optymistyczna, najbardziej prawdopodobna i pesymistyczna."
          }
        ]
      },
      {
        title: "Analiza jakości",
        description: "Priorytetyzacja problemów i przyczyn według wpływu.",
        tools: [
          {
            name: "Pareto",
            href: "/pl/pareto",
            label: "Zasada 80/20",
            description: "Sortowanie problemów, udział procentowy i procent skumulowany dla kluczowych przyczyn."
          }
        ]
      },
      {
        title: "Kalkulatory zasobowe",
        description: "Planowanie komunikacji i odpowiedzialności w zespole.",
        tools: [
          {
            name: "Kanały komunikacji",
            href: "/pl/kanal-komunikacji",
            label: "Communication channels",
            description: "Szybkie obliczanie liczby możliwych kanałów komunikacji w projekcie."
          },
          {
            name: "RACI",
            href: "/pl/macierz-raci",
            label: "Responsibility Assignment Matrix",
            description: "Porządkowanie odpowiedzialności: Responsible, Accountable, Consulted, Informed."
          }
        ]
      },
      {
        title: "Diagramy",
        description: "Strukturyzowanie zależności, przyczyn i ścieżki prac.",
        tools: [
          {
            name: "Ishikawa",
            href: "/pl/diagram-ishikawy",
            label: "Cause-and-effect diagram",
            description: "Identyfikacja potencjalnych przyczyn problemu w projekcie lub procesie."
          },
          {
            name: "CPM",
            href: "/pl/cpm",
            label: "Critical Path Method",
            description: "Analiza zależności zadań i wyznaczanie ścieżki krytycznej."
          }
        ]
      }
    ],
    noteTitle: "Jak korzystać z Calc-Managera",
    noteText:
      "Zacznij od obszaru, który chcesz uporządkować: finanse, czas, komunikację, role albo przyczyny problemów. Każde narzędzie będzie mieć osobną stronę z danymi wejściowymi, wzorami, wynikiem i opisem interpretacji.",
    contactTitle: "Kontakt",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  },
  en: {
    locale: "en",
    metaTitle: "Calc-Manager - calculators for Project Managers | PMbility",
    metaDescription:
      "Calc-Manager is a catalog of practical calculators and tools for Project Managers: EVM, PERT, Pareto, communication channels, RACI, Ishikawa, and CPM.",
    brandLine: "Projects, passion, life",
    nav: [
      { label: "Home", href: "/en" },
      { label: "About me", href: "/en/o-mnie" },
      { label: "Portfolio", href: "/en/portfolio" },
      { label: "Blog", href: "/en/blog" },
      { label: "Contact", href: "/en/kontakt" },
      { label: "Calculators", href: "/en/kalkulatory" }
    ],
    otherLocale: { label: "PL", href: "/pl/kalkulatory" },
    heroEyebrow: "Welcome to Calc-Manager",
    heroTitle: "Calculators, tools, and techniques for Project Managers",
    heroText:
      "Discover the best project management calculators in one place. Calc-Manager organizes tools that help with planning, estimating, analyzing costs, communication, responsibilities, and root causes of problems.",
    primaryCta: "Go to tools",
    secondaryCta: "See the blog",
    summary: [
      { value: "8", label: "project tools" },
      { value: "4", label: "PM work areas" },
      { value: "PL + EN", label: "consistent knowledge base" }
    ],
    sectionTitle: "Choose a tool",
    sectionText:
      "This page works as a navigation center. The individual calculators and diagrams will be developed as separate modules according to the next migration items.",
    categories: [
      {
        title: "Financial calculators",
        description: "Assessment of project progress, costs, and health.",
        tools: [
          {
            name: "EVM",
            href: "/en/evm",
            label: "Earned Value Management",
            description: "Analysis of earned value, cost variance, and schedule variance."
          },
          {
            name: "Financial metrics",
            href: "/en/financial-metrics",
            label: "Financial metrics",
            description: "Gross profit, net profit, net margin, EBITDA, ROA, ROE, debt, and liquidity."
          }
        ]
      },
      {
        title: "Probabilistic calculators",
        description: "Estimating time and uncertainty in the schedule.",
        tools: [
          {
            name: "PERT",
            href: "/en/pert",
            label: "Program Evaluation and Review Technique",
            description: "Optimistic, most likely, and pessimistic estimation."
          }
        ]
      },
      {
        title: "Quality analysis",
        description: "Prioritizing problems and causes by impact.",
        tools: [
          {
            name: "Pareto",
            href: "/en/pareto",
            label: "80/20 rule",
            description: "Problem sorting, percentage share, and cumulative percentage for key causes."
          }
        ]
      },
      {
        title: "Resource calculators",
        description: "Planning communication and responsibilities in the team.",
        tools: [
          {
            name: "Communication channels",
            href: "/en/kanal-komunikacji",
            label: "Communication channels",
            description: "Quick calculation of the number of possible communication channels in a project."
          },
          {
            name: "RACI",
            href: "/en/macierz-raci",
            label: "Responsibility Assignment Matrix",
            description: "Organizing responsibility: Responsible, Accountable, Consulted, Informed."
          }
        ]
      },
      {
        title: "Diagrams",
        description: "Structuring dependencies, causes, and the work path.",
        tools: [
          {
            name: "Ishikawa",
            href: "/en/diagram-ishikawy",
            label: "Cause-and-effect diagram",
            description: "Identifying potential causes of a problem in a project or process."
          },
          {
            name: "CPM",
            href: "/en/cpm",
            label: "Critical Path Method",
            description: "Analyzing task dependencies and identifying the critical path."
          }
        ]
      }
    ],
    noteTitle: "How to use Calc-Manager",
    noteText:
      "Start with the area you want to organize: finance, time, communication, roles, or causes of problems. Each tool will have a separate page with inputs, formulas, output, and interpretation guidance.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function CalculatorsPage({ locale }: { locale: Locale }) {
  const copy = calculatorsCopy[locale];

  return (
    <main className="site-shell">
      <nav className="nav" aria-label="Primary navigation">
        <div className="nav-inner">
          <a className="brand" href={`/${locale}`}>
            PMbility
            <span>{copy.brandLine}</span>
          </a>
          <div className="nav-links">
            {copy.nav.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="lang-switch" aria-label="Language switcher">
            <span className="active">{locale.toUpperCase()}</span>
            <span>/</span>
            <a href={copy.otherLocale.href}>{copy.otherLocale.label}</a>
          </div>
        </div>
      </nav>

      <section className="calculators-hero">
        <div className="calculators-hero-copy">
          <p className="eyebrow">{copy.heroEyebrow}</p>
          <h1>{copy.heroTitle}</h1>
          <p className="lead">{copy.heroText}</p>
          <div className="hero-actions">
            <a className="button" href="#tools">
              {copy.primaryCta}
            </a>
            <a className="button secondary" href={`/${locale}/blog`}>
              {copy.secondaryCta}
            </a>
          </div>
        </div>
        <div className="calculator-console" aria-label={copy.sectionTitle}>
          <div className="console-top">
            <span>Calc-Manager</span>
            <strong>PM</strong>
          </div>
          <div className="console-grid">
            {copy.summary.map((item) => (
              <div key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
          <div className="console-line" />
        </div>
      </section>

      <section className="section" id="tools">
        <div className="section-header">
          <h2>{copy.sectionTitle}</h2>
          <p>{copy.sectionText}</p>
        </div>
        <div className="calculator-category-grid">
          {copy.categories.map((category) => (
            <section className="calculator-category" key={category.title}>
              <div className="calculator-category-head">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
              <div className="calculator-tool-list">
                {category.tools.map((tool) => (
                  <a className="calculator-tool" href={tool.href} key={tool.href}>
                    <span>{tool.name}</span>
                    <strong>{tool.label}</strong>
                    <p>{tool.description}</p>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="calculator-note">
          <h2>{copy.noteTitle}</h2>
          <p>{copy.noteText}</p>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="contact-band compact">
          <h2>{copy.contactTitle}</h2>
          <div className="contact-list">
            {copy.contactDetails.map((item) => (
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
