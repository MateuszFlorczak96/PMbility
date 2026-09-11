type Locale = "pl" | "en";

type ArticleCard = {
  title: string;
  description: string;
};

type JitCopy = {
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
  risksTitle: string;
  risks: ArticleCard[];
  summaryTitle: string;
  summaryText: string;
  leanLinkLabel: string;
  leanLinkHref: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, JitCopy> = {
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
    otherLocale: { label: "EN", href: "/en/just-in-time-jit-in-lean-management" },
    backToBlog: "Wróć do bloga",
    category: "Lean management",
    title: "Just in Time (JIT) w Lean Management",
    date: "27 sierpnia 2026",
    lead:
      "Just in Time pomaga dostarczać dokładnie to, co jest potrzebne, dokładnie wtedy, kiedy jest potrzebne, bez nadmiernych zapasów i opóźnień.",
    introTitle: "Czym jest Just in Time?",
    introText:
      "Just in Time to podejście Lean, które ogranicza nadprodukcję, zapasy i oczekiwanie. W praktyce chodzi o synchronizację pracy z realnym zapotrzebowaniem klienta lub kolejnego etapu procesu. JIT nie oznacza pracy na ostatnią chwilę, ale dobrze zaprojektowany przepływ, w którym materiały, decyzje, informacje i zadania pojawiają się we właściwym momencie.",
    principlesTitle: "Najważniejsze zasady JIT",
    principles: [
      { title: "Praca według popytu", description: "Zespół uruchamia pracę wtedy, gdy istnieje realna potrzeba, a nie tylko wolna przepustowość." },
      { title: "Minimalne zapasy", description: "Nadmiar materiałów, zadań lub dokumentów ukrywa problemy i zamraża zasoby." },
      { title: "Stabilny przepływ", description: "Proces powinien mieć jasne wejścia, wyjścia i rytm przekazywania pracy." },
      { title: "Krótki czas reakcji", description: "Im szybciej zespół reaguje na potrzebę, tym mniej buforów musi utrzymywać." },
      { title: "Jakość u źródła", description: "Błędy trzeba wykrywać wcześnie, bo w systemie JIT nie ma dużych zapasów ukrywających defekty." }
    ],
    stepsTitle: "Jak wdrożyć JIT w pracy projektowej?",
    steps: [
      { title: "Zmapuj przepływ", description: "Sprawdź, gdzie praca czeka, gdzie powstają kolejki i które etapy są przeciążone." },
      { title: "Ogranicz WIP", description: "Zmniejsz liczbę rozpoczętych zadań, aby zespół szybciej kończył najważniejsze elementy." },
      { title: "Ustal punkty uzupełniania", description: "Zdefiniuj, kiedy uruchamiać kolejne zadania, dostawy, decyzje lub akceptacje." },
      { title: "Wizualizuj pracę", description: "Użyj tablicy Kanban, statusów i sygnałów, które pokazują, co jest gotowe do podjęcia." },
      { title: "Mierz przepływ", description: "Obserwuj lead time, cycle time, blokady, liczbę poprawek i stabilność dostarczania." }
    ],
    exampleTitle: "Przykład JIT w projekcie",
    exampleText:
      "W projekcie wdrożeniowym JIT może oznaczać przygotowywanie szczegółowych wymagań dopiero dla najbliższych iteracji, a nie dla całego rocznego zakresu. Dzięki temu zespół ogranicza przestarzałą dokumentację, szybciej reaguje na zmianę priorytetów i nie tworzy zapasu pracy, którego nikt jeszcze nie potrzebuje.",
    benefitsTitle: "Korzyści z JIT",
    benefits: [
      { title: "Mniej marnotrawstwa", description: "Zespół ogranicza nadprodukcję, zbędne zapasy i pracę, która nie jest teraz potrzebna." },
      { title: "Szybszy przepływ", description: "Mniejszy WIP ułatwia kończenie zadań i skraca czas dostarczenia." },
      { title: "Lepsza widoczność problemów", description: "Brak nadmiernych buforów szybciej ujawnia blokady, błędy i przeciążenia." },
      { title: "Większa elastyczność", description: "Zespół łatwiej dopasowuje się do aktualnych potrzeb klienta i organizacji." }
    ],
    risksTitle: "Na co uważać?",
    risks: [
      { title: "Zbyt małe bufory", description: "JIT wymaga stabilnego procesu. Bez rezerw nawet mała awaria może zatrzymać przepływ." },
      { title: "Słaba jakość danych", description: "Jeśli popyt i priorytety są niejasne, zespół będzie uruchamiał złą pracę we właściwym czasie." },
      { title: "Brak współpracy z dostawcami", description: "JIT działa tylko wtedy, gdy zależności zewnętrzne są przewidywalne i dobrze zsynchronizowane." }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Just in Time pomaga ograniczać marnotrawstwo i utrzymywać płynny przepływ pracy. Najlepiej działa tam, gdzie zespół zna realny popyt, ogranicza WIP i potrafi szybko reagować na problemy.",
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
    otherLocale: { label: "PL", href: "/pl/just-in-time-jit-w-lean-management" },
    backToBlog: "Back to blog",
    category: "Lean management",
    title: "Just in Time (JIT) in Lean Management",
    date: "August 27, 2026",
    lead:
      "Just in Time helps deliver exactly what is needed, exactly when it is needed, without excessive inventory or delays.",
    introTitle: "What is Just in Time?",
    introText:
      "Just in Time is a Lean approach that reduces overproduction, inventory, and waiting. In practice, it synchronizes work with the real demand of the customer or the next process stage. JIT does not mean working at the last minute; it means designing a flow where materials, decisions, information, and tasks appear at the right moment.",
    principlesTitle: "Key JIT principles",
    principles: [
      { title: "Work based on demand", description: "The team starts work when there is a real need, not only spare capacity." },
      { title: "Minimal inventory", description: "Excess materials, tasks, or documents hide problems and freeze resources." },
      { title: "Stable flow", description: "The process needs clear inputs, outputs, and a rhythm for handing work over." },
      { title: "Short response time", description: "The faster the team reacts to demand, the fewer buffers it needs." },
      { title: "Quality at the source", description: "Errors must be detected early because JIT systems do not have large buffers hiding defects." }
    ],
    stepsTitle: "How to use JIT in project work",
    steps: [
      { title: "Map the flow", description: "Check where work waits, where queues appear, and which stages are overloaded." },
      { title: "Limit WIP", description: "Reduce the number of started tasks so the team can finish important work faster." },
      { title: "Define replenishment points", description: "Decide when to trigger the next tasks, deliveries, decisions, or approvals." },
      { title: "Visualize work", description: "Use a Kanban board, statuses, and signals that show what is ready to be pulled next." },
      { title: "Measure flow", description: "Track lead time, cycle time, blockers, rework, and delivery stability." }
    ],
    exampleTitle: "Example of JIT in a project",
    exampleText:
      "In an implementation project, JIT may mean preparing detailed requirements only for the nearest iterations, not for the whole yearly scope. This reduces outdated documentation, lets the team respond faster to changing priorities, and avoids building a stock of work nobody needs yet.",
    benefitsTitle: "Benefits of JIT",
    benefits: [
      { title: "Less waste", description: "The team reduces overproduction, unnecessary inventory, and work that is not currently needed." },
      { title: "Faster flow", description: "Lower WIP makes it easier to finish tasks and shorten delivery time." },
      { title: "Better problem visibility", description: "Without excessive buffers, blockers, errors, and overload become visible earlier." },
      { title: "More flexibility", description: "The team can adapt more easily to current customer and organizational needs." }
    ],
    risksTitle: "What to watch out for",
    risks: [
      { title: "Buffers too small", description: "JIT needs a stable process. Without reserves, even a small issue can stop the flow." },
      { title: "Poor demand data", description: "If demand and priorities are unclear, the team may start the wrong work at the right time." },
      { title: "Weak supplier collaboration", description: "JIT works only when external dependencies are predictable and well synchronized." }
    ],
    summaryTitle: "Summary",
    summaryText:
      "Just in Time reduces waste and supports smooth work flow. It works best when the team understands real demand, limits WIP, and can respond quickly to problems.",
    leanLinkLabel: "Back to the Lean Management article",
    leanLinkHref: "/en/lean-management",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function JustInTimeArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/just-in-time.png"
              alt={locale === "pl" ? "Grafika przedstawiająca Just in Time" : "Graphic showing Just in Time"}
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
            <h2>{t.risksTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.risks.map((risk) => (
              <section className="formula-card" key={risk.title}>
                <span>{risk.title.slice(0, 2).toUpperCase()}</span>
                <h3>{risk.title}</h3>
                <p>{risk.description}</p>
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
