type Locale = "pl" | "en";

type CauseCategory = {
  name: string;
  english: string;
  description: string;
};

type IshikawaArticleCopy = {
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
  structureTitle: string;
  structure: Array<{ label: string; description: string }>;
  sixMTitle: string;
  sixM: CauseCategory[];
  stepsTitle: string;
  steps: string[];
  benefitsTitle: string;
  benefits: string[];
  exampleTitle: string;
  exampleProblem: string;
  exampleRows: Array<{ category: string; cause: string }>;
  calculatorTitle: string;
  calculatorText: string;
  calculatorLink: { label: string; href: string };
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, IshikawaArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/ishikawa-model-how-to-identify-root-causes-in-projects" },
    backToBlog: "Wróć do bloga",
    category: "Analiza przyczyn",
    title: "Model Ishikawy - jak zidentyfikować przyczyny problemów w projekcie?",
    date: "28 sierpnia 2025",
    lead:
      "Model Ishikawy, znany jako diagram przyczyn i skutków, fishbone diagram albo diagram rybiej ości, pomaga zespołom systematycznie docierać do źródeł problemów zamiast reagować wyłącznie na ich skutki.",
    introTitle: "Czym jest model Ishikawy?",
    introText:
      "Diagram Ishikawy to wizualna metoda analizy problemów opracowana przez Kaoru Ishikawę. Układ przypomina rybi szkielet: problem znajduje się w głowie, główne kategorie przyczyn tworzą ości, a szczegółowe źródła problemu są dopisywane jako mniejsze gałęzie. Dzięki temu zespół może uporządkować obserwacje i szybciej przejść od objawów do przyczyn.",
    structureTitle: "Jak czytać diagram rybiej ości?",
    structure: [
      { label: "Głowa ryby", description: "Jasno zdefiniowany problem lub efekt, który analizujemy." },
      { label: "Główne ości", description: "Kategorie potencjalnych przyczyn problemu." },
      { label: "Mniejsze gałęzie", description: "Szczegółowe przyczyny przypisane do danej kategorii." }
    ],
    sixMTitle: "Klasyfikacja przyczyn 6M",
    sixM: [
      { name: "Maszyny", english: "Machines", description: "Problemy ze sprzętem, technologią, narzędziami lub systemami informatycznymi." },
      { name: "Metody", english: "Methods", description: "Niejasne, nieskuteczne albo zbyt skomplikowane procedury i procesy pracy." },
      { name: "Materiały", english: "Materials", description: "Jakość, dostępność, terminowość i dopasowanie materiałów do potrzeb projektu." },
      { name: "Ludzie", english: "Manpower", description: "Umiejętności, zaangażowanie, doświadczenie oraz komunikacja członków zespołu." },
      { name: "Pomiar", english: "Measurement", description: "Nieprecyzyjne dane, brak miar kontrolnych lub błędne raportowanie postępów." },
      { name: "Środowisko", english: "Environment", description: "Czynniki zewnętrzne, warunki pracy, kultura organizacyjna, hałas lub lokalizacja." }
    ],
    stepsTitle: "Jak stworzyć diagram krok po kroku?",
    steps: [
      "Zdefiniuj problem, np. opóźnienie w dostarczeniu projektu.",
      "Narysuj główną oś i umieść problem w głowie ryby.",
      "Dodaj główne kategorie przyczyn, np. 6M.",
      "Zidentyfikuj szczegółowe przyczyny podczas pracy zespołowej.",
      "Przeanalizuj i wybierz przyczyny o największym wpływie.",
      "Zaplanuj działania naprawcze skupione na najważniejszych źródłach problemu."
    ],
    benefitsTitle: "Zalety modelu Ishikawy",
    benefits: [
      "Strukturalna analiza problemu bez chaosu i przeskakiwania do gotowych rozwiązań.",
      "Angażowanie zespołu w szukanie przyczyn i budowanie wspólnego zrozumienia.",
      "Wizualizacja zależności, która ułatwia rozmowę o złożonych problemach.",
      "Powtarzalność w różnych projektach, branżach i typach organizacji."
    ],
    exampleTitle: "Przykład zastosowania w projekcie IT",
    exampleProblem: "Problem: aplikacja mobilna nie przechodzi testów wydajnościowych.",
    exampleRows: [
      { category: "Maszyny", cause: "Zbyt słaby serwer testowy." },
      { category: "Metody", cause: "Brak automatycznych testów obciążeniowych." },
      { category: "Materiały", cause: "Nieaktualne biblioteki do obsługi backendu." },
      { category: "Ludzie", cause: "Zespół nie jest przeszkolony w narzędziach do testów wydajności." },
      { category: "Pomiar", cause: "Brak wskaźników wydajności do porównań." },
      { category: "Środowisko", cause: "Różnice między środowiskiem testowym a produkcyjnym." }
    ],
    calculatorTitle: "Chcesz od razu zbudować diagram?",
    calculatorText:
      "Skorzystaj z kalkulatora Diagramu Ishikawy, aby dodać kategorie, przyczyny i problem końcowy w formie rybiej ości.",
    calculatorLink: { label: "Otwórz kalkulator Diagramu Ishikawy", href: "/pl/diagram-ishikawy" },
    summaryTitle: "Podsumowanie",
    summaryText:
      "Model Ishikawy to praktyczne, uniwersalne i intuicyjne narzędzie do analizy problemów. Wspiera podejście przyczynowo-skutkowe, które jest fundamentem skutecznego rozwiązywania problemów w projektach.",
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
    otherLocale: { label: "PL", href: "/pl/model-ishikawy-jak-zidentyfikowac-przyczyny-problemow-w-projekcie" },
    backToBlog: "Back to blog",
    category: "Root cause analysis",
    title: "Ishikawa model - how to identify root causes in projects",
    date: "August 28, 2025",
    lead:
      "The Ishikawa model, also known as a cause-and-effect diagram, fishbone diagram, or fish skeleton diagram, helps teams systematically reach root causes instead of reacting only to symptoms.",
    introTitle: "What is the Ishikawa model?",
    introText:
      "The Ishikawa diagram is a visual problem analysis method developed by Kaoru Ishikawa. Its layout resembles a fish skeleton: the problem sits in the head, the main categories form the bones, and detailed causes are added as smaller branches. This helps the team organize observations and move faster from symptoms to root causes.",
    structureTitle: "How to read a fishbone diagram",
    structure: [
      { label: "Fish head", description: "A clearly defined problem or effect being analyzed." },
      { label: "Main bones", description: "Categories of potential causes." },
      { label: "Smaller branches", description: "Detailed causes assigned to a specific category." }
    ],
    sixMTitle: "6M cause classification",
    sixM: [
      { name: "Machines", english: "Machines", description: "Issues with equipment, technology, tools, or information systems." },
      { name: "Methods", english: "Methods", description: "Unclear, ineffective, or overly complex procedures and work processes." },
      { name: "Materials", english: "Materials", description: "Quality, availability, timeliness, and fit of materials for project needs." },
      { name: "People", english: "Manpower", description: "Skills, engagement, experience, and communication of team members." },
      { name: "Measurement", english: "Measurement", description: "Imprecise data, missing control measures, or incorrect progress reporting." },
      { name: "Environment", english: "Environment", description: "External factors, working conditions, organizational culture, noise, or location." }
    ],
    stepsTitle: "How to create the diagram step by step",
    steps: [
      "Define the problem, for example a delay in project delivery.",
      "Draw the main axis and place the problem in the fish head.",
      "Add main cause categories, for example 6M.",
      "Identify detailed causes during team work.",
      "Analyze and select the causes with the greatest impact.",
      "Plan corrective actions focused on the most important sources of the problem."
    ],
    benefitsTitle: "Benefits of the Ishikawa model",
    benefits: [
      "Structured problem analysis without chaos or jumping too quickly to solutions.",
      "Team involvement in finding causes and building shared understanding.",
      "Visualization of relationships, which makes complex problems easier to discuss.",
      "Repeatable use across different projects, industries, and organizations."
    ],
    exampleTitle: "Example in an IT project",
    exampleProblem: "Problem: a mobile application fails performance tests.",
    exampleRows: [
      { category: "Machines", cause: "The test server is too weak." },
      { category: "Methods", cause: "No automated load tests are in place." },
      { category: "Materials", cause: "Backend libraries are outdated." },
      { category: "People", cause: "The team is not trained in performance testing tools." },
      { category: "Measurement", cause: "There are no performance indicators for comparison." },
      { category: "Environment", cause: "The test and production environments differ." }
    ],
    calculatorTitle: "Want to build the diagram right away?",
    calculatorText:
      "Use the Ishikawa Diagram calculator to add categories, causes, and the final problem as a fishbone structure.",
    calculatorLink: { label: "Open the Ishikawa Diagram calculator", href: "/en/diagram-ishikawy" },
    summaryTitle: "Summary",
    summaryText:
      "The Ishikawa model is a practical, universal, and intuitive problem analysis tool. It supports cause-and-effect thinking, which is a foundation of effective problem solving in projects.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function IshikawaArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/ishikawa-model.png"
              alt={locale === "pl" ? "Grafika przedstawiająca model Ishikawy" : "Graphic showing the Ishikawa model"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.structureTitle}</h2>
            <ul className="article-compact-list">
              {t.structure.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}:</strong> {item.description}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.sixMTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.sixM.map((category) => (
              <section className="formula-card" key={category.name}>
                <span>{category.name.slice(0, 2).toUpperCase()}</span>
                <h3>{category.name}</h3>
                <strong>{category.english}</strong>
                <p>{category.description}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.stepsTitle}</h2>
            <ol className="article-compact-list">
              {t.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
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
            <h2>{t.exampleTitle}</h2>
            <p>{t.exampleProblem}</p>
          </div>
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  <th>{locale === "pl" ? "Kategoria" : "Category"}</th>
                  <th>{locale === "pl" ? "Przykładowa przyczyna" : "Example cause"}</th>
                </tr>
              </thead>
              <tbody>
                {t.exampleRows.map((row) => (
                  <tr key={row.category}>
                    <td>{row.category}</td>
                    <td>{row.cause}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="article-section article-two-column">
          <div className="article-summary-box">
            <h2>{t.calculatorTitle}</h2>
            <p>{t.calculatorText}</p>
            <a className="button primary" href={t.calculatorLink.href}>
              {t.calculatorLink.label}
            </a>
          </div>
          <div>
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
