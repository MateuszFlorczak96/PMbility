type Locale = "pl" | "en";

type AdrMethod = {
  name: string;
  description: string;
  use: string;
  character: string;
};

type AdrFeature = {
  name: string;
  description: string;
};

type AdrComparison = {
  method: string;
  thirdParty: string;
  bindingDecision: string;
  situation: string;
};

type AdrArticleCopy = {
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
  featuresTitle: string;
  features: AdrFeature[];
  methodsTitle: string;
  methodsLead: string;
  methods: AdrMethod[];
  useTitle: string;
  useLead: string;
  useItems: string[];
  exampleTitle: string;
  exampleText: string;
  comparisonTitle: string;
  comparison: AdrComparison[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, AdrArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/alternative-dispute-resolution-adr-in-projects" },
    backToBlog: "Wróć do bloga",
    category: "Zarządzanie konfliktem",
    title: "Alternatywne rozwiązywanie sporów (ADR) w projektach",
    date: "03 października 2025",
    lead:
      "ADR pomaga rozwiązywać konflikty projektowe szybciej, poufniej i często taniej niż formalne postępowania sądowe.",
    introTitle: "Czym jest ADR?",
    introText:
      "Alternatywne rozwiązywanie sporów (ADR - Alternative Dispute Resolution) to zestaw metod pozwalających rozwiązywać konflikty bez potrzeby angażowania tradycyjnego postępowania sądowego. W projektach ADR ma szczególne znaczenie, bo ogranicza ryzyko kosztownych eskalacji, które mogą uderzyć w harmonogram, relacje, zakres i budżet.",
    featuresTitle: "Kluczowe cechy ADR",
    features: [
      { name: "Dobrowolność", description: "Strony samodzielnie decydują o użyciu ADR i zakresie rozmów." },
      { name: "Neutralność", description: "Spór może być prowadzony z udziałem bezstronnej osoby trzeciej." },
      { name: "Poufność", description: "Treść negocjacji, mediacji lub arbitrażu nie jest publiczna." },
      { name: "Elastyczność", description: "Metodę można dopasować do typu konfliktu, kontraktu i relacji między stronami." },
      { name: "Efektywność", description: "Rozwiązania są zwykle szybsze i tańsze niż długa ścieżka sądowa." }
    ],
    methodsTitle: "Główne metody ADR",
    methodsLead: "Dobór metody zależy od skali sporu, potrzeby formalności i tego, czy strony chcą zachować pełną kontrolę nad decyzją.",
    methods: [
      {
        name: "Mediacja",
        description:
          "Mediator wspiera komunikację między stronami i ułatwia wypracowanie porozumienia, ale nie narzuca rozwiązania.",
        use: "Spory interpersonalne, zespołowe, dotyczące harmonogramu lub zakresu.",
        character: "Mniej konfrontacyjna i bardzo przydatna, gdy ważne jest utrzymanie relacji."
      },
      {
        name: "Arbitraż",
        description: "Arbiter podejmuje wiążącą decyzję po wysłuchaniu obu stron.",
        use: "Kontrakty międzynarodowe, spory między firmami i sytuacje wymagające formalnego rozstrzygnięcia.",
        character: "Bardziej formalny niż mediacja, ale zwykle szybszy niż sąd."
      },
      {
        name: "Negocjacje",
        description: "Strony samodzielnie dochodzą do porozumienia, bez udziału osób trzecich.",
        use: "Wczesna faza sporu, drobne rozbieżności lub szybkie ustalenia operacyjne.",
        character: "Najprostsza forma ADR, z niskimi kosztami i pełną kontrolą nad wynikiem."
      },
      {
        name: "Koncyliacja",
        description: "Koncyliator może zaproponować rozwiązanie, ale strony same decydują, czy je zaakceptują.",
        use: "Spory prawne lub mieszane, w których potrzebne jest wsparcie doradcze.",
        character: "Zbliżona do mediacji, ale z wyraźniejszym elementem rekomendacji."
      }
    ],
    useTitle: "Zastosowanie ADR w zarządzaniu projektami",
    useLead: "ADR sprawdza się wtedy, gdy eskalacja prawna byłaby zbyt wolna, kosztowna albo niszcząca dla współpracy.",
    useItems: [
      "spory wykonawczo-inwestorskie",
      "niezgodności co do zakresu lub jakości pracy",
      "opóźnienia w harmonogramie i odpowiedzialność za ich skutki",
      "różnice interpretacyjne w umowach i zapisach kontraktowych"
    ],
    exampleTitle: "Przykład klauzuli",
    exampleText:
      "W kontrakcie można zapisać, że w przypadku sporu strony najpierw podejmą próbę mediacji, zanim skierują sprawę do sądu. Taki zapis tworzy jasną ścieżkę eskalacji i daje projektowi szansę na spokojniejsze rozwiązanie konfliktu.",
    comparisonTitle: "Porównanie metod ADR",
    comparison: [
      { method: "Mediacja", thirdParty: "Mediator", bindingDecision: "Nie", situation: "Spory miękkie i komunikacyjne" },
      { method: "Arbitraż", thirdParty: "Arbiter", bindingDecision: "Tak", situation: "Spory formalne i prawne" },
      { method: "Negocjacje", thirdParty: "Brak", bindingDecision: "Nie", situation: "Proste konflikty" },
      { method: "Koncyliacja", thirdParty: "Koncyliator", bindingDecision: "Nie, rekomendacja", situation: "Sytuacje mieszane" }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "ADR daje kierownikowi projektu i stronom konfliktu dodatkową przestrzeń do porozumienia zanim spór pochłonie czas, energię i budżet. Najczęściej warto zaczynać od prostszych metod, takich jak negocjacje lub mediacja, a po bardziej formalne narzędzia sięgać wtedy, gdy wymaga tego kontrakt albo skala konfliktu.",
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
    otherLocale: { label: "PL", href: "/pl/alternatywne-rozwiazywanie-sporow-adr-w-projektach" },
    backToBlog: "Back to blog",
    category: "Conflict management",
    title: "Alternative dispute resolution (ADR) in projects",
    date: "October 3, 2025",
    lead:
      "ADR helps project teams resolve disputes faster, more confidentially, and often more cheaply than formal court proceedings.",
    introTitle: "What is ADR?",
    introText:
      "Alternative dispute resolution (ADR) is a set of methods for resolving conflicts without relying on traditional court proceedings. In projects, ADR is especially valuable because it reduces the risk of costly escalations that can damage the schedule, relationships, scope, and budget.",
    featuresTitle: "Key ADR features",
    features: [
      { name: "Voluntary use", description: "The parties decide whether and how to use ADR." },
      { name: "Neutrality", description: "The dispute may be supported by an impartial third party." },
      { name: "Confidentiality", description: "Negotiation, mediation, or arbitration content is not public." },
      { name: "Flexibility", description: "The method can be adapted to the conflict type, contract, and relationship." },
      { name: "Efficiency", description: "ADR is usually faster and less expensive than a long court path." }
    ],
    methodsTitle: "Main ADR methods",
    methodsLead: "The method should match dispute scale, desired formality, and whether the parties want to keep control over the outcome.",
    methods: [
      {
        name: "Mediation",
        description:
          "A mediator supports communication between the parties and helps them reach agreement, but does not impose a solution.",
        use: "Interpersonal, team, schedule, or scope-related disputes.",
        character: "Less confrontational and useful when preserving relationships matters."
      },
      {
        name: "Arbitration",
        description: "An arbitrator makes a binding decision after hearing both sides.",
        use: "International contracts, business-to-business disputes, and situations requiring a formal decision.",
        character: "More formal than mediation, but usually faster than court proceedings."
      },
      {
        name: "Negotiation",
        description: "The parties reach agreement directly, without a third party.",
        use: "Early dispute stages, minor differences, or quick operational agreements.",
        character: "The simplest ADR form, with low cost and full control over the outcome."
      },
      {
        name: "Conciliation",
        description: "A conciliator may propose a solution, but the parties decide whether to accept it.",
        use: "Legal or mixed disputes where advisory support is useful.",
        character: "Similar to mediation, but with a stronger recommendation element."
      }
    ],
    useTitle: "ADR in project management",
    useLead: "ADR is useful when legal escalation would be too slow, expensive, or harmful to collaboration.",
    useItems: [
      "contractor-investor disputes",
      "disagreements about scope or work quality",
      "schedule delays and responsibility for their consequences",
      "different interpretations of contracts and contractual clauses"
    ],
    exampleTitle: "Example clause",
    exampleText:
      "A contract may state that, in case of a dispute, the parties first attempt mediation before taking the case to court. This creates a clear escalation path and gives the project a calmer chance to resolve the conflict.",
    comparisonTitle: "ADR method comparison",
    comparison: [
      { method: "Mediation", thirdParty: "Mediator", bindingDecision: "No", situation: "Soft and communication disputes" },
      { method: "Arbitration", thirdParty: "Arbitrator", bindingDecision: "Yes", situation: "Formal and legal disputes" },
      { method: "Negotiation", thirdParty: "None", bindingDecision: "No", situation: "Simple conflicts" },
      { method: "Conciliation", thirdParty: "Conciliator", bindingDecision: "No, recommendation", situation: "Mixed situations" }
    ],
    summaryTitle: "Summary",
    summaryText:
      "ADR gives the project manager and the parties more room for agreement before a dispute consumes time, energy, and budget. It is usually worth starting with simpler methods such as negotiation or mediation and using more formal tools when the contract or conflict scale requires it.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function AdrArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/adr.png"
              alt={locale === "pl" ? "Grafika o metodach ADR w projektach" : "Graphic about ADR methods in projects"}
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
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.featuresTitle}</h2>
          </div>
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  <th>{locale === "pl" ? "Cecha" : "Feature"}</th>
                  <th>{locale === "pl" ? "Opis" : "Description"}</th>
                </tr>
              </thead>
              <tbody>
                {t.features.map((feature) => (
                  <tr key={feature.name}>
                    <td>{feature.name}</td>
                    <td>{feature.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.methodsTitle}</h2>
            <p>{t.methodsLead}</p>
          </div>
          <div className="formula-grid">
            {t.methods.map((method, index) => (
              <section className="formula-card" key={method.name}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{method.name}</h3>
                <p>{method.description}</p>
                <p>
                  <strong>{locale === "pl" ? "Zastosowanie:" : "Use:"}</strong> {method.use}
                </p>
                <p>
                  <strong>{locale === "pl" ? "Charakter:" : "Character:"}</strong> {method.character}
                </p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div className="article-summary-box">
            <h2>{t.useTitle}</h2>
            <p>{t.useLead}</p>
            <ul className="article-compact-list">
              {t.useItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="article-summary-box">
            <h2>{t.exampleTitle}</h2>
            <p>{t.exampleText}</p>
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
                  <th>{locale === "pl" ? "Metoda" : "Method"}</th>
                  <th>{locale === "pl" ? "Osoba trzecia" : "Third party"}</th>
                  <th>{locale === "pl" ? "Decyzja wiążąca?" : "Binding decision?"}</th>
                  <th>{locale === "pl" ? "Typ sytuacji" : "Situation type"}</th>
                </tr>
              </thead>
              <tbody>
                {t.comparison.map((item) => (
                  <tr key={item.method}>
                    <td>{item.method}</td>
                    <td>{item.thirdParty}</td>
                    <td>{item.bindingDecision}</td>
                    <td>{item.situation}</td>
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
