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
    metaTitle: "PMbility - Projekty, pasja, życie | Mateusz Florczak, Project Manager",
    metaDescription:
      "Poznaj PMbility - osobistą przestrzeń Mateusza, Project Managera z certyfikatem PMP.",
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
    heroTitle: "Bo życie, to jeden wielki projekt",
    heroText:
      "Cześć, jestem Mateusz. Ta strona to miejsce o moim doświadczeniu, przemyśleniach i sytuacjach związanych z prowadzeniem projektów. Chcę pokazać, że każdy z nas prowadzi projekty na swój sposób: od negocjacji z trudnym klientem, przez rozmowy z dzieckiem o pójściu do szkoły, po zarządzanie ryzykiem i codzienne decyzje. Udanej eksploracji.",
    primaryCta: "Pogadajmy",
    secondaryCta: "LinkedIn",
    storyTitle: "Management w praktyce, nie tylko w slajdach",
    storyIntro:
      "PMbility łączy zawodowe zarządzanie projektami z codziennym życiem, bo planowanie, ryzyko, komunikacja i decyzje pojawiają się dużo częściej niż tylko na statusach projektowych.",
    cards: [
      {
        title: "Życie jako projekt",
        body:
          "Największe doświadczenie zbieram od prawie 30 lat: przyjście na świat, relacje, oświadczyny, ślub, rodzina i codzienne decyzje, które wpływają na teraz oraz na długoterminowe plany.",
        image: "/images/home/private-life.jpg"
      },
      {
        title: "Doświadczenie zawodowe",
        body:
          "Ponad 3 lata ciągłości zawodowej w świecie managementu pozwoliły mi zdobyć certyfikat PMP. Pracuję jako Project Manager w dziale PMO w MS POS Poland S.A., prowadząc projekty wdrożeniowe ERP i CRM w rozwiązaniach Microsoft dla klientów z branż medycznej, farmaceutycznej, FMCG i fashion.",
        image: "/images/home/professional-work.jpg"
      },
      {
        title: "Rozwój i społeczność",
        body:
          "Regularnie poszerzam wiedzę przez szkolenia z managementu i rozwoju osobistego. Działam też jako wolontariusz w PMI Poland Chapter Łódź Branch, współorganizując konferencje, webinary i warsztaty.",
        image: "/images/home/community.jpg"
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
    metaTitle: "PMbility - Projects, passion, life | Mateusz Florczak, Project Manager",
    metaDescription:
      "Meet PMbility - Mateusz Florczak's personal space, created by a PMP-certified Project Manager.",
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
    heroTitle: "Because life is one big project",
    heroText:
      "Hi, I am Mateusz. This website is a place for my experience, reflections, and situations connected with running projects. I want to show that each of us runs projects in our own way: from negotiating with a difficult client, through conversations with a child about going to school, to risk management and everyday decisions. Enjoy exploring.",
    primaryCta: "Let's talk",
    secondaryCta: "LinkedIn",
    storyTitle: "Management in practice, not only in slides",
    storyIntro:
      "PMbility connects professional project management with everyday life, because planning, risk, communication, and decisions appear far more often than only during project status meetings.",
    cards: [
      {
        title: "Life as a project",
        body:
          "I have been collecting my biggest experience for almost 30 years: being born, relationships, proposing, getting married, family, and daily decisions that influence both the present and long-term plans.",
        image: "/images/home/private-life.jpg"
      },
      {
        title: "Professional experience",
        body:
          "More than 3 years of continuous professional experience in management allowed me to earn the PMP certification. I work as a Project Manager in the PMO department at MS POS Poland S.A., leading ERP and CRM implementation projects in Microsoft solutions for clients from the medical, pharmaceutical, FMCG, and fashion industries.",
        image: "/images/home/professional-work.jpg"
      },
      {
        title: "Growth and community",
        body:
          "I regularly expand my knowledge through training in management and personal development. I also volunteer with PMI Poland Chapter Lodz Branch, co-organizing conferences, webinars, and workshops.",
        image: "/images/home/community.jpg"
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

      <section className="hero">
        <div>
          <p className="eyebrow">{copy.heroEyebrow}</p>
          <h1>{copy.heroTitle}</h1>
          <p className="lead">{copy.heroText}</p>
          <div className="hero-actions">
            <a className="button" href="#contact">
              {copy.primaryCta}
            </a>
            <a className="button secondary" href="https://www.linkedin.com/in/mateusz-florczak/">
              {copy.secondaryCta}
            </a>
          </div>
        </div>
        <div className="portrait-wrap">
          <img
            className="portrait"
            src="/images/home/hero-mobile.webp"
            alt={locale === "pl" ? "Mateusz Florczak" : "Mateusz Florczak"}
          />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>{copy.storyTitle}</h2>
          <p>{copy.storyIntro}</p>
        </div>
        <div className="story-grid">
          {copy.cards.map((card) => (
            <article className="story-card" key={card.title}>
              <img src={card.image} alt="" />
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="contact">
        <img className="wide-photo" src="/images/home/baby-hand.jpg" alt="" />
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

      <footer className="footer">{copy.footer}</footer>
    </main>
  );
}
