import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { IshikawaArticlePage } from "@/components/IshikawaArticlePage";

const pageMetadata: Metadata = {
  title: "Ishikawa model - identify root causes in projects | PMbility",
  description:
    "Learn the Ishikawa model, fishbone diagram, 6M classification, and how to analyze root causes in projects.",
  alternates: {
    canonical: "/en/ishikawa-model-how-to-identify-root-causes-in-projects/",
    languages: {
      pl: "/pl/model-ishikawy-jak-zidentyfikowac-przyczyny-problemow-w-projekcie/",
      en: "/en/ishikawa-model-how-to-identify-root-causes-in-projects/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishIshikawaArticlePage() {
  return <PageContext path="/en/ishikawa-model-how-to-identify-root-causes-in-projects" title={String(metadata.title)} description={metadata.description || ""}><IshikawaArticlePage locale="en" /></PageContext>;
}
