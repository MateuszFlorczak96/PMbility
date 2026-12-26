import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/agile-declaration-of-interdependence/",languages:{pl:"/pl/deklaracja-wspolzaleznosci-agile-declaration-of-interdependence/",en:"/en/agile-declaration-of-interdependence/"}},
  title: "Agile Declaration of Interdependence | PMbility",
  description: "Learn how the Declaration of Interdependence supports agile project management and shared responsibility."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/agile-declaration-of-interdependence" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="agileInterdependence" locale="en" /></PageContext>;
}
