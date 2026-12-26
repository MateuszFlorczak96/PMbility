import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { WbsArticlePage } from "@/components/WbsArticlePage";

const pageMetadata: Metadata = {
  title: "WBS - struktura podziału pracy w projektach | PMbility",
  description:
    "Poznaj Work Breakdown Structure: czym jest WBS, jak działa numeracja, jak dzielić projekt na pakiety robocze i porządkować zakres prac.",
  alternates: {
    canonical: "/pl/work-breakdown-structure-wbs-jak-skutecznie-uporzadkowac-projekt/",
    languages: {
      pl: "/pl/work-breakdown-structure-wbs-jak-skutecznie-uporzadkowac-projekt/",
      en: "/en/work-breakdown-structure-wbs-how-to-organize-a-project-effectively/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishWbsArticlePage() {
  return <PageContext path="/pl/work-breakdown-structure-wbs-jak-skutecznie-uporzadkowac-projekt" title={String(metadata.title)} description={metadata.description || ""}><WbsArticlePage locale="pl" /></PageContext>;
}
