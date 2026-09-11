type Locale = "pl" | "en";

type Need = {
  title: string;
  description: string;
  traits: string[];
  projectUse: string;
};

type SummaryRow = {
  need: string;
  characteristic: string;
  role: string;
};

type McClellandCopy = {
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
  needsTitle: string;
  needs: Need[];
  tableTitle: string;
  tableRows: SummaryRow[];
  conclusionTitle: string;
  conclusionText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, McClellandCopy> = {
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
    otherLocale: { label: "EN", href: "/en/david-mcclelland-needs-theory-in-project-management" },
    backToBlog: "Wróć do bloga",
    category: "Motywacja zespołu",
    title: "Teoria potrzeb Davida McClellanda w zarządzaniu projektami",
    date: "03 października 2025",
    lead:
      "Poznaj potrzeby osiągnięć, przynależności i władzy oraz sprawdź, jak wykorzystać je w pracy z zespołem projektowym.",
    introTitle: "Na czym polega teoria potrzeb McClellanda?",
    introText:
      "Teoria potrzeb McClellanda to klasyczna koncepcja motywacji, która skupia się na trzech głównych potrzebach wpływających na zachowanie człowieka w środowisku pracy. W kontekście projektowym pomaga lepiej dopasować role w zespole i skuteczniej zarządzać motywacją pracowników.",
    needsTitle: "Trzy potrzeby według McClellanda",
    needs: [
      {
        title: "Potrzeba osiągnięć (nAch - Need for Achievement)",
        description:
          "Osoby z silną potrzebą osiągania celów są nastawione na wyniki, sukces i ciągły rozwój.",
        traits: ["lubią ambitne, ale realne cele", "chcą widzieć mierzalny efekt pracy", "cenią informację zwrotną i rozwój kompetencji"],
        projectUse:
          "Dobrze sprawdzają się jako specjaliści, analitycy, programiści lub eksperci skupieni na konkretnej realizacji zadań."
      },
      {
        title: "Potrzeba przynależności (nAff - Need for Affiliation)",
        description:
          "Osoby z dominującą potrzebą przynależności cenią dobre relacje interpersonalne i akceptację ze strony innych.",
        traits: ["budują harmonijną atmosferę", "dobrze funkcjonują w zespole", "często unikają konfliktów"],
        projectUse:
          "Są wartościowe w rolach Scrum Mastera, HR, facylitatora lub osoby wspierającej zgranie zespołu."
      },
      {
        title: "Potrzeba władzy (nPow - Need for Power)",
        description:
          "Osoby z silną potrzebą władzy dążą do wpływania na otoczenie, podejmowania decyzji i kontrolowania sytuacji.",
        traits: ["lubią wpływ i odpowiedzialność", "są skoncentrowane na osiąganiu celów", "chętnie przejmują rolę lidera"],
        projectUse:
          "Mogą dobrze sprawdzić się jako kierownicy projektów, liderzy zespołów, product ownerzy lub sponsorzy."
      }
    ],
    tableTitle: "Jak dopasować potrzeby do ról?",
    tableRows: [
      { need: "Osiągnięć (nAch)", characteristic: "Motywacja do realizacji celów i skuteczności", role: "Specjalista, analityk, ekspert techniczny" },
      { need: "Przynależności (nAff)", characteristic: "Silna orientacja na relacje i harmonię", role: "Scrum Master, HR, wsparcie zespołu" },
      { need: "Władzy (nPow)", characteristic: "Potrzeba wpływu i kierowania zespołem", role: "Kierownik projektu, lider, sponsor" }
    ],
    conclusionTitle: "Wniosek",
    conclusionText:
      "Każda z potrzeb ma swoje miejsce i wartość. Zrozumienie, która potrzeba dominuje u danej osoby, pomaga lepiej dobierać role w zespole, zwiększać efektywność i budować bardziej zmotywowane środowisko projektowe.",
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
    otherLocale: { label: "PL", href: "/pl/teoria-potrzeb-davida-mcclellanda-w-zarzadzaniu-projektami" },
    backToBlog: "Back to blog",
    category: "Team motivation",
    title: "David McClelland’s needs theory in project management",
    date: "October 3, 2025",
    lead:
      "Learn the needs for achievement, affiliation, and power, and see how to use them in project team management.",
    introTitle: "What is McClelland’s needs theory?",
    introText:
      "McClelland’s needs theory is a classic motivation concept focused on three main needs that influence human behavior at work. In project management, it helps match team roles more accurately and manage employee motivation more effectively.",
    needsTitle: "Three needs according to McClelland",
    needs: [
      {
        title: "Need for Achievement (nAch)",
        description:
          "People with a strong need for achievement focus on results, success, and continuous development.",
        traits: ["they like ambitious but realistic goals", "they want visible and measurable outcomes", "they value feedback and competence growth"],
        projectUse:
          "They often fit specialist, analyst, programmer, or expert roles focused on delivering specific tasks."
      },
      {
        title: "Need for Affiliation (nAff)",
        description:
          "People driven by affiliation value strong interpersonal relationships and acceptance from others.",
        traits: ["they build a harmonious atmosphere", "they function well in teams", "they often avoid conflict"],
        projectUse:
          "They are valuable as Scrum Masters, HR partners, facilitators, or people supporting team cohesion."
      },
      {
        title: "Need for Power (nPow)",
        description:
          "People with a strong need for power aim to influence others, make decisions, and control the situation.",
        traits: ["they like influence and responsibility", "they are goal-oriented", "they willingly take leadership roles"],
        projectUse:
          "They can fit project manager, team leader, product owner, or sponsor roles."
      }
    ],
    tableTitle: "How to match needs to roles",
    tableRows: [
      { need: "Achievement (nAch)", characteristic: "Motivation to deliver goals and effectiveness", role: "Specialist, analyst, technical expert" },
      { need: "Affiliation (nAff)", characteristic: "Strong relationship and harmony orientation", role: "Scrum Master, HR, team support" },
      { need: "Power (nPow)", characteristic: "Need for influence and leading the team", role: "Project manager, leader, sponsor" }
    ],
    conclusionTitle: "Conclusion",
    conclusionText:
      "Each need has its place and value. Understanding which need dominates in a person helps match roles more effectively, increase performance, and build a more motivated project environment.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function McClellandNeedsArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/mcclelland-needs.png"
              alt={locale === "pl" ? "Grafika o teorii potrzeb McClellanda" : "Graphic about McClelland’s needs theory"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.conclusionTitle}</h2>
            <p>{t.conclusionText}</p>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.needsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.needs.map((need, index) => (
              <section className="formula-card" key={need.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{need.title}</h3>
                <p>{need.description}</p>
                <ul className="article-compact-list">
                  {need.traits.map((trait) => (
                    <li key={trait}>{trait}</li>
                  ))}
                </ul>
                <p><strong>{locale === "pl" ? "W projektach:" : "In projects:"}</strong> {need.projectUse}</p>
              </section>
            ))}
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
                  <th>{locale === "pl" ? "Potrzeba" : "Need"}</th>
                  <th>{locale === "pl" ? "Co ją charakteryzuje?" : "What characterizes it?"}</th>
                  <th>{locale === "pl" ? "Idealna rola w projekcie" : "Best-fitting project role"}</th>
                </tr>
              </thead>
              <tbody>
                {t.tableRows.map((row) => (
                  <tr key={row.need}>
                    <td>{row.need}</td>
                    <td>{row.characteristic}</td>
                    <td>{row.role}</td>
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
