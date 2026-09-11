type Locale = "pl" | "en";

type ArticleCard = {
  title: string;
  description: string;
};

type VsmCopy = {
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
  elementsTitle: string;
  elements: ArticleCard[];
  stepsTitle: string;
  steps: ArticleCard[];
  exampleTitle: string;
  exampleText: string;
  benefitsTitle: string;
  benefits: ArticleCard[];
  mistakesTitle: string;
  mistakes: ArticleCard[];
  summaryTitle: string;
  summaryText: string;
  leanLinkLabel: string;
  leanLinkHref: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, VsmCopy> = {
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
    otherLocale: { label: "EN", href: "/en/mapa-strumienia-wartosci-value-stream-mapping" },
    backToBlog: "Wróć do bloga",
    category: "Lean management",
    title: "Mapa Strumienia Wartości (VSM)",
    date: "03 października 2025",
    lead:
      "Jak analizować i usprawniać procesy? VSM to narzędzie wykorzystywane w zarządzaniu procesami, lean management i Six Sigma do analizy i optymalizacji przepływu pracy.",
    introTitle: "Co to jest Mapa Strumienia Wartości?",
    introText:
      "VSM pozwala zidentyfikować marnotrawstwo, czas przestoju, opóźnienia i inne nieefektywności w procesie od początku do końca. To graficzne odwzorowanie procesu, w którym analizowane są kroki dodające wartość, kroki niedodające wartości, przepływ materiałów i informacji, czas przetwarzania i oczekiwania oraz potencjalne usprawnienia. Narzędzie można stosować w produkcji, logistyce, usługach, administracji i IT.",
    elementsTitle: "Główne elementy mapy VSM",
    elements: [
      { title: "Etapy procesu", description: "Konkretne działania, przez które przechodzi produkt lub usługa." },
      { title: "Czas przetwarzania", description: "Rzeczywisty czas pracy nad produktem lub usługą." },
      { title: "Czas oczekiwania", description: "Przestoje między kolejnymi etapami procesu." },
      { title: "Przepływ informacji", description: "Komunikacja i przekaz informacji w procesie." },
      { title: "Marnotrawstwo", description: "Czynności niedodające wartości, takie jak nadprodukcja, błędy lub zbędny transport." },
      { title: "Cycle Time", description: "Czas pełnego wykonania jednego cyklu pracy." },
      { title: "Lead Time", description: "Czas od zamówienia do dostarczenia produktu lub usługi." }
    ],
    stepsTitle: "Jak stworzyć mapę strumienia wartości?",
    steps: [
      { title: "Zdefiniuj cel i zakres", description: "Określ, czy mapujesz cały proces produkcji, usługę czy tylko wybrane etapy." },
      { title: "Zidentyfikuj kroki", description: "Wypisz wszystkie kroki w procesie od zamówienia do dostawy." },
      { title: "Zbierz dane", description: "Uwzględnij czas trwania czynności, przestoje, przepływ materiałów i informacji." },
      { title: "Narysuj mapę", description: "Użyj standardowych symboli i strzałek pokazujących kolejność oraz zależności." },
      { title: "Przeanalizuj stan obecny", description: "Zidentyfikuj źródła marnotrawstwa i miejsca, w których proces traci płynność." },
      { title: "Opracuj stan przyszły", description: "Zaprojektuj usprawnienia, takie jak redukcja przestojów i lepszy przepływ informacji." }
    ],
    exampleTitle: "Przykład uproszczonej mapy VSM",
    exampleText:
      "Zamówienie klienta przechodzi przez produkcję, na przykład obróbkę i montaż, następnie kontrolę jakości, magazyn oraz wysyłkę. Taka mapa pozwala szybko zauważyć przestoje między etapami, błędy w komunikacji i zbędne zapasy w magazynie.",
    benefitsTitle: "Korzyści z VSM",
    benefits: [
      { title: "Lepsze zrozumienie procesu", description: "Mapa pokazuje, jak działa cały proces od początku do końca." },
      { title: "Identyfikacja strat", description: "Ułatwia wskazanie kroków niedodających wartości." },
      { title: "Optymalizacja przepływu", description: "Pomaga usprawnić przepływ materiałów i informacji." },
      { title: "Wsparcie Lean", description: "Ułatwia wdrażanie lean management w organizacji." },
      { title: "Krótszy czas i niższe koszty", description: "Pomaga skrócić czas realizacji oraz zredukować koszty procesu." }
    ],
    mistakesTitle: "Możliwe problemy widoczne na mapie",
    mistakes: [
      { title: "Przestoje między etapami", description: "Czas oczekiwania może być znacznie dłuższy niż sam czas wykonywania pracy." },
      { title: "Błędy w komunikacji", description: "Niejasny przepływ informacji powoduje opóźnienia i poprawki." },
      { title: "Zbędne zapasy", description: "Nadmierny magazyn lub praca w toku zamraża zasoby i maskuje problemy procesu." }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Mapa Strumienia Wartości pomaga analizować i usprawniać procesy, ponieważ pokazuje zarówno działania tworzące wartość, jak i miejsca, w których pojawia się marnotrawstwo. Dzięki temu łatwiej zaplanować konkretne usprawnienia zgodne z lean management.",
    leanLinkLabel: "Wróć do artykułu o Lean Management",
    leanLinkHref: "/pl/lean-management",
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
    otherLocale: { label: "PL", href: "/pl/mapa-strumienia-wartosci-value-stream-mapping" },
    backToBlog: "Back to blog",
    category: "Lean management",
    title: "Value Stream Mapping (VSM)",
    date: "October 3, 2025",
    lead:
      "How to analyze and improve processes? VSM is a tool used in process management, lean management, and Six Sigma to analyze and optimize workflow.",
    introTitle: "What is VSM?",
    introText:
      "VSM helps identify waste, downtime, delays, and other inefficiencies across the process from start to finish. It is a visual representation of a process that analyzes value-adding steps, non-value-adding steps, material and information flow, processing and waiting time, and potential improvements. It can be used in manufacturing, logistics, services, administration, and IT.",
    elementsTitle: "Main VSM map elements",
    elements: [
      { title: "Process stages", description: "Specific activities through which a product or service moves." },
      { title: "Processing time", description: "The actual time spent working on the product or service." },
      { title: "Waiting time", description: "Downtime between consecutive process stages." },
      { title: "Information flow", description: "Communication and information transfer in the process." },
      { title: "Waste", description: "Non-value-adding activities such as overproduction, defects, or unnecessary transport." },
      { title: "Cycle Time", description: "The time required to complete one full work cycle." },
      { title: "Lead Time", description: "The time from order to delivery of the product or service." }
    ],
    stepsTitle: "How to create a value stream map",
    steps: [
      { title: "Define goal and scope", description: "Decide whether you are mapping the full production process, a service, or selected stages." },
      { title: "Identify the steps", description: "List all process steps from order to delivery." },
      { title: "Collect data", description: "Include activity duration, downtime, material flow, and information flow." },
      { title: "Draw the map", description: "Use standard symbols and arrows to show sequence and dependencies." },
      { title: "Analyze the current state", description: "Identify waste sources and places where the process loses flow." },
      { title: "Design the future state", description: "Plan improvements such as downtime reduction and better information flow." }
    ],
    exampleTitle: "Simplified VSM example",
    exampleText:
      "A customer order moves through production, for example processing and assembly, then quality control, warehouse, and shipping. Such a map helps quickly spot downtime between stages, communication errors, and unnecessary warehouse inventory.",
    benefitsTitle: "Benefits of VSM",
    benefits: [
      { title: "Better process understanding", description: "The map shows how the entire process works from start to finish." },
      { title: "Waste identification", description: "It makes it easier to find non-value-adding steps." },
      { title: "Flow optimization", description: "It helps improve the flow of materials and information." },
      { title: "Lean support", description: "It supports lean management implementation in the organization." },
      { title: "Shorter time and lower cost", description: "It helps reduce delivery time and process cost." }
    ],
    mistakesTitle: "Possible problems visible on the map",
    mistakes: [
      { title: "Downtime between stages", description: "Waiting time can be much longer than the actual work time." },
      { title: "Communication errors", description: "Unclear information flow causes delays and rework." },
      { title: "Unnecessary inventory", description: "Excess stock or work in progress freezes resources and hides process problems." }
    ],
    summaryTitle: "Summary",
    summaryText:
      "Value Stream Mapping helps analyze and improve processes because it shows both value-creating activities and places where waste appears. This makes it easier to plan concrete improvements aligned with lean management.",
    leanLinkLabel: "Back to the Lean Management article",
    leanLinkHref: "/en/lean-management",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function ValueStreamMappingArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/value-stream-mapping.png"
              alt={locale === "pl" ? "Grafika przedstawiająca mapę strumienia wartości" : "Graphic showing value stream mapping"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.summaryTitle}</h2>
            <p>{t.summaryText}</p>
            <a className="article-back" href={t.leanLinkHref}>
              {t.leanLinkLabel}
            </a>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.elementsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.elements.map((element) => (
              <section className="formula-card" key={element.title}>
                <span>{element.title.slice(0, 2).toUpperCase()}</span>
                <h3>{element.title}</h3>
                <p>{element.description}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.stepsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.steps.map((step, index) => (
              <section className="formula-card" key={step.title}>
                <span>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.exampleTitle}</h2>
            <p>{t.exampleText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.benefitsTitle}</h2>
            <ul className="article-compact-list">
              {t.benefits.map((benefit) => (
                <li key={benefit.title}>{benefit.title}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.benefitsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.benefits.map((benefit) => (
              <section className="formula-card" key={benefit.title}>
                <span>{benefit.title.slice(0, 2).toUpperCase()}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.mistakesTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.mistakes.map((mistake) => (
              <section className="formula-card" key={mistake.title}>
                <span>{mistake.title.slice(0, 2).toUpperCase()}</span>
                <h3>{mistake.title}</h3>
                <p>{mistake.description}</p>
              </section>
            ))}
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
