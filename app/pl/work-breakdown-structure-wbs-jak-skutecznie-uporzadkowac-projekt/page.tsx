import type { Metadata } from "next";
import { WbsArticlePage } from "../../../components/WbsArticlePage";

export const metadata: Metadata = {
  title: "WBS - struktura podziału pracy w projektach | PMbility",
  description:
    "Poznaj Work Breakdown Structure: czym jest WBS, jak działa numeracja, jak dzielić projekt na pakiety robocze i porządkować zakres prac.",
  alternates: {
    canonical: "/pl/work-breakdown-structure-wbs-jak-skutecznie-uporzadkowac-projekt",
    languages: {
      pl: "/pl/work-breakdown-structure-wbs-jak-skutecznie-uporzadkowac-projekt",
      en: "/en/work-breakdown-structure-wbs-how-to-organize-a-project-effectively"
    }
  }
};

export default function PolishWbsArticlePage() {
  return <WbsArticlePage locale="pl" />;
}
