import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { OscarArticlePage } from "@/components/OscarArticlePage";

const pageMetadata: Metadata = {
  title: "OSCAR model - coaching and mentoring in 5 steps | PMbility",
  description:
    "Learn the OSCAR model: Outcome, Situation, Choices, Actions, and Review. A practical tool for coaching, mentoring, and development conversations.",
  alternates: {
    canonical: "/en/oscar-model-practical-tool-in-coaching-and-mentoring/",
    languages: {
      pl: "/pl/model-oscar-praktyczne-narzedzie-w-coachingu-i-mentoringu/",
      en: "/en/oscar-model-practical-tool-in-coaching-and-mentoring/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishOscarArticlePage() {
  return <PageContext path="/en/oscar-model-practical-tool-in-coaching-and-mentoring" title={String(metadata.title)} description={metadata.description || ""}><OscarArticlePage locale="en" /></PageContext>;
}
