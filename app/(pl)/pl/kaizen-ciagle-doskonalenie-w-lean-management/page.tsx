import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { KaizenArticlePage } from "@/components/KaizenArticlePage";

const pageMetadata: Metadata = {
  alternates: { canonical: "/pl/kaizen-ciagle-doskonalenie-w-lean-management/", languages: { pl: "/pl/kaizen-ciagle-doskonalenie-w-lean-management/", en: "/en/kaizen-continuous-improvement-in-lean-management/" } },
  title: "Kaizen - ciągłe doskonalenie w Lean Management | PMbility",
  description:
    "Poznaj Kaizen w Lean Management: małe usprawnienia, cykl doskonalenia, przykłady projektowe, korzyści i błędy wdrożenia."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/kaizen-ciagle-doskonalenie-w-lean-management" title={String(metadata.title)} description={metadata.description || ""}><KaizenArticlePage locale="pl" /></PageContext>;
}
