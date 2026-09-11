import type { Metadata } from "next";
import { FiveSArticlePage } from "@/components/FiveSArticlePage";

export const metadata: Metadata = {
  title: "5S - metoda organizacji miejsca pracy w Lean Management | PMbility",
  description:
    "Poznaj metodę 5S w Lean Management: sortowanie, systematykę, sprzątanie, standaryzację i samodyscyplinę w pracy projektowej."
};

export default function Page() {
  return <FiveSArticlePage locale="pl" />;
}
