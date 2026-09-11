type Locale = "pl" | "en";

type UseArea = {
  title: string;
  description: string;
  items: string[];
};

type Example = {
  title: string;
  text: string;
};

type Comparison = {
  feature: string;
  contingency: string;
  management: string;
};

type ContingencyReserveCopy = {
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
  criteriaTitle: string;
  criteria: string[];
  usesTitle: string;
  uses: UseArea[];
  examplesTitle: string;
  examples: Example[];
  comparisonTitle: string;
  comparison: Comparison[];
  importanceTitle: string;
  importance: string[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, ContingencyReserveCopy> = {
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
    otherLocale: { label: "EN", href: "/en/contingency-reserve-in-project-management" },
    backToBlog: "Wróć do bloga",
    category: "Zarządzanie ryzykiem",
    title: "Rezerwa awaryjna (Contingency Reserve) w zarządzaniu projektami",
    date: "03 października 2025",
    lead:
      "Rezerwa awaryjna to zaplanowany bufor czasu lub budżetu na znane ryzyka, które mogą wpłynąć na projekt.",
    introTitle: "Czym jest rezerwa awaryjna?",
    introText:
      "Rezerwa awaryjna to planowana, dodatkowa pula czasu lub budżetu zarezerwowana na wypadek wystąpienia wcześniej zidentyfikowanych ryzyk. Jest szczególnie użyteczna w podejściu predykcyjnym, gdzie harmonogram i koszty są budowane na podstawie szczegółowego planowania oraz analizy ryzyka.",
    criteriaTitle: "Dotyczy ryzyk, które",
    criteria: [
      "zostały zidentyfikowane w trakcie planowania",
      "mają przypisane prawdopodobieństwo i potencjalny wpływ",
      "są objęte planem reakcji na ryzyko"
    ],
    usesTitle: "Do czego służy rezerwa awaryjna?",
    uses: [
      {
        title: "W budżecie",
        description: "Pokrywa dodatkowe koszty wynikające z materializacji znanych ryzyk.",
        items: ["wzrost cen surowców", "konieczność zatrudnienia dodatkowych specjalistów", "nadgodziny zespołu"]
      },
      {
        title: "W harmonogramie",
        description: "Tworzy bufor czasowy w zadaniach zagrożonych opóźnieniami.",
        items: ["dostawy sprzętu", "testy jakości", "czynności zależne od zewnętrznych wykonawców"]
      }
    ],
    examplesTitle: "Przykłady zastosowania",
    examples: [
      {
        title: "Finansowy",
        text:
          "Jeśli analiza wykazuje 30% szansę na wzrost kosztu materiału o 10%, rezerwa w budżecie zostaje powiększona o 3% wartości kosztów."
      },
      {
        title: "Czasowy",
        text:
          "Dla zadania trwającego 5 dni i zagrożonego opóźnieniem, na przykład przez ryzyko awarii, można zaplanować bufor 1 dnia jako rezerwę awaryjną."
      }
    ],
    comparisonTitle: "Rezerwa awaryjna vs. rezerwa zarządcza",
    comparison: [
      { feature: "Dotyczy", contingency: "Znanych ryzyk", management: "Nieznanych ryzyk" },
      {
        feature: "Planowanie",
        contingency: "Uwzględniana w harmonogramie i budżecie",
        management: "Trzymana poza zakresem planu bazowego"
      },
      {
        feature: "Dostępność",
        contingency: "Kierownik projektu może nią zarządzać",
        management: "Wymaga zgody sponsora lub prowadzącego"
      }
    ],
    importanceTitle: "Znaczenie rezerwy awaryjnej",
    importance: [
      "zwiększa odporność na przewidywane zakłócenia",
      "zapobiega przekroczeniom budżetu lub harmonogramu",
      "wzmacnia wiarygodność planów projektowych",
      "zmniejsza stres zespołu, bo zespół nie pracuje na styk"
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Dobrze zaplanowana rezerwa awaryjna nie jest zapasem tworzonym na wszelki wypadek bez analizy. To świadoma odpowiedź na konkretne, znane ryzyka, która pomaga zachować kontrolę nad czasem, kosztami i wiarygodnością planu.",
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
    otherLocale: { label: "PL", href: "/pl/rezerwa-awaryjna-contingency-reserve-w-zarzadzaniu-projektami" },
    backToBlog: "Back to blog",
    category: "Risk management",
    title: "Contingency Reserve in project management",
    date: "October 3, 2025",
    lead:
      "A contingency reserve is a planned time or budget buffer for known risks that may affect the project.",
    introTitle: "What is a contingency reserve?",
    introText:
      "A contingency reserve is an additional, planned amount of time or budget set aside in case previously identified risks occur. It is especially useful in predictive approaches, where schedules and costs are built through detailed planning and risk analysis.",
    criteriaTitle: "It applies to risks that",
    criteria: [
      "were identified during planning",
      "have assigned probability and potential impact",
      "are covered by a risk response plan"
    ],
    usesTitle: "What is a contingency reserve used for?",
    uses: [
      {
        title: "In the budget",
        description: "It covers additional costs caused by the materialization of known risks.",
        items: ["increased raw material prices", "the need to hire additional specialists", "team overtime"]
      },
      {
        title: "In the schedule",
        description: "It creates a time buffer for tasks exposed to delays.",
        items: ["equipment deliveries", "quality testing", "activities dependent on external suppliers"]
      }
    ],
    examplesTitle: "Examples of use",
    examples: [
      {
        title: "Financial",
        text:
          "If the analysis shows a 30% chance that material cost will increase by 10%, the budget reserve is increased by 3% of those costs."
      },
      {
        title: "Schedule",
        text:
          "For a 5-day task exposed to delay, for example due to equipment failure, the planner may add a 1-day buffer as a contingency reserve."
      }
    ],
    comparisonTitle: "Contingency reserve vs. management reserve",
    comparison: [
      { feature: "Applies to", contingency: "Known risks", management: "Unknown risks" },
      {
        feature: "Planning",
        contingency: "Included in schedule and budget",
        management: "Kept outside the project baseline"
      },
      {
        feature: "Availability",
        contingency: "Can be managed by the project manager",
        management: "Requires sponsor or lead approval"
      }
    ],
    importanceTitle: "Why contingency reserve matters",
    importance: [
      "increases resilience to expected disruptions",
      "helps prevent budget or schedule overruns",
      "strengthens the credibility of project plans",
      "reduces team stress because the team does not work with no buffer"
    ],
    summaryTitle: "Summary",
    summaryText:
      "A well-planned contingency reserve is not an arbitrary safety cushion. It is a conscious response to specific, known risks that helps maintain control over time, cost, and plan credibility.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function ContingencyReserveArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/contingency-reserve.png"
              alt={locale === "pl" ? "Grafika o rezerwie awaryjnej w projekcie" : "Graphic about project contingency reserve"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.criteriaTitle}</h2>
            <ul className="article-compact-list">
              {t.criteria.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.usesTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.uses.map((area, index) => (
              <section className="formula-card" key={area.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <ul className="article-compact-list">
                  {area.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div className="article-summary-box">
            <h2>{t.examplesTitle}</h2>
            {t.examples.map((example) => (
              <div className="article-callout" key={example.title}>
                <h3>{example.title}</h3>
                <p>{example.text}</p>
              </div>
            ))}
          </div>
          <div className="article-summary-box">
            <h2>{t.summaryTitle}</h2>
            <p>{t.summaryText}</p>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.comparisonTitle}</h2>
          </div>
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  <th>{locale === "pl" ? "Cecha" : "Feature"}</th>
                  <th>{locale === "pl" ? "Rezerwa awaryjna" : "Contingency reserve"}</th>
                  <th>{locale === "pl" ? "Rezerwa zarządcza" : "Management reserve"}</th>
                </tr>
              </thead>
              <tbody>
                {t.comparison.map((row) => (
                  <tr key={row.feature}>
                    <td>{row.feature}</td>
                    <td>{row.contingency}</td>
                    <td>{row.management}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="article-section">
          <div className="article-summary-box">
            <h2>{t.importanceTitle}</h2>
            <ul className="article-compact-list">
              {t.importance.map((item) => (
                <li key={item}>{item}</li>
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
