import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { LeanManagementArticlePage } from "@/components/LeanManagementArticlePage";

const pageMetadata: Metadata = {
  title: "Lean Management - eliminacja marnotrawstwa | PMbility",
  description:
    "Poznaj Lean Management: zasady, 7 rodzajów marnotrawstwa, narzędzia Lean, Kaizen, VSM, Kanban i korzyści z wdrożenia.",
  alternates: {
    canonical: "/pl/lean-management/",
    languages: {
      pl: "/pl/lean-management/",
      en: "/en/lean-management/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishLeanManagementArticlePage() {
  return <PageContext path="/pl/lean-management" title={String(metadata.title)} description={metadata.description || ""}><LeanManagementArticlePage locale="pl" /></PageContext>;
}
