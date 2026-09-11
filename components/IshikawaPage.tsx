"use client";

import { useMemo, useState } from "react";

type Locale = "pl" | "en";
type Side = "top" | "bottom";

type Category = {
  id: number;
  side: Side;
  name: string;
  causes: string[];
};

type IshikawaCopy = {
  brandLine: string;
  nav: Array<{ label: string; href: string }>;
  otherLocale: { label: string; href: string };
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  primaryCta: string;
  secondaryCta: string;
  toolTitle: string;
  instruction: string;
  addTop: string;
  addBottom: string;
  fullscreen: string;
  closeFullscreen: string;
  modalTitle: string;
  problemLabel: string;
  problemPlaceholder: string;
  categoryPlaceholder: string;
  causePlaceholder: string;
  addCause: string;
  removeCause: string;
  topLabel: string;
  bottomLabel: string;
  knowledgeTitle: string;
  knowledgeText: string;
  stepsTitle: string;
  steps: string[];
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, IshikawaCopy> = {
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
    otherLocale: { label: "EN", href: "/en/diagram-ishikawy" },
    heroEyebrow: "Analiza przyczyn i skutków",
    heroTitle: "Diagram Ishikawy",
    heroText:
      "Utwórz diagram rybiej ości online, opisz problem i uporządkuj potencjalne przyczyny w kategoriach. To szybki sposób na analizę jakości, procesu, ryzyka lub opóźnień w projekcie.",
    primaryCta: "Zbuduj diagram",
    secondaryCta: "Wróć do kalkulatorów",
    toolTitle: "Diagram Ishikawy (Fishbone)",
    instruction:
      "Wpisz problem lub skutek, dopasuj kategorie i dodaj przyczyny. Kategorie z górnej i dolnej części układają się po obu stronach głównej osi diagramu.",
    addTop: "+ Kategoria (góra)",
    addBottom: "+ Kategoria (dół)",
    fullscreen: "Pokaż na pełnym ekranie",
    closeFullscreen: "Zamknij",
    modalTitle: "Diagram Ishikawy - pełny ekran",
    problemLabel: "Problem / Skutek",
    problemPlaceholder: "np. Opóźnienia w projekcie",
    categoryPlaceholder: "Kategoria",
    causePlaceholder: "Przyczyna",
    addCause: "+ Dodaj przyczynę",
    removeCause: "Usuń przyczynę",
    topLabel: "Górne kategorie",
    bottomLabel: "Dolne kategorie",
    knowledgeTitle: "Kiedy użyć diagramu Ishikawy?",
    knowledgeText:
      "Diagram pomaga rozdzielić symptom od przyczyn. Sprawdza się podczas warsztatów, retrospektyw, analizy ryzyka i pracy nad usprawnieniem procesu, gdy zespół potrzebuje wspólnej mapy hipotez.",
    stepsTitle: "Jak pracować z diagramem",
    steps: [
      "Zdefiniuj skutek w możliwie konkretny sposób.",
      "Nazwij główne kategorie przyczyn, np. ludzie, narzędzia, metody lub dane.",
      "Dopisuj przyczyny jako hipotezy, a potem wybierz te, które wymagają weryfikacji.",
      "Po analizie zamień najważniejsze przyczyny na działania korygujące."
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
    otherLocale: { label: "PL", href: "/pl/diagram-ishikawy" },
    heroEyebrow: "Cause-and-effect analysis",
    heroTitle: "Ishikawa Diagram",
    heroText:
      "Create a fishbone diagram online, describe the problem, and organize potential causes into categories. It is a fast way to analyze quality, process, risk, or project delays.",
    primaryCta: "Build the diagram",
    secondaryCta: "Back to calculators",
    toolTitle: "Ishikawa Diagram (Fishbone)",
    instruction:
      "Enter the problem or effect, adjust categories, and add causes. Top and bottom categories are placed on both sides of the main diagram spine.",
    addTop: "+ Category (top)",
    addBottom: "+ Category (bottom)",
    fullscreen: "Show fullscreen",
    closeFullscreen: "Close",
    modalTitle: "Ishikawa Diagram - fullscreen",
    problemLabel: "Problem / Effect",
    problemPlaceholder: "e.g. Project delays",
    categoryPlaceholder: "Category",
    causePlaceholder: "Cause",
    addCause: "+ Add cause",
    removeCause: "Remove cause",
    topLabel: "Top categories",
    bottomLabel: "Bottom categories",
    knowledgeTitle: "When to use an Ishikawa diagram?",
    knowledgeText:
      "The diagram helps separate a symptom from possible causes. It works well in workshops, retrospectives, risk analysis, and process improvement when the team needs a shared map of hypotheses.",
    stepsTitle: "How to work with the diagram",
    steps: [
      "Define the effect as specifically as possible.",
      "Name the main cause categories, such as people, tools, methods, or data.",
      "Add causes as hypotheses, then choose the ones that need validation.",
      "After the analysis, turn the most important causes into corrective actions."
    ],
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

const defaults: Record<Locale, Category[]> = {
  pl: [
    { id: 1, side: "top", name: "Man (Ludzie)", causes: ["Kompetencje", "Dostępność"] },
    { id: 2, side: "top", name: "Machine (Maszyny/narzędzia)", causes: ["Systemy", "Automatyzacja"] },
    { id: 3, side: "top", name: "Method (Metody/procesy)", causes: ["Procedury", "Priorytety"] },
    { id: 4, side: "bottom", name: "Material (Materiały/zasoby)", causes: ["Dane wejściowe"] },
    { id: 5, side: "bottom", name: "Measurement (Pomiar/dane)", causes: ["Metryki", "Raportowanie"] },
    { id: 6, side: "bottom", name: "Management (Zarządzanie)", causes: ["Decyzje", "Eskalacje"] }
  ],
  en: [
    { id: 1, side: "top", name: "Man (People)", causes: ["Skills", "Availability"] },
    { id: 2, side: "top", name: "Machine (Tools)", causes: ["Systems", "Automation"] },
    { id: 3, side: "top", name: "Method (Processes)", causes: ["Procedures", "Priorities"] },
    { id: 4, side: "bottom", name: "Material (Resources)", causes: ["Input data"] },
    { id: 5, side: "bottom", name: "Measurement (Data)", causes: ["Metrics", "Reporting"] },
    { id: 6, side: "bottom", name: "Management", causes: ["Decisions", "Escalations"] }
  ]
};

function indexedCategories(categories: Category[], side: Side) {
  const items = categories.filter((category) => category.side === side);
  return items.map((category, index) => ({ category, index, total: items.length }));
}

function useDiagramPositions(categories: Category[]) {
  return useMemo(
    () => ({
      top: indexedCategories(categories, "top"),
      bottom: indexedCategories(categories, "bottom")
    }),
    [categories]
  );
}

function DiagramCanvas({
  categories,
  problem,
  t,
  compact = false
}: {
  categories: Category[];
  problem: string;
  t: IshikawaCopy;
  compact?: boolean;
}) {
  const positions = useDiagramPositions(categories);
  const centerY = 300;
  const startX = 80;
  const categoryGap = 250;
  const branchStartX = 190;
  const longestSide = Math.max(positions.top.length, positions.bottom.length, 1);
  const headStartX = branchStartX + longestSide * categoryGap + 20;
  const noseX = headStartX + 130;
  const diagramWidth = noseX + 56;

  return (
    <div className={compact ? "ishikawa-stage is-modal" : "ishikawa-stage"}>
      <div className="ishikawa-board" style={{ width: diagramWidth, minWidth: diagramWidth }}>
        <svg aria-hidden="true" className="ishikawa-svg" viewBox={`0 0 ${diagramWidth} 600`}>
          <path className="ish-body" d={`M ${startX} ${centerY} C ${headStartX - 360} 286, ${headStartX - 150} 286, ${headStartX} ${centerY}`} />
          <line className="ish-line main" x1={startX} x2={headStartX + 12} y1={centerY} y2={centerY} />
          <polygon className="ish-head" points={`${headStartX},238 ${noseX},300 ${headStartX},362`} />
          <circle className="ish-eye" cx={noseX - 28} cy="285" r="6" />
          <path className="ish-mouth" d={`M ${noseX - 34} 318 Q ${noseX - 22} 326 ${noseX - 10} 318`} />
          <path className="ish-tail" d="M 82 300 L 24 236 L 48 300 L 24 364 Z" />
          {[...positions.top, ...positions.bottom].map(({ category, index }) => {
            const x = branchStartX + index * categoryGap;
            const isTop = category.side === "top";
            const endY = isTop ? 118 : 482;
            return (
              <g key={category.id}>
                <line className="ish-line branch" x1={x + 112} x2={x} y1={centerY} y2={endY} />
                {category.causes.map((_, causeIndex) => {
                  const offset = causeIndex * 24;
                  const causeY = isTop ? endY + 38 + offset : endY - 38 - offset;
                  const causeEndY = isTop ? causeY - 28 : causeY + 28;
                  return (
                    <line
                      className="ish-line cause"
                      key={`${category.id}-${causeIndex}`}
                      x1={x + 18 + causeIndex * 12}
                      x2={x + 82 + causeIndex * 12}
                      y1={causeY}
                      y2={causeEndY}
                    />
                  );
                })}
              </g>
            );
          })}
        </svg>
        <div className="ishikawa-problem" style={{ left: headStartX - 10 }}>
          <span>{t.problemLabel}</span>
          <strong>{problem.trim() || t.problemPlaceholder}</strong>
        </div>
        {[...positions.top, ...positions.bottom].map(({ category, index }) => {
          const x = branchStartX - 102 + index * categoryGap;
          return (
            <div
              className={`ishikawa-label ${category.side === "top" ? "is-top" : "is-bottom"}`}
              key={category.id}
              style={{
                left: x,
                top: category.side === "top" ? 36 : 432
              }}
            >
              <strong>{category.name || t.categoryPlaceholder}</strong>
              <ul>
                {category.causes.filter(Boolean).slice(0, 4).map((cause, causeIndex) => (
                  <li key={`${category.id}-${causeIndex}`}>{cause}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function IshikawaPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [problem, setProblem] = useState(locale === "pl" ? "Opóźnienia w projekcie" : "Project delays");
  const [categories, setCategories] = useState<Category[]>(defaults[locale]);
  const [isFullscreen, setIsFullscreen] = useState(false);

  function addCategory(side: Side) {
    setCategories((current) => [
      ...current,
      {
        id: Date.now(),
        side,
        name: locale === "pl" ? "Nowa kategoria" : "New category",
        causes: [""]
      }
    ]);
  }

  function updateCategory(id: number, name: string) {
    setCategories((current) => current.map((category) => (category.id === id ? { ...category, name } : category)));
  }

  function updateCause(categoryId: number, index: number, value: string) {
    setCategories((current) =>
      current.map((category) =>
        category.id === categoryId
          ? {
              ...category,
              causes: category.causes.map((cause, causeIndex) => (causeIndex === index ? value : cause))
            }
          : category
      )
    );
  }

  function addCause(categoryId: number) {
    setCategories((current) =>
      current.map((category) => (category.id === categoryId ? { ...category, causes: [...category.causes, ""] } : category))
    );
  }

  function removeCause(categoryId: number, index: number) {
    setCategories((current) =>
      current.map((category) =>
        category.id === categoryId
          ? { ...category, causes: category.causes.filter((_, causeIndex) => causeIndex !== index) }
          : category
      )
    );
  }

  const grouped = {
    top: categories.filter((category) => category.side === "top"),
    bottom: categories.filter((category) => category.side === "bottom")
  };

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
            <a className="button" href="#ishikawa-tool">
              {t.primaryCta}
            </a>
            <a className="button secondary" href={`/${locale}/kalkulatory`}>
              {t.secondaryCta}
            </a>
          </div>
        </div>
        <div className="ishikawa-hero-card" aria-label={t.toolTitle}>
          <span>Fishbone</span>
          <strong>{categories.length}</strong>
          <p>{locale === "pl" ? "kategorii przyczyn" : "cause categories"}</p>
        </div>
      </section>

      <section className="section ishikawa-tool" id="ishikawa-tool">
        <div className="section-header">
          <h2>{t.toolTitle}</h2>
          <p>{t.instruction}</p>
        </div>

        <div className="ishikawa-workspace">
          <div className="ishikawa-controls">
            <label className="evm-field">
              <span>{t.problemLabel}</span>
              <div>
                <input
                  aria-label={t.problemLabel}
                  onChange={(event) => setProblem(event.target.value)}
                  placeholder={t.problemPlaceholder}
                  type="text"
                  value={problem}
                />
              </div>
            </label>

            <div className="ishikawa-actions">
              <button type="button" onClick={() => addCategory("top")}>
                {t.addTop}
              </button>
              <button type="button" onClick={() => addCategory("bottom")}>
                {t.addBottom}
              </button>
              <button className="secondary-action" type="button" onClick={() => setIsFullscreen(true)}>
                {t.fullscreen}
              </button>
            </div>

            {(["top", "bottom"] as Side[]).map((side) => (
              <section className="ishikawa-category-group" key={side}>
                <h3>{side === "top" ? t.topLabel : t.bottomLabel}</h3>
                {grouped[side].map((category) => (
                  <article className="ishikawa-category-editor" key={category.id}>
                    <input
                      aria-label={t.categoryPlaceholder}
                      onChange={(event) => updateCategory(category.id, event.target.value)}
                      placeholder={t.categoryPlaceholder}
                      type="text"
                      value={category.name}
                    />
                    <div className="ishikawa-cause-list">
                      {category.causes.map((cause, index) => (
                        <div className="ishikawa-cause-row" key={`${category.id}-${index}`}>
                          <input
                            aria-label={t.causePlaceholder}
                            onChange={(event) => updateCause(category.id, index, event.target.value)}
                            placeholder={t.causePlaceholder}
                            type="text"
                            value={cause}
                          />
                          <button aria-label={t.removeCause} type="button" onClick={() => removeCause(category.id, index)}>
                            x
                          </button>
                        </div>
                      ))}
                    </div>
                    <button className="ishikawa-mini-button" type="button" onClick={() => addCause(category.id)}>
                      {t.addCause}
                    </button>
                  </article>
                ))}
              </section>
            ))}
          </div>

          <DiagramCanvas categories={categories} problem={problem} t={t} />
        </div>
      </section>

      <section className="section evm-knowledge">
        <article>
          <h2>{t.knowledgeTitle}</h2>
          <p>{t.knowledgeText}</p>
        </article>
        <article>
          <h2>{t.stepsTitle}</h2>
          <ul className="plain-list">
            {t.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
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

      {isFullscreen ? (
        <div className="ishikawa-modal" role="dialog" aria-modal="true" aria-labelledby="ishikawa-modal-title">
          <div className="ishikawa-modal-bar">
            <h2 id="ishikawa-modal-title">{t.modalTitle}</h2>
            <button type="button" onClick={() => setIsFullscreen(false)}>
              {t.closeFullscreen}
            </button>
          </div>
          <DiagramCanvas categories={categories} compact problem={problem} t={t} />
        </div>
      ) : null}
    </main>
  );
}
