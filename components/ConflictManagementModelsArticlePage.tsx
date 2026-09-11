type Locale = "pl" | "en";

type ConflictStrategy = {
  code: string;
  title: string;
  description: string;
  when: string[];
  pros: string;
  cons?: string;
};

type ConflictManagementModelsCopy = {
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
  strategiesTitle: string;
  strategies: ConflictStrategy[];
  comparisonTitle: string;
  importanceTitle: string;
  importance: string[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, ConflictManagementModelsCopy> = {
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
    otherLocale: { label: "EN", href: "/en/conflict-management-models" },
    backToBlog: "Wróć do bloga",
    category: "Zarządzanie konfliktem",
    title: "Modele zarządzania konfliktem",
    date: "18 września 2025",
    lead:
      "Konflikt w projekcie nie musi oznaczać kryzysu. Dobrze dobrana strategia pomaga ochronić relacje, jakość decyzji i tempo pracy zespołu.",
    introTitle: "6 strategii rozwiązywania konfliktów wg PMI",
    introText:
      "Model konfliktu oparty na wytycznych PMBOK® opisuje sześć głównych strategii rozwiązywania konfliktów. Każda z nich sprawdza się w innym kontekście projektowym i zespołowym. Umiejętność ich rozróżnienia pomaga kierownikowi projektu dobrać reakcję do wagi sprawy, czasu, relacji i poziomu zaangażowania stron.",
    strategiesTitle: "Strategie zarządzania konfliktem",
    strategies: [
      {
        code: "01",
        title: "Konfrontacja / rozwiązanie problemu",
        description:
          "Otwarte podejście do konfliktu, które dąży do znalezienia wspólnego, najlepszego rozwiązania typu win-win.",
        when: ["gdy zależy nam na trwałym rozwiązaniu", "gdy obie strony chcą współpracować"],
        pros: "Buduje zaufanie i pomaga usuwać przyczyny konfliktu."
      },
      {
        code: "02",
        title: "Kompromis",
        description:
          "Obie strony rezygnują z części swoich postulatów, aby osiągnąć akceptowalny rezultat.",
        when: ["gdy czas jest ograniczony", "gdy siły stron są zrównoważone"],
        pros: "Daje szybkie rozwiązanie, choć nie zawsze optymalne."
      },
      {
        code: "03",
        title: "Łagodzenie / godzenie",
        description: "Minimalizowanie różnic i podkreślanie punktów wspólnych.",
        when: ["gdy konflikt nie dotyczy kluczowych kwestii", "gdy relacje są ważniejsze niż sama sprawa"],
        pros: "Pomaga utrzymać dobrą atmosferę.",
        cons: "Może nie rozwiązywać rzeczywistego problemu."
      },
      {
        code: "04",
        title: "Przymus",
        description: "Jedna strona narzuca swoją wolę. To typowe podejście wygrany-przegrany.",
        when: ["w sytuacjach awaryjnych lub kryzysowych", "gdy lider musi szybko podjąć decyzję"],
        pros: "Zapewnia szybkość i zdecydowanie.",
        cons: "Może pogorszyć relacje i zwiększyć opór."
      },
      {
        code: "05",
        title: "Wycofanie / unikanie",
        description: "Unikanie konfliktu przez fizyczne lub emocjonalne wycofanie się.",
        when: ["gdy konflikt jest błahy", "gdy potrzebny jest czas na przemyślenie sytuacji"],
        pros: "Może zatrzymać eskalację.",
        cons: "Problem często wraca, jeśli nie zostanie później omówiony."
      },
      {
        code: "06",
        title: "Współpraca",
        description: "Szersze zaangażowanie wszystkich stron w proces decyzyjny.",
        when: ["w projektach międzyzespołowych", "gdy ważne są relacje i wspólne innowacje"],
        pros: "Buduje synergię, wspólną odpowiedzialność i lepsze rozwiązania."
      }
    ],
    comparisonTitle: "Szybkie porównanie strategii",
    importanceTitle: "Dlaczego to ważne?",
    importance: [
      "zmniejsza napięcia w zespole",
      "podnosi jakość współpracy",
      "zwiększa szanse na sukces projektu"
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Nie istnieje jedna strategia dobra dla każdego konfliktu. Skuteczny kierownik projektu rozpoznaje sytuację, dobiera styl reakcji i pilnuje, aby rozwiązanie problemu nie niszczyło relacji potrzebnych do dalszej pracy.",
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
    otherLocale: { label: "PL", href: "/pl/modele-zarzadzania-konfliktem" },
    backToBlog: "Back to blog",
    category: "Conflict management",
    title: "Conflict Management Models",
    date: "September 18, 2025",
    lead:
      "Conflict in a project does not have to become a crisis. The right strategy protects relationships, decision quality, and the team's pace of work.",
    introTitle: "6 conflict resolution strategies according to PMI",
    introText:
      "The conflict model based on PMBOK® guidance describes six main strategies for resolving conflicts. Each works in a different project and team context. Understanding the differences helps a project manager match the response to the issue's importance, time pressure, relationships, and stakeholder commitment.",
    strategiesTitle: "Conflict management strategies",
    strategies: [
      {
        code: "01",
        title: "Confronting / problem solving",
        description:
          "An open approach to conflict that aims to find the best shared win-win solution.",
        when: ["when a durable solution matters", "when both sides are willing to cooperate"],
        pros: "Builds trust and helps remove the root causes of conflict."
      },
      {
        code: "02",
        title: "Compromising",
        description:
          "Both sides give up part of their demands to reach an acceptable result.",
        when: ["when time is limited", "when both sides have similar power"],
        pros: "Creates a quick solution, although not always the optimal one."
      },
      {
        code: "03",
        title: "Smoothing / accommodating",
        description: "Minimizing differences and emphasizing common ground.",
        when: ["when the issue is not critical", "when relationships matter more than the specific topic"],
        pros: "Helps maintain a good atmosphere.",
        cons: "May leave the real problem unresolved."
      },
      {
        code: "04",
        title: "Forcing / competing",
        description: "One side imposes its will. This is a typical win-lose approach.",
        when: ["in urgent or crisis situations", "when the leader must make a fast decision"],
        pros: "Provides speed and decisiveness.",
        cons: "May damage relationships and increase resistance."
      },
      {
        code: "05",
        title: "Avoiding / withdrawal",
        description: "Avoiding the conflict through physical or emotional withdrawal.",
        when: ["when the conflict is minor", "when time is needed to think through the situation"],
        pros: "Can prevent escalation.",
        cons: "The problem often returns if it is not discussed later."
      },
      {
        code: "06",
        title: "Collaboration",
        description: "Broad involvement of all parties in the decision-making process.",
        when: ["in cross-team projects", "when relationships and shared innovation matter"],
        pros: "Builds synergy, shared ownership, and better solutions."
      }
    ],
    comparisonTitle: "Quick strategy comparison",
    importanceTitle: "Why does it matter?",
    importance: [
      "reduces tension in the team",
      "improves collaboration quality",
      "increases the chance of project success"
    ],
    summaryTitle: "Summary",
    summaryText:
      "There is no single strategy that fits every conflict. An effective project manager reads the situation, chooses the response style, and makes sure that solving the problem does not damage the relationships needed for further work.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function ConflictManagementModelsArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/conflict-management-models.png"
              alt={locale === "pl" ? "Grafika przedstawiająca modele zarządzania konfliktem" : "Graphic showing conflict management models"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.importanceTitle}</h2>
            <ul className="article-compact-list">
              {t.importance.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.strategiesTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.strategies.map((strategy) => (
              <section className="formula-card" key={strategy.code}>
                <span>{strategy.code}</span>
                <h3>{strategy.title}</h3>
                <p>{strategy.description}</p>
                <strong>{locale === "pl" ? "Kiedy stosować:" : "When to use:"}</strong>
                <ul className="article-compact-list">
                  {strategy.when.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>
                  <strong>{locale === "pl" ? "Zalety:" : "Pros:"}</strong> {strategy.pros}
                </p>
                {strategy.cons ? (
                  <p>
                    <strong>{locale === "pl" ? "Ryzyko:" : "Risk:"}</strong> {strategy.cons}
                  </p>
                ) : null}
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.comparisonTitle}</h2>
          </div>
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  <th>{locale === "pl" ? "Strategia" : "Strategy"}</th>
                  <th>{locale === "pl" ? "Najlepszy kontekst" : "Best context"}</th>
                  <th>{locale === "pl" ? "Główna korzyść" : "Main benefit"}</th>
                  <th>{locale === "pl" ? "Uwaga" : "Note"}</th>
                </tr>
              </thead>
              <tbody>
                {t.strategies.map((strategy) => (
                  <tr key={strategy.code}>
                    <td>{strategy.title}</td>
                    <td>{strategy.when.join("; ")}</td>
                    <td>{strategy.pros}</td>
                    <td>{strategy.cons ?? (locale === "pl" ? "Warto stosować świadomie." : "Use consciously.")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="article-section">
          <div className="article-summary-box wide">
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
