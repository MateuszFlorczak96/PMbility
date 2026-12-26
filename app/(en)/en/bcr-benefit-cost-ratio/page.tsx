import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BcrArticlePage } from "@/components/BcrArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/bcr-benefit-cost-ratio/",languages:{pl:"/pl/wskaznik-bcr-benefit-cost-ratio/",en:"/en/bcr-benefit-cost-ratio/"}},
  title: "BCR - Benefit-Cost Ratio | PMbility",
  description:
    "Learn what BCR is, how to calculate the benefit-cost relationship, and how to interpret the result."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/bcr-benefit-cost-ratio" title={String(metadata.title)} description={metadata.description || ""}><BcrArticlePage locale="en" /></PageContext>;
}
