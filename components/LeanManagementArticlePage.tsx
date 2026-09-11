type Locale = "pl" | "en";

type LeanPillar = {
  title: string;
  description: string;
};

type LeanTool = {
  name: string;
  description: string;
  href?: string;
};

type LeanManagementCopy = {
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
  pillars: LeanPillar[];
  wastesTitle: string;
  wastes: Array<{ name: string; description: string }>;
  toolsTitle: string;
  tools: LeanTool[];
  benefitsTitle: string;
  benefits: string[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, LeanManagementCopy> = {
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
    otherLocale: { label: "EN", href: "/en/lean-management" },
    backToBlog: "Wróć do bloga",
    category: "Lean management",
    title: "Lean Management",
    date: "11 września 2025",
    lead:
      "Lean Management to filozofia zarządzania nastawiona na tworzenie maksymalnej wartości dla klienta przy jednoczesnym ograniczaniu marnotrawstwa.",
    introTitle: "Czym jest Lean Management?",
    introText:
      "Lean wywodzi się z Systemu Produkcyjnego Toyoty i dziś jest stosowany nie tylko w produkcji, ale także w usługach, IT, projektach oraz organizacjach wiedzy. Jego celem jest lepszy przepływ pracy, krótszy czas realizacji, wyższa jakość i większe zaangażowanie ludzi w ciągłe usprawnianie procesów.",
    pillarsTitle: "Główne założenia Lean Management",
    pillars: [
      { title: "Orientacja na klienta", description: "Działania i procesy powinny dostarczać realną wartość klientowi." },
      { title: "Eliminacja marnotrawstwa", description: "Lean usuwa aktywności, które zużywają czas i zasoby, ale nie zwiększają wartości." },
      { title: "Ciągłe doskonalenie", description: "Kaizen oznacza codzienne, małe usprawnienia wprowadzane przez osoby najbliżej procesu." },
      { title: "Szacunek dla ludzi", description: "Lean opiera się na współpracy, zaufaniu i rozwijaniu potencjału pracowników." },
      { title: "Zarządzanie przepływem", description: "Procesy powinny przebiegać płynnie, bez przestojów, wąskich gardeł i zbędnych przekazań." }
    ],
    wastesTitle: "7 rodzajów marnotrawstwa",
    wastes: [
      { name: "Nadmierna produkcja", description: "Wytwarzanie więcej, wcześniej albo szybciej niż potrzebuje klient." },
      { name: "Zbędny transport", description: "Niepotrzebne przemieszczanie materiałów, dokumentów lub informacji." },
      { name: "Zbędny ruch", description: "Nieefektywne poruszanie się ludzi lub przełączanie kontekstu w pracy wiedzy." },
      { name: "Oczekiwanie", description: "Przestoje, blokady decyzyjne i zależności, które zatrzymują przepływ." },
      { name: "Nadprodukcja dokumentów lub funkcji", description: "Tworzenie elementów, których nikt nie używa albo które nie są potrzebne teraz." },
      { name: "Nadprocesowość", description: "Wykonywanie czynności, które nie dodają wartości do produktu lub usługi." },
      { name: "Błędy i poprawki", description: "Defekty, reklamacje i ponowna praca wynikająca z braku jakości u źródła." }
    ],
    toolsTitle: "Narzędzia Lean Management",
    tools: [
      {
        name: "5S",
        description: "Organizacja miejsca pracy: sortowanie, systematyka, sprzątanie, standaryzacja i samodyscyplina.",
        href: "/pl/5s-metoda-organizacji-miejsca-pracy-w-lean-management"
      },
      {
        name: "Kaizen",
        description: "Ciągłe doskonalenie poprzez małe, codzienne usprawnienia.",
        href: "/pl/kaizen-ciagle-doskonalenie-w-lean-management"
      },
      {
        name: "Value Stream Mapping (VSM)",
        description: "Mapowanie strumienia wartości, które pomaga zrozumieć przepływ i znaleźć marnotrawstwo.",
        href: "/pl/mapa-strumienia-wartosci-value-stream-mapping"
      },
      {
        name: "Just in Time (JIT)",
        description: "Dostarczanie dokładnie tego, co potrzebne, wtedy, kiedy jest potrzebne.",
        href: "/pl/just-in-time-jit-w-lean-management"
      },
      {
        name: "Kanban",
        description: "Wizualne zarządzanie przepływem pracy i limitami WIP.",
        href: "/pl/kanban-w-lean-management"
      },
      {
        name: "Poka-Yoke",
        description: "Rozwiązania zapobiegające błędom zanim trafią do klienta.",
        href: "/pl/poka-yoke-w-lean-management"
      }
    ],
    benefitsTitle: "Korzyści z wdrożenia Lean",
    benefits: [
      "zwiększenie efektywności procesów",
      "redukcja kosztów operacyjnych",
      "skrócenie czasu realizacji zadań",
      "wyższa jakość produktów i usług",
      "większe zaangażowanie pracowników",
      "lepsze dopasowanie do potrzeb klientów"
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Lean Management pozwala organizacjom dostarczać większą wartość przy mniejszych nakładach. Dzięki eliminacji marnotrawstwa, ciągłemu doskonaleniu i zaangażowaniu pracowników pomaga budować trwałą przewagę konkurencyjną.",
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
    otherLocale: { label: "PL", href: "/pl/lean-management" },
    backToBlog: "Back to blog",
    category: "Lean management",
    title: "Lean Management",
    date: "September 11, 2025",
    lead:
      "Lean Management is a management philosophy focused on creating maximum customer value while reducing waste.",
    introTitle: "What is Lean Management?",
    introText:
      "Lean comes from the Toyota Production System and is now used not only in manufacturing, but also in services, IT, projects, and knowledge organizations. Its purpose is better flow, shorter delivery time, higher quality, and stronger employee engagement in continuous improvement.",
    pillarsTitle: "Main principles of Lean Management",
    pillars: [
      { title: "Customer orientation", description: "Activities and processes should deliver real value to the customer." },
      { title: "Waste elimination", description: "Lean removes activities that consume time and resources without increasing value." },
      { title: "Continuous improvement", description: "Kaizen means small daily improvements made by the people closest to the process." },
      { title: "Respect for people", description: "Lean is based on cooperation, trust, and developing employee potential." },
      { title: "Flow management", description: "Processes should move smoothly, without delays, bottlenecks, and unnecessary handoffs." }
    ],
    wastesTitle: "7 types of waste",
    wastes: [
      { name: "Overproduction", description: "Producing more, earlier, or faster than the customer needs." },
      { name: "Unnecessary transport", description: "Unneeded movement of materials, documents, or information." },
      { name: "Unnecessary motion", description: "Inefficient movement or context switching in knowledge work." },
      { name: "Waiting", description: "Delays, decision blocks, and dependencies that stop flow." },
      { name: "Overproduction of documents or features", description: "Creating items no one uses or does not need right now." },
      { name: "Overprocessing", description: "Performing activities that do not add value to the product or service." },
      { name: "Defects and rework", description: "Errors, complaints, and repeated work caused by a lack of quality at the source." }
    ],
    toolsTitle: "Lean Management tools",
    tools: [
      {
        name: "5S",
        description: "Workplace organization: sort, set in order, shine, standardize, and sustain.",
        href: "/en/5s-workplace-organization-method-in-lean-management"
      },
      {
        name: "Kaizen",
        description: "Continuous improvement through small daily changes.",
        href: "/en/kaizen-continuous-improvement-in-lean-management"
      },
      {
        name: "Value Stream Mapping (VSM)",
        description: "Mapping the value stream to understand flow and identify waste.",
        href: "/en/mapa-strumienia-wartosci-value-stream-mapping"
      },
      {
        name: "Just in Time (JIT)",
        description: "Delivering exactly what is needed when it is needed.",
        href: "/en/just-in-time-jit-in-lean-management"
      },
      {
        name: "Kanban",
        description: "Visual management of workflow and WIP limits.",
        href: "/en/kanban-in-lean-management"
      },
      {
        name: "Poka-Yoke",
        description: "Mistake-proofing solutions that prevent defects before they reach the customer.",
        href: "/en/poka-yoke-in-lean-management"
      }
    ],
    benefitsTitle: "Benefits of implementing Lean",
    benefits: [
      "increased process efficiency",
      "reduced operating costs",
      "shorter task delivery time",
      "higher product and service quality",
      "stronger employee engagement",
      "better alignment with customer needs"
    ],
    summaryTitle: "Summary",
    summaryText:
      "Lean Management helps organizations deliver more value with fewer resources. By eliminating waste, improving continuously, and engaging employees, it supports a lasting competitive advantage.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function LeanManagementArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/lean-management.png"
              alt={locale === "pl" ? "Grafika przedstawiająca Lean Management" : "Graphic showing Lean Management"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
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
          <div className="section-header">
            <h2>{t.pillarsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.pillars.map((pillar) => (
              <section className="formula-card" key={pillar.title}>
                <span>{pillar.title.slice(0, 2).toUpperCase()}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.wastesTitle}</h2>
          </div>
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  <th>{locale === "pl" ? "Marnotrawstwo" : "Waste"}</th>
                  <th>{locale === "pl" ? "Opis" : "Description"}</th>
                </tr>
              </thead>
              <tbody>
                {t.wastes.map((waste) => (
                  <tr key={waste.name}>
                    <td>{waste.name}</td>
                    <td>{waste.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.toolsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.tools.map((tool) => (
              <section className="formula-card" key={tool.name}>
                <span>{tool.name.slice(0, 2).toUpperCase()}</span>
                <h3>
                  {tool.href ? <a href={tool.href}>{tool.name}</a> : tool.name}
                </h3>
                <p>{tool.description}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <h2>{t.summaryTitle}</h2>
            <p>{t.summaryText}</p>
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
