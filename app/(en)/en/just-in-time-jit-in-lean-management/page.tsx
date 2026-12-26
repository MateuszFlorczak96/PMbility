import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { JustInTimeArticlePage } from "@/components/JustInTimeArticlePage";

const pageMetadata: Metadata = {
  alternates: { canonical: "/en/just-in-time-jit-in-lean-management/", languages: { pl: "/pl/just-in-time-jit-w-lean-management/", en: "/en/just-in-time-jit-in-lean-management/" } },
  title: "Just in Time (JIT) in Lean Management | PMbility",
  description:
    "Learn Just in Time in Lean Management: principles, project implementation, benefits, risks, and practical examples."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/just-in-time-jit-in-lean-management" title={String(metadata.title)} description={metadata.description || ""}><JustInTimeArticlePage locale="en" /></PageContext>;
}
