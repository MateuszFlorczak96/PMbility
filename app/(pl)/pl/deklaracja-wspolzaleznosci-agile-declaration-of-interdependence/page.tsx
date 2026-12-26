import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/deklaracja-wspolzaleznosci-agile-declaration-of-interdependence/",languages:{pl:"/pl/deklaracja-wspolzaleznosci-agile-declaration-of-interdependence/",en:"/en/agile-declaration-of-interdependence/"}},
  title: "Deklaracja Współzależności Agile | PMbility",
  description: "Poznaj Declaration of Interdependence i zobacz, jak wspiera zwinne zarządzanie projektami."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/deklaracja-wspolzaleznosci-agile-declaration-of-interdependence" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="agileInterdependence" locale="pl" /></PageContext>;
}
