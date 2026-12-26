import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { DrexlerSibbetArticlePage } from "@/components/DrexlerSibbetArticlePage";

const pageMetadata: Metadata = {
  title: "Model Drexler/Sibbet - 7 kroków do wydajnego zespołu | PMbility",
  description:
    "Poznaj model Drexler/Sibbet Team Performance: 7 etapów rozwoju zespołu od orientacji i zaufania po wysoką wydajność oraz odnowienie.",
  alternates: {
    canonical: "/pl/model-drexler-sibbet-team-performance-7-krokow-do-wydajnego-zespolu/",
    languages: {
      pl: "/pl/model-drexler-sibbet-team-performance-7-krokow-do-wydajnego-zespolu/",
      en: "/en/drexler-sibbet-team-performance-model-7-steps-to-a-high-performing-team/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishDrexlerSibbetArticlePage() {
  return <PageContext path="/pl/model-drexler-sibbet-team-performance-7-krokow-do-wydajnego-zespolu" title={String(metadata.title)} description={metadata.description || ""}><DrexlerSibbetArticlePage locale="pl" /></PageContext>;
}
