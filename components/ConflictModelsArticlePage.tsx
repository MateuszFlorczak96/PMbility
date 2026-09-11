type Locale = "pl" | "en";

type ConflictArticleCopy = {
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  backToBlog: string;
  category: string;
  title: string;
  date: string;
  lead: string;
  strategiesTitle: string;
  strategies: Array<{
    code: string;
    title: string;
    description: string;
    when: string[];
    pros: string;
    cons?: string;
  }>;
  comparisonTitle: string;
  comparison: Array<{ style: string; feature: string; result: string }>;
  chooseTitle: string;
  chooseItems: Array<{ title: string; text: string }>;
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, ConflictArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/conflict-models-in-project-management-6-strategies-according-to-pmi" },
    backToBlog: "Wróć do bloga",
    category: "Zarządzanie konfliktem",
    title: "Modele konfliktu w zarządzaniu projektami - 6 strategii wg PMI",
    date: "29 lipca 2025",
    lead:
      "W środowisku projektowym konflikty są nieuniknione. Mogą wynikać z różnic interesów, presji czasu, niejasnych ról albo napięć między działami. PMI wyróżnia sześć strategii, które pomagają reagować adekwatnie do sytuacji.",
    strategiesTitle: "6 strategii zarządzania konfliktem wg PMI",
    strategies: [
      {
        code: "01",
        title: "Konfrontacja / rozwiązanie problemu",
        description: "Bezpośrednie zmierzenie się z problemem i wspólne znalezienie rozwiązania satysfakcjonującego obie strony.",
        when: ["gdy konflikt dotyczy ważnych kwestii", "gdy strony są gotowe do współpracy"],
        pros: "Rozwiązuje źródło konfliktu i buduje zaufanie."
      },
      {
        code: "02",
        title: "Kompromis",
        description: "Obie strony rezygnują z części oczekiwań, aby osiągnąć akceptowalne porozumienie.",
        when: ["gdy czas jest ograniczony", "gdy strony mają podobną pozycję"],
        pros: "Daje szybkie, choć nieidealne rozwiązanie."
      },
      {
        code: "03",
        title: "Łagodzenie / godzenie",
        description: "Podkreślanie wspólnych punktów i pomniejszanie różnic. Jedna strona może świadomie ustąpić.",
        when: ["gdy konflikt nie jest kluczowy", "gdy zależy nam na dobrych relacjach"],
        pros: "Pomaga utrzymać harmonię w zespole.",
        cons: "Nie zawsze usuwa przyczynę sporu."
      },
      {
        code: "04",
        title: "Przymus",
        description: "Narzucenie rozwiązania przez jedną ze stron, często lidera, bez względu na sprzeciw drugiej strony.",
        when: ["w nagłych przypadkach", "gdy decyzja musi zostać podjęta natychmiast"],
        pros: "Zapewnia szybkość i skuteczność.",
        cons: "Może wywołać opór i pogorszyć relacje."
      },
      {
        code: "05",
        title: "Wycofanie / unikanie",
        description: "Odsunięcie się od konfliktu, jego odłożenie albo zignorowanie.",
        when: ["gdy konflikt jest błahy", "gdy potrzebna jest przerwa na uspokojenie emocji"],
        pros: "Może zapobiec eskalacji.",
        cons: "Problem pozostaje nierozwiązany."
      },
      {
        code: "06",
        title: "Współpraca",
        description: "Wspólne zaangażowanie interesariuszy w rozwiązanie konfliktu z myślą o długoterminowej współpracy.",
        when: ["w projektach międzyzespołowych", "gdy zależy nam na synergii i rozwoju"],
        pros: "Wspiera wspólne decyzje i trwałe rozwiązania."
      }
    ],
    comparisonTitle: "Porównanie strategii",
    comparison: [
      { style: "Konfrontacja", feature: "Otwarte rozwiązywanie problemu", result: "wygrana-wygrana" },
      { style: "Współpraca", feature: "Wspólna praca i zaangażowanie", result: "zwykle wygrana-wygrana" },
      { style: "Kompromis", feature: "Częściowe ustępstwa", result: "częściowa wygrana dla obu" },
      { style: "Łagodzenie", feature: "Ustępstwo dla dobra relacji", result: "często wygrana-przegrana" },
      { style: "Przymus", feature: "Narzucenie decyzji", result: "wygrana-przegrana" },
      { style: "Wycofanie", feature: "Brak działania lub odroczenie", result: "brak rozwiązania" }
    ],
    chooseTitle: "Kiedy którą strategię wybrać?",
    chooseItems: [
      { title: "Konfrontacja i współpraca", text: "Najlepsze dla ważnych, złożonych konfliktów." },
      { title: "Kompromis i łagodzenie", text: "Dobre przy presji czasu lub gdy kluczowe jest zachowanie relacji." },
      { title: "Przymus", text: "Skuteczny w kryzysie, ale obarczony ryzykiem oporu." },
      { title: "Wycofanie", text: "Czasem potrzebne jako rozwiązanie tymczasowe." }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Znajomość strategii zarządzania konfliktem jest kluczowa dla lidera projektu. Nie ma jednej idealnej metody. Skuteczność zależy od kontekstu, charakteru konfliktu i dojrzałości zespołu. Elastyczne dopasowanie stylu pozwala utrzymać równowagę między efektywnością działania a zdrową atmosferą pracy.",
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
    otherLocale: { label: "PL", href: "/pl/modele-konfliktu-w-zarzadzaniu-projektami-6-strategii-wg-pmi" },
    backToBlog: "Back to blog",
    category: "Conflict management",
    title: "Conflict models in project management - 6 strategies according to PMI",
    date: "July 29, 2025",
    lead:
      "Conflicts are unavoidable in project environments. They may come from competing interests, time pressure, unclear roles, or tension between departments. PMI describes six strategies that help project managers respond according to the situation.",
    strategiesTitle: "6 conflict management strategies according to PMI",
    strategies: [
      {
        code: "01",
        title: "Confronting / problem solving",
        description: "Facing the issue directly and working together to find a solution that satisfies both sides.",
        when: ["when the conflict concerns important issues", "when the parties are ready to cooperate"],
        pros: "Solves the root cause and builds trust."
      },
      {
        code: "02",
        title: "Compromising",
        description: "Both sides give up part of their expectations to reach an acceptable agreement.",
        when: ["when time is limited", "when the parties have similar power"],
        pros: "Provides a fast, though imperfect, solution."
      },
      {
        code: "03",
        title: "Smoothing / accommodating",
        description: "Emphasizing common ground and reducing visible differences. One side may deliberately concede.",
        when: ["when the conflict is not critical", "when preserving relationships matters"],
        pros: "Helps maintain harmony in the team.",
        cons: "May leave the root cause unresolved."
      },
      {
        code: "04",
        title: "Forcing / competing",
        description: "Imposing a solution by one side, often the leader, despite the other side's objections.",
        when: ["in urgent situations", "when a decision must be made immediately"],
        pros: "Fast and effective.",
        cons: "May create resistance and damage relationships."
      },
      {
        code: "05",
        title: "Avoiding / withdrawal",
        description: "Stepping away from the conflict, postponing it, or ignoring it temporarily.",
        when: ["when the conflict is minor", "when emotions need time to cool down"],
        pros: "Can prevent escalation.",
        cons: "The problem remains unresolved."
      },
      {
        code: "06",
        title: "Collaboration",
        description: "Engaging stakeholders together to solve the conflict with long-term cooperation in mind.",
        when: ["in cross-team projects", "when synergy and development matter"],
        pros: "Supports shared decisions and lasting solutions."
      }
    ],
    comparisonTitle: "Strategy comparison",
    comparison: [
      { style: "Confronting", feature: "Open problem solving", result: "win-win" },
      { style: "Collaboration", feature: "Joint work and engagement", result: "usually win-win" },
      { style: "Compromising", feature: "Partial concessions", result: "partial win for both" },
      { style: "Smoothing", feature: "Concession for the relationship", result: "often win-lose" },
      { style: "Forcing", feature: "Decision imposed", result: "win-lose" },
      { style: "Avoiding", feature: "No action or postponement", result: "no resolution" }
    ],
    chooseTitle: "When should each strategy be used?",
    chooseItems: [
      { title: "Confronting and collaboration", text: "Best for important, complex conflicts." },
      { title: "Compromising and smoothing", text: "Useful under time pressure or when relationships are important." },
      { title: "Forcing", text: "Effective in a crisis, but it carries the risk of resistance." },
      { title: "Avoiding", text: "Sometimes needed as a temporary solution." }
    ],
    summaryTitle: "Summary",
    summaryText:
      "Knowing conflict management strategies is essential for every project leader. There is no single perfect method. Effectiveness depends on context, the nature of the conflict, and team maturity. Flexible style selection helps maintain both delivery effectiveness and a healthy working atmosphere.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function ConflictModelsArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/conflict-models.png"
              alt={locale === "pl" ? "Grafika przedstawiająca strategie zarządzania konfliktem" : "Graphic showing conflict management strategies"}
            />
          </div>
        </header>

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
                    <strong>{locale === "pl" ? "Wady:" : "Cons:"}</strong> {strategy.cons}
                  </p>
                ) : null}
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.comparisonTitle}</h2>
            <div className="article-comparison-list">
              {t.comparison.map((item) => (
                <section key={item.style}>
                  <strong>{item.style}</strong>
                  <span>{item.feature}</span>
                  <em>{item.result}</em>
                </section>
              ))}
            </div>
          </div>
          <div className="article-summary-box">
            <h2>{t.chooseTitle}</h2>
            <ul className="article-compact-list">
              {t.chooseItems.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong> - {item.text}
                </li>
              ))}
            </ul>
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
