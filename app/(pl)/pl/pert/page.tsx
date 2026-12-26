import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { PertPage } from "@/components/PertPage";

const pageMetadata: Metadata = {
  title: "Kalkulator PERT - szacowanie czasu projektu | PMbility",
  description:
    "Oblicz oczekiwany czas trwania metodą PERT. Wprowadź czas optymistyczny, realistyczny i pesymistyczny, a kalkulator wyliczy E, SD, wariancję i estymację trójpunktową.",
  alternates: {
    canonical: "/pl/pert/",
    languages: {
      pl: "/pl/pert/",
      en: "/en/pert/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishPertPage() {
  return <PageContext path="/pl/pert" title={String(metadata.title)} description={metadata.description || ""}><PertPage locale="pl" /></PageContext>;
}
