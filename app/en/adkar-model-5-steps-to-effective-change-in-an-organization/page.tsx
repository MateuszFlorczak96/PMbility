import type { Metadata } from "next";
import { AdkarArticlePage } from "../../../components/AdkarArticlePage";

export const metadata: Metadata = {
  title: "ADKAR model - 5 steps to effective change | PMbility",
  description:
    "Learn the ADKAR model, five stages of effective change management, and practical ways to sustain organizational change.",
  alternates: {
    canonical: "/en/adkar-model-5-steps-to-effective-change-in-an-organization",
    languages: {
      pl: "/pl/model-adkar-5-krokow-skutecznej-zmiany-w-organizacji",
      en: "/en/adkar-model-5-steps-to-effective-change-in-an-organization"
    }
  }
};

export default function EnglishAdkarArticlePage() {
  return <AdkarArticlePage locale="en" />;
}
