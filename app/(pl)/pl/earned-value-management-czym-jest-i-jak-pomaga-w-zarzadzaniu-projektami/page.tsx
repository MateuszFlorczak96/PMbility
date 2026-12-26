import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { EvmArticlePage } from "@/components/EvmArticlePage";

const pageMetadata: Metadata = {
  title: "Earned Value Management (EVM) - wzory i wskaźniki | PMbility",
  description:
    "Poznaj wzory i wskaźniki Earned Value Management (EVM), które pomagają skutecznie monitorować koszty i harmonogramy w zarządzaniu projektami.",
  alternates: {
    canonical: "/pl/earned-value-management-czym-jest-i-jak-pomaga-w-zarzadzaniu-projektami/",
    languages: {
      pl: "/pl/earned-value-management-czym-jest-i-jak-pomaga-w-zarzadzaniu-projektami/",
      en: "/en/earned-value-management-what-it-is-and-how-it-helps-project-management/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishEvmArticlePage() {
  return <PageContext path="/pl/earned-value-management-czym-jest-i-jak-pomaga-w-zarzadzaniu-projektami" title={String(metadata.title)} description={metadata.description || ""}><EvmArticlePage locale="pl" /></PageContext>;
}
