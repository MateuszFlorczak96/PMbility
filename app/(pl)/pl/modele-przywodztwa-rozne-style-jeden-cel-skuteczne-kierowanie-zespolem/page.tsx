import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/modele-przywodztwa-rozne-style-jeden-cel-skuteczne-kierowanie-zespolem/",languages:{pl:"/pl/modele-przywodztwa-rozne-style-jeden-cel-skuteczne-kierowanie-zespolem/",en:"/en/leadership-models-different-styles-one-goal/"}},
  title: "Modele przywództwa - skuteczne kierowanie zespołem | PMbility",
  description: "Poznaj modele przywództwa i zobacz, jak dopasować styl lidera do sytuacji oraz dojrzałości zespołu."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/modele-przywodztwa-rozne-style-jeden-cel-skuteczne-kierowanie-zespolem" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="leadershipModels" locale="pl" /></PageContext>;
}
