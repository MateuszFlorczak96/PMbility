import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { CynefinArticlePage } from "@/components/CynefinArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/model-cynefin-jak-podejmowac-decyzje-w-zlozonym-swiecie/",languages:{pl:"/pl/model-cynefin-jak-podejmowac-decyzje-w-zlozonym-swiecie/",en:"/en/cynefin-model-how-to-make-decisions-in-a-complex-world/"}},
  title: "Model Cynefin - jak podejmować decyzje w złożonym świecie? | PMbility",
  description:
    "Poznaj model Cynefin, pięć domen decyzyjnych i sposoby dopasowania stylu zarządzania do poziomu złożoności sytuacji."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/model-cynefin-jak-podejmowac-decyzje-w-zlozonym-swiecie" title={String(metadata.title)} description={metadata.description || ""}><CynefinArticlePage locale="pl" /></PageContext>;
}
