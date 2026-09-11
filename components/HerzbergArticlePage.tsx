type Locale = "pl" | "en";

type HerzbergArticleCopy = {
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
  factorsTitle: string;
  factors: Array<{ code: string; title: string; description: string; examples: string[]; note: string }>;
  comparisonTitle: string;
  comparison: Array<{ type: string; goal: string; presence: string; absence: string }>;
  practiceTitle: string;
  practice: Array<{ title: string; text: string }>;
  exampleTitle: string;
  exampleSituation: string;
  exampleActions: string[];
  exampleEffect: string;
  summaryTitle: string;
  summaryText: string;
  summaryPoints: string[];
  finalNote: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, HerzbergArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/herzbergs-motivation-theory-how-to-motivate-a-team-effectively" },
    backToBlog: "Wróć do bloga",
    category: "Motywacja zespołu",
    title: "Teoria motywacji Herzberga - jak skutecznie motywować zespół?",
    date: "07 sierpnia 2025",
    lead:
      "W zarządzaniu projektami i zespołami kluczowe jest zrozumienie, co naprawdę motywuje ludzi do pracy. Dwuczynnikowa teoria Herzberga pomaga oddzielić to, co zapobiega niezadowoleniu, od tego, co buduje zaangażowanie i rozwój.",
    introTitle: "Na czym polega teoria Herzberga?",
    introText:
      "Frederick Herzberg wyróżnił dwa typy czynników wpływających na satysfakcję z pracy: czynniki higieniczne oraz czynniki motywacyjne. Pierwsze tworzą bezpieczną bazę pracy, drugie uruchamiają długoterminową motywację.",
    factorsTitle: "Dwa typy czynników",
    factors: [
      {
        code: "H",
        title: "Czynniki higieniczne",
        description: "To elementy środowiska pracy. Ich obecność nie motywuje sama w sobie, ale ich brak prowadzi do frustracji i niezadowolenia.",
        examples: ["wynagrodzenie", "warunki pracy i ergonomia", "polityka firmy i administracja", "relacje z przełożonymi i współpracownikami", "poczucie bezpieczeństwa i stabilność zatrudnienia"],
        note: "Zadbaj o dobre warunki pracy, ale pamiętaj, że samo wynagrodzenie nie wystarczy, by zespół był naprawdę zmotywowany."
      },
      {
        code: "M",
        title: "Czynniki motywacyjne",
        description: "To elementy samej pracy i jej znaczenia, które prowadzą do zaangażowania, ambicji i chęci rozwoju.",
        examples: ["osiągnięcia i poczucie sukcesu", "uznanie i docenienie wysiłku", "interesująca i wartościowa treść pracy", "możliwości rozwoju i awansu", "odpowiedzialność oraz autonomia"],
        note: "To właśnie motywatory sprawiają, że ludzie chcą się rozwijać i wkładają w pracę coś więcej niż tylko obowiązek."
      }
    ],
    comparisonTitle: "Zestawienie porównawcze",
    comparison: [
      { type: "Higieniczne", goal: "Zapobieganie frustracji", presence: "Neutralny efekt: brak niezadowolenia", absence: "Niezadowolenie i frustracja" },
      { type: "Motywacyjne", goal: "Budowanie zaangażowania i satysfakcji", presence: "Motywacja i rozwój", absence: "Brak zaangażowania, ale niekoniecznie frustracja" }
    ],
    practiceTitle: "Jak stosować teorię Herzberga w praktyce?",
    practice: [
      { title: "Najpierw zadbaj o podstawy", text: "Zapewnij uczciwe wynagrodzenie, przejrzyste zasady i dobrą atmosferę. Usuń elementy powodujące niezadowolenie." },
      { title: "Potem motywuj przez rozwój", text: "Daj pracownikom wyzwania, autonomię, możliwość uczenia się i awansu. Doceniaj sukcesy oraz buduj kulturę feedbacku." },
      { title: "Nie myl motywacji z komfortem", text: "Podwyżka może zadziałać krótkoterminowo, ale rozwój, uznanie i odpowiedzialność są paliwem długoterminowym." }
    ],
    exampleTitle: "Przykład z projektu IT",
    exampleSituation: "Zespół programistów narzeka na przeciążenie i brak jasności w wymaganiach.",
    exampleActions: [
      "Poprawiono higienę pracy: zwiększono przejrzystość wymagań, zapewniono lepszy sprzęt i dodano osobę do zespołu.",
      "Dodano motywatory: lider wprowadził wyróżnienia tygodnia, przestrzeń na eksperymentowanie z technologiami i udział w hackathonach."
    ],
    exampleEffect: "Zespół nie tylko przestał narzekać, ale zaczął proponować ulepszenia i brać większą inicjatywę.",
    summaryTitle: "Podsumowanie",
    summaryText: "Teoria Herzberga to praktyczne narzędzie dla liderów i menedżerów projektów. Pokazuje, że:",
    summaryPoints: ["najpierw trzeba usunąć źródła niezadowolenia", "potem trzeba dodać czynniki, które naprawdę motywują"],
    finalNote: "Organizacja, która rozumie ten balans, buduje środowisko, w którym ludzie nie tylko pracują, ale chcą pracować.",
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
    otherLocale: { label: "PL", href: "/pl/teoria-motywacji-herzberga-jak-skutecznie-motywowac-zespol" },
    backToBlog: "Back to blog",
    category: "Team motivation",
    title: "Herzberg's motivation theory - how to motivate a team effectively",
    date: "August 7, 2025",
    lead:
      "In project and team management, understanding what truly motivates people is essential. Herzberg's two-factor theory separates what prevents dissatisfaction from what creates engagement and growth.",
    introTitle: "What is Herzberg's theory about?",
    introText:
      "Frederick Herzberg identified two types of factors that influence job satisfaction: hygiene factors and motivators. The first group creates a stable work foundation, while the second drives long-term motivation.",
    factorsTitle: "Two types of factors",
    factors: [
      {
        code: "H",
        title: "Hygiene factors",
        description: "These are elements of the work environment. Their presence does not motivate by itself, but their absence can cause frustration and dissatisfaction.",
        examples: ["salary", "working conditions and ergonomics", "company policy and administration", "relationships with managers and coworkers", "job security and employment stability"],
        note: "Take care of good working conditions, but remember that salary alone is not enough to make a team truly motivated."
      },
      {
        code: "M",
        title: "Motivators",
        description: "These are elements of the work itself and its meaning. They lead to engagement, ambition, and development.",
        examples: ["achievement and a sense of success", "recognition and appreciation", "interesting and meaningful work", "development and promotion opportunities", "responsibility and autonomy"],
        note: "Motivators are what make people want to grow and bring more than obligation into their work."
      }
    ],
    comparisonTitle: "Comparison",
    comparison: [
      { type: "Hygiene", goal: "Preventing frustration", presence: "Neutral effect: no dissatisfaction", absence: "Dissatisfaction and frustration" },
      { type: "Motivators", goal: "Building engagement and satisfaction", presence: "Motivation and growth", absence: "Lack of engagement, but not necessarily frustration" }
    ],
    practiceTitle: "How to apply Herzberg's theory",
    practice: [
      { title: "First, take care of the basics", text: "Provide fair pay, clear rules, and a healthy atmosphere. Remove factors that cause dissatisfaction." },
      { title: "Then motivate through growth", text: "Give people challenges, autonomy, learning opportunities, and career paths. Recognize success and build a feedback culture." },
      { title: "Do not confuse motivation with comfort", text: "A raise may work in the short term, but growth, recognition, and responsibility fuel long-term motivation." }
    ],
    exampleTitle: "IT project example",
    exampleSituation: "A development team complains about overload and unclear requirements.",
    exampleActions: [
      "Hygiene improved: requirements became clearer, equipment was upgraded, and an additional person joined the team.",
      "Motivators added: the leader introduced weekly recognition, space to experiment with technologies, and participation in hackathons."
    ],
    exampleEffect: "The team not only stopped complaining, but started proposing improvements and taking more initiative.",
    summaryTitle: "Summary",
    summaryText: "Herzberg's theory is a practical tool for leaders and project managers. It shows that:",
    summaryPoints: ["sources of dissatisfaction need to be removed first", "then factors that truly motivate should be added"],
    finalNote: "An organization that understands this balance creates an environment where people do not only work, but want to work.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function HerzbergArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/herzberg.png"
              alt={locale === "pl" ? "Grafika przedstawiająca teorię motywacji Herzberga" : "Graphic showing Herzberg's motivation theory"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.comparisonTitle}</h2>
            <div className="article-comparison-list compact">
              {t.comparison.map((item) => (
                <section key={item.type}>
                  <strong>{item.type}</strong>
                  <span>{item.goal}</span>
                  <em>{item.presence}</em>
                  <em>{item.absence}</em>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.factorsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.factors.map((factor) => (
              <section className="formula-card" key={factor.code}>
                <span>{factor.code}</span>
                <h3>{factor.title}</h3>
                <p>{factor.description}</p>
                <ul className="article-compact-list">
                  {factor.examples.map((example) => (
                    <li key={example}>{example}</li>
                  ))}
                </ul>
                <strong>{factor.note}</strong>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.practiceTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.practice.map((item, index) => (
              <section className="formula-card" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.exampleTitle}</h2>
            <p>{t.exampleSituation}</p>
            <ul className="plain-list">
              {t.exampleActions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </div>
          <div className="article-summary-box">
            <h2>{locale === "pl" ? "Efekt" : "Effect"}</h2>
            <p>{t.exampleEffect}</p>
          </div>
        </section>

        <section className="article-section">
          <div className="article-summary-box wide">
            <h2>{t.summaryTitle}</h2>
            <p>{t.summaryText}</p>
            <ul className="article-compact-list">
              {t.summaryPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p>{t.finalNote}</p>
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
