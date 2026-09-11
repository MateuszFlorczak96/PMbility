type Locale = "pl" | "en";

type Technique = {
  name: string;
  description: string;
  when?: string;
  example?: string;
  plus: string;
  minus: string;
};

type Recommendation = {
  situation: string;
  technique: string;
};

type DisputeReactionsCopy = {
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
  techniquesTitle: string;
  techniques: Technique[];
  recommendationsTitle: string;
  recommendations: Recommendation[];
  competenciesTitle: string;
  competencies: string[];
  summaryTitle: string;
  summaryText: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, DisputeReactionsCopy> = {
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
    otherLocale: { label: "EN", href: "/en/dispute-reactions-in-projects-pmi-approach" },
    backToBlog: "Wróć do bloga",
    category: "Zarządzanie konfliktem",
    title: "Reakcje na spory w projektach - podejście PMI",
    date: "03 października 2025",
    lead:
      "Poznaj sześć technik rozwiązywania konfliktów według PMI i sprawdź, kiedy warto stosować każdą z nich.",
    introTitle: "Dlaczego spory trzeba prowadzić świadomie?",
    introText:
      "W projektach nieuniknione są konflikty, nieporozumienia i różnice zdań. Według metodyki PMI skuteczne zarządzanie nimi pomaga utrzymać dobrą atmosferę, sprawność decyzyjną i efektywność zespołu. Dobór techniki powinien zależeć od znaczenia konfliktu, presji czasu, relacji między stronami i oczekiwanego efektu.",
    techniquesTitle: "Główne techniki rozwiązywania sporów według PMI",
    techniques: [
      {
        name: "Unikanie (Avoiding / Withdrawal)",
        description: "Odsunięcie się od konfliktu, zignorowanie go lub odłożenie rozmowy na później.",
        when: "Gdy konflikt jest niewielki albo zespół potrzebuje krótkiej przerwy, aby ochłonąć.",
        plus: "Daje czas i ogranicza eskalację w mało istotnych sprawach.",
        minus: "Problem może powrócić, ponieważ nie zostaje rozwiązany u źródła."
      },
      {
        name: "Wygładzanie (Smoothing / Accommodating)",
        description: "Minimalizowanie różnic i podkreślanie wspólnych punktów.",
        example: "Obaj macie dobre pomysły - dokończmy sprint, a potem wrócimy do tematu.",
        plus: "Pomaga utrzymać harmonię i chronić relacje.",
        minus: "Może tłumić emocje i nie usuwać prawdziwej przyczyny sporu."
      },
      {
        name: "Kompromis (Compromising)",
        description: "Obie strony częściowo ustępują, aby osiągnąć akceptowalne wspólne rozwiązanie.",
        plus: "Pozwala szybko podjąć decyzję i zachować równowagę interesów.",
        minus: "Żadna ze stron nie otrzymuje pełnego rozwiązania."
      },
      {
        name: "Wymuszanie (Forcing / Competing)",
        description: "Narzucenie rozwiązania przez osobę z większym wpływem, odpowiedzialnością lub autorytetem.",
        example: "Kierownik projektu podejmuje decyzję w sytuacji krytycznej.",
        plus: "Daje szybkie działanie, gdy czas jest najważniejszy.",
        minus: "Może pogorszyć relacje i obniżyć poczucie wpływu w zespole."
      },
      {
        name: "Współpraca (Collaborating / Problem Solving)",
        description: "Otwarte poszukiwanie rozwiązania satysfakcjonującego wszystkie strony.",
        plus: "Prowadzi do trwałych, jakościowych rozwiązań typu win-win.",
        minus: "Wymaga czasu, zaufania i dobrej komunikacji."
      },
      {
        name: "Uległość (Accommodating)",
        description: "Jedna ze stron przyjmuje rozwiązanie drugiej, aby zachować spokój lub relację.",
        plus: "Chroni relacje, gdy spór nie jest strategicznie ważny.",
        minus: "Może prowadzić do frustracji i poczucia niesprawiedliwości."
      }
    ],
    recommendationsTitle: "Kiedy stosować którą technikę?",
    recommendations: [
      { situation: "Potrzeba szybkiej decyzji", technique: "Wymuszanie" },
      { situation: "Chęć trwałego rozwiązania konfliktu", technique: "Współpraca" },
      { situation: "Spór o niskim znaczeniu", technique: "Unikanie" },
      { situation: "Ochrona relacji", technique: "Uległość lub wygładzanie" },
      { situation: "Brak pełnej zgody", technique: "Kompromis" }
    ],
    competenciesTitle: "Kluczowe kompetencje lidera",
    competencies: [
      "inteligencja emocjonalna, czyli rozumienie emocji swoich i innych",
      "empatia oraz aktywne słuchanie, które pomagają dotrzeć do przyczyn konfliktu",
      "otwartość i asertywność potrzebne w dialogu oraz podejmowaniu decyzji",
      "budowanie zaufania jako fundament skutecznego zespołu"
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Nie ma jednej techniki dobrej dla każdego sporu. Lider powinien świadomie dobrać reakcję do sytuacji: czasem chronić relację, czasem szybko zdecydować, a czasem poświęcić więcej czasu na współpracę i rozwiązanie problemu u źródła.",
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
    otherLocale: { label: "PL", href: "/pl/reakcje-na-spory-w-projektach-podejscie-pmi" },
    backToBlog: "Back to blog",
    category: "Conflict management",
    title: "Dispute reactions in projects - the PMI approach",
    date: "October 3, 2025",
    lead:
      "Learn six PMI conflict resolution techniques and see when each response is most useful.",
    introTitle: "Why should disputes be handled consciously?",
    introText:
      "Conflicts, misunderstandings, and differences of opinion are inevitable in projects. In the PMI approach, effective conflict management helps maintain a healthy atmosphere, decision speed, and team effectiveness. The right technique depends on conflict importance, time pressure, relationships, and the intended outcome.",
    techniquesTitle: "Main PMI dispute resolution techniques",
    techniques: [
      {
        name: "Avoiding / Withdrawal",
        description: "Stepping away from the conflict, ignoring it, or postponing the conversation.",
        when: "When the conflict is minor or the team needs a short pause to cool down.",
        plus: "Buys time and limits escalation in low-importance situations.",
        minus: "The problem may return because the root cause remains unresolved."
      },
      {
        name: "Smoothing / Accommodating",
        description: "Minimizing differences and emphasizing common ground.",
        example: "Both ideas are valuable - let us finish the sprint and return to this topic afterwards.",
        plus: "Helps preserve harmony and relationships.",
        minus: "May suppress emotions without removing the real cause."
      },
      {
        name: "Compromising",
        description: "Both sides partly give way to reach an acceptable shared solution.",
        plus: "Supports quick decisions and balances interests.",
        minus: "No side receives the full solution it wanted."
      },
      {
        name: "Forcing / Competing",
        description: "Imposing a solution by a person with stronger influence, responsibility, or authority.",
        example: "The project manager makes the decision in a critical situation.",
        plus: "Enables fast action when time matters most.",
        minus: "May damage relationships and reduce the team’s sense of influence."
      },
      {
        name: "Collaborating / Problem Solving",
        description: "Openly searching for a solution that satisfies all parties.",
        plus: "Leads to durable, high-quality win-win outcomes.",
        minus: "Requires time, trust, and good communication."
      },
      {
        name: "Accommodating",
        description: "One side accepts the other side’s solution to preserve calm or the relationship.",
        plus: "Protects relationships when the issue is not strategically important.",
        minus: "Can lead to frustration and a sense of unfairness."
      }
    ],
    recommendationsTitle: "When should each technique be used?",
    recommendations: [
      { situation: "A quick decision is needed", technique: "Forcing" },
      { situation: "A lasting conflict resolution is needed", technique: "Collaborating" },
      { situation: "The dispute has low importance", technique: "Avoiding" },
      { situation: "Relationships need protection", technique: "Accommodating or smoothing" },
      { situation: "There is no full agreement", technique: "Compromising" }
    ],
    competenciesTitle: "Key leadership competencies",
    competencies: [
      "emotional intelligence: understanding your own emotions and others’ emotions",
      "empathy and active listening to reveal the causes of conflict",
      "openness and assertiveness in dialogue and decision making",
      "trust building as the foundation of an effective team"
    ],
    summaryTitle: "Summary",
    summaryText:
      "There is no single technique that fits every dispute. A leader should select the response deliberately: sometimes protecting the relationship, sometimes deciding quickly, and sometimes investing more time in collaboration and root-cause resolution.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function DisputeReactionsArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/dispute-reactions.png"
              alt={locale === "pl" ? "Grafika o technikach rozwiązywania sporów" : "Graphic about dispute resolution techniques"}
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
            <h2>{t.techniquesTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.techniques.map((technique, index) => (
              <section className="formula-card" key={technique.name}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{technique.name}</h3>
                <p>{technique.description}</p>
                {technique.when ? <p><strong>{locale === "pl" ? "Kiedy:" : "When:"}</strong> {technique.when}</p> : null}
                {technique.example ? <p><strong>{locale === "pl" ? "Przykład:" : "Example:"}</strong> {technique.example}</p> : null}
                <p><strong>{locale === "pl" ? "Plus:" : "Plus:"}</strong> {technique.plus}</p>
                <p><strong>{locale === "pl" ? "Minus:" : "Minus:"}</strong> {technique.minus}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section article-two-column">
          <div>
            <div className="section-header">
              <h2>{t.recommendationsTitle}</h2>
            </div>
            <div className="article-table-wrap">
              <table className="article-table">
                <thead>
                  <tr>
                    <th>{locale === "pl" ? "Sytuacja" : "Situation"}</th>
                    <th>{locale === "pl" ? "Rekomendowana technika" : "Recommended technique"}</th>
                  </tr>
                </thead>
                <tbody>
                  {t.recommendations.map((item) => (
                    <tr key={item.situation}>
                      <td>{item.situation}</td>
                      <td>{item.technique}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="article-summary-box">
            <h2>{t.competenciesTitle}</h2>
            <ul className="article-compact-list">
              {t.competencies.map((competency) => (
                <li key={competency}>{competency}</li>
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
