import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { FiveSArticlePage } from "@/components/FiveSArticlePage";

const pageMetadata: Metadata = {
  alternates: { canonical: "/en/5s-workplace-organization-method-in-lean-management/", languages: { pl: "/pl/5s-metoda-organizacji-miejsca-pracy-w-lean-management/", en: "/en/5s-workplace-organization-method-in-lean-management/" } },
  title: "5S - workplace organization method in Lean Management | PMbility",
  description:
    "Learn the 5S method in Lean Management: sort, set in order, shine, standardize, and sustain in project work."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/5s-workplace-organization-method-in-lean-management" title={String(metadata.title)} description={metadata.description || ""}><FiveSArticlePage locale="en" /></PageContext>;
}
