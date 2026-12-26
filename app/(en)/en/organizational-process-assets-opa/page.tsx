import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/organizational-process-assets-opa/",languages:{pl:"/pl/aktywa-procesow-organizacyjnych-opa-organizational-process-assets/",en:"/en/organizational-process-assets-opa/"}},
  title: "Organizational Process Assets OPA | PMbility",
  description: "Learn what OPA are and how standards, templates, and lessons learned support project delivery."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/organizational-process-assets-opa" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="opa" locale="en" /></PageContext>;
}
