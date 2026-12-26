import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/analiza-swot-ocena-strategiczna-projektu-i-organizacji/",languages:{pl:"/pl/analiza-swot-ocena-strategiczna-projektu-i-organizacji/",en:"/en/swot-analysis-strategic-assessment/"}},
  title: "Analiza SWOT - ocena strategiczna projektu i organizacji | PMbility",
  description: "Poznaj analizę SWOT i sprawdź, jak uporządkować mocne strony, słabości, szanse oraz zagrożenia."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/analiza-swot-ocena-strategiczna-projektu-i-organizacji" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="swot" locale="pl" /></PageContext>;
}
