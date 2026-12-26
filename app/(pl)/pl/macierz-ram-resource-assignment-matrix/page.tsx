import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { RamArticlePage } from "@/components/RamArticlePage";

const pageMetadata: Metadata = {
  title: "Macierz RAM - Resource Assignment Matrix | PMbility",
  description:
    "Dowiedz się, czym jest macierz RAM, jak wspiera przypisanie zasobów i jak łączy się z modelem RACI w zarządzaniu projektami.",
  alternates: {
    canonical: "/pl/macierz-ram-resource-assignment-matrix/",
    languages: {
      pl: "/pl/macierz-ram-resource-assignment-matrix/",
      en: "/en/ram-matrix-resource-assignment-matrix/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishRamArticlePage() {
  return <PageContext path="/pl/macierz-ram-resource-assignment-matrix" title={String(metadata.title)} description={metadata.description || ""}><RamArticlePage locale="pl" /></PageContext>;
}
