"use client";

import { useMemo, useState } from "react";

type Locale = "pl" | "en";
type RaciRole = "R" | "A" | "C" | "I";

type RaciRow = {
  id: number;
  activity: string;
  cells: RaciRole[][];
};

type RaciCopy = {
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
  activityHeader: string;
  rolePlaceholder: string;
  activityPlaceholder: string;
  addRole: string;
  addRow: string;
  check: string;
  exportXls: string;
  resultOk: string;
  resultError: string;
  exportEmpty: string;
  legendTitle: string;
  legend: Array<{ role: RaciRole; label: string; text: string }>;
  rulesTitle: string;
  rules: string[];
  contactTitle: string;
  contactDetails: Array<{ label: string; href: string }>;
};

const roleOrder: RaciRole[] = ["R", "A", "C", "I"];

const copy: Record<Locale, RaciCopy> = {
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
    otherLocale: { label: "EN", href: "/en/macierz-raci" },
    heroEyebrow: "Role i odpowiedzialności",
    heroTitle: "Macierz RACI",
    heroText:
      "Zbuduj macierz RACI online: wpisz czynności, dodaj osoby lub role, zaznacz odpowiedzialności i sprawdź, czy każdy wiersz ma dokładnie jedną osobę Accountable oraz co najmniej jedną Responsible.",
    primaryCta: "Uzupełnij macierz",
    secondaryCta: "Wróć do kalkulatorów",
    toolTitle: "Narzędzie RACI",
    instruction:
      "Najpierw wpisz nazwę czynności lub dokumentu i osobę/rolę w nagłówku, potem zaznacz R/A/C/I. Każdy wiersz musi mieć co najmniej jedno R i dokładnie jedno A.",
    activityHeader: "Czynność / Dokument",
    rolePlaceholder: "Osoba/rola",
    activityPlaceholder: "Nazwa czynności / dokumentu",
    addRole: "Dodaj osobę/rolę",
    addRow: "Dodaj wiersz",
    check: "Sprawdź",
    exportXls: "Generuj Excel (XLS)",
    resultOk: "OK: każdy wiersz ma dokładnie jedno A i co najmniej jedno R.",
    resultError: "Każdy wiersz musi mieć dokładnie jedno A oraz co najmniej jedno R.",
    exportEmpty: "Brak uzupełnionych danych do eksportu.",
    legendTitle: "Legenda RACI",
    legend: [
      { role: "R", label: "Responsible", text: "Osoba wykonująca pracę." },
      { role: "A", label: "Accountable", text: "Jedna osoba rozliczana z wyniku." },
      { role: "C", label: "Consulted", text: "Osoba konsultowana przed decyzją lub realizacją." },
      { role: "I", label: "Informed", text: "Osoba informowana o postępie lub wyniku." }
    ],
    rulesTitle: "Zasady poprawnej macierzy",
    rules: [
      "W każdym wierszu powinno być dokładnie jedno A.",
      "W każdym wierszu powinno być co najmniej jedno R.",
      "Puste role lub puste czynności nie są eksportowane.",
      "Eksport XLS zachowuje prosty układ czytelny w Excelu."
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
    otherLocale: { label: "PL", href: "/pl/macierz-raci" },
    heroEyebrow: "Roles and responsibilities",
    heroTitle: "RACI Matrix",
    heroText:
      "Build a RACI matrix online: enter activities, add people or roles, mark responsibilities, and check whether each row has exactly one Accountable person and at least one Responsible person.",
    primaryCta: "Fill the matrix",
    secondaryCta: "Back to calculators",
    toolTitle: "RACI tool",
    instruction:
      "First enter the activity or document name and the person/role in the header, then mark R/A/C/I. Each row must have at least one R and exactly one A.",
    activityHeader: "Activity / Document",
    rolePlaceholder: "Person/role",
    activityPlaceholder: "Activity / document name",
    addRole: "Add person/role",
    addRow: "Add row",
    check: "Check",
    exportXls: "Generate Excel (XLS)",
    resultOk: "OK: each row has exactly one A and at least one R.",
    resultError: "Each row must have exactly one A and at least one R.",
    exportEmpty: "There is no completed data to export.",
    legendTitle: "RACI legend",
    legend: [
      { role: "R", label: "Responsible", text: "The person doing the work." },
      { role: "A", label: "Accountable", text: "One person accountable for the outcome." },
      { role: "C", label: "Consulted", text: "A person consulted before a decision or delivery." },
      { role: "I", label: "Informed", text: "A person informed about progress or results." }
    ],
    rulesTitle: "Rules for a valid matrix",
    rules: [
      "Each row should have exactly one A.",
      "Each row should have at least one R.",
      "Empty roles or empty activities are not exported.",
      "The XLS export keeps a simple layout readable in Excel."
    ],
    contactTitle: "Contact",
    contactDetails: [
      { label: "mateusz.florczak.96@gmail.com", href: "mailto:mateusz.florczak.96@gmail.com" },
      { label: "+48 664-490-214", href: "tel:+48664490214" }
    ]
  }
};

