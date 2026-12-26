import { SiteNavigation } from "./SiteNavigation";
import { SiteImage } from "./SiteImage";
type Locale = "pl" | "en";

type HomeCopy = {
  locale: Locale;
  metaTitle: string;
  metaDescription: string;
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  primaryCta: string;
  secondaryCta: string;
  storyTitle: string;
  storyIntro: string;
  cards: Array<{ title: string; body: string; image: string }>;
  contactTitle: string;
  contactText: string;
  contactDetails: Array<{ label: string; href: string }>;
  footer: string;
};

export const homeCopy: Record<Locale, HomeCopy> = {
  pl: {
    locale: "pl",
    metaTitle: "PMbility — kalkulatory i narzędzia zarządzania projektami",
    metaDescription:
      "Bezpłatne kalkulatory EVM, PERT i CPM, macierz RACI oraz szablony zarządzania projektami. Praktyczne poradniki Mateusza Florczaka, PMP.",
    brandLine: "Projekty, pasja, życie",
    nav: [
      { label: "Strona główna", href: "/pl" },
      { label: "O mnie", href: "/pl/o-mnie" },
      { label: "Portfolio", href: "/pl/portfolio" },
      { label: "Blog", href: "/pl/blog" },
      { label: "Kontakt", href: "/pl/kontakt" },
      { label: "Kalkulatory", href: "/pl/kalkulatory" }
    ],
    otherLocale: { label: "EN", href: "/en" },
    heroEyebrow: "PMbility",
    heroTitle: "Praktyczne narzędzia zarządzania projektami",
    heroText:
      "Oblicz koszty i postęp projektu, oszacuj czas zadań i uporządkuj odpowiedzialność w zespole. Skorzystaj z bezpłatnych kalkulatorów, pobierz szablony i poznaj metody na praktycznych przykładach. Jestem Mateusz Florczak, Project Manager z certyfikatem PMP.",
    primaryCta: "Uruchom kalkulator",
    secondaryCta: "Zobacz poradniki",
    storyTitle: "Management w praktyce, nie tylko w slajdach",
    storyIntro:
      "PMbility łączy zawodowe zarządzanie projektami z codziennym życiem, bo planowanie, ryzyko, komunikacja i decyzje pojawiają się dużo częściej niż tylko na statusach projektowych.",
    cards: [
      {
        title: "Życie jako projekt",
        body:
          "Największe doświadczenie zbieram od prawie 30 lat: przyjście na świat, relacje, oświadczyny, ślub, rodzina i codzienne decyzje, które wpływają na teraz oraz na długoterminowe plany.",
        image: "/images/home/private-life.webp"
      },
      {
        title: "Doświadczenie zawodowe",
        body:
          "Jako Project Manager z certyfikatem PMP mam doświadczenie we wdrożeniach ERP i CRM. Łączę planowanie, zarządzanie ryzykiem i komunikację z praktycznymi narzędziami, które udostępniam w PMbility.",
        image: "/images/home/professional-work.webp"
      },
      {
        title: "Rozwój i społeczność",
        body:
          "Regularnie poszerzam wiedzę przez szkolenia z managementu i rozwoju osobistego. Działam też jako wolontariusz w PMI Poland Chapter Łódź Branch, współorganizując konferencje, webinary i warsztaty.",
        image: "/images/home/community.webp"
      }
    ],
    contactTitle: "Pogadajmy",
    contactText:
      "Jeśli mogę pomóc w zarządzaniu albo po prostu w poukładaniu pracy, napisz. Mogę przygotować harmonogram, backlog, tablicę kanban, macierz ryzyka, macierz interesariuszy, audyt procesów albo praktyczny warsztat z narzędzi do zarządzania projektami.",
    contactDetails: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mateusz-florczak/" },
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ],
    footer: "PMbility Mateusz Florczak"
  },
  en: {
    locale: "en",
    metaTitle: "PMbility — project management calculators and templates",
    metaDescription:
      "Free EVM, PERT and CPM calculators, RACI matrices and project templates. Practical guides by Mateusz Florczak, PMP.",
    brandLine: "Projects, passion, life",
    nav: [
      { label: "Home", href: "/en" },
      { label: "About me", href: "/en/o-mnie" },
      { label: "Portfolio", href: "/en/portfolio" },
      { label: "Blog", href: "/en/blog" },
      { label: "Contact", href: "/en/kontakt" },
      { label: "Calculators", href: "/en/kalkulatory" }
    ],
    otherLocale: { label: "PL", href: "/pl" },
    heroEyebrow: "PMbility",
    heroTitle: "Practical project management tools",
    heroText:
      "Track project costs and progress, estimate task durations and clarify team responsibilities. Use free calculators, download templates and learn through practical examples. I am Mateusz Florczak, a PMP-certified Project Manager.",
    primaryCta: "Open a calculator",
    secondaryCta: "Read the guides",
    storyTitle: "Management in practice, not only in slides",
    storyIntro:
      "PMbility connects professional project management with everyday life, because planning, risk, communication, and decisions appear far more often than only during project status meetings.",
    cards: [
      {
        title: "Life as a project",
        body:
          "I have been collecting my biggest experience for almost 30 years: being born, relationships, proposing, getting married, family, and daily decisions that influence both the present and long-term plans.",
        image: "/images/home/private-life.webp"
      },
      {
        title: "Professional experience",
        body:
          "I am a certified Project Management Professional (PMP) with experience in ERP and CRM implementations. On PMbility I share practical tools and explain project management methods through examples.",
        image: "/images/home/professional-work.webp"
      },
      {
        title: "Growth and community",
        body:
          "I regularly expand my knowledge through training in management and personal development. I also volunteer with PMI Poland Chapter Lodz Branch, co-organizing conferences, webinars, and workshops.",
        image: "/images/home/community.webp"
      }
    ],
    contactTitle: "Let's talk",
    contactText:
      "If I can help with management or simply with organizing work, write to me. I can prepare a schedule, backlog, kanban board, risk matrix, stakeholder matrix, process audit, or a practical workshop on project management tools.",
    contactDetails: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mateusz-florczak/" },
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ],
    footer: "PMbility Mateusz Florczak"
  }
};

