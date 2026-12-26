import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { FiveSArticlePage } from "@/components/FiveSArticlePage";

const pageMetadata: Metadata = {
  alternates: { canonical: "/pl/5s-metoda-organizacji-miejsca-pracy-w-lean-management/", languages: { pl: "/pl/5s-metoda-organizacji-miejsca-pracy-w-lean-management/", en: "/en/5s-workplace-organization-method-in-lean-management/" } },
  title: "5S - metoda organizacji miejsca pracy w Lean Management | PMbility",
  description:
    "Poznaj metodę 5S w Lean Management: sortowanie, systematykę, sprzątanie, standaryzację i samodyscyplinę w pracy projektowej."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/5s-metoda-organizacji-miejsca-pracy-w-lean-management" title={String(metadata.title)} description={metadata.description || ""}><FiveSArticlePage locale="pl" /></PageContext>;
}