function initialRows(): RaciRow[] {
  return [{ id: 1, activity: "Przygotowanie wymagań", cells: [[], []] }];
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function RaciPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [roles, setRoles] = useState(["PM", "Dev Lead"]);
  const [rows, setRows] = useState(initialRows);
  const [status, setStatus] = useState<string | null>(null);
  const [invalidRows, setInvalidRows] = useState<number[]>([]);

  const completedRoleIndexes = useMemo(
    () =>
      roles
        .map((role, index) => ({ role: role.trim(), index }))
        .filter(({ role, index }) => role && rows.some((row) => row.cells[index]?.length)),
    [roles, rows]
  );

  function validate() {
    const badRows = rows
      .filter((row) => row.activity.trim())
      .filter((row) => {
        const roleValues = row.cells.flat();
        return roleValues.filter((role) => role === "A").length !== 1 || !roleValues.includes("R");
      })
      .map((row) => row.id);

    setInvalidRows(badRows);
    setStatus(badRows.length ? t.resultError : t.resultOk);
    return badRows.length === 0;
  }

  function addRole() {
    setRoles((current) => [...current, ""]);
    setRows((current) => current.map((row) => ({ ...row, cells: [...row.cells, []] })));
  }

  function addRow() {
    setRows((current) => [
      ...current,
      {
        id: Date.now(),
        activity: "",
        cells: roles.map(() => [])
      }
    ]);
  }

  function toggleRole(rowId: number, roleIndex: number, role: RaciRole) {
    setRows((current) =>
      current.map((row) => {
        if (row.id !== rowId) return row;

        const cells = row.cells.map((cell) => [...cell]);
        const currentCell = cells[roleIndex] ?? [];
        const isChecked = currentCell.includes(role);

        if (role === "A" && !isChecked) {
          cells.forEach((cell, index) => {
            if (index !== roleIndex) cells[index] = cell.filter((item) => item !== "A");
          });
        }

        cells[roleIndex] = isChecked ? currentCell.filter((item) => item !== role) : [...currentCell, role];
        return { ...row, cells };
      })
    );
    setStatus(null);
    setInvalidRows([]);
  }

  function exportXls() {
    if (!validate()) return;

    const exportedRows = rows.filter((row) => row.activity.trim());
    if (!exportedRows.length || !completedRoleIndexes.length) {
      setStatus(t.exportEmpty);
      return;
    }

    const headerCells = completedRoleIndexes.map(({ role }) => `<th>${escapeHtml(role)}</th>`).join("");
    const bodyRows = exportedRows
      .map((row) => {
        const cells = completedRoleIndexes
          .map(({ index }) => `<td>${escapeHtml((row.cells[index] ?? []).join(""))}</td>`)
          .join("");
        return `<tr><td>${escapeHtml(row.activity)}</td>${cells}</tr>`;
      })
      .join("");
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif}table{border-collapse:collapse}th,td{border:1px solid #bf9780;padding:8px}th{background:#171c2b;color:#fff}</style></head><body><table><thead><tr><th>${escapeHtml(t.activityHeader)}</th>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table></body></html>`;
    const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "raci-matrix.xls";
    link.click();
    URL.revokeObjectURL(url);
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
            <a className="button" href="#raci-tool">
              {t.primaryCta}
            </a>
            <a className="button secondary" href={`/${locale}/kalkulatory`}>
              {t.secondaryCta}
            </a>
          </div>
        </div>
        <div className="evm-metric-stack" aria-label={t.legendTitle}>
          {roleOrder.map((role) => (
            <span key={role}>{role}</span>
          ))}
        </div>
      </section>

      <section className="section raci-tool" id="raci-tool">
        <div className="section-header">
          <h2>{t.toolTitle}</h2>
          <p>{t.instruction}</p>
        </div>
        <div className="raci-scroll">
          <table className="raci-table">
            <thead>
              <tr>
                <th className="raci-sticky">{t.activityHeader}</th>
                {roles.map((role, index) => (
                  <th key={index}>
                    <input
                      aria-label={t.rolePlaceholder}
                      placeholder={t.rolePlaceholder}
                      value={role}
                      onChange={(event) =>
                        setRoles((current) => current.map((item, itemIndex) => (itemIndex === index ? event.target.value : item)))
                      }
                    />
                  </th>
                ))}
                <th>
                  <button className="raci-icon-button" type="button" onClick={addRole}>
                    +
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr className={invalidRows.includes(row.id) ? "row-error" : ""} key={row.id}>
                  <td className="raci-sticky">
                    <input
                      aria-label={t.activityPlaceholder}
                      placeholder={t.activityPlaceholder}
                      value={row.activity}
                      onChange={(event) =>
                        setRows((current) =>
                          current.map((item) => (item.id === row.id ? { ...item, activity: event.target.value } : item))
                        )
                      }
                    />
                  </td>
                  {roles.map((_, roleIndex) => (
                    <td key={`${row.id}-${roleIndex}`}>
                      <div className="raci-cell-options">
                        {roleOrder.map((role) => (
                          <label key={role}>
                            <input
                              checked={(row.cells[roleIndex] ?? []).includes(role)}
                              onChange={() => toggleRole(row.id, roleIndex, role)}
                              type="checkbox"
                            />
                            <span>{role}</span>
                          </label>
                        ))}
                      </div>
                      <strong className="raci-badge">{(row.cells[roleIndex] ?? []).join("")}</strong>
                    </td>
                  ))}
                  <td>{rowIndex + 1}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="raci-actions">
          <button type="button" onClick={addRow}>
            {t.addRow}
          </button>
          <button type="button" className="secondary-action" onClick={validate}>
            {t.check}
          </button>
          <button type="button" onClick={exportXls}>
            {t.exportXls}
          </button>
        </div>
        {status ? <p className={invalidRows.length ? "raci-status is-error" : "raci-status"}>{status}</p> : null}
      </section>

      <section className="section evm-knowledge">
        <article>
          <h2>{t.legendTitle}</h2>
          <div className="raci-legend">
            {t.legend.map((item) => (
              <div key={item.role}>
                <strong>{item.role}</strong>
                <span>{item.label}</span>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </article>
        <article>
          <h2>{t.rulesTitle}</h2>
          <ul className="plain-list">
            {t.rules.map((rule) => (
              <li key={rule}>{rule}</li>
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
