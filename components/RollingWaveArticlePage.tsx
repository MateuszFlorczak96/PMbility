type Locale = "pl" | "en";

type Feature = {
  name: string;
  description: string;
};

type RollingWaveCopy = {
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
  methodTitle: string;
  methodLead: string;
  methodSteps: Array<{ title: string; text: string }>;
  methodSummary: string;
  featuresTitle: string;
  features: Feature[];
  whenTitle: string;
  whenItems: string[];
  exampleTitle: string;
  exampleIntro: string;
  exampleItems: string[];
  benefitsTitle: string;
  benefits: string[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, RollingWaveCopy> = {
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
    otherLocale: { label: "EN", href: "/en/rolling-wave-planning-in-project-management" },
    backToBlog: "Wróć do bloga",
    category: "Planowanie projektów",
    title: "Metoda fali toczącej (Rolling Wave Planning) w zarządzaniu projektami",
    date: "03 października 2025",
    lead:
      "Rolling Wave Planning pozwala szczegółowo planować najbliższą pracę i zostawiać dalsze etapy na poziomie ogólnym do czasu, aż pojawi się więcej danych.",
    introTitle: "Czym jest metoda fali toczącej?",
    introText:
      "Metoda fali toczącej to technika planowania projektów, która polega na szczegółowym planowaniu najbliższych zadań, przy jednoczesnym bardziej ogólnym planowaniu działań przyszłych. Te przyszłe elementy są doprecyzowywane później, gdy zespół ma więcej informacji. To narzędzie progresywnego opracowywania opisane w PMBOK Guide.",
    methodTitle: "Na czym polega metoda?",
    methodLead: "Planowanie fali toczącej działa jak przesuwanie fali planowania przez kolejne etapy projektu.",
    methodSteps: [
      {
        title: "Zadania bieżące",
        text: "Są planowane bardzo szczegółowo, ponieważ dostępne są konkretne dane, wymagania i zależności."
      },
      {
        title: "Zadania przyszłe",
        text: "Są planowane ogólnie, z założeniem, że szczegóły zostaną uzupełnione, gdy pojawi się więcej informacji."
      }
    ],
    methodSummary:
      "Dzięki temu zespół nie blokuje się na braku danych o przyszłości, a jednocześnie może sprawnie działać tu i teraz.",
    featuresTitle: "Kluczowe cechy planowania fali toczącej",
    features: [
      { name: "Elastyczność", description: "Możliwość modyfikacji planów w miarę postępu projektu." },
      { name: "Szczegółowość na teraz", description: "Dokładne planowanie działań w krótkim horyzoncie czasowym." },
      { name: "Ogólność na później", description: "Ogólne planowanie elementów przyszłych, z późniejszą aktualizacją." },
      { name: "Progresywne opracowanie", description: "Stopniowe uzupełnianie informacji w miarę ich pojawiania się." },
      { name: "Dobór narzędzi", description: "Dekompozycja dla zadań bieżących i rolling wave dla przyszłych etapów." }
    ],
    whenTitle: "Kiedy stosować rolling wave?",
    whenItems: [
      "w złożonych projektach, gdzie wszystkie informacje nie są znane na początku",
      "w środowiskach o dużej niepewności, na przykład przy innowacyjnych produktach, badaniach i rozwoju",
      "w projektach Agile lub hybrydowych, gdzie szczegóły wyłaniają się z iteracji"
    ],
    exampleTitle: "Przykład praktyczny",
    exampleIntro: "W projekcie budowy aplikacji mobilnej:",
    exampleItems: [
      "zespół szczegółowo planuje pierwszy sprint, na przykład funkcjonalności logowania i rejestracji",
      "etapy związane z integracją z partnerami pozostają ogólnie zaplanowane i zostaną uszczegółowione po poznaniu wymagań API"
    ],
    benefitsTitle: "Korzyści z użycia metody",
    benefits: [
      "umożliwia rozpoczęcie pracy mimo niekompletnych danych",
      "zwiększa adaptacyjność zespołu",
      "minimalizuje ryzyko marnowania czasu na planowanie czegoś, co może ulec zmianie",
      "łączy podejście zwinne i tradycyjne, dlatego działa w środowisku predykcyjnym, hybrydowym i adaptacyjnym"
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Fala tocząca pomaga planować wystarczająco dokładnie, ale bez tworzenia złudnej precyzji tam, gdzie projekt nadal jest niepewny. To dobre rozwiązanie, gdy trzeba ruszyć z pracą, a dalsze szczegóły będą dojrzewały wraz z projektem.",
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
    otherLocale: { label: "PL", href: "/pl/metoda-fali-toczacej-rolling-wave-planning-w-zarzadzaniu-projektami" },
    backToBlog: "Back to blog",
    category: "Project planning",
    title: "Rolling Wave Planning in project management",
    date: "October 3, 2025",
    lead:
      "Rolling Wave Planning lets teams plan near-term work in detail while keeping future work at a higher level until more information is available.",
    introTitle: "What is rolling wave planning?",
    introText:
      "Rolling Wave Planning is a project planning technique based on detailed planning of upcoming tasks and higher-level planning of future work. Those future elements are refined later as the team gains more information. It is a practical form of progressive elaboration described in the PMBOK Guide.",
    methodTitle: "How does it work?",
    methodLead: "Rolling wave planning moves the planning focus forward through consecutive project stages.",
    methodSteps: [
      {
        title: "Current tasks",
        text: "They are planned in detail because concrete data, requirements, and dependencies are available."
      },
      {
        title: "Future tasks",
        text: "They are planned at a higher level, with details added later when more information becomes available."
      }
    ],
    methodSummary:
      "This helps the team avoid being blocked by missing future data while still moving efficiently in the present.",
    featuresTitle: "Key features of rolling wave planning",
    features: [
      { name: "Flexibility", description: "Plans can be adjusted as the project progresses." },
      { name: "Near-term detail", description: "Short-horizon activities are planned precisely." },
      { name: "Future high-level view", description: "Future elements are planned broadly and updated over time." },
      { name: "Progressive elaboration", description: "Information is gradually completed as it appears." },
      { name: "Tool selection", description: "Decomposition supports current work, while rolling wave supports future stages." }
    ],
    whenTitle: "When should rolling wave be used?",
    whenItems: [
      "in complex projects where all information is not known at the beginning",
      "in uncertain environments such as innovative products, research, and development",
      "in Agile or hybrid projects where details emerge through iterations"
    ],
    exampleTitle: "Practical example",
    exampleIntro: "In a mobile app project:",
    exampleItems: [
      "the team plans the first sprint in detail, for example login and registration features",
      "partner integration stages remain high-level and are refined after API requirements are understood"
    ],
    benefitsTitle: "Benefits of the method",
    benefits: [
      "it allows work to start despite incomplete data",
      "it increases team adaptability",
      "it reduces the risk of wasting time planning details that may change",
      "it combines agile and traditional thinking, so it works in predictive, hybrid, and adaptive environments"
    ],
    summaryTitle: "Summary",
    summaryText:
      "Rolling wave planning helps teams plan with enough precision without pretending that uncertain future work is already fully known. It is useful when work needs to start now and details will mature as the project progresses.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function RollingWaveArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/rolling-wave.png"
              alt={locale === "pl" ? "Grafika o metodzie fali toczącej" : "Graphic about rolling wave planning"}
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
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.methodTitle}</h2>
            <p>{t.methodLead}</p>
          </div>
          <div className="formula-grid">
            {t.methodSteps.map((step, index) => (
              <section className="formula-card" key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </section>
            ))}
          </div>
          <div className="article-summary-box">
            <p>{t.methodSummary}</p>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.featuresTitle}</h2>
          </div>
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  <th>{locale === "pl" ? "Cecha" : "Feature"}</th>
                  <th>{locale === "pl" ? "Opis" : "Description"}</th>
                </tr>
              </thead>
              <tbody>
                {t.features.map((feature) => (
                  <tr key={feature.name}>
                    <td>{feature.name}</td>
                    <td>{feature.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="article-section article-two-column">
          <div className="article-summary-box">
            <h2>{t.whenTitle}</h2>
            <ul className="article-compact-list">
              {t.whenItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="article-summary-box">
            <h2>{t.exampleTitle}</h2>
            <p>{t.exampleIntro}</p>
            <ul className="article-compact-list">
              {t.exampleItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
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
