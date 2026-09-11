type Locale = "pl" | "en";

type TailoringArea = {
  code: string;
  title: string;
  description: string;
  examples: string[];
};

type SummaryRow = {
  area: string;
  adjust: string;
};

type TailoringCopy = {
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
  definitionTitle: string;
  definitionPoints: string[];
  areasTitle: string;
  areas: TailoringArea[];
  summaryTitle: string;
  summaryRows: SummaryRow[];
  benefitsTitle: string;
  benefits: string[];
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, TailoringCopy> = {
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
    otherLocale: { label: "EN", href: "/en/tailoring-adapting-the-approach-to-the-project" },
    backToBlog: "Wróć do bloga",
    category: "Podejście projektowe",
    title: "Tailoring - dostosowanie podejścia do projektu",
    date: "02 października 2025",
    lead:
      "Tailoring pozwala świadomie dopasować podejście, procesy, dokumenty i narzędzia do kontekstu projektu oraz organizacji.",
    introTitle: "Dlaczego tailoring jest ważny?",
    introText:
      "W zarządzaniu projektami tailoring oznacza świadome dopasowanie podejścia, procesów, narzędzi i dokumentów do konkretnego projektu oraz kontekstu organizacyjnego. Zamiast stosować jedną sztywną metodę, pozwala elastycznie łączyć praktyki w zależności od typu projektu, branży, kultury firmy i tolerancji na ryzyko.",
    definitionTitle: "Co obejmuje tailoring?",
    definitionPoints: [
      "wybór odpowiedniego cyklu życia projektu, na przykład agile albo waterfall",
      "modyfikowanie procesów i narzędzi projektowych",
      "dopasowanie zakresu dokumentacji oraz ról do realnych potrzeb projektu"
    ],
    areasTitle: "Kluczowe obszary tailoringu",
    areas: [
      {
        code: "01",
        title: "Dostosowanie podejścia",
        description: "Dobór modelu prowadzenia projektu do zmienności, branży i poziomu przewidywalności.",
        examples: ["Agile dla projektów zmiennych, IT i produktowych", "Waterfall dla projektów liniowych", "podejście hybrydowe, gdy wymaga tego kontekst"]
      },
      {
        code: "02",
        title: "Procesy",
        description: "Dopasowanie poziomu formalizacji do kultury organizacyjnej i tolerancji na ryzyko.",
        examples: ["mniej procedur przy wysokiej tolerancji na ryzyko", "więcej standardów i kontroli przy niskiej tolerancji"]
      },
      {
        code: "03",
        title: "Cykl życia projektu",
        description: "Wybór sposobu prowadzenia prac: fazowo, iteracyjnie, inkrementalnie albo hybrydowo.",
        examples: ["plan -> realizacja -> zamknięcie", "rozwój krok po kroku", "dostarczanie wartości w częściach"]
      },
      {
        code: "04",
        title: "Dostarczane produkty",
        description: "Redukowanie lub rozbudowywanie dokumentacji oraz artefaktów projektowych.",
        examples: ["szablony", "raporty statusowe", "artefakty projektowe dopasowane do skali"]
      },
      {
        code: "05",
        title: "Wybór narzędzi",
        description: "Dobór technologii i narzędzi do potrzeb zespołu, budżetu oraz sposobu współpracy.",
        examples: ["Jira, Asana, MS Project", "Teams, Slack, Miro", "uwzględnienie kompetencji zespołu"]
      }
    ],
    summaryTitle: "Podsumowanie obszarów",
    summaryRows: [
      { area: "Podejście", adjust: "Agile, Waterfall, hybrydowe" },
      { area: "Procesy", adjust: "Formalizacja według kultury organizacyjnej" },
      { area: "Cykl życia", adjust: "Fazy, iteracje i przyrosty" },
      { area: "Produkty", adjust: "Dokumentacja, szablony, raportowanie" },
      { area: "Narzędzia", adjust: "Platformy pracy zespołowej i śledzenia postępów" }
    ],
    benefitsTitle: "Dlaczego warto stosować tailoring?",
    benefits: [
      "zapobiega przeprocesowaniu i niedoszacowaniu",
      "pozwala lepiej dopasować pracę do realiów projektu oraz organizacji",
      "wspiera efektywność zespołu i dostarczanie wartości"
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
    otherLocale: { label: "PL", href: "/pl/tailoring-dostosowanie-podejscia-do-projektu" },
    backToBlog: "Back to blog",
    category: "Project approach",
    title: "Tailoring - adapting the approach to the project",
    date: "October 2, 2025",
    lead:
      "Tailoring means consciously adapting the approach, processes, documents, and tools to the project and organizational context.",
    introTitle: "Why does tailoring matter?",
    introText:
      "In project management, tailoring means consciously adapting the approach, processes, tools, and documents to a specific project and organizational context. Instead of applying one rigid method, it allows teams to flexibly combine practices depending on project type, industry, company culture, and risk tolerance.",
    definitionTitle: "What does tailoring include?",
    definitionPoints: [
      "choosing the right project life cycle, such as agile or waterfall",
      "modifying project processes and tools",
      "adjusting documentation and roles to real project needs"
    ],
    areasTitle: "Key tailoring areas",
    areas: [
      {
        code: "01",
        title: "Adapting the approach",
        description: "Choosing the project delivery model based on volatility, industry, and predictability.",
        examples: ["Agile for changing IT and product projects", "Waterfall for linear projects", "hybrid approach when the context requires it"]
      },
      {
        code: "02",
        title: "Processes",
        description: "Adjusting the level of formalization to organizational culture and risk tolerance.",
        examples: ["fewer procedures with high risk tolerance", "more standards and controls with low risk tolerance"]
      },
      {
        code: "03",
        title: "Project life cycle",
        description: "Choosing how work is managed: phase-based, iterative, incremental, or hybrid.",
        examples: ["plan -> execute -> close", "step-by-step development", "delivering value in increments"]
      },
      {
        code: "04",
        title: "Deliverables",
        description: "Reducing or expanding documentation and project artifacts.",
        examples: ["templates", "status reports", "artifacts matched to project scale"]
      },
      {
        code: "05",
        title: "Tool selection",
        description: "Choosing technology and tools based on team needs, budget, and collaboration style.",
        examples: ["Jira, Asana, MS Project", "Teams, Slack, Miro", "team capability constraints"]
      }
    ],
    summaryTitle: "Area summary",
    summaryRows: [
      { area: "Approach", adjust: "Agile, Waterfall, hybrid" },
      { area: "Processes", adjust: "Formalization based on organizational culture" },
      { area: "Life cycle", adjust: "Phases, iterations, and increments" },
      { area: "Deliverables", adjust: "Documentation, templates, reporting" },
      { area: "Tools", adjust: "Team collaboration and progress tracking platforms" }
    ],
    benefitsTitle: "Why use tailoring?",
    benefits: [
      "prevents overengineering and underestimating project needs",
      "matches work better to the project and organization",
      "supports team effectiveness and value delivery"
    ],
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function TailoringArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/tailoring.png"
              alt={locale === "pl" ? "Grafika przedstawiająca tailoring w zarządzaniu projektami" : "Graphic showing tailoring in project management"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.definitionTitle}</h2>
            <ul className="article-compact-list">
              {t.definitionPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.areasTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.areas.map((area) => (
              <section className="formula-card" key={area.code}>
                <span>{area.code}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <ul className="article-compact-list">
                  {area.examples.map((example) => (
                    <li key={example}>{example}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.summaryTitle}</h2>
          </div>
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  <th>{locale === "pl" ? "Obszar" : "Area"}</th>
                  <th>{locale === "pl" ? "Co dostosować?" : "What to adjust?"}</th>
                </tr>
              </thead>
              <tbody>
                {t.summaryRows.map((row) => (
                  <tr key={row.area}>
                    <td>{row.area}</td>
                    <td>{row.adjust}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="article-section">
          <div className="article-summary-box wide">
            <h2>{t.benefitsTitle}</h2>
            <ul className="article-compact-list">
              {t.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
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
