type Locale = "pl" | "en";

type AdkarArticleCopy = {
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
  acronymTitle: string;
  stages: Array<{ code: string; name: string; meaning: string; goal: string; tools: string[] }>;
  practicalTitle: string;
  practicalItems: Array<{ title: string; text: string }>;
  exampleTitle: string;
  exampleText: string;
  summaryTitle: string;
  summaryText: string;
  summaryPoints: string[];
  finalNote: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, AdkarArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/adkar-model-5-steps-to-effective-change-in-an-organization" },
    backToBlog: "Wróć do bloga",
    category: "Zarządzanie zmianą",
    title: "Model ADKAR - 5 kroków skutecznej zmiany w organizacji",
    date: "05 sierpnia 2025",
    lead:
      "Model ADKAR to praktyczne narzędzie zarządzania zmianą, opracowane przez firmę Prosci. Pomaga zaplanować transformację tak, aby ludzie rozumieli jej sens, chcieli w niej uczestniczyć i potrafili utrzymać nowe sposoby pracy.",
    introTitle: "Czym jest model ADKAR?",
    introText:
      "Nazwa ADKAR pochodzi od pierwszych liter pięciu elementów, które wpływają na powodzenie zmiany na poziomie pojedynczej osoby, zespołu i całej organizacji. Model jest szczególnie użyteczny w projektach transformacyjnych, wdrożeniach systemów, zmianach strukturalnych i inicjatywach kulturowych.",
    acronymTitle: "Co oznacza skrót ADKAR?",
    stages: [
      {
        code: "A",
        name: "Awareness",
        meaning: "Świadomość potrzeby zmiany",
        goal: "Ludzie muszą zrozumieć, dlaczego zmiana jest potrzebna. Bez świadomości celu trudno oczekiwać motywacji do działania.",
        tools: ["komunikacja strategiczna", "spotkania informacyjne", "prezentacje liderów"]
      },
      {
        code: "D",
        name: "Desire",
        meaning: "Chęć uczestnictwa w zmianie",
        goal: "Ten etap dotyczy wewnętrznej motywacji, czyli decyzji, że warto wesprzeć zmianę i aktywnie w niej uczestniczyć.",
        tools: ["wsparcie przełożonych", "zaangażowanie emocjonalne", "pokazanie osobistych korzyści"]
      },
      {
        code: "K",
        name: "Knowledge",
        meaning: "Wiedza, jak przeprowadzić zmianę",
        goal: "Nawet jeśli ludzie chcą zmiany, muszą wiedzieć, jak ją wdrożyć. To etap nauki, instrukcji i przygotowania merytorycznego.",
        tools: ["szkolenia i e-learning", "instrukcje oraz podręczniki", "mentoring i coaching"]
      },
      {
        code: "A",
        name: "Ability",
        meaning: "Zdolność do wdrożenia zmiany",
        goal: "Wiedza musi przełożyć się na praktyczną umiejętność działania w codziennej pracy.",
        tools: ["ćwiczenia i symulacje", "feedback operacyjny", "rozwiązywanie rzeczywistych problemów"]
      },
      {
        code: "R",
        name: "Reinforcement",
        meaning: "Utrwalenie i podtrzymanie zmiany",
        goal: "Zmiana powinna zostać utrzymana w czasie. Bez utrwalenia zespół może wrócić do starych nawyków.",
        tools: ["systemy nagród i uznania", "monitoring postępów", "komunikacja sukcesów"]
      }
    ],
    practicalTitle: "Dlaczego warto stosować ADKAR?",
    practicalItems: [
      { title: "Porządkuje zmianę", text: "Ułatwia planowanie działań zarówno na poziomie indywidualnym, jak i zespołowym." },
      { title: "Pokazuje luki", text: "Pomaga szybko zauważyć, czy problemem jest brak świadomości, motywacji, wiedzy, praktyki czy utrwalenia." },
      { title: "Angażuje ludzi", text: "Łączy twarde zarządzanie projektem z miękkimi aspektami pracy z ludźmi." }
    ],
    exampleTitle: "Przykład zastosowania",
    exampleText:
      "Przy wdrożeniu nowego systemu organizacja najpierw wyjaśnia, dlaczego zmiana jest konieczna, potem pokazuje korzyści dla pracowników, szkoli z obsługi narzędzia, daje czas na ćwiczenia i na końcu wzmacnia nowe zachowania przez feedback oraz monitorowanie efektów.",
    summaryTitle: "Podsumowanie modelu ADKAR",
    summaryText:
      "ADKAR pomaga prowadzić zmianę krok po kroku, bez pomijania ludzkiej strony transformacji. Każdy element modelu odpowiada na inne pytanie uczestników zmiany:",
    summaryPoints: [
      "dlaczego zmiana jest potrzebna?",
      "czy chcę w niej uczestniczyć?",
      "czy wiem, jak działać?",
      "czy potrafię zastosować nowy sposób pracy?",
      "czy zmiana zostanie z nami na stałe?"
    ],
    finalNote: "To podejście dobrze sprawdza się wszędzie tam, gdzie projekt kończy się dopiero wtedy, gdy ludzie realnie przyjmą nowy sposób działania.",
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
    otherLocale: { label: "PL", href: "/pl/model-adkar-5-krokow-skutecznej-zmiany-w-organizacji" },
    backToBlog: "Back to blog",
    category: "Change management",
    title: "ADKAR model - 5 steps to effective change in an organization",
    date: "August 5, 2025",
    lead:
      "The ADKAR model is a practical change management tool developed by Prosci. It helps plan transformation so people understand the reason for change, want to participate, and can sustain new ways of working.",
    introTitle: "What is the ADKAR model?",
    introText:
      "ADKAR is an acronym for five elements that determine whether change succeeds at the individual, team, and organizational level. The model is especially useful in transformation projects, system implementations, structural changes, and cultural initiatives.",
    acronymTitle: "What does ADKAR stand for?",
    stages: [
      {
        code: "A",
        name: "Awareness",
        meaning: "Awareness of the need for change",
        goal: "People need to understand why the change is needed. Without awareness of the purpose, motivation is hard to build.",
        tools: ["strategic communication", "information meetings", "leader presentations"]
      },
      {
        code: "D",
        name: "Desire",
        meaning: "Desire to participate in the change",
        goal: "This stage is about internal motivation: the decision to support the change and take an active part in it.",
        tools: ["manager support", "emotional engagement", "showing personal benefits"]
      },
      {
        code: "K",
        name: "Knowledge",
        meaning: "Knowledge of how to change",
        goal: "Even when people want the change, they need to know how to implement it. This is the learning and preparation stage.",
        tools: ["training and e-learning", "instructions and manuals", "mentoring and coaching"]
      },
      {
        code: "A",
        name: "Ability",
        meaning: "Ability to implement the change",
        goal: "Knowledge has to become a practical ability to act differently in everyday work.",
        tools: ["exercises and simulations", "operational feedback", "solving real problems"]
      },
      {
        code: "R",
        name: "Reinforcement",
        meaning: "Reinforcement and sustaining the change",
        goal: "The change should be maintained over time. Without reinforcement, teams may return to old habits.",
        tools: ["recognition and reward systems", "progress monitoring", "communicating successes"]
      }
    ],
    practicalTitle: "Why use ADKAR?",
    practicalItems: [
      { title: "It structures change", text: "It makes it easier to plan actions at both individual and team level." },
      { title: "It exposes gaps", text: "It helps identify whether the issue is awareness, motivation, knowledge, practice, or reinforcement." },
      { title: "It engages people", text: "It connects project management discipline with the human side of change." }
    ],
    exampleTitle: "Example application",
    exampleText:
      "When implementing a new system, the organization first explains why the change is necessary, then shows employee benefits, trains people to use the tool, gives them time to practice, and finally reinforces new behaviors through feedback and progress monitoring.",
    summaryTitle: "ADKAR model summary",
    summaryText:
      "ADKAR helps lead change step by step without skipping the human side of transformation. Each element answers a different question people ask during change:",
    summaryPoints: [
      "why is the change needed?",
      "do I want to participate?",
      "do I know what to do?",
      "can I apply the new way of working?",
      "will the change stay with us?"
    ],
    finalNote: "This approach works well wherever a project is truly finished only when people adopt the new way of working.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function AdkarArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/adkar.png"
              alt={locale === "pl" ? "Grafika przedstawiająca model ADKAR" : "Graphic showing the ADKAR model"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.acronymTitle}</h2>
            <div className="article-comparison-list compact">
              {t.stages.map((stage) => (
                <section key={`${stage.code}-${stage.name}`}>
                  <strong>{stage.code}</strong>
                  <span>{stage.name}</span>
                  <em>{stage.meaning}</em>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.acronymTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.stages.map((stage) => (
              <section className="formula-card" key={stage.meaning}>
                <span>{stage.code}</span>
                <h3>{stage.name}</h3>
                <strong>{stage.meaning}</strong>
                <p>{stage.goal}</p>
                <ul className="article-compact-list">
                  {stage.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.practicalTitle}</h2>
            <div className="article-comparison-list">
              {t.practicalItems.map((item) => (
                <section key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </section>
              ))}
            </div>
          </div>
          <div className="article-summary-box">
            <h2>{t.exampleTitle}</h2>
            <p>{t.exampleText}</p>
          </div>
        </section>

        <section className="article-section">
          <div className="article-summary-box wide">
            <h2>{t.summaryTitle}</h2>
            <p>{t.summaryText}</p>
            <ul className="article-compact-list">
              {t.summaryPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p>{t.finalNote}</p>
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
