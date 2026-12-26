import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { CynefinArticlePage } from "@/components/CynefinArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/cynefin-model-how-to-make-decisions-in-a-complex-world/",languages:{pl:"/pl/model-cynefin-jak-podejmowac-decyzje-w-zlozonym-swiecie/",en:"/en/cynefin-model-how-to-make-decisions-in-a-complex-world/"}},
  title: "Cynefin Model - How to Make Decisions in a Complex World | PMbility",
  description:
    "Learn the Cynefin model, five decision domains, and how to match management style to the complexity of the situation."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/cynefin-model-how-to-make-decisions-in-a-complex-world" title={String(metadata.title)} description={metadata.description || ""}><CynefinArticlePage locale="en" /></PageContext>;
}
