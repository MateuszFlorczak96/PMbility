import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { SalienceModelArticlePage } from "@/components/SalienceModelArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/salience-model-stakeholder-management-by-power-urgency-and-legitimacy/",languages:{pl:"/pl/model-saliencji-istotnosci-zarzadzanie-interesariuszami-wg-wplywu-pilnosci-i-legitymacji/",en:"/en/salience-model-stakeholder-management-by-power-urgency-and-legitimacy/"}},
  title: "Salience Model - Stakeholder Management by Power, Urgency, and Legitimacy | PMbility",
  description:
    "Learn the stakeholder salience model and classification by power, urgency, and legitimacy."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/salience-model-stakeholder-management-by-power-urgency-and-legitimacy" title={String(metadata.title)} description={metadata.description || ""}><SalienceModelArticlePage locale="en" /></PageContext>;
}
