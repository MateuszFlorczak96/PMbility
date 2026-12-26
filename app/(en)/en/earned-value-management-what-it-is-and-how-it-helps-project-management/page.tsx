import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { EvmArticlePage } from "@/components/EvmArticlePage";

const pageMetadata: Metadata = {
  title: "Earned Value Management (EVM) - formulas and indicators | PMbility",
  description:
    "Learn the Earned Value Management (EVM) formulas and indicators that help monitor project cost and schedule performance.",
  alternates: {
    canonical: "/en/earned-value-management-what-it-is-and-how-it-helps-project-management/",
    languages: {
      pl: "/pl/earned-value-management-czym-jest-i-jak-pomaga-w-zarzadzaniu-projektami/",
      en: "/en/earned-value-management-what-it-is-and-how-it-helps-project-management/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishEvmArticlePage() {
  return <PageContext path="/en/earned-value-management-what-it-is-and-how-it-helps-project-management" title={String(metadata.title)} description={metadata.description || ""}><EvmArticlePage locale="en" /></PageContext>;
}
