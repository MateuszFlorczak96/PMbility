import type { Metadata } from "next";
import { JustInTimeArticlePage } from "@/components/JustInTimeArticlePage";

export const metadata: Metadata = {
  title: "Just in Time (JIT) w Lean Management | PMbility",
  description:
    "Poznaj Just in Time w Lean Management: zasady, wdrożenie w projektach, korzyści, ryzyka i przykłady zastosowania."
};

export default function Page() {
  return <JustInTimeArticlePage locale="pl" />;
}
