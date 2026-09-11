import type { Metadata } from "next";
import { CpmPage } from "../../../components/CpmPage";

export const metadata: Metadata = {
  title: "CPM - kalkulator ścieżki krytycznej | PMbility",
  description:
    "Utwórz ścieżkę krytyczną projektu online. Wpisz zadania, czasy trwania i poprzedników, a kalkulator CPM wygeneruje wyniki oraz diagram AON.",
  alternates: {
    canonical: "/pl/cpm",
    languages: {
      pl: "/pl/cpm",
      en: "/en/cpm"
    }
  }
};

export default function PolishCpmPage() {
  return <CpmPage locale="pl" />;
}
