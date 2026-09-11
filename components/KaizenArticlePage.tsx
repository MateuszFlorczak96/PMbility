type Locale = "pl" | "en";

type ArticleCard = {
  title: string;
  description: string;
};

type KaizenCopy = {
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
  cycleTitle: string;
  cycle: ArticleCard[];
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

const copy: Record<Locale, KaizenCopy> = {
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
    otherLocale: { label: "EN", href: "/en/kaizen-continuous-improvement-in-lean-management" },
    backToBlog: "Wróć do bloga",
    category: "Lean management",
    title: "Kaizen - ciągłe doskonalenie w Lean Management",
    date: "25 sierpnia 2026",
    lead:
      "Kaizen to podejście do usprawniania pracy małymi krokami, blisko procesu i z udziałem osób, które najlepiej znają codzienne problemy.",
    introTitle: "Czym jest Kaizen?",
    introText:
      "Kaizen oznacza ciągłe doskonalenie. W Lean Management nie jest jednorazowym projektem zmian, ale nawykiem systematycznego poprawiania sposobu pracy. Zamiast czekać na dużą transformację, zespół regularnie identyfikuje drobne przeszkody, testuje rozwiązania i utrwala te, które faktycznie poprawiają przepływ.",
    principlesTitle: "Najważniejsze zasady Kaizen",
    principles: [
      { title: "Małe kroki", description: "Usprawnienia powinny być na tyle małe, aby można je było szybko przetestować i poprawić." },
      { title: "Praca u źródła", description: "Problemy najlepiej analizować tam, gdzie powstają, z osobami wykonującymi daną pracę." },
      { title: "Zaangażowanie zespołu", description: "Kaizen działa, gdy każdy może zgłaszać pomysły i wpływać na standard pracy." },
      { title: "Eksperymentowanie", description: "Zmiany warto sprawdzać na danych i obserwacji, a nie tylko na przeczuciu." },
      { title: "Utrwalanie standardu", description: "Dobre usprawnienie powinno zostać opisane, wdrożone i regularnie przeglądane." }
    ],
    cycleTitle: "Cykl Kaizen w praktyce",
    cycle: [
      { title: "Zauważ problem", description: "Nazwij przeszkodę, stratę czasu, błąd, opóźnienie albo miejsce, w którym zespół traci płynność." },
      { title: "Znajdź przyczynę", description: "Zadaj pytanie, dlaczego problem powstaje, i odróżnij objaw od źródła." },
      { title: "Przetestuj usprawnienie", description: "Wprowadź małą zmianę w ograniczonym obszarze, aby szybko zobaczyć efekt." },
      { title: "Sprawdź rezultat", description: "Porównaj dane, obserwacje i feedback zespołu przed zmianą oraz po zmianie." },
      { title: "Ustandaryzuj", description: "Jeśli rozwiązanie działa, wpisz je w sposób pracy i ustal właściciela standardu." }
    ],
    exampleTitle: "Przykład Kaizen w projekcie",
    exampleText:
      "Zespół zauważa, że zadania często wracają z testów, bo wymagania są niejasne. Zamiast przebudowywać cały proces, dodaje krótką checklistę gotowości zadania: kryteria akceptacji, dane testowe i właściciel decyzji. Po dwóch sprintach liczba cofnięć spada, więc zespół utrwala checklistę jako standard.",
    benefitsTitle: "Korzyści z Kaizen",
    benefits: [
      { title: "Szybsze usuwanie przeszkód", description: "Zespół nie czeka na duże inicjatywy, tylko regularnie poprawia codzienną pracę." },
      { title: "Większe zaangażowanie", description: "Osoby blisko procesu widzą, że ich obserwacje i pomysły mają realny wpływ." },
      { title: "Mniejsze ryzyko zmian", description: "Małe eksperymenty łatwiej odwrócić, zmierzyć i dopracować." },
      { title: "Lepsza jakość standardów", description: "Standardy wynikają z praktyki, a nie z dokumentów tworzonych z dala od pracy." }
    ],
    mistakesTitle: "Najczęstsze błędy",
    mistakes: [
      { title: "Pomysły bez wdrożenia", description: "Tablica sugestii nie wystarczy, jeśli nikt nie testuje i nie domyka usprawnień." },
      { title: "Brak danych", description: "Bez mierzenia efektów trudno odróżnić realną poprawę od dobrego wrażenia." },
      { title: "Karząca kultura", description: "Kaizen wymaga bezpieczeństwa. Ludzie muszą móc mówić o problemach bez strachu." },
      { title: "Za duże zmiany naraz", description: "Gdy usprawnienie jest zbyt szerokie, zespół traci szybkość uczenia się." }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Kaizen buduje kulturę ciągłego doskonalenia poprzez małe, konkretne i regularne usprawnienia. Największą wartość daje wtedy, gdy jest częścią codziennego rytmu pracy zespołu.",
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
    otherLocale: { label: "PL", href: "/pl/kaizen-ciagle-doskonalenie-w-lean-management" },
    backToBlog: "Back to blog",
    category: "Lean management",
    title: "Kaizen - continuous improvement in Lean Management",
    date: "August 25, 2026",
    lead:
      "Kaizen improves work through small steps, close to the process, and with the people who best understand everyday problems.",
    introTitle: "What is Kaizen?",
    introText:
      "Kaizen means continuous improvement. In Lean Management, it is not a one-time change project, but a habit of systematically improving the way work is done. Instead of waiting for a major transformation, the team regularly identifies small obstacles, tests solutions, and keeps what actually improves flow.",
    principlesTitle: "Key Kaizen principles",
    principles: [
      { title: "Small steps", description: "Improvements should be small enough to test quickly and refine." },
      { title: "Work at the source", description: "Problems are best analyzed where they occur, with the people doing the work." },
      { title: "Team engagement", description: "Kaizen works when everyone can suggest ideas and influence the work standard." },
      { title: "Experimentation", description: "Changes should be checked with data and observation, not only intuition." },
      { title: "Standardization", description: "A good improvement should be described, implemented, and reviewed regularly." }
    ],
    cycleTitle: "Kaizen cycle in practice",
    cycle: [
      { title: "Notice the problem", description: "Name the obstacle, delay, error, wasted effort, or place where the team loses flow." },
      { title: "Find the cause", description: "Ask why the problem happens and separate the symptom from the source." },
      { title: "Test an improvement", description: "Introduce a small change in a limited area to see the effect quickly." },
      { title: "Check the result", description: "Compare data, observations, and team feedback before and after the change." },
      { title: "Standardize", description: "If the solution works, include it in the way of working and assign a standard owner." }
    ],
    exampleTitle: "Example of Kaizen in a project",
    exampleText:
      "A team notices that tasks often return from testing because requirements are unclear. Instead of redesigning the whole process, it adds a short readiness checklist: acceptance criteria, test data, and decision owner. After two sprints, rework drops, so the team keeps the checklist as a standard.",
    benefitsTitle: "Benefits of Kaizen",
    benefits: [
      { title: "Faster obstacle removal", description: "The team does not wait for large initiatives and improves daily work regularly." },
      { title: "Higher engagement", description: "People close to the process see that their observations and ideas have real impact." },
      { title: "Lower change risk", description: "Small experiments are easier to reverse, measure, and refine." },
      { title: "Better standards", description: "Standards come from practice, not documents created far away from the work." }
    ],
    mistakesTitle: "Common mistakes",
    mistakes: [
      { title: "Ideas without implementation", description: "A suggestion board is not enough if no one tests and closes improvements." },
      { title: "No data", description: "Without measuring effects, it is hard to separate real improvement from a good impression." },
      { title: "Punishing culture", description: "Kaizen needs safety. People must be able to discuss problems without fear." },
      { title: "Too much change at once", description: "When an improvement is too broad, the team loses learning speed." }
    ],
    summaryTitle: "Summary",
    summaryText:
      "Kaizen builds a culture of continuous improvement through small, concrete, and regular changes. It creates the most value when it becomes part of the team's everyday rhythm.",
    leanLinkLabel: "Back to the Lean Management article",
    leanLinkHref: "/en/lean-management",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function KaizenArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/kaizen.png"
              alt={locale === "pl" ? "Grafika przedstawiająca Kaizen" : "Graphic showing Kaizen"}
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
            <h2>{t.cycleTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.cycle.map((step, index) => (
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
