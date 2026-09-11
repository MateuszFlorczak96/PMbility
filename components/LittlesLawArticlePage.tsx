import { MathFormula } from "./MathFormula";

type Locale = "pl" | "en";

type Variable = {
  symbol: string;
  name: string;
  description: string;
};

type LittlesLawCopy = {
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
  formulaTitle: string;
  formulaLead: string;
  variables: Variable[];
  applicationsTitle: string;
  applications: string[];
  exampleTitle: string;
  exampleText: string;
  exampleFormula: string;
  implicationsTitle: string;
  implications: string[];
  itExampleTitle: string;
  itExampleText: string;
  itExampleFormula: string;
  limitsTitle: string;
  limits: string[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, LittlesLawCopy> = {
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
    otherLocale: { label: "EN", href: "/en/littles-law-relationship-between-time-wip-and-throughput" },
    backToBlog: "Wróć do bloga",
    category: "Przepływ pracy",
    title: "Prawo Little’a - związek między czasem, WIP i przepustowością",
    date: "02 września 2025",
    lead:
      "Prawo Little’a to jedno z najprostszych i najważniejszych równań w analizie przepływu pracy. Pokazuje relację między liczbą zadań w toku, przepustowością i czasem realizacji.",
    introTitle: "Czym jest Prawo Little’a?",
    introText:
      "Prawo Little’a, sformułowane przez Johna D.C. Little’a w 1961 roku, wywodzi się z teorii kolejek, ale świetnie sprawdza się także w zarządzaniu projektami, produkcji, usługach i zespołach Agile. Pomaga zrozumieć, dlaczego nadmiar pracy w toku wydłuża czas dostarczania wartości.",
    formulaTitle: "Wzór Prawa Little’a",
    formulaLead:
      "Równanie działa najlepiej dla stabilnego systemu, w którym średni napływ pracy jest zbliżony do średniego odpływu.",
    variables: [
      { symbol: "L", name: "WIP", description: "Średnia liczba jednostek pracy w systemie." },
      { symbol: "λ", name: "Throughput", description: "Średnia liczba jednostek kończonych w jednostce czasu." },
      { symbol: "W", name: "Cycle time", description: "Średni czas przebywania jednostki w systemie." }
    ],
    applicationsTitle: "Zastosowanie",
    applications: [
      "zarządzanie projektami i zadaniami",
      "planowanie produkcji i logistyki",
      "optymalizacja procesów usługowych, np. help desk lub call center",
      "analiza przepływu pracy w Scrumie, Kanbanie i zespołach produktowych",
      "systemy informatyczne i przetwarzanie danych"
    ],
    exampleTitle: "Przykład obliczenia",
    exampleText:
      "Jeśli przez system przechodzi średnio 10 jednostek pracy na godzinę, a każda z nich spędza w systemie 2 godziny, to średni WIP wynosi 20 jednostek.",
    exampleFormula: "L = 10 x 2 = 20",
    implicationsTitle: "Implikacje praktyczne",
    implications: [
      "Zwiększanie WIP bez zwiększania throughputu zwykle wydłuża czas realizacji.",
      "Skracanie cycle time pozwala ograniczyć liczbę równoległych zadań w toku.",
      "Limity WIP zwiększają przewidywalność i ułatwiają zarządzanie pracą.",
      "Najlepsze efekty daje mierzenie trendów, a nie pojedynczych obserwacji."
    ],
    itExampleTitle: "Przykład z projektu IT",
    itExampleText:
      "Zespół pracuje nad 5 funkcjami jednocześnie i kończy średnio 1 funkcję dziennie. Cycle time wynosi 5 dni. Jeśli zespół ograniczy WIP do 2 zadań, czas realizacji może spaść, a wartość zacznie trafiać do użytkowników szybciej.",
    itExampleFormula: "W = L / λ",
    limitsTitle: "Ograniczenia modelu",
    limits: [
      "System powinien być w stanie względnej równowagi.",
      "Równanie opiera się na średnich i nie pokazuje krótkoterminowej zmienności.",
      "Zakłada brak strat, czyli jednostki pracy nie znikają z systemu.",
      "W praktyce warto łączyć je z CFD, WIP aging i rozkładem cycle time."
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Prawo Little’a pomaga zobaczyć, że przepływ pracy jest systemem naczyń połączonych. Wystarczą trzy zmienne, aby lepiej rozumieć przeciążenie, przewidywalność i czas dostarczania wartości.",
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
    otherLocale: { label: "PL", href: "/pl/prawo-littlea-zwiazek-miedzy-czasem-wip-i-przepustowoscia" },
    backToBlog: "Back to blog",
    category: "Workflow",
    title: "Little’s Law - the relationship between time, WIP, and throughput",
    date: "September 2, 2025",
    lead:
      "Little’s Law is one of the simplest and most important equations in flow analysis. It shows the relationship between work in progress, throughput, and cycle time.",
    introTitle: "What is Little’s Law?",
    introText:
      "Little’s Law, formulated by John D.C. Little in 1961, comes from queueing theory, but it is highly useful in project management, production, services, and Agile teams. It helps explain why too much work in progress extends the time needed to deliver value.",
    formulaTitle: "Little’s Law formula",
    formulaLead:
      "The equation works best for a stable system where the average inflow of work is close to the average outflow.",
    variables: [
      { symbol: "L", name: "WIP", description: "Average number of work items in the system." },
      { symbol: "λ", name: "Throughput", description: "Average number of items completed per unit of time." },
      { symbol: "W", name: "Cycle time", description: "Average time an item spends in the system." }
    ],
    applicationsTitle: "Applications",
    applications: [
      "project and task management",
      "production and logistics planning",
      "service process optimization, such as help desks or call centers",
      "workflow analysis in Scrum, Kanban, and product teams",
      "information systems and data processing"
    ],
    exampleTitle: "Calculation example",
    exampleText:
      "If an average of 10 work items flows through the system per hour and each item spends 2 hours in the system, the average WIP is 20 items.",
    exampleFormula: "L = 10 x 2 = 20",
    implicationsTitle: "Practical implications",
    implications: [
      "Increasing WIP without increasing throughput usually extends cycle time.",
      "Reducing cycle time helps limit the number of parallel work items.",
      "WIP limits increase predictability and make work easier to manage.",
      "The strongest insight comes from trends, not isolated observations."
    ],
    itExampleTitle: "Example from an IT project",
    itExampleText:
      "A team works on 5 features at the same time and completes 1 feature per day on average. Cycle time is 5 days. If the team limits WIP to 2 items, delivery time may drop and value can reach users faster.",
    itExampleFormula: "W = L / λ",
    limitsTitle: "Model limitations",
    limits: [
      "The system should be in a relatively stable state.",
      "The equation uses averages and does not show short-term variability.",
      "It assumes no losses, meaning work items do not disappear from the system.",
      "In practice, combine it with CFD, WIP aging, and cycle time distributions."
    ],
    summaryTitle: "Summary",
    summaryText:
      "Little’s Law shows that workflow is a connected system. With only three variables, it becomes easier to understand overload, predictability, and time to deliver value.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function LittlesLawArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/littles-law.png"
              alt={locale === "pl" ? "Grafika przedstawiająca Prawo Little’a" : "Graphic showing Little’s Law"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.formulaTitle}</h2>
            <p>{t.formulaLead}</p>
            <MathFormula value="L = λ x W" />
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.formulaTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.variables.map((variable) => (
              <section className="formula-card" key={variable.symbol}>
                <span>{variable.symbol}</span>
                <h3>{variable.name}</h3>
                <p>{variable.description}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.applicationsTitle}</h2>
            <ul className="article-compact-list">
              {t.applications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="article-summary-box">
            <h2>{t.exampleTitle}</h2>
            <p>{t.exampleText}</p>
            <MathFormula value={t.exampleFormula} />
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.implicationsTitle}</h2>
            <ul className="article-compact-list">
              {t.implications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="article-summary-box">
            <h2>{t.itExampleTitle}</h2>
            <p>{t.itExampleText}</p>
            <MathFormula value={t.itExampleFormula} />
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.limitsTitle}</h2>
            <ul className="article-compact-list">
              {t.limits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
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
