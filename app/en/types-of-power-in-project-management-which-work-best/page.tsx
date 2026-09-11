import type { Metadata } from "next";
import { PowerTypesArticlePage } from "../../../components/PowerTypesArticlePage";

export const metadata: Metadata = {
  title: "Types of power in project management - 5 types of influence | PMbility",
  description:
    "Learn 5 types of leader power: formal, referent, expert, reward, and coercive power, and how to use them in project management.",
  alternates: {
    canonical: "/en/types-of-power-in-project-management-which-work-best",
    languages: {
      pl: "/pl/rodzaje-wladzy-w-zarzadzaniu-projektami-ktore-z-nich-dzialaja-najlepiej",
      en: "/en/types-of-power-in-project-management-which-work-best"
    }
  }
};

export default function EnglishPowerTypesArticlePage() {
  return <PowerTypesArticlePage locale="en" />;
}
