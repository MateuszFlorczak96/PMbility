type Locale = "pl" | "en";

type AboutCopy = {
  locale: Locale;
  metaTitle: string;
  metaDescription: string;
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  experienceTitle: string;
  experienceItems: string[];
  stats: Array<{ value: string; label: string }>;
  toolsTitle: string;
  tools: Array<{ title: string; items: string[] }>;
  toolLogosTitle: string;
  toolLogos: Array<{ label: string; src: string }>;
  languagesTitle: string;
  languages: Array<{ level: string; label: string; src: string }>;
  additionalTitle: string;
  additionalItems: string[];
  stackTitle: string;
  stackItems: string[];
  aiToolsTitle: string;
  aiTools: Array<{ label: string; src: string }>;
  certificatesTitle: string;
  certificates: Array<{ label: string; src: string }>;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

export const aboutCopy: Record<Locale, AboutCopy> = {
  pl: {
    locale: "pl",
    metaTitle: "Mateusz Florczak - Project Manager | Doświadczenie, kompetencje i pasja",
    metaDescription:
      "Mateusz Florczak - Project Manager z doświadczeniem w projektach utrzymaniowych, wdrożeniowych i rozwojowych, zarządzaniu zespołem, interesariuszami oraz procesach BPMN.",
    brandLine: "Projekty, pasja, życie",
    nav: [
      { label: "Strona główna", href: "/pl" },
      { label: "O mnie", href: "/pl/o-mnie" },
      { label: "Portfolio", href: "/pl/portfolio" },
      { label: "Blog", href: "/pl/blog" },
      { label: "Kontakt", href: "/pl/kontakt" },
      { label: "Kalkulatory", href: "/pl/kalkulatory" }
    ],
    otherLocale: { label: "EN", href: "/en/o-mnie" },
    heroEyebrow: "O mnie",
    heroTitle: "Mateusz Florczak",
    heroText:
      "Project Manager, który łączy praktykę projektową z ciekawością ludzi, procesów i narzędzi. Na co dzień pracuję z projektami utrzymaniowymi, wdrożeniowymi i rozwojowymi, dbając o strukturę pracy, komunikację i sensowne decyzje.",
    experienceTitle: "Podczas mojego zawodowego doświadczenia mam czynną styczność z takimi zagadnieniami jak:",
    experienceItems: [
      "Prowadzenie projektów utrzymaniowych i serwisowych",
      "Prowadzenie projektów wdrożeniowych",
      "Prowadzenie projektów rozwojowych R&D",
      "Tworzenie procesów biznesowych BPMN",
      "Zarządzanie zespołem",
      "Zarządzanie interesariuszami",
      "Tworzenie i zarządzanie backlogiem",
      "Zarządzanie zasobami i planning",
      "Udział w ofertowaniu przedsprzedażowym"
    ],
    stats: [
      { value: "6", label: "Lat doświadczenia zawodowego" },
      { value: "20+", label: "Prowadzonych projektów, w tym 3 wdrożenia ERP end to end" }
    ],
    toolsTitle: "Narzędzia i obszary pracy",
    tools: [
      {
        title: "Narzędzia do zarządzania projektami",
        items: ["Jira", "Confluence", "MS Project", "Azure DevOps", "Trello", "Kanban"]
      },
      {
        title: "Narzędzia do projektowania grafik i stron",
        items: ["Figma", "Canva", "WebWave", "WordPress", "narzędzia no-code"]
      },
      {
        title: "Narzędzia do prac administracyjnych",
        items: ["Microsoft 365", "Excel", "PowerPoint", "Word", "SharePoint"]
      },
      {
        title: "Inne",
        items: ["BPMN", "backlog refinement", "risk matrix", "stakeholder matrix", "warsztaty projektowe"]
      }
    ],
    toolLogosTitle: "Grafiki narzędzi ze strony źródłowej",
    toolLogos: [
      { label: "Canva", src: "/images/about/canva.png" },
      { label: "WebWave", src: "/images/about/webwave.png" },
      { label: "Figma", src: "/images/about/figma.png" },
      { label: "Microsoft Office", src: "/images/about/microsoft-office.png" },
      { label: "Jira", src: "/images/about/jira.png" },
      { label: "Azure DevOps", src: "/images/about/azure-devops.png" },
      { label: "Confluence", src: "/images/about/confluence.png" },
      { label: "Asana", src: "/images/about/asana.png" },
      { label: "MS Project", src: "/images/about/ms-project.png" },
      { label: "draw.io", src: "/images/about/drawio.png" },
      { label: "Discord", src: "/images/about/discord.jpg" },
      { label: "Slack", src: "/images/about/slack.png" },
      { label: "Mattermost", src: "/images/about/mattermost.png" }
    ],
    languagesTitle: "Języki",
    languages: [
      { level: "Ojczysty", label: "Polski", src: "/images/about/flag-poland.png" },
      { level: "B2+", label: "Angielski", src: "/images/about/flag-uk.png" },
      { level: "Podstawowy", label: "Niemiecki", src: "/images/about/flag-germany.png" }
    ],
    additionalTitle: "Dodatkowe umiejętności",
    additionalItems: [
      "Pełne, samodzielne utworzenie strony, którą właśnie oglądasz",
      "Utworzenie strony dla domku z Bali w górach: babiogorskiazyl.pl",
      "Doświadczenie zawodowe jako elektronik"
    ],
    stackTitle: "Stos technologiczny",
    stackItems: ["Next.js", "React", "TypeScript", "HTML", "CSS", "Sanity CMS", "narzędzia Microsoft"],
    aiToolsTitle: "Narzędzia AI",
    aiTools: [
      { label: "OpenAI", src: "/images/about/openai.png" },
      { label: "Gemini", src: "/images/about/gemini.png" },
      { label: "Perplexity", src: "/images/about/perplexity.png" },
      { label: "Copilot", src: "/images/about/copilot.png" }
    ],
    certificatesTitle: "Lista certyfikatów",
    certificates: [
      { label: "PeopleCert Scrum Master I Certificate", src: "/images/about/scrum-master.png" },
      { label: "AgilePM Foundation", src: "/images/about/agilepm-foundation.png" },
      { label: "Project Management Professional (PMP)", src: "/images/about/pmp.png" }
    ],
    contactTitle: "Kontakt",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  },
  en: {
    locale: "en",
    metaTitle: "Mateusz Florczak - Project Manager | Experience, skills, and passion",
    metaDescription:
      "Mateusz Florczak - Project Manager experienced in maintenance, implementation, and development projects, team and stakeholder management, and BPMN business processes.",
    brandLine: "Projects, passion, life",
    nav: [
      { label: "Home", href: "/en" },
      { label: "About me", href: "/en/o-mnie" },
      { label: "Portfolio", href: "/en/portfolio" },
      { label: "Blog", href: "/en/blog" },
      { label: "Contact", href: "/en/kontakt" },
      { label: "Calculators", href: "/en/kalkulatory" }
    ],
    otherLocale: { label: "PL", href: "/pl/o-mnie" },
    heroEyebrow: "About me",
    heroTitle: "Mateusz Florczak",
    heroText:
      "A Project Manager who connects project practice with curiosity about people, processes, and tools. In my daily work I handle maintenance, implementation, and development projects, taking care of work structure, communication, and sensible decisions.",
    experienceTitle: "During my professional experience, I actively work with areas such as:",
    experienceItems: [
      "Leading maintenance and service projects",
      "Leading implementation projects",
      "Leading R&D development projects",
      "Creating BPMN business processes",
      "Team management",
      "Stakeholder management",
      "Creating and managing the backlog",
      "Resource management and planning",
      "Taking part in presales offer preparation"
    ],
    stats: [
      { value: "6", label: "Years of professional experience" },
      { value: "20+", label: "Projects led, including 3 end-to-end ERP implementations" }
    ],
    toolsTitle: "Tools and work areas",
    tools: [
      {
        title: "Project management tools",
        items: ["Jira", "Confluence", "MS Project", "Azure DevOps", "Trello", "Kanban"]
      },
      {
        title: "Graphic and website design tools",
        items: ["Figma", "Canva", "WebWave", "WordPress", "no-code tools"]
      },
      {
        title: "Administrative work tools",
        items: ["Microsoft 365", "Excel", "PowerPoint", "Word", "SharePoint"]
      },
      {
        title: "Other",
        items: ["BPMN", "backlog refinement", "risk matrix", "stakeholder matrix", "project workshops"]
      }
    ],
    toolLogosTitle: "Tool graphics from the source page",
    toolLogos: [
      { label: "Canva", src: "/images/about/canva.png" },
      { label: "WebWave", src: "/images/about/webwave.png" },
      { label: "Figma", src: "/images/about/figma.png" },
      { label: "Microsoft Office", src: "/images/about/microsoft-office.png" },
      { label: "Jira", src: "/images/about/jira.png" },
      { label: "Azure DevOps", src: "/images/about/azure-devops.png" },
      { label: "Confluence", src: "/images/about/confluence.png" },
      { label: "Asana", src: "/images/about/asana.png" },
      { label: "MS Project", src: "/images/about/ms-project.png" },
      { label: "draw.io", src: "/images/about/drawio.png" },
      { label: "Discord", src: "/images/about/discord.jpg" },
      { label: "Slack", src: "/images/about/slack.png" },
      { label: "Mattermost", src: "/images/about/mattermost.png" }
    ],
    languagesTitle: "Languages",
    languages: [
      { level: "Native", label: "Polish", src: "/images/about/flag-poland.png" },
      { level: "B2+", label: "English", src: "/images/about/flag-uk.png" },
      { level: "Basic", label: "German", src: "/images/about/flag-germany.png" }
    ],
    additionalTitle: "Additional skills",
    additionalItems: [
      "Fully and independently creating the website you are viewing right now",
      "Creating a website for a log house in the mountains: babiogorskiazyl.pl",
      "Professional experience as an electronics technician"
    ],
    stackTitle: "Technology stack",
    stackItems: ["Next.js", "React", "TypeScript", "HTML", "CSS", "Sanity CMS", "Microsoft tools"],
    aiToolsTitle: "AI tools",
    aiTools: [
      { label: "OpenAI", src: "/images/about/openai.png" },
      { label: "Gemini", src: "/images/about/gemini.png" },
      { label: "Perplexity", src: "/images/about/perplexity.png" },
      { label: "Copilot", src: "/images/about/copilot.png" }
    ],
    certificatesTitle: "Certificate list",
    certificates: [
      { label: "PeopleCert Scrum Master I Certificate", src: "/images/about/scrum-master.png" },
      { label: "AgilePM Foundation", src: "/images/about/agilepm-foundation.png" },
      { label: "Project Management Professional (PMP)", src: "/images/about/pmp.png" }
    ],
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function AboutPage({ locale }: { locale: Locale }) {
  const copy = aboutCopy[locale];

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

      <section className="about-hero">
        <div>
          <p className="eyebrow">{copy.heroEyebrow}</p>
          <h1>{copy.heroTitle}</h1>
          <p className="lead">{copy.heroText}</p>
        </div>
        <div className="about-portrait">
          <img src="/images/about/mateusz-about.jpg" alt="Mateusz Florczak" />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>{copy.experienceTitle}</h2>
        </div>
        <ul className="feature-list">
          {copy.experienceItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="stats-band">
        {copy.stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="section">
        <div className="section-header">
          <h2>{copy.toolsTitle}</h2>
        </div>
        <div className="tools-grid">
          {copy.tools.map((group) => (
            <article className="tool-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="tag-list">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>{copy.toolLogosTitle}</h2>
        </div>
        <div className="logo-grid">
          {copy.toolLogos.map((logo) => (
            <figure className="logo-tile" key={logo.label}>
              <img src={logo.src} alt={logo.label} />
              <figcaption>{logo.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section split-section">
        <div>
          <h2>{copy.languagesTitle}</h2>
          <div className="language-list">
            {copy.languages.map((language) => (
              <div className="language-row" key={language.label}>
                <img src={language.src} alt="" />
                <strong>{language.level}</strong>
                <span>{language.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2>{copy.additionalTitle}</h2>
          <ul className="plain-list">
            {copy.additionalItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section split-section">
        <div>
          <h2>{copy.stackTitle}</h2>
          <div className="tag-list loose">
            {copy.stackItems.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
        <div>
          <h2>{copy.aiToolsTitle}</h2>
          <div className="mini-logo-grid">
            {copy.aiTools.map((tool) => (
              <figure className="logo-tile compact-logo" key={tool.label}>
                <img src={tool.src} alt={tool.label} />
                <figcaption>{tool.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>{copy.certificatesTitle}</h2>
        </div>
        <div className="certificate-list">
            {copy.certificates.map((certificate) => (
            <figure className="certificate-card" key={certificate.label}>
              <img src={certificate.src} alt={certificate.label} />
              <figcaption>{certificate.label}</figcaption>
            </figure>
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
