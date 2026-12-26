import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { HerzbergArticlePage } from "@/components/HerzbergArticlePage";

const pageMetadata: Metadata = {
  title: "Herzberg's motivation theory - hygiene factors and motivators | PMbility",
  description:
    "Learn Herzberg's motivation theory, hygiene factors, motivators, and practical use in project team management.",
  alternates: {
    canonical: "/en/herzbergs-motivation-theory-how-to-motivate-a-team-effectively/",
    languages: {
      pl: "/pl/teoria-motywacji-herzberga-jak-skutecznie-motywowac-zespol/",
      en: "/en/herzbergs-motivation-theory-how-to-motivate-a-team-effectively/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishHerzbergArticlePage() {
  return <PageContext path="/en/herzbergs-motivation-theory-how-to-motivate-a-team-effectively" title={String(metadata.title)} description={metadata.description || ""}><HerzbergArticlePage locale="en" /></PageContext>;
}
