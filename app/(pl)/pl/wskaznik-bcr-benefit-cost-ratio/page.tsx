import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BcrArticlePage } from "@/components/BcrArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/wskaznik-bcr-benefit-cost-ratio/",languages:{pl:"/pl/wskaznik-bcr-benefit-cost-ratio/",en:"/en/bcr-benefit-cost-ratio/"}},
  title: "BCR - Benefit-Cost Ratio | PMbility",
  description:
    "Dowiedz się, czym jest wskaźnik BCR, jak obliczyć relację korzyści do kosztów oraz jak interpretować wynik."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/wskaznik-bcr-benefit-cost-ratio" title={String(metadata.title)} description={metadata.description || ""}><BcrArticlePage locale="pl" /></PageContext>;
}
