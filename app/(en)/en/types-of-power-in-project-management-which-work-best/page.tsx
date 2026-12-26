import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { PowerTypesArticlePage } from "@/components/PowerTypesArticlePage";

const pageMetadata: Metadata = {
  title: "Types of power in project management - 5 types of influence | PMbility",
  description:
    "Learn 5 types of leader power: formal, referent, expert, reward, and coercive power, and how to use them in project management.",
  alternates: {
    canonical: "/en/types-of-power-in-project-management-which-work-best/",
    languages: {
      pl: "/pl/rodzaje-wladzy-w-zarzadzaniu-projektami-ktore-z-nich-dzialaja-najlepiej/",
      en: "/en/types-of-power-in-project-management-which-work-best/"
    }
  }
};
export const metadata = withSocial(pageMetadata);

export default function EnglishPowerTypesArticlePage() {
  return <PageContext path="/en/types-of-power-in-project-management-which-work-best" title={String(metadata.title)} description={metadata.description || ""}><PowerTypesArticlePage locale="en" /></PageContext>;
}
