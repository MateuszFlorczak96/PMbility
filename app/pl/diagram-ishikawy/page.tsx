import type { Metadata } from "next";
import { IshikawaPage } from "../../../components/IshikawaPage";

export const metadata: Metadata = {
  title: "Diagram Ishikawy - analiza przyczyn i skutków | PMbility",
  description:
    "Utwórz diagram Ishikawy online. Opisz problem, dodaj kategorie i przyczyny, a potem analizuj czynniki wpływające na jakość, proces lub ryzyko projektu.",
  alternates: {
    canonical: "/pl/diagram-ishikawy",
    languages: {
      pl: "/pl/diagram-ishikawy",
      en: "/en/diagram-ishikawy"
    }
  }
};

export default function PolishIshikawaPage() {
  return <IshikawaPage locale="pl" />;
}
