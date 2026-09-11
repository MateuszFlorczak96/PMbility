import type { Metadata } from "next";
import { RaciPage } from "../../../components/RaciPage";

export const metadata: Metadata = {
  title: "Macierz RACI - role i odpowiedzialności w projekcie | PMbility",
  description:
    "Stwórz macierz RACI online. Określ role Responsible, Accountable, Consulted i Informed, sprawdź poprawność macierzy i wygeneruj XLS.",
  alternates: {
    canonical: "/pl/macierz-raci",
    languages: {
      pl: "/pl/macierz-raci",
      en: "/en/macierz-raci"
    }
  }
};

export default function PolishRaciPage() {
  return <RaciPage locale="pl" />;
}
