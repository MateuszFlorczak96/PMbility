import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/assumption-log-in-project-management/",languages:{pl:"/pl/assumption-log-dziennik-zalozen-i-ograniczen-w-projekcie/",en:"/en/assumption-log-in-project-management/"}},
  title: "Assumption Log in project management | PMbility",
  description: "Learn how to use an Assumption Log to manage assumptions, constraints, and uncertainty in projects."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/assumption-log-in-project-management" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="assumptionLog" locale="en" /></PageContext>;
}
