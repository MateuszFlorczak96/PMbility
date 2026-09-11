"use client";

import { useMemo, useState } from "react";
import { MathFormula } from "./MathFormula";

type Locale = "pl" | "en";

type ChannelsCopy = {
  locale: Locale;
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  primaryCta: string;
  secondaryCta: string;
  formTitle: string;
  fieldLabel: string;
  fieldHelper: string;
  calculate: string;
  reset: string;
  resultsTitle: string;
  emptyResult: string;
  validation: {
    required: string;
    integer: string;
    minimum: string;
  };
  formulaTitle: string;
  formulaText: string;
  interpretationTitle: string;
  interpretation: Array<{ label: string; text: string }>;
  resultLabel: string;
  resultUnit: string;
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, ChannelsCopy> = {
  pl: {
    locale: "pl",
    brandLine: "Projekty, pasja, życie",
    nav: [
      { label: "Strona główna", href: "/pl" },
      { label: "O mnie", href: "/pl/o-mnie" },
      { label: "Portfolio", href: "/pl/portfolio" },
      { label: "Blog", href: "/pl/blog" },
      { label: "Kontakt", href: "/pl/kontakt" },
      { label: "Kalkulatory", href: "/pl/kalkulatory" }
    ],
    otherLocale: { label: "EN", href: "/en/kanal-komunikacji" },
    heroEyebrow: "Komunikacja w projekcie",
    heroTitle: "Kalkulator kanałów komunikacji",
    heroText:
      "Oblicz liczbę możliwych kanałów komunikacji w zespole projektowym. To proste narzędzie pokazuje, dlaczego wraz ze wzrostem liczby osób rośnie złożoność komunikacji.",
    primaryCta: "Oblicz kanały",
    secondaryCta: "Wróć do kalkulatorów",
    formTitle: "Dane wejściowe",
    fieldLabel: "Liczba osób w zespole (n)",
    fieldHelper: "Podaj liczbę członków zespołu lub osób, które mogą komunikować się między sobą.",
    calculate: "Oblicz",
    reset: "Reset",
    resultsTitle: "Wynik",
    emptyResult: "Wprowadź liczbę osób i zobacz, ile potencjalnych kanałów komunikacji powstaje.",
    validation: {
      required: "Uzupełnij liczbę osób.",
      integer: "Liczba osób musi być liczbą całkowitą.",
      minimum: "Liczba osób musi wynosić co najmniej 1."
    },
    formulaTitle: "Wzór użyty w kalkulatorze",
    formulaText: "Liczba kanałów komunikacji jest liczona według wzoru, gdzie n oznacza liczbę osób w zespole.",
    interpretationTitle: "Jak interpretować wynik",
    interpretation: [
      { label: "n = 1", text: "Nie ma kanału komunikacji, bo jedna osoba nie tworzy relacji z inną osobą." },
      { label: "n = 5", text: "Powstaje 10 możliwych kanałów komunikacji." },
      { label: "Wzrost zespołu", text: "Każda kolejna osoba zwiększa liczbę relacji szybciej niż liniowo." }
    ],
    resultLabel: "Liczba kanałów komunikacji",
    resultUnit: "kanałów",
    contactTitle: "Kontakt",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  },
  en: {
    locale: "en",
    brandLine: "Projects, passion, life",
    nav: [
      { label: "Home", href: "/en" },
      { label: "About me", href: "/en/o-mnie" },
      { label: "Portfolio", href: "/en/portfolio" },
      { label: "Blog", href: "/en/blog" },
      { label: "Contact", href: "/en/kontakt" },
      { label: "Calculators", href: "/en/kalkulatory" }
    ],
    otherLocale: { label: "PL", href: "/pl/kanal-komunikacji" },
    heroEyebrow: "Project communication",
    heroTitle: "Communication Channels Calculator",
    heroText:
      "Calculate the number of possible communication channels in a project team. This simple tool shows why communication complexity grows as the number of people increases.",
    primaryCta: "Calculate channels",
    secondaryCta: "Back to calculators",
    formTitle: "Inputs",
    fieldLabel: "Number of people in the team (n)",
    fieldHelper: "Enter the number of team members or people who may communicate with one another.",
    calculate: "Calculate",
    reset: "Reset",
    resultsTitle: "Result",
    emptyResult: "Enter the number of people and see how many potential communication channels appear.",
    validation: {
      required: "Enter the number of people.",
      integer: "The number of people must be an integer.",
      minimum: "The number of people must be at least 1."
    },
    formulaTitle: "Formula used by the calculator",
    formulaText: "The number of communication channels is calculated with this formula, where n is the number of people in the team.",
    interpretationTitle: "How to interpret the result",
    interpretation: [
      { label: "n = 1", text: "There is no communication channel because one person does not create a relationship with another person." },
      { label: "n = 5", text: "There are 10 possible communication channels." },
      { label: "Team growth", text: "Each additional person increases the number of relationships faster than linearly." }
    ],
    resultLabel: "Number of communication channels",
    resultUnit: "channels",
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

export function CommunicationChannelsPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [teamSize, setTeamSize] = useState("5");
  const [touched, setTouched] = useState(false);

  const parsed = Number(teamSize);
  const errors = useMemo(() => {
    const next: string[] = [];
    if (teamSize.trim() === "" || Number.isNaN(parsed)) next.push(t.validation.required);
    if (!Number.isNaN(parsed) && !Number.isInteger(parsed)) next.push(t.validation.integer);
    if (!Number.isNaN(parsed) && parsed < 1) next.push(t.validation.minimum);
    return next;
  }, [parsed, t, teamSize]);

  const channels = errors.length ? null : (parsed * (parsed - 1)) / 2;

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

      <section className="evm-hero">
        <div>
          <p className="eyebrow">{t.heroEyebrow}</p>
          <h1>{t.heroTitle}</h1>
          <p className="lead">{t.heroText}</p>
          <div className="hero-actions">
            <a className="button" href="#calculator">
              {t.primaryCta}
            </a>
            <a className="button secondary" href={`/${locale}/kalkulatory`}>
              {t.secondaryCta}
            </a>
          </div>
        </div>
        <div className="evm-metric-stack" aria-label={t.resultsTitle}>
          {["n", "n - 1", "÷ 2", "L"].map((metric) => (
            <span key={metric}>{metric}</span>
          ))}
        </div>
      </section>

      <section className="section evm-layout" id="calculator">
        <form
          className="evm-form"
          onSubmit={(event) => {
            event.preventDefault();
            setTouched(true);
          }}
        >
          <h2>{t.formTitle}</h2>
          <label className="evm-field">
            <span>{t.fieldLabel}</span>
            <div>
              <input
                min={1}
                step={1}
                type="number"
                value={teamSize}
                onChange={(event) => setTeamSize(event.target.value)}
              />
              <strong>n</strong>
            </div>
            <small>{t.fieldHelper}</small>
          </label>
          <div className="evm-actions">
            <button type="submit">{t.calculate}</button>
            <button
              type="button"
              className="secondary-action"
              onClick={() => {
                setTeamSize("5");
                setTouched(false);
              }}
            >
              {t.reset}
            </button>
          </div>
        </form>

        <aside className="evm-results" aria-live="polite">
          <h2>{t.resultsTitle}</h2>
          {touched && errors.length > 0 ? (
            <div className="evm-alert-list">
              {errors.map((error) => (
                <p key={error}>{error}</p>
              ))}
            </div>
          ) : null}
          {!touched ? <p className="evm-empty">{t.emptyResult}</p> : null}
          {touched && channels !== null ? (
            <div className="evm-result-groups">
              <section className="evm-result-group">
                <h3>{t.resultLabel}</h3>
                <div className="evm-result-grid single-result">
                  <div>
                    <span>L</span>
                    <strong>
                      {channels} {t.resultUnit}
                    </strong>
                  </div>
                </div>
              </section>
            </div>
          ) : null}
        </aside>
      </section>

      <section className="section evm-knowledge">
        <article>
          <h2>{t.formulaTitle}</h2>
          <p>{t.formulaText}</p>
          <div className="inline-formula-list">
            <MathFormula value="L = n × (n - 1) / 2" />
          </div>
        </article>
        <article>
          <h2>{t.interpretationTitle}</h2>
          <div className="evm-interpretation-list">
            {t.interpretation.map((item) => (
              <div key={item.label}>
                <strong>{item.label}</strong>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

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
