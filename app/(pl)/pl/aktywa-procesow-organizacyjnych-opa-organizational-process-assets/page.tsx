import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/aktywa-procesow-organizacyjnych-opa-organizational-process-assets/",languages:{pl:"/pl/aktywa-procesow-organizacyjnych-opa-organizational-process-assets/",en:"/en/organizational-process-assets-opa/"}},
  title: "Aktywa procesów organizacyjnych OPA | PMbility",
  description: "Dowiedz się, czym są OPA i jak wykorzystać firmowe standardy, szablony oraz lekcje wyniesione w projektach."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/aktywa-procesow-organizacyjnych-opa-organizational-process-assets" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="opa" locale="pl" /></PageContext>;
}
