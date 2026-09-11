type Locale = "pl" | "en";

type CynefinDomain = {
  key: string;
  code: string;
  title: string;
  characteristic: string[];
  approach: string;
  examples: string[];
  management: string;
};

type CynefinCopy = {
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
  visualTitle: string;
  visualLead: string;
  domainsTitle: string;
  domains: CynefinDomain[];
  benefitsTitle: string;
  benefits: string[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, CynefinCopy> = {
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
    otherLocale: { label: "EN", href: "/en/cynefin-model-how-to-make-decisions-in-a-complex-world" },
    backToBlog: "Wróć do bloga",
    category: "Podejmowanie decyzji",
    title: "Model Cynefin - jak podejmować decyzje w złożonym świecie?",
    date: "23 września 2025",
    lead:
      "Model Cynefin pomaga liderom rozpoznać kontekst sytuacji i dobrać sposób działania do poziomu przewidywalności, złożoności oraz pilności.",
    introTitle: "Czym jest model Cynefin?",
    introText:
      "Model Cynefin, wymawiany „kinewin”, to ramy decyzyjne stworzone przez Dave’a Snowdena. Nie podpowiada jednego gotowego rozwiązania, ale pomaga najpierw zrozumieć, z jakim typem sytuacji mamy do czynienia. Dzięki temu zespół może dobrać właściwy styl zarządzania: od procedur i dobrych praktyk po eksperymentowanie, szybkie uczenie się albo natychmiastową stabilizację kryzysu.",
    visualTitle: "5 domen rzeczywistości",
    visualLead:
      "Każda domena wymaga innej sekwencji działania. Największy błąd to stosowanie tej samej metody do prostego procesu, złożonej zmiany i sytuacji kryzysowej.",
    domainsTitle: "Domeny modelu Cynefin",
    domains: [
      {
        key: "clear",
        code: "01",
        title: "Prosty / jasny",
        characteristic: [
          "związki przyczynowo-skutkowe są oczywiste",
          "odpowiedzi są znane i przewidywalne",
          "wystarczą najlepsze praktyki i standardy"
        ],
        approach: "Zobacz -> Sklasyfikuj -> Reaguj",
        examples: ["obsługa klienta według ustalonego skryptu", "rutynowa księgowość"],
        management: "Stosuj procedury, standaryzuj działania i pilnuj powtarzalnej jakości."
      },
      {
        key: "complicated",
        code: "02",
        title: "Skomplikowany",
        characteristic: ["istnieje kilka dobrych rozwiązań", "potrzebna jest analiza ekspercka"],
        approach: "Zobacz -> Przeanalizuj -> Reaguj",
        examples: ["projektowanie systemów IT", "diagnostyka medyczna"],
        management: "Włącz ekspertów, porównuj opcje i korzystaj z dobrych praktyk."
      },
      {
        key: "complex",
        code: "03",
        title: "Złożony",
        characteristic: [
          "przyczyny i skutki są widoczne dopiero po czasie",
          "potrzebne są eksperymenty, testowanie i uczenie się"
        ],
        approach: "Eksperymentuj -> Obserwuj -> Reaguj",
        examples: ["zmiana kultury organizacyjnej", "wprowadzanie innowacji"],
        management: "Twórz bezpieczną przestrzeń na testy, krótkie iteracje i adaptację."
      },
      {
        key: "chaotic",
        code: "04",
        title: "Chaotyczny",
        characteristic: ["brakuje jasnych zależności", "wymagana jest szybka reakcja"],
        approach: "Działaj -> Obserwuj -> Reaguj",
        examples: ["katastrofy naturalne", "atak cybernetyczny"],
        management: "Najpierw stabilizuj sytuację, a dopiero potem analizuj i porządkuj działania."
      },
      {
        key: "disorder",
        code: "05",
        title: "Nieuporządkowany",
        characteristic: ["nie wiadomo, w której domenie jesteś", "każdy działa według własnego schematu"],
        approach: "Rozpoznaj domenę -> Dopasuj styl",
        examples: ["sprzeczne interpretacje problemu", "chaotyczne decyzje wielu interesariuszy"],
        management: "Zatrzymaj automatyczne reakcje, nazwij kontekst i przejdź do właściwej domeny."
      }
    ],
    benefitsTitle: "Dlaczego warto znać Cynefin?",
    benefits: [
      "ułatwia dopasowanie stylu zarządzania do sytuacji",
      "chroni przed stosowaniem nieadekwatnych metod",
      "pomaga podejmować decyzje z większą świadomością kontekstu"
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Cynefin przypomina, że skuteczne zarządzanie zaczyna się od rozpoznania kontekstu. Inaczej pracujemy tam, gdzie wystarczy procedura, inaczej tam, gdzie potrzebna jest wiedza ekspercka, a jeszcze inaczej w złożoności i chaosie. Dobre decyzje zaczynają się od dobrej diagnozy sytuacji.",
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
    otherLocale: { label: "PL", href: "/pl/model-cynefin-jak-podejmowac-decyzje-w-zlozonym-swiecie" },
    backToBlog: "Back to blog",
    category: "Decision making",
    title: "Cynefin model - how to make decisions in a complex world",
    date: "September 23, 2025",
    lead:
      "The Cynefin model helps leaders recognize context and match action to predictability, complexity, and urgency.",
    introTitle: "What is the Cynefin model?",
    introText:
      "The Cynefin model, pronounced “kuh-nev-in”, is a decision-making framework created by Dave Snowden. It does not offer one ready answer. Instead, it helps teams understand what kind of situation they are facing before choosing a response. That makes it easier to select the right management style: from procedures and good practices to experiments, rapid learning, or immediate crisis stabilization.",
    visualTitle: "5 domains of reality",
    visualLead:
      "Each domain requires a different decision sequence. The major mistake is using the same method for a routine process, a complex change, and a crisis.",
    domainsTitle: "Cynefin model domains",
    domains: [
      {
        key: "clear",
        code: "01",
        title: "Clear / obvious",
        characteristic: [
          "cause and effect relationships are obvious",
          "answers are known and predictable",
          "best practices and standards are enough"
        ],
        approach: "Sense -> Categorize -> Respond",
        examples: ["customer service based on a fixed script", "routine accounting"],
        management: "Use procedures, standardize work, and protect repeatable quality."
      },
      {
        key: "complicated",
        code: "02",
        title: "Complicated",
        characteristic: ["there are several good solutions", "expert analysis is needed"],
        approach: "Sense -> Analyze -> Respond",
        examples: ["IT systems design", "medical diagnostics"],
        management: "Bring in experts, compare options, and use good practices."
      },
      {
        key: "complex",
        code: "03",
        title: "Complex",
        characteristic: [
          "cause and effect become clear only over time",
          "experiments, testing, and learning are required"
        ],
        approach: "Probe -> Sense -> Respond",
        examples: ["organizational culture change", "introducing innovation"],
        management: "Create safe-to-learn experiments, short iterations, and adaptive decisions."
      },
      {
        key: "chaotic",
        code: "04",
        title: "Chaotic",
        characteristic: ["relationships are unclear", "fast action is required"],
        approach: "Act -> Sense -> Respond",
        examples: ["natural disasters", "cyberattack response"],
        management: "Stabilize first, then analyze and organize the response."
      },
      {
        key: "disorder",
        code: "05",
        title: "Disorder",
        characteristic: ["the domain is not yet known", "people act from their own default patterns"],
        approach: "Identify the domain -> Match the style",
        examples: ["conflicting interpretations of a problem", "many stakeholders making chaotic decisions"],
        management: "Pause automatic reactions, name the context, and move into the right domain."
      }
    ],
    benefitsTitle: "Why is Cynefin useful?",
    benefits: [
      "helps match management style to the situation",
      "protects teams from using unsuitable methods",
      "supports more context-aware decisions"
    ],
    summaryTitle: "Summary",
    summaryText:
      "Cynefin reminds us that effective management starts with recognizing context. We work differently when a procedure is enough, when expertise is needed, and when complexity or chaos dominates. Good decisions begin with a good diagnosis of the situation.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function CynefinArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/cynefin.png"
              alt={locale === "pl" ? "Grafika przedstawiająca model Cynefin" : "Graphic showing the Cynefin model"}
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
            <h2>{t.visualTitle}</h2>
            <p>{t.visualLead}</p>
          </div>
          <div className="cynefin-map" aria-label={t.visualTitle}>
            {t.domains.map((domain) => (
              <article className={`cynefin-domain ${domain.key}`} key={domain.key}>
                <span>{domain.code}</span>
                <h3>{domain.title}</h3>
                <p>{domain.approach}</p>
              </article>
            ))}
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
                <p>
                  <strong>{locale === "pl" ? "Podejście:" : "Approach:"}</strong> {domain.approach}
                </p>
                <strong>{locale === "pl" ? "Przykłady:" : "Examples:"}</strong>
                <ul className="article-compact-list">
                  {domain.examples.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>
                  <strong>{locale === "pl" ? "Zarządzanie:" : "Management:"}</strong> {domain.management}
                </p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{locale === "pl" ? "Podsumowanie domen" : "Domain summary"}</h2>
          </div>
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  <th>{locale === "pl" ? "Domena" : "Domain"}</th>
                  <th>{locale === "pl" ? "Charakterystyka" : "Characteristics"}</th>
                  <th>{locale === "pl" ? "Podejście decyzyjne" : "Decision approach"}</th>
                </tr>
              </thead>
              <tbody>
                {t.domains.map((domain) => (
                  <tr key={domain.code}>
                    <td>{domain.title}</td>
                    <td>{domain.characteristic.join("; ")}</td>
                    <td>{domain.approach}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
