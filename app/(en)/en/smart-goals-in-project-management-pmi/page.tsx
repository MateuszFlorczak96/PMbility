import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/smart-goals-in-project-management-pmi/",languages:{pl:"/pl/smart-formulowanie-celow-w-projektach-zgodnie-z-metodyka-pmi/",en:"/en/smart-goals-in-project-management-pmi/"}},
  title: "SMART goals in project management | PMbility",
  description: "Learn how to define specific, measurable, achievable, relevant, and time-bound project goals."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/smart-goals-in-project-management-pmi" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="smart" locale="en" /></PageContext>;
}
