import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/assumption-log-dziennik-zalozen-i-ograniczen-w-projekcie/",languages:{pl:"/pl/assumption-log-dziennik-zalozen-i-ograniczen-w-projekcie/",en:"/en/assumption-log-in-project-management/"}},
  title: "Assumption Log - dziennik założeń i ograniczeń | PMbility",
  description: "Dowiedz się, jak prowadzić Assumption Log i kontrolować założenia, ograniczenia oraz niepewności projektu."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/assumption-log-dziennik-zalozen-i-ograniczen-w-projekcie" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="assumptionLog" locale="pl" /></PageContext>;
}
