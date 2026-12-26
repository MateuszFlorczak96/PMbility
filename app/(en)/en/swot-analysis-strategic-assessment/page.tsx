import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/swot-analysis-strategic-assessment/",languages:{pl:"/pl/analiza-swot-ocena-strategiczna-projektu-i-organizacji/",en:"/en/swot-analysis-strategic-assessment/"}},
  title: "SWOT Analysis - strategic assessment | PMbility",
  description: "Learn SWOT analysis and how to structure strengths, weaknesses, opportunities, and threats."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/swot-analysis-strategic-assessment" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="swot" locale="en" /></PageContext>;
}
