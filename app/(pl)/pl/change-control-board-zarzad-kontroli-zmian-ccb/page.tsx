import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/change-control-board-zarzad-kontroli-zmian-ccb/",languages:{pl:"/pl/change-control-board-zarzad-kontroli-zmian-ccb/",en:"/en/change-control-board-ccb/"}},
  title: "Change Control Board CCB - zarząd kontroli zmian | PMbility",
  description: "Dowiedz się, jak CCB ocenia i zatwierdza zmiany w projekcie, chroniąc zakres, czas i budżet."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/change-control-board-zarzad-kontroli-zmian-ccb" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="ccb" locale="pl" /></PageContext>;
}
