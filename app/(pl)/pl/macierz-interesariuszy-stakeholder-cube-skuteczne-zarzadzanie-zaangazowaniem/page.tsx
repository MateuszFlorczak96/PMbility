import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { StakeholderCubeArticlePage } from "@/components/StakeholderCubeArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/macierz-interesariuszy-stakeholder-cube-skuteczne-zarzadzanie-zaangazowaniem/",languages:{pl:"/pl/macierz-interesariuszy-stakeholder-cube-skuteczne-zarzadzanie-zaangazowaniem/",en:"/en/stakeholder-cube-effective-engagement-management/"}},
  title: "Macierz interesariuszy (Stakeholder Cube) - skuteczne zarządzanie zaangażowaniem | PMbility",
  description:
    "Poznaj Stakeholder Cube i sprawdź, jak klasyfikować interesariuszy według władzy, zainteresowania oraz postawy."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/macierz-interesariuszy-stakeholder-cube-skuteczne-zarzadzanie-zaangazowaniem" title={String(metadata.title)} description={metadata.description || ""}><StakeholderCubeArticlePage locale="pl" /></PageContext>;
}
