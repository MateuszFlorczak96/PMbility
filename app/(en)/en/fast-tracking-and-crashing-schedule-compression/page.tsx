import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { BatchArticlePage } from "@/components/BatchArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/fast-tracking-and-crashing-schedule-compression/",languages:{pl:"/pl/fast-tracking-i-crashing-techniki-przyspieszania-harmonogramu-projektu/",en:"/en/fast-tracking-and-crashing-schedule-compression/"}},
  title: "Fast Tracking and Crashing - schedule compression | PMbility",
  description: "Learn fast tracking and crashing as project schedule compression techniques with costs and risks."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/fast-tracking-and-crashing-schedule-compression" title={String(metadata.title)} description={metadata.description || ""}><BatchArticlePage articleId="fastTrackingCrashing" locale="en" /></PageContext>;
}
