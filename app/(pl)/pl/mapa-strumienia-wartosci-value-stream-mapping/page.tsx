import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { ValueStreamMappingArticlePage } from "@/components/ValueStreamMappingArticlePage";

const pageMetadata: Metadata = {
  alternates: { canonical: "/pl/mapa-strumienia-wartosci-value-stream-mapping/", languages: { pl: "/pl/mapa-strumienia-wartosci-value-stream-mapping/", en: "/en/mapa-strumienia-wartosci-value-stream-mapping/" } },
  title: "Mapa Strumienia Wartości (VSM) - jak analizować i usprawniać procesy? | PMbility",
  description:
    "Dowiedz się, czym jest Mapa Strumienia Wartości, jak ją stworzyć i jak wykorzystać ją do eliminacji marnotrawstwa w procesach."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/mapa-strumienia-wartosci-value-stream-mapping" title={String(metadata.title)} description={metadata.description || ""}><ValueStreamMappingArticlePage locale="pl" /></PageContext>;
}
