import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { FistToFiveArticlePage } from "@/components/FistToFiveArticlePage";

const pageMetadata: Metadata = {
  title: "Fist to Five - decision-making method | PMbility",
  description:
    "Learn how the Fist to Five method works, how to interpret the 0-5 scale, and how to use it for fast team decisions.",
  alternates: {
    canonical: "/en/fist-to-five-method-in-project-management/",
    languages: {
      pl: "/pl/fist-to-five-metoda-piesc-do-pieciu-w-zarzadzaniu-projektami/",
      en: "/en/fist-to-five-method-in-project-management/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishFistToFiveArticlePage() {
  return <PageContext path="/en/fist-to-five-method-in-project-management" title={String(metadata.title)} description={metadata.description || ""}><FistToFiveArticlePage locale="en" /></PageContext>;
}
