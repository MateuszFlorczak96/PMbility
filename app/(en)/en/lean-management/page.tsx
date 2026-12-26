import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { LeanManagementArticlePage } from "@/components/LeanManagementArticlePage";

const pageMetadata: Metadata = {
  title: "Lean Management - waste elimination | PMbility",
  description:
    "Learn Lean Management: principles, 7 types of waste, Lean tools, Kaizen, VSM, Kanban, and implementation benefits.",
  alternates: {
    canonical: "/en/lean-management/",
    languages: {
      pl: "/pl/lean-management/",
      en: "/en/lean-management/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishLeanManagementArticlePage() {
  return <PageContext path="/en/lean-management" title={String(metadata.title)} description={metadata.description || ""}><LeanManagementArticlePage locale="en" /></PageContext>;
}
