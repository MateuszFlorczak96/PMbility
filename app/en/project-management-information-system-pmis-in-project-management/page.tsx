import type { Metadata } from "next";
import { PmisArticlePage } from "../../../components/PmisArticlePage";

export const metadata: Metadata = {
  title: "PMIS - information system in project management | PMbility",
  description:
    "Learn what a Project Management Information System is, what PMIS includes, and how it supports control, reporting, and collaboration in projects.",
  alternates: {
    canonical: "/en/project-management-information-system-pmis-in-project-management",
    languages: {
      pl: "/pl/project-management-information-system-pmis-system-informacyjny-w-zarzadzaniu-projektem",
      en: "/en/project-management-information-system-pmis-in-project-management"
    }
  }
};

export default function EnglishPmisArticlePage() {
  return <PmisArticlePage locale="en" />;
}
