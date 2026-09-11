type Locale = "pl" | "en";

type Dimension = {
  title: string;
  description: string;
};

type StakeholderType = {
  power: string;
  urgency: string;
  legitimacy: string;
  type: string;
};

type SalienceCopy = {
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
  dimensions: Dimension[];
  variantTitle: string;
  variantText: string;
  typesTitle: string;
  types: StakeholderType[];
  benefitsTitle: string;
  benefits: string[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, SalienceCopy> = {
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
    otherLocale: { label: "EN", href: "/en/salience-model-stakeholder-management-by-power-urgency-and-legitimacy" },
    backToBlog: "Wróć do bloga",
    category: "Interesariusze",
    title: "Model saliencji (istotności) - zarządzanie interesariuszami wg wpływu, pilności i legitymacji",
    date: "03 października 2025",
    lead:
      "Model saliencji pomaga ustalać priorytety komunikacji z interesariuszami na podstawie władzy, pilności i legitymacji.",
    introTitle: "Czym jest model saliencji?",
    introText:
      "Model saliencji to narzędzie wykorzystywane w zarządzaniu projektami do klasyfikowania interesariuszy według trzech kluczowych czynników: władzy, pilności oraz legitymacji. Pomaga lepiej zarządzać relacjami, ustalać priorytety komunikacyjne i szybciej rozpoznawać osoby, które mogą wspierać lub blokować projekt.",
    dimensionsTitle: "Trzy wymiary modelu saliencji",
    dimensions: [
      {
        title: "Władza",
        description:
          "Zdolność interesariusza do wywierania wpływu na decyzje lub wyniki projektu. Osoby o wysokiej władzy mogą blokować albo wspierać projekt."
      },
      {
        title: "Pilność",
        description:
          "Stopień, w jakim interesariusz wymaga natychmiastowej uwagi, często ze względu na ograniczenia czasowe lub ryzyko."
      },
      {
        title: "Legitymacja",
        description:
          "Stopień, w jakim zaangażowanie interesariusza jest społecznie lub organizacyjnie uzasadnione."
      }
    ],
    variantTitle: "Wariant z bliskością",
    variantText:
      "W niektórych adaptacjach zamiast legitymacji używa się bliskości, czyli stopnia, w jakim dana osoba lub grupa jest bezpośrednio związana z pracą nad projektem.",
    typesTitle: "Przykładowe typy interesariuszy",
    types: [
      { power: "Wysoka", urgency: "Wysoka", legitimacy: "Wysoka", type: "Kluczowy interesariusz - pełna uwaga" },
      { power: "Wysoka", urgency: "Wysoka", legitimacy: "Niska", type: "Potencjalny przeciwnik - uważna kontrola" },
      { power: "Wysoka", urgency: "Niska", legitimacy: "Wysoka", type: "Doradca - angażuj okresowo" },
      { power: "Niska", urgency: "Wysoka", legitimacy: "Wysoka", type: "Wspierający - informuj i reaguj szybko" },
      { power: "Niska", urgency: "Niska", legitimacy: "Niska", type: "Marginalny interesariusz - monitoruj" }
    ],
    benefitsTitle: "Korzyści stosowania modelu",
    benefits: [
      "lepsze zarządzanie relacjami i dopasowanie stylu komunikacji",
      "priorytetyzacja komunikacji i skupienie uwagi na kluczowych osobach",
      "redukcja ryzyka przez wcześniejsze rozpoznanie potencjalnych przeciwników",
      "strategiczne angażowanie interesariuszy w zależności od ich znaczenia"
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Model saliencji jest skuteczną metodą klasyfikowania interesariuszy, która bierze pod uwagę władzę, pilność i legitymację. Dzięki niemu można dopasować podejście zarządcze oraz komunikacyjne, zwiększając skuteczność projektu i ograniczając konflikty.",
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
    otherLocale: { label: "PL", href: "/pl/model-saliencji-istotnosci-zarzadzanie-interesariuszami-wg-wplywu-pilnosci-i-legitymacji" },
    backToBlog: "Back to blog",
    category: "Stakeholders",
    title: "Salience model - stakeholder management by power, urgency, and legitimacy",
    date: "October 3, 2025",
    lead:
      "The salience model helps prioritize stakeholder communication based on power, urgency, and legitimacy.",
    introTitle: "What is the salience model?",
    introText:
      "The salience model is a project management tool used to classify stakeholders by three key factors: power, urgency, and legitimacy. It helps manage relationships, set communication priorities, and quickly identify people who can support or block the project.",
    dimensionsTitle: "Three dimensions of salience",
    dimensions: [
      {
        title: "Power",
        description:
          "The stakeholder's ability to influence project decisions or outcomes. High-power stakeholders can block or support the project."
      },
      {
        title: "Urgency",
        description:
          "The degree to which a stakeholder requires immediate attention, often due to timing constraints or risk."
      },
      {
        title: "Legitimacy",
        description:
          "The degree to which stakeholder involvement is socially or organizationally justified."
      }
    ],
    variantTitle: "Proximity variant",
    variantText:
      "Some adaptations use proximity instead of legitimacy: the degree to which a person or group is directly connected to the project work.",
    typesTitle: "Example stakeholder types",
    types: [
      { power: "High", urgency: "High", legitimacy: "High", type: "Key stakeholder - full attention" },
      { power: "High", urgency: "High", legitimacy: "Low", type: "Potential opponent - careful control" },
      { power: "High", urgency: "Low", legitimacy: "High", type: "Advisor - engage periodically" },
      { power: "Low", urgency: "High", legitimacy: "High", type: "Supporter - inform and respond quickly" },
      { power: "Low", urgency: "Low", legitimacy: "Low", type: "Marginal stakeholder - monitor" }
    ],
    benefitsTitle: "Benefits of the model",
    benefits: [
      "better relationship management and communication style selection",
      "communication prioritization focused on key people",
      "risk reduction through earlier identification of potential opponents",
      "strategic stakeholder engagement based on real importance"
    ],
    summaryTitle: "Summary",
    summaryText:
      "The salience model is an effective method for classifying stakeholders by power, urgency, and legitimacy. It helps adapt management and communication approaches, increasing project effectiveness and reducing conflicts.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function SalienceModelArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/salience-model.png"
              alt={locale === "pl" ? "Grafika przedstawiająca model saliencji" : "Graphic showing the salience model"}
            />
          </div>
        </header>

        <section className="article-section article-intro-grid">
          <div>
            <h2>{t.introTitle}</h2>
            <p>{t.introText}</p>
          </div>
          <div className="article-summary-box">
            <h2>{t.variantTitle}</h2>
            <p>{t.variantText}</p>
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.dimensionsTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.dimensions.map((dimension, index) => (
              <section className="formula-card" key={dimension.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{dimension.title}</h3>
                <p>{dimension.description}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.typesTitle}</h2>
          </div>
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  <th>{locale === "pl" ? "Władza" : "Power"}</th>
                  <th>{locale === "pl" ? "Pilność" : "Urgency"}</th>
                  <th>{locale === "pl" ? "Legitymacja" : "Legitimacy"}</th>
                  <th>{locale === "pl" ? "Typ interesariusza" : "Stakeholder type"}</th>
                </tr>
              </thead>
              <tbody>
                {t.types.map((type) => (
                  <tr key={type.type}>
                    <td>{type.power}</td>
                    <td>{type.urgency}</td>
                    <td>{type.legitimacy}</td>
                    <td>{type.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="article-section article-two-column">
          <div className="article-summary-box">
            <h2>{t.benefitsTitle}</h2>
            <ul className="article-compact-list">
              {t.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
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
