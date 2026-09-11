type Locale = "pl" | "en";

type Preference = {
  title: string;
  left: string;
  right: string;
};

type PersonalityType = {
  code: string;
  name: string;
  description: string;
  strength: string;
};

type TypeGroup = {
  title: string;
  types: PersonalityType[];
};

type MbtiCopy = {
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  backToBlog: string;
  category: string;
  title: string;
  date: string;
  lead: string;
  introTitle: string;
  introText: string[];
  preferencesTitle: string;
  preferences: Preference[];
  processTitle: string;
  processText: string;
  typesTitle: string;
  groups: TypeGroup[];
  workTitle: string;
  workItems: Array<{ title: string; description: string }>;
  noteTitle: string;
  noteText: string;
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, MbtiCopy> = {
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
    otherLocale: { label: "EN", href: "/en/myers-briggs-type-indicator-mbti-know-your-personality-type" },
    backToBlog: "Wróć do bloga",
    category: "Psychologia zespołu",
    title: "Myers-Briggs Type Indicator (MBTI®) - poznaj swój typ osobowości",
    date: "30 września 2025",
    lead:
      "MBTI® pomaga zrozumieć, jak ludzie postrzegają świat, podejmują decyzje i współpracują w zespole.",
    introTitle: "Czym jest MBTI®?",
    introText: [
      "Myers-Briggs Type Indicator (MBTI®) to jedno z najczęściej stosowanych narzędzi psychologicznych na świecie. Zostało opracowane przez Katharine Briggs i Isabel Myers w oparciu o teorię typów psychologicznych Carla Gustava Junga.",
      "MBTI® pomaga rozmawiać o preferencjach: źródłach energii, sposobie przetwarzania informacji, podejmowaniu decyzji i stylu organizacji pracy. W projektach może wspierać lepszą komunikację, dopasowanie zadań i zrozumienie różnic w zespole."
    ],
    preferencesTitle: "Cztery pary preferencji MBTI®",
    preferences: [
      {
        title: "Energia",
        left: "Ekstrawersja (E): czerpanie energii z interakcji z innymi.",
        right: "Introwersja (I): skupienie na świecie wewnętrznym i refleksji."
      },
      {
        title: "Percepcja",
        left: "Sensing (S): koncentracja na faktach, danych i konkretach.",
        right: "Intuition (N): preferowanie idei, wzorców i przyszłych możliwości."
      },
      {
        title: "Decyzje",
        left: "Thinking (T): decyzje oparte na logice i analizie.",
        right: "Feeling (F): decyzje uwzględniające wartości i wpływ na innych."
      },
      {
        title: "Styl życia",
        left: "Judging (J): zamiłowanie do planowania, struktur i porządku.",
        right: "Perceiving (P): elastyczność, otwartość na zmiany i nowe opcje."
      }
    ],
    processTitle: "Jak działa MBTI®?",
    processText:
      "Kwestionariusz preferencji zwykle obejmuje zestaw pytań, których wynik wskazuje preferencje w każdej z czterech par. Efektem jest czteroliterowy kod, na przykład ENTJ, ISFP albo INFJ. Każdy kod opisuje określony profil preferencji, a nie pełną diagnozę osobowości.",
    typesTitle: "16 typów osobowości MBTI®",
    groups: [
      {
        title: "Analitycy (NT - Intuicja + Myślenie)",
        types: [
          { code: "ENTP", name: "Innowator", description: "Energiczny, pomysłowy, nie lubi rutyny i chętnie kwestionuje status quo.", strength: "Kreatywny lider zmian." },
          { code: "INTP", name: "Logik", description: "Introwertyczny analityk, ceni logikę, koncepcje i rozwiązywanie złożonych problemów.", strength: "Silny w analizie i strategii." },
          { code: "ENTJ", name: "Dowódca", description: "Naturalny lider, decyzyjny, skupiony na celach i organizowaniu pracy ludzi.", strength: "Bardzo dobry w zarządzaniu projektami." },
          { code: "INTJ", name: "Strateg", description: "Wizjoner z planem, działa długofalowo, niezależnie i z mocnym poczuciem celu.", strength: "Dobry w planowaniu i wyzwaniach intelektualnych." }
        ]
      },
      {
        title: "Dyplomaci (NF - Intuicja + Uczucie)",
        types: [
          { code: "ENFP", name: "Inspirator", description: "Optymista, towarzyski, ceni wolność, kreatywność i działanie z pasją.", strength: "Motywuje innych i wnosi energię." },
          { code: "INFP", name: "Marzyciel", description: "Introwertyk z silnym systemem wartości, wrażliwy, idealistyczny i nastawiony na harmonię.", strength: "Dobry mentor i uważny słuchacz." },
          { code: "ENFJ", name: "Protagonista", description: "Charyzmatyczny lider, troszczy się o innych i dobrze buduje relacje.", strength: "Potrafi jednoczyć zespół." },
          { code: "INFJ", name: "Doradca", description: "Cichy wizjoner, głęboko empatyczny, pomaga innym rozwijać potencjał.", strength: "Łączy strategię z uważnością na ludzi." }
        ]
      },
      {
        title: "Strażnicy (SJ - Zmysły + Osądzanie)",
        types: [
          { code: "ESTJ", name: "Menedżer", description: "Praktyczny, zorganizowany, ceni struktury i sprawne działanie.", strength: "Silny w operacjach i zarządzaniu." },
          { code: "ISTJ", name: "Inspektor", description: "Rzetelny, logiczny, lojalny i działający zgodnie z zasadami.", strength: "Dokładny analityk procesów." },
          { code: "ESFJ", name: "Opiekun", description: "Towarzyski, troskliwy, pomocny i nastawiony na dobrą atmosferę.", strength: "Wspiera obsługę klienta, HR i współpracę." },
          { code: "ISFJ", name: "Obrońca", description: "Spokojny, lojalny, empatyczny i skoncentrowany na potrzebach innych.", strength: "Chroni zespół i kulturę organizacji." }
        ]
      },
      {
        title: "Odkrywcy (SP - Zmysły + Percepcja)",
        types: [
          { code: "ESTP", name: "Wykonawca", description: "Energetyczny, odważny, działa tu i teraz oraz szybko reaguje.", strength: "Dobry w sprzedaży i sytuacjach kryzysowych." },
          { code: "ISTP", name: "Mechanik", description: "Introwertyczny praktyk, lubi rozumieć, jak coś działa, ceni niezależność i logikę.", strength: "Świetny diagnostyk i specjalista techniczny." },
          { code: "ESFP", name: "Animator", description: "Żywy, otwarty, towarzyski i skłonny do improwizacji.", strength: "Wnosi energię do wydarzeń i pracy z ludźmi." },
          { code: "ISFP", name: "Artysta", description: "Cichy indywidualista, zmysłowy, empatyczny i intuicyjny.", strength: "Wrażliwy twórca i współpracownik." }
        ]
      }
    ],
    workTitle: "Zastosowanie MBTI® w pracy i projektach",
    workItems: [
      { title: "Zarządzanie zespołem", description: "Lepsze dopasowanie ról do stylów pracy i preferencji komunikacyjnych." },
      { title: "Rozwiązywanie konfliktów", description: "Większa świadomość różnic między członkami zespołu." },
      { title: "Rozwój talentów", description: "Rozmowa o mocnych stronach, obszarach rozwoju i preferowanym środowisku pracy." },
      { title: "Komunikacja", description: "Dostosowanie języka, formy przekazu i sposobu podejmowania decyzji." }
    ],
    noteTitle: "Ważna uwaga",
    noteText:
      "MBTI® warto traktować jako punkt wyjścia do rozmowy o preferencjach, a nie jako etykietę lub jedyne kryterium decyzji kadrowych. Ludzie są bardziej złożeni niż czteroliterowy kod.",
    summaryTitle: "Podsumowanie",
    summaryText:
      "Myers-Briggs Type Indicator pomaga poznawać siebie i innych. W pracy projektowej może wspierać komunikację, współpracę i dopasowanie ról, jeśli jest używany rozsądnie i z szacunkiem do różnic między ludźmi.",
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
    otherLocale: { label: "PL", href: "/pl/myers-briggs-type-indicator-mbti-poznaj-swoj-typ-osobowosci" },
    backToBlog: "Back to blog",
    category: "Team psychology",
    title: "Myers-Briggs Type Indicator (MBTI®) - know your personality type",
    date: "September 30, 2025",
    lead:
      "MBTI® helps understand how people perceive the world, make decisions, and collaborate in a team.",
    introTitle: "What is MBTI®?",
    introText: [
      "Myers-Briggs Type Indicator (MBTI®) is one of the most commonly used psychological tools in the world. It was developed by Katharine Briggs and Isabel Myers based on Carl Gustav Jung's theory of psychological types.",
      "MBTI® supports conversations about preferences: energy sources, information processing, decision-making, and work organization style. In projects, it can support better communication, task fit, and understanding of team differences."
    ],
    preferencesTitle: "Four MBTI® preference pairs",
    preferences: [
      {
        title: "Energy",
        left: "Extraversion (E): gaining energy from interaction with others.",
        right: "Introversion (I): focusing on the inner world and reflection."
      },
      {
        title: "Perception",
        left: "Sensing (S): focusing on facts, data, and concrete details.",
        right: "Intuition (N): preferring ideas, patterns, and future possibilities."
      },
      {
        title: "Decisions",
        left: "Thinking (T): making decisions based on logic and analysis.",
        right: "Feeling (F): considering values and the impact of decisions on others."
      },
      {
        title: "Lifestyle",
        left: "Judging (J): preference for planning, structure, and order.",
        right: "Perceiving (P): flexibility, openness to change, and new options."
      }
    ],
    processTitle: "How does MBTI® work?",
    processText:
      "The preference questionnaire usually contains a set of questions whose result indicates preferences in each of the four pairs. The outcome is a four-letter code, such as ENTJ, ISFP, or INFJ. Each code describes a preference profile, not a complete personality diagnosis.",
    typesTitle: "16 MBTI® personality types",
    groups: [
      {
        title: "Analysts (NT - Intuition + Thinking)",
        types: [
          { code: "ENTP", name: "Innovator", description: "Energetic, inventive, dislikes routine, and enjoys questioning the status quo.", strength: "Creative change leader." },
          { code: "INTP", name: "Logician", description: "Introverted analyst who values logic, concepts, and solving complex problems.", strength: "Strong in analysis and strategy." },
          { code: "ENTJ", name: "Commander", description: "Natural leader, decisive, goal-focused, and good at organizing people.", strength: "Very effective in project management." },
          { code: "INTJ", name: "Strategist", description: "Visionary with a plan, long-term oriented, independent, and purposeful.", strength: "Strong in planning and intellectual challenges." }
        ]
      },
      {
        title: "Diplomats (NF - Intuition + Feeling)",
        types: [
          { code: "ENFP", name: "Inspirer", description: "Optimistic, sociable, values freedom, creativity, and passionate action.", strength: "Motivates others and brings energy." },
          { code: "INFP", name: "Dreamer", description: "Introvert with a strong value system, sensitive, idealistic, and harmony-oriented.", strength: "Good mentor and careful listener." },
          { code: "ENFJ", name: "Protagonist", description: "Charismatic leader who cares about others and builds relationships well.", strength: "Can unite a team." },
          { code: "INFJ", name: "Counselor", description: "Quiet visionary, deeply empathetic, and focused on helping others grow.", strength: "Combines strategy with attention to people." }
        ]
      },
      {
        title: "Guardians (SJ - Sensing + Judging)",
        types: [
          { code: "ESTJ", name: "Manager", description: "Practical, organized, values structure and efficient action.", strength: "Strong in operations and management." },
          { code: "ISTJ", name: "Inspector", description: "Reliable, logical, loyal, and rule-oriented.", strength: "Precise process analyst." },
          { code: "ESFJ", name: "Caregiver", description: "Sociable, caring, helpful, and focused on a good atmosphere.", strength: "Supports customer service, HR, and collaboration." },
          { code: "ISFJ", name: "Defender", description: "Calm, loyal, empathetic, and focused on others' needs.", strength: "Protects the team and organizational culture." }
        ]
      },
      {
        title: "Explorers (SP - Sensing + Perceiving)",
        types: [
          { code: "ESTP", name: "Executor", description: "Energetic, brave, present-focused, and fast to react.", strength: "Good in sales and crisis situations." },
          { code: "ISTP", name: "Mechanic", description: "Introverted practitioner who likes understanding how things work and values independence and logic.", strength: "Excellent diagnostician and technical specialist." },
          { code: "ESFP", name: "Entertainer", description: "Lively, open, sociable, and prone to improvisation.", strength: "Brings energy to events and people-centered work." },
          { code: "ISFP", name: "Artist", description: "Quiet individualist, sensory, empathetic, and intuitive.", strength: "Sensitive creator and collaborator." }
        ]
      }
    ],
    workTitle: "Using MBTI® at work and in projects",
    workItems: [
      { title: "Team management", description: "Better matching of roles to work styles and communication preferences." },
      { title: "Conflict resolution", description: "Greater awareness of differences between team members." },
      { title: "Talent development", description: "A conversation about strengths, growth areas, and preferred work environment." },
      { title: "Communication", description: "Adjusting language, message format, and decision-making style." }
    ],
    noteTitle: "Important note",
    noteText:
      "MBTI® is best treated as a starting point for discussing preferences, not as a label or the only criterion for people decisions. Humans are more complex than a four-letter code.",
    summaryTitle: "Summary",
    summaryText:
      "Myers-Briggs Type Indicator helps people understand themselves and others. In project work, it can support communication, collaboration, and role fit when used thoughtfully and with respect for individual differences.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function MbtiArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/mbti.png"
              alt={locale === "pl" ? "Grafika przedstawiająca MBTI" : "Graphic showing MBTI"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            {t.introText.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="article-summary-box">
            <h2>{t.processTitle}</h2>
            <p>{t.processText}</p>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.preferencesTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.preferences.map((preference) => (
              <section className="formula-card" key={preference.title}>
                <span>{preference.title.slice(0, 2).toUpperCase()}</span>
                <h3>{preference.title}</h3>
                <p>{preference.left}</p>
                <p>{preference.right}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.typesTitle}</h2>
          </div>
          {t.groups.map((group) => (
            <div className="article-nested-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="formula-grid">
                {group.types.map((type) => (
                  <section className="formula-card" key={type.code}>
                    <span>{type.code}</span>
                    <h3>{type.name}</h3>
                    <p>{type.description}</p>
                    <strong>{type.strength}</strong>
                  </section>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.workTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.workItems.map((item) => (
              <section className="formula-card" key={item.title}>
                <span>{item.title.slice(0, 2).toUpperCase()}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div className="article-summary-box">
            <h2>{t.noteTitle}</h2>
            <p>{t.noteText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.summaryTitle}</h2>
            <p>{t.summaryText}</p>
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
