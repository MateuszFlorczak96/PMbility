import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/fast-tracking-i-crashing-techniki-przyspieszania-harmonogramu-projektu/",languages:{pl:"/pl/fast-tracking-i-crashing-techniki-przyspieszania-harmonogramu-projektu/",en:"/en/fast-tracking-and-crashing-schedule-compression/"}},
  title: "Fast Tracking i Crashing - przyspieszanie harmonogramu | PMbility",
  description: "Poznaj techniki kompresji harmonogramu projektu: fast tracking i crashing oraz ich koszty i ryzyka."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/fast-tracking-i-crashing-techniki-przyspieszania-harmonogramu-projektu" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="fastTrackingCrashing" locale="pl" /></PageContext>;
}
