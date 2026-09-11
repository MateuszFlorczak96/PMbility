import type { Metadata } from "next";
import { LeanManagementArticlePage } from "../../../components/LeanManagementArticlePage";

export const metadata: Metadata = {
  title: "Lean Management - waste elimination | PMbility",
  description:
    "Learn Lean Management: principles, 7 types of waste, Lean tools, Kaizen, VSM, Kanban, and implementation benefits.",
  alternates: {
    canonical: "/en/lean-management",
    languages: {
      pl: "/pl/lean-management",
      en: "/en/lean-management"
    }
  }
};

export default function EnglishLeanManagementArticlePage() {
  return <LeanManagementArticlePage locale="en" />;
}