export function HomePage({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];

  return (
    <main className="site-shell">
      <SiteNavigation locale={locale} brandLine={copy.brandLine} links={copy.nav} otherLocale={copy.otherLocale} />

      <section className="hero">
        <div>
          <p className="eyebrow">{copy.heroEyebrow}</p>
          <h1>{copy.heroTitle}</h1>
          <p className="lead">{copy.heroText}</p>
          <div className="hero-actions">
            <a className="button" href={`/${locale}/kalkulatory/`}>
              {copy.primaryCta}
            </a>
            <a className="button secondary" href={`/${locale}/blog/`}>
              {copy.secondaryCta}
            </a>
          </div>
        </div>
        <div className="portrait-wrap">
          <SiteImage             className="portrait"
            src="/images/home/hero-mobile.webp"
            alt={locale === "pl" ? "Mateusz Florczak" : "Mateusz Florczak"}
          />
        </div>
      </section>

      <section className="section"><h2>{locale === "pl" ? "Zacznij od narzędzia" : "Start with a tool"}</h2><div className="resource-links">{["evm","pert","macierz-raci"].map(tool => <a href={`/${locale}/${tool}/`} key={tool}>{tool === "macierz-raci" ? "RACI" : tool.toUpperCase()}</a>)}<a href={`/${locale}/materialy/`}>{locale === "pl" ? "Pobierz szablony" : "Download templates"}</a></div></section>
      <section className="section">
        <div className="section-header">
          <h2>{copy.storyTitle}</h2>
          <p>{copy.storyIntro}</p>
        </div>
        <div className="story-grid">
          {copy.cards.map((card) => (
            <article className="story-card" key={card.title}>
              <SiteImage src={card.image} alt="" />
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="contact">
        <SiteImage className="wide-photo" src="/images/home/baby-hand.webp" alt="" />
        <div className="contact-band">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>{copy.contactTitle}</h2>
            <p className="contact-text">{copy.contactText}</p>
          </div>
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
