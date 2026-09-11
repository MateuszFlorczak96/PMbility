"use client";

import { useMemo, useState } from "react";

type Locale = "pl" | "en";

type TaskRow = {
  id: number;
  name: string;
  predecessors: string;
  duration: string;
};

type CpmNode = {
  id: string;
  duration: number;
  preds: string[];
  succ: string[];
  es: number;
  ef: number;
  ls: number;
  lf: number;
  slack: number;
};

type CpmResult =
  | { ok: true; nodes: CpmNode[]; projectDuration: number; criticalPath: string[]; levels: Map<string, number> }
  | { ok: false; error: string };

type CpmCopy = {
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
  addTask: string;
  calculate: string;
  insertBelow: string;
  remove: string;
  task: string;
  predecessors: string;
  duration: string;
  actions: string;
  taskPlaceholder: string;
  predecessorsPlaceholder: string;
  durationPlaceholder: string;
  inputNote: string;
  resultsTitle: string;
  projectDuration: string;
  criticalPath: string;
  critical: string;
  yes: string;
  no: string;
  errorEmpty: string;
  errorDuplicate: (task: string) => string;
  errorDuration: (task: string) => string;
  errorMissingPred: (task: string, pred: string) => string;
  errorSelfPred: (task: string) => string;
  errorCycle: string;
  diagramTitle: string;
  diagramHint: string;
  knowledgeTitle: string;
  knowledgeText: string;
  stepsTitle: string;
  steps: string[];
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const copy: Record<Locale, CpmCopy> = {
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
    otherLocale: { label: "EN", href: "/en/cpm" },
    heroEyebrow: "Analiza harmonogramu",
    heroTitle: "Critical Path Method (CPM)",
    heroText:
      "Wpisz zadania, czas trwania i poprzedników, a kalkulator wyznaczy ścieżkę krytyczną, zapas czasu oraz diagram AON dla harmonogramu projektu.",
    primaryCta: "Oblicz CPM",
    secondaryCta: "Wróć do kalkulatorów",
    toolTitle: "CPM - kalkulator i diagram AON",
    instruction:
      "Nazwy zadań powinny być unikalne, np. A, B, C. Poprzedników podawaj po przecinku. Obliczenia są 1-based: ES startu = 1, EF = ES + czas - 1.",
    addTask: "+ Dodaj zadanie",
    calculate: "Oblicz CPM",
    insertBelow: "Wstaw poniżej",
    remove: "Usuń",
    task: "Zadanie",
    predecessors: "Poprzednicy",
    duration: "Czas trwania (dni)",
    actions: "Akcje",
    taskPlaceholder: "np. A",
    predecessorsPlaceholder: "np. A,B",
    durationPlaceholder: "np. 3",
    inputNote: "Po zmianie danych naciśnij ponownie „Oblicz CPM”, żeby odświeżyć wyniki.",
    resultsTitle: "Wyniki CPM",
    projectDuration: "Czas trwania projektu",
    criticalPath: "Ścieżka krytyczna",
    critical: "Krytyczne?",
    yes: "TAK",
    no: "-",
    errorEmpty: "Dodaj przynajmniej jedno zadanie.",
    errorDuplicate: (task) => `Duplikat nazwy zadania: "${task}".`,
    errorDuration: (task) => `Zadanie "${task}" ma niepoprawny czas trwania.`,
    errorMissingPred: (task, pred) => `Zadanie "${task}" ma nieistniejącego poprzednika "${pred}".`,
    errorSelfPred: (task) => `Zadanie "${task}" nie może być własnym poprzednikiem.`,
    errorCycle: "Wykryto cykl w poprzednikach - sprawdź zależności.",
    diagramTitle: "Diagram AON",
    diagramHint: "Czerwone węzły i strzałki oznaczają przebieg krytyczny.",
    knowledgeTitle: "Do czego służy CPM?",
    knowledgeText:
      "Metoda ścieżki krytycznej pokazuje minimalny czas realizacji projektu i zadania, których opóźnienie przesuwa cały harmonogram. Pomaga ustalić priorytety, pilnować zależności i rozmawiać z zespołem o ryzykach terminowych.",
    stepsTitle: "Jak czytać wyniki",
    steps: [
      "ES i EF pokazują najwcześniejszy możliwy start oraz koniec zadania.",
      "LS i LF pokazują najpóźniejszy start oraz koniec bez opóźnienia projektu.",
      "Slack równy 0 oznacza zadanie krytyczne.",
      "Ścieżka krytyczna to ciąg zadań, który wyznacza czas trwania projektu."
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
    otherLocale: { label: "PL", href: "/pl/cpm" },
    heroEyebrow: "Schedule analysis",
    heroTitle: "Critical Path Method (CPM)",
    heroText:
      "Enter tasks, durations, and predecessors, and the calculator will identify the critical path, float, and an AON diagram for the project schedule.",
    primaryCta: "Calculate CPM",
    secondaryCta: "Back to calculators",
    toolTitle: "CPM - calculator and AON diagram",
    instruction:
      "Task names should be unique, such as A, B, C. Enter predecessors separated by commas. Calculations are 1-based: start ES = 1, EF = ES + duration - 1.",
    addTask: "+ Add task",
    calculate: "Calculate CPM",
    insertBelow: "Insert below",
    remove: "Remove",
    task: "Task",
    predecessors: "Predecessors",
    duration: "Duration (days)",
    actions: "Actions",
    taskPlaceholder: "e.g. A",
    predecessorsPlaceholder: "e.g. A,B",
    durationPlaceholder: "e.g. 3",
    inputNote: "After changing the data, press Calculate CPM again to refresh the results.",
    resultsTitle: "CPM results",
    projectDuration: "Project duration",
    criticalPath: "Critical path",
    critical: "Critical?",
    yes: "YES",
    no: "-",
    errorEmpty: "Add at least one task.",
    errorDuplicate: (task) => `Duplicate task name: "${task}".`,
    errorDuration: (task) => `Task "${task}" has an invalid duration.`,
    errorMissingPred: (task, pred) => `Task "${task}" has a missing predecessor "${pred}".`,
    errorSelfPred: (task) => `Task "${task}" cannot be its own predecessor.`,
    errorCycle: "A cycle was detected in predecessors - check the dependencies.",
    diagramTitle: "AON diagram",
    diagramHint: "Red nodes and arrows mark the critical sequence.",
    knowledgeTitle: "What is CPM used for?",
    knowledgeText:
      "The Critical Path Method shows the minimum project duration and the tasks whose delay moves the whole schedule. It helps prioritize work, manage dependencies, and discuss schedule risk with the team.",
    stepsTitle: "How to read the results",
    steps: [
      "ES and EF show the earliest possible start and finish of a task.",
      "LS and LF show the latest start and finish without delaying the project.",
      "Slack equal to 0 means the task is critical.",
      "The critical path is the sequence of tasks that determines project duration."
    ],
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

function initialRows(): TaskRow[] {
  return [
    { id: 1, name: "A", predecessors: "", duration: "3" },
    { id: 2, name: "B", predecessors: "A", duration: "2" },
    { id: 3, name: "C", predecessors: "A", duration: "4" },
    { id: 4, name: "D", predecessors: "B,C", duration: "5" }
  ];
}

function parseRows(rows: TaskRow[]) {
  return rows
    .map((row) => ({
      id: row.name.trim(),
      duration: Number.parseInt(row.duration, 10),
      preds: row.predecessors
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    }))
    .filter((row) => row.id);
}

function computeCpm(rows: TaskRow[], t: CpmCopy): CpmResult {
  const tasks = parseRows(rows);
  if (!tasks.length) return { ok: false, error: t.errorEmpty };

  const duplicate = tasks.find((task, index) => tasks.findIndex((item) => item.id === task.id) !== index);
  if (duplicate) return { ok: false, error: t.errorDuplicate(duplicate.id) };

  const ids = new Set(tasks.map((task) => task.id));
  for (const task of tasks) {
    if (!Number.isFinite(task.duration) || task.duration <= 0) return { ok: false, error: t.errorDuration(task.id) };
    for (const pred of task.preds) {
      if (!ids.has(pred)) return { ok: false, error: t.errorMissingPred(task.id, pred) };
      if (pred === task.id) return { ok: false, error: t.errorSelfPred(task.id) };
    }
  }

  const graph = new Map<string, CpmNode>();
  tasks.forEach((task) =>
    graph.set(task.id, {
      id: task.id,
      duration: task.duration,
      preds: [...task.preds],
      succ: [],
      es: 0,
      ef: 0,
      ls: 0,
      lf: 0,
      slack: 0
    })
  );
  graph.forEach((node) => node.preds.forEach((pred) => graph.get(pred)?.succ.push(node.id)));

  const indegree = new Map<string, number>();
  graph.forEach((node) => indegree.set(node.id, node.preds.length));
  const queue = Array.from(indegree.entries())
    .filter(([, value]) => value === 0)
    .map(([key]) => key);
  const topo: string[] = [];

  while (queue.length) {
    const current = queue.shift();
    if (!current) continue;
    topo.push(current);
    graph.get(current)?.succ.forEach((successor) => {
      indegree.set(successor, (indegree.get(successor) ?? 0) - 1);
      if (indegree.get(successor) === 0) queue.push(successor);
    });
  }

  if (topo.length !== graph.size) return { ok: false, error: t.errorCycle };

  topo.forEach((id) => {
    const node = graph.get(id);
    if (!node) return;
    node.es = node.preds.length ? Math.max(...node.preds.map((pred) => graph.get(pred)?.ef ?? 0)) + 1 : 1;
    node.ef = node.es + node.duration - 1;
  });

  const projectDuration = Math.max(...Array.from(graph.values()).map((node) => node.ef));
  [...topo].reverse().forEach((id) => {
    const node = graph.get(id);
    if (!node) return;
    node.lf = node.succ.length ? Math.min(...node.succ.map((succ) => graph.get(succ)?.ls ?? projectDuration)) - 1 : projectDuration;
    node.ls = node.lf - node.duration + 1;
    node.slack = node.ls - node.es;
  });

  const levels = new Map<string, number>();
  topo.forEach((id) => {
    const node = graph.get(id);
    if (!node) return;
    levels.set(id, node.preds.length ? Math.max(...node.preds.map((pred) => (levels.get(pred) ?? 0) + 1)) : 0);
  });

  const nodes = Array.from(graph.values()).sort((a, b) => a.es - b.es || a.id.localeCompare(b.id));
  return {
    ok: true,
    nodes,
    projectDuration,
    criticalPath: nodes.filter((node) => node.slack === 0).map((node) => node.id),
    levels
  };
}

function CpmDiagram({ result, t }: { result: Extract<CpmResult, { ok: true }>; t: CpmCopy }) {
  const nodeW = 184;
  const nodeH = 100;
  const colGap = 128;
  const rowGap = 34;
  const pad = 44;
  const levels: Record<number, CpmNode[]> = {};
  result.nodes.forEach((node) => {
    const level = result.levels.get(node.id) ?? 0;
    levels[level] = [...(levels[level] ?? []), node];
  });
  const columns = Object.keys(levels).map(Number);
  const maxRows = Math.max(...Object.values(levels).map((nodes) => nodes.length), 1);
  const width = pad * 2 + columns.length * nodeW + Math.max(columns.length - 1, 0) * colGap;
  const height = pad * 2 + maxRows * nodeH + Math.max(maxRows - 1, 0) * rowGap + 28;

  const positions = new Map<string, { x: number; y: number }>();
  columns.forEach((level) => {
    levels[level].forEach((node, rowIndex) => {
      positions.set(node.id, {
        x: pad + level * (nodeW + colGap),
        y: pad + 28 + rowIndex * (nodeH + rowGap)
      });
    });
  });

  return (
    <div className="cpm-diagram-scroll">
      <svg aria-label={t.diagramTitle} className="cpm-diagram" role="img" style={{ width, height }} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <marker id="cpm-arrow" markerHeight="8" markerWidth="12" orient="auto" refX="10" refY="4">
            <path d="M0,0 L12,4 L0,8 Z" fill="#bf9780" />
          </marker>
          <marker id="cpm-arrow-critical" markerHeight="8" markerWidth="12" orient="auto" refX="10" refY="4">
            <path d="M0,0 L12,4 L0,8 Z" fill="#be4848" />
          </marker>
        </defs>
        {columns.map((level) => (
          <text className="cpm-level-label" key={level} textAnchor="middle" x={pad + level * (nodeW + colGap) + nodeW / 2} y={24}>
            Poziom {level}
          </text>
        ))}
        {result.nodes.flatMap((node) =>
          node.preds.map((pred) => {
            const from = positions.get(pred);
            const to = positions.get(node.id);
            if (!from || !to) return null;
            const isCritical = (result.nodes.find((item) => item.id === pred)?.slack ?? 1) === 0 && node.slack === 0;
            const x1 = from.x + nodeW;
            const y1 = from.y + nodeH / 2;
            const x2 = to.x;
            const y2 = to.y + nodeH / 2;
            const mid = (x1 + x2) / 2;
            return (
              <path
                className={isCritical ? "cpm-edge is-critical" : "cpm-edge"}
                d={`M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`}
                fill="none"
                key={`${pred}-${node.id}`}
                markerEnd={isCritical ? "url(#cpm-arrow-critical)" : "url(#cpm-arrow)"}
              />
            );
          })
        )}
        {result.nodes.map((node) => {
          const pos = positions.get(node.id);
          if (!pos) return null;
          const critical = node.slack === 0;
          return (
            <g className={critical ? "cpm-node is-critical" : "cpm-node"} key={node.id} transform={`translate(${pos.x} ${pos.y})`}>
              <rect height={nodeH} rx="8" width={nodeW} />
              <text className="cpm-node-title" textAnchor="middle" x={nodeW / 2} y="21">
                {node.id}
              </text>
              <line x1="0" x2={nodeW} y1="34" y2="34" />
              <line x1="0" x2={nodeW} y1="66" y2="66" />
              <line x1={nodeW / 2} x2={nodeW / 2} y1="34" y2="66" />
              <text textAnchor="middle" x={nodeW * 0.25} y="55">
                ES {node.es}
              </text>
              <text textAnchor="middle" x={nodeW * 0.75} y="55">
                EF {node.ef}
              </text>
              <text textAnchor="middle" x={nodeW / 2} y="84">
                {node.duration} d / Slack {node.slack}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function CpmPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [rows, setRows] = useState(initialRows);
  const [calculated, setCalculated] = useState(true);
  const result = useMemo(() => (calculated ? computeCpm(rows, t) : null), [calculated, rows, t]);

  function updateRow(id: number, field: keyof Omit<TaskRow, "id">, value: string) {
    setRows((current) => current.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
    setCalculated(false);
  }

  function addTask(afterId?: number) {
    const newRow: TaskRow = { id: Date.now(), name: "", predecessors: "", duration: "" };
    if (!afterId) {
      setRows((current) => [...current, newRow]);
      setCalculated(false);
      return;
    }
    setRows((current) => current.flatMap((row) => (row.id === afterId ? [row, newRow] : [row])));
    setCalculated(false);
  }

  function removeTask(id: number) {
    setRows((current) => current.filter((row) => row.id !== id));
    setCalculated(false);
  }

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
            <a className="button" href="#cpm-tool">
              {t.primaryCta}
            </a>
            <a className="button secondary" href={`/${locale}/kalkulatory`}>
              {t.secondaryCta}
            </a>
          </div>
        </div>
        <div className="cpm-hero-card" aria-label={t.criticalPath}>
          <span>CPM</span>
          <strong>{result?.ok ? `${result.projectDuration} d` : "AON"}</strong>
          <p>{result?.ok ? result.criticalPath.join(" -> ") : t.diagramTitle}</p>
        </div>
      </section>

      <section className="section cpm-tool" id="cpm-tool">
        <div className="section-header">
          <h2>{t.toolTitle}</h2>
          <p>{t.instruction}</p>
        </div>
        <div className="cpm-actions">
          <button type="button" onClick={() => addTask()}>
            {t.addTask}
          </button>
          <button type="button" className="primary-action" onClick={() => setCalculated(true)}>
            {t.calculate}
          </button>
        </div>
        {!calculated ? <p className="cpm-note">{t.inputNote}</p> : null}
        <div className="cpm-table-wrap">
          <table className="cpm-table">
            <thead>
              <tr>
                <th>{t.task}</th>
                <th>{t.predecessors}</th>
                <th>{t.duration}</th>
                <th>{t.actions}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>
                    <input
                      aria-label={t.task}
                      onChange={(event) => updateRow(row.id, "name", event.target.value)}
                      placeholder={t.taskPlaceholder}
                      value={row.name}
                    />
                  </td>
                  <td>
                    <input
                      aria-label={t.predecessors}
                      onChange={(event) => updateRow(row.id, "predecessors", event.target.value)}
                      placeholder={t.predecessorsPlaceholder}
                      value={row.predecessors}
                    />
                  </td>
                  <td>
                    <input
                      aria-label={t.duration}
                      min="0"
                      onChange={(event) => updateRow(row.id, "duration", event.target.value)}
                      placeholder={t.durationPlaceholder}
                      type="number"
                      value={row.duration}
                    />
                  </td>
                  <td>
                    <div className="cpm-row-actions">
                      <button type="button" onClick={() => addTask(row.id)}>
                        {t.insertBelow}
                      </button>
                      <button className="danger-action" type="button" onClick={() => removeTask(row.id)}>
                        {t.remove}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {result && !result.ok ? <p className="cpm-error">{result.error}</p> : null}
        {result?.ok ? (
          <div className="cpm-results">
            <div className="cpm-summary">
              <div>
                <span>{t.projectDuration}</span>
                <strong>{result.projectDuration} d</strong>
              </div>
              <div>
                <span>{t.criticalPath}</span>
                <strong>{result.criticalPath.join(" -> ")}</strong>
              </div>
            </div>
            <div className="cpm-table-wrap">
              <table className="cpm-table results-table">
                <thead>
                  <tr>
                    <th>{t.task}</th>
                    <th>ES</th>
                    <th>EF</th>
                    <th>LS</th>
                    <th>LF</th>
                    <th>Slack</th>
                    <th>{t.critical}</th>
                  </tr>
                </thead>
                <tbody>
                  {result.nodes.map((node) => (
                    <tr className={node.slack === 0 ? "is-critical" : ""} key={node.id}>
                      <td>{node.id}</td>
                      <td>{node.es}</td>
                      <td>{node.ef}</td>
                      <td>{node.ls}</td>
                      <td>{node.lf}</td>
                      <td>{node.slack}</td>
                      <td>{node.slack === 0 ? t.yes : t.no}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="cpm-diagram-panel">
              <div>
                <h3>{t.diagramTitle}</h3>
                <p>{t.diagramHint}</p>
              </div>
              <CpmDiagram result={result} t={t} />
            </div>
          </div>
        ) : null}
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
    </main>
  );
}
