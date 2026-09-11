type Locale = "pl" | "en";

type Technique = {
  code: string;
  title: string;
  definition: string;
  details: string[];
  goal: string;
  usage: string;
  status: string;
};

type Comparison = {
  technique: string;
  people: string;
  tasks: string;
  when: string;
};

type AgileTechniquesCopy = {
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
  techniquesTitle: string;
  techniques: Technique[];
  comparisonTitle: string;
  comparison: Comparison[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, AgileTechniquesCopy> = {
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
    otherLocale: { label: "EN", href: "/en/pairing-swarming-mobbing-and-refactoring-agile-team-techniques" },
    backToBlog: "Wróć do bloga",
    category: "Agile i praca zespołowa",
    title: "Pairing, Swarming, Mobbing i Refactoring - techniki zespołów Agile",
    date: "03 października 2025",
    lead:
      "Poznaj cztery praktyczne techniki pracy zespołów zwinnych, które wspierają jakość, współpracę i szybkie rozwiązywanie problemów.",
    introTitle: "Techniki pracy w Agile, XP i Lean",
    introText:
      "W świecie zwinnego zarządzania projektami pojawia się wiele technik pracy zespołowej, które zwiększają efektywność, jakość i elastyczność działań. Pairing, swarming, mobbing i refactoring nie zawsze są formalnie opisane w PMBOK®, ale są powszechnie stosowane w praktyce zespołów Agile, XP i Lean.",
    techniquesTitle: "Najważniejsze techniki",
    techniques: [
      {
        code: "01",
        title: "Pairing / Pair Programming",
        definition: "Dwóch programistów pracuje razem przy jednym komputerze nad tym samym zadaniem.",
        details: ["driver pisze kod", "observer lub navigator analizuje, sugeruje i planuje"],
        goal: "Poprawa jakości, szybsze wykrywanie błędów i nauka zespołowa.",
        usage: "Agile, Extreme Programming (XP).",
        status: "Nieformalna technika PMI."
      },
      {
        code: "02",
        title: "Mobbing / Mob Programming",
        definition: "Cały zespół lub jego część wspólnie pracuje nad jednym zadaniem przy jednym komputerze.",
        details: ["więcej niż dwie osoby", "maksymalna współpraca przy złożonych problemach"],
        goal: "Szybkie rozwiązywanie trudnych zagadnień i dzielenie wiedzy.",
        usage: "Agile, XP, praca nad trudnymi zadaniami.",
        status: "Nieformalna technika PMI; nie mylić z mobbingiem psychologicznym."
      },
      {
        code: "03",
        title: "Swarming",
        definition:
          "Zespół tymczasowo porzuca inne zadania, aby wspólnie skupić się na jednym pilnym problemie.",
        details: ["elastyczna praca ad hoc", "wsparcie samoorganizujących się zespołów", "reakcja na ryzyko i opóźnienia"],
        goal: "Odblokowanie krytycznego zadania i ochrona celu sprintu.",
        usage: "Scrum i Agile, szczególnie przy końcówce sprintu.",
        status: "Praktyka wspierana w Agile Practice Guide."
      },
      {
        code: "04",
        title: "Refactoring",
        definition: "Zmiana struktury wewnętrznej kodu bez zmiany jego zachowania.",
        details: ["porządkowanie kodu", "zmniejszanie długu technicznego", "ułatwienie utrzymania produktu"],
        goal: "Poprawa jakości kodu i ułatwienie dalszego rozwoju.",
        usage: "Agile, XP, utrzymanie i rozwój produktu.",
        status: "Wspierany w Agile Practice Guide jako element ciągłego doskonalenia."
      }
    ],
    comparisonTitle: "Porównanie technik",
    comparison: [
      { technique: "Pairing", people: "2", tasks: "1", when: "Codzienna praktyka programistyczna" },
      { technique: "Mobbing", people: "Zespół", tasks: "1", when: "Regularnie lub przy trudnych zadaniach" },
      { technique: "Swarming", people: "Kilku członków", tasks: "1", when: "Ad hoc, gdy jedno zadanie blokuje sprint" },
      { technique: "Refactoring", people: "1+", tasks: "Wiele", when: "W trakcie utrzymania lub rozwoju" }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Pairing, swarming, mobbing i refactoring to praktyczne elementy pracy zespołów zwinnych. Wspierają jakość, współpracę, szybsze rozwiązywanie problemów i ciągłe doskonalenie produktów. Warto znać te pojęcia, szczególnie przy pracy w Agile oraz przygotowaniach do PMI-ACP® lub PMP®.",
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
    otherLocale: { label: "PL", href: "/pl/pairing-swarming-mobbing-i-refactoring-techniki-zespolow-agile" },
    backToBlog: "Back to blog",
    category: "Agile and teamwork",
    title: "Pairing, Swarming, Mobbing, and Refactoring - Agile team techniques",
    date: "October 3, 2025",
    lead:
      "Learn four practical agile team techniques that support quality, collaboration, and fast problem solving.",
    introTitle: "Working techniques in Agile, XP, and Lean",
    introText:
      "Agile project environments use many teamwork techniques that improve effectiveness, quality, and flexibility. Pairing, swarming, mobbing, and refactoring are not always formally described in PMBOK®, but they are widely used in Agile, XP, and Lean teams.",
    techniquesTitle: "Key techniques",
    techniques: [
      {
        code: "01",
        title: "Pairing / Pair Programming",
        definition: "Two developers work together at one computer on the same task.",
        details: ["the driver writes the code", "the observer or navigator analyzes, suggests, and plans"],
        goal: "Improve quality, find defects faster, and support team learning.",
        usage: "Agile, Extreme Programming (XP).",
        status: "Informal PMI technique."
      },
      {
        code: "02",
        title: "Mobbing / Mob Programming",
        definition: "The whole team, or part of it, works together on one task at one computer.",
        details: ["more than two people", "maximum collaboration on complex problems"],
        goal: "Solve difficult issues faster and share knowledge.",
        usage: "Agile, XP, difficult tasks.",
        status: "Informal PMI technique; not related to psychological mobbing."
      },
      {
        code: "03",
        title: "Swarming",
        definition:
          "The team temporarily leaves other work aside to focus together on one urgent problem.",
        details: ["flexible ad hoc work", "supported by self-organizing teams", "response to risk and critical delays"],
        goal: "Unblock a critical task and protect the sprint goal.",
        usage: "Scrum and Agile, especially near the end of a sprint.",
        status: "Practice supported by the Agile Practice Guide."
      },
      {
        code: "04",
        title: "Refactoring",
        definition: "Changing the internal structure of code without changing its behavior.",
        details: ["cleaning code", "reducing technical debt", "making the product easier to maintain"],
        goal: "Improve code quality and make future development easier.",
        usage: "Agile, XP, product maintenance and development.",
        status: "Supported by the Agile Practice Guide as part of continuous improvement."
      }
    ],
    comparisonTitle: "Technique comparison",
    comparison: [
      { technique: "Pairing", people: "2", tasks: "1", when: "Everyday programming practice" },
      { technique: "Mobbing", people: "Team", tasks: "1", when: "Regularly or for difficult tasks" },
      { technique: "Swarming", people: "Several members", tasks: "1", when: "Ad hoc, when one task blocks the sprint" },
      { technique: "Refactoring", people: "1+", tasks: "Many", when: "During maintenance or development" }
    ],
    summaryTitle: "Summary",
    summaryText:
      "Pairing, swarming, mobbing, and refactoring are practical elements of agile teamwork. They support quality, collaboration, faster problem solving, and continuous product improvement. These concepts are useful in Agile work and while preparing for PMI-ACP® or PMP® exams.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function AgileTechniquesArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/agile-techniques.png"
              alt={locale === "pl" ? "Grafika przedstawiająca techniki zespołów Agile" : "Graphic showing Agile team techniques"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{locale === "pl" ? "Kiedy pomagają?" : "When do they help?"}</h2>
            <ul className="article-compact-list">
              <li>{locale === "pl" ? "gdy trzeba szybko podnieść jakość pracy" : "when work quality needs to improve quickly"}</li>
              <li>{locale === "pl" ? "gdy problem blokuje sprint lub zespół" : "when a problem blocks the sprint or the team"}</li>
              <li>{locale === "pl" ? "gdy wiedza powinna rozchodzić się po zespole" : "when knowledge should spread through the team"}</li>
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.techniquesTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.techniques.map((technique) => (
              <section className="formula-card" key={technique.code}>
                <span>{technique.code}</span>
                <h3>{technique.title}</h3>
                <p>{technique.definition}</p>
                <ul className="article-compact-list">
                  {technique.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <p>
                  <strong>{locale === "pl" ? "Cel:" : "Goal:"}</strong> {technique.goal}
                </p>
                <p>
                  <strong>{locale === "pl" ? "Zastosowanie:" : "Usage:"}</strong> {technique.usage}
                </p>
                <p>
                  <strong>{locale === "pl" ? "Status:" : "Status:"}</strong> {technique.status}
                </p>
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
                  <th>{locale === "pl" ? "Technika" : "Technique"}</th>
                  <th>{locale === "pl" ? "Liczba osób" : "People"}</th>
                  <th>{locale === "pl" ? "Liczba zadań" : "Tasks"}</th>
                  <th>{locale === "pl" ? "Kiedy używana" : "When used"}</th>
                </tr>
              </thead>
              <tbody>
                {t.comparison.map((row) => (
                  <tr key={row.technique}>
                    <td>{row.technique}</td>
                    <td>{row.people}</td>
                    <td>{row.tasks}</td>
                    <td>{row.when}</td>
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
