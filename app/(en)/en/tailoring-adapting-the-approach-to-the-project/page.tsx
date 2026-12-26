import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { TailoringArticlePage } from "@/components/TailoringArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/tailoring-adapting-the-approach-to-the-project/",languages:{pl:"/pl/tailoring-dostosowanie-podejscia-do-projektu/",en:"/en/tailoring-adapting-the-approach-to-the-project/"}},
  title: "Tailoring - Adapting the Approach to the Project | PMbility",
  description:
    "Learn tailoring in project management: adapting the approach, processes, life cycle, documentation, and tools to project context."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/tailoring-adapting-the-approach-to-the-project" title={String(metadata.title)} description={metadata.description || ""}><TailoringArticlePage locale="en" /></PageContext>;
}
