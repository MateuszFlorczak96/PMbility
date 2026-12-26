import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { McClellandNeedsArticlePage } from "@/components/McClellandNeedsArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/teoria-potrzeb-davida-mcclellanda-w-zarzadzaniu-projektami/",languages:{pl:"/pl/teoria-potrzeb-davida-mcclellanda-w-zarzadzaniu-projektami/",en:"/en/david-mcclelland-needs-theory-in-project-management/"}},
  title: "Teoria potrzeb McClellanda - jak motywować zespół projektowy? | PMbility",
  description:
    "Poznaj teorię McClellanda: potrzeby osiągnięć, przynależności i władzy oraz ich zastosowanie w zespołach projektowych."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/teoria-potrzeb-davida-mcclellanda-w-zarzadzaniu-projektami" title={String(metadata.title)} description={metadata.description || ""}><McClellandNeedsArticlePage locale="pl" /></PageContext>;
}
