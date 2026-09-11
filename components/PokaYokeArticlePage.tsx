type Locale = "pl" | "en";

type ArticleCard = {
  title: string;
  description: string;
};

type PokaYokeCopy = {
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

const copy: Record<Locale, PokaYokeCopy> = {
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
    otherLocale: { label: "EN", href: "/en/poka-yoke-in-lean-management" },
    backToBlog: "Wróć do bloga",
    category: "Lean management",
    title: "Poka-Yoke w Lean Management",
    date: "27 sierpnia 2026",
    lead:
      "Poka-Yoke to projektowanie procesu tak, aby błąd był trudny do popełnienia, łatwy do wykrycia albo niemożliwy do przekazania dalej.",
    introTitle: "Czym jest Poka-Yoke?",
    introText:
      "Poka-Yoke oznacza zabezpieczenie przed pomyłką. W Lean Management metoda pomaga budować procesy, w których jakość powstaje w trakcie pracy, a nie dopiero podczas końcowej kontroli. Zamiast obwiniać ludzi za błędy, Poka-Yoke szuka prostych mechanizmów, które ułatwiają poprawne działanie i szybko zatrzymują nieprawidłowości.",
    principlesTitle: "Najważniejsze zasady Poka-Yoke",
    principles: [
      { title: "Zapobiegaj", description: "Projektuj proces tak, aby niepoprawny krok był niemożliwy albo bardzo trudny." },
      { title: "Wykrywaj od razu", description: "Błąd powinien być widoczny w miejscu powstania, zanim przejdzie do kolejnego etapu." },
      { title: "Zatrzymuj przepływ", description: "Jeżeli wada może dotrzeć dalej, proces powinien ją zatrzymać lub wymagać decyzji." },
      { title: "Upraszczaj pracę", description: "Najlepsze zabezpieczenia są naturalne, intuicyjne i nie dodają zbędnej biurokracji." },
      { title: "Ucz się z błędów", description: "Każda pomyłka jest sygnałem, że proces można zaprojektować lepiej." }
    ],
    stepsTitle: "Jak wdrożyć Poka-Yoke?",
    steps: [
      { title: "Wybierz krytyczny błąd", description: "Zacznij od błędu, który powoduje reklamacje, poprawki, opóźnienia albo ryzyko dla klienta." },
      { title: "Znajdź moment powstania", description: "Sprawdź, w którym kroku procesu pojawia się pomyłka i dlaczego jest możliwa." },
      { title: "Zaprojektuj zabezpieczenie", description: "Dodaj walidację, szablon, limit, checklistę, sygnał, blokadę albo automatyczne sprawdzenie." },
      { title: "Przetestuj w praktyce", description: "Upewnij się, że mechanizm działa w realnym rytmie pracy i nie tworzy nowych problemów." },
      { title: "Standaryzuj", description: "Opisz nową zasadę, przeszkol zespół i monitoruj, czy liczba błędów faktycznie spada." }
    ],
    exampleTitle: "Przykład Poka-Yoke w projekcie",
    exampleText:
      "W projekcie wdrożeniowym zespół może dodać formularz, który nie pozwala zamknąć zadania bez daty akceptacji, właściciela i kryteriów odbioru. Dzięki temu błąd formalny nie trafia do kolejnego etapu, a kierownik projektu szybciej widzi brakujące informacje.",
    benefitsTitle: "Korzyści z Poka-Yoke",
    benefits: [
      { title: "Mniej poprawek", description: "Błędy są zatrzymywane wcześniej, więc zespół rzadziej wraca do zakończonych zadań." },
      { title: "Wyższa jakość", description: "Proces sam wspiera poprawne wykonanie pracy i ogranicza zależność od pamięci człowieka." },
      { title: "Szybszy przepływ", description: "Mniej wad oznacza mniej przestojów, wyjaśnień i dodatkowych kontroli." },
      { title: "Lepsze uczenie się", description: "Zespół koncentruje się na poprawie systemu pracy, a nie na szukaniu winnych." }
    ],
    mistakesTitle: "Najczęstsze błędy",
    mistakes: [
      { title: "Zbyt późna kontrola", description: "Poka-Yoke działa najlepiej blisko miejsca, w którym powstaje błąd." },
      { title: "Nadmiar blokad", description: "Zabezpieczenie ma pomagać, a nie zamieniać prosty proces w ciężką procedurę." },
      { title: "Brak danych", description: "Bez pomiaru błędów trudno ocenić, czy rozwiązanie naprawdę działa." },
      { title: "Jednorazowa akcja", description: "Poka-Yoke powinno być częścią ciągłego doskonalenia, a nie pojedynczą poprawką." }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Poka-Yoke pomaga tworzyć procesy odporne na typowe pomyłki. Dobrze zaprojektowane zabezpieczenie poprawia jakość, skraca czas realizacji i wzmacnia kulturę uczenia się.",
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
    otherLocale: { label: "PL", href: "/pl/poka-yoke-w-lean-management" },
    backToBlog: "Back to blog",
    category: "Lean management",
    title: "Poka-Yoke in Lean Management",
    date: "August 27, 2026",
    lead:
      "Poka-Yoke means designing a process so a mistake is hard to make, easy to detect, or impossible to pass forward.",
    introTitle: "What is Poka-Yoke?",
    introText:
      "Poka-Yoke means mistake-proofing. In Lean Management, it helps build processes where quality is created during the work, not only during final inspection. Instead of blaming people for errors, Poka-Yoke looks for simple mechanisms that make the right action easier and stop defects quickly.",
    principlesTitle: "Key Poka-Yoke principles",
    principles: [
      { title: "Prevent", description: "Design the process so an incorrect step is impossible or very difficult." },
      { title: "Detect immediately", description: "An error should be visible where it appears, before it moves to the next stage." },
      { title: "Stop the flow", description: "If a defect can move forward, the process should stop it or require a decision." },
      { title: "Simplify work", description: "The best safeguards are natural, intuitive, and do not add unnecessary bureaucracy." },
      { title: "Learn from errors", description: "Every mistake is a signal that the process can be designed better." }
    ],
    stepsTitle: "How to implement Poka-Yoke",
    steps: [
      { title: "Choose a critical error", description: "Start with an error that causes complaints, rework, delays, or customer risk." },
      { title: "Find where it starts", description: "Check which process step creates the mistake and why it is possible." },
      { title: "Design a safeguard", description: "Add validation, a template, limit, checklist, signal, block, or automatic check." },
      { title: "Test in practice", description: "Make sure the mechanism works in the real pace of work and does not create new issues." },
      { title: "Standardize", description: "Document the rule, train the team, and monitor whether the number of errors drops." }
    ],
    exampleTitle: "Example of Poka-Yoke in a project",
    exampleText:
      "In an implementation project, a team can add a form that does not allow a task to be closed without an approval date, owner, and acceptance criteria. This stops a formal error from moving to the next stage and helps the project manager see missing information faster.",
    benefitsTitle: "Benefits of Poka-Yoke",
    benefits: [
      { title: "Less rework", description: "Errors are stopped earlier, so the team returns to completed tasks less often." },
      { title: "Higher quality", description: "The process itself supports correct work and reduces dependence on human memory." },
      { title: "Faster flow", description: "Fewer defects mean fewer stoppages, explanations, and additional checks." },
      { title: "Better learning", description: "The team focuses on improving the work system instead of looking for blame." }
    ],
    mistakesTitle: "Common mistakes",
    mistakes: [
      { title: "Late inspection", description: "Poka-Yoke works best close to the place where the error appears." },
      { title: "Too many blocks", description: "A safeguard should help, not turn a simple process into a heavy procedure." },
      { title: "No data", description: "Without error measurement, it is hard to know whether the solution really works." },
      { title: "One-time action", description: "Poka-Yoke should be part of continuous improvement, not a single correction." }
    ],
    summaryTitle: "Summary",
    summaryText:
      "Poka-Yoke helps create processes resistant to common mistakes. A well-designed safeguard improves quality, shortens delivery time, and strengthens a learning culture.",
    leanLinkLabel: "Back to the Lean Management article",
    leanLinkHref: "/en/lean-management",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function PokaYokeArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/poka-yoke.png"
              alt={locale === "pl" ? "Grafika przedstawiająca Poka-Yoke" : "Graphic showing Poka-Yoke"}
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
