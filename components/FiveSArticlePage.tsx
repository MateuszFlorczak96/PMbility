type Locale = "pl" | "en";

type ArticleCard = {
  title: string;
  description: string;
};

type Step = {
  code: string;
  title: string;
  origin: string;
  description: string;
  practice: string;
};

type FiveSCopy = {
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
  stepsTitle: string;
  steps: Step[];
  exampleTitle: string;
  exampleText: string;
  benefitsTitle: string;
  benefits: ArticleCard[];
  mistakesTitle: string;
  mistakes: ArticleCard[];
  summaryTitle: string;
  summaryText: string;
  leanLinkLabel: string;
  leanLinkHref: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, FiveSCopy> = {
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
    otherLocale: { label: "EN", href: "/en/5s-workplace-organization-method-in-lean-management" },
    backToBlog: "Wróć do bloga",
    category: "Lean management",
    title: "5S - metoda organizacji miejsca pracy w Lean Management",
    date: "25 sierpnia 2026",
    lead:
      "5S pomaga uporządkować środowisko pracy tak, aby zadania były wykonywane szybciej, bezpieczniej i z mniejszą liczbą błędów.",
    introTitle: "Czym jest 5S?",
    introText:
      "5S to jedno z podstawowych narzędzi Lean Management. W praktyce nie chodzi wyłącznie o sprzątanie biurka czy hali produkcyjnej, ale o zaprojektowanie takiego sposobu pracy, w którym potrzebne informacje, narzędzia i decyzje są łatwo dostępne, a marnotrawstwo jest szybciej widoczne.",
    stepsTitle: "Pięć kroków 5S",
    steps: [
      {
        code: "1",
        title: "Sortowanie",
        origin: "Seiri",
        description: "Oddzielenie rzeczy potrzebnych od zbędnych.",
        practice: "Usuń z procesu dokumenty, narzędzia, statusy i pliki, które nie pomagają w realizacji pracy."
      },
      {
        code: "2",
        title: "Systematyka",
        origin: "Seiton",
        description: "Ustalenie właściwego miejsca dla wszystkiego, co jest potrzebne.",
        practice: "Nazwij foldery, tablice, repozytoria i statusy tak, aby zespół natychmiast wiedział, gdzie czego szukać."
      },
      {
        code: "3",
        title: "Sprzątanie",
        origin: "Seiso",
        description: "Regularne usuwanie bałaganu i wykrywanie źródeł problemów.",
        practice: "Przeglądaj backlog, dokumentację i tablice pracy, aby szybko usuwać duplikaty, stare zadania i nieaktualne decyzje."
      },
      {
        code: "4",
        title: "Standaryzacja",
        origin: "Seiketsu",
        description: "Utrwalenie najlepszych zasad pracy w prostych standardach.",
        practice: "Ustal wspólne szablony, definicje gotowości, reguły nazewnictwa i odpowiedzialności za aktualizację informacji."
      },
      {
        code: "5",
        title: "Samodyscyplina",
        origin: "Shitsuke",
        description: "Codzienne utrzymywanie standardu i doskonalenie go.",
        practice: "Wprowadź krótkie przeglądy, właścicieli obszarów i lekkie audyty, które pokazują, czy standard realnie działa."
      }
    ],
    exampleTitle: "Przykład zastosowania 5S w projekcie",
    exampleText:
      "W zespole IT 5S może oznaczać uporządkowany backlog, jasne nazwy zadań, aktualną dokumentację, czytelną tablicę Kanban, wspólne reguły pracy z plikami oraz szybkie usuwanie elementów, które blokują przepływ. Dzięki temu mniej czasu znika na szukanie informacji, a więcej zostaje na realne dostarczanie wartości.",
    benefitsTitle: "Korzyści z 5S",
    benefits: [
      { title: "Krótszy czas szukania", description: "Zespół szybciej znajduje informacje, narzędzia i decyzje potrzebne do pracy." },
      { title: "Mniej błędów", description: "Standardy ograniczają chaos, pomyłki i pracę na nieaktualnych danych." },
      { title: "Lepszy przepływ", description: "Widoczne problemy można szybciej usuwać, zanim zatrzymają cały proces." },
      { title: "Łatwiejsze wdrożenie osób", description: "Nowe osoby szybciej rozumieją, gdzie są zasady, pliki i odpowiedzialności." }
    ],
    mistakesTitle: "Najczęstsze błędy przy wdrażaniu 5S",
    mistakes: [
      { title: "Jednorazowe sprzątanie", description: "5S działa dopiero wtedy, gdy staje się stałym sposobem pracy, a nie akcją porządkową." },
      { title: "Brak właściciela standardu", description: "Bez odpowiedzialności standard szybko się starzeje i przestaje być używany." },
      { title: "Zbyt ciężkie procedury", description: "Standard powinien pomagać w pracy, a nie tworzyć kolejną warstwę biurokracji." },
      { title: "Pomijanie przestrzeni cyfrowej", description: "W pracy projektowej bałagan najczęściej żyje w plikach, backlogu, komunikatorach i dokumentacji." }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "5S jest prostym, ale bardzo praktycznym narzędziem Lean. Pomaga uporządkować środowisko pracy, uwidocznić problemy i zbudować standardy, które wspierają stabilny przepływ zadań.",
    leanLinkLabel: "Wróć do artykułu o Lean Management",
    leanLinkHref: "/pl/lean-management",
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
    otherLocale: { label: "PL", href: "/pl/5s-metoda-organizacji-miejsca-pracy-w-lean-management" },
    backToBlog: "Back to blog",
    category: "Lean management",
    title: "5S - workplace organization method in Lean Management",
    date: "August 25, 2026",
    lead:
      "5S helps organize the work environment so tasks can be completed faster, more safely, and with fewer errors.",
    introTitle: "What is 5S?",
    introText:
      "5S is one of the core Lean Management tools. In practice, it is not only about cleaning a desk or production area. It is about designing a way of working where the required information, tools, and decisions are easy to find, while waste becomes visible earlier.",
    stepsTitle: "The five steps of 5S",
    steps: [
      {
        code: "1",
        title: "Sort",
        origin: "Seiri",
        description: "Separate what is needed from what is unnecessary.",
        practice: "Remove documents, tools, statuses, and files that do not support the actual work."
      },
      {
        code: "2",
        title: "Set in order",
        origin: "Seiton",
        description: "Define the right place for everything that is needed.",
        practice: "Name folders, boards, repositories, and statuses so the team immediately knows where to look."
      },
      {
        code: "3",
        title: "Shine",
        origin: "Seiso",
        description: "Clean up regularly and detect the sources of problems.",
        practice: "Review the backlog, documentation, and work boards to remove duplicates, old tasks, and outdated decisions."
      },
      {
        code: "4",
        title: "Standardize",
        origin: "Seiketsu",
        description: "Turn the best working rules into simple standards.",
        practice: "Agree on shared templates, definitions of ready, naming rules, and ownership for keeping information current."
      },
      {
        code: "5",
        title: "Sustain",
        origin: "Shitsuke",
        description: "Maintain and improve the standard every day.",
        practice: "Use short reviews, area owners, and lightweight audits to check whether the standard still works."
      }
    ],
    exampleTitle: "Example of 5S in a project",
    exampleText:
      "In an IT team, 5S may mean a clean backlog, clear task names, current documentation, a readable Kanban board, shared file rules, and fast removal of items that block flow. This reduces the time spent searching for information and leaves more space for delivering value.",
    benefitsTitle: "Benefits of 5S",
    benefits: [
      { title: "Less time spent searching", description: "The team finds information, tools, and decisions faster." },
      { title: "Fewer errors", description: "Standards reduce chaos, mistakes, and work based on outdated data." },
      { title: "Better flow", description: "Visible problems can be removed before they stop the whole process." },
      { title: "Easier onboarding", description: "New people understand rules, files, and responsibilities faster." }
    ],
    mistakesTitle: "Common mistakes when implementing 5S",
    mistakes: [
      { title: "One-time cleanup", description: "5S works only when it becomes a regular way of working, not a single clean-up event." },
      { title: "No standard owner", description: "Without ownership, standards age quickly and stop being used." },
      { title: "Overloaded procedures", description: "A standard should make work easier, not add another layer of bureaucracy." },
      { title: "Ignoring digital workspace", description: "In project work, most clutter lives in files, backlogs, messengers, and documentation." }
    ],
    summaryTitle: "Summary",
    summaryText:
      "5S is a simple but highly practical Lean tool. It organizes the work environment, makes problems visible, and builds standards that support stable task flow.",
    leanLinkLabel: "Back to the Lean Management article",
    leanLinkHref: "/en/lean-management",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function FiveSArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/5s.png"
              alt={locale === "pl" ? "Grafika przedstawiająca metodę 5S" : "Graphic showing the 5S method"}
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
                <li key={benefit.title}>{benefit.title}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.stepsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.steps.map((step) => (
              <section className="formula-card" key={step.title}>
                <span>{step.code}</span>
                <h3>{step.title}</h3>
                <p className="article-date">{step.origin}</p>
                <p>{step.description}</p>
                <p>{step.practice}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.exampleTitle}</h2>
            <p>{t.exampleText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.summaryTitle}</h2>
            <p>{t.summaryText}</p>
            <a className="article-back" href={t.leanLinkHref}>
              {t.leanLinkLabel}
            </a>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.benefitsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.benefits.map((benefit) => (
              <section className="formula-card" key={benefit.title}>
                <span>{benefit.title.slice(0, 2).toUpperCase()}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.mistakesTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.mistakes.map((mistake) => (
              <section className="formula-card" key={mistake.title}>
                <span>{mistake.title.slice(0, 2).toUpperCase()}</span>
                <h3>{mistake.title}</h3>
                <p>{mistake.description}</p>
              </section>
            ))}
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
