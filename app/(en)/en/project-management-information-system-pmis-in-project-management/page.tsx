import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { PmisArticlePage } from "@/components/PmisArticlePage";

const pageMetadata: Metadata = {
  title: "PMIS - information system in project management | PMbility",
  description:
    "Learn what a Project Management Information System is, what PMIS includes, and how it supports control, reporting, and collaboration in projects.",
  alternates: {
    canonical: "/en/project-management-information-system-pmis-in-project-management/",
    languages: {
      pl: "/pl/project-management-information-system-pmis-system-informacyjny-w-zarzadzaniu-projektem/",
      en: "/en/project-management-information-system-pmis-in-project-management/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishPmisArticlePage() {
  return <PageContext path="/en/project-management-information-system-pmis-in-project-management" title={String(metadata.title)} description={metadata.description || ""}><PmisArticlePage locale="en" /></PageContext>;
}
