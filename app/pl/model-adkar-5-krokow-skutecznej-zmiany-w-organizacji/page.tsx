import type { Metadata } from "next";
import { AdkarArticlePage } from "../../../components/AdkarArticlePage";

export const metadata: Metadata = {
  title: "Model ADKAR - 5 kroków skutecznej zmiany | PMbility",
  description:
    "Poznaj model ADKAR, pięć etapów skutecznego zarządzania zmianą oraz praktyczne sposoby utrwalania zmian w organizacji.",
  alternates: {
    canonical: "/pl/model-adkar-5-krokow-skutecznej-zmiany-w-organizacji",
    languages: {
      pl: "/pl/model-adkar-5-krokow-skutecznej-zmiany-w-organizacji",
      en: "/en/adkar-model-5-steps-to-effective-change-in-an-organization"
    }
  }
};

export default function PolishAdkarArticlePage() {
  return <AdkarArticlePage locale="pl" />;
}
