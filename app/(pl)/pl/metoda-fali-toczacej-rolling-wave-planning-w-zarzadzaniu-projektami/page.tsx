import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import { RollingWaveArticlePage } from "@/components/RollingWaveArticlePage";

const pageMetadata = {
  alternates: {canonical:"/pl/metoda-fali-toczacej-rolling-wave-planning-w-zarzadzaniu-projektami/",languages:{pl:"/pl/metoda-fali-toczacej-rolling-wave-planning-w-zarzadzaniu-projektami/",en:"/en/rolling-wave-planning-in-project-management/"}},
  title: "Rolling Wave - metoda fali toczącej w projektach | PMbility",
  description:
    "Poznaj metodę fali toczącej: technikę progresywnego planowania, która łączy elastyczność i precyzję w projektach."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/metoda-fali-toczacej-rolling-wave-planning-w-zarzadzaniu-projektami" title={String(metadata.title)} description={metadata.description || ""}><RollingWaveArticlePage locale="pl" /></PageContext>;
}
