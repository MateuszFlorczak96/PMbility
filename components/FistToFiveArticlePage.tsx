type Locale = "pl" | "en";

type FistArticleCopy = {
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
  scaleTitle: string;
  scale: Array<{ score: string; label: string; text: string }>;
  benefitsTitle: string;
  benefits: Array<{ title: string; text: string }>;
  processTitle: string;
  processSteps: string[];
  interpretationTitle: string;
  interpretation: string[];
  exampleTitle: string;
  exampleSteps: string[];
  summaryTitle: string;
  summaryText: string;
  summaryNote: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, FistArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/fist-to-five-method-in-project-management" },
    backToBlog: "Wróć do bloga",
    category: "Decyzje zespołowe",
    title: "Fist to Five - metoda pięść do pięciu w zarządzaniu projektami",
    date: "22 lipca 2025",
    lead:
      "W dynamicznym środowisku projektowym decyzje muszą być podejmowane szybko i sprawnie. Fist to Five pozwala zebrać informację zwrotną, zobaczyć poziom zgody i dojść do konsensusu w zespole.",
    introTitle: "Czym jest Fist to Five?",
    introText:
      "To metoda oceny i podejmowania decyzji polegająca na pokazaniu dłoni z odpowiednią liczbą palców: od 0, czyli pięści, do 5 palców. Liczba pokazuje poziom akceptacji dla propozycji, decyzji albo pomysłu. Technika sprawdza się w agile, retrospektywach, planowaniu sprintu i decyzjach strategicznych.",
    scaleTitle: "Skala głosowania Fist to Five",
    scale: [
      { score: "0", label: "Pięść", text: "Zdecydowany sprzeciw. Nie zgadzam się i blokuję decyzję." },
      { score: "1", label: "Jeden palec", text: "Poważne zastrzeżenia. Nie poprę tej decyzji bez zmian." },
      { score: "2", label: "Dwa palce", text: "Mam zastrzeżenia, ale jestem gotowy do dyskusji." },
      { score: "3", label: "Trzy palce", text: "Neutralność. Nie mam silnej opinii, ale nie blokuję decyzji." },
      { score: "4", label: "Cztery palce", text: "Jestem za, mam jedynie drobne uwagi." },
      { score: "5", label: "Pięć palców", text: "Pełna zgoda i zaangażowanie. Wspieram propozycję w 100%." }
    ],
    benefitsTitle: "Dlaczego warto stosować Fist to Five?",
    benefits: [
      { title: "Szybkość", text: "To błyskawiczna forma głosowania bez konieczności używania narzędzi cyfrowych." },
      { title: "Przejrzystość", text: "Wszyscy od razu widzą, jak zespół ocenia propozycję." },
      { title: "Zaangażowanie", text: "Każdy członek zespołu wyraża swoją opinię, także wtedy, gdy zwykle mówi mniej." },
      { title: "Konsensus", text: "Łatwiej wychwycić potencjalne zastrzeżenia i omówić je przed podjęciem decyzji." }
    ],
    processTitle: "Jak przeprowadzić głosowanie?",
    processSteps: [
      "Przedstaw propozycję w jasnej i zwięzłej formie.",
      "Poproś zespół o głosowanie przez pokazanie od 0 do 5 palców.",
      "Zinterpretuj wyniki i zatrzymaj proces, jeśli pojawiają się niskie głosy.",
      "Omów zastrzeżenia i powtórz głosowanie, jeśli to konieczne."
    ],
    interpretationTitle: "Jak interpretować wyniki?",
    interpretation: [
      "Jeśli większość pokazuje 4 lub 5, decyzja może zostać zatwierdzona.",
      "Jeśli ktoś pokazuje 0, 1 lub 2, warto zatrzymać proces i omówić zastrzeżenia.",
      "Niski głos nie powinien być traktowany jak problem, tylko jak sygnał, że warto doprecyzować decyzję."
    ],
    exampleTitle: "Przykład zastosowania",
    exampleSteps: [
      "Zespół rozważa wprowadzenie nowej technologii do projektu.",
      "Po prezentacji każdy członek zespołu głosuje.",
      "Trzy osoby pokazują 5 palców, a dwie osoby pokazują 2 palce.",
      "Prowadzący prosi osoby z wynikiem 2 o wyjaśnienie wątpliwości.",
      "Zespół omawia ryzyka, modyfikuje plan i powtarza głosowanie.",
      "Po dyskusji wszyscy pokazują 4 lub 5 palców. Decyzja zostaje przyjęta."
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Fist to Five to nie tylko narzędzie do szybkiego głosowania. To metoda, która wzmacnia zaufanie w zespole, promuje transparentność i pozwala budować realny konsensus.",
    summaryNote:
      "Warto ją stosować tam, gdzie czas i zgoda zespołu mają kluczowe znaczenie: w projektach, sprintach, spotkaniach decyzyjnych i planowaniu zadań.",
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
    otherLocale: { label: "PL", href: "/pl/fist-to-five-metoda-piesc-do-pieciu-w-zarzadzaniu-projektami" },
    backToBlog: "Back to blog",
    category: "Team decisions",
    title: "Fist to Five - a project management decision-making method",
    date: "July 22, 2025",
    lead:
      "In a dynamic project environment, decisions need to be made quickly and efficiently. Fist to Five helps collect feedback, reveal the level of agreement, and build team consensus.",
    introTitle: "What is Fist to Five?",
    introText:
      "It is a team assessment and decision-making method where people show a hand signal from 0, or a closed fist, to 5 fingers. The number represents the level of support for a proposal, decision, or idea. The technique is often used in agile teams, retrospectives, sprint planning, and strategic decisions.",
    scaleTitle: "Fist to Five voting scale",
    scale: [
      { score: "0", label: "Fist", text: "Strong objection. I disagree and block the decision." },
      { score: "1", label: "One finger", text: "Serious concerns. I will not support this decision without changes." },
      { score: "2", label: "Two fingers", text: "I have concerns, but I am ready to discuss them." },
      { score: "3", label: "Three fingers", text: "Neutral. I do not have a strong opinion, but I will not block the decision." },
      { score: "4", label: "Four fingers", text: "I support it, with minor comments." },
      { score: "5", label: "Five fingers", text: "Full agreement and commitment. I support the proposal completely." }
    ],
    benefitsTitle: "Why use Fist to Five?",
    benefits: [
      { title: "Speed", text: "It is a fast voting format that does not require digital tools." },
      { title: "Transparency", text: "Everyone immediately sees how the team evaluates the proposal." },
      { title: "Engagement", text: "Every team member shares an opinion, including people who usually speak less." },
      { title: "Consensus", text: "It is easier to notice concerns and discuss them before a decision is made." }
    ],
    processTitle: "How to run the vote",
    processSteps: [
      "Present the proposal clearly and concisely.",
      "Ask the team to vote by showing a number from 0 to 5.",
      "Interpret the results and pause the process if low scores appear.",
      "Discuss concerns and repeat the vote if needed."
    ],
    interpretationTitle: "How to interpret the results",
    interpretation: [
      "If most people show 4 or 5, the decision can be approved.",
      "If someone shows 0, 1, or 2, pause and discuss the concerns.",
      "A low score should be treated as a useful signal, not as a problem."
    ],
    exampleTitle: "Example",
    exampleSteps: [
      "The team considers introducing a new technology into the project.",
      "After the presentation, every team member votes.",
      "Three people show 5 fingers, while two people show 2 fingers.",
      "The facilitator asks the people who voted 2 to explain their concerns.",
      "The team discusses risks, adjusts the plan, and repeats the vote.",
      "After the discussion, everyone shows 4 or 5 fingers. The decision is accepted."
    ],
    summaryTitle: "Summary",
    summaryText:
      "Fist to Five is more than a quick voting tool. It builds trust, promotes transparency, and helps teams reach real consensus.",
    summaryNote:
      "It is worth using when time and team agreement matter: in projects, sprints, decision meetings, and task planning.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function FistToFiveArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/fist-to-five.png"
              alt={locale === "pl" ? "Grafika przedstawiająca metodę głosowania Fist to Five" : "Graphic showing the Fist to Five voting method"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.interpretationTitle}</h2>
            <ul className="article-compact-list">
              {t.interpretation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.scaleTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.scale.map((item) => (
              <section className="formula-card" key={item.score}>
                <span>{item.score}</span>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
              </section>
            ))}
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

        <section className="article-section article-two-column">
          <div>
            <h2>{t.processTitle}</h2>
            <ol className="plain-list">
              {t.processSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div className="article-summary-box">
            <h2>{t.exampleTitle}</h2>
            <ol className="article-compact-list">
              {t.exampleSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </section>

        <section className="article-section">
          <div className="article-summary-box wide">
            <h2>{t.summaryTitle}</h2>
            <p>{t.summaryText}</p>
            <p>{t.summaryNote}</p>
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
