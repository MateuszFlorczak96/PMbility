import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { McClellandNeedsArticlePage } from "@/components/McClellandNeedsArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/david-mcclelland-needs-theory-in-project-management/",languages:{pl:"/pl/teoria-potrzeb-davida-mcclellanda-w-zarzadzaniu-projektami/",en:"/en/david-mcclelland-needs-theory-in-project-management/"}},
  title: "David McClelland’s Needs Theory in Project Management | PMbility",
  description:
    "Learn McClelland’s needs theory: achievement, affiliation, and power, and how to use it in project teams."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/david-mcclelland-needs-theory-in-project-management" title={String(metadata.title)} description={metadata.description || ""}><McClellandNeedsArticlePage locale="en" /></PageContext>;
}
