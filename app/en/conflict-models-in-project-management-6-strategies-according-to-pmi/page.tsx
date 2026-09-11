import type { Metadata } from "next";
import { ConflictModelsArticlePage } from "../../../components/ConflictModelsArticlePage";

export const metadata: Metadata = {
  title: "Conflict models according to PMI - 6 strategies | PMbility",
  description:
    "Learn 6 PMI conflict management strategies: confronting, compromising, smoothing, forcing, avoiding, and collaboration.",
  alternates: {
    canonical: "/en/conflict-models-in-project-management-6-strategies-according-to-pmi",
    languages: {
      pl: "/pl/modele-konfliktu-w-zarzadzaniu-projektami-6-strategii-wg-pmi",
      en: "/en/conflict-models-in-project-management-6-strategies-according-to-pmi"
    }
  }
};

export default function EnglishConflictModelsArticlePage() {
  return <ConflictModelsArticlePage locale="en" />;
}
