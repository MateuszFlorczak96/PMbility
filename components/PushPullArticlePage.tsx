type Locale = "pl" | "en";

type CommunicationMode = {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  examples: string[];
  advantages: string[];
  disadvantages: string[];
};

type PushPullArticleCopy = {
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
  modesTitle: string;
  modes: CommunicationMode[];
  comparisonTitle: string;
  comparison: Array<{ feature: string; push: string; pull: string }>;
  summaryTitle: string;
  summaryText: string;
  finalNote: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, PushPullArticleCopy> = {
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
    otherLocale: { label: "EN", href: "/en/push-and-pull-communication-two-approaches-to-sharing-information-in-projects" },
    backToBlog: "Wróć do bloga",
    category: "Komunikacja projektowa",
    title: "Komunikacja Push i Pull - dwa podejścia do przekazywania informacji w projektach",
    date: "14 sierpnia 2025",
    lead:
      "W skutecznym zarządzaniu projektami komunikacja jest kluczem. Wybór sposobu przekazywania informacji wpływa na zrozumienie, zaangażowanie i efektywność zespołu.",
    introTitle: "Dwa sposoby przepływu informacji",
    introText:
      "Komunikacja push i pull różnią się tym, kto inicjuje przepływ informacji. W podejściu push nadawca dostarcza treść odbiorcom. W podejściu pull odbiorcy sami pobierają informacje wtedy, gdy ich potrzebują.",
    modesTitle: "Push i Pull w praktyce",
    modes: [
      {
        code: "PUSH",
        title: "Komunikacja PUSH",
        subtitle: "Szybka, kontrolowana, ale jednostronna",
        description:
          "To sposób komunikacji, w którym informacje są wysyłane bezpośrednio do odbiorców, niezależnie od tego, czy potrzebują ich w danym momencie. Sprawdza się tam, gdzie liczy się szybkość i kontrola nad przekazem.",
        features: ["inicjatywa po stronie nadawcy", "brak gwarancji zrozumienia wiadomości", "jednostronny przekaz bez natychmiastowej informacji zwrotnej"],
        examples: ["e-maile z raportami i przypomnieniami", "memos i komunikaty organizacyjne", "cykliczne raporty do interesariuszy", "wiadomości głosowe w sytuacjach awaryjnych"],
        advantages: ["szybkość i kontrola nad treścią", "możliwość dotarcia do wielu osób jednocześnie", "dobre dla komunikatów oficjalnych i krytycznych"],
        disadvantages: ["brak interakcji", "ryzyko przeciążenia informacyjnego", "niepewność co do skuteczności przekazu"]
      },
      {
        code: "PULL",
        title: "Komunikacja PULL",
        subtitle: "Elastyczna i zorientowana na odbiorcę",
        description:
          "W tym modelu odbiorcy sami decydują, kiedy i jakie informacje pobiorą. Sprawdza się tam, gdzie informacje są rozproszone, a potrzeby użytkowników różnorodne.",
        features: ["inicjatywa po stronie odbiorcy", "informacje dostępne w ustalonym miejscu", "większa autonomia i selektywność odbiorców"],
        examples: ["portale intranetowe z dokumentami", "repozytoria wiedzy, FAQ i instrukcje", "bazy danych projektowych", "kursy e-learningowe dostępne na żądanie"],
        advantages: ["mniejsze przeciążenie informacjami", "dostęp do aktualnych treści w dowolnym czasie", "samodzielność i zaangażowanie użytkowników"],
        disadvantages: ["ryzyko pominięcia ważnych informacji", "wymaga dobrze zorganizowanego systemu", "mniejsza kontrola nad tym, kto i kiedy przeczyta treść"]
      }
    ],
    comparisonTitle: "Porównanie komunikacji PUSH vs PULL",
    comparison: [
      { feature: "Inicjator komunikacji", push: "Nadawca", pull: "Odbiorca" },
      { feature: "Kierunek informacji", push: "Jednostronny", pull: "Na żądanie" },
      { feature: "Interakcja", push: "Brak natychmiastowej informacji zwrotnej", pull: "Możliwość dialogu po odczycie" },
      { feature: "Przykłady", push: "E-mail, raport, memo", pull: "Intranet, baza wiedzy, system LMS" },
      { feature: "Kontrola nad przekazem", push: "Wysoka: treść, czas i forma", pull: "Niższa: odbiorca decyduje, co i kiedy" },
      { feature: "Ryzyko", push: "Przeciążenie informacyjne", pull: "Pominięcie kluczowych informacji" }
    ],
    summaryTitle: "Podsumowanie",
    summaryText:
      "Zarówno komunikacja push, jak i pull mają swoje miejsce w skutecznym zarządzaniu projektami. Push sprawdza się, gdy ważne jest szybkie dotarcie z informacją, a pull wtedy, gdy liczy się elastyczność i dostępność wiedzy.",
    finalNote: "Najlepiej łączyć oba podejścia: kluczowe informacje dostarczać push, a mniej pilne materiały udostępniać w modelu pull.",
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
    otherLocale: { label: "PL", href: "/pl/komunikacja-push-i-pull-dwa-podejscia-do-przekazywania-informacji-w-projektach" },
    backToBlog: "Back to blog",
    category: "Project communication",
    title: "Push and Pull communication - two approaches to sharing information in projects",
    date: "August 14, 2025",
    lead:
      "In effective project management, communication is essential. The way information is shared affects understanding, engagement, and team efficiency.",
    introTitle: "Two ways information flows",
    introText:
      "Push and pull communication differ in who initiates the flow of information. In push communication, the sender delivers content to recipients. In pull communication, recipients retrieve information when they need it.",
    modesTitle: "Push and Pull in practice",
    modes: [
      {
        code: "PUSH",
        title: "PUSH communication",
        subtitle: "Fast and controlled, but one-way",
        description:
          "In this approach, information is sent directly to recipients whether they need it at that moment or not. It works well where speed and message control matter.",
        features: ["initiative is on the sender's side", "no guarantee that the message was understood", "one-way communication without immediate feedback"],
        examples: ["emails with reports and reminders", "memos and organizational announcements", "regular reports to stakeholders", "voice messages in emergency situations"],
        advantages: ["speed and control over content", "ability to reach many people at once", "good for official and critical messages"],
        disadvantages: ["limited interaction", "risk of information overload", "uncertainty about message effectiveness"]
      },
      {
        code: "PULL",
        title: "PULL communication",
        subtitle: "Flexible and recipient-oriented",
        description:
          "In this model, recipients decide when and what information they retrieve. It works well where information is distributed and user needs vary.",
        features: ["initiative is on the recipient's side", "information is available in a defined place", "greater autonomy and selectivity for recipients"],
        examples: ["intranet portals with documents", "knowledge repositories, FAQs, and instructions", "project databases", "on-demand e-learning courses"],
        advantages: ["less information overload", "access to current content at any time", "user independence and engagement"],
        disadvantages: ["risk of missing important information", "requires a well-organized system", "less control over who reads the content and when"]
      }
    ],
    comparisonTitle: "PUSH vs PULL communication comparison",
    comparison: [
      { feature: "Communication initiator", push: "Sender", pull: "Recipient" },
      { feature: "Information direction", push: "One-way", pull: "On demand" },
      { feature: "Interaction", push: "No immediate feedback", pull: "Dialogue possible after reading" },
      { feature: "Examples", push: "Email, report, memo", pull: "Intranet, knowledge base, LMS" },
      { feature: "Message control", push: "High: content, timing, and form", pull: "Lower: recipient decides what and when" },
      { feature: "Risk", push: "Information overload", pull: "Missing key information" }
    ],
    summaryTitle: "Summary",
    summaryText:
      "Both push and pull communication have a place in effective project management. Push works when information needs to reach people quickly, while pull works better when flexibility and knowledge availability matter.",
    finalNote: "The best approach is to combine both: deliver critical information through push and make less urgent materials available through pull.",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function PushPullArticlePage({ locale }: { locale: Locale }) {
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
              src="/images/blog/push-pull.png"
              alt={locale === "pl" ? "Grafika przedstawiająca komunikację push i pull" : "Graphic showing push and pull communication"}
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
            <h2>{t.modesTitle}</h2>
          </div>
          <div className="formula-grid">
            {t.modes.map((mode) => (
              <section className="formula-card" key={mode.code}>
                <span>{mode.code}</span>
                <h3>{mode.title}</h3>
                <strong>{mode.subtitle}</strong>
                <p>{mode.description}</p>
                <strong>{locale === "pl" ? "Cechy:" : "Features:"}</strong>
                <ul className="article-compact-list">
                  {mode.features.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <strong>{locale === "pl" ? "Przykłady:" : "Examples:"}</strong>
                <ul className="article-compact-list">
                  {mode.examples.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <strong>{locale === "pl" ? "Zalety:" : "Advantages:"}</strong>
                <ul className="article-compact-list">
                  {mode.advantages.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <strong>{locale === "pl" ? "Wady:" : "Disadvantages:"}</strong>
                <ul className="article-compact-list">
                  {mode.disadvantages.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="article-section">
          <div className="section-header">
            <h2>{t.comparisonTitle}</h2>
          </div>
          <div className="article-table-wrap">
            <table className="article-table">
              <thead>
                <tr>
                  <th>{locale === "pl" ? "Cecha" : "Feature"}</th>
                  <th>PUSH</th>
                  <th>PULL</th>
                </tr>
              </thead>
              <tbody>
                {t.comparison.map((item) => (
                  <tr key={item.feature}>
                    <td>{item.feature}</td>
                    <td>{item.push}</td>
                    <td>{item.pull}</td>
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
            <p>{t.finalNote}</p>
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
