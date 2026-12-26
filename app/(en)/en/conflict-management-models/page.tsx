import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { ConflictManagementModelsArticlePage } from "@/components/ConflictManagementModelsArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/conflict-management-models/",languages:{pl:"/pl/modele-zarzadzania-konfliktem/",en:"/en/conflict-management-models/"}},
  title: "Conflict Management Models | PMbility",
  description:
    "Learn 6 conflict resolution strategies according to PMI: confronting, compromising, smoothing, forcing, avoiding, and collaboration."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/conflict-management-models" title={String(metadata.title)} description={metadata.description || ""}><ConflictManagementModelsArticlePage locale="en" /></PageContext>;
}
