import type { Metadata } from "next";
import { WbsArticlePage } from "../../../components/WbsArticlePage";

export const metadata: Metadata = {
  title: "WBS - Work Breakdown Structure for projects | PMbility",
  description:
    "Learn what Work Breakdown Structure is, how WBS numbering works, and how to break a project into clear work packages.",
  alternates: {
    canonical: "/en/work-breakdown-structure-wbs-how-to-organize-a-project-effectively",
    languages: {
      pl: "/pl/work-breakdown-structure-wbs-jak-skutecznie-uporzadkowac-projekt",
      en: "/en/work-breakdown-structure-wbs-how-to-organize-a-project-effectively"
    }
  }
};

export default function EnglishWbsArticlePage() {
  return <WbsArticlePage locale="en" />;
}
