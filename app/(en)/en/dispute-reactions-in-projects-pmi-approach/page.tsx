import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { DisputeReactionsArticlePage } from "@/components/DisputeReactionsArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/dispute-reactions-in-projects-pmi-approach/",languages:{pl:"/pl/reakcje-na-spory-w-projektach-podejscie-pmi/",en:"/en/dispute-reactions-in-projects-pmi-approach/"}},
  title: "Dispute Reactions in Projects - PMI Approach | PMbility",
  description:
    "Learn six PMI conflict resolution techniques: avoiding, smoothing, compromising, forcing, collaborating, and accommodating."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/dispute-reactions-in-projects-pmi-approach" title={String(metadata.title)} description={metadata.description || ""}><DisputeReactionsArticlePage locale="en" /></PageContext>;
}
