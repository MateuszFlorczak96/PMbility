import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { OscarArticlePage } from "@/components/OscarArticlePage";

const pageMetadata: Metadata = {
  title: "Model OSCAR - coaching i mentoring w 5 krokach | PMbility",
  description:
    "Poznaj model OSCAR: Outcome, Situation, Choices, Actions i Review. Praktyczne narzędzie do coachingu, mentoringu i rozmów rozwojowych.",
  alternates: {
    canonical: "/pl/model-oscar-praktyczne-narzedzie-w-coachingu-i-mentoringu/",
    languages: {
      pl: "/pl/model-oscar-praktyczne-narzedzie-w-coachingu-i-mentoringu/",
      en: "/en/oscar-model-practical-tool-in-coaching-and-mentoring/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function PolishOscarArticlePage() {
  return <PageContext path="/pl/model-oscar-praktyczne-narzedzie-w-coachingu-i-mentoringu" title={String(metadata.title)} description={metadata.description || ""}><OscarArticlePage locale="pl" /></PageContext>;
}
