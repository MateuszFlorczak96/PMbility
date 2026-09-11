type Locale = "pl" | "en";

type KanoCard = {
  title: string;
  description: string;
};

type KanoCopy = {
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
  categoriesTitle: string;
  categories: KanoCard[];
  processTitle: string;
  process: KanoCard[];
  benefitsTitle: string;
  benefits: KanoCard[];
  applicationTitle: string;
  applicationText: string;
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, KanoCopy> = {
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
    otherLocale: { label: "EN", href: "/en/kano-model-product-features-from-the-customer-perspective" },
    backToBlog: "Wróć do bloga",
    category: "Zarządzanie produktem",
    title: "Model Kano - analiza cech produktów z perspektywy klienta",
    date: "16 września 2025",
    lead:
      "Model Kano pomaga zrozumieć, jak różne cechy produktu wpływają na zadowolenie klienta i które funkcje warto rozwijać w pierwszej kolejności.",
    introTitle: "Co to jest Model Kano?",
    introText:
      "Model został opracowany w latach 80. XX wieku przez Noriakiego Kano i jest szeroko stosowany w zarządzaniu jakością, UX oraz rozwoju produktów. Jego główne założenie jest proste: nie wszystkie cechy produktu wpływają na klienta w taki sam sposób. Niektóre są oczywiste, inne zwiększają satysfakcję liniowo, a część potrafi pozytywnie zaskoczyć użytkownika.",
    categoriesTitle: "Klasyfikacja cech według modelu Kano",
    categories: [
      {
        title: "Potrzeby podstawowe",
        description:
          "Klienci oczekują, że będą zawsze obecne. Ich brak powoduje niezadowolenie, ale sama obecność zwykle nie zwiększa satysfakcji."
      },
      {
        title: "Atrybuty wydajności",
        description:
          "Działają liniowo: im lepszy poziom danej cechy, tym większe zadowolenie klienta. Słaby poziom szybko obniża ocenę produktu."
      },
      {
        title: "Cechy zachwycające",
        description:
          "Są niespodziewane i wywołują pozytywne emocje. Klienci ich nie wymagają, ale mocno doceniają, gdy się pojawią."
      }
    ],
    processTitle: "Jak przebiega analiza Kano?",
    process: [
      {
        title: "Burza mózgów",
        description:
          "Zespół identyfikuje potencjalne funkcje i cechy produktu, które mogą wpłynąć na zadowolenie użytkownika."
      },
      {
        title: "Kategoryzacja",
        description:
          "Cechy są przypisywane do kategorii: podstawowe, wydajnościowe, zachwycające albo neutralne i problematyczne."
      },
      {
        title: "Ocena wpływu",
        description:
          "Analizuje się wpływ każdej cechy na satysfakcję klientów, często z wykorzystaniem badań jakościowych i ankiet Kano."
      }
    ],
    benefitsTitle: "Zalety stosowania modelu Kano",
    benefits: [
      {
        title: "Realne oczekiwania klientów",
        description:
          "Model pomaga tworzyć produkty dopasowane do emocjonalnych i funkcjonalnych potrzeb odbiorców."
      },
      {
        title: "Lepsza priorytetyzacja",
        description:
          "Ułatwia decyzję, które funkcje rozwijać najpierw, aby uzyskać największy wpływ na satysfakcję i wartość biznesową."
      },
      {
        title: "Wyróżnienie na rynku",
        description:
          "Identyfikacja cech zachwycających pomaga budować przewagę konkurencyjną i pozytywne doświadczenie klienta."
      }
    ],
    applicationTitle: "Kiedy warto użyć Modelu Kano?",
    applicationText:
      "Model sprawdza się przy projektowaniu nowego produktu, planowaniu roadmapy, analizie backlogu, badaniach UX oraz rozmowach o tym, które funkcje są konieczne, a które mogą stać się źródłem zachwytu. Dobrze łączy perspektywę klienta z decyzjami projektowymi i produktowymi.",
    summaryTitle: "Podsumowanie",
    summaryText:
      "Model Kano jest prostym, ale skutecznym narzędziem wspierającym projektowanie, rozwój i doskonalenie produktów oraz usług. Pozwala spojrzeć na funkcje z perspektywy emocji klienta, dzięki czemu łatwiej tworzyć rozwiązania, które nie tylko spełniają wymagania, ale naprawdę cieszą.",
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
    otherLocale: { label: "PL", href: "/pl/model-kano-analiza-cech-produktow-z-perspektywy-klienta" },
    backToBlog: "Back to blog",
    category: "Product management",
    title: "Kano Model - product features from the customer's perspective",
    date: "September 16, 2025",
    lead:
      "The Kano Model helps understand how different product features influence customer satisfaction and which functions deserve priority.",
    introTitle: "What is the Kano Model?",
    introText:
      "The model was developed in the 1980s by Noriaki Kano and is widely used in quality management, UX, and product development. Its key idea is simple: not all product features affect customers in the same way. Some are expected, some increase satisfaction linearly, and some can positively surprise users.",
    categoriesTitle: "Feature categories in the Kano Model",
    categories: [
      {
        title: "Basic needs",
        description:
          "Customers expect them to be present. Their absence creates dissatisfaction, but their presence usually does not increase satisfaction."
      },
      {
        title: "Performance attributes",
        description:
          "They work linearly: the better the feature performs, the higher customer satisfaction becomes. Poor performance quickly lowers the product rating."
      },
      {
        title: "Delighters",
        description:
          "These are unexpected features that create positive emotions. Customers do not require them, but strongly appreciate them when they appear."
      }
    ],
    processTitle: "How does a Kano analysis work?",
    process: [
      {
        title: "Brainstorming",
        description:
          "The team identifies potential product functions and attributes that may influence user satisfaction."
      },
      {
        title: "Categorization",
        description:
          "Features are assigned to categories: basic, performance, delighters, or sometimes neutral and problematic."
      },
      {
        title: "Impact assessment",
        description:
          "Each feature's influence on customer satisfaction is analyzed, often with qualitative research and Kano surveys."
      }
    ],
    benefitsTitle: "Benefits of using the Kano Model",
    benefits: [
      {
        title: "Real customer expectations",
        description:
          "The model helps create products aligned with the audience's emotional and functional needs."
      },
      {
        title: "Better prioritization",
        description:
          "It makes it easier to decide which features to develop first to create the strongest satisfaction and business value."
      },
      {
        title: "Market differentiation",
        description:
          "Identifying delighters helps build competitive advantage and a better customer experience."
      }
    ],
    applicationTitle: "When should you use the Kano Model?",
    applicationText:
      "The model is useful when designing a new product, planning a roadmap, analyzing a backlog, conducting UX research, and discussing which features are necessary and which may create delight. It connects the customer's perspective with project and product decisions.",
    summaryTitle: "Summary",
    summaryText:
      "The Kano Model is a simple but effective tool for designing, developing, and improving products and services. It helps look at features through customer emotions, making it easier to create solutions that not only meet requirements but genuinely delight.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function KanoModelArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/kano-model.png"
              alt={locale === "pl" ? "Grafika przedstawiająca Model Kano" : "Graphic showing the Kano Model"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.applicationTitle}</h2>
            <p>{t.applicationText}</p>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.categoriesTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.categories.map((category) => (
              <section className="formula-card" key={category.title}>
                <span>{category.title.slice(0, 2).toUpperCase()}</span>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.processTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.process.map((step, index) => (
              <section className="formula-card" key={step.title}>
                <span>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </section>
            ))}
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
