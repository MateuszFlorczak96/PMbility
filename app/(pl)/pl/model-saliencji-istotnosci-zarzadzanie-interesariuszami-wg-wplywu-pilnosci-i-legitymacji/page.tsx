import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { SalienceModelArticlePage } from "@/components/SalienceModelArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/model-saliencji-istotnosci-zarzadzanie-interesariuszami-wg-wplywu-pilnosci-i-legitymacji/",languages:{pl:"/pl/model-saliencji-istotnosci-zarzadzanie-interesariuszami-wg-wplywu-pilnosci-i-legitymacji/",en:"/en/salience-model-stakeholder-management-by-power-urgency-and-legitimacy/"}},
  title: "Model saliencji - zarządzanie interesariuszami wg wpływu, pilności i legitymacji | PMbility",
  description:
    "Poznaj model saliencji interesariuszy i klasyfikację według władzy, pilności oraz legitymacji."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/model-saliencji-istotnosci-zarzadzanie-interesariuszami-wg-wplywu-pilnosci-i-legitymacji" title={String(metadata.title)} description={metadata.description || ""}><SalienceModelArticlePage locale="pl" /></PageContext>;
}
