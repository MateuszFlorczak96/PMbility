import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { TheoriesXyzArticlePage } from "@/components/TheoriesXyzArticlePage";

const pageMetadata: Metadata = {
  title: "Theories X, Y, and Z - management and motivation | PMbility",
  description:
    "Learn the differences between theories X, Y, and Z in management and how to adapt leadership style to the team and organizational culture.",
  alternates: {
    canonical: "/en/theories-x-y-and-z-how-motivation-approaches-affect-management/",
    languages: {
      pl: "/pl/teorie-x-y-i-z-jak-rozne-podejscia-do-motywacji-wplywaja-na-zarzadzanie/",
      en: "/en/theories-x-y-and-z-how-motivation-approaches-affect-management/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishTheoriesXyzArticlePage() {
  return <PageContext path="/en/theories-x-y-and-z-how-motivation-approaches-affect-management" title={String(metadata.title)} description={metadata.description || ""}><TheoriesXyzArticlePage locale="en" /></PageContext>;
}
