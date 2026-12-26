import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { WbsArticlePage } from "@/components/WbsArticlePage";

const pageMetadata: Metadata = {
  title: "WBS - Work Breakdown Structure for projects | PMbility",
  description:
    "Learn what Work Breakdown Structure is, how WBS numbering works, and how to break a project into clear work packages.",
  alternates: {
    canonical: "/en/work-breakdown-structure-wbs-how-to-organize-a-project-effectively/",
    languages: {
      pl: "/pl/work-breakdown-structure-wbs-jak-skutecznie-uporzadkowac-projekt/",
      en: "/en/work-breakdown-structure-wbs-how-to-organize-a-project-effectively/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishWbsArticlePage() {
  return <PageContext path="/en/work-breakdown-structure-wbs-how-to-organize-a-project-effectively" title={String(metadata.title)} description={metadata.description || ""}><WbsArticlePage locale="en" /></PageContext>;
}
