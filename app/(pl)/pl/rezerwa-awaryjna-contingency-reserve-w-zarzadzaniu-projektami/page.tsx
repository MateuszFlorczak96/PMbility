import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { ContingencyReserveArticlePage } from "@/components/ContingencyReserveArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/rezerwa-awaryjna-contingency-reserve-w-zarzadzaniu-projektami/",languages:{pl:"/pl/rezerwa-awaryjna-contingency-reserve-w-zarzadzaniu-projektami/",en:"/en/contingency-reserve-in-project-management/"}},
  title: "Rezerwa awaryjna w projekcie - czym jest i jak ją stosować? | PMbility",
  description:
    "Dowiedz się, czym jest rezerwa awaryjna w zarządzaniu projektami i jak stosować ją w budżecie oraz harmonogramie."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/rezerwa-awaryjna-contingency-reserve-w-zarzadzaniu-projektami" title={String(metadata.title)} description={metadata.description || ""}><ContingencyReserveArticlePage locale="pl" /></PageContext>;
}
