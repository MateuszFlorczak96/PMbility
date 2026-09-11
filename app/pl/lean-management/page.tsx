import type { Metadata } from "next";
import { LeanManagementArticlePage } from "../../../components/LeanManagementArticlePage";

export const metadata: Metadata = {
  title: "Lean Management - eliminacja marnotrawstwa | PMbility",
  description:
    "Poznaj Lean Management: zasady, 7 rodzajów marnotrawstwa, narzędzia Lean, Kaizen, VSM, Kanban i korzyści z wdrożenia.",
  alternates: {
    canonical: "/pl/lean-management",
    languages: {
      pl: "/pl/lean-management",
      en: "/en/lean-management"
    }
  }
};

export default function PolishLeanManagementArticlePage() {
  return <LeanManagementArticlePage locale="pl" />;
}
