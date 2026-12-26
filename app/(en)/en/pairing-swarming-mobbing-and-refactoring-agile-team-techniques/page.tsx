import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { AgileTechniquesArticlePage } from "@/components/AgileTechniquesArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/pairing-swarming-mobbing-and-refactoring-agile-team-techniques/",languages:{pl:"/pl/pairing-swarming-mobbing-i-refactoring-techniki-zespolow-agile/",en:"/en/pairing-swarming-mobbing-and-refactoring-agile-team-techniques/"}},
  title: "Pairing, Swarming, Mobbing, and Refactoring - Agile Team Techniques | PMbility",
  description:
    "Learn practical Agile team techniques: pairing, swarming, mobbing, and refactoring, and how they support project work."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/pairing-swarming-mobbing-and-refactoring-agile-team-techniques" title={String(metadata.title)} description={metadata.description || ""}><AgileTechniquesArticlePage locale="en" /></PageContext>;
}
