import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/dropped-baton-in-project-management/",languages:{pl:"/pl/opuszczona-paleczka-dropped-baton-w-zarzadzaniu-projektami/",en:"/en/dropped-baton-in-project-management/"}},
  title: "Dropped Baton in project management | PMbility",
  description: "Learn what Dropped Baton means and how to improve handovers, ownership, and project transitions."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/dropped-baton-in-project-management" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="droppedBaton" locale="en" /></PageContext>;
}
