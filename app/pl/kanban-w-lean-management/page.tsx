import type { Metadata } from "next";
import { KanbanArticlePage } from "@/components/KanbanArticlePage";

export const metadata: Metadata = {
  title: "Kanban w Lean Management | PMbility",
  description:
    "Poznaj Kanban w Lean Management: zasady, tablicę, limity WIP, wdrożenie, korzyści i najczęstsze błędy."
};

export default function Page() {
  return <KanbanArticlePage locale="pl" />;
}
