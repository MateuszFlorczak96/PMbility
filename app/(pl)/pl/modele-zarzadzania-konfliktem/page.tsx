import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { ConflictManagementModelsArticlePage } from "@/components/ConflictManagementModelsArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/modele-zarzadzania-konfliktem/",languages:{pl:"/pl/modele-zarzadzania-konfliktem/",en:"/en/conflict-management-models/"}},
  title: "Modele zarządzania konfliktem | PMbility",
  description:
    "Poznaj 6 strategii rozwiązywania konfliktów według PMI: konfrontację, kompromis, łagodzenie, przymus, unikanie i współpracę."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/modele-zarzadzania-konfliktem" title={String(metadata.title)} description={metadata.description || ""}><ConflictManagementModelsArticlePage locale="pl" /></PageContext>;
}
