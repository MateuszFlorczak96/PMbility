import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { PokaYokeArticlePage } from "@/components/PokaYokeArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/poka-yoke-in-lean-management/",languages:{pl:"/pl/poka-yoke-w-lean-management/",en:"/en/poka-yoke-in-lean-management/"}},
  title: "Poka-Yoke in Lean Management | PMbility",
  description:
    "Learn Poka-Yoke in Lean Management: mistake-proofing processes, principles, implementation, examples, benefits, and common mistakes."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/poka-yoke-in-lean-management" title={String(metadata.title)} description={metadata.description || ""}><PokaYokeArticlePage locale="en" /></PageContext>;
}
