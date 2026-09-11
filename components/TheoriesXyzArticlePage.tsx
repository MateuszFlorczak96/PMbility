type Locale = "pl" | "en";

type TheoriesArticleCopy = {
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
  theoriesTitle: string;
  theories: Array<{ code: string; title: string; quote: string; assumptions: string[]; style: string[] }>;
  usageTitle: string;
  usageIntro: string;
  usageFactors: string[];
  usageExamples: Array<{ title: string; text: string }>;
  summaryTitle: string;
  summaryText: string;
  summaryPoints: string[];
  finalNote: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, TheoriesArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/theories-x-y-and-z-how-motivation-approaches-affect-management" },
    backToBlog: "Wróć do bloga",
    category: "Motywacja i zarządzanie",
    title: "Teorie X, Y i Z - jak różne podejścia do motywacji wpływają na zarządzanie?",
    date: "24 lipca 2025",
    lead:
      "W skutecznym zarządzaniu zespołem nie ma podejścia uniwersalnego. Styl kierowania i sposób motywowania pracowników powinien być dopasowany do ich potrzeb, wartości oraz kultury organizacyjnej.",
    introTitle: "Czym są teorie X, Y i Z?",
    introText:
      "Modele X, Y i Z opisują różne założenia dotyczące natury ludzkiej, motywacji oraz efektywnych stylów zarządzania. Teorie X i Y opracował Douglas McGregor, a Teoria Z rozwinęła ten kierunek, czerpiąc z japońskiego podejścia do zarządzania.",
    theoriesTitle: "Trzy spojrzenia na motywację",
    theories: [
      {
        code: "X",
        title: "Teoria X - kontrola i dyscyplina",
        quote: "Ludzie nie chcą pracować - trzeba ich do tego zmuszać.",
        assumptions: [
          "Pracownicy są z natury leniwi i unikają odpowiedzialności.",
          "Praca jest dla nich obowiązkiem, a nie źródłem satysfakcji.",
          "Potrzebują ścisłego nadzoru, jasnych poleceń oraz systemu nagród i kar."
        ],
        style: [
          "Styl hierarchiczny i top-down.",
          "Silne skupienie na kontroli i dyscyplinie.",
          "Przydatna w strukturach produkcyjnych lub przy powtarzalnych zadaniach."
        ]
      },
      {
        code: "Y",
        title: "Teoria Y - zaufanie i rozwój",
        quote: "Ludzie chcą pracować - trzeba im tylko dać szansę.",
        assumptions: [
          "Pracownicy są naturalnie zmotywowani do działania.",
          "Szukają poczucia sensu, samorealizacji i rozwoju.",
          "Chętnie podejmują odpowiedzialność, jeśli mają odpowiednie warunki."
        ],
        style: [
          "Styl partnerski i wspierający.",
          "Skupienie na zaufaniu, autonomii i rozwoju osobistym.",
          "Szczególnie skuteczna w środowiskach kreatywnych i projektowych."
        ]
      },
      {
        code: "Z",
        title: "Teoria Z - stabilność i zaangażowanie",
        quote: "Silna więź z firmą buduje lojalność i zaangażowanie.",
        assumptions: [
          "Wysoka lojalność i zaangażowanie pracowników.",
          "Długoterminowe zatrudnienie i inwestycja w relacje.",
          "Wspólne podejmowanie decyzji, rotacja zadań i ciągłe doskonalenie."
        ],
        style: [
          "Styl oparty na kulturze organizacyjnej i wspólnych wartościach.",
          "Silny, zintegrowany zespół.",
          "Promowanie szkoleń, rozwoju kariery i stabilności zatrudnienia."
        ]
      }
    ],
    usageTitle: "Kiedy stosować daną teorię?",
    usageIntro: "Nie ma jednej najlepszej teorii. Dobór podejścia zależy przede wszystkim od:",
    usageFactors: ["charakterystyki zespołu", "rodzaju wykonywanych zadań", "kultury organizacyjnej", "etapu rozwoju firmy"],
    usageExamples: [
      { title: "Teoria X", text: "Sprawdza się w sytuacjach kryzysowych lub tam, gdzie potrzebna jest szybka i bezwzględna egzekucja zadań." },
      { title: "Teoria Y", text: "Pasuje do nowoczesnych organizacji nastawionych na innowacje, współpracę i odpowiedzialność." },
      { title: "Teoria Z", text: "Ma zastosowanie w firmach o długofalowej strategii i silnej kulturze organizacyjnej." }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Teorie X, Y i Z pokazują, że skuteczne zarządzanie to sztuka dostosowania stylu do ludzi i kontekstu. Współczesne firmy często łączą elementy tych podejść, tworząc środowisko, które:",
    summaryPoints: ["motywuje, ale nie kontroluje nadmiernie", "angażuje, ale nie narzuca", "rozwija, ale też zapewnia stabilność"],
    finalNote: "Dobrze dobrana teoria zarządzania przekłada się na większe zaangażowanie, wyższą efektywność i mniejszą rotację pracowników.",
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
    otherLocale: { label: "PL", href: "/pl/teorie-x-y-i-z-jak-rozne-podejscia-do-motywacji-wplywaja-na-zarzadzanie" },
    backToBlog: "Back to blog",
    category: "Motivation and management",
    title: "Theories X, Y, and Z - how motivation approaches affect management",
    date: "July 24, 2025",
    lead:
      "There is no universal approach to effective team management. Leadership style and motivation methods should fit people's needs, values, and organizational culture.",
    introTitle: "What are theories X, Y, and Z?",
    introText:
      "Models X, Y, and Z describe different assumptions about human nature, motivation, and effective management styles. Theories X and Y were developed by Douglas McGregor, while Theory Z expanded the conversation with inspiration from Japanese management practices.",
    theoriesTitle: "Three perspectives on motivation",
    theories: [
      {
        code: "X",
        title: "Theory X - control and discipline",
        quote: "People do not want to work - they need to be forced.",
        assumptions: [
          "Employees are naturally lazy and avoid responsibility.",
          "Work is an obligation, not a source of satisfaction.",
          "They need close supervision, clear instructions, and a system of rewards and penalties."
        ],
        style: [
          "Hierarchical, top-down management.",
          "Strong focus on control and discipline.",
          "Useful in production structures or repetitive work."
        ]
      },
      {
        code: "Y",
        title: "Theory Y - trust and development",
        quote: "People want to work - they just need the right conditions.",
        assumptions: [
          "Employees are naturally motivated to act.",
          "They look for meaning, self-fulfillment, and growth.",
          "They are willing to take responsibility when the conditions support it."
        ],
        style: [
          "Partnership-based and supportive management.",
          "Focus on trust, autonomy, and personal development.",
          "Especially effective in creative and project environments."
        ]
      },
      {
        code: "Z",
        title: "Theory Z - stability and engagement",
        quote: "A strong bond with the company builds loyalty and commitment.",
        assumptions: [
          "High employee loyalty and engagement.",
          "Long-term employment and investment in relationships.",
          "Shared decision-making, task rotation, and continuous improvement."
        ],
        style: [
          "Management based on organizational culture and shared values.",
          "A strong, integrated team.",
          "Promotion of training, career development, and employment stability."
        ]
      }
    ],
    usageTitle: "When should each theory be used?",
    usageIntro: "There is no single best theory. The right approach depends mainly on:",
    usageFactors: ["team characteristics", "type of work", "organizational culture", "company maturity stage"],
    usageExamples: [
      { title: "Theory X", text: "Works in crisis situations or where fast and strict task execution is required." },
      { title: "Theory Y", text: "Fits modern organizations focused on innovation, collaboration, and responsibility." },
      { title: "Theory Z", text: "Applies to companies with a long-term strategy and strong organizational culture." }
    ],
    summaryTitle: "Summary",
    summaryText:
      "Theories X, Y, and Z show that effective management is the art of adapting leadership style to people and context. Modern companies often combine elements of these approaches to create an environment that:",
    summaryPoints: ["motivates without excessive control", "engages without imposing", "develops people while providing stability"],
    finalNote: "A well-chosen management approach can increase engagement, improve effectiveness, and reduce employee turnover.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function TheoriesXyzArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/theories-xyz.png"
              alt={locale === "pl" ? "Grafika przedstawiająca teorie X, Y i Z w zarządzaniu" : "Graphic showing theories X, Y, and Z in management"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.usageTitle}</h2>
            <p>{t.usageIntro}</p>
            <ul className="article-compact-list">
              {t.usageFactors.map((factor) => (
                <li key={factor}>{factor}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.theoriesTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.theories.map((theory) => (
              <section className="formula-card" key={theory.code}>
                <span>{theory.code}</span>
                <h3>{theory.title}</h3>
                <strong>{theory.quote}</strong>
                <ul className="article-compact-list">
                  {theory.assumptions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <ul className="article-compact-list">
                  {theory.style.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.usageTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.usageExamples.map((example) => (
              <section className="formula-card" key={example.title}>
                <span>{example.title.replace("Teoria ", "").replace("Theory ", "")}</span>
                <h3>{example.title}</h3>
                <p>{example.text}</p>
              </section>
            ))}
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
