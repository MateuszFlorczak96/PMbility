type Locale = "pl" | "en";

type PowerType = {
  code: string;
  title: string;
  source: string;
  example: string;
  description: string;
  features: string[];
  application: string;
  note?: string;
};

type PowerTypesArticleCopy = {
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
  typesTitle: string;
  types: PowerType[];
  comparisonTitle: string;
  comparison: Array<{ type: string; source: string; advantage: string; risk: string }>;
  balanceTitle: string;
  balanceItems: Array<{ title: string; text: string }>;
  summaryTitle: string;
  summaryText: string;
  finalNote: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, PowerTypesArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/types-of-power-in-project-management-which-work-best" },
    backToBlog: "Wróć do bloga",
    category: "Przywództwo projektowe",
    title: "Rodzaje władzy w zarządzaniu projektami - które z nich działają najlepiej?",
    date: "12 sierpnia 2025",
    lead:
      "W zarządzaniu projektami władza nie oznacza wyłącznie formalnej kontroli. Lider może wpływać na zespół przez stanowisko, relacje, wiedzę, nagrody lub konsekwencje. Kluczowe jest świadome dobranie formy wpływu do sytuacji.",
    introTitle: "Czym jest władza w kontekście zarządzania?",
    introText:
      "Władza to zdolność do wpływania na zachowanie innych osób. Może wynikać z pozycji w organizacji, autorytetu osobistego, kompetencji albo kontroli nad nagrodami i karami. Rozpoznanie źródła wpływu pomaga lepiej rozumieć dynamikę zespołu oraz poprawia komunikację lidera.",
    typesTitle: "5 kluczowych rodzajów władzy",
    types: [
      {
        code: "01",
        title: "Władza formalna",
        source: "Stanowisko lub tytuł w organizacji",
        example: "Kierownik projektu, dyrektor, sponsor",
        description: "Opiera się na strukturze hierarchicznej i jest przypisana do roli.",
        features: ["umożliwia podejmowanie decyzji", "porządkuje odpowiedzialność", "pomaga egzekwować obowiązki"],
        application: "Sprawdza się przy ustalaniu zakresu odpowiedzialności, akceptacji decyzji i nadawaniu kierunku pracy.",
        note: "Sama formalna pozycja nie buduje trwałego autorytetu. Wymaga wsparcia relacji i kompetencji."
      },
      {
        code: "02",
        title: "Władza referencyjna",
        source: "Charyzma, autorytet osobisty i relacje",
        example: "Mentor, inspirujący lider, osoba ciesząca się zaufaniem",
        description: "Wynika z uznania i sympatii. Ludzie dobrowolnie podążają za liderem, bo mu ufają.",
        features: ["wzmacnia lojalność", "buduje zaangażowanie", "działa dobrze w zespołach nastawionych na współpracę"],
        application: "Pomaga budować kulturę zaufania i wpływać bez ciągłego wydawania poleceń."
      },
      {
        code: "03",
        title: "Władza ekspercka",
        source: "Wiedza i kompetencje",
        example: "Specjalista, analityk, konsultant, lider techniczny",
        description: "Autorytet wynika z merytoryki. Lider staje się osobą, do której inni przychodzą po radę.",
        features: ["wzmacnia jakość decyzji", "działa nawet bez formalnej pozycji", "ułatwia mentoring"],
        application: "Szczególnie ważna przy decyzjach technicznych, analizie problemów i pracy z ekspertami."
      },
      {
        code: "04",
        title: "Władza nagradzająca",
        source: "Możliwość oferowania nagród",
        example: "Menedżer z budżetem, przełożony, lider przyznający uznanie",
        description: "Motywuje pozytywnie przez premie, wyróżnienia, rozwój lub dostęp do ciekawszych zadań.",
        features: ["wzmacnia pożądane zachowania", "może szybko zwiększyć motywację", "wymaga sprawiedliwości i przejrzystości"],
        application: "Dobrze działa przy wzmacnianiu dobrych praktyk, docenianiu postępów i budowaniu motywacji."
      },
      {
        code: "05",
        title: "Władza przymusu",
        source: "Możliwość nakładania kar lub konsekwencji",
        example: "Szef stosujący groźby, system kar, eskalacja dyscyplinarna",
        description: "Opiera się na strachu przed konsekwencjami. Może dawać szybkie efekty, ale obniża morale, jeśli jest nadużywana.",
        features: ["może zatrzymać kryzysowe zachowania", "daje krótkoterminową reakcję", "łatwo tworzy opór i spadek zaufania"],
        application: "Powinna być używana ostrożnie, głównie w sytuacjach kryzysowych lub gdy inne formy wpływu nie działają.",
        note: "To najmniej efektywna forma wpływu w projektach opartych na współpracy."
      }
    ],
    comparisonTitle: "Porównanie rodzajów władzy",
    comparison: [
      { type: "Formalna", source: "Pozycja w organizacji", advantage: "Jasność i struktura", risk: "Słaba motywacja bez relacji" },
      { type: "Referencyjna", source: "Charyzma i relacje", advantage: "Lojalność i zaangażowanie", risk: "Trudna do zbudowania bez autentyczności" },
      { type: "Ekspercka", source: "Wiedza i kompetencje", advantage: "Wysoki autorytet merytoryczny", risk: "Wąskie zastosowanie" },
      { type: "Nagradzająca", source: "Premie i uznanie", advantage: "Motywacja pozytywna", risk: "Kosztowność i krótkotrwałość" },
      { type: "Przymusu", source: "Strach przed karą", advantage: "Szybka reakcja w kryzysie", risk: "Opór i spadek morale" }
    ],
    balanceTitle: "Które typy działają najlepiej?",
    balanceItems: [
      { title: "Najtrwalszy wpływ", text: "Najczęściej daje połączenie władzy eksperckiej i referencyjnej, bo buduje autorytet oparty na zaufaniu oraz kompetencjach." },
      { title: "Porządek i decyzyjność", text: "Władza formalna jest potrzebna, ale powinna być narzędziem organizacji pracy, nie jedynym źródłem wpływu." },
      { title: "Ostrożnie z przymusem", text: "Przymus może pomóc w kryzysie, ale nadużywany niszczy zaangażowanie i kulturę współpracy." }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Skuteczny lider projektu potrafi balansować między różnymi formami wpływu. Najlepsze rezultaty pojawiają się wtedy, gdy formalna rola jest wsparta wiedzą, relacjami i sprawiedliwym wzmacnianiem dobrych zachowań.",
    finalNote: "Zadbaj o kompetencje i autentyczne relacje, a formalna władza stanie się narzędziem, a nie celem samym w sobie.",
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
    otherLocale: { label: "PL", href: "/pl/rodzaje-wladzy-w-zarzadzaniu-projektami-ktore-z-nich-dzialaja-najlepiej" },
    backToBlog: "Back to blog",
    category: "Project leadership",
    title: "Types of power in project management - which work best?",
    date: "August 12, 2025",
    lead:
      "In project management, power is not only formal control. A leader may influence the team through position, relationships, expertise, rewards, or consequences. The key is to choose the right form of influence for the situation.",
    introTitle: "What is power in a management context?",
    introText:
      "Power is the ability to influence other people's behavior. It may come from organizational position, personal authority, competence, or control over rewards and penalties. Recognizing the source of influence helps understand team dynamics and improve leadership communication.",
    typesTitle: "5 key types of power",
    types: [
      {
        code: "01",
        title: "Formal power",
        source: "Position or title in the organization",
        example: "Project manager, director, sponsor",
        description: "It is based on the hierarchy and attached to a specific role.",
        features: ["enables decision-making", "organizes responsibility", "helps enforce duties"],
        application: "Useful for assigning responsibility, approving decisions, and setting work direction.",
        note: "A formal position alone does not create lasting authority. It needs support from relationships and competence."
      },
      {
        code: "02",
        title: "Referent power",
        source: "Charisma, personal authority, and relationships",
        example: "Mentor, inspiring leader, trusted person",
        description: "It comes from recognition and trust. People willingly follow the leader because they value them.",
        features: ["strengthens loyalty", "builds engagement", "works well in collaboration-oriented teams"],
        application: "Helps build a culture of trust and influence without constant commands."
      },
      {
        code: "03",
        title: "Expert power",
        source: "Knowledge and competence",
        example: "Specialist, analyst, consultant, technical lead",
        description: "Authority comes from expertise. The leader becomes the person others approach for advice.",
        features: ["improves decision quality", "works even without a formal position", "supports mentoring"],
        application: "Especially important for technical decisions, problem analysis, and work with experts."
      },
      {
        code: "04",
        title: "Reward power",
        source: "Ability to offer rewards",
        example: "Manager with a budget, supervisor, leader giving recognition",
        description: "It motivates positively through bonuses, recognition, development, or access to more interesting tasks.",
        features: ["reinforces desired behaviors", "can quickly increase motivation", "requires fairness and transparency"],
        application: "Works well for reinforcing good practices, appreciating progress, and building motivation."
      },
      {
        code: "05",
        title: "Coercive power",
        source: "Ability to impose penalties or consequences",
        example: "A boss using threats, a penalty system, disciplinary escalation",
        description: "It is based on fear of consequences. It may create quick effects, but lowers morale when overused.",
        features: ["can stop crisis behaviors", "creates a short-term reaction", "easily creates resistance and loss of trust"],
        application: "Should be used carefully, mainly in crisis situations or when other forms of influence do not work.",
        note: "This is the least effective form of influence in projects based on collaboration."
      }
    ],
    comparisonTitle: "Comparison of power types",
    comparison: [
      { type: "Formal", source: "Organizational position", advantage: "Clarity and structure", risk: "Weak motivation without relationships" },
      { type: "Referent", source: "Charisma and relationships", advantage: "Loyalty and engagement", risk: "Difficult to build without authenticity" },
      { type: "Expert", source: "Knowledge and competence", advantage: "Strong subject-matter authority", risk: "Narrow application" },
      { type: "Reward", source: "Bonuses and recognition", advantage: "Positive motivation", risk: "Cost and short-term effect" },
      { type: "Coercive", source: "Fear of punishment", advantage: "Fast response in crisis", risk: "Resistance and lower morale" }
    ],
    balanceTitle: "Which types work best?",
    balanceItems: [
      { title: "Most sustainable influence", text: "Usually comes from combining expert and referent power, because it builds authority based on trust and competence." },
      { title: "Order and decision-making", text: "Formal power is necessary, but it should organize work rather than become the only source of influence." },
      { title: "Use coercion carefully", text: "Coercive power may help in a crisis, but overuse damages engagement and collaboration culture." }
    ],
    summaryTitle: "Summary",
    summaryText:
      "An effective project leader can balance different forms of influence. The best results appear when a formal role is supported by knowledge, relationships, and fair reinforcement of desired behaviors.",
    finalNote: "Build competence and authentic relationships, and formal power will become a tool rather than a goal in itself.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function PowerTypesArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/power-types.png"
              alt={locale === "pl" ? "Grafika przedstawiająca rodzaje władzy lidera" : "Graphic showing types of leader power"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.balanceTitle}</h2>
            <ul className="article-compact-list">
              {t.balanceItems.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong> - {item.text}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.typesTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.types.map((type) => (
              <section className="formula-card" key={type.code}>
                <span>{type.code}</span>
                <h3>{type.title}</h3>
                <strong>{type.source}</strong>
                <p>{type.description}</p>
                <p>
                  <strong>{locale === "pl" ? "Przykład:" : "Example:"}</strong> {type.example}
                </p>
                <ul className="article-compact-list">
                  {type.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <p>
                  <strong>{locale === "pl" ? "Zastosowanie:" : "Application:"}</strong> {type.application}
                </p>
                {type.note ? <strong>{type.note}</strong> : null}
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
                  <th>{locale === "pl" ? "Rodzaj władzy" : "Power type"}</th>
                  <th>{locale === "pl" ? "Źródło" : "Source"}</th>
                  <th>{locale === "pl" ? "Przewaga" : "Advantage"}</th>
                  <th>{locale === "pl" ? "Ryzyko" : "Risk"}</th>
                </tr>
              </thead>
              <tbody>
                {t.comparison.map((item) => (
                  <tr key={item.type}>
                    <td>{item.type}</td>
                    <td>{item.source}</td>
                    <td>{item.advantage}</td>
                    <td>{item.risk}</td>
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
