import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { AdrArticlePage } from "@/components/AdrArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/alternatywne-rozwiazywanie-sporow-adr-w-projektach/",languages:{pl:"/pl/alternatywne-rozwiazywanie-sporow-adr-w-projektach/",en:"/en/alternative-dispute-resolution-adr-in-projects/"}},
  title: "ADR - alternatywne rozwiązywanie sporów w projektach | PMbility",
  description:
    "Poznaj metody ADR: mediację, arbitraż, negocjacje i koncyliację oraz ich zastosowanie w zarządzaniu projektami."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/alternatywne-rozwiazywanie-sporow-adr-w-projektach" title={String(metadata.title)} description={metadata.description || ""}><AdrArticlePage locale="pl" /></PageContext>;
}
