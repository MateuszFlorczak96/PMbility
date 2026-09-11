type Locale = "pl" | "en";

type Stage = {
  number: string;
  title: string;
  question: string;
  description: string;
  goal: string;
};

type DrexlerSibbetArticleCopy = {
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
  stages: Stage[];
  benefitsTitle: string;
  benefits: string[];
  useTitle: string;
  useText: string;
  tableTitle: string;
  summaryRows: Array<{ stage: string; focus: string; purpose: string }>;
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, DrexlerSibbetArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/drexler-sibbet-team-performance-model-7-steps-to-a-high-performing-team" },
    backToBlog: "Wróć do bloga",
    category: "Rozwój zespołu",
    title: "Model Drexler/Sibbet Team Performance - 7 kroków do wydajnego zespołu",
    date: "21 sierpnia 2025",
    lead:
      "Model Drexler/Sibbet Team Performance pomaga zespołom świadomie przechodzić przez kolejne etapy rozwoju: od poznania się i zbudowania zaufania po wysoką wydajność, ocenę oraz odnowienie energii do dalszej pracy.",
    introTitle: "Czym jest model Drexler/Sibbet?",
    introText:
      "Model opracowany przez Allana Drexlera i Davida Sibbeta opisuje naturalną drogę zespołu od orientacji i ustalenia wspólnego sensu działania do efektywnej współpracy oraz ciągłego doskonalenia. Pokazuje, że wysoka skuteczność nie pojawia się przypadkiem - wymaga świadomego prowadzenia zespołu na każdym etapie.",
    stagesTitle: "7 etapów modelu Drexler/Sibbet",
    stages: [
      {
        number: "1",
        title: "Orientacja",
        question: "Kim jesteśmy i po co tu jesteśmy?",
        description:
          "Członkowie zespołu poznają się, definiują swoją tożsamość, misję i podstawowe zasady współpracy.",
        goal: "Poczucie przynależności oraz wspólny kierunek działania."
      },
      {
        number: "2",
        title: "Zaufanie",
        question: "Czy możemy na sobie polegać?",
        description:
          "Zespół buduje otwartą komunikację, szczerość, wsparcie i gotowość do dzielenia się pomysłami.",
        goal: "Bezpieczne środowisko pracy zespołowej."
      },
      {
        number: "3",
        title: "Wyjaśnienie celów",
        question: "Co mamy osiągnąć?",
        description:
          "Uczestnicy doprecyzowują cele, role i priorytety, aby ograniczyć niejasności oraz rozproszenie energii.",
        goal: "Skupienie zespołu na wspólnych, zrozumiałych celach."
      },
      {
        number: "4",
        title: "Zaangażowanie",
        question: "Czy każdy jest na pokładzie?",
        description:
          "Członkowie zespołu akceptują plan, deklarują odpowiedzialność i są gotowi do aktywnego działania.",
        goal: "Mobilizacja, udział i odpowiedzialność za wspólny rezultat."
      },
      {
        number: "5",
        title: "Wysoka wydajność",
        question: "Jak działamy jako zgrany mechanizm?",
        description:
          "Pojawia się synergia, sprawniejsze decyzje, elastyczność, kreatywność i koncentracja na jakości wykonania.",
        goal: "Maksymalizacja efektywności oraz ponadprzeciętne rezultaty."
      },
      {
        number: "6",
        title: "Ocenianie",
        question: "Czy idziemy w dobrym kierunku?",
        description:
          "Zespół regularnie ocenia postępy, wyciąga wnioski i dostosowuje sposób działania do sytuacji.",
        goal: "Ciągłe doskonalenie i uczenie się na podstawie doświadczeń."
      },
      {
        number: "7",
        title: "Odnawianie",
        question: "Co dalej?",
        description:
          "Na końcu cyklu zespół odnawia zaangażowanie, adaptuje strategię, zamyka projekt albo przygotowuje się do kolejnej inicjatywy.",
        goal: "Utrzymanie motywacji i gotowość na nowe wyzwania."
      }
    ],
    benefitsTitle: "Co daje praca z tym modelem?",
    benefits: [
      "Pomaga lepiej zarządzać współpracą i komunikacją.",
      "Ułatwia budowanie trwałego zaufania w zespole.",
      "Zwiększa zaangażowanie oraz odpowiedzialność za rezultaty.",
      "Wspiera regularną ocenę, adaptację i rozwój zespołu."
    ],
    useTitle: "Kiedy warto go używać?",
    useText:
      "Model jest przydatny przy tworzeniu nowych zespołów, zmianach organizacyjnych, uruchamianiu projektów oraz pracy z grupami, które mają kompetencje, ale nie osiągają jeszcze pełnej sprawności. Działa w różnych branżach i skalach, bo porządkuje rozmowę o potrzebach zespołu, a nie narzuca jednego stylu zarządzania.",
    tableTitle: "Model w pigułce",
    summaryRows: [
      { stage: "Orientacja", focus: "Tożsamość i sens", purpose: "Zespół wie, kim jest i dlaczego działa razem." },
      { stage: "Zaufanie", focus: "Relacje i bezpieczeństwo", purpose: "Ludzie mogą mówić otwarcie i wspierać się w pracy." },
      { stage: "Cele", focus: "Priorytety i role", purpose: "Wysiłek zespołu jest skierowany na wspólny rezultat." },
      { stage: "Zaangażowanie", focus: "Decyzja i odpowiedzialność", purpose: "Każdy rozumie swój wkład i bierze udział w działaniu." },
      { stage: "Wydajność", focus: "Synergia i wykonanie", purpose: "Zespół pracuje sprawnie, elastycznie i skutecznie." },
      { stage: "Ocenianie", focus: "Refleksja i korekty", purpose: "Postępy są mierzone, a sposób pracy doskonalony." },
      { stage: "Odnawianie", focus: "Motywacja i dalszy kierunek", purpose: "Zespół zamyka cykl i przygotowuje się do kolejnych wyzwań." }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Drexler/Sibbet Team Performance to praktyczna mapa rozwoju zespołu. Pomaga liderom rozpoznać, czego grupa potrzebuje na danym etapie, i świadomie prowadzić ją w stronę wysokiej efektywności.",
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
    otherLocale: { label: "PL", href: "/pl/model-drexler-sibbet-team-performance-7-krokow-do-wydajnego-zespolu" },
    backToBlog: "Back to blog",
    category: "Team development",
    title: "Drexler/Sibbet Team Performance Model - 7 steps to a high-performing team",
    date: "August 21, 2025",
    lead:
      "The Drexler/Sibbet Team Performance Model helps teams move consciously through development stages: from orientation and trust building to high performance, evaluation, and renewed energy for future work.",
    introTitle: "What is the Drexler/Sibbet model?",
    introText:
      "Developed by Allan Drexler and David Sibbet, the model describes the natural path a team follows from orientation and shared purpose to effective collaboration and continuous renewal. It shows that high performance does not happen by accident - it requires conscious leadership at every stage.",
    stagesTitle: "7 stages of the Drexler/Sibbet model",
    stages: [
      {
        number: "1",
        title: "Orientation",
        question: "Who are we and why are we here?",
        description:
          "Team members get to know one another and define their identity, mission, and basic working agreements.",
        goal: "A sense of belonging and a shared direction."
      },
      {
        number: "2",
        title: "Trust building",
        question: "Can we rely on one another?",
        description:
          "The team develops open communication, honesty, support, and willingness to share ideas.",
        goal: "A safe environment for teamwork."
      },
      {
        number: "3",
        title: "Goal clarification",
        question: "What do we need to achieve?",
        description:
          "Members clarify goals, roles, and priorities to reduce ambiguity and fragmented effort.",
        goal: "Team energy focused on common, clear goals."
      },
      {
        number: "4",
        title: "Commitment",
        question: "Is everyone on board?",
        description:
          "Team members accept the plan, declare ownership, and become ready for active work.",
        goal: "Mobilization, participation, and responsibility for the shared result."
      },
      {
        number: "5",
        title: "High performance",
        question: "How do we work as a coordinated system?",
        description:
          "Synergy appears through better decisions, execution, flexibility, creativity, and attention to quality.",
        goal: "Maximum effectiveness and above-average results."
      },
      {
        number: "6",
        title: "Evaluation",
        question: "Are we moving in the right direction?",
        description:
          "The team regularly evaluates progress, learns from experience, and adapts its way of working.",
        goal: "Continuous improvement and learning."
      },
      {
        number: "7",
        title: "Renewal",
        question: "What comes next?",
        description:
          "At the end of the cycle, the team renews commitment, adapts strategy, closes the project, or prepares for a new initiative.",
        goal: "Motivation and readiness for new challenges."
      }
    ],
    benefitsTitle: "What does the model help with?",
    benefits: [
      "It improves collaboration and communication management.",
      "It helps build lasting trust within the team.",
      "It increases engagement and ownership of results.",
      "It supports regular evaluation, adaptation, and team development."
    ],
    useTitle: "When should you use it?",
    useText:
      "The model is useful when forming new teams, navigating organizational change, starting projects, or working with groups that have skills but have not yet reached full effectiveness. It works across industries and team sizes because it structures the conversation about team needs instead of forcing one management style.",
    tableTitle: "The model at a glance",
    summaryRows: [
      { stage: "Orientation", focus: "Identity and purpose", purpose: "The team knows who it is and why it works together." },
      { stage: "Trust", focus: "Relationships and safety", purpose: "People can speak openly and support one another." },
      { stage: "Goals", focus: "Priorities and roles", purpose: "The team's effort is aimed at a shared result." },
      { stage: "Commitment", focus: "Decision and ownership", purpose: "Everyone understands their contribution and participates." },
      { stage: "Performance", focus: "Synergy and execution", purpose: "The team works efficiently, flexibly, and effectively." },
      { stage: "Evaluation", focus: "Reflection and adjustment", purpose: "Progress is measured and the way of working improves." },
      { stage: "Renewal", focus: "Motivation and next direction", purpose: "The team closes the cycle and prepares for new challenges." }
    ],
    summaryTitle: "Summary",
    summaryText:
      "Drexler/Sibbet Team Performance is a practical map of team development. It helps leaders recognize what a group needs at a given stage and guide it consciously toward high effectiveness.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function DrexlerSibbetArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/team-performance.png"
              alt={
                locale === "pl"
                  ? "Grafika przedstawiająca rozwój wydajnego zespołu"
                  : "Graphic showing the development of a high-performing team"
              }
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
              <section className="formula-card" key={stage.number}>
                <span>{stage.number}</span>
                <h3>{stage.title}</h3>
                <strong>{stage.question}</strong>
                <p>{stage.description}</p>
                <p>
                  <strong>{locale === "pl" ? "Cel:" : "Goal:"}</strong> {stage.goal}
                </p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.useTitle}</h2>
            <p>{t.useText}</p>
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
                  <th>{locale === "pl" ? "Fokus" : "Focus"}</th>
                  <th>{locale === "pl" ? "Po co?" : "Purpose"}</th>
                </tr>
              </thead>
              <tbody>
                {t.summaryRows.map((row) => (
                  <tr key={row.stage}>
                    <td>{row.stage}</td>
                    <td>{row.focus}</td>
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
