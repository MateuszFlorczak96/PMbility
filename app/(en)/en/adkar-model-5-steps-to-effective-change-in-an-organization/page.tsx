import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { AdkarArticlePage } from "@/components/AdkarArticlePage";

const pageMetadata: Metadata = {
  title: "ADKAR model - 5 steps to effective change | PMbility",
  description:
    "Learn the ADKAR model, five stages of effective change management, and practical ways to sustain organizational change.",
  alternates: {
    canonical: "/en/adkar-model-5-steps-to-effective-change-in-an-organization/",
    languages: {
      pl: "/pl/model-adkar-5-krokow-skutecznej-zmiany-w-organizacji/",
      en: "/en/adkar-model-5-steps-to-effective-change-in-an-organization/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishAdkarArticlePage() {
  return <PageContext path="/en/adkar-model-5-steps-to-effective-change-in-an-organization" title={String(metadata.title)} description={metadata.description || ""}><AdkarArticlePage locale="en" /></PageContext>;
}
