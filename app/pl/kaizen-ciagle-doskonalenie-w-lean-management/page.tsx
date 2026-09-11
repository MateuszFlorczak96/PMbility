import type { Metadata } from "next";
import { KaizenArticlePage } from "@/components/KaizenArticlePage";

export const metadata: Metadata = {
  title: "Kaizen - ciągłe doskonalenie w Lean Management | PMbility",
  description:
    "Poznaj Kaizen w Lean Management: małe usprawnienia, cykl doskonalenia, przykłady projektowe, korzyści i błędy wdrożenia."
};

export default function Page() {
  return <KaizenArticlePage locale="pl" />;
}
