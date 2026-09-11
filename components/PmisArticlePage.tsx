type Locale = "pl" | "en";

type PmisElement = {
  title: string;
  description: string;
  items: string[];
  outcome: string;
};

type PmisArticleCopy = {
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
  elementsTitle: string;
  elements: PmisElement[];
  benefitsTitle: string;
  benefits: string[];
  summaryTitle: string;
  summaryText: string;
  tableTitle: string;
  summaryRows: Array<{ element: string; role: string }>;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, PmisArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/project-management-information-system-pmis-in-project-management" },
    backToBlog: "Wróć do bloga",
    category: "Systemy projektowe",
    title: "Project Management Information System (PMIS) - system informacyjny w zarządzaniu projektem",
    date: "26 sierpnia 2025",
    lead:
      "W dynamicznym świecie zarządzania projektami dostęp do rzetelnych informacji w czasie rzeczywistym jest kluczowy. PMIS integruje narzędzia, dane i procesy, aby wspierać planowanie, realizację, monitorowanie oraz kontrolę projektów.",
    introTitle: "Co to jest PMIS?",
    introText:
      "Project Management Information System to zestaw zintegrowanych narzędzi, procesów i technik, który pomaga menedżerom projektów zarządzać projektami, programami i portfelami w bardziej uporządkowany sposób. Dobrze wdrożony PMIS staje się informacyjnym kręgosłupem projektu: centralizuje dane, ułatwia współpracę i zwiększa przejrzystość decyzji.",
    elementsTitle: "Główne elementy systemu PMIS",
    elements: [
      {
        title: "Narzędzia programowe",
        description: "PMIS obejmuje oprogramowanie wspierające codzienną pracę projektową.",
        items: ["Harmonogramowanie, np. MS Project, Jira, Asana lub Azure DevOps.", "Śledzenie zadań, kamieni milowych, kosztów i postępów.", "Raportowanie, workflow oraz obieg dokumentów."],
        outcome: "Automatyzuje i ujednolica działania projektowe."
      },
      {
        title: "Repozytoria dokumentów i danych",
        description: "System gromadzi dokumenty, raporty, procedury, szablony i wiedzę projektową w jednym miejscu.",
        items: ["Wersjonowanie dokumentów.", "Udostępnianie materiałów całemu zespołowi.", "Dostęp online do aktualnych danych i standardów."],
        outcome: "Zwiększa transparentność oraz efektywność współpracy."
      },
      {
        title: "Zarządzanie zmianami",
        description: "Zmiany w projektach są nieuniknione, dlatego PMIS pomaga je rejestrować i kontrolować.",
        items: ["Śledzenie wniosków o zmianę.", "Ocena wpływu na zakres, budżet i harmonogram.", "Zatwierdzanie oraz rejestrowanie decyzji."],
        outcome: "Pomaga utrzymać kontrolę nad zakresem i ograniczać scope creep."
      },
      {
        title: "Analiza ryzyka",
        description: "Dobry PMIS wspiera identyfikację, ocenę i monitorowanie ryzyk projektowych.",
        items: ["Rejestr ryzyk.", "Ocena wpływu i prawdopodobieństwa.", "Planowanie reakcji oraz śledzenie statusu."],
        outcome: "Pozwala zespołowi proaktywnie zarządzać niepewnością."
      },
      {
        title: "Zarządzanie finansami",
        description: "Moduły finansowe pomagają kontrolować budżet i bieżące koszty projektu.",
        items: ["Monitorowanie wydatków.", "Porównywanie budżetu z kosztami rzeczywistymi.", "Raportowanie stanu finansów do interesariuszy."],
        outcome: "Wzmacnia kontrolę nad kosztami i jakość raportowania."
      },
      {
        title: "Zarządzanie wymaganiami",
        description: "PMIS ułatwia zbieranie, porządkowanie i śledzenie wymagań interesariuszy.",
        items: ["Identyfikacja wymagań.", "Śledzenie zgodności z ustaleniami.", "Mapowanie wymagań do rezultatów projektowych."],
        outcome: "Pomaga lepiej dopasować rezultaty projektu do oczekiwań klientów."
      }
    ],
    benefitsTitle: "Dlaczego warto stosować PMIS?",
    benefits: [
      "Lepsze decyzje dzięki aktualnym i zintegrowanym danym.",
      "Większa przejrzystość dla zespołu oraz interesariuszy.",
      "Oszczędność czasu przez automatyzację i centralizację informacji.",
      "Sprawniejsze raportowanie, analizy i kontrola postępów.",
      "Lepsza współpraca dzięki łatwemu dostępowi do informacji."
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "PMIS to nie tylko zbiór narzędzi. To system, który wspiera skuteczne planowanie, realizację i kontrolę projektu. W złożonych inicjatywach oraz środowiskach wielozespołowych dobrze wdrożony PMIS zwiększa szanse powodzenia, ogranicza ryzyka i ułatwia pracę każdej osobie zaangażowanej w projekt.",
    tableTitle: "Warto zapamiętać",
    summaryRows: [
      { element: "Narzędzia programowe", role: "Zarządzają harmonogramem, kosztami, zadaniami i zasobami." },
      { element: "Repozytoria danych", role: "Ułatwiają dostęp do dokumentacji i wiedzy projektowej." },
      { element: "Zarządzanie zmianami", role: "Pomaga kontrolować modyfikacje w projekcie." },
      { element: "Analiza ryzyka", role: "Identyfikuje i śledzi zagrożenia oraz reakcje." },
      { element: "Zarządzanie finansami", role: "Monitoruje budżet, wydatki i koszty rzeczywiste." },
      { element: "Zarządzanie wymaganiami", role: "Zbiera i śledzi potrzeby interesariuszy." }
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
    otherLocale: { label: "PL", href: "/pl/project-management-information-system-pmis-system-informacyjny-w-zarzadzaniu-projektem" },
    backToBlog: "Back to blog",
    category: "Project systems",
    title: "Project Management Information System (PMIS) - an information system in project management",
    date: "August 26, 2025",
    lead:
      "In dynamic project environments, access to reliable real-time information is critical. PMIS integrates tools, data, and processes to support project planning, execution, monitoring, and control.",
    introTitle: "What is PMIS?",
    introText:
      "A Project Management Information System is a set of integrated tools, processes, and techniques that helps project managers manage projects, programs, and portfolios in a more structured way. A well-implemented PMIS becomes the information backbone of a project: it centralizes data, improves collaboration, and increases decision transparency.",
    elementsTitle: "Main components of a PMIS",
    elements: [
      {
        title: "Software tools",
        description: "PMIS includes software that supports day-to-day project work.",
        items: ["Scheduling, for example MS Project, Jira, Asana, or Azure DevOps.", "Tracking tasks, milestones, costs, and progress.", "Reporting, workflow, and document circulation."],
        outcome: "It automates and standardizes project activities."
      },
      {
        title: "Document and data repositories",
        description: "The system stores documents, reports, procedures, templates, and project knowledge in one place.",
        items: ["Document versioning.", "Sharing materials with the entire team.", "Online access to current data and standards."],
        outcome: "It increases transparency and collaboration efficiency."
      },
      {
        title: "Change management",
        description: "Project changes are inevitable, so PMIS helps register and control them.",
        items: ["Tracking change requests.", "Assessing impact on scope, budget, and schedule.", "Approving and recording decisions."],
        outcome: "It helps maintain scope control and reduce scope creep."
      },
      {
        title: "Risk analysis",
        description: "A strong PMIS supports identification, assessment, and monitoring of project risks.",
        items: ["Risk register.", "Impact and probability assessment.", "Response planning and status tracking."],
        outcome: "It enables the team to manage uncertainty proactively."
      },
      {
        title: "Financial management",
        description: "Financial modules help control the project budget and current costs.",
        items: ["Expense monitoring.", "Comparing budget with actual costs.", "Reporting financial status to stakeholders."],
        outcome: "It strengthens cost control and reporting quality."
      },
      {
        title: "Requirements management",
        description: "PMIS makes it easier to collect, organize, and track stakeholder requirements.",
        items: ["Requirements identification.", "Tracking compliance with agreements.", "Mapping requirements to project deliverables."],
        outcome: "It helps align project outputs with customer expectations."
      }
    ],
    benefitsTitle: "Why use PMIS?",
    benefits: [
      "Better decisions based on current and integrated data.",
      "More transparency for the team and stakeholders.",
      "Time savings through automation and information centralization.",
      "More efficient reporting, analysis, and progress control.",
      "Better collaboration through easy access to information."
    ],
    summaryTitle: "Summary",
    summaryText:
      "PMIS is more than a set of tools. It is a system that supports effective project planning, execution, and control. In complex initiatives and multi-team environments, a well-implemented PMIS increases the chance of success, reduces risks, and makes work easier for everyone involved in the project.",
    tableTitle: "Key takeaways",
    summaryRows: [
      { element: "Software tools", role: "Manage schedule, costs, tasks, and resources." },
      { element: "Data repositories", role: "Make project documentation and knowledge easier to access." },
      { element: "Change management", role: "Helps control modifications in the project." },
      { element: "Risk analysis", role: "Identifies and tracks threats and responses." },
      { element: "Financial management", role: "Monitors budget, expenses, and actual costs." },
      { element: "Requirements management", role: "Collects and tracks stakeholder needs." }
    ],
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function PmisArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/pmis.png"
              alt={locale === "pl" ? "Grafika przedstawiająca system PMIS" : "Graphic showing a PMIS system"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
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
          <div className="section-header">
            <h2>{t.elementsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.elements.map((element) => (
              <section className="formula-card" key={element.title}>
                <span>{element.title.slice(0, 2).toUpperCase()}</span>
                <h3>{element.title}</h3>
                <p>{element.description}</p>
                <ul className="article-compact-list">
                  {element.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>
                  <strong>{locale === "pl" ? "Efekt:" : "Outcome:"}</strong> {element.outcome}
                </p>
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
            <h2>{t.tableTitle}</h2>
            <p>
              {locale === "pl"
                ? "PMIS porządkuje informacje, ale jego wartość pojawia się dopiero wtedy, gdy zespół używa go konsekwentnie jako wspólnego źródła prawdy."
                : "PMIS organizes information, but its value appears when the team uses it consistently as a shared source of truth."}
            </p>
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
                  <th>{locale === "pl" ? "Element" : "Element"}</th>
                  <th>{locale === "pl" ? "Co robi?" : "What does it do?"}</th>
                </tr>
              </thead>
              <tbody>
                {t.summaryRows.map((row) => (
                  <tr key={row.element}>
                    <td>{row.element}</td>
                    <td>{row.role}</td>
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
