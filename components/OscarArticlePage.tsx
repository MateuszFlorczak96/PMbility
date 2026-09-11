type Locale = "pl" | "en";

type OscarStage = {
  code: string;
  name: string;
  meaning: string;
  goal: string;
  example: string;
  questions: string[];
};

type OscarArticleCopy = {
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
  stagesTitle: string;
  stages: OscarStage[];
  benefitsTitle: string;
  benefits: string[];
  growTitle: string;
  growText: string;
  tableTitle: string;
  summaryRows: Array<{ stage: string; meaning: string; purpose: string }>;
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, OscarArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/oscar-model-practical-tool-in-coaching-and-mentoring" },
    backToBlog: "Wróć do bloga",
    category: "Coaching i mentoring",
    title: "Model OSCAR - praktyczne narzędzie w coachingu i mentoringu",
    date: "19 sierpnia 2025",
    lead:
      "Model OSCAR to skuteczne narzędzie coachingowe i mentoringowe, które pomaga prowadzić rozmowę rozwojową w uporządkowany, refleksyjny i nastawiony na działanie sposób.",
    introTitle: "Czym jest model OSCAR?",
    introText:
      "OSCAR to akronim pięciu etapów wspierających rozwój osobisty i zawodowy: Outcome, Situation, Choices and Consequences, Actions oraz Review. Model pomaga coachom, mentorom i liderom budować odpowiedzialność po stronie osoby wspieranej.",
    stagesTitle: "5 etapów modelu OSCAR",
    stages: [
      {
        code: "O",
        name: "Outcome",
        meaning: "Wynik, cel",
        goal: "Pierwszym krokiem jest zdefiniowanie, co osoba wspierana chce osiągnąć.",
        example: "Chcę awansować na stanowisko kierownicze w ciągu roku.",
        questions: ["Co dokładnie chcesz osiągnąć?", "Jak będziesz wiedzieć, że cel został osiągnięty?", "Jak ten cel wpisuje się w Twoje wartości lub ambicje?"]
      },
      {
        code: "S",
        name: "Situation",
        meaning: "Sytuacja obecna",
        goal: "Zrozumienie obecnej sytuacji tworzy punkt wyjścia do dalszych działań.",
        example: "Obecnie pełnię rolę starszego specjalisty, ale nie prowadzę jeszcze zespołu.",
        questions: ["Gdzie jesteś teraz względem celu?", "Jakie zasoby już masz?", "Jakie przeszkody mogą Cię powstrzymywać?"]
      },
      {
        code: "C",
        name: "Choices and Consequences",
        meaning: "Wybory i konsekwencje",
        goal: "Ten etap pomaga zidentyfikować dostępne opcje działania i możliwe skutki każdej ścieżki.",
        example: "Mogę zgłosić się do poprowadzenia projektu albo poprosić o udział w programie rozwojowym.",
        questions: ["Jakie masz możliwości?", "Co się stanie, jeśli wybierzesz każdą z nich?", "Które opcje są najbardziej realistyczne?"]
      },
      {
        code: "A",
        name: "Actions",
        meaning: "Działania",
        goal: "Czas przełożyć refleksję na konkretne kroki, terminy i potrzebne wsparcie.",
        example: "W przyszłym tygodniu zgłoszę się do nowego projektu i zapytam o coaching wewnętrzny.",
        questions: ["Co zrobisz jako pierwsze?", "Kiedy to zrobisz?", "Jakich zasobów lub wsparcia potrzebujesz?"]
      },
      {
        code: "R",
        name: "Review",
        meaning: "Przegląd i refleksja",
        goal: "Regularne sprawdzanie postępów pozwala wzmacniać dobre działania i adaptować plan.",
        example: "Za dwa tygodnie ocenimy, czy udało się rozpocząć działania i co dalej.",
        questions: ["Co działa dobrze?", "Co wymaga zmiany?", "Jak świętujesz swoje postępy?"]
      }
    ],
    benefitsTitle: "Dlaczego warto korzystać z modelu OSCAR?",
    benefits: [
      "Nadaje jasną strukturę rozmowie coachingowej.",
      "Wspiera samodzielność i odpowiedzialność osoby wspieranej.",
      "Działa w rozwoju biznesowym, osobistym i liderskim.",
      "Ułatwia monitorowanie postępów oraz wdrażanie korekt."
    ],
    growTitle: "Model OSCAR vs GROW",
    growText:
      "OSCAR bywa porównywany z popularnym modelem GROW. Oba podejścia są skuteczne, ale OSCAR mocniej akcentuje własność procesu, refleksję nad konsekwencjami wyborów i regularny przegląd postępów. Dobrze sprawdza się tam, gdzie kluczowa jest zmiana nawyków, długoterminowe cele lub praca z liderami.",
    tableTitle: "Model OSCAR w pigułce",
    summaryRows: [
      { stage: "Outcome", meaning: "Określenie celu", purpose: "Co osoba chce osiągnąć?" },
      { stage: "Situation", meaning: "Analiza obecnej sytuacji", purpose: "Jak wygląda obecna rzeczywistość i wyzwania?" },
      { stage: "Choices", meaning: "Identyfikacja opcji", purpose: "Jakie są możliwe ścieżki i konsekwencje?" },
      { stage: "Actions", meaning: "Konkretne kroki", purpose: "Co dokładnie należy zrobić i kiedy?" },
      { stage: "Review", meaning: "Przegląd i adaptacja", purpose: "Czy działania przynoszą efekty?" }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Model OSCAR wspiera rozwój w sposób świadomy, zorganizowany i elastyczny. Pomaga prowadzić skuteczniejsze rozmowy rozwojowe, zachowując odpowiedzialność i zaangażowanie osoby wspieranej.",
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
    otherLocale: { label: "PL", href: "/pl/model-oscar-praktyczne-narzedzie-w-coachingu-i-mentoringu" },
    backToBlog: "Back to blog",
    category: "Coaching and mentoring",
    title: "OSCAR model - a practical tool in coaching and mentoring",
    date: "August 19, 2025",
    lead:
      "The OSCAR model is an effective coaching and mentoring tool that helps structure development conversations in a reflective, action-oriented way.",
    introTitle: "What is the OSCAR model?",
    introText:
      "OSCAR is an acronym for five stages supporting personal and professional development: Outcome, Situation, Choices and Consequences, Actions, and Review. The model helps coaches, mentors, and leaders build ownership on the supported person's side.",
    stagesTitle: "5 stages of the OSCAR model",
    stages: [
      {
        code: "O",
        name: "Outcome",
        meaning: "Result, goal",
        goal: "The first step is defining what the supported person wants to achieve.",
        example: "I want to be promoted to a management position within a year.",
        questions: ["What exactly do you want to achieve?", "How will you know the goal has been achieved?", "How does this goal connect to your values or ambitions?"]
      },
      {
        code: "S",
        name: "Situation",
        meaning: "Current situation",
        goal: "Understanding the present situation creates a foundation for further action.",
        example: "I am currently a senior specialist, but I do not lead a team yet.",
        questions: ["Where are you now in relation to your goal?", "What resources do you already have?", "What obstacles may hold you back?"]
      },
      {
        code: "C",
        name: "Choices and Consequences",
        meaning: "Options and consequences",
        goal: "This stage identifies available options and the potential effects of each path.",
        example: "I can volunteer to lead a project or ask to join a development program.",
        questions: ["What options do you have?", "What will happen if you choose each one?", "Which options are the most realistic?"]
      },
      {
        code: "A",
        name: "Actions",
        meaning: "Actions",
        goal: "Reflection becomes concrete steps, deadlines, and required support.",
        example: "Next week I will volunteer for a new project and ask about internal coaching.",
        questions: ["What will you do first?", "When will you do it?", "What resources or support do you need?"]
      },
      {
        code: "R",
        name: "Review",
        meaning: "Review and reflection",
        goal: "Regular progress review helps reinforce useful actions and adapt the plan.",
        example: "In two weeks we will review whether the actions started and what should happen next.",
        questions: ["What is working well?", "What needs to change?", "How do you celebrate progress?"]
      }
    ],
    benefitsTitle: "Why use the OSCAR model?",
    benefits: [
      "It gives development conversations a clear structure.",
      "It supports independence and ownership.",
      "It works in business, personal, and leadership development.",
      "It makes progress monitoring and correction easier."
    ],
    growTitle: "OSCAR model vs GROW",
    growText:
      "OSCAR is often compared with the popular GROW model. Both approaches are effective, but OSCAR places stronger emphasis on process ownership, reflection on the consequences of choices, and regular progress review. It is especially useful when habit change, long-term goals, or leadership development matter.",
    tableTitle: "OSCAR model at a glance",
    summaryRows: [
      { stage: "Outcome", meaning: "Goal definition", purpose: "What does the person want to achieve?" },
      { stage: "Situation", meaning: "Current situation analysis", purpose: "What is the current reality and challenge?" },
      { stage: "Choices", meaning: "Option identification", purpose: "What paths and consequences are possible?" },
      { stage: "Actions", meaning: "Concrete steps", purpose: "What exactly should be done and when?" },
      { stage: "Review", meaning: "Review and adaptation", purpose: "Are the actions producing results?" }
    ],
    summaryTitle: "Summary",
    summaryText:
      "The OSCAR model supports development in a conscious, organized, and flexible way. It helps run stronger development conversations while preserving responsibility and engagement on the supported person's side.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function OscarArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/oscar.png"
              alt={locale === "pl" ? "Grafika przedstawiająca model OSCAR" : "Graphic showing the OSCAR model"}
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
            <h2>{t.stagesTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.stages.map((stage) => (
              <section className="formula-card" key={stage.code}>
                <span>{stage.code}</span>
                <h3>{stage.name}</h3>
                <strong>{stage.meaning}</strong>
                <p>{stage.goal}</p>
                <p>
                  <strong>{locale === "pl" ? "Przykład:" : "Example:"}</strong> {stage.example}
                </p>
                <strong>{locale === "pl" ? "Pomocne pytania:" : "Helpful questions:"}</strong>
                <ul className="article-compact-list">
                  {stage.questions.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.growTitle}</h2>
            <p>{t.growText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.summaryTitle}</h2>
            <p>{t.summaryText}</p>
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
                  <th>{locale === "pl" ? "Etap" : "Stage"}</th>
                  <th>{locale === "pl" ? "Co oznacza?" : "Meaning"}</th>
                  <th>{locale === "pl" ? "Cel" : "Purpose"}</th>
                </tr>
              </thead>
              <tbody>
                {t.summaryRows.map((row) => (
                  <tr key={row.stage}>
                    <td>{row.stage}</td>
                    <td>{row.meaning}</td>
                    <td>{row.purpose}</td>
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
