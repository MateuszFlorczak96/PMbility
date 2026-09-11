import type { Metadata } from "next";
import { PertPage } from "../../../components/PertPage";

export const metadata: Metadata = {
  title: "Kalkulator PERT - szacowanie czasu projektu | PMbility",
  description:
    "Oblicz oczekiwany czas trwania metodą PERT. Wprowadź czas optymistyczny, realistyczny i pesymistyczny, a kalkulator wyliczy E, SD, wariancję i estymację trójpunktową.",
  alternates: {
    canonical: "/pl/pert",
    languages: {
      pl: "/pl/pert",
      en: "/en/pert"
    }
  }
};

export default function PolishPertPage() {
  return <PertPage locale="pl" />;
}
