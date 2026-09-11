type Locale = "pl" | "en";

type WbsArticleCopy = {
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
  introPointsTitle: string;
  introPoints: string[];
  featuresTitle: string;
  features: Array<{ title: string; text: string }>;
  numberingTitle: string;
  numberingText: string;
  numberingItems: string[];
  exampleTitle: string;
  exampleItems: string[];
  benefitsTitle: string;
  benefits: Array<{ title: string; text: string }>;
  summaryTitle: string;
  summaryText: string;
  summaryPointsTitle: string;
  summaryPoints: string[];
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, WbsArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/work-breakdown-structure-wbs-how-to-organize-a-project-effectively" },
    backToBlog: "Wróć do bloga",
    category: "Work Breakdown Structure",
    title: "Work Breakdown Structure (WBS) - jak skutecznie uporządkować projekt?",
    date: "13 lipca 2025",
    lead:
      "Zarządzanie złożonym projektem to nie lada wyzwanie. Work Breakdown Structure, czyli struktura podziału pracy, pomaga zapanować nad zakresem i kontrolą działań krok po kroku.",
    introTitle: "Czym jest WBS?",
    introText:
      "WBS to hierarchiczna struktura, która dzieli cały projekt na mniejsze elementy zwane pakietami roboczymi. Każdy element reprezentuje fragment zakresu prac niezbędnych do ukończenia projektu.",
    introPointsTitle: "Dzięki temu możliwe jest:",
    introPoints: [
      "lepsze zrozumienie całości projektu",
      "precyzyjne przypisanie odpowiedzialności",
      "łatwiejsze planowanie czasu i kosztów",
      "skuteczniejsze monitorowanie postępów"
    ],
    featuresTitle: "Główne cechy WBS",
    features: [
      {
        title: "Hierarchiczna struktura",
        text: "Projekt dzielony jest na poziomy, gdzie każdy kolejny poziom zawiera bardziej szczegółowe elementy."
      },
      {
        title: "Skupienie na dostarczalnych rezultatach",
        text: "Każdy element WBS powinien być powiązany z konkretnym efektem lub wynikiem, a nie tylko czynnością."
      },
      {
        title: "Podział na poziomy",
        text: "Poziom 1 oznacza cały projekt, poziom 2 główne komponenty, a poziom 3 i niższe bardziej szczegółowe zadania."
      },
      {
        title: "WBS Dictionary",
        text: "Słownik projektu opisuje każdy pakiet roboczy: zakres prac, właściciela, wymagania, założenia, ograniczenia i zależności."
      }
    ],
    numberingTitle: "Numeracja w WBS - jak to działa?",
    numberingText:
      "Numeracja to prosty, ale bardzo skuteczny mechanizm organizacyjny. Pozwala jednoznacznie identyfikować elementy struktury i ich relacje.",
    numberingItems: [
      "1 - główny cel projektu",
      "1.1 - podcel lub główny komponent",
      "1.1.1 - konkretne zadanie w ramach komponentu",
      "1.1.2, 1.2, 1.2.1 - kolejne elementy tej samej hierarchii"
    ],
    exampleTitle: "Przykład WBS z numeracją",
    exampleItems: [
      "1. Tworzenie aplikacji mobilnej",
      "1.1 Projektowanie UI/UX",
      "1.1.1 Opracowanie makiet",
      "1.1.2 Dobór kolorystyki i czcionek",
      "1.2 Programowanie",
      "1.2.1 Backend: API i bazy danych",
      "1.2.2 Frontend: ekrany i interakcje",
      "1.3 Testowanie i wdrożenie",
      "1.3.1 Testy funkcjonalne",
      "1.3.2 Publikacja aplikacji"
    ],
    benefitsTitle: "Dlaczego WBS i jego numeracja są tak ważne?",
    benefits: [
      { title: "Porządek i przejrzystość", text: "Złożony projekt można zrozumieć na pierwszy rzut oka." },
      { title: "Łatwa komunikacja", text: "Zamiast opisywać zadanie z pamięci, wystarczy wskazać numer, na przykład 1.2.1." },
      { title: "Śledzenie postępów", text: "Można dokładnie monitorować, które fragmenty projektu są ukończone, a które jeszcze nie." },
      { title: "Przydział odpowiedzialności", text: "Każdy pakiet roboczy może mieć przypisaną konkretną osobę lub zespół." }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "WBS to fundament zarządzania zakresem projektu. Dzięki hierarchicznej strukturze i numeracji nawet skomplikowane przedsięwzięcia stają się logicznie uporządkowane i możliwe do realizacji.",
    summaryPointsTitle: "Dobre WBS:",
    summaryPoints: [
      "ułatwia planowanie i raportowanie",
      "wspiera kontrolę budżetu i harmonogramu",
      "zapewnia czytelność dla całego zespołu projektowego"
    ],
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
    otherLocale: { label: "PL", href: "/pl/work-breakdown-structure-wbs-jak-skutecznie-uporzadkowac-projekt" },
    backToBlog: "Back to blog",
    category: "Work Breakdown Structure",
    title: "Work Breakdown Structure (WBS) - how to organize a project effectively",
    date: "July 13, 2025",
    lead:
      "Managing a complex project is a serious challenge. Work Breakdown Structure helps control scope and organize project work step by step.",
    introTitle: "What is WBS?",
    introText:
      "WBS is a hierarchical structure that breaks the whole project into smaller elements called work packages. Each element represents a part of the scope required to complete the project.",
    introPointsTitle: "It makes it possible to:",
    introPoints: [
      "understand the entire project more clearly",
      "assign responsibility precisely",
      "plan time and costs more easily",
      "monitor progress more effectively"
    ],
    featuresTitle: "Main features of WBS",
    features: [
      {
        title: "Hierarchical structure",
        text: "The project is divided into levels, where each next level contains more detailed elements."
      },
      {
        title: "Focus on deliverables",
        text: "Each WBS element should be connected to a concrete output or result, not only to an activity."
      },
      {
        title: "Breakdown into levels",
        text: "Level 1 is the whole project, level 2 covers major components, and level 3 and below describe more detailed tasks."
      },
      {
        title: "WBS Dictionary",
        text: "The project dictionary describes each work package: scope, owner, requirements, assumptions, constraints, and dependencies."
      }
    ],
    numberingTitle: "WBS numbering - how does it work?",
    numberingText:
      "Numbering is a simple but powerful organizational mechanism. It clearly identifies structure elements and the relationships between them.",
    numberingItems: [
      "1 - main project goal",
      "1.1 - sub-goal or major component",
      "1.1.1 - specific task within a component",
      "1.1.2, 1.2, 1.2.1 - next elements in the same hierarchy"
    ],
    exampleTitle: "WBS numbering example",
    exampleItems: [
      "1. Mobile application development",
      "1.1 UI/UX design",
      "1.1.1 Wireframe preparation",
      "1.1.2 Color and typography selection",
      "1.2 Development",
      "1.2.1 Backend: API and databases",
      "1.2.2 Frontend: screens and interactions",
      "1.3 Testing and deployment",
      "1.3.1 Functional tests",
      "1.3.2 Application release"
    ],
    benefitsTitle: "Why are WBS and its numbering important?",
    benefits: [
      { title: "Order and clarity", text: "A complex project can be understood at a glance." },
      { title: "Easy communication", text: "Instead of describing a task from memory, the team can point to a number such as 1.2.1." },
      { title: "Progress tracking", text: "You can monitor exactly which parts of the project are completed and which are still open." },
      { title: "Responsibility assignment", text: "Each work package can be assigned to a specific person or team." }
    ],
    summaryTitle: "Summary",
    summaryText:
      "WBS is the foundation of project scope management. With a clear hierarchy and numbering, even complex initiatives become logically organized and easier to deliver.",
    summaryPointsTitle: "A good WBS:",
    summaryPoints: [
      "supports planning and reporting",
      "helps control budget and schedule",
      "keeps the project clear for the whole team"
    ],
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function WbsArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/wbs.png"
              alt={locale === "pl" ? "Grafika przedstawiająca strukturę podziału pracy WBS" : "Graphic showing a Work Breakdown Structure"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.introPointsTitle}</h2>
            <ul className="article-compact-list">
              {t.introPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.featuresTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.features.map((feature) => (
              <section className="formula-card" key={feature.title}>
                <span>WBS</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.numberingTitle}</h2>
            <p>{t.numberingText}</p>
            <ul className="plain-list">
              {t.numberingItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="article-summary-box">
            <h2>{t.exampleTitle}</h2>
            <ol className="article-compact-list">
              {t.exampleItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.benefitsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.benefits.map((benefit) => (
              <section className="formula-card" key={benefit.title}>
                <span>OK</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="article-summary-box wide">
            <h2>{t.summaryTitle}</h2>
            <p>{t.summaryText}</p>
            <strong>{t.summaryPointsTitle}</strong>
            <ul className="article-compact-list">
              {t.summaryPoints.map((point) => (
                <li key={point}>{point}</li>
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
