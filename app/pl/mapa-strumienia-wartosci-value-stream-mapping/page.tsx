import type { Metadata } from "next";
import { ValueStreamMappingArticlePage } from "@/components/ValueStreamMappingArticlePage";

export const metadata: Metadata = {
  title: "Mapa Strumienia Wartości (VSM) - jak analizować i usprawniać procesy? | PMbility",
  description:
    "Dowiedz się, czym jest Mapa Strumienia Wartości, jak ją stworzyć i jak wykorzystać ją do eliminacji marnotrawstwa w procesach."
};

export default function Page() {
  return <ValueStreamMappingArticlePage locale="pl" />;
}
