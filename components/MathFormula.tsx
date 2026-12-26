import type { ReactNode } from "react";

function Fraction({ numerator, denominator }: { numerator: ReactNode; denominator: ReactNode }) {
  return (
    <span className="math-fraction">
      <span>{numerator}</span>
      <span>{denominator}</span>
    </span>
  );
}

function Group({ children }: { children: ReactNode }) {
  return <span className="math-group">({children})</span>;
}

export function MathFormula({ value }: { value: string }) {
  const compact = value.trim();

  switch (compact) {
    case "PV = wartość planowana według planu bazowego":
      return <code className="math-formula">PV = wartość planowana według planu bazowego</code>;
    case "PV = planned value from the baseline":
      return <code className="math-formula">PV = planned value from the baseline</code>;
    case "EV = % zrealizowanych prac x BAC":
      return <code className="math-formula">EV = % zrealizowanych prac x BAC</code>;
    case "EV = % of completed work x BAC":
      return <code className="math-formula">EV = % of completed work x BAC</code>;
    case "AC = rzeczywiście poniesione koszty":
    case "AC = actual costs incurred":
    case "CV = EV - AC":
    case "SV = EV - PV":
    case "ETC = EAC - AC":
    case "VAC = BAC - EAC":
      return <code className="math-formula">{compact}</code>;
    case "CPI = EV / AC":
      return (
        <code className="math-formula">
          CPI = <Fraction numerator="EV" denominator="AC" />
        </code>
      );
    case "SPI = EV / PV":
      return (
        <code className="math-formula">
          SPI = <Fraction numerator="EV" denominator="PV" />
        </code>
      );
    case "EAC = BAC / CPI":
      return (
        <code className="math-formula">
          EAC = <Fraction numerator="BAC" denominator="CPI" />
        </code>
      );
    case "TCPI = (BAC - EV) / (BAC - AC)":
      return (
        <code className="math-formula">
          TCPI = <Fraction numerator={<Group>BAC - EV</Group>} denominator={<Group>BAC - AC</Group>} />
        </code>
      );
    case "E = (O + 4 x R + P) / 6":
      return (
        <code className="math-formula">
          E = <Fraction numerator={<Group>O + 4 x R + P</Group>} denominator="6" />
        </code>
      );
    case "V = ((P - O) / 6)^2":
      return (
        <code className="math-formula">
          V = <Group><Fraction numerator={<Group>P - O</Group>} denominator="6" /></Group><sup>2</sup>
        </code>
      );
    case "σ = (P - O) / 6":
      return (
        <code className="math-formula">
          σ = <Fraction numerator={<Group>P - O</Group>} denominator="6" />
        </code>
      );
    case "T = (O + R + P) / 3":
      return (
        <code className="math-formula">
          T = <Fraction numerator={<Group>O + R + P</Group>} denominator="3" />
        </code>
      );
    case "SD = sqrt((P - O)^2 / 18) lub SD = (P - O) / 4.24":
      return (
        <code className="math-formula">
          SD = √<Group><Fraction numerator={<><Group>P - O</Group><sup>2</sup></>} denominator="18" /></Group> lub SD ={" "}
          <Fraction numerator={<Group>P - O</Group>} denominator="4.24" />
        </code>
      );
    case "SD = sqrt((P - O)^2 / 18) or SD = (P - O) / 4.24":
      return (
        <code className="math-formula">
          SD = √<Group><Fraction numerator={<><Group>P - O</Group><sup>2</sup></>} denominator="18" /></Group> or SD ={" "}
          <Fraction numerator={<Group>P - O</Group>} denominator="4.24" />
        </code>
      );
    case "E = (2 + 4 x 5 + 8) / 6":
      return (
        <code className="math-formula">
          E = <Fraction numerator={<Group>2 + 4 x 5 + 8</Group>} denominator="6" />
        </code>
      );
    case "V = ((8 - 2) / 6)^2":
      return (
        <code className="math-formula">
          V = <Group><Fraction numerator={<Group>8 - 2</Group>} denominator="6" /></Group><sup>2</sup>
        </code>
      );
    case "σ = (8 - 2) / 6":
      return (
        <code className="math-formula">
          σ = <Fraction numerator={<Group>8 - 2</Group>} denominator="6" />
        </code>
      );
    case "T = (2 + 5 + 8) / 3":
      return (
        <code className="math-formula">
          T = <Fraction numerator={<Group>2 + 5 + 8</Group>} denominator="3" />
        </code>
      );
    case "SD = (8 - 2) / 4.24":
      return (
        <code className="math-formula">
          SD = <Fraction numerator={<Group>8 - 2</Group>} denominator="4.24" />
        </code>
      );
    case "L = n × (n - 1) / 2":
      return (
        <code className="math-formula">
          L = <Fraction numerator={<>n × <Group>n - 1</Group></>} denominator="2" />
        </code>
      );
    case "Procent (%) = (Liczba wystąpień / Łączna liczba problemów) x 100":
      return (
        <code className="math-formula">
          Procent (%) = <Fraction numerator="Liczba wystąpień" denominator="Łączna liczba problemów" /> × 100
        </code>
      );
    case "Percentage (%) = (Number of occurrences / Total number of problems) x 100":
      return (
        <code className="math-formula">
          Percentage (%) = <Fraction numerator="Number of occurrences" denominator="Total number of problems" /> × 100
        </code>
      );
    case "Marża zysku netto = Zysk netto / Przychody x 100%":
      return (
        <code className="math-formula">
          Marża zysku netto = <Fraction numerator="Zysk netto" denominator="Przychody" /> × 100%
        </code>
      );
    case "Net Profit Margin = Net Profit / Revenue x 100%":
      return (
        <code className="math-formula">
          Net Profit Margin = <Fraction numerator="Net Profit" denominator="Revenue" /> × 100%
        </code>
      );
    case "ROA = Zysk netto / Aktywa ogółem x 100%":
      return (
        <code className="math-formula">
          ROA = <Fraction numerator="Zysk netto" denominator="Aktywa ogółem" /> × 100%
        </code>
      );
    case "ROA = Net Profit / Total Assets x 100%":
      return (
        <code className="math-formula">
          ROA = <Fraction numerator="Net Profit" denominator="Total Assets" /> × 100%
        </code>
      );
    case "ROE = Zysk netto / Kapitał własny x 100%":
      return (
        <code className="math-formula">
          ROE = <Fraction numerator="Zysk netto" denominator="Kapitał własny" /> × 100%
        </code>
      );
    case "ROE = Net Profit / Equity x 100%":
      return (
        <code className="math-formula">
          ROE = <Fraction numerator="Net Profit" denominator="Equity" /> × 100%
        </code>
      );
    case "Wskaźnik zadłużenia = Zobowiązania ogółem / Aktywa ogółem":
      return (
        <code className="math-formula">
          Wskaźnik zadłużenia = <Fraction numerator="Zobowiązania ogółem" denominator="Aktywa ogółem" />
        </code>
      );
    case "Debt Ratio = Total Liabilities / Total Assets":
      return (
        <code className="math-formula">
          Debt Ratio = <Fraction numerator="Total Liabilities" denominator="Total Assets" />
        </code>
      );
    case "Wskaźnik bieżący = Aktywa bieżące / Zobowiązania bieżące":
      return (
        <code className="math-formula">
          Wskaźnik bieżący = <Fraction numerator="Aktywa bieżące" denominator="Zobowiązania bieżące" />
        </code>
      );
    case "Current Ratio = Current Assets / Current Liabilities":
      return (
        <code className="math-formula">
          Current Ratio = <Fraction numerator="Current Assets" denominator="Current Liabilities" />
        </code>
      );
    case "L = λ x W":
      return <code className="math-formula">L = λ × W</code>;
    case "L = 10 x 2 = 20":
      return <code className="math-formula">L = 10 × 2 = 20</code>;
    case "W = L / λ":
      return (
        <code className="math-formula">
          W = <Fraction numerator="L" denominator="λ" />
        </code>
      );
    case "BCR = Całkowite korzyści / Całkowite koszty":
      return (
        <code className="math-formula">
          BCR = <Fraction numerator="Całkowite korzyści" denominator="Całkowite koszty" />
        </code>
      );
    case "BCR = Total benefits / Total costs":
      return (
        <code className="math-formula">
          BCR = <Fraction numerator="Total benefits" denominator="Total costs" />
        </code>
      );
    case "BCR = 200 000 / 100 000 = 2,0":
      return (
        <code className="math-formula">
          BCR = <Fraction numerator="200 000" denominator="100 000" /> = 2,0
        </code>
      );
    case "BCR = 200,000 / 100,000 = 2.0":
      return (
        <code className="math-formula">
          BCR = <Fraction numerator="200,000" denominator="100,000" /> = 2.0
        </code>
      );
    default:
      return <code className="math-formula">{compact}</code>;
  }
}

export const evmFormulaValues = [
  "PV = wartość planowana według planu bazowego",
  "EV = % zrealizowanych prac x BAC",
  "CV = EV - AC",
  "CPI = EV / AC",
  "SV = EV - PV",
  "SPI = EV / PV",
  "EAC = BAC / CPI",
  "ETC = EAC - AC",
  "VAC = BAC - EAC",
  "TCPI = (BAC - EV) / (BAC - AC)"
];

export const evmFormulaValuesEn = [
  "PV = planned value from the baseline",
  "EV = % of completed work x BAC",
  "CV = EV - AC",
  "CPI = EV / AC",
  "SV = EV - PV",
  "SPI = EV / PV",
  "EAC = BAC / CPI",
  "ETC = EAC - AC",
  "VAC = BAC - EAC",
  "TCPI = (BAC - EV) / (BAC - AC)"
];

export const pertFormulaValues = [
  "E = (O + 4 x R + P) / 6",
  "σ = (P - O) / 6",
  "V = ((P - O) / 6)^2",
  "T = (O + R + P) / 3"
];
