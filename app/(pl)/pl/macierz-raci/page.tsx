import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { RaciPage } from "@/components/RaciPage";

const pageMetadata: Metadata = {
  title: "Macierz RACI - role i odpowiedzialności w projekcie | PMbility",
  description:
    "Stwórz macierz RACI online. Określ role Responsible, Accountable, Consulted i Informed, sprawdź poprawność macierzy i wygeneruj XLS.",
  alternates: {
    canonical: "/pl/macierz-raci/",
    languages: {
      pl: "/pl/macierz-raci/",
      en: "/en/macierz-raci/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishRaciPage() {
  return <PageContext path="/pl/macierz-raci" title={String(metadata.title)} description={metadata.description || ""}><RaciPage locale="pl" /></PageContext>;
}
