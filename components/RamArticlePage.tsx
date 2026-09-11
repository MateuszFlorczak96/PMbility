type Locale = "pl" | "en";

type RamFeature = {
  title: string;
  description: string;
};

type RaciRole = {
  code: string;
  name: string;
  description: string;
};

type RamArticleCopy = {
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
  features: RamFeature[];
  raciTitle: string;
  raciText: string;
  raciRoles: RaciRole[];
  calculatorTitle: string;
  calculatorText: string;
  calculatorLink: { label: string; href: string };
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, RamArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/ram-matrix-resource-assignment-matrix" },
    backToBlog: "Wróć do bloga",
    category: "Role i odpowiedzialności",
    title: "Macierz RAM (Resource Assignment Matrix)",
    date: "09 września 2025",
    lead:
      "Macierz RAM pomaga przypisać zasoby do zadań i ról w projekcie. Dzięki niej zespół wie, kto wykonuje pracę, kto odpowiada za wynik, kogo konsultować i kogo informować.",
    introTitle: "Czym jest macierz RAM?",
    introText:
      "Resource Assignment Matrix to narzędzie zarządzania projektami, które porządkuje odpowiedzialności i alokację zasobów. Może obejmować osoby, zespoły, sprzęt albo kompetencje przypisane do konkretnych zadań. Dobrze przygotowana RAM zmniejsza ryzyko nieporozumień, przeciążeń i luk odpowiedzialności.",
    featuresTitle: "Kluczowe funkcje macierzy RAM",
    features: [
      {
        title: "Przypisanie zasobów",
        description:
          "Pokazuje, które osoby, zespoły lub narzędzia są przypisane do konkretnych zadań i elementów pracy."
      },
      {
        title: "Klarowność ról",
        description:
          "Minimalizuje konflikty wynikające z niejasnych odpowiedzialności i pomaga ustalić, kto podejmuje decyzje."
      },
      {
        title: "Monitorowanie postępów",
        description:
          "Ułatwia śledzenie realizacji zadań oraz szybkie wykrywanie braków lub przeciążeń zasobów."
      },
      {
        title: "Efektywne zarządzanie",
        description:
          "Poprawia koordynację pracy, wykorzystanie czasu i dostępnych kompetencji w projekcie."
      },
      {
        title: "Dokumentacja projektowa",
        description:
          "Stanowi element dokumentacji, który można wykorzystać podczas audytów, retrospektyw i oceny alokacji zasobów."
      }
    ],
    raciTitle: "RAM i model RACI",
    raciText:
      "Macierz RAM często przyjmuje format RACI, który rozróżnia typ zaangażowania danej osoby wobec zadania. Dzięki temu każdy uczestnik projektu rozumie swoją rolę i oczekiwany poziom udziału.",
    raciRoles: [
      { code: "R", name: "Responsible", description: "Osoba odpowiedzialna za wykonanie zadania." },
      { code: "A", name: "Accountable", description: "Osoba rozliczana z końcowego wyniku." },
      { code: "C", name: "Consulted", description: "Osoba konsultowana podczas realizacji." },
      { code: "I", name: "Informed", description: "Osoba informowana o postępach i decyzjach." }
    ],
    calculatorTitle: "Chcesz przygotować macierz RACI?",
    calculatorText:
      "Skorzystaj z kalkulatora RACI, aby rozpisać zadania, role i odpowiedzialności w przejrzystej tabeli.",
    calculatorLink: { label: "Otwórz kalkulator RACI", href: "/pl/macierz-raci" },
    summaryTitle: "Podsumowanie",
    summaryText:
      "Macierz RAM zwiększa przejrzystość odpowiedzialności, poprawia komunikację i wspiera skuteczną alokację zasobów. Niezależnie od wielkości projektu pomaga zespołowi działać sprawniej i ograniczać błędy organizacyjne.",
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
    otherLocale: { label: "PL", href: "/pl/macierz-ram-resource-assignment-matrix" },
    backToBlog: "Back to blog",
    category: "Roles and responsibilities",
    title: "RAM Matrix (Resource Assignment Matrix)",
    date: "September 9, 2025",
    lead:
      "A RAM matrix helps assign resources to tasks and roles in a project. It clarifies who performs the work, who owns the result, who should be consulted, and who should be informed.",
    introTitle: "What is a RAM matrix?",
    introText:
      "A Resource Assignment Matrix is a project management tool that organizes responsibilities and resource allocation. It can include people, teams, equipment, or competencies assigned to specific tasks. A well-prepared RAM reduces misunderstandings, overloads, and responsibility gaps.",
    featuresTitle: "Key functions of a RAM matrix",
    features: [
      {
        title: "Resource assignment",
        description:
          "Shows which people, teams, or tools are assigned to specific tasks and work packages."
      },
      {
        title: "Role clarity",
        description:
          "Reduces conflicts caused by unclear responsibilities and helps define who makes decisions."
      },
      {
        title: "Progress monitoring",
        description:
          "Makes it easier to track work progress and quickly identify resource gaps or overloads."
      },
      {
        title: "Effective management",
        description:
          "Improves work coordination, time use, and access to available competencies."
      },
      {
        title: "Project documentation",
        description:
          "Becomes part of project documentation and can support audits, retrospectives, and resource allocation reviews."
      }
    ],
    raciTitle: "RAM and the RACI model",
    raciText:
      "A RAM matrix is often presented in the RACI format, which distinguishes the type of involvement a person has in a task. This helps every project participant understand their role and expected level of participation.",
    raciRoles: [
      { code: "R", name: "Responsible", description: "The person responsible for doing the work." },
      { code: "A", name: "Accountable", description: "The person accountable for the final result." },
      { code: "C", name: "Consulted", description: "The person consulted during execution." },
      { code: "I", name: "Informed", description: "The person informed about progress and decisions." }
    ],
    calculatorTitle: "Want to prepare a RACI matrix?",
    calculatorText:
      "Use the RACI calculator to map tasks, roles, and responsibilities in a clear table.",
    calculatorLink: { label: "Open the RACI calculator", href: "/en/macierz-raci" },
    summaryTitle: "Summary",
    summaryText:
      "A RAM matrix increases responsibility transparency, improves communication, and supports effective resource allocation. Regardless of project size, it helps teams work more efficiently and reduce organizational errors.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function RamArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/ram-matrix.png"
              alt={locale === "pl" ? "Grafika przedstawiająca macierz RAM" : "Graphic showing a RAM matrix"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.calculatorTitle}</h2>
            <p>{t.calculatorText}</p>
            <a className="button primary" href={t.calculatorLink.href}>
              {t.calculatorLink.label}
            </a>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.featuresTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.features.map((feature) => (
              <section className="formula-card" key={feature.title}>
                <span>{feature.title.slice(0, 2).toUpperCase()}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.raciTitle}</h2>
            <p>{t.raciText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.summaryTitle}</h2>
            <p>{t.summaryText}</p>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.raciTitle}</h2>
          </div>
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  <th>{locale === "pl" ? "Rola" : "Role"}</th>
                  <th>{locale === "pl" ? "Nazwa" : "Name"}</th>
                  <th>{locale === "pl" ? "Znaczenie" : "Meaning"}</th>
                </tr>
              </thead>
              <tbody>
                {t.raciRoles.map((role) => (
                  <tr key={role.code}>
                    <td>{role.code}</td>
                    <td>{role.name}</td>
                    <td>{role.description}</td>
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
