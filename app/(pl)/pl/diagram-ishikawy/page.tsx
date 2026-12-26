import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { IshikawaPage } from "@/components/IshikawaPage";

const pageMetadata: Metadata = {
  title: "Diagram Ishikawy - analiza przyczyn i skutków | PMbility",
  description:
    "Utwórz diagram Ishikawy online. Opisz problem, dodaj kategorie i przyczyny, a potem analizuj czynniki wpływające na jakość, proces lub ryzyko projektu.",
  alternates: {
    canonical: "/pl/diagram-ishikawy/",
    languages: {
      pl: "/pl/diagram-ishikawy/",
      en: "/en/diagram-ishikawy/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishIshikawaPage() {
  return <PageContext path="/pl/diagram-ishikawy" title={String(metadata.title)} description={metadata.description || ""}><IshikawaPage locale="pl" /></PageContext>;
}
