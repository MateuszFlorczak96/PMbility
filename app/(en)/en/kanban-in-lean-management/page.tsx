import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { KanbanArticlePage } from "@/components/KanbanArticlePage";

const pageMetadata: Metadata = {
  alternates: { canonical: "/en/kanban-in-lean-management/", languages: { pl: "/pl/kanban-w-lean-management/", en: "/en/kanban-in-lean-management/" } },
  title: "Kanban in Lean Management | PMbility",
  description:
    "Learn Kanban in Lean Management: principles, board design, WIP limits, implementation, benefits, and common mistakes."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/en/kanban-in-lean-management" title={String(metadata.title)} description={metadata.description || ""}><KanbanArticlePage locale="en" /></PageContext>;
}
