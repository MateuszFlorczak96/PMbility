import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/leadership-models-different-styles-one-goal/",languages:{pl:"/pl/modele-przywodztwa-rozne-style-jeden-cel-skuteczne-kierowanie-zespolem/",en:"/en/leadership-models-different-styles-one-goal/"}},
  title: "Leadership models - different styles, one goal | PMbility",
  description: "Learn leadership models and how to match leadership style to context and team maturity."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/leadership-models-different-styles-one-goal" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="leadershipModels" locale="en" /></PageContext>;
}
