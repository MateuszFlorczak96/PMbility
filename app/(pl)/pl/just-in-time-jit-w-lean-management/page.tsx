import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { JustInTimeArticlePage } from "@/components/JustInTimeArticlePage";

const pageMetadata: Metadata = {
  alternates: { canonical: "/pl/just-in-time-jit-w-lean-management/", languages: { pl: "/pl/just-in-time-jit-w-lean-management/", en: "/en/just-in-time-jit-in-lean-management/" } },
  title: "Just in Time (JIT) w Lean Management | PMbility",
  description:
    "Poznaj Just in Time w Lean Management: zasady, wdrożenie w projektach, korzyści, ryzyka i przykłady zastosowania."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/just-in-time-jit-w-lean-management" title={String(metadata.title)} description={metadata.description || ""}><JustInTimeArticlePage locale="pl" /></PageContext>;
}
