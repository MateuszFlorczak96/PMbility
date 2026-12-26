import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/smart-formulowanie-celow-w-projektach-zgodnie-z-metodyka-pmi/",languages:{pl:"/pl/smart-formulowanie-celow-w-projektach-zgodnie-z-metodyka-pmi/",en:"/en/smart-goals-in-project-management-pmi/"}},
  title: "SMART - formułowanie celów w projektach | PMbility",
  description: "Poznaj metodę SMART i zobacz, jak definiować konkretne, mierzalne oraz terminowe cele projektowe."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/smart-formulowanie-celow-w-projektach-zgodnie-z-metodyka-pmi" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="smart" locale="pl" /></PageContext>;
}
