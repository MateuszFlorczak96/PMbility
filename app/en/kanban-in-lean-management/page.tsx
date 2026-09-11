import type { Metadata } from "next";
import { KanbanArticlePage } from "@/components/KanbanArticlePage";

export const metadata: Metadata = {
  title: "Kanban in Lean Management | PMbility",
  description:
    "Learn Kanban in Lean Management: principles, board design, WIP limits, implementation, benefits, and common mistakes."
};

export default function Page() {
  return <KanbanArticlePage locale="en" />;
}
