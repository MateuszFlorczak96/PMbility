import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/change-control-board-ccb/",languages:{pl:"/pl/change-control-board-zarzad-kontroli-zmian-ccb/",en:"/en/change-control-board-ccb/"}},
  title: "Change Control Board CCB | PMbility",
  description: "Learn how a CCB reviews and approves project changes while protecting scope, time, and budget."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/change-control-board-ccb" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="ccb" locale="en" /></PageContext>;
}
