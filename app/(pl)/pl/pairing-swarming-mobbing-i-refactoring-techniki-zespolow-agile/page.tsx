import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { AgileTechniquesArticlePage } from "@/components/AgileTechniquesArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/pairing-swarming-mobbing-i-refactoring-techniki-zespolow-agile/",languages:{pl:"/pl/pairing-swarming-mobbing-i-refactoring-techniki-zespolow-agile/",en:"/en/pairing-swarming-mobbing-and-refactoring-agile-team-techniques/"}},
  title: "Pairing, Swarming, Mobbing i Refactoring - techniki zespołów Agile | PMbility",
  description:
    "Poznaj praktyczne techniki zespołów Agile: pairing, swarming, mobbing i refactoring oraz ich zastosowanie w pracy projektowej."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/pairing-swarming-mobbing-i-refactoring-techniki-zespolow-agile" title={String(metadata.title)} description={metadata.description || ""}><AgileTechniquesArticlePage locale="pl" /></PageContext>;
}
