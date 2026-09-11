import type { Metadata } from "next";
import { RamArticlePage } from "../../../components/RamArticlePage";

export const metadata: Metadata = {
  title: "Macierz RAM - Resource Assignment Matrix | PMbility",
  description:
    "Dowiedz się, czym jest macierz RAM, jak wspiera przypisanie zasobów i jak łączy się z modelem RACI w zarządzaniu projektami.",
  alternates: {
    canonical: "/pl/macierz-ram-resource-assignment-matrix",
    languages: {
      pl: "/pl/macierz-ram-resource-assignment-matrix",
      en: "/en/ram-matrix-resource-assignment-matrix"
    }
  }
};

export default function PolishRamArticlePage() {
  return <RamArticlePage locale="pl" />;
}
