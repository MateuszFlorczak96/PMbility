import { SiteNavigation } from "./SiteNavigation";
import { SiteImage } from "./SiteImage";
import { CertificateGallery } from "./CertificateGallery";
import dimensions from "@/data/image-dimensions.json";
import styles from "./AboutPage.module.css";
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
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const stackLogos = [
  { label: "ClickUp", src: "/images/about/clickup.svg" },
  { label: "Claude", src: "/images/about/claude.svg" },
  { label: "GitHub", src: "/images/about/github.svg" },
  { label: "Vercel", src: "/images/about/vercel.svg" },
  { label: "Sanity", src: "/images/about/sanity.svg" }
];

function logoSize(src: string) {
  if (src.endsWith(".svg")) return { width: 64, height: 64 };
  const size = (dimensions as Record<string, { width: number; height: number }>)[src];
  return size ? { width: Math.min(180, size.width / 2), height: Math.min(64, size.height / 2) } : {};
}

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
    experienceTitle: "Doświadczenie w praktyce",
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
        items: ["Jira", "Confluence", "MS Project", "Azure DevOps", "Trello", "ClickUp", "Kanban"]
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
    toolLogosTitle: "Narzędzia, z których korzystam",
    toolLogos: [
      { label: "Canva", src: "/images/about/canva.svg" },
      { label: "WebWave", src: "/images/about/webwave.webp" },
      { label: "Figma", src: "/images/about/figma.svg" },
      { label: "Microsoft Office", src: "/images/about/microsoft-office.webp" },
      { label: "Jira", src: "/images/about/jira.svg" },
      { label: "Azure DevOps", src: "/images/about/azuredevops.svg" },
      { label: "Confluence", src: "/images/about/confluence.svg" },
      { label: "Asana", src: "/images/about/asana.svg" },
      { label: "MS Project", src: "/images/about/ms-project.png" },
      { label: "draw.io", src: "/images/about/diagramsdotnet.svg" },
      { label: "Discord", src: "/images/about/discord.svg" },
      { label: "Slack", src: "/images/about/slack.svg" },
      { label: "Mattermost", src: "/images/about/mattermost.svg" }
    ],
    languagesTitle: "Języki",
    languages: [
      { level: "Ojczysty", label: "Polski", src: "/images/about/flag-poland.webp" },
      { level: "B2+", label: "Angielski", src: "/images/about/flag-uk.webp" },
      { level: "Podstawowy", label: "Niemiecki", src: "/images/about/flag-germany.webp" }
    ],
    additionalTitle: "Dodatkowe umiejętności",
    additionalItems: [
      "Pełne, samodzielne utworzenie strony, którą właśnie oglądasz",
      "Utworzenie strony dla domku z bali w górach: babiogorskiazyl.pl",
      "Doświadczenie zawodowe jako elektronik"
    ],
    stackTitle: "Stos technologiczny",
    stackItems: ["Next.js", "React", "TypeScript", "HTML", "CSS", "Sanity CMS", "GitHub", "Vercel", "ClickUp", "Claude", "narzędzia Microsoft"],
    aiToolsTitle: "Narzędzia AI",
    aiTools: [
      { label: "OpenAI", src: "/images/about/openai.webp" },
      { label: "Gemini", src: "/images/about/googlegemini.svg" },
      { label: "Perplexity", src: "/images/about/perplexity.svg" },
      { label: "Copilot", src: "/images/about/copilot.webp" },
      { label: "Claude", src: "/images/about/claude.svg" }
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
        items: ["Jira", "Confluence", "MS Project", "Azure DevOps", "Trello", "ClickUp", "Kanban"]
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
    toolLogosTitle: "Tools I work with",
    toolLogos: [
      { label: "Canva", src: "/images/about/canva.svg" },
      { label: "WebWave", src: "/images/about/webwave.webp" },
      { label: "Figma", src: "/images/about/figma.svg" },
      { label: "Microsoft Office", src: "/images/about/microsoft-office.webp" },
      { label: "Jira", src: "/images/about/jira.svg" },
      { label: "Azure DevOps", src: "/images/about/azuredevops.svg" },
      { label: "Confluence", src: "/images/about/confluence.svg" },
      { label: "Asana", src: "/images/about/asana.svg" },
      { label: "MS Project", src: "/images/about/ms-project.png" },
      { label: "draw.io", src: "/images/about/diagramsdotnet.svg" },
      { label: "Discord", src: "/images/about/discord.svg" },
      { label: "Slack", src: "/images/about/slack.svg" },
      { label: "Mattermost", src: "/images/about/mattermost.svg" }
    ],
    languagesTitle: "Languages",
    languages: [
      { level: "Native", label: "Polish", src: "/images/about/flag-poland.webp" },
      { level: "B2+", label: "English", src: "/images/about/flag-uk.webp" },
      { level: "Basic", label: "German", src: "/images/about/flag-germany.webp" }
    ],
    additionalTitle: "Additional skills",
    additionalItems: [
      "Fully and independently creating the website you are viewing right now",
      "Creating a website for a log house in the mountains: babiogorskiazyl.pl",
      "Professional experience as an electronics technician"
    ],
    stackTitle: "Technology stack",
    stackItems: ["Next.js", "React", "TypeScript", "HTML", "CSS", "Sanity CMS", "GitHub", "Vercel", "ClickUp", "Claude", "Microsoft tools"],
    aiToolsTitle: "AI tools",
    aiTools: [
      { label: "OpenAI", src: "/images/about/openai.webp" },
      { label: "Gemini", src: "/images/about/googlegemini.svg" },
      { label: "Perplexity", src: "/images/about/perplexity.svg" },
      { label: "Copilot", src: "/images/about/copilot.webp" },
      { label: "Claude", src: "/images/about/claude.svg" }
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
    <main className={`site-shell ${styles.about}`}>
      <SiteNavigation locale={locale} brandLine={copy.brandLine} links={copy.nav} otherLocale={copy.otherLocale} />

      <section className="about-hero">
        <div>
          <p className="eyebrow">{copy.heroEyebrow}</p>
          <h1>{copy.heroTitle}</h1>
          <p className="lead">{copy.heroText}</p>
        </div>
        <div className="about-portrait">
          <SiteImage src="/images/about/mateusz-about.webp" alt="Mateusz Florczak" />
        </div>
      </section>

      <CertificateGallery locale={locale} />
      <section className="section experience-clarity"><h2>{locale==='pl'?'Doświadczenie zawodowe a praca PM-a':'Professional experience and project management'}</h2><p>{locale==='pl'?'6 lat doświadczenia zawodowego obejmuje role techniczne i projektowe. Ponad 3 lata to doświadczenie w zarządzaniu projektami. Łączę znajomość technologii z pracą nad zakresem, ryzykiem i komunikacją.':'Six years of professional experience includes technical and project roles. Over three years relates to project management. I combine technology knowledge with scope, risk and communication work.'}</p><a href={`/${locale}/portfolio/`}>{locale==='pl'?'Zobacz obszary i realizacje →':'Explore areas and selected work →'}</a></section>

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
              <SiteImage src={logo.src} alt={logo.label} style={logoSize(logo.src)} />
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
                <SiteImage src={language.src} alt="" />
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
          <div className={styles.stackLogos}>
            {stackLogos.map((tool) => (
              <figure className="logo-tile compact-logo" key={tool.label}>
                <SiteImage src={tool.src} alt={tool.label} width={64} height={64} style={logoSize(tool.src)} />
                <figcaption>{tool.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div>
          <h2>{copy.aiToolsTitle}</h2>
          <div className="mini-logo-grid">
            {copy.aiTools.map((tool) => (
              <figure className="logo-tile compact-logo" key={tool.label}>
                <SiteImage src={tool.src} alt={tool.label} style={logoSize(tool.src)} />
                <figcaption>{tool.label}</figcaption>
              </figure>
            ))}
          </div>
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



