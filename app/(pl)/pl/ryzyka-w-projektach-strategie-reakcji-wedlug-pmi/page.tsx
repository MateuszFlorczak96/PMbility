import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/ryzyka-w-projektach-strategie-reakcji-wedlug-pmi/",languages:{pl:"/pl/ryzyka-w-projektach-strategie-reakcji-wedlug-pmi/",en:"/en/ryzyka-w-projektach-strategie-reakcji-wedlug-pmi/"}},
  title: "Ryzyka w projektach - strategie reakcji według PMI | PMbility",
  description: "Poznaj strategie reakcji na zagrożenia i szanse w projektach zgodnie z podejściem PMI."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/ryzyka-w-projektach-strategie-reakcji-wedlug-pmi" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="riskResponse" locale="pl" /></PageContext>;
}
