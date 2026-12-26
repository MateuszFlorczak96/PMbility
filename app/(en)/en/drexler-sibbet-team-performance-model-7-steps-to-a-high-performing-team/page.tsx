import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { DrexlerSibbetArticlePage } from "@/components/DrexlerSibbetArticlePage";

const pageMetadata: Metadata = {
  title: "Drexler/Sibbet model - 7 steps to a high-performing team | PMbility",
  description:
    "Learn the Drexler/Sibbet Team Performance Model: 7 stages of team development from orientation and trust to high performance and renewal.",
  alternates: {
    canonical: "/en/drexler-sibbet-team-performance-model-7-steps-to-a-high-performing-team/",
    languages: {
      pl: "/pl/model-drexler-sibbet-team-performance-7-krokow-do-wydajnego-zespolu/",
      en: "/en/drexler-sibbet-team-performance-model-7-steps-to-a-high-performing-team/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishDrexlerSibbetArticlePage() {
  return <PageContext path="/en/drexler-sibbet-team-performance-model-7-steps-to-a-high-performing-team" title={String(metadata.title)} description={metadata.description || ""}><DrexlerSibbetArticlePage locale="en" /></PageContext>;
}
