import type { Metadata } from "next";
import { OscarArticlePage } from "../../../components/OscarArticlePage";

export const metadata: Metadata = {
  title: "Model OSCAR - coaching i mentoring w 5 krokach | PMbility",
  description:
    "Poznaj model OSCAR: Outcome, Situation, Choices, Actions i Review. Praktyczne narzędzie do coachingu, mentoringu i rozmów rozwojowych.",
  alternates: {
    canonical: "/pl/model-oscar-praktyczne-narzedzie-w-coachingu-i-mentoringu",
    languages: {
      pl: "/pl/model-oscar-praktyczne-narzedzie-w-coachingu-i-mentoringu",
      en: "/en/oscar-model-practical-tool-in-coaching-and-mentoring"
    }
  }
};

export default function PolishOscarArticlePage() {
  return <OscarArticlePage locale="pl" />;
}
