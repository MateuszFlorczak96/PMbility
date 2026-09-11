type Locale = "pl" | "en";

type StaceyDomain = {
  code: string;
  title: string;
  characteristic: string[];
  examples: string[];
  approach: string[];
};

type StaceyCopy = {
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
  axesTitle: string;
  axes: Array<{ title: string; description: string }>;
  matrixTitle: string;
  matrixCaption: string;
  matrixAxes: { vertical: string; horizontal: string; low: string; high: string };
  matrixAreas: Array<{ key: string; title: string; description: string }>;
  domainsTitle: string;
  domains: StaceyDomain[];
  disorderTitle: string;
  disorderText: string;
  benefitsTitle: string;
  benefits: string[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, StaceyCopy> = {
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
    otherLocale: { label: "EN", href: "/en/stacey-matrix-how-to-choose-management-style-for-complexity" },
    backToBlog: "Wróć do bloga",
    category: "Złożoność projektu",
    title: "Macierz Staceya - jak dobrać styl zarządzania do poziomu złożoności?",
    date: "25 września 2025",
    lead:
      "Macierz Staceya pomaga dopasować sposób prowadzenia projektu do poziomu niepewności wymagań i sposobu realizacji.",
    introTitle: "Do czego służy Macierz Staceya?",
    introText:
      "Macierz Staceya to praktyczne narzędzie stworzone przez Ralpha D. Stacey’a. Pomaga liderom i zespołom projektowym dobrać podejście zarządzania do charakteru i niepewności projektu. Dzięki niej łatwiej zrozumieć, kiedy warto postawić na klasyczne podejścia, a kiedy sięgnąć po zwinność, eksperymenty i iteracyjne uczenie się.",
    axesTitle: "Co analizuje macierz?",
    axes: [
      { title: "Wymagania (What?)", description: "Na ile jasny jest cel, który chcemy osiągnąć?" },
      { title: "Sposób realizacji (How?)", description: "Czy wiemy, jak technicznie dojść do celu?" }
    ],
    matrixTitle: "Grafika Macierzy Staceya",
    matrixCaption:
      "Im większa niepewność celu i sposobu realizacji, tym bardziej potrzebne są eksperymenty, iteracje i szybkie uczenie się.",
    matrixAxes: {
      vertical: "Niepewność wymagań / What?",
      horizontal: "Niepewność sposobu realizacji / How?",
      low: "niska",
      high: "wysoka"
    },
    matrixAreas: [
      { key: "simple", title: "Prosty", description: "jasny cel i znana metoda" },
      { key: "complicated", title: "Skomplikowany", description: "cel jasny, metoda wymaga ekspertów" },
      { key: "complex", title: "Złożony", description: "cel i rozwiązanie wyłaniają się w działaniu" },
      { key: "chaotic", title: "Chaotyczny", description: "najpierw stabilizacja, potem analiza" },
      { key: "disorder", title: "Nieuporządkowany", description: "najpierw rozpoznaj domenę" }
    ],
    domainsTitle: "Obszary decyzyjne w Macierzy Staceya",
    domains: [
      {
        code: "01",
        title: "Obszar prosty",
        characteristic: ["cel i metoda działania są znane", "sytuacja jest przewidywalna, a rozwiązania rutynowe"],
        examples: ["wdrażanie znanych procesów", "standardowe projekty IT, na przykład migracja danych lub aktualizacja systemów"],
        approach: ["Waterfall, PRINCE2 i dobre praktyki", "procedury, checklisty i jasna kontrola realizacji"]
      },
      {
        code: "02",
        title: "Obszar skomplikowany",
        characteristic: ["cel jest znany", "sposób osiągnięcia celu wymaga wiedzy eksperckiej", "istnieje więcej niż jedno dobre rozwiązanie"],
        examples: ["budowa infrastruktury", "duże systemy z komponentami technologicznymi"],
        approach: ["tradycyjne zarządzanie wspierane ekspertami", "analiza ryzyk, plany i dokumentacja z zachowaniem elastyczności"]
      },
      {
        code: "03",
        title: "Obszar złożony",
        characteristic: ["ani cel, ani sposób realizacji nie są od razu w pełni jasne", "zrozumienie pojawia się dopiero w trakcie działania"],
        examples: ["projekty innowacyjne", "transformacja cyfrowa", "zmiana kultury organizacyjnej"],
        approach: ["Agile, Scrum, Lean Startup", "eksperymentowanie, iteracje, adaptacja i szybkie uczenie się"]
      },
      {
        code: "04",
        title: "Obszar chaotyczny",
        characteristic: ["brakuje jasnych celów i sposobów działania", "potrzebne są natychmiastowe działania naprawcze"],
        examples: ["nagłe awarie", "kryzysy organizacyjne", "reakcja na incydenty lub ataki"],
        approach: ["najpierw szybkie działanie, potem analiza", "stabilizacja sytuacji, identyfikacja źródeł chaosu i reorganizacja"]
      }
    ],
    disorderTitle: "Obszar nieuporządkowany",
    disorderText:
      "Jeśli nie wiemy, w jakim obszarze się znajdujemy, działamy w domenie chaosu poznawczego. Wtedy kluczowe jest rozpoznanie sytuacji i przejście do jednej z czterech znanych domen, aby dobrać właściwe narzędzia.",
    benefitsTitle: "Dlaczego warto korzystać z Macierzy Staceya?",
    benefits: [
      "pomaga dobrać metodę pracy do poziomu złożoności projektu",
      "pokazuje, że nie każde podejście pasuje do każdego typu projektu",
      "wspiera świadome decyzje między modelem kaskadowym a zwinnym",
      "pomaga zespołom i interesariuszom zrozumieć potrzebę elastyczności"
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Macierz Staceya jest przewodnikiem po złożoności projektowej. Pomaga dopasować sposób działania do natury projektu, unikać błędów wynikających z nieodpowiedniego podejścia i zwiększać skuteczność zarządzania w zmiennym otoczeniu.",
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
    otherLocale: { label: "PL", href: "/pl/macierz-staceya-jak-dobrac-styl-zarzadzania-do-poziomu-zlozonosci" },
    backToBlog: "Back to blog",
    category: "Project complexity",
    title: "Stacey Matrix - how to choose a management style for complexity",
    date: "September 25, 2025",
    lead:
      "The Stacey Matrix helps match the project approach to the uncertainty of requirements and the way of delivery.",
    introTitle: "What is the Stacey Matrix used for?",
    introText:
      "The Stacey Matrix is a practical tool created by Ralph D. Stacey. It helps leaders and project teams choose a management approach that fits the nature and uncertainty of a project. It makes it easier to see when classic approaches are useful and when agility, experimentation, and iterative learning are more appropriate.",
    axesTitle: "What does the matrix analyze?",
    axes: [
      { title: "Requirements (What?)", description: "How clear is the goal we want to achieve?" },
      { title: "Method (How?)", description: "Do we know how to technically reach the goal?" }
    ],
    matrixTitle: "Stacey Matrix Graphic",
    matrixCaption:
      "The higher the uncertainty around the goal and the delivery method, the more the team needs experiments, iterations, and fast learning.",
    matrixAxes: {
      vertical: "Requirements uncertainty / What?",
      horizontal: "Delivery method uncertainty / How?",
      low: "low",
      high: "high"
    },
    matrixAreas: [
      { key: "simple", title: "Simple", description: "clear goal and known method" },
      { key: "complicated", title: "Complicated", description: "clear goal, method needs experts" },
      { key: "complex", title: "Complex", description: "goal and solution emerge through action" },
      { key: "chaotic", title: "Chaotic", description: "stabilize first, analyze later" },
      { key: "disorder", title: "Disorder", description: "recognize the domain first" }
    ],
    domainsTitle: "Decision areas in the Stacey Matrix",
    domains: [
      {
        code: "01",
        title: "Simple domain",
        characteristic: ["the goal and method are known", "the situation is predictable and solutions are routine"],
        examples: ["implementing known processes", "standard IT projects such as data migration or system updates"],
        approach: ["Waterfall, PRINCE2, and good practices", "procedures, checklists, and clear delivery control"]
      },
      {
        code: "02",
        title: "Complicated domain",
        characteristic: ["the goal is known", "the method requires expert knowledge", "there is more than one good solution"],
        examples: ["infrastructure delivery", "large systems with technological components"],
        approach: ["traditional management supported by experts", "risk analysis, plans, and documentation with room for flexibility"]
      },
      {
        code: "03",
        title: "Complex domain",
        characteristic: ["neither the goal nor the method is fully clear at the beginning", "understanding emerges through action"],
        examples: ["innovation projects", "digital transformation", "organizational culture change"],
        approach: ["Agile, Scrum, Lean Startup", "experiments, iterations, adaptation, and fast learning"]
      },
      {
        code: "04",
        title: "Chaotic domain",
        characteristic: ["goals and methods are unclear", "immediate corrective action is needed"],
        examples: ["sudden failures", "organizational crises", "incident or attack response"],
        approach: ["act quickly first, analyze later", "stabilize the situation, identify sources of chaos, and reorganize"]
      }
    ],
    disorderTitle: "Disorder domain",
    disorderText:
      "If we do not know which area we are in, we are in cognitive chaos. The key step is to recognize the situation and move into one of the four known domains so the right tools can be selected.",
    benefitsTitle: "Why use the Stacey Matrix?",
    benefits: [
      "matches the way of working to project complexity",
      "shows that one approach does not fit every type of project",
      "supports conscious choices between waterfall and agile approaches",
      "helps teams and stakeholders understand the need for flexibility"
    ],
    summaryTitle: "Summary",
    summaryText:
      "The Stacey Matrix is a guide to project complexity. It helps match the way of working to the nature of the project, avoid mistakes caused by a poor approach, and improve management effectiveness in a changing environment.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function StaceyMatrixArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/stacey-matrix.png"
              alt={locale === "pl" ? "Grafika przedstawiająca Macierz Staceya" : "Graphic showing the Stacey Matrix"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.axesTitle}</h2>
            <ul className="article-compact-list">
              {t.axes.map((axis) => (
                <li key={axis.title}>
                  <strong>{axis.title}</strong> - {axis.description}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.matrixTitle}</h2>
            <p>{t.matrixCaption}</p>
          </div>
          <div className="stacey-matrix-visual" aria-label={t.matrixTitle}>
            <div className="stacey-axis stacey-axis-y">
              <strong>{t.matrixAxes.vertical}</strong>
              <span>{t.matrixAxes.high}</span>
              <span>{t.matrixAxes.low}</span>
            </div>
            <div className="stacey-axis stacey-axis-x">
              <span>{t.matrixAxes.low}</span>
              <strong>{t.matrixAxes.horizontal}</strong>
              <span>{t.matrixAxes.high}</span>
            </div>
            <div className="stacey-matrix-grid">
              {t.matrixAreas.map((area) => (
                <div className={`stacey-area ${area.key}`} key={area.key}>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.domainsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.domains.map((domain) => (
              <section className="formula-card" key={domain.code}>
                <span>{domain.code}</span>
                <h3>{domain.title}</h3>
                <strong>{locale === "pl" ? "Charakterystyka:" : "Characteristics:"}</strong>
                <ul className="article-compact-list">
                  {domain.characteristic.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <strong>{locale === "pl" ? "Przykłady:" : "Examples:"}</strong>
                <ul className="article-compact-list">
                  {domain.examples.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <strong>{locale === "pl" ? "Podejście:" : "Approach:"}</strong>
                <ul className="article-compact-list">
                  {domain.approach.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div className="article-summary-box">
            <h2>{t.disorderTitle}</h2>
            <p>{t.disorderText}</p>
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
