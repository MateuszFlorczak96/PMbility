import { MathFormula } from "./MathFormula";

type Locale = "pl" | "en";

type Formula = {
  code: string;
  name: string;
  formula: string;
  description: string;
};

type PertArticleCopy = {
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  backToBlog: string;
  category: string;
  title: string;
  date: string;
  lead: string;
  calculatorLabel: string;
  calculatorHref: string;
  introTitle: string;
  introText: string;
  estimates: Array<{ code: string; label: string; text: string }>;
  formulasTitle: string;
  formulasLead: string;
  formulas: Formula[];
  exampleTitle: string;
  exampleIntro: string;
  exampleItems: Array<{ label: string; formula: string; result: string }>;
  benefitsTitle: string;
  benefits: string[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, PertArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/pert-formula-how-to-estimate-task-duration-in-projects" },
    backToBlog: "Wróć do bloga",
    category: "PERT",
    title: "Formuła PERT - jak precyzyjnie szacować czas trwania zadań w projekcie?",
    date: "10 lipca 2025",
    lead:
      "Skuteczne zarządzanie projektem to nie tylko kontrola kosztów i postępów, ale także realistyczne podejście do planowania czasu, szczególnie wtedy, gdy w grę wchodzi niepewność.",
    calculatorLabel: "Przejdź do kalkulatora PERT",
    calculatorHref: "/pl/pert",
    introTitle: "Czym jest PERT?",
    introText:
      "PERT, czyli Program Evaluation and Review Technique, to metoda estymacji czasu zadań projektowych. Zamiast opierać się na jednej liczbie, łączy trzy scenariusze i pozwala uzyskać bardziej wyważoną prognozę.",
    estimates: [
      { code: "O", label: "Optymistyczny czas", text: "Gdy wszystko pójdzie idealnie." },
      { code: "R", label: "Realistyczny czas", text: "Gdy praca przebiega normalnie i najbardziej prawdopodobnie." },
      { code: "P", label: "Pesymistyczny czas", text: "Gdy pojawiają się trudności i opóźnienia." }
    ],
    formulasTitle: "Kluczowe wzory w PERT",
    formulasLead: "Najważniejsze formuły pomagają nie tylko wyliczyć czas oczekiwany, ale także opisać poziom niepewności.",
    formulas: [
      {
        code: "E",
        name: "Czas oczekiwany",
        formula: "E = (O + 4 x R + P) / 6",
        description: "Główny wzór PERT. Nadaje największą wagę czasowi realistycznemu i daje zbalansowaną estymację."
      },
      {
        code: "V",
        name: "Wariancja czasu trwania",
        formula: "V = ((P - O) / 6)^2",
        description: "Miara niepewności. Im większa różnica między P i O, tym większa wariancja."
      },
      {
        code: "σ",
        name: "Odchylenie standardowe",
        formula: "σ = (P - O) / 6",
        description: "Pokazuje, jak bardzo rzeczywisty czas wykonania może odbiegać od czasu oczekiwanego."
      },
      {
        code: "T",
        name: "Trójpunktowa średnia",
        formula: "T = (O + R + P) / 3",
        description: "Prosta średnia z trzech wartości, używana przy dużej niepewności lub równym prawdopodobieństwie scenariuszy."
      },
      {
        code: "SD",
        name: "Odchylenie dla rozkładu trójkątnego",
        formula: "SD = sqrt((P - O)^2 / 18) lub SD = (P - O) / 4.24",
        description: "Alternatywna forma odchylenia zakładająca równomierniejszy rozkład prawdopodobieństwa."
      }
    ],
    exampleTitle: "Przykład zastosowania",
    exampleIntro: "Dla zadania z wartościami O = 2 dni, R = 5 dni i P = 8 dni otrzymujemy:",
    exampleItems: [
      { label: "Czas oczekiwany", formula: "E = (2 + 4 x 5 + 8) / 6", result: "5 dni" },
      { label: "Wariancja", formula: "V = ((8 - 2) / 6)^2", result: "1" },
      { label: "Odchylenie standardowe", formula: "σ = (8 - 2) / 6", result: "1" },
      { label: "Trójkątna estymacja", formula: "T = (2 + 5 + 8) / 3", result: "5 dni" },
      { label: "SD dla rozkładu trójkątnego", formula: "SD = (8 - 2) / 4.24", result: "≈ 1.42" }
    ],
    benefitsTitle: "Dlaczego warto stosować PERT?",
    benefits: [
      "Pozwala szacować czas dokładniej niż pojedyncza wartość.",
      "Uwzględnia niepewność i zmienność środowiska projektu.",
      "Ułatwia identyfikację zadań o wysokim ryzyku opóźnienia.",
      "Wspiera realistyczne planowanie harmonogramu i zasobów."
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "PERT jest szczególnie przydatny tam, gdzie trudno dokładnie przewidzieć czas wykonania zadań. Dzięki połączeniu kilku scenariuszy daje bardziej wiarygodne dane niż tradycyjna jednopunktowa estymacja.",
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
    otherLocale: { label: "PL", href: "/pl/formula-pert-jak-precyzyjnie-szacowac-czas-trwania-zadan-w-projekcie" },
    backToBlog: "Back to blog",
    category: "PERT",
    title: "PERT formula - how to estimate task duration in projects",
    date: "July 10, 2025",
    lead:
      "Effective project management is not only about controlling cost and progress. It also requires realistic time planning, especially when uncertainty is part of the work.",
    calculatorLabel: "Go to the PERT calculator",
    calculatorHref: "/en/pert",
    introTitle: "What is PERT?",
    introText:
      "PERT, or Program Evaluation and Review Technique, is a method for estimating task duration. Instead of relying on one number, it combines three scenarios to produce a more balanced forecast.",
    estimates: [
      { code: "O", label: "Optimistic time", text: "When everything goes ideally." },
      { code: "R", label: "Realistic time", text: "When work proceeds normally and most likely." },
      { code: "P", label: "Pessimistic time", text: "When difficulties and delays appear." }
    ],
    formulasTitle: "Key formulas in PERT",
    formulasLead: "The main formulas help calculate expected time and describe the level of uncertainty.",
    formulas: [
      {
        code: "E",
        name: "Expected Time",
        formula: "E = (O + 4 x R + P) / 6",
        description: "The main PERT formula. It gives the highest weight to realistic time and produces a balanced estimate."
      },
      {
        code: "V",
        name: "Duration variance",
        formula: "V = ((P - O) / 6)^2",
        description: "A measure of uncertainty. The larger the gap between P and O, the larger the variance."
      },
      {
        code: "σ",
        name: "Standard deviation",
        formula: "σ = (P - O) / 6",
        description: "Shows how much the actual duration may differ from the expected time."
      },
      {
        code: "T",
        name: "Three-point average",
        formula: "T = (O + R + P) / 3",
        description: "A simple average of three values, useful when uncertainty is high or all scenarios are similarly likely."
      },
      {
        code: "SD",
        name: "Triangle distribution standard deviation",
        formula: "SD = sqrt((P - O)^2 / 18) or SD = (P - O) / 4.24",
        description: "An alternative deviation formula assuming a more even distribution of probability."
      }
    ],
    exampleTitle: "Example",
    exampleIntro: "For a task with O = 2 days, R = 5 days, and P = 8 days, the results are:",
    exampleItems: [
      { label: "Expected time", formula: "E = (2 + 4 x 5 + 8) / 6", result: "5 days" },
      { label: "Variance", formula: "V = ((8 - 2) / 6)^2", result: "1" },
      { label: "Standard deviation", formula: "σ = (8 - 2) / 6", result: "1" },
      { label: "Triangle estimate", formula: "T = (2 + 5 + 8) / 3", result: "5 days" },
      { label: "Triangle distribution SD", formula: "SD = (8 - 2) / 4.24", result: "≈ 1.42" }
    ],
    benefitsTitle: "Why use PERT?",
    benefits: [
      "It estimates time more accurately than a single value.",
      "It accounts for uncertainty and variability in the project environment.",
      "It helps identify tasks with high delay risk.",
      "It supports realistic schedule and resource planning."
    ],
    summaryTitle: "Summary",
    summaryText:
      "PERT is especially useful where task duration is difficult to predict precisely. By combining several scenarios, it provides more reliable data than a traditional single-point estimate.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function PertArticlePage({ locale }: { locale: Locale }) {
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
              <a className="button" href={t.calculatorHref}>
                {t.calculatorLabel}
              </a>
            </div>
            <img
              className="article-hero-image"
              src="/images/blog/pert-formula.png"
              alt={locale === "pl" ? "Grafika przedstawiająca estymaty O, R i P w formule PERT" : "Graphic showing O, R, and P estimates in the PERT formula"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="estimate-grid">
            {t.estimates.map((item) => (
              <section key={item.code}>
                <span>{item.code}</span>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.formulasTitle}</h2>
            <p>{t.formulasLead}</p>
          </div>
          <div className="formula-grid">
            {t.formulas.map((item) => (
              <section className="formula-card" key={item.code}>
                <span>{item.code}</span>
                <h3>{item.name}</h3>
                <MathFormula value={item.formula} />
                <p>{item.description}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.exampleTitle}</h2>
            <p>{t.exampleIntro}</p>
            <ul className="plain-list">
              {t.exampleItems.map((item) => (
                <li className="example-formula-line" key={item.label}>
                  <span>{item.label}</span>
                  <MathFormula value={item.formula} />
                  <strong>= {item.result}</strong>
                </li>
              ))}
            </ul>
          </div>
          <div className="article-summary-box">
            <h2>{t.benefitsTitle}</h2>
            <ul className="article-compact-list">
              {t.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="article-summary-box wide">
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
