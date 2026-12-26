import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { KaizenArticlePage } from "@/components/KaizenArticlePage";

const pageMetadata: Metadata = {
  alternates: { canonical: "/en/kaizen-continuous-improvement-in-lean-management/", languages: { pl: "/pl/kaizen-ciagle-doskonalenie-w-lean-management/", en: "/en/kaizen-continuous-improvement-in-lean-management/" } },
  title: "Kaizen - continuous improvement in Lean Management | PMbility",
  description:
    "Learn Kaizen in Lean Management: small improvements, the improvement cycle, project examples, benefits, and implementation mistakes."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/kaizen-continuous-improvement-in-lean-management" title={String(metadata.title)} description={metadata.description || ""}><KaizenArticlePage locale="en" /></PageContext>;
}
