import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { CpmPage } from "@/components/CpmPage";

const pageMetadata: Metadata = {
  title: "CPM - kalkulator ścieżki krytycznej | PMbility",
  description:
    "Utwórz ścieżkę krytyczną projektu online. Wpisz zadania, czasy trwania i poprzedników, a kalkulator CPM wygeneruje wyniki oraz diagram AON.",
  alternates: {
    canonical: "/pl/cpm/",
    languages: {
      pl: "/pl/cpm/",
      en: "/en/cpm/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishCpmPage() {
  return <PageContext path="/pl/cpm" title={String(metadata.title)} description={metadata.description || ""}><CpmPage locale="pl" /></PageContext>;
}
