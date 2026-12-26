import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/ryzyka-w-projektach-strategie-reakcji-wedlug-pmi/",languages:{pl:"/pl/ryzyka-w-projektach-strategie-reakcji-wedlug-pmi/",en:"/en/ryzyka-w-projektach-strategie-reakcji-wedlug-pmi/"}},
  title: "Project risks - response strategies according to PMI | PMbility",
  description: "Learn PMI risk response strategies for threats and opportunities in project management."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/ryzyka-w-projektach-strategie-reakcji-wedlug-pmi" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="riskResponse" locale="en" /></PageContext>;
}
