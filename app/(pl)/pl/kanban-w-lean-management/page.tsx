import { withSocial } from "@/lib/site";
import { PageContext } from "@/components/PageContext";
import type { Metadata } from "next";
import { KanbanArticlePage } from "@/components/KanbanArticlePage";

const pageMetadata: Metadata = {
  alternates: { canonical: "/pl/kanban-w-lean-management/", languages: { pl: "/pl/kanban-w-lean-management/", en: "/en/kanban-in-lean-management/" } },
  title: "Kanban w Lean Management | PMbility",
  description:
    "Poznaj Kanban w Lean Management: zasady, tablicę, limity WIP, wdrożenie, korzyści i najczęstsze błędy."
};
export const metadata = withSocial(pageMetadata);

export default function Page() {
  return <PageContext path="/pl/kanban-w-lean-management" title={String(metadata.title)} description={metadata.description || ""}><KanbanArticlePage locale="pl" /></PageContext>;
}
