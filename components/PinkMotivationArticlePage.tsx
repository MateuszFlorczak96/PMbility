type Locale = "pl" | "en";

type Pillar = {
  name: string;
  englishName: string;
  description: string;
  projectUse: string[];
};

type SummaryRow = {
  pillar: string;
  meaning: string;
  projectUse: string;
};

type PinkMotivationCopy = {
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
  pillarsTitle: string;
  pillarsLead: string;
  pillars: Pillar[];
  summaryTitle: string;
  summaryRows: SummaryRow[];
  finalTitle: string;
  finalText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, PinkMotivationCopy> = {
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
    otherLocale: { label: "EN", href: "/en/daniel-pink-intrinsic-motivation-in-project-management" },
    backToBlog: "Wróć do bloga",
    category: "Motywacja i przywództwo",
    title: "Motywacja wewnętrzna wg Daniela Pinka w zarządzaniu projektami PMI",
    date: "03 października 2025",
    lead:
      "Daniel Pink pokazuje, że trwałe zaangażowanie zespołu opiera się na autonomii, mistrzostwie i celu.",
    introTitle: "Dlaczego motywacja wewnętrzna ma znaczenie?",
    introText:
      "Daniel Pink w książce „Drive: The Surprising Truth About What Motivates Us” wskazuje trzy główne filary motywacji wewnętrznej: autonomię, mistrzostwo i cel. W środowisku projektowym są one szczególnie ważne, bo pomagają budować odpowiedzialność, zaangażowanie i sens pracy zgodnie z podejściem PMI.",
    pillarsTitle: "Trzy filary motywacji wewnętrznej",
    pillarsLead:
      "Każdy filar odpowiada na inną potrzebę członka zespołu: wpływ na pracę, rozwój kompetencji oraz zrozumienie sensu projektu.",
    pillars: [
      {
        name: "Autonomia",
        englishName: "Autonomy",
        description:
          "Ludzie są bardziej zmotywowani, gdy mają kontrolę nad swoją pracą: co robią, kiedy to robią i jak to robią.",
        projectUse: [
          "Członkowie zespołu osiągają lepsze wyniki, gdy mają swobodę działania i samodzielność.",
          "Kierownik projektu wspiera autonomię przez delegowanie odpowiedzialności, unikanie mikrozarządzania i budowanie zaufania.",
          "Autonomia wzmacnia poczucie odpowiedzialności oraz zaangażowania."
        ]
      },
      {
        name: "Mistrzostwo",
        englishName: "Mastery",
        description:
          "Ludzie chcą się rozwijać i doskonalić w tym, co robią. Satysfakcję daje im widoczny postęp.",
        projectUse: [
          "Uczestnicy projektów mocniej angażują się, gdy mają przestrzeń do nauki i rozwoju kompetencji.",
          "Zadania dopasowane do poziomu trudności wspierają stan flow i długoterminową motywację.",
          "Kierownik projektu powinien tworzyć okazje do dzielenia się wiedzą i podnoszenia umiejętności."
        ]
      },
      {
        name: "Cel",
        englishName: "Purpose",
        description:
          "Ludzie pragną, aby ich praca miała głębszy sens i była częścią czegoś większego.",
        projectUse: [
          "Zespół projektowy potrzebuje rozumieć sens i wartość wykonywanych zadań.",
          "Kierownik projektu powinien komunikować wizję, uzasadnienie biznesowe i wpływ rezultatów projektu.",
          "Świadomość wpływu pracy na otoczenie zwiększa zaangażowanie i lojalność."
        ]
      }
    ],
    summaryTitle: "Filary Pinka w pigułce",
    summaryRows: [
      { pillar: "Autonomia", meaning: "Swoboda w działaniu", projectUse: "Delegowanie, zaufanie i brak mikrozarządzania" },
      { pillar: "Mistrzostwo", meaning: "Rozwój umiejętności", projectUse: "Wyzwania, nauka i ciągłe doskonalenie" },
      { pillar: "Cel", meaning: "Znaczenie pracy i poczucie wpływu", projectUse: "Komunikacja wizji i wartości biznesowej projektu" }
    ],
    finalTitle: "Podsumowanie",
    finalText:
      "Motywacja wewnętrzna nie polega wyłącznie na nagrodach i kontroli. W projektach dużo większą siłę ma środowisko, w którym ludzie mają wpływ na pracę, mogą się rozwijać i rozumieją, po co projekt istnieje.",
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
    otherLocale: { label: "PL", href: "/pl/motywacja-wewnetrzna-wg-daniela-pinka-w-zarzadzaniu-projektami-pmi" },
    backToBlog: "Back to blog",
    category: "Motivation and leadership",
    title: "Daniel Pink's intrinsic motivation in project management",
    date: "October 3, 2025",
    lead:
      "Daniel Pink shows that lasting team engagement is built on autonomy, mastery, and purpose.",
    introTitle: "Why does intrinsic motivation matter?",
    introText:
      "In „Drive: The Surprising Truth About What Motivates Us”, Daniel Pink describes three pillars of intrinsic motivation: autonomy, mastery, and purpose. In project environments, they are especially important because they help build ownership, engagement, and meaningful work in line with the PMI approach.",
    pillarsTitle: "Three pillars of intrinsic motivation",
    pillarsLead:
      "Each pillar addresses a different team member need: influence over work, skill development, and understanding the project’s purpose.",
    pillars: [
      {
        name: "Autonomy",
        englishName: "Autonomy",
        description:
          "People are more motivated when they have control over their work: what they do, when they do it, and how they do it.",
        projectUse: [
          "Team members perform better when they have freedom of action and independence.",
          "The project manager supports autonomy by delegating responsibility, avoiding micromanagement, and building trust.",
          "Autonomy strengthens ownership and engagement."
        ]
      },
      {
        name: "Mastery",
        englishName: "Mastery",
        description:
          "People want to grow and improve at what they do. Visible progress gives them satisfaction.",
        projectUse: [
          "Project participants are more engaged when they can learn and develop competencies.",
          "Tasks matched to challenge level and skill support flow and long-term motivation.",
          "The project manager should create opportunities for learning and knowledge sharing."
        ]
      },
      {
        name: "Purpose",
        englishName: "Purpose",
        description:
          "People want their work to have deeper meaning and be part of something larger.",
        projectUse: [
          "The project team needs to understand the meaning and value of its work.",
          "The project manager should communicate the vision, business case, and impact of project outcomes.",
          "Awareness of work impact increases engagement and loyalty."
        ]
      }
    ],
    summaryTitle: "Pink's pillars at a glance",
    summaryRows: [
      { pillar: "Autonomy", meaning: "Freedom of action", projectUse: "Delegation, trust, and no micromanagement" },
      { pillar: "Mastery", meaning: "Skill development", projectUse: "Challenges, learning, and continuous improvement" },
      { pillar: "Purpose", meaning: "Meaning and sense of impact", projectUse: "Communicating the project vision and business value" }
    ],
    finalTitle: "Summary",
    finalText:
      "Intrinsic motivation is not only about rewards and control. In projects, a much stronger force is an environment where people can influence their work, develop their abilities, and understand why the project matters.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function PinkMotivationArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/daniel-pink-motivation.png"
              alt={locale === "pl" ? "Grafika o motywacji wewnętrznej Daniela Pinka" : "Graphic about Daniel Pink's intrinsic motivation"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.finalTitle}</h2>
            <p>{t.finalText}</p>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.pillarsTitle}</h2>
            <p>{t.pillarsLead}</p>
          </div>
          <div className="formula-grid">
            {t.pillars.map((pillar, index) => (
              <section className="formula-card" key={pillar.name}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>
                  {pillar.name}
                  {locale === "pl" ? ` (${pillar.englishName})` : ""}
                </h3>
                <p>{pillar.description}</p>
                <ul className="article-compact-list">
                  {pillar.projectUse.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.summaryTitle}</h2>
          </div>
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  <th>{locale === "pl" ? "Filar" : "Pillar"}</th>
                  <th>{locale === "pl" ? "Co to oznacza?" : "What it means"}</th>
                  <th>{locale === "pl" ? "Jak wykorzystać w projekcie?" : "How to use it in a project"}</th>
                </tr>
              </thead>
              <tbody>
                {t.summaryRows.map((row) => (
                  <tr key={row.pillar}>
                    <td>{row.pillar}</td>
                    <td>{row.meaning}</td>
                    <td>{row.projectUse}</td>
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
