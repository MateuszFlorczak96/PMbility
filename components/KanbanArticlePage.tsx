type Locale = "pl" | "en";

type ArticleCard = {
  title: string;
  description: string;
};

type KanbanCopy = {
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
  principlesTitle: string;
  principles: ArticleCard[];
  stepsTitle: string;
  steps: ArticleCard[];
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

const copy: Record<Locale, KanbanCopy> = {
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
    otherLocale: { label: "EN", href: "/en/kanban-in-lean-management" },
    backToBlog: "Wróć do bloga",
    category: "Lean management",
    title: "Kanban w Lean Management",
    date: "27 sierpnia 2026",
    lead:
      "Kanban pomaga wizualizować przepływ pracy, ograniczać WIP i szybciej zauważać blokady, zanim zatrzymają cały proces.",
    introTitle: "Czym jest Kanban?",
    introText:
      "Kanban to metoda wizualnego zarządzania przepływem pracy. Jej podstawą jest tablica, na której zadania przechodzą przez kolejne etapy procesu. Dzięki temu zespół widzi, co jest do zrobienia, co jest w toku, co czeka na decyzję i co zostało zakończone. W Lean Kanban wspiera płynność, ograniczanie marnotrawstwa i pracę zgodną z realną przepustowością zespołu.",
    principlesTitle: "Najważniejsze zasady Kanban",
    principles: [
      { title: "Wizualizuj pracę", description: "Pokaż zadania, statusy, blokady i zależności w jednym miejscu." },
      { title: "Ogranicz WIP", description: "Limity pracy w toku pomagają kończyć zadania zamiast ciągle zaczynać nowe." },
      { title: "Zarządzaj przepływem", description: "Obserwuj, gdzie praca zwalnia, kumuluje się lub wraca do wcześniejszych etapów." },
      { title: "Uczyń zasady jawne", description: "Zespół powinien rozumieć, kiedy zadanie może przejść do kolejnej kolumny." },
      { title: "Doskonal eksperymentalnie", description: "Zmiany w procesie wprowadzaj małymi krokami i sprawdzaj ich wpływ na przepływ." }
    ],
    stepsTitle: "Jak wdrożyć Kanban?",
    steps: [
      { title: "Opisz proces", description: "Nazwij etapy pracy, przez które realnie przechodzą zadania." },
      { title: "Zbuduj tablicę", description: "Utwórz kolumny odpowiadające etapom, na przykład Do zrobienia, W toku, Testy i Gotowe." },
      { title: "Dodaj limity WIP", description: "Ogranicz liczbę zadań w toku, aby zespół nie rozpraszał uwagi na zbyt wiele elementów." },
      { title: "Oznacz blokady", description: "Wyróżniaj zadania, które czekają na decyzję, zależność, akceptację lub informacje." },
      { title: "Mierz i usprawniaj", description: "Analizuj lead time, cycle time, przepustowość i przyczyny opóźnień." }
    ],
    exampleTitle: "Przykład Kanban w projekcie",
    exampleText:
      "Zespół projektowy może używać tablicy Kanban z kolumnami: Pomysły, Analiza, Realizacja, Weryfikacja i Gotowe. Jeżeli w kolumnie Weryfikacja zbiera się zbyt wiele zadań, tablica pokazuje wąskie gardło. Zamiast zaczynać kolejne prace, zespół pomaga domknąć testy i akceptacje.",
    benefitsTitle: "Korzyści z Kanban",
    benefits: [
      { title: "Lepsza przejrzystość", description: "Każdy widzi aktualny stan pracy i najważniejsze blokady." },
      { title: "Mniej przeciążenia", description: "Limity WIP chronią zespół przed rozproszeniem i zbyt dużą liczbą rozpoczętych zadań." },
      { title: "Krótszy czas realizacji", description: "Płynniejszy przepływ pomaga szybciej kończyć elementy o największej wartości." },
      { title: "Szybsze reagowanie", description: "Blokady i kolejki są widoczne wcześniej, więc zespół może działać zanim problem urośnie." }
    ],
    mistakesTitle: "Najczęstsze błędy",
    mistakes: [
      { title: "Tablica bez limitów", description: "Sama wizualizacja nie wystarczy, jeśli zespół nadal zaczyna zbyt wiele prac naraz." },
      { title: "Zbyt wiele kolumn", description: "Nadmiernie szczegółowy proces utrudnia czytanie tablicy i spowalnia decyzje." },
      { title: "Brak rozmowy o blokadach", description: "Blokada ma uruchamiać działanie, a nie tylko wisieć na tablicy." },
      { title: "Ignorowanie danych", description: "Kanban daje największą wartość, gdy zespół mierzy przepływ i uczy się z trendów." }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Kanban jest prostym, ale mocnym narzędziem Lean. Pomaga zobaczyć pracę, ograniczyć przeciążenie i usprawniać przepływ na podstawie faktów, a nie przeczucia.",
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
    otherLocale: { label: "PL", href: "/pl/kanban-w-lean-management" },
    backToBlog: "Back to blog",
    category: "Lean management",
    title: "Kanban in Lean Management",
    date: "August 27, 2026",
    lead:
      "Kanban helps visualize workflow, limit WIP, and spot blockers before they stop the whole process.",
    introTitle: "What is Kanban?",
    introText:
      "Kanban is a method for visual workflow management. Its foundation is a board where tasks move through consecutive process stages. The team can see what is ready, what is in progress, what waits for a decision, and what is done. In Lean, Kanban supports flow, waste reduction, and work aligned with the team's real capacity.",
    principlesTitle: "Key Kanban principles",
    principles: [
      { title: "Visualize work", description: "Show tasks, statuses, blockers, and dependencies in one place." },
      { title: "Limit WIP", description: "Work-in-progress limits help the team finish tasks instead of constantly starting new ones." },
      { title: "Manage flow", description: "Observe where work slows down, piles up, or returns to earlier stages." },
      { title: "Make policies explicit", description: "The team should understand when a task can move to the next column." },
      { title: "Improve experimentally", description: "Introduce process changes in small steps and check their impact on flow." }
    ],
    stepsTitle: "How to implement Kanban",
    steps: [
      { title: "Describe the process", description: "Name the stages through which tasks actually move." },
      { title: "Build the board", description: "Create columns that match the stages, such as To do, In progress, Testing, and Done." },
      { title: "Add WIP limits", description: "Limit the number of active tasks so the team does not split focus across too many items." },
      { title: "Mark blockers", description: "Highlight tasks waiting for a decision, dependency, approval, or information." },
      { title: "Measure and improve", description: "Analyze lead time, cycle time, throughput, and delay causes." }
    ],
    exampleTitle: "Example of Kanban in a project",
    exampleText:
      "A project team can use a Kanban board with columns: Ideas, Analysis, Delivery, Review, and Done. If too many tasks gather in Review, the board reveals a bottleneck. Instead of starting more work, the team helps finish testing and approvals.",
    benefitsTitle: "Benefits of Kanban",
    benefits: [
      { title: "Better transparency", description: "Everyone sees the current work state and the most important blockers." },
      { title: "Less overload", description: "WIP limits protect the team from distraction and too many started tasks." },
      { title: "Shorter delivery time", description: "Smoother flow helps finish the most valuable items faster." },
      { title: "Faster response", description: "Blockers and queues are visible earlier, so the team can act before the issue grows." }
    ],
    mistakesTitle: "Common mistakes",
    mistakes: [
      { title: "Board without limits", description: "Visualization alone is not enough if the team still starts too much work at once." },
      { title: "Too many columns", description: "An overly detailed process makes the board harder to read and slows decisions." },
      { title: "No blocker discussion", description: "A blocker should trigger action, not simply sit on the board." },
      { title: "Ignoring data", description: "Kanban creates the most value when the team measures flow and learns from trends." }
    ],
    summaryTitle: "Summary",
    summaryText:
      "Kanban is a simple but powerful Lean tool. It helps make work visible, reduce overload, and improve flow based on facts rather than intuition.",
    leanLinkLabel: "Back to the Lean Management article",
    leanLinkHref: "/en/lean-management",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function KanbanArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/kanban.png"
              alt={locale === "pl" ? "Grafika przedstawiająca Kanban" : "Graphic showing Kanban"}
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
            <a className="article-back" href={t.leanLinkHref}>
              {t.leanLinkLabel}
            </a>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.principlesTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.principles.map((principle) => (
              <section className="formula-card" key={principle.title}>
                <span>{principle.title.slice(0, 2).toUpperCase()}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.stepsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.steps.map((step, index) => (
              <section className="formula-card" key={step.title}>
                <span>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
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
