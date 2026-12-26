import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { RamArticlePage } from "@/components/RamArticlePage";

const pageMetadata: Metadata = {
  title: "RAM Matrix - Resource Assignment Matrix | PMbility",
  description:
    "Learn what a RAM matrix is, how it supports resource assignment, and how it connects with the RACI model in project management.",
  alternates: {
    canonical: "/en/ram-matrix-resource-assignment-matrix/",
    languages: {
      pl: "/pl/macierz-ram-resource-assignment-matrix/",
      en: "/en/ram-matrix-resource-assignment-matrix/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishRamArticlePage() {
  return <PageContext path="/en/ram-matrix-resource-assignment-matrix" title={String(metadata.title)} description={metadata.description || ""}><RamArticlePage locale="en" /></PageContext>;
}
