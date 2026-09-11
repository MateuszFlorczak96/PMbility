type Locale = "pl" | "en";

type Strategy = {
  power: string;
  interest: string;
  strategy: string;
  className: string;
};

type Segment = {
  title: string;
  positive: string;
  negative: string;
};

type StakeholderCubeCopy = {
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
  dimensionsTitle: string;
  dimensions: Array<{ title: string; description: string }>;
  matrixTitle: string;
  matrixLead: string;
  strategies: Strategy[];
  segmentsTitle: string;
  segments: Segment[];
  cubeTitle: string;
  cubeText: string;
  summaryTitle: string;
  summaryPoints: string[];
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, StakeholderCubeCopy> = {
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
    otherLocale: { label: "EN", href: "/en/stakeholder-cube-effective-engagement-management" },
    backToBlog: "Wróć do bloga",
    category: "Interesariusze",
    title: "Macierz interesariuszy (Stakeholder Cube) - skuteczne zarządzanie zaangażowaniem",
    date: "03 października 2025",
    lead:
      "Stakeholder Cube pomaga klasyfikować interesariuszy według władzy, zainteresowania i postawy, aby dobrać właściwą strategię komunikacji.",
    introTitle: "Czym jest Stakeholder Cube?",
    introText:
      "Macierz interesariuszy, znana również jako kostka interesariuszy, to rozszerzenie klasycznej analizy interesariuszy. Zamiast patrzeć wyłącznie na władzę i zainteresowanie, dodaje trzeci wymiar: postawę. Dzięki temu kierownik projektu może precyzyjniej wzmacniać wsparcie, ograniczać opór i planować komunikację adekwatną do wpływu danej osoby lub grupy.",
    dimensionsTitle: "Trzy wymiary analizy",
    dimensions: [
      { title: "Władza", description: "czy interesariusz może wpływać na decyzje, zasoby lub priorytety projektu" },
      { title: "Zainteresowanie", description: "jak mocno interesariusz śledzi projekt i jego rezultaty" },
      { title: "Postawa", description: "czy nastawienie interesariusza jest wspierające, neutralne czy opozycyjne" }
    ],
    matrixTitle: "Klasyczna macierz 2D",
    matrixLead:
      "Podstawą jest klasyfikacja według władzy i zainteresowania. Stakeholder Cube rozszerza ją o postawę, ale cztery strategie pozostają punktem wyjścia.",
    strategies: [
      { power: "Wysoka", interest: "Niska", strategy: "Keep Satisfied - utrzymuj zadowolenie", className: "satisfied" },
      { power: "Wysoka", interest: "Wysoka", strategy: "Manage Closely - zarządzaj ściśle", className: "manage" },
      { power: "Niska", interest: "Niska", strategy: "Monitor - obserwuj", className: "monitor" },
      { power: "Niska", interest: "Wysoka", strategy: "Keep Informed - informuj", className: "informed" }
    ],
    segmentsTitle: "Segmentacja z uwzględnieniem postawy",
    segments: [
      {
        title: "Wysoka władza, wysokie zainteresowanie",
        positive: "Kluczowi sojusznicy projektu - angażuj ich, konsultuj decyzje i informuj na bieżąco.",
        negative: "Potencjalni oponenci z wpływem - potrzebna jest aktywna strategia zarządzania konfliktem i ryzykiem."
      },
      {
        title: "Wysoka władza, niskie zainteresowanie",
        positive: "Zachęcaj do wspierania projektu i informuj przy kluczowych decyzjach.",
        negative: "Uważaj na możliwość blokady projektu mimo niskiego zaangażowania. Pomagają okresowe aktualizacje."
      },
      {
        title: "Niska władza, wysokie zainteresowanie",
        positive: "Naturalni ambasadorzy - angażuj ich i pytaj o feedback.",
        negative: "Mogą wzmacniać opór lub dezinformację, dlatego warto zarządzać oczekiwaniami."
      },
      {
        title: "Niska władza, niskie zainteresowanie",
        positive: "Wystarczy minimalna, okresowa komunikacja dla zachowania przejrzystości.",
        negative: "Nie przeciążaj komunikacją, ale obserwuj, czy postawa nie zaczyna wpływać na innych."
      }
    ],
    cubeTitle: "Kostka interesariuszy jako podejście 3D",
    cubeText:
      "W złożonych projektach sama macierz 2D bywa zbyt płaska. Dodanie postawy jako trzeciego wymiaru pomaga rozróżnić sojuszników, sceptyków i aktywnych przeciwników w tych samych grupach władzy oraz zainteresowania.",
    summaryTitle: "Podsumowanie",
    summaryPoints: [
      "identyfikuj kluczowe osoby wpływające na projekt",
      "dobieraj styl komunikacji i poziom zaangażowania do segmentu",
      "monitoruj ryzyka wynikające z negatywnego nastawienia"
    ],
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
    otherLocale: { label: "PL", href: "/pl/macierz-interesariuszy-stakeholder-cube-skuteczne-zarzadzanie-zaangazowaniem" },
    backToBlog: "Back to blog",
    category: "Stakeholders",
    title: "Stakeholder Cube - effective engagement management",
    date: "October 3, 2025",
    lead:
      "The Stakeholder Cube classifies stakeholders by power, interest, and attitude so communication can be matched to real influence.",
    introTitle: "What is the Stakeholder Cube?",
    introText:
      "The Stakeholder Cube is an extension of classic stakeholder analysis. Instead of looking only at power and interest, it adds a third dimension: attitude. This helps a project manager strengthen support, reduce resistance, and plan communication that fits the influence of each person or group.",
    dimensionsTitle: "Three dimensions of analysis",
    dimensions: [
      { title: "Power", description: "whether the stakeholder can influence decisions, resources, or project priorities" },
      { title: "Interest", description: "how closely the stakeholder follows the project and its outcomes" },
      { title: "Attitude", description: "whether the stakeholder is supportive, neutral, or resistant" }
    ],
    matrixTitle: "Classic 2D matrix",
    matrixLead:
      "The starting point is classification by power and interest. The Stakeholder Cube adds attitude, while the four core strategies remain the foundation.",
    strategies: [
      { power: "High", interest: "Low", strategy: "Keep Satisfied", className: "satisfied" },
      { power: "High", interest: "High", strategy: "Manage Closely", className: "manage" },
      { power: "Low", interest: "Low", strategy: "Monitor", className: "monitor" },
      { power: "Low", interest: "High", strategy: "Keep Informed", className: "informed" }
    ],
    segmentsTitle: "Segmentation with stakeholder attitude",
    segments: [
      {
        title: "High power, high interest",
        positive: "Key project allies - involve them, consult decisions, and keep them updated.",
        negative: "Influential opponents - use active conflict and risk management."
      },
      {
        title: "High power, low interest",
        positive: "Encourage support and inform them around key decisions.",
        negative: "They may block the project despite low involvement. Periodic updates reduce the risk."
      },
      {
        title: "Low power, high interest",
        positive: "Natural ambassadors - involve them and ask for feedback.",
        negative: "They may amplify resistance or misinformation, so expectation management matters."
      },
      {
        title: "Low power, low interest",
        positive: "Minimal periodic communication is usually enough to maintain transparency.",
        negative: "Do not overload communication, but watch whether attitude starts influencing others."
      }
    ],
    cubeTitle: "Stakeholder Cube as a 3D approach",
    cubeText:
      "In complex projects, a 2D matrix can be too flat. Adding attitude as a third dimension helps separate allies, skeptics, and active opponents within the same power and interest groups.",
    summaryTitle: "Summary",
    summaryPoints: [
      "identify key people who influence the project",
      "match communication style and engagement level to the segment",
      "monitor risks created by negative attitudes"
    ],
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function StakeholderCubeArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/stakeholder-cube.png"
              alt={locale === "pl" ? "Grafika przedstawiająca Stakeholder Cube" : "Graphic showing the Stakeholder Cube"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.dimensionsTitle}</h2>
            <ul className="article-compact-list">
              {t.dimensions.map((dimension) => (
                <li key={dimension.title}>
                  <strong>{dimension.title}</strong> - {dimension.description}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.matrixTitle}</h2>
            <p>{t.matrixLead}</p>
          </div>
          <div className="stakeholder-matrix">
            {t.strategies.map((strategy) => (
              <article className={`stakeholder-quadrant ${strategy.className}`} key={strategy.strategy}>
                <span>{strategy.power} / {strategy.interest}</span>
                <h3>{strategy.strategy}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.segmentsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.segments.map((segment, index) => (
              <section className="formula-card" key={segment.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{segment.title}</h3>
                <p>
                  <strong>{locale === "pl" ? "Pozytywna postawa:" : "Positive attitude:"}</strong> {segment.positive}
                </p>
                <p>
                  <strong>{locale === "pl" ? "Negatywna postawa:" : "Negative attitude:"}</strong> {segment.negative}
                </p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div className="stakeholder-cube-visual" aria-label={t.cubeTitle}>
            {t.dimensions.map((dimension, index) => (
              <div className="stakeholder-dimension" key={dimension.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{dimension.title}</h3>
                <p>{dimension.description}</p>
              </div>
            ))}
          </div>
          <div className="article-summary-box">
            <h2>{t.cubeTitle}</h2>
            <p>{t.cubeText}</p>
          </div>
        </section>

        <section className="article-section">
          <div className="article-summary-box wide">
            <h2>{t.summaryTitle}</h2>
            <ul className="article-compact-list">
              {t.summaryPoints.map((point) => (
                <li key={point}>{point}</li>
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
