import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { RollingWaveArticlePage } from "@/components/RollingWaveArticlePage";

const pageMetadata = {
  alternates: {canonical:"/en/rolling-wave-planning-in-project-management/",languages:{pl:"/pl/metoda-fali-toczacej-rolling-wave-planning-w-zarzadzaniu-projektami/",en:"/en/rolling-wave-planning-in-project-management/"}},
  title: "Rolling Wave Planning in Project Management | PMbility",
  description:
    "Learn rolling wave planning: a progressive planning technique that combines flexibility and precision in projects."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/rolling-wave-planning-in-project-management" title={String(metadata.title)} description={metadata.description || ""}><RollingWaveArticlePage locale="en" /></PageContext>;
}
