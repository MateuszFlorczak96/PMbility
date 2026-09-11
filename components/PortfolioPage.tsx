type Locale = "pl" | "en";

type PortfolioCopy = {
  locale: Locale;
  metaTitle: string;
  metaDescription: string;
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  stats: Array<{ value: string; label: string }>;
  projectTypes: string[];
  sections: Array<{
    title: string;
    text: string;
    points: string[];
  }>;
  processTitle: string;
  processSteps: Array<{ label: string; text: string }>;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

export const portfolioCopy: Record<Locale, PortfolioCopy> = {
  pl: {
    locale: "pl",
    metaTitle: "Portfolio Mateusza Florczaka - Projekty IT, R&D, zarządzanie projektami",
    metaDescription:
      "Portfolio Mateusza Florczaka - Project Managera z doświadczeniem w zarządzaniu projektami IT, CRM, ERP, aplikacjami mobilnymi i R&D.",
    brandLine: "Projekty, pasja, życie",
    nav: [
      { label: "Strona główna", href: "/pl" },
      { label: "O mnie", href: "/pl/o-mnie" },
      { label: "Portfolio", href: "/pl/portfolio" },
      { label: "Blog", href: "/pl/blog" },
      { label: "Kontakt", href: "/pl/kontakt" },
      { label: "Kalkulatory", href: "/pl/kalkulatory" }
    ],
    otherLocale: { label: "EN", href: "/en/portfolio" },
    heroEyebrow: "Portfolio",
    heroTitle: "Projekty",
    heroText:
      "Od ponad 3 lat zawodowo z pasją zajmuję się zarządzaniem projektami, z powodzeniem je dowożąc i dbając o satysfakcję klienta.",
    stats: [
      { value: "3+", label: "lata zarządzania projektami" },
      { value: "IT / ERP / CRM", label: "główne obszary projektów" },
      { value: "R&D", label: "projekty rozwojowe i usprawnienia" }
    ],
    projectTypes: ["ERP", "CRM", "Aplikacje mobilne", "R&D", "Procesy BPMN", "PMO", "Presales", "Wolontariat PMI"],
    sections: [
      {
        title: "Doświadczenie zawodowe",
        text:
          "Moje portfolio obejmuje projekty IT, CRM, ERP, aplikacje mobilne oraz inicjatywy R&D prowadzone w środowiskach wymagających dobrej komunikacji, porządku w backlogu i świadomego zarządzania interesariuszami.",
        points: [
          "Projekty wdrożeniowe ERP i CRM w rozwiązaniach Microsoft",
          "Projekty utrzymaniowe i serwisowe",
          "Projekty rozwojowe R&D",
          "Współpraca z branżą produkcyjną, medyczną, farmaceutyczną, FMCG i fashion"
        ]
      },
      {
        title: "Wolontariat",
        text:
          "Poza pracą zawodową rozwijam doświadczenie w społeczności projektowej, wspierając inicjatywy PMI Poland Chapter Łódź Branch.",
        points: [
          "Współorganizacja konferencji, webinarów i warsztatów",
          "Praca z ludźmi z różnych obszarów zarządzania projektami",
          "Dzielenie się praktyką i uczenie się od społeczności"
        ]
      }
    ],
    processTitle: "Jak prowadzę projekty",
    processSteps: [
      {
        label: "01",
        text: "Porządkuję cel, zakres, interesariuszy i sposób komunikacji, zanim projekt zacznie produkować chaos."
      },
      {
        label: "02",
        text: "Buduję czytelny backlog, harmonogram albo plan działań dopasowany do zespołu i realnych ograniczeń."
      },
      {
        label: "03",
        text: "Pilnuję ryzyk, decyzji, zależności i regularnego kontaktu z klientem, żeby projekt dowoził efekt, nie tylko status."
      }
    ],
    contactTitle: "Kontakt",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  },
  en: {
    locale: "en",
    metaTitle: "Mateusz Florczak Portfolio - IT, R&D, and project management projects",
    metaDescription:
      "Mateusz Florczak's portfolio - Project Manager experienced in IT, CRM, ERP, mobile application, and R&D project management.",
    brandLine: "Projects, passion, life",
    nav: [
      { label: "Home", href: "/en" },
      { label: "About me", href: "/en/o-mnie" },
      { label: "Portfolio", href: "/en/portfolio" },
      { label: "Blog", href: "/en/blog" },
      { label: "Contact", href: "/en/kontakt" },
      { label: "Calculators", href: "/en/kalkulatory" }
    ],
    otherLocale: { label: "PL", href: "/pl/portfolio" },
    heroEyebrow: "Portfolio",
    heroTitle: "Projects",
    heroText:
      "For more than 3 years, I have been professionally and passionately managing projects, successfully delivering them while caring about client satisfaction.",
    stats: [
      { value: "3+", label: "years of project management" },
      { value: "IT / ERP / CRM", label: "main project areas" },
      { value: "R&D", label: "development projects and improvements" }
    ],
    projectTypes: ["ERP", "CRM", "Mobile apps", "R&D", "BPMN processes", "PMO", "Presales", "PMI volunteering"],
    sections: [
      {
        title: "Professional experience",
        text:
          "My portfolio includes IT, CRM, ERP, mobile application, and R&D projects delivered in environments that require clear communication, an organized backlog, and conscious stakeholder management.",
        points: [
          "ERP and CRM implementation projects in Microsoft solutions",
          "Maintenance and service projects",
          "R&D development projects",
          "Cooperation with production, medical, pharmaceutical, FMCG, and fashion industries"
        ]
      },
      {
        title: "Volunteering",
        text:
          "Beyond my professional work, I develop my experience in the project management community by supporting PMI Poland Chapter Lodz Branch initiatives.",
        points: [
          "Co-organization of conferences, webinars, and workshops",
          "Work with people from different areas of project management",
          "Sharing practice and learning from the community"
        ]
      }
    ],
    processTitle: "How I run projects",
    processSteps: [
      {
        label: "01",
        text: "I clarify the goal, scope, stakeholders, and communication model before the project starts producing chaos."
      },
      {
        label: "02",
        text: "I build a readable backlog, schedule, or action plan adjusted to the team and real constraints."
      },
      {
        label: "03",
        text: "I watch risks, decisions, dependencies, and regular client communication so the project delivers outcomes, not only status."
      }
    ],
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function PortfolioPage({ locale }: { locale: Locale }) {
  const copy = portfolioCopy[locale];

  return (
    <main className="site-shell">
      <nav className="nav" aria-label="Primary navigation">
        <div className="nav-inner">
          <a className="brand" href={`/${locale}`}>
            PMbility
            <span>{copy.brandLine}</span>
          </a>
          <div className="nav-links">
            {copy.nav.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <div className="lang-switch" aria-label="Language switcher">
            <span className="active">{locale.toUpperCase()}</span>
            <span>/</span>
            <a href={copy.otherLocale.href}>{copy.otherLocale.label}</a>
          </div>
        </div>
      </nav>

      <section className="portfolio-hero pro">
        <div className="portfolio-hero-copy">
          <p className="eyebrow">{copy.heroEyebrow}</p>
          <h1>{copy.heroTitle}</h1>
          <p className="lead">{copy.heroText}</p>
          <div className="project-type-row">
            {copy.projectTypes.map((type) => (
              <span key={type}>{type}</span>
            ))}
          </div>
        </div>
        <div className="portfolio-summary-card">
          <img src="/images/portfolio/pmbility-logo.png" alt="PMbility" />
          <div className="portfolio-summary-lines">
            {copy.stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section portfolio-sections">
        {copy.sections.map((section) => (
          <article className="portfolio-panel" key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
            <ul>
              {section.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="section portfolio-process">
        <div className="section-header">
          <h2>{copy.processTitle}</h2>
        </div>
        <div className="process-grid">
          {copy.processSteps.map((step) => (
            <article className="process-step" key={step.label}>
              <span>{step.label}</span>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="contact">
        <div className="contact-band compact">
          <h2>{copy.contactTitle}</h2>
          <div className="contact-list">
            {copy.contactDetails.map((item) => (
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
