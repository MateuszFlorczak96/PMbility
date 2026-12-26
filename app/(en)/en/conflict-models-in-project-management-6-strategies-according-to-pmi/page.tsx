import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { ConflictModelsArticlePage } from "@/components/ConflictModelsArticlePage";

const pageMetadata: Metadata = {
  title: "Conflict models according to PMI - 6 strategies | PMbility",
  description:
    "Learn 6 PMI conflict management strategies: confronting, compromising, smoothing, forcing, avoiding, and collaboration.",
  alternates: {
    canonical: "/en/conflict-models-in-project-management-6-strategies-according-to-pmi/",
    languages: {
      pl: "/pl/modele-konfliktu-w-zarzadzaniu-projektami-6-strategii-wg-pmi/",
      en: "/en/conflict-models-in-project-management-6-strategies-according-to-pmi/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishConflictModelsArticlePage() {
  return <PageContext path="/en/conflict-models-in-project-management-6-strategies-according-to-pmi" title={String(metadata.title)} description={metadata.description || ""}><ConflictModelsArticlePage locale="en" /></PageContext>;
}
