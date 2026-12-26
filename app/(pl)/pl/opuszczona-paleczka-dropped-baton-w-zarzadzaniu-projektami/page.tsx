import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/opuszczona-paleczka-dropped-baton-w-zarzadzaniu-projektami/",languages:{pl:"/pl/opuszczona-paleczka-dropped-baton-w-zarzadzaniu-projektami/",en:"/en/dropped-baton-in-project-management/"}},
  title: "Opuszczona pałeczka Dropped Baton w projektach | PMbility",
  description: "Poznaj zjawisko Dropped Baton i sprawdź, jak poprawić przekazywanie pracy oraz odpowiedzialności."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/opuszczona-paleczka-dropped-baton-w-zarzadzaniu-projektami" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="droppedBaton" locale="pl" /></PageContext>;
}
