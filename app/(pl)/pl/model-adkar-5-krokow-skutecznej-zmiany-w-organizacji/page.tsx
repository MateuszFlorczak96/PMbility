import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { AdkarArticlePage } from "@/components/AdkarArticlePage";

const pageMetadata: Metadata = {
  title: "Model ADKAR - 5 kroków skutecznej zmiany | PMbility",
  description:
    "Poznaj model ADKAR, pięć etapów skutecznego zarządzania zmianą oraz praktyczne sposoby utrwalania zmian w organizacji.",
  alternates: {
    canonical: "/pl/model-adkar-5-krokow-skutecznej-zmiany-w-organizacji/",
    languages: {
      pl: "/pl/model-adkar-5-krokow-skutecznej-zmiany-w-organizacji/",
      en: "/en/adkar-model-5-steps-to-effective-change-in-an-organization/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishAdkarArticlePage() {
  return <PageContext path="/pl/model-adkar-5-krokow-skutecznej-zmiany-w-organizacji" title={String(metadata.title)} description={metadata.description || ""}><AdkarArticlePage locale="pl" /></PageContext>;
}
