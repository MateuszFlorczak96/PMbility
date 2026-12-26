import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { ContingencyReserveArticlePage } from "@/components/ContingencyReserveArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/contingency-reserve-in-project-management/",languages:{pl:"/pl/rezerwa-awaryjna-contingency-reserve-w-zarzadzaniu-projektami/",en:"/en/contingency-reserve-in-project-management/"}},
  title: "Contingency Reserve in Project Management | PMbility",
  description:
    "Learn what a contingency reserve is and how it supports project budget, schedule, and known risk responses."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/contingency-reserve-in-project-management" title={String(metadata.title)} description={metadata.description || ""}><ContingencyReserveArticlePage locale="en" /></PageContext>;
}
